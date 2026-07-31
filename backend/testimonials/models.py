from django.db import models


class Testimonial(models.Model):
    patient_display_name = models.CharField(max_length=100)
    rating = models.PositiveSmallIntegerField(default=5)
    text = models.TextField()
    is_active = models.BooleanField(default=False)   # false until admin approves
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.patient_display_name} ({self.rating}★)"