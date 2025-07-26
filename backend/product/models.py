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
    receipt_product = models.OneToOneField('receipt.ReceiptProduct', on_delete=models.CASCADE,
                                           related_name='price_pitch', null=True, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    date = models.CharField(max_length=10, default='-')
    supermarket = models.ForeignKey(Supermarket, on_delete=models.CASCADE,
                                    blank=True, null=True,
                                    related_name='best_products')
    last_price = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True, related_name='next_prices')
    product = models.ForeignKey(Product, on_delete=models.CASCADE,
                                related_name='prices', null=True, blank=True)
    discount = models.BooleanField(default=False)

    def __str__(self):
        label = "-"
        if hasattr(self, 'low'):
            label = 'Lowest'
        elif hasattr(self, 'high'):
            label = 'Highest'

        product_name = self.product.name.title() if self.product else "-"
        supermarket_name = self.supermarket.name.title() if self.supermarket else "-"
        discount = '| discount!' if self.discount else ''

        return f'{product_name}, ({label}) <<<{self.price}>>> | {self.date} | {supermarket_name} {discount}'


class ProductMarket(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE,
                                related_name='product_markets')
    supermarket = models.ForeignKey('supermarket.Supermarket', on_delete=models.CASCADE,
                                    related_name='product_markets')
    date = models.CharField(max_length=100, default='-')
    price = models.OneToOneField('Price', on_delete=models.SET_NULL,
                                 related_name='product_market', null=True)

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
