from django.contrib import admin
from .models import Testimonial

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('patient_display_name', 'rating', 'is_active', 'created_at')
    list_filter = ('is_active', 'rating')