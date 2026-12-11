from rest_framework.routers import DefaultRouter
from .views import PropertyViewSet
r=DefaultRouter(); r.register("properties",PropertyViewSet)
urlpatterns=r.urls
