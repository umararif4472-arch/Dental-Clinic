from django.urls import path
from .views import AvailableSlotsView, AppointmentCreateView, AppointmentDetailView

urlpatterns = [
    path('availability/', AvailableSlotsView.as_view(), name='appointment-availability'),
    path('', AppointmentCreateView.as_view(), name='appointment-create'),
    path('<str:reference_number>/', AppointmentDetailView.as_view(), name='appointment-detail'),
]