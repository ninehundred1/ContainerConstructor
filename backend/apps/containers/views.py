from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page
from .models import ContainerType, ColorOption, InteriorStyle, Environment
from .serializers import (
    ContainerTypeSerializer,
    ColorOptionSerializer,
    InteriorStyleSerializer,
    EnvironmentSerializer
)


class ContainerTypeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ContainerType.objects.filter(is_active=True).prefetch_related(
        'available_interiors'
    ).order_by('name')
    serializer_class = ContainerTypeSerializer
    permission_classes = [AllowAny]
    
    @method_decorator(cache_page(60 * 60))
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)
    
    @method_decorator(cache_page(60 * 60))
    def retrieve(self, request, *args, **kwargs):
        return super().retrieve(request, *args, **kwargs)


class ColorOptionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ColorOption.objects.filter(is_active=True).order_by('name')
    serializer_class = ColorOptionSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        queryset = super().get_queryset()
        container_type = self.request.query_params.get('container_type', None)
        
        if container_type:
            queryset = queryset.filter(
                containertype__slug=container_type
            ).distinct()
        
        return queryset
    
    @method_decorator(cache_page(60 * 60))
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)


class InteriorStyleViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = InteriorStyle.objects.filter(is_active=True).order_by('name')
    serializer_class = InteriorStyleSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        queryset = super().get_queryset()
        container_type = self.request.query_params.get('container_type', None)
        
        if container_type:
            queryset = queryset.filter(
                applicable_container_types__slug=container_type
            ).distinct()
        
        return queryset
    
    @method_decorator(cache_page(60 * 60))
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)


class EnvironmentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Environment.objects.filter(is_active=True).order_by('name')
    serializer_class = EnvironmentSerializer
    permission_classes = [AllowAny]
    
    @method_decorator(cache_page(60 * 60))
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)
