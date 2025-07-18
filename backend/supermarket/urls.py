from django.urls import path

from supermarket.views import RetailChainGetOrCreateView, RetailChainGetPatchDeleteView, SupermarketGetOrCreateView, \
    SupermarketGetPatchDeleteView

urlpatterns = [
    path('retail-chains/', RetailChainGetOrCreateView.as_view()),
    path('retail-chains/<int:pk>/', RetailChainGetPatchDeleteView.as_view()),
    path('', SupermarketGetOrCreateView.as_view()),
    path('<int:pk>/', SupermarketGetPatchDeleteView.as_view()),
]
