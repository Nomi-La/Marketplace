from rest_framework import serializers

from product.models import Product, ProductMarket
from receipt.serializers import SupermarketCustomSerializer
from supermarket.models import Supermarket


class ProductDefaultSerializer(serializers.ModelSerializer):
    retail_chains = serializers.SerializerMethodField()
    products_count = serializers.SerializerMethodField()
    supermarket = SupermarketCustomSerializer(read_only=True)
    lowest_price = serializers.SerializerMethodField()
    highest_price = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = ['id', 'name', 'category', 'avg_price', 'highest_price', 'lowest_price', 'supermarket',
                  'retail_chains',
                  'products_count']

    def get_retail_chains(self, obj):
        return [r_chain.name for r_chain in obj.retail_chains.all()]

    def get_products_count(self, obj):
        return obj.receipt_products.all().count()

    def get_lowest_price(self, obj):
        if obj.lowest_price:
            return {
                "price": obj.lowest_price.price,
                "discount": obj.lowest_price.discount,
                "supermarket": obj.lowest_price.supermarket.name,
                "date": obj.lowest_price.date,
            }
        return 0

    def get_highest_price(self, obj):
        if obj.highest_price:
            return {
                "price": obj.highest_price.price,
                "discount": obj.highest_price.discount,
                "supermarket": obj.highest_price.supermarket.name,
                "date": obj.highest_price.date,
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

# class ProductPatchNameSerializer(serializers.ModelSerializer):
#     retail_chains = serializers.SerializerMethodField()
#     products_count = serializers.SerializerMethodField()
#
#     class Meta:
#         model = Product
#         fields = ['id', 'name', 'category', 'lowest_price', 'avg_price', 'highest_price', 'retail_chains',
#                   'products_count']
#         read_only_fields = ['id', 'category', 'lowest_price', 'avg_price', 'highest_price', 'retail_chains',
#                   'products_count']
#
#     def get_retail_chains(self, obj):
#         return [r_chain.name for r_chain in obj.retail_chains.all()]
#
#     def get_products_count(self, obj):
#         return obj.receipt_products.all().count()
