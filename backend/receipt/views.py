from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import IsAuthenticated

from receipt.models import Receipt, ReceiptProduct
from receipt.permissions import IsAdminOwnerReceipt, IsAdminOwnerReceiptProduct
from receipt.serializers import ReceiptSerializer, ReceiptProductSerializer
from utils.fitler_mixin import FilterMixin


class ReceiptListOrCreateView(FilterMixin, ListCreateAPIView):
    serializer_class = ReceiptSerializer
    permission_classes = [IsAuthenticated]
    filter_fields = {
        'user': 'user__id'
    }

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.is_superuser:
            return Receipt.objects.all()
        return Receipt.objects.filter(user=user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ReceiptGetUpdateDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = Receipt.objects.all()
    serializer_class = ReceiptSerializer
    permission_classes = [IsAdminOwnerReceipt]  # including read only


class ReceiptProductListOrCreateView(FilterMixin, ListCreateAPIView):
    serializer_class = ReceiptProductSerializer
    permission_classes = [IsAuthenticated]
    filter_fields = {
        'user': 'receipt__user__id'
    }

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.is_superuser:
            return ReceiptProduct.objects.all()
        return ReceiptProduct.objects.filter(receipt__user=user)


class ReceiptProductGetUpdateDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = ReceiptProduct.objects.all()
    serializer_class = ReceiptProductSerializer
    permission_classes = [IsAdminOwnerReceiptProduct]  # or read only
