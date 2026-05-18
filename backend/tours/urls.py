from django.urls import path
from .views import tours
from .views import single_tour
from .views import create_tour



urlpatterns = [

    path('', tours),

    path(
        'create/',
        create_tour
    ),

    path(
        '<int:pk>/',
        single_tour
    ),
]