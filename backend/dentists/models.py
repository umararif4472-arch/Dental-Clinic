from django.db import models


class Dentist(models.Model):
    full_name = models.CharField(max_length=150)
    title = models.CharField(max_length=150, help_text="e.g. BDS, Dental Surgeon")
    photo = models.ImageField(upload_to='dentists/', blank=True, null=True)
    biography = models.TextField()
    qualifications = models.TextField(help_text="Comma-separated or line-separated")
    specializations = models.TextField(blank=True)
    experience_years = models.PositiveIntegerField(blank=True, null=True)
    languages_spoken = models.CharField(max_length=200, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name