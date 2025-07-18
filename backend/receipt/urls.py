from django.urls import path

from receipt.views import ReceiptListOrCreateView, ReceiptGetUpdateDeleteView, ReceiptProductListOrCreateView, \
    ReceiptProductGetUpdateDeleteView

urlpatterns = [
    path('', ReceiptListOrCreateView.as_view()),
    path('<int:pk>/', ReceiptGetUpdateDeleteView.as_view()),
    path('receipt-products/', ReceiptProductListOrCreateView.as_view()),
    path('receipt-products/<int:pk>/', ReceiptProductGetUpdateDeleteView.as_view()),
]
