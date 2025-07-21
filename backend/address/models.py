from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.db import models

from supermarket.models import Supermarket

User = get_user_model()


class Address(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, blank=True, null=True, related_name='address')
    supermarket = models.OneToOneField(Supermarket, on_delete=models.CASCADE, blank=True, null=True,
                                       related_name='address')
    street = models.CharField(max_length=100)
    house_number = models.IntegerField()
    zip_code = models.CharField(max_length=10)
    city = models.CharField(max_length=100)
    lat = models.CharField(max_length=100, blank=True)
    lng = models.CharField(max_length=100, blank=True)

    def __str__(self):
        if self.user:
            return f'{self.user.username} - {self.street} - {self.zip_code}'
        elif self.supermarket:
            return f'{self.supermarket} - {self.street} - {self.zip_code}'
        else:
            return f'{self.street} {self.house_number}, {self.city} {self.zip_code}'

    def save(self, *args, **kwargs):
        existing_supermarket = Address.objects.filter(supermarket=self.supermarket)
        existing_user = Address.objects.filter(user=self.user)
        if self.user and self.supermarket:
            raise ValidationError('An address is uniq to either User OR supermarket, not both.')
        if self.supermarket:
            if self.pk:
                existing_supermarket = existing_supermarket.exclude(pk=self.pk)
            if existing_supermarket.exists():
                raise ValidationError("Address already exits for this supermarket!")
        elif self.user:
            if self.pk:
                existing_user = existing_user.exclude(pk=self.pk)
            if existing_user.exists():
                raise ValidationError("Address already exits for this user!")

        super().save(*args, **kwargs)
