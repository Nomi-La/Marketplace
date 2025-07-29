from django.core.exceptions import ValidationError
from rest_framework import serializers
from rest_framework.exceptions import PermissionDenied
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import IsAuthenticated

from receipt.models import Receipt, ReceiptProduct
from receipt.permissions import IsAdminOwnerReceipt, IsAdminOwnerReceiptProduct
from receipt.serializers import ReceiptSerializer, ReceiptProductSerializer
from utils.fitler_mixin import FilterMixin


class ReceiptListOrCreateView(ListCreateAPIView):
    serializer_class = ReceiptSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.is_superuser:
            return Receipt.objects.all()
        return Receipt.objects.filter(user=user)

    def perform_create(self, serializer):
        try:
            serializer.save(user=self.request.user)
        except ValidationError as e:
            raise serializers.ValidationError(str(e))


class ReceiptGetUpdateDeleteView(RetrieveUpdateDestroyAPIView):
    serializer_class = ReceiptSerializer
    permission_classes = [IsAdminOwnerReceipt]  # including read only

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.is_superuser:
            return Receipt.objects.all()
        return Receipt.objects.filter(user=user)


class ReceiptProductListOrCreateView(FilterMixin, ListCreateAPIView):
    serializer_class = ReceiptProductSerializer
    permission_classes = [IsAuthenticated]
    filter_fields = {
        "id": "receipt__id",
        'name': "product__name__icontains"
    }

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.is_superuser:
            base_qs =  ReceiptProduct.objects.all()
        else:
            base_qs = ReceiptProduct.objects.filter(receipt__user=user)

        return self.filter_queryset(base_qs)

    def perform_create(self, serializer):

        receipt = serializer.validated_data['receipt']
        user = self.request.user

        if receipt.user != user:
            raise PermissionDenied("You are not allowed to add products to someone else's receipt.")

        try:
            serializer.save()
        except ValidationError as e:
            raise serializers.ValidationError(str(e))


class ReceiptProductGetUpdateDeleteView(RetrieveUpdateDestroyAPIView):
    serializer_class = ReceiptProductSerializer
    permission_classes = [IsAdminOwnerReceiptProduct]  # or read only

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.is_superuser:
            return ReceiptProduct.objects.all()
        return ReceiptProduct.objects.filter(receipt__user=user)
