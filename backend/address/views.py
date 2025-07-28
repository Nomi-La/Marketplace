from django.core.exceptions import ValidationError
from django.db.models import Q
from rest_framework import serializers
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import IsAuthenticated

from address.models import Address
from address.permissions import OwnerOrReadAndAdminEditOnly
from address.serializers import AddressSerializer


class AddressGetCreateView(ListCreateAPIView):
    serializer_class = AddressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.is_superuser:
            return Address.objects.all()
        return Address.objects.filter(Q(user=user) | Q(supermarket__isnull=False))

    def perform_create(self, serializer):
        try:
            if not serializer.validated_data.get('supermarket'):
                serializer.save(user=self.request.user)
            else:
                serializer.save()

        except ValidationError as e:
            raise serializers.ValidationError(str(e))


class AddressGetPatchDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = Address.objects.all()
    serializer_class = AddressSerializer
    permission_classes = [OwnerOrReadAndAdminEditOnly, IsAuthenticated]
