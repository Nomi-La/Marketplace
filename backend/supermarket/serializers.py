from rest_framework import serializers

from address.models import Address
from supermarket.models import RetailChain, Supermarket


class RetailChainSerializer(serializers.ModelSerializer):
    supermarkets = serializers.SerializerMethodField()
    products_count = serializers.SerializerMethodField()

    class Meta:
        model = RetailChain
        fields = ['id', 'name', 'supermarkets', 'products_count']

    def get_supermarkets(self, obj):
        return [supermarket.name for supermarket in obj.supermarkets.all()]

    def get_products_count(self, obj):
        return obj.products.all().count()


class AddressSpecifySerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        exclude = ['user']


class SupermarketDefaultSerializer(serializers.ModelSerializer):
    retail_chain = serializers.PrimaryKeyRelatedField(queryset=RetailChain.objects.all(), write_only=True)
    receipts = serializers.SerializerMethodField()
    address_create = AddressSpecifySerializer(write_only=True)
    address = serializers.SerializerMethodField()
    retail_chains = serializers.CharField(source='retail_chain.name', read_only=True)

    class Meta:
        model = Supermarket
        fields = ['id', 'name', 'receipts', 'retail_chains', 'retail_chain', 'address_create', 'address']

    def get_receipts(self, obj):
        return obj.receipts.all().count()

    def get_address(self, obj):
        if hasattr(obj, 'address') and obj.address:
            return f'<{obj.address.id}> {obj.address.street} {obj.address.house_number}, {obj.address.zip_code}, {obj.address.city}.'
        return None

    def create(self, validated_data):
        address_create = validated_data.pop('address_create', None)
        if not address_create:
            raise serializers.ValidationError({"address": "Address is required for supermarket creation."})

        supermarket = Supermarket.objects.create(**validated_data)

        address = Address(supermarket=supermarket, **address_create)
        address.full_clean()
        address.save()
        return supermarket

    def update(self, instance, validated_data):
        address_data = validated_data.pop('address_create', None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if address_data:
            if hasattr(instance, 'address') and instance.address:
                for attr, value in address_data.items():
                    setattr(instance.address, attr, value)
                instance.address.full_clean()
                instance.address.save()
            else:
                address = Address(supermarket=instance, **address_data)
                address.full_clean()
                address.save()

        return instance
