from rest_framework import generics
from .models import ContactInquiry
from .serializers import ContactInquirySerializer

class ContactCreateView(generics.CreateAPIView):
    queryset = ContactInquiry.objects.all()
    serializer_class = ContactInquirySerializer