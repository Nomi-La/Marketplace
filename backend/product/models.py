from django.db import models


class Product(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100, blank=True)
    avg_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    lowest_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    highest_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    lowest_last = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    highest_last = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    update_date = models.DateTimeField(auto_now=True)

    # number of comparison -each receipt count as 1.

    def __str__(self):
        return f'{self.id} {self.name.title()}'

class Supermarket_product(models.Model):
    pass