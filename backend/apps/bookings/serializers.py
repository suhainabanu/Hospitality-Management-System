from rest_framework import serializers
from .models import Reservation
class ReservationSerializer(serializers.ModelSerializer):
    guest_name=serializers.CharField(source="guest.full_name",read_only=True)
    room_number=serializers.CharField(source="room.room_number",read_only=True)
    def validate(self,attrs):
        ci=attrs.get("check_in",getattr(self.instance,"check_in",None)); co=attrs.get("check_out",getattr(self.instance,"check_out",None)); room=attrs.get("room",getattr(self.instance,"room",None))
        if ci and co and co<=ci: raise serializers.ValidationError({"check_out":"Check-out must be after check-in."})
        if room and ci and co:
            qs=Reservation.objects.filter(room=room,check_in__lt=co,check_out__gt=ci).exclude(status__in=[Reservation.Status.CANCELLED,Reservation.Status.CHECKED_OUT])
            if self.instance: qs=qs.exclude(pk=self.instance.pk)
            if qs.exists(): raise serializers.ValidationError("This room is already reserved for the selected dates.")
        return attrs
    class Meta: model=Reservation; fields="__all__"; read_only_fields=["created_at"]
