from datetime import date, time, timedelta

from django.test import override_settings
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from services.models import Service

from .models import Appointment, AppointmentSlot
from .views import make_confirm_token


@override_settings(CLINIC_WHATSAPP_NUMBER="0300 1234567")
class AppointmentTokenFlowTests(APITestCase):
    def setUp(self):
        self.service = Service.objects.create(
            name="General Dentistry",
            short_description="Check-up and cleaning.",
            detailed_description="Check-up and cleaning.",
        )
        self.slot = AppointmentSlot.objects.create(
            date=date.today() + timedelta(days=1), time=time(10, 0)
        )
        self.payload = {
            "patient_name": "Ali Raza",
            "patient_phone": "0321 7654321",
            "patient_email": "ali@example.com",
            "service": self.service.id,
            "slot": self.slot.id,
            "notes": "",
        }

    def _book(self):
        return self.client.post("/api/appointments/", self.payload, format="json")

    def test_booking_generates_token_and_whatsapp_link(self):
        res = self._book()
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertTrue(res.data["reference_number"].startswith("APT-"))
        self.assertEqual(res.data["status"], "pending")
        link = res.data["whatsapp_link"]
        # Clinic number normalised to international format, token in message.
        self.assertIn("wa.me/923001234567", link)
        self.assertIn(res.data["reference_number"], link)

    def test_slot_is_locked_after_booking(self):
        self.assertEqual(self._book().status_code, status.HTTP_201_CREATED)
        self.slot.refresh_from_db()
        self.assertTrue(self.slot.is_booked)
        res = self._book()
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)

    def test_track_with_matching_phone(self):
        ref = self._book().data["reference_number"]
        res = self.client.post(
            "/api/appointments/track/",
            {"reference_number": ref, "patient_phone": "03217654321"},
            format="json",
        )
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.data["status"], "pending")
        self.assertEqual(res.data["service_name"], "General Dentistry")

    def test_track_with_wrong_phone_is_hidden(self):
        ref = self._book().data["reference_number"]
        res = self.client.post(
            "/api/appointments/track/",
            {"reference_number": ref, "patient_phone": "03009999999"},
            format="json",
        )
        self.assertEqual(res.status_code, status.HTTP_404_NOT_FOUND)

    def test_doctor_confirm_link(self):
        self._book()
        appointment = Appointment.objects.get()
        url = reverse("appointment-confirm", args=[make_confirm_token(appointment)])
        res = self.client.get(url)
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        appointment.refresh_from_db()
        self.assertEqual(appointment.status, "confirmed")
        # Second tap reports "already confirmed" instead of erroring.
        self.assertEqual(self.client.get(url).status_code, status.HTTP_200_OK)

    def test_tampered_confirm_link_rejected(self):
        self._book()
        appointment = Appointment.objects.get()
        url = reverse(
            "appointment-confirm", args=[make_confirm_token(appointment) + "x"]
        )
        res = self.client.get(url)
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)
        appointment.refresh_from_db()
        self.assertEqual(appointment.status, "pending")
