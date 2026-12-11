from rest_framework.viewsets import ModelViewSet
from .models import Guest
from .serializers import GuestSerializer
class GuestViewSet(ModelViewSet):
    queryset=Guest.objects.all().order_by("-created_at"); serializer_class=GuestSerializer
