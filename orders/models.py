from django.db import models

# Create your models here.
from django.db import models


class Order(models.Model):
    customer_name = models.CharField(max_length=100)
    mobile_number = models.CharField(max_length=15)
    quantity = models.PositiveIntegerField()
    address = models.TextField()
    order_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.customer_name