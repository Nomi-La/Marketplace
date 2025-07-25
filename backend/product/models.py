from django.core.exceptions import ValidationError
from django.db import models

from supermarket.models import Supermarket

class Product(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100, blank=True)
    avg_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    lowest_price = models.OneToOneField('Price', on_delete=models.SET_NULL,
                                blank=True, null=True, related_name='low')
    highest_price = models.OneToOneField('Price', on_delete=models.SET_NULL,
                                blank=True, null=True, related_name='high')
    update_date = models.DateTimeField(auto_now=True)



    # number of comparison -each receipt count as 1.

    def __str__(self):
        return f'{self.id} {self.name.title()}'

class Price(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='prices')
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    date = models.CharField(max_length=10, default=0)
    supermarket = models.ForeignKey(Supermarket, on_delete=models.CASCADE,
                                    blank=True, null=True,
                                    related_name='best_products')
    last_price = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True, related_name='next_prices')

    last_supermarket = models.ForeignKey(Supermarket, on_delete=models.SET_NULL, null=True, blank=True,
                                         related_name='+')
    last_date = models.CharField(max_length=10, default=0)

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
