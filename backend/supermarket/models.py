from django.db import models

from address.models import Address
from product.models import Product


class RetailChain(models.Model):
    name = models.CharField(max_length=255)
    products = models.ManyToManyField(Product, blank=True, related_name='retail_chains')

    def __str__(self):
        return self.name


class Supermarket(models.Model):
    retail_chain = models.ForeignKey(RetailChain, on_delete=models.CASCADE, related_name='supermarkets')
    name = models.CharField(max_length=255)
    address = models.OneToOneField(Address, on_delete=models.CASCADE, blank=True, null=True)

    def __str__(self):
        return f"{self.name} ({self.retail_chain})"
