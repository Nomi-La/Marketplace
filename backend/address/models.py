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
        if self.user and self.supermarket:
            raise ValidationError('An address must belong either to a user or to a supermarket – not both.')

        if self.supermarket:
            existing = Address.objects.filter(supermarket=self.supermarket)
            if self.pk:
                existing = existing.exclude(pk=self.pk)
            if existing.exists():
                raise ValidationError("Address already exits for this supermarket!")

        elif self.user:
            existing = Address.objects.filter(user=self.user)
            if self.pk:
                existing = existing.exclude(pk=self.pk)
            if existing.exists():
                raise ValidationError("Address already exits for this user!")

        super().save(*args, **kwargs)
