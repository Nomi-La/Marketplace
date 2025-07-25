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
        serializer.save(user=self.request.user)


class ReceiptGetUpdateDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = Receipt.objects.all()
    serializer_class = ReceiptSerializer
    permission_classes = [IsAdminOwnerReceipt]  # including read only


class ReceiptProductListOrCreateView(FilterMixin, ListCreateAPIView):
    queryset = ReceiptProduct.objects.all()
    serializer_class = ReceiptProductSerializer
    permission_classes = [IsAuthenticated]
    filter_fields = {
        "id": "receipt__id",
        'name': "product__name__icontains"
    }


class ReceiptProductGetUpdateDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = ReceiptProduct.objects.all()
    serializer_class = ReceiptProductSerializer
    permission_classes = [IsAdminOwnerReceiptProduct]  # or read only
