from django.shortcuts import render

from rest_framework.response import Response
from rest_framework import status

from rest_framework.permissions import (
    IsAuthenticated
)

from rest_framework.decorators import (
    api_view,
    permission_classes
)

from .models import Tour
from .serializers import TourSerializer



# GET ALL TOURS

@api_view(['GET'])
def tours(request):

    tours = Tour.objects.all()

    serializer = TourSerializer(
        tours,
        many=True
    )

    return Response(serializer.data)



# CREATE TOUR

@api_view(['POST'])

@permission_classes([IsAuthenticated])

def create_tour(request):

    serializer = TourSerializer(
        data=request.data
    )

    if serializer.is_valid():

        serializer.save()

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )



# SINGLE TOUR

@api_view(['GET'])
def single_tour(request, pk):

    try:

        tour = Tour.objects.get(id=pk)

        serializer = TourSerializer(tour)

        return Response(serializer.data)

    except Tour.DoesNotExist:

        return Response(
            {'error': 'Tour not found'},
            status=404
        )