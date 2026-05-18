from django.urls import path
from .views import tours
from .views import single_tour


urlpatterns = [

    path('', tours),

    path(
        '<int:pk>/',
        single_tour
    ),

]