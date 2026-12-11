from rest_framework.viewsets import ModelViewSet
from .models import Reservation
from .serializers import ReservationSerializer
class ReservationViewSet(ModelViewSet):
    queryset=Reservation.objects.select_related("guest","room","room__property").all(); serializer_class=ReservationSerializer
