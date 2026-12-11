from django.db import models
from apps.properties.models import Property
class RoomCategory(models.Model):
    name=models.CharField(max_length=80,unique=True)
    description=models.TextField(blank=True)
    base_price=models.DecimalField(max_digits=10,decimal_places=2)
    default_capacity=models.PositiveSmallIntegerField(default=2)
    def __str__(self): return self.name
class Room(models.Model):
    class Status(models.TextChoices):
        AVAILABLE="AVAILABLE","Available"
        OCCUPIED="OCCUPIED","Occupied"
        MAINTENANCE="MAINTENANCE","Maintenance"
        INACTIVE="INACTIVE","Inactive"
    property=models.ForeignKey(Property,on_delete=models.CASCADE,related_name="rooms")
    category=models.ForeignKey(RoomCategory,on_delete=models.PROTECT,related_name="rooms")
    room_number=models.CharField(max_length=20)
    floor=models.PositiveSmallIntegerField(default=1)
    capacity=models.PositiveSmallIntegerField(default=2)
    tariff=models.DecimalField(max_digits=10,decimal_places=2)
    status=models.CharField(max_length=20,choices=Status.choices,default=Status.AVAILABLE)
    class Meta:
        constraints=[models.UniqueConstraint(fields=["property","room_number"],name="unique_room_number_per_property")]
        ordering=["property","room_number"]
    def __str__(self): return f"{self.property.name} / {self.room_number}"
