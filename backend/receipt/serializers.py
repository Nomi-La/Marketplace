from rest_framework import serializers

from product.models import Product
from receipt.models import Receipt, ReceiptProduct
from supermarket.models import Supermarket


class SupermarketCustomSerializer(serializers.ModelSerializer):
    address = serializers.SerializerMethodField()
    retail_chain = serializers.CharField(source='retail_chain.name')

    class Meta:
        model = Supermarket
        fields = ['id', 'name', 'address', 'retail_chain']
        read_only_fields = ['name', 'address', 'retail_chain']

    def get_address(self, obj):
        if not hasattr(obj, 'address') or obj.address is None:
            return None
        address = obj.address
        return f'{address.street} {address.house_number}, {address.zip_code}, {address.city}'


class ProductCustomSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['id', 'name', 'category', 'avg_price', "lowest_price", "highest_price", "update_date"]
        read_only_fields = ['name', 'category', 'avg_price', "lowest_price", "highest_price", "update_date"]


class ReceiptSerializer(serializers.ModelSerializer):
    user = serializers.CharField(source='user.username', read_only=True)
    receipt_products = serializers.SerializerMethodField()
    supermarket_data = SupermarketCustomSerializer(source='supermarket', read_only=True)
    supermarket = serializers.CharField(source='supermarket.name', read_only=True)
    supermarket_id = serializers.PrimaryKeyRelatedField(source='supermarket', queryset=Supermarket.objects.all(), write_only=True)
    upload_date = serializers.DateTimeField(format="%d %B %Y, %H:%M", read_only=True)  # "18 July 2025, 14:32"

    class Meta:
        model = Receipt
        fields = ['id', 'user', 'image', 'total', 'supermarket', 'receipt_date', 'parsed_date', 'supermarket_id', 'upload_date',
                  'receipt_products', 'supermarket_data']

    def get_receipt_products(self, obj):
        return [r_product.product.name for r_product in obj.receipt_products.all()]


class ReceiptProductSerializer(serializers.ModelSerializer):
    product_info = ProductCustomSerializer(source='product', read_only=True)
    product_name = serializers.CharField(source='product.name', read_only=True)
    receipt_name = serializers.SerializerMethodField()
    supermarket = serializers.SerializerMethodField()
    product = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all(), write_only=True)
    receipt = serializers.PrimaryKeyRelatedField(queryset=Receipt.objects.all(), write_only=True)

    class Meta:
        model = ReceiptProduct
        fields = ['id', 'product_name', 'unit_price',
                  'product', 'amount', 'price', 'discount', 'total_price', 'receipt_name',
                  'receipt', 'supermarket', 'product_info']

    def get_receipt_name(self, obj):
        return f'{obj.receipt.id}# {obj.receipt.user.username}, {obj.receipt.receipt_date}'

    def get_supermarket(self, obj):
        return obj.receipt.supermarket.name
