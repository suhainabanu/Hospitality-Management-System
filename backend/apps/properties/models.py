from django.conf import settings
from django.db import models
class Property(models.Model):
    name=models.CharField(max_length=150)
    address=models.TextField()
    city=models.CharField(max_length=100)
    phone=models.CharField(max_length=30,blank=True)
    email=models.EmailField(blank=True)
    manager=models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.SET_NULL,null=True,blank=True,related_name="managed_properties")
    is_active=models.BooleanField(default=True)
    created_at=models.DateTimeField(auto_now_add=True)
    def __str__(self): return f"{self.name} - {self.city}"
