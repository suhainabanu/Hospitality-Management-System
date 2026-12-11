from django.db import models
from apps.bookings.models import Reservation
class Payment(models.Model):
    class Method(models.TextChoices):
        CASH='CASH','Cash'; CARD='CARD','Card'; UPI='UPI','UPI'; BANK='BANK','Bank transfer'
    class Status(models.TextChoices):
        PENDING='PENDING','Pending'; PAID='PAID','Paid'; REFUNDED='REFUNDED','Refunded'
    reservation=models.ForeignKey(Reservation,on_delete=models.PROTECT,related_name='payments')
    amount=models.DecimalField(max_digits=10,decimal_places=2)
    method=models.CharField(max_length=10,choices=Method.choices,default=Method.UPI)
    status=models.CharField(max_length=10,choices=Status.choices,default=Status.PENDING)
    transaction_reference=models.CharField(max_length=100,blank=True)
    paid_at=models.DateTimeField(null=True,blank=True)
    created_at=models.DateTimeField(auto_now_add=True)
    def __str__(self): return f'Payment #{self.pk} - {self.amount}'
