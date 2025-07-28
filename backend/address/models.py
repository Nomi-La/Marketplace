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
            return f'{self.id}# <<<USER>>> {self.user.username.title()} <<<{self.street} - {self.zip_code}'
        elif self.supermarket:
            return f'{self.id}# <<<SUPERMARKET>>> {self.supermarket.name.title()} <<<{self.street} - {self.zip_code}'
        else:
            return f'{self.id}# {self.street} {self.house_number}, {self.city} {self.zip_code}'

    def save(self, *args, **kwargs):
        # preventing one address to belong to a user and supermarket
        if self.user and self.supermarket:
            raise ValidationError('An address must belong either to a user or to a supermarket – not both.')

        if self.supermarket:

            # cannot add an address for an existing supermarket
            existing_supermarket = Address.objects.filter(supermarket=self.supermarket)

            # preventing the creation of an the same address for a retail chain
            chain = self.supermarket.retail_chain
            supermarkets_in_chain = Supermarket.objects.filter(retail_chain=chain)
            existing = Address.objects.filter(supermarket__in=supermarkets_in_chain,
                                              street__iexact=self.street,
                                              house_number=self.house_number,
                                              zip_code=self.zip_code,
                                              city__iexact=self.city)

            if self.pk:
                existing_supermarket = existing_supermarket.exclude(pk=self.pk)
                existing = existing.exclude(pk=self.pk)

            if existing_supermarket.exists():
                raise ValidationError("Address already exists for this supermarket!")

            if existing.exists():
                Supermarket.objects.filter(id=self.supermarket.pk).delete()
                raise ValidationError(
                    f"A {self.supermarket.retail_chain.name.title()} supermarket already exists at this address.")

        elif self.user:
            existing = Address.objects.filter(user=self.user)
            if self.pk:
                existing = existing.exclude(pk=self.pk)
            if existing.exists():
                raise ValidationError("Address already exits for this user!")

        super().save(*args, **kwargs)
