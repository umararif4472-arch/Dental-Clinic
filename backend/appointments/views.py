from rest_framework import generics
from .models import Appointment, AppointmentSlot
from .serializers import AppointmentSlotSerializer, AppointmentCreateSerializer

class AvailableSlotsView(generics.ListAPIView):
    queryset = AppointmentSlot.objects.filter(is_booked=False)
    serializer_class = AppointmentSlotSerializer

class AppointmentCreateView(generics.CreateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentCreateSerializer

class AppointmentDetailView(generics.RetrieveAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentCreateSerializer
    lookup_field = 'reference_number'