from django.db import models
from django.core.exceptions import ValidationError
from apps.rooms.models import Room
from apps.guests.models import Guest
class Reservation(models.Model):
    class Status(models.TextChoices):
        PENDING="PENDING","Pending"
        CONFIRMED="CONFIRMED","Confirmed"
        CHECKED_IN="CHECKED_IN","Checked in"
        CHECKED_OUT="CHECKED_OUT","Checked out"
        CANCELLED="CANCELLED","Cancelled"
    guest=models.ForeignKey(Guest,on_delete=models.PROTECT,related_name="reservations")
    room=models.ForeignKey(Room,on_delete=models.PROTECT,related_name="reservations")
    check_in=models.DateField(); check_out=models.DateField()
    status=models.CharField(max_length=20,choices=Status.choices,default=Status.CONFIRMED)
    total_amount=models.DecimalField(max_digits=10,decimal_places=2,default=0)
    special_requests=models.TextField(blank=True)
    created_at=models.DateTimeField(auto_now_add=True)
    def clean(self):
        if self.check_out and self.check_in and self.check_out<=self.check_in: raise ValidationError({"check_out":"Check-out must be after check-in."})
        if self.room_id and self.check_in and self.check_out and self.status not in [self.Status.CANCELLED,self.Status.CHECKED_OUT]:
            qs=Reservation.objects.filter(room=self.room,check_in__lt=self.check_out,check_out__gt=self.check_in).exclude(status__in=[self.Status.CANCELLED,self.Status.CHECKED_OUT])
            if self.pk: qs=qs.exclude(pk=self.pk)
            if qs.exists(): raise ValidationError("This room is already reserved for overlapping dates.")
    def __str__(self): return f"Reservation #{self.pk or 'new'}"
