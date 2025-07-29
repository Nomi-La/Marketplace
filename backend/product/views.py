from django.core.exceptions import ValidationError
from rest_framework import serializers
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import IsAuthenticated, AllowAny

from product.models import Product, ProductMarket
from product.serializers import ProductDefaultSerializer, ProductMarketSerializer
from supermarket.permissions import IsAdminOrReadOnly
from utils.fitler_mixin import FilterMixin


class ProductListOrCreateView(FilterMixin, ListCreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductDefaultSerializer
    permission_classes = [IsAuthenticated]
    filter_fields = {
        "name": 'name__icontains',
        'category': 'category__icontains'
    }

    def perform_create(self, serializer):
        try:
            serializer.save()
        except ValidationError as e:
            raise serializers.ValidationError(str(e))


class ProductGetPatchDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductDefaultSerializer
    permission_classes = [IsAdminOrReadOnly]


# class ProductPatchNameView(UpdateAPIView):
#     queryset = Product.objects.all()
#     serializer_class = ProductPatchNameSerializer
#     permission_classes = [IsAuthenticated]

class ProductMarketListCreateView(FilterMixin, ListCreateAPIView):
    queryset = ProductMarket.objects.all()
    serializer_class = ProductMarketSerializer
    permission_classes = [AllowAny]
    filter_fields = {
        'product_name': 'product__name__icontains',
        'product': 'product__id',
        'supermarket': 'supermarket__name__icontains',  # supermarket name
        # supermarket city | street | zip_code
        'supermarket_address': ['supermarket__address__street__icontains',
                                'supermarket__address__zip_code__icontains',
                                'supermarket__address__city__icontains'
                                ],

        'supermarket_id': 'supermarket__id',  # supermarket id -unique
    }


class ProductMarketGetPatchDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = ProductMarket.objects.all()
    serializer_class = ProductMarketSerializer
    permission_classes = [IsAdminOrReadOnly]

# search examples:
# product name: /?name=milk
# supermarket name: /?supermarket=Migros
# supermarket city /?supermarket_address=Zurich
# supermarket exact id: /?supermarket_id=7
# combined search: /?name=milk&supermarket_address=Zurich
