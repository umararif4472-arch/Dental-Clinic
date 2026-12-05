from rest_framework import serializers
from . import whatsapp
from .models import Appointment, AppointmentSlot

class AppointmentSlotSerializer(serializers.ModelSerializer):
    class Meta:
        model = AppointmentSlot
        fields = ['id', 'date', 'time', 'is_booked']

class AppointmentCreateSerializer(serializers.ModelSerializer):
    whatsapp_link = serializers.SerializerMethodField()

    class Meta:
        model = Appointment
        fields = ['id', 'reference_number', 'patient_name', 'patient_phone',
                  'patient_email', 'service', 'slot', 'notes', 'status',
                  'whatsapp_link']
        read_only_fields = ['reference_number', 'status']

    def get_whatsapp_link(self, obj):
        """Tap-to-send link carrying this booking's token to the clinic's
        WhatsApp. Empty when CLINIC_WHATSAPP_NUMBER is not configured."""
        return whatsapp.patient_link(obj)

    def validate_slot(self, slot):
        if slot.is_booked:
            raise serializers.ValidationError("This slot is already booked.")
        return slot

    def create(self, validated_data):
        slot = validated_data['slot']
        appointment = Appointment.objects.create(**validated_data)
        slot.is_booked = True
        slot.save()
        return appointment