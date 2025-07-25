from rest_framework import serializers

from address.models import Address


class AddressSerializer(serializers.ModelSerializer):
    address = serializers.SerializerMethodField()

    class Meta:
        model = Address
        fields = ['id', 'user', 'supermarket', 'address', 'street', 'house_number', 'zip_code', 'city', 'lat', 'lng']
        extra_kwargs = {
            'user': {'write_only': True},
            'supermarket': {'write_only': True}
        }

    def get_address(self, obj):
        if obj.user:
            return f'User- {obj.user.username.title()}'
        elif obj.supermarket:
            return f'Supermarket- {obj.supermarket.name.title()}'
        else:
            return None
