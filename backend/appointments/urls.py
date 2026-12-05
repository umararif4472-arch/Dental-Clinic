from django.urls import path
from .views import (
    AvailableSlotsView,
    AppointmentCreateView,
    AppointmentDetailView,
    ConfirmAppointmentView,
    TrackAppointmentView,
)

urlpatterns = [
    path('availability/', AvailableSlotsView.as_view(), name='appointment-availability'),
    path('track/', TrackAppointmentView.as_view(), name='appointment-track'),
    path('confirm/<str:token>/', ConfirmAppointmentView.as_view(), name='appointment-confirm'),
    path('', AppointmentCreateView.as_view(), name='appointment-create'),
    path('<str:reference_number>/', AppointmentDetailView.as_view(), name='appointment-detail'),
]
