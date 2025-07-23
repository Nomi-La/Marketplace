from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import IsAuthenticated

from product.models import Product
from product.permissions import OnlyAdminDelete
from product.serializers import ProductDefaultSerializer
from utils.fitler_mixin import FilterMixin


class ProductListOrCreateView(FilterMixin, ListCreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductDefaultSerializer
    permission_classes = [IsAuthenticated]
    filter_fields = {
        "name": 'name__icontains',  # product name

        'supermarket': 'receipt_products__receipt__supermarket__name__icontains',  # supermarket name

        'supermarket_address': ['receipt_products__receipt__supermarket__address__street__icontains',
                                # supermarket street
                                'receipt_products__receipt__supermarket__address__zip_code__icontains',
                                # supermarket zip-code
                                'receipt_products__receipt__supermarket__address__city__icontains'  # supermarket city
                                ],

        'supermarket_id': 'receipt_products__receipt__supermarket__id',  # supermarket id -unique

        # search examples:
        # product name: /?name=milk
        # supermarket name: /?supermarket=Migros
        # supermarket city /?supermarket_address=Zurich
        # supermarket exact id: /?supermarket_id=7
        # combinated search: /?name=milk&supermarket_address=Zurich

    }


class ProductGetPatchDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductDefaultSerializer
    permission_classes = [OnlyAdminDelete, IsAuthenticated]
