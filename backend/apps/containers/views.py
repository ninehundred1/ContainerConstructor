from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page
from .models import ItemCategory, ContainerType, PropItem, ColorOption, InteriorStyle, Environment
from .serializers import (
    ItemCategorySerializer,
    ContainerTypeSerializer,
    PropItemSerializer,
    ColorOptionSerializer,
    InteriorStyleSerializer,
    EnvironmentSerializer
)


class ItemCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ItemCategory.objects.filter(is_active=True).order_by('sort_order', 'name')
    serializer_class = ItemCategorySerializer
    permission_classes = [AllowAny]
    
    @action(detail=True, methods=['get'])
    def items(self, request, pk=None):
        category = self.get_object()
        containers = ContainerType.objects.filter(category=category, is_active=True)
        props = PropItem.objects.filter(category=category, is_active=True)
        
        container_data = ContainerTypeSerializer(containers, many=True).data
        prop_data = PropItemSerializer(props, many=True).data
        
        return Response({
            'containers': container_data,
            'props': prop_data
        })


class ContainerTypeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ContainerType.objects.filter(is_active=True).prefetch_related(
        'available_interiors'
    ).order_by('name')
    serializer_class = ContainerTypeSerializer
    permission_classes = [AllowAny]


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


class PropItemViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = PropItem.objects.filter(is_active=True).select_related('category').order_by('category', 'name')
    serializer_class = PropItemSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        queryset = super().get_queryset()
        category = self.request.query_params.get('category', None)
        
        if category:
            queryset = queryset.filter(category__slug=category)
        
        return queryset


class EnvironmentViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Environment.objects.filter(is_active=True).order_by('name')
    serializer_class = EnvironmentSerializer
    permission_classes = [AllowAny]
