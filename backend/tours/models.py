from django.db import models


class Tour(models.Model):

    CATEGORY_CHOICES = [

        ('spiritual', 'Spiritual'),

        ('hill-station', 'Hill Station'),

        ('adventure', 'Adventure'),

        ('weekend', 'Weekend'),
    ]


    title = models.CharField(
        max_length=200
    )

    category = models.CharField(
    max_length=100,
    choices=CATEGORY_CHOICES,
    default='spiritual'
)
    location = models.CharField(
        max_length=100
    )

    duration = models.CharField(
        max_length=50
    )

    description = models.TextField()

    itinerary = models.TextField(
    default='Itinerary will be updated soon.'
)

    price = models.IntegerField()

    image = models.URLField()

    featured = models.BooleanField(
        default=False
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):

        return self.title