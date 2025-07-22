from rest_framework import serializers

from .models import CustomUser


class CustomUserSerializer(serializers.ModelSerializer):
    receipts = serializers.SerializerMethodField()
    address = serializers.SerializerMethodField()

    class Meta:
        model = CustomUser
        fields = [
            'id', 'email', 'first_name', 'last_name', 'username', 'avatar', 'receipts', 'address'
        ]

    def get_receipts(self, obj):
        return obj.receipts.all().count()

    def get_address(self, obj):
        address = getattr(obj, 'address', None)
        if address:
            return f'{address.street} {address.house_number}, {address.zip_code}, {address.city}'
        return None


class CustomUser2Serializer(serializers.ModelSerializer):
    class Meta:
        model = CustomUser
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name', 'password', 'avatar'
        ]
        extra_kwargs = {
            'password': {'write_only': True},
            'email': {'write_only': True}
        }
