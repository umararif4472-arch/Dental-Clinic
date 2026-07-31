from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/services/', include('services.urls')),
    path('api/dentists/', include('dentists.urls')),
    path('api/testimonials/', include('testimonials.urls')),
    path('api/faqs/', include('faqs.urls')),
    path('api/contact/', include('contact.urls')),
    path('api/appointments/', include('appointments.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)