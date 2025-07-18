from rest_framework import serializers

from receipt.models import Receipt, ReceiptProduct


class ReceiptSerializer(serializers.ModelSerializer):
    user = serializers.CharField(source='user.username', read_only=True)
    receipt_products = serializers.SerializerMethodField()
    supermarket = serializers.CharField(source='supermarket.name')
    upload_date = serializers.DateTimeField(format="%d %B %Y, %H:%M")  # "18 July 2025, 14:32"

    class Meta:
        model = Receipt
        fields = ['id', 'user', 'image', 'supermarket', 'total', 'receipt_date', 'upload_date', 'receipt_products']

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
