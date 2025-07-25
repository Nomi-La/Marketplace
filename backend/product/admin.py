from django.contrib import admin

from product.models import Product, ProductMarket, Price

admin.site.register(Product)
admin.site.register(ProductMarket)
admin.site.register(Price)
