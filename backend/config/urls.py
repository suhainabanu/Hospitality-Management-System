
from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)


def home(request):
    return JsonResponse({
        "project": "SocioStay",
        "message": "Hospitality Management System API is running successfully!",
        "status": "Online",
        "api": "/api/",
        "admin": "/admin/",
    })


urlpatterns = [
    path("", home, name="home"),
    path("admin/", admin.site.urls),

    path("api/token/", TokenObtainPairView.as_view()),
    path("api/token/refresh/", TokenRefreshView.as_view()),

    path("api/", include("apps.accounts.urls")),
    path("api/", include("apps.properties.urls")),
    path("api/", include("apps.rooms.urls")),
    path("api/", include("apps.guests.urls")),
    path("api/", include("apps.bookings.urls")),
    path("api/", include("apps.dashboard.urls")),
    path("api/", include("apps.payments.urls")),
]
