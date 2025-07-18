from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView
from rest_framework.permissions import IsAuthenticated
from customUser.permissions import IsOwnerOrAdmin
from receipt.models import Receipt, ReceiptProduct
from receipt.serializers import ReceiptSerializer, ReceiptProductSerializer


class ReceiptListOrCreateView(ListCreateAPIView):
    queryset = Receipt.objects.all()
    serializer_class = ReceiptSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ReceiptGetUpdateDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = Receipt.objects.all()
    serializer_class = ReceiptSerializer
    permission_classes = [IsOwnerOrAdmin]  # including read only


class ReceiptProductListOrCreateView(ListCreateAPIView):
    queryset = ReceiptProduct.objects.all()
    serializer_class = ReceiptProductSerializer
    permission_classes = [IsAuthenticated]


class ReceiptProductGetUpdateDeleteView(RetrieveUpdateDestroyAPIView):
    queryset = ReceiptProduct.objects.all()
    serializer_class = ReceiptProductSerializer
    permission_classes = [IsOwnerOrAdmin]  # or read only
