from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import IsAuthenticated

from address.models import Address
from address.permissions import OwnerOrReadAndAdminEditOnly
from address.serializers import AddressSerializer


class AddressGetCreateView(ListCreateAPIView):
    queryset = Address.objects.all()
    serializer_class = AddressSerializer
    permission_classes = [IsAuthenticated]


class AddressGetPatchDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = Address.objects.all()
    serializer_class = AddressSerializer
    permission_classes = [IsAuthenticated, OwnerOrReadAndAdminEditOnly]
