from rest_framework import serializers

from receipt.models import Receipt, ReceiptProduct
from supermarket.models import Supermarket


class ReceiptSerializer(serializers.ModelSerializer):
    user = serializers.CharField(source='user.username', read_only=True)
    receipt_products = serializers.SerializerMethodField()
    supermarket_name = serializers.CharField(source='supermarket.name', read_only=True)
    upload_date = serializers.DateTimeField(format="%d %B %Y, %H:%M", read_only=True)  # "18 July 2025, 14:32"
    supermarket = serializers.PrimaryKeyRelatedField(queryset=Supermarket.objects.all(), write_only=True)

    class Meta:
        model = Receipt
        fields = ['id', 'user', 'image', 'supermarket', 'supermarket_name', 'total', 'receipt_date', 'upload_date',
                  'receipt_products']

    def get_receipt_products(self, obj):
        return [r_product.product.name for r_product in obj.receipt_products.all()]


class ReceiptProductSerializer(serializers.ModelSerializer):
    product = serializers.CharField(source='product.name')
    receipt = serializers.SerializerMethodField()
    supermarket = serializers.SerializerMethodField()

    class Meta:
        model = ReceiptProduct
        fields = ['id', 'product', 'amount', 'price', 'discount', 'total_price', 'receipt', 'supermarket']

    def get_receipt(self, obj):
        return f'{obj.receipt.id}# {obj.receipt.user.username}, {obj.receipt.receipt_date}'

    def get_supermarket(self, obj):
        return obj.receipt.supermarket.name
