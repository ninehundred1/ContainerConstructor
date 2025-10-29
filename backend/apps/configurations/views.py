from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated, AllowAny
from django.utils import timezone
from .models import Configuration, ConfigurationPreset
from .serializers import ConfigurationSerializer, ConfigurationPresetSerializer


class ConfigurationViewSet(viewsets.ModelViewSet):
    serializer_class = ConfigurationSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_queryset(self):
        queryset = Configuration.objects.select_related('user').all()
        
        if self.request.user.is_authenticated:
            if self.action == 'list':
                queryset = queryset.filter(user=self.request.user)
        else:
            queryset = queryset.filter(is_public=True)
        
        return queryset.order_by('-created_at')
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
    
    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        
        if instance.user != request.user:
            instance.view_count += 1
            instance.last_viewed_at = timezone.now()
            instance.save(update_fields=['view_count', 'last_viewed_at'])
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)
    
    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        
        if instance.user != request.user:
            return Response(
                {'detail': 'You do not have permission to edit this configuration.'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        return super().update(request, *args, **kwargs)
    
    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        
        if instance.user != request.user:
            return Response(
                {'detail': 'You do not have permission to delete this configuration.'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        instance.is_active = False
        instance.save(update_fields=['is_active'])
        
        return Response(status=status.HTTP_204_NO_CONTENT)
    
    @action(detail=False, methods=['get'], permission_classes=[AllowAny])
    def public(self, request):
        queryset = Configuration.objects.filter(
            is_public=True,
            is_active=True
        ).select_related('user').order_by('-view_count', '-created_at')
        
        page = self.paginate_queryset(queryset)
        if page is not None:
            serializer = self.get_serializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)


class ConfigurationPresetViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = ConfigurationPresetSerializer
    permission_classes = [AllowAny]
    queryset = ConfigurationPreset.objects.filter(is_active=True).select_related('configuration')
    
    @action(detail=True, methods=['post'])
    def apply(self, request, pk=None):
        preset = self.get_object()
        preset.usage_count += 1
        preset.save(update_fields=['usage_count'])
        
        serializer = self.get_serializer(preset)
        return Response(serializer.data)
