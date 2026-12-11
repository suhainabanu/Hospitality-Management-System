from rest_framework.viewsets import ModelViewSet
from .models import Room,RoomCategory
from .serializers import RoomSerializer,RoomCategorySerializer
class RoomViewSet(ModelViewSet):
    queryset=Room.objects.select_related("property","category").all(); serializer_class=RoomSerializer
class RoomCategoryViewSet(ModelViewSet):
    queryset=RoomCategory.objects.all(); serializer_class=RoomCategorySerializer
