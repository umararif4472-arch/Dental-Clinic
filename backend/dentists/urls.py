from django.urls import path
from .views import DentistListView

urlpatterns = [
    path('', DentistListView.as_view(), name='dentist-list'),
]