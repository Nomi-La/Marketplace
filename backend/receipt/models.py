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

    def save(self, *args, **kwargs):
        """
        Override the default save method to automatically calculate total_price
        based on amount, price, and discount before saving the object to the database.
        """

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
            # save the unit price
            self.unit_price = unit_price
            discount = True if self.discount else False

            # product *price* update
            if product.avg_price:
                product.avg_price = round((unit_price + product.avg_price) / 2, 2)
            else:
                product.avg_price = round(unit_price, 2)

            if product.lowest_price:
                if product.lowest_price.price > unit_price:
                    new_low = Price(product=self.product,
                                    supermarket=self.receipt.supermarket,
                                    price=round(unit_price, 2),
                                    last_price=product.lowest_price,
                                    date=self.receipt.receipt_date,
                                    discount=discount)
                    new_low.save()
                    product.lowest_price = new_low
                    self.price_pitch = new_low

            else:
                new_low = Price(product=self.product,
                                supermarket=self.receipt.supermarket,
                                price=round(unit_price, 2),
                                date=self.receipt.receipt_date,
                                    discount=discount)
                new_low.save()
                product.lowest_price = new_low
                self.price_pitch = new_low

            if product.highest_price:
                if product.highest_price.price < unit_price:
                    new_high = Price(product=self.product,
                                    supermarket=self.receipt.supermarket,
                                    price=round(unit_price, 2),
                                    last_price=product.highest_price,
                                    date=self.receipt.receipt_date,
                                    discount=discount)
                    new_high.save()
                    product.highest_price = new_high
                    self.price_pitch = new_high


            else:
                new_high = Price(product=self.product,
                                 supermarket=self.receipt.supermarket,
                                 price=round(unit_price, 2),
                                 date=self.receipt.receipt_date,
                                    discount=discount)
                new_high.save()
                product.highest_price = new_high
                self.price_pitch = new_high


            product.save()

            # product-market update:

            try:
                existing_pm = ProductMarket.objects.get(product=self.product, supermarket=self.receipt.supermarket)
                self.product_market = existing_pm

            except ProductMarket.DoesNotExist:
                new_pm = ProductMarket(
                    product=self.product,
                    supermarket=self.receipt.supermarket
                )
                new_pm.save()
                self.product_market = new_pm

            # product market price update
            if self.product_market:
                new_price = Price(price=self.unit_price,
                                  date=self.receipt.receipt_date,
                                  last_price=self.product_market.price,
                                  supermarket=self.product_market.supermarket,
                                  discount=discount
                                  )
                new_price.save()
                self.product_market.price = new_price

            else:
                new_price = Price(price=self.unit_price,
                                  date=self.receipt.receipt_date,
                                  last_price=self.product_market.price,
                                  supermarket=self.product_market.supermarket,
                                  discount=discount
                                  )
                new_price.save()
                self.product_market.price = new_price

            self.product_market.save()

        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        # update product
        product = self.product
        unit_price = self.calculate_unit()
        average = product.avg_price
        reversed_average = (average * 2) - unit_price
        product.avg_price = reversed_average

        if product.lowest_price and product.lowest_price.receipt_product == self:
            to_delete = product.lowest_price
            product.lowest_price = to_delete.last_price
            to_delete.delete()

        if product.highest_price and product.highest_price.receipt_product==self:
            to_delete = product.highest_price
            product.highest_price = to_delete.last_price
            to_delete.delete()

        product.save()

        # update product market
        if self.product_market:
            to_delete = self.product_market.price
            if self.product_market.price.receipt_product == self:
                self.product_market.price = to_delete.last_price
            to_delete.delete()
            self.product_market.save()
        super().delete(*args, **kwargs)

    def __str__(self):
        return f"{self.id}> {self.product.name} on {self.receipt.receipt_date} - Receipt #{self.receipt.id} - {self.receipt.user.username}"
