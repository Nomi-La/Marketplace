from rest_framework.generics import ListCreateAPIView

from supermarket.models import RetailChain


class RetailChainGetOrCreateView(ListCreateAPIView):
    queryset = RetailChain.objects.all()