"""WhatsApp helpers for appointment tokens.

Two modes, switched purely by environment settings — no code change:

* Link mode (default, free, no account needed): builds ``wa.me`` links with
  a prefilled message. The patient taps once after booking and their token
  lands in the clinic's WhatsApp chat, which is also how the doctor gets
  notified. The doctor then confirms from the Django admin.
* Cloud API mode (optional): when ``WHATSAPP_CLOUD_TOKEN`` and
  ``WHATSAPP_PHONE_NUMBER_ID`` are set, the backend sends the token to the
  patient and the alert (with a one-tap confirmation link) to the clinic
  automatically through Meta's WhatsApp Cloud API.
"""
import json
import re
import urllib.request
from urllib.parse import quote

from django.conf import settings


def normalize_phone(raw):
    """Digits-only international format suitable for wa.me.

    Pakistani local numbers (03xx...) become 92xx...; numbers already in
    international format are kept as-is.
    """
    digits = re.sub(r"\D", "", raw or "")
    if digits.startswith("0"):
        digits = "92" + digits[1:]
    return digits


def wa_link(phone, text):
    return f"https://wa.me/{normalize_phone(phone)}?text={quote(text)}"


def _slot_text(appointment):
    slot = appointment.slot
    if not slot:
        return "-"
    return f"{slot.date:%d %b %Y} at {slot.time:%I:%M %p}"


def _service_name(appointment):
    return appointment.service.name if appointment.service else "-"


def patient_message(appointment):
    """The message the patient sends to / receives from the clinic."""
    return (
        "Hello SmileCare Dental Clinic, I just booked an appointment.\n"
        f"Token: {appointment.reference_number}\n"
        f"Name: {appointment.patient_name}\n"
        f"Service: {_service_name(appointment)}\n"
        f"Slot: {_slot_text(appointment)}"
    )


def doctor_message(appointment, confirm_url):
    """Alert sent to the clinic number in Cloud API mode."""
    return (
        "New appointment booking\n"
        f"Token: {appointment.reference_number}\n"
        f"Patient: {appointment.patient_name} ({appointment.patient_phone})\n"
        f"Service: {_service_name(appointment)}\n"
        f"Slot: {_slot_text(appointment)}\n"
        f"If you are free, confirm this token here: {confirm_url}"
    )


def patient_link(appointment):
    """wa.me link the patient taps to send their token to the clinic."""
    clinic = getattr(settings, "CLINIC_WHATSAPP_NUMBER", "")
    if not clinic:
        return ""
    return wa_link(clinic, patient_message(appointment))


def cloud_api_ready():
    return bool(
        getattr(settings, "WHATSAPP_CLOUD_TOKEN", "")
        and getattr(settings, "WHATSAPP_PHONE_NUMBER_ID", "")
    )


def send_cloud_message(to_phone, text):
    """Send one WhatsApp text via the Cloud API. True on success.

    Uses only the standard library so no extra dependency is needed.
    Callers must swallow failures: messaging must never break a booking.
    """
    phone_id = settings.WHATSAPP_PHONE_NUMBER_ID
    payload = json.dumps(
        {
            "messaging_product": "whatsapp",
            "to": normalize_phone(to_phone),
            "type": "text",
            "text": {"body": text},
        }
    ).encode()
    req = urllib.request.Request(
        f"https://graph.facebook.com/v21.0/{phone_id}/messages",
        data=payload,
        headers={
            "Authorization": f"Bearer {settings.WHATSAPP_CLOUD_TOKEN}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        return resp.status == 200
