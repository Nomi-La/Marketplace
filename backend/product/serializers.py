from rest_framework import serializers
from rest_framework.templatetags.rest_framework import highlight_code

from product.models import Product

class ProductDefaultSerializer(serializers.ModelSerializer):
    retail_chains = serializers.SerializerMethodField()
    products_count = serializers.SerializerMethodField()
    class Meta:
        model = Product
        fields = ['id', 'name', 'category', 'lowest_price', 'avg_price', 'highest_price', 'retail_chains', 'products_count']

    def get_retail_chains(self, obj):
        return [r_chain.name for r_chain in obj.retail_chains.all()]
    def get_products_count(self, obj):
        return obj.receipt_products.all().count()