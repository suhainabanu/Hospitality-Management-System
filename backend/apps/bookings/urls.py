from rest_framework.routers import DefaultRouter
from .views import ReservationViewSet
r=DefaultRouter(); r.register("reservations",ReservationViewSet)
urlpatterns=r.urls
