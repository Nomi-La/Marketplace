from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView, UpdateAPIView
from rest_framework.permissions import IsAuthenticated

from product.models import Product, ProductMarket
from product.permissions import OnlyAdminDelete
from product.serializers import ProductDefaultSerializer, ProductMarketSerializer, ProductPatchNameSerializer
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
    permission_classes = [IsAuthenticated]
    filter_fields = {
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
