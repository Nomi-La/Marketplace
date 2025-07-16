from django.contrib.auth import get_user_model
from django.db import models

User = get_user_model()


class Address(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, blank=True)
    street = models.CharField(max_length=100)
    street_number = models.IntegerField()
    zip_code = models.CharField(max_length=10)
    city = models.CharField(max_length=100)
    lat = models.CharField(max_length=100, blank=True)
    lng = models.CharField(max_length=100, blank=True)

    def __str__(self):
        return f'{self.user.username} - {self.street} - {self.zip_code}'
