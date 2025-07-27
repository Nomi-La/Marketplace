from django.core.exceptions import ValidationError
from django.db import models

from supermarket.models import Supermarket


class Product(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100, default='')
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
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    discount = models.BooleanField(default=False)
    date = models.DateField(blank=True, null=True)

    last_low = models.OneToOneField('self',
                                    on_delete=models.SET_NULL,
                                    null=True, blank=True,
                                    related_name='next_low')
    last_high = models.OneToOneField('self',
                                     on_delete=models.SET_NULL,
                                     null=True, blank=True,
                                     related_name='next_high')
    last_pm_price = models.OneToOneField('self', on_delete=models.SET_NULL,
                                         null=True, blank=True,
                                         related_name='next_pm_price')

    def __str__(self):
        label = "-"
        if hasattr(self, 'low'):
            label = 'Lowest'
        elif hasattr(self, 'high'):
            label = 'Highest'
        try:
            product_name = self.receipt_product.product.name.title()
            supermarket_name = self.receipt_product.receipt.supermarket.name.title()
        except AttributeError:
            product_name = supermarket_name = ''

        discount = '| discount!' if self.discount else ''

        return f'{product_name}, ({label}) <<<{self.price}>>> | {self.date} | {supermarket_name} {discount}'


class ProductMarket(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE,
                                related_name='product_markets')
    supermarket = models.ForeignKey('supermarket.Supermarket', on_delete=models.CASCADE,
                                    related_name='product_markets')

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

# product = models.ForeignKey(Product, on_delete=models.CASCADE,
#                            related_name='prices')
# supermarket = models.ForeignKey(Supermarket, on_delete=models.CASCADE,
#                                related_name='best_products')
