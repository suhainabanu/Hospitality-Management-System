from django.db.models import Sum
from django.utils.timezone import now
from rest_framework.views import APIView
from rest_framework.response import Response
from apps.rooms.models import Room
from apps.properties.models import Property
from apps.guests.models import Guest
from apps.bookings.models import Reservation
from apps.payments.models import Payment
class DashboardSummaryView(APIView):
    def get(self,request):
        total=Room.objects.count(); available=Room.objects.filter(status=Room.Status.AVAILABLE).count(); occupied=Room.objects.filter(status=Room.Status.OCCUPIED).count()
        active=Reservation.objects.exclude(status__in=[Reservation.Status.CANCELLED,Reservation.Status.CHECKED_OUT]).count()
        revenue=Payment.objects.filter(status=Payment.Status.PAID).aggregate(v=Sum('amount'))['v'] or 0
        today=now().date()
        arrivals=Reservation.objects.filter(check_in=today).exclude(status=Reservation.Status.CANCELLED).count()
        departures=Reservation.objects.filter(check_out=today).exclude(status=Reservation.Status.CANCELLED).count()
        recent=list(Reservation.objects.select_related('guest','room').order_by('-created_at').values('id','guest__full_name','room__room_number','check_in','check_out','status')[:6])
        return Response({'total_rooms':total,'available_rooms':available,'occupied_rooms':occupied,'active_reservations':active,'occupancy_percentage':round(occupied/total*100,1) if total else 0,'properties':Property.objects.count(),'guests':Guest.objects.count(),'revenue':revenue,'today_arrivals':arrivals,'today_departures':departures,'recent_reservations':recent})
