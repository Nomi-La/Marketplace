from django.urls import path

from product.views import ProductListOrCreateView, ProductGetPatchDeleteView

urlpatterns = [
    path('', ProductListOrCreateView.as_view()),
    path('<int:pk>/', ProductGetPatchDeleteView.as_view()),
]
