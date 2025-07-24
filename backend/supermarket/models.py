from django.core.exceptions import ValidationError
from django.db import models

from product.models import Product


class RetailChain(models.Model):
    name = models.CharField(max_length=255)
    products = models.ManyToManyField(Product, blank=True, related_name='retail_chains')

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        existing = RetailChain.objects.filter(name__iexact=self.name)
        if self.pk:
            existing = existing.exclude(pk=self.pk)
        if existing.exists():
            raise ValidationError(f"{self.name.title()} is already on out list!")
        super().save(*args, **kwargs)


class Supermarket(models.Model):
    retail_chain = models.ForeignKey(RetailChain, on_delete=models.CASCADE, related_name='supermarkets')
    name = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.id}. {self.name} ({self.retail_chain.name})"

    def save(self, *args, **kwargs):

        existing = Supermarket.objects.filter(name__iexact=self.name, retail_chain=self.retail_chain)
        if self.pk:
            existing = existing.exclude(pk=self.pk)
        if existing.exists():
            raise ValidationError("Supermarket on this name already exists!!")

        # if we have an address
        if getattr(self, 'address', None):
            existing2 = Supermarket.objects.filter(retail_chain=self.retail_chain, address=self.address)
            if self.pk:
                existing2 = existing2.exclude(pk=self.pk)
            if existing2.exists():
                raise ValidationError("Supermarket already exists!!")

        super().save(*args, **kwargs)
