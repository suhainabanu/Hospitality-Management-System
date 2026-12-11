from rest_framework import serializers
from .models import Room,RoomCategory
class RoomCategorySerializer(serializers.ModelSerializer):
    class Meta: model=RoomCategory; fields="__all__"
class RoomSerializer(serializers.ModelSerializer):
    property_name=serializers.CharField(source="property.name",read_only=True)
    category_name=serializers.CharField(source="category.name",read_only=True)
    class Meta: model=Room; fields="__all__"
