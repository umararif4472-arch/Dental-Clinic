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
    actions = ('mark_confirmed', 'mark_cancelled')
    list_display = ('reference_number', 'patient_name', 'service', 'colored_status', 'created_at')
    list_filter = ('status', 'service')
    search_fields = ('reference_number', 'patient_name', 'patient_email')
    readonly_fields = ('reference_number', 'created_at', 'updated_at')

    @admin.action(description='Confirm selected appointments (doctor is free)')
    def mark_confirmed(self, request, queryset):
        updated = queryset.filter(status='pending').update(status='confirmed')
        self.message_user(request, f'{updated} appointment(s) confirmed.')

    @admin.action(description='Cancel selected appointments and free their slots')
    def mark_cancelled(self, request, queryset):
        count = 0
        for appointment in queryset.exclude(status='cancelled'):
            appointment.status = 'cancelled'
            appointment.save(update_fields=['status', 'updated_at'])
            slot = appointment.slot
            if slot and slot.is_booked:
                slot.is_booked = False
                slot.save(update_fields=['is_booked'])
            count += 1
        self.message_user(request, f'{count} appointment(s) cancelled; their slots are free again.')

    def colored_status(self, obj):
        color = STATUS_COLORS.get(obj.status, '#333')
        return format_html(
            '<span style="background:{}; color:white; padding:3px 10px; border-radius:12px; font-size:12px;">{}</span>',
            color,
            obj.get_status_display(),
        )
    colored_status.short_description = 'Status'