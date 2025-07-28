from django.core.exceptions import ValidationError
from rest_framework import serializers
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import IsAuthenticated

from supermarket.models import RetailChain, Supermarket
from supermarket.permissions import IsAdminOrReadOnly
from supermarket.serializers import RetailChainSerializer, SupermarketDefaultSerializer
from utils.fitler_mixin import FilterMixin


class RetailChainGetOrCreateView(ListCreateAPIView):
    queryset = RetailChain.objects.all()
    serializer_class = RetailChainSerializer
    permission_classes = [IsAdminOrReadOnly]

    def perform_create(self, serializer):
        try:
            serializer.save()
        except ValidationError as e:
            raise serializers.ValidationError(str(e))


class RetailChainGetPatchDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = RetailChain.objects.all()
    serializer_class = RetailChainSerializer
    permission_classes = [IsAdminOrReadOnly]


class SupermarketGetOrCreateView(FilterMixin, ListCreateAPIView):
    queryset = Supermarket.objects.all()
    serializer_class = SupermarketDefaultSerializer
    permission_classes = [IsAuthenticated]
    filter_fields = {
        'name': 'name__icontains',  # supermarket name
        # supermarket city | street | zip_code
        'address': ['address__street__icontains',
                    'address__zip_code__icontains',
                    'address__city__icontains'
                    ],

        'id': 'id',  # supermarket id -unique
    }

    def perform_create(self, serializer):
        try:
            serializer.save()
        except ValidationError as e:
            raise serializers.ValidationError(str(e))


class SupermarketGetPatchDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = Supermarket.objects.all()
    serializer_class = SupermarketDefaultSerializer
    permission_classes = [IsAuthenticated]
