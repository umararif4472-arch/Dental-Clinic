from rest_framework import generics
from .models import Dentist
from .serializers import DentistSerializer

class DentistListView(generics.ListAPIView):
    queryset = Dentist.objects.filter(is_active=True)
    serializer_class = DentistSerializer