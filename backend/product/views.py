from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import IsAuthenticated, AllowAny

from product.models import Product
from product.permissions import OnlyAdminDelete
from product.serializers import ProductDefaultSerializer


class ProductListOrCreateView(ListCreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductDefaultSerializer
    permission_classes = [AllowAny]


class ProductGetPatchDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductDefaultSerializer
    permission_classes = [OnlyAdminDelete, IsAuthenticated]
