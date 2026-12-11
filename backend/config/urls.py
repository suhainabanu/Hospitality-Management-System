from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
urlpatterns = [path("admin/",admin.site.urls),path("api/token/",TokenObtainPairView.as_view()),path("api/token/refresh/",TokenRefreshView.as_view()),path("api/",include("apps.accounts.urls")),path("api/",include("apps.properties.urls")),path("api/",include("apps.rooms.urls")),path("api/",include("apps.guests.urls")),path("api/",include("apps.bookings.urls")),path("api/",include("apps.dashboard.urls")),path("api/",include("apps.payments.urls"))]
