# urls.py

from django.urls import path

from .views import analyze_receipt

urlpatterns = [
    path('analyze-receipt/', analyze_receipt, name='analyze_receipt'),
]
