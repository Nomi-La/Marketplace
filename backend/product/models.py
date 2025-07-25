from django.core.exceptions import ValidationError
from django.db import models

from supermarket.models import Supermarket


class Product(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100, blank=True)
    avg_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    lowest_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    highest_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    lowest_last = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    highest_last = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    update_date = models.DateTimeField(auto_now=True)
    supermarket = models.ForeignKey(Supermarket, on_delete=models.SET_NULL,
                                       blank=True, null=True,
                                       related_name='best_products')
    supermarket_last = models.IntegerField(blank=True, null=True)
    # number of comparison -each receipt count as 1.

    def __str__(self):
        return f'{self.id} {self.name.title()}'


class ProductMarket(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE,
                                related_name='product_markets')
    supermarket = models.ForeignKey('supermarket.Supermarket', on_delete=models.CASCADE,
                                    related_name='product_markets')
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0, null=True)
    discount_price = models.DecimalField(max_digits=10, decimal_places=2, default=0, null=True)
    date = models.CharField(max_length=100, default='-')
    last_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    last_discount_p = models.DecimalField(max_digits=10, decimal_places=2, default=0)


    def __str__(self):
        return f'{self.id}> {self.product.name.title()}, {self.supermarket.name}'

    def save(self, *args, **kwargs):
        existing = ProductMarket.objects.filter(product=self.product, supermarket=self.supermarket)
        if self.pk:
            existing = existing.exclude(pk=self.pk)
        if existing.exists():
            raise ValidationError(
                "The product-market already exists")
        super().save(*args, **kwargs)
