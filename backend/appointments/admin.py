from django.contrib import admin
from django.utils.html import format_html
from .models import Appointment, AppointmentSlot

@admin.register(AppointmentSlot)
class AppointmentSlotAdmin(admin.ModelAdmin):
    list_display = ('date', 'time', 'is_booked')
    list_filter = ('date', 'is_booked')


STATUS_COLORS = {
    'pending': '#f59e0b',
    'confirmed': '#178c81',
    'completed': '#2563eb',
    'cancelled': '#ef4444',
    'no_show': '#6b7280',
}

@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = ('reference_number', 'patient_name', 'service', 'colored_status', 'created_at')
    list_filter = ('status', 'service')
    search_fields = ('reference_number', 'patient_name', 'patient_email')
    readonly_fields = ('reference_number', 'created_at', 'updated_at')

    def colored_status(self, obj):
        color = STATUS_COLORS.get(obj.status, '#333')
        return format_html(
            '<span style="background:{}; color:white; padding:3px 10px; border-radius:12px; font-size:12px;">{}</span>',
            color,
            obj.get_status_display(),
        )
    colored_status.short_description = 'Status'