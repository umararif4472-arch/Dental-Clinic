from django.contrib import admin
from .models import Dentist

@admin.register(Dentist)
class DentistAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'title', 'experience_years', 'is_active')
    list_filter = ('is_active',)
    search_fields = ('full_name',)