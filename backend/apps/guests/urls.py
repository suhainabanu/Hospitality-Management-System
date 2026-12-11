from rest_framework.routers import DefaultRouter
from .views import GuestViewSet
r=DefaultRouter(); r.register("guests",GuestViewSet)
urlpatterns=r.urls
