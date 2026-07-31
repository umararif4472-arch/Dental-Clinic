from django.contrib import admin
from .models import ContactInquiry

@admin.register(ContactInquiry)
class ContactInquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'subject', 'is_read', 'is_resolved', 'created_at')
    list_filter = ('is_read', 'is_resolved')
    search_fields = ('name', 'email')