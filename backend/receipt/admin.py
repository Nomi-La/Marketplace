from django.contrib import admin

from receipt.models import Receipt, ReceiptProduct

admin.site.register(Receipt)
admin.site.register(ReceiptProduct)
