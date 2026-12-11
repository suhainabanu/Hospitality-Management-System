from rest_framework.routers import DefaultRouter
from .views import RoomViewSet,RoomCategoryViewSet
r=DefaultRouter(); r.register("rooms",RoomViewSet); r.register("categories",RoomCategoryViewSet)
urlpatterns=r.urls
