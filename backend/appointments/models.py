import uuid
from django.db import models
from services.models import Service


class AppointmentSlot(models.Model):
    """Represents one bookable date+time slot"""
    date = models.DateField()
    time = models.TimeField()
    is_booked = models.BooleanField(default=False)

    class Meta:
        unique_together = ('date', 'time')   # prevents duplicate slots
        ordering = ['date', 'time']

    def __str__(self):
        return f"{self.date} {self.time}"


class Appointment(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
        ('no_show', 'No-show'),
    ]

    reference_number = models.CharField(max_length=20, unique=True, editable=False)
    patient_name = models.CharField(max_length=150)
    patient_phone = models.CharField(max_length=20)
    patient_email = models.EmailField()
    service = models.ForeignKey(Service, on_delete=models.SET_NULL, null=True)
    slot = models.OneToOneField(AppointmentSlot, on_delete=models.PROTECT, related_name='appointment')
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        if not self.reference_number:
            self.reference_number = f"APT-{uuid.uuid4().hex[:8].upper()}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.reference_number} - {self.patient_name}"