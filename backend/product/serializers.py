from rest_framework import serializers

from product.models import Product, ProductMarket, Price
from receipt.serializers import SupermarketCustomSerializer
from supermarket.models import Supermarket


class PriceSerializer(serializers.ModelSerializer):
    supermarket = SupermarketCustomSerializer(source='receipt_product.receipt.supermarket', read_only=True)
    date = serializers.DateField(format="%d/%m/%Y", read_only=True)

    class Meta:
        model = Price
        fields = ['price', 'discount', 'date', 'supermarket']


class ProductDefaultSerializer(serializers.ModelSerializer):
    retail_chains = serializers.SerializerMethodField()
    receipt_products = serializers.SerializerMethodField()
    lowest_info = PriceSerializer(source='lowest_price', read_only=True)
    highest_info = PriceSerializer(source='highest_price', read_only=True)
    update_date = serializers.DateTimeField(format="%d/%m/%Y", read_only=True)
    lowest_price = serializers.DecimalField(source='lowest_price.price', read_only=True, decimal_places=2,
                                            max_digits=10)
    highest_price = serializers.DecimalField(source='highest_price.price', read_only=True, decimal_places=2,
                                             max_digits=10)

    class Meta:
        model = Product
        fields = ['id', 'name', 'category', 'avg_price', 'update_date',
                  'lowest_price', 'highest_price', 'lowest_info', 'highest_info', 'receipt_products', 'retail_chains']

    def get_retail_chains(self, obj):
        return [r_chain.name for r_chain in obj.retail_chains.all()]

    def get_receipt_products(self, obj):
        return obj.receipt_products.all().count()


class ProductMarketSerializer(serializers.ModelSerializer):
    receipt_products = serializers.SerializerMethodField()
    product_id = serializers.PrimaryKeyRelatedField(source='product', queryset=Product.objects.all(), write_only=True)
    supermarket_id = serializers.PrimaryKeyRelatedField(source='supermarket', queryset=Supermarket.objects.all(),
                                                        write_only=True)
    product = serializers.CharField(source='product.name', read_only=True)
    supermarket = SupermarketCustomSerializer()
    price = serializers.DecimalField(source='price.price', read_only=True, max_digits=10, decimal_places=2)
    price_id = serializers.PrimaryKeyRelatedField(source='price', queryset=Price.objects.all(), write_only=True)
    date = serializers.DateField(source='price.date', read_only=True, format="%d/%m/%Y")
    discount = serializers.BooleanField(source='price.discount', read_only=True)

    class Meta:
        model = ProductMarket
        fields = ['id', 'product', 'price', 'discount', 'date', 'supermarket', 'receipt_products',
                  'supermarket_id', 'product_id', 'price_id']

    def get_receipt_products(self, obj):
        return obj.receipt_products.all().count()
