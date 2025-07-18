from django.urls import path

from address.views import AddressGetCreateView, AddressGetPatchDeleteView

urlpatterns = [
    path('', AddressGetCreateView.as_view()),
    path('<int:pk>/', AddressGetPatchDeleteView.as_view()),
]
