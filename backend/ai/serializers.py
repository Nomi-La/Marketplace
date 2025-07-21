from rest_framework import serializers


class ReceiptRequestSerializer(serializers.Serializer):
    image = serializers.ImageField()


class ProductSerializer(serializers.Serializer):
    name = serializers.CharField()
    category = serializers.CharField()
    price = serializers.FloatField()
    discount = serializers.FloatField()
    total_price = serializers.FloatField()
    date = serializers.DateField()


class RetailChainAiSerializer(serializers.Serializer):
    name = serializers.CharField()


class SupermarketSerializer(serializers.Serializer):
    name = serializers.CharField()
    retail_chain = RetailChainAiSerializer()


class ReceiptResponseSerializer(serializers.Serializer):
    receipt_date = serializers.DateField()
    upload_date = serializers.DateField()
    total = serializers.FloatField()
    products = ProductSerializer(many=True)
    supermarket = SupermarketSerializer()
