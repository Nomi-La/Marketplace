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


class ReceiptSerializer(serializers.ModelSerializer):
    user = serializers.CharField(source='user.username', read_only=True)
    receipt_products = serializers.SerializerMethodField()
    supermarket_data = SupermarketCustomSerializer(source='supermarket', read_only=True)
    supermarket = serializers.CharField(source='supermarket.name', read_only=True)
    supermarket_id = serializers.PrimaryKeyRelatedField(source='supermarket', queryset=Supermarket.objects.all(),
                                                        write_only=True)
    upload_date = serializers.DateTimeField(format="%d %B %Y, %H:%M", read_only=True)  # "18 July 2025, 14:32"

    class Meta:
        model = Receipt
        fields = ['id', 'user', 'image', 'total', 'supermarket', 'receipt_date', 'parsed_date', 'supermarket_id',
                  'upload_date',
                  'supermarket_data', 'receipt_products']

    def get_receipt_products(self, obj):
        return [r_product.product.name for r_product in obj.receipt_products.all()]


class ReceiptProductSerializer(serializers.ModelSerializer):
    product_info = serializers.SerializerMethodField()
    product = serializers.CharField(source='product.name', read_only=True)
    supermarket = SupermarketCustomSerializer(source='receipt.supermarket', read_only=True)
    product_id = serializers.PrimaryKeyRelatedField(source='product', queryset=Product.objects.all(), write_only=True)
    receipt = serializers.PrimaryKeyRelatedField(queryset=Receipt.objects.all(), write_only=True)
    pricing = serializers.SerializerMethodField()
    receipt_title = serializers.SerializerMethodField(source='receipt')

    class Meta:
        model = ReceiptProduct
        fields = ['id', 'product', 'unit_price', 'receipt',
                  'product_id', 'pricing', 'amount', 'price', 'discount', 'total_price',
                  'receipt_title', 'product_info', 'supermarket']
        extra_kwargs = {
            'amount': {'write_only': True},
            'price': {'write_only': True},
            'discount': {'write_only': True},
            'total_price': {'write_only': True},
        }

    def get_product_info(self, obj):
        lowest_price = obj.product.lowest_price.price if obj.product.lowest_price else 0
        highest_price = obj.product.highest_price.price if obj.product.highest_price else 0
        return {
            "id": obj.product.id,
            "name": obj.product.name,
            "category": obj.product.category,
            "avg_price": obj.product.avg_price,
            "lowest_price": lowest_price,
            "highest_price": highest_price,
            "update_date": obj.product.update_date.strftime("%d/%m/%Y") if obj.product.update_date else None,
        }

    def get_pricing(self, obj):
        return {
            "amount": obj.amount,
            "price": obj.price,
            "discount": obj.discount,
            "total_price": obj.total_price
        }

    def get_receipt_title(self, obj):
        if hasattr(obj.receipt, 'parsed_date') and obj.receipt.parsed_date:
            date = obj.receipt.parsed_date.strftime("%d/%m/%Y")
        else:
            date = obj.receipt.receipt_date

        return f'#{obj.receipt.id}, {obj.receipt.user.username.title()}, {date}'
