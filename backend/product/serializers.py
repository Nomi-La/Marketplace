from rest_framework import serializers

from product.models import Product, ProductMarket
from receipt.serializers import SupermarketCustomSerializer
from supermarket.models import Supermarket


class ProductDefaultSerializer(serializers.ModelSerializer):
    retail_chains = serializers.SerializerMethodField()
    receipt_products = serializers.SerializerMethodField()
    lowest_price = serializers.SerializerMethodField()
    highest_price = serializers.SerializerMethodField()
    update_date = serializers.DateTimeField(format="%d/%m/%Y", read_only=True)

    class Meta:
        model = Product
        fields = ['id', 'name', 'category', 'avg_price', 'update_date',
                  'lowest_price', 'highest_price', 'receipt_products', 'retail_chains']

    def get_retail_chains(self, obj):
        return [r_chain.name for r_chain in obj.retail_chains.all()]

    def get_receipt_products(self, obj):
        return obj.receipt_products.all().count()

    def get_lowest_price(self, obj):
        if obj.lowest_price:
            if obj.lowest_price.receipt_product and obj.lowest_price.receipt_product.receipt:
                supermarket_data = SupermarketCustomSerializer(obj.lowest_price.receipt_product.receipt.supermarket).data
            else:
                supermarket_data = None
            return {
                "price": obj.lowest_price.price,
                "discount": obj.lowest_price.discount,
                "date": obj.lowest_price.date.strftime("%d/%m/%Y") if obj.lowest_price.date else None,
                "supermarket": supermarket_data,
            }
        return 0

    def get_highest_price(self, obj):
        if obj.highest_price:
            if obj.highest_price.receipt_product and obj.highest_price.receipt_product.receipt:
                supermarket_data = SupermarketCustomSerializer(obj.highest_price.receipt_product.receipt.supermarket).data
            else:
                supermarket_data = None
            return {
                "price": obj.highest_price.price,
                "discount": obj.highest_price.discount,
                "date": obj.highest_price.date.strftime("%d/%m/%Y") if obj.highest_price.date else None,
                "supermarket": supermarket_data,
            }
        return 0


class ProductMarketSerializer(serializers.ModelSerializer):
    receipt_products = serializers.SerializerMethodField()
    product = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all(), write_only=True)
    supermarket = serializers.PrimaryKeyRelatedField(queryset=Supermarket.objects.all(), write_only=True)
    product_name = serializers.CharField(source='product.name', read_only=True)
    supermarket_name = serializers.CharField(source='supermarket.name', read_only=True)

    class Meta:
        model = ProductMarket
        fields = ['id', 'receipt_products',
                  'product', 'product_name',
                  'supermarket', 'supermarket_name',
                  'price', 'discount_price', 'date']

    def get_receipt_products(self, obj):
        return obj.receipt_products.all().count()
