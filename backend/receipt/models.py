from datetime import datetime

from django.core.exceptions import ValidationError
from django.db import models

from product.models import Product, ProductMarket, Price
from project import settings
from supermarket.models import Supermarket


# Create your models here.


class Receipt(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='receipts')
    image = models.ImageField(upload_to='receipts/')
    upload_date = models.DateTimeField(auto_now_add=True)
    supermarket = models.ForeignKey(Supermarket, on_delete=models.CASCADE, related_name='receipts')
    """
    We use a CharField instead of a DateField for receipt_date because the date
    is extracted from the scanned receipt as raw text. Receipts may contain dates
    in various non-standard formats (e.g., "15/07/2025", "July 15th, 2025 - 08:32", etc.),
    which makes direct parsing into a DateField unreliable.
    If needed, we can add a separate parsed_date field in the future to store
    a cleaned and validated date.
    """
    receipt_date = models.CharField(max_length=100)
    parsed_date = models.DateField(blank=True, null=True)

    @property
    def products(self):
        return [rp.product for rp in self.receipt_products.all()]

    total = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"Receipt #{self.id} - {self.user.username}"

    def save(self, *args, **kwargs):
        similar_receipts = Receipt.objects.filter(user=self.user, supermarket=self.supermarket,
                                                  receipt_date=self.receipt_date, total=self.total)
        if similar_receipts.exists():
            raise ValidationError("The receipt already exists!")

        # try to parse date
        try:
            self.parsed_date = datetime.strptime(self.receipt_date[:10], "%d/%m/%Y").date()
        except Exception:
            self.parsed_date = None

        super().save(*args, **kwargs)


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

    amount = models.DecimalField(max_digits=10, decimal_places=3)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    discount = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    # We need to confirm how the discount is displayed on the different receipts

    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    product_market = models.ForeignKey(ProductMarket,
                                       on_delete=models.SET_NULL,
                                       related_name='receipt_products',
                                       blank=True,
                                       null=True)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    price_info = models.OneToOneField(Price, on_delete=models.CASCADE,
                                      related_name='receipt_product')

    class Meta:
        unique_together = ('receipt', 'product')

    def calculate_unit(self, *args, **kwargs):
        amount = self.amount
        price = self.price
        discount = self.discount
        total = self.total_price

        if self.receipt.supermarket.retail_chain.name == 'Migros':
            if round((price * amount) - discount, 1) != round(total, 1):
                percentage = total * 100 / (discount + total)
                unit_price = price * percentage / 100
            else:
                unit_price = total / amount
        # coop
        elif self.receipt.supermarket.retail_chain.name == 'Coop':
            unit_price = total / amount
        else:
            raise ValidationError("Supermarket retail chain is not valid yet.")

        return unit_price

    def connect_chain(self, price):
        if hasattr(price, 'next_low') and hasattr(price, 'last_low'):
            next_low = price.next_low
            last_low = price.last_low

            price.next_low = None
            price.last_low = None
            price.save()

            if next_low:
                next_low.last_low = last_low
                next_low.save()

            if last_low:
                last_low.next_low = next_low
                last_low.save()

    def save(self, *args, **kwargs):
        # convenient to use:
        product = self.product
        amount = self.amount

        existing = ReceiptProduct.objects.filter(receipt=self.receipt, product=self.product)
        if self.pk:
            existing = existing.exclude(pk=self.pk)
        if existing.exists():
            raise ValidationError("The product already exists on that receipt")

        if amount == 0:
            raise ValueError("Amount cannot be zero – a product must be purchased in a positive quantity.")

        unit_price = self.calculate_unit()

        if self._state.adding:

            # save the unit price (and discount)
            self.unit_price = unit_price
            discount = True if self.discount else False

            # create a new price for this receipt
            my_price = Price(price=unit_price,
                             discount=discount,
                             date=self.receipt.parsed_date,
                             )
            my_price.save()
            self.price_info = my_price
            my_price.save()
            price = self.price_info


            # product update
            # add to average price
            if product.avg_price:
                product.avg_price = round((unit_price + product.avg_price) / 2, 2)
            else:
                product.avg_price = round(unit_price, 2)

            # lowest price
            if product.lowest_price:  # if lower
                if product.lowest_price.price >= unit_price:
                    my_price.last_low = product.lowest_price
                    product.lowest_price = my_price

            else:  # if 0
                product.lowest_price = my_price

            # highest price
            if product.highest_price:  # if higher
                if product.highest_price.price <= unit_price:
                    my_price.last_high = product.highest_price
                    product.highest_price = my_price

            else:  # if 0
                product.highest_price = my_price

            my_price.save()
            product.save()

            # product-market update:
            try:  # create or save product market
                existing_pm = ProductMarket.objects.get(product=self.product, supermarket=self.receipt.supermarket)
                self.product_market = existing_pm
                self.product_market.save()

            except ProductMarket.DoesNotExist:
                new_pm = ProductMarket(
                    product=self.product,
                    supermarket=self.receipt.supermarket
                )
                new_pm.save()
                self.product_market = new_pm
                self.product_market.save()

            # product market price update
            if self.product_market.price:  # if price - save last
                price.last_pm_price = self.product_market.price

            self.product_market.price = price

            price.save()
            self.product_market.save()

        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):

        # update product:
        product = self.product
        price = self.price_info

        # update average
        all_unit_prices = [rp.unit_price for rp in product.receipt_products.exclude(pk=self.pk)]

        if all_unit_prices:
            product.avg_price = round(sum(all_unit_prices) / len(all_unit_prices), 2)
        else:
            product.avg_price = 0

        # handle price
        # if lowest- update
        if product.lowest_price and product.lowest_price == price:
            product.lowest_price = price.last_low

        # if highest -update
        if product.highest_price and product.highest_price == price:
            product.highest_price = price.last_high

        product.save()

        # update product market
        if hasattr(price, 'product_market') and price.product_market:
            self.product_market.price = price.last_pm_price
            self.product_market.save()

        # deal with price cache

        if hasattr(price, 'next_low') and hasattr(price, 'last_low'):
            next_low = price.next_low
            last_low = price.last_low

            price.next_low = None
            price.last_low = None
            price.save()

            if next_low:
                next_low.last_low = last_low
                next_low.save()

            if last_low:
                last_low.next_low = next_low
                last_low.save()

        if hasattr(price, 'next_high') and hasattr(price, 'last_high'):
            last_high = price.last_high
            next_high = price.next_high

            price.last_high = None
            price.next_high = None
            price.save()

            if last_high:
                last_high.next_high = next_high
                last_high.save()

            if next_high:
                next_high.last_high = last_high
                next_high.save()

        if hasattr(price, 'next_pm_price') and hasattr(price, 'last_pm_price'):
            last_pm_price = price.last_pm_price
            next_pm_price = price.next_pm_price

            price.last_pm_price = None
            price.next_pm_price = None
            price.save()

            if last_pm_price:
                last_pm_price.next_pm_price = next_pm_price
                last_pm_price.save()

            if next_pm_price:
                next_pm_price.last_pm_price = last_pm_price
                next_pm_price.save()

        price.delete()
        super().delete(*args, **kwargs)

    def __str__(self):
        return f"{self.id}> {self.product.name} on {self.receipt.receipt_date} - Receipt #{self.receipt.id} - {self.receipt.user.username}"

    # to use in the future
    def get_price_history(self):
        prices = []
        current = self.product.lowest_price
        while current:
            prices.append(current)
            current = current.last_low
        return prices

    def get_high_price_history(self):
        prices = []
        current = self.product.highest_price
        while current:
            prices.append(current)
            current = current.last_high
        return prices

    def get_market_price_history(self):
        prices = []
        current = self.product_market.price
        while current:
            prices.append(current)
            current = current.last_pm_price
        return prices
