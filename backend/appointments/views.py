import logging

from django.conf import settings
from django.core import signing
from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.urls import reverse
from django.views import View
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView

from . import whatsapp
from .models import Appointment, AppointmentSlot
from .serializers import AppointmentSlotSerializer, AppointmentCreateSerializer

logger = logging.getLogger(__name__)

CONFIRM_SALT = "appointment-confirm"
CONFIRM_MAX_AGE = 7 * 24 * 3600  # doctor's link stays valid for 7 days


def make_confirm_token(appointment):
    return signing.dumps({"ref": appointment.reference_number}, salt=CONFIRM_SALT)


def confirm_url_for(appointment, request=None):
    path = reverse("appointment-confirm", args=[make_confirm_token(appointment)])
    base = getattr(settings, "SITE_BASE_URL", "").rstrip("/")
    if request is not None:
        return request.build_absolute_uri(path)
    return f"{base}{path}"


def _notify_on_booking(appointment, request):
    """Cloud API mode only: send the token to the patient and the alert
    (with confirmation link) to the clinic. Never raises — a messaging
    failure must not break the booking itself."""
    if not whatsapp.cloud_api_ready():
        return
    try:
        whatsapp.send_cloud_message(
            appointment.patient_phone, whatsapp.patient_message(appointment)
        )
        clinic = getattr(settings, "CLINIC_WHATSAPP_NUMBER", "")
        if clinic:
            whatsapp.send_cloud_message(
                clinic,
                whatsapp.doctor_message(
                    appointment, confirm_url_for(appointment, request)
                ),
            )
    except Exception:  # noqa: BLE001 - messaging is best-effort by design
        logger.exception("WhatsApp Cloud API notification failed")


class AvailableSlotsView(generics.ListAPIView):
    queryset = AppointmentSlot.objects.filter(is_booked=False)
    serializer_class = AppointmentSlotSerializer


class AppointmentCreateView(generics.CreateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentCreateSerializer

    def perform_create(self, serializer):
        appointment = serializer.save()
        _notify_on_booking(appointment, self.request)


class AppointmentDetailView(generics.RetrieveAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentCreateSerializer
    lookup_field = 'reference_number'


class TrackAppointmentView(APIView):
    """Patient-facing status check: token + the phone used at booking.

    Returns only safe fields, and only when both values match, so a token
    alone never exposes anyone's booking.
    """

    def post(self, request):
        ref = (request.data.get("reference_number") or "").strip().upper()
        phone = whatsapp.normalize_phone(request.data.get("patient_phone") or "")
        appointment = Appointment.objects.filter(reference_number=ref).first()
        if (
            appointment is None
            or not phone
            or whatsapp.normalize_phone(appointment.patient_phone) != phone
        ):
            return Response(
                {"detail": "No appointment found for that token and phone number."},
                status=status.HTTP_404_NOT_FOUND,
            )
        slot = appointment.slot
        return Response(
            {
                "reference_number": appointment.reference_number,
                "status": appointment.status,
                "patient_name": appointment.patient_name,
                "service_name": appointment.service.name if appointment.service else None,
                "slot_date": slot.date if slot else None,
                "slot_time": slot.time if slot else None,
            }
        )


class ConfirmAppointmentView(View):
    """One-tap doctor confirmation from the WhatsApp alert link.

    The URL carries a signed token (7-day expiry), so no login is needed
    and the link cannot be forged or altered. Only the clinic number ever
    receives this link.
    """

    def get(self, request, token):
        try:
            data = signing.loads(token, salt=CONFIRM_SALT, max_age=CONFIRM_MAX_AGE)
        except signing.BadSignature:
            return HttpResponse(
                self._page("Invalid link", "This confirmation link is invalid or has expired."),
                status=400,
            )
        appointment = get_object_or_404(
            Appointment, reference_number=data.get("ref", "")
        )
        if appointment.status == "pending":
            appointment.status = "confirmed"
            appointment.save(update_fields=["status", "updated_at"])
            body = (
                f"Token {appointment.reference_number} is now CONFIRMED for "
                f"{appointment.patient_name}."
            )
            return HttpResponse(self._page("Appointment confirmed", body))
        if appointment.status == "confirmed":
            return HttpResponse(
                self._page(
                    "Already confirmed",
                    f"Token {appointment.reference_number} was already confirmed.",
                )
            )
        return HttpResponse(
            self._page(
                "Cannot confirm",
                f"Token {appointment.reference_number} has status "
                f"'{appointment.get_status_display()}' and cannot be confirmed.",
            ),
            status=409,
        )

    @staticmethod
    def _page(title, body):
        return (
            "<!doctype html><meta name='viewport' content='width=device-width,"
            " initial-scale=1'><body style='font-family:system-ui,sans-serif;"
            "background:#0F2E2A;color:#F6EBDD;display:flex;align-items:center;"
            "justify-content:center;min-height:100vh;margin:0'>"
            "<div style='text-align:center;padding:24px'>"
            f"<h1 style='font-size:22px'>{title}</h1><p>{body}</p></div></body>"
        )
