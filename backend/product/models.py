from django.db import models


class Product(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100, blank=True)
    avg_price = models.DecimalField(max_digits=10, decimal_places=2)
    lowest_price = models.DecimalField(max_digits=10, decimal_places=2)
    highest_price = models.DecimalField(max_digits=10, decimal_places=2)
    # number of comparison -each receipt count as 1.
    comparison_amount = models.IntegerField(blank=True, null=True)

    def __str__(self):
        return self.name.title()
