from decimal import Decimal

from django.db import models

import product.models
from product.models import Product
from project import settings
from supermarket.models import Supermarket


# Create your models here.


class Receipt(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='receipts')
    image = models.ImageField(upload_to='receipts/')
    upload_date = models.DateTimeField(auto_now_add=True)
    superMarket = models.ForeignKey(Supermarket, on_delete=models.CASCADE, related_name='receipts')
    """
    We use a CharField instead of a DateField for receipt_date because the date
    is extracted from the scanned receipt as raw text. Receipts may contain dates
    in various non-standard formats (e.g., "15/07/2025", "July 15th, 2025 - 08:32", etc.),
    which makes direct parsing into a DateField unreliable.
    If needed, we can add a separate parsed_date field in the future to store
    a cleaned and validated date.
    """
    receipt_date = models.CharField(max_length=100)

    @property
    def products(self):
        return [rp.product for rp in self.receipt_products.all()]

    total = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"Receipt #{self.id} - {self.user.username}"


class ReceiptProduct(models.Model):
    receipt = models.ForeignKey(Receipt, on_delete=models.CASCADE, related_name='receipt_products')
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='receipt_products')

    @property
    def category(self):
        """Returns the category of the linked product."""
        return self.product.category

    @property
    def date(self):
        """Returns the receipt date this product belongs to."""
        return self.receipt.receipt_date

    amount = models.PositiveIntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    discount = models.DecimalField(max_digits=5, decimal_places=2, default=0, blank=True, null=True)
    # We need to confirm how the discount is displayed on the different receipts

    total_price = models.DecimalField(max_digits=10, decimal_places=2, blank=True, editable=False)

    def save(self, *args, **kwargs):
        """
        Override the default save method to automatically calculate total_price
        based on amount, price, and discount before saving the object to the database.
        """
        discount = self.discount if self.discount is not None else Decimal('0')
        discounted_price = self.price * (Decimal('1') - discount / Decimal('100'))
        self.total_price = discounted_price * self.amount

        unit_price= discounted_price / self.amount
        product_i = self.product
        if self._state.adding:
            if product_i.avg_price:
                product_i.avg_price = (unit_price + product_i.avg_price)/2
            else:
                product_i.avg_price = unit_price

            if product_i.lowest_price:
                product_i.lowest_price = unit_price if product_i.lowest_price > unit_price else product_i.lowest_price
            else:
                product_i.lowest_price = unit_price

            if product_i.highest_price:
                product_i.highest_price = unit_price if product_i.highest_price < unit_price else product_i.highest_price
            else:
                product_i.highest_price = unit_price

            product_i.comparison_amount = (product_i.comparison_amount or 0) + 1
            product_i.save()

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.product.name} on {self.receipt.receipt_date} - Receipt #{self.receipt.id} - {self.receipt.user.username}"
