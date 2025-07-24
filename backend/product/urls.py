from django.urls import path

from product.views import ProductListOrCreateView, ProductGetPatchDeleteView, ProductMarketListCreateView, \
    ProductMarketGetPatchDeleteView

urlpatterns = [
    path('', ProductListOrCreateView.as_view()),
    path('<int:pk>/', ProductGetPatchDeleteView.as_view()),
    path('market/', ProductMarketListCreateView.as_view()),
    path('market/<int:pk>/', ProductMarketGetPatchDeleteView.as_view())
]
