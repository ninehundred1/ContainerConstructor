from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated, AllowAny, IsAdminUser
from django.utils import timezone
from .models import Configuration, ConfigurationPreset
from .serializers import ConfigurationSerializer, ConfigurationPresetSerializer


class ConfigurationViewSet(viewsets.ModelViewSet):
    serializer_class = ConfigurationSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        queryset = Configuration.objects.select_related('user').all()
        
        if self.request.user.is_staff:
            return queryset.order_by('-updated_at')
        
        return queryset.filter(user=self.request.user).order_by('-updated_at')
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user, status='draft')
    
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
        
        instance.delete()
        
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
    
    @action(detail=True, methods=['post'])
    def submit(self, request, pk=None):
        config = self.get_object()
        
        if config.user != request.user:
            return Response(
                {'detail': 'You do not have permission to submit this configuration.'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        comments = request.data.get('comments', '')
        rental_start = request.data.get('rental_start')
        rental_end = request.data.get('rental_end')
        
        config.is_submitted = True
        config.status = 'submitted'
        config.submitted_at = timezone.now()
        config.comments = comments
        config.rental_start = rental_start
        config.rental_end = rental_end
        config.save(update_fields=['is_submitted', 'status', 'submitted_at', 'comments', 'rental_start', 'rental_end'])
        
        serializer = self.get_serializer(config)
        return Response(serializer.data)
    
    @action(detail=True, methods=['patch'], permission_classes=[IsAdminUser])
    def update_status(self, request, pk=None):
        config = self.get_object()
        new_status = request.data.get('status')
        
        valid_statuses = [choice[0] for choice in Configuration.STATUS_CHOICES]
        if new_status not in valid_statuses:
            return Response(
                {'error': 'Invalid status', 'valid_statuses': valid_statuses},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        config.status = new_status
        config.save(update_fields=['status'])
        
        serializer = self.get_serializer(config)
        return Response(serializer.data)


class SubmissionViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = ConfigurationSerializer
    permission_classes = [IsAdminUser]
    
    def get_queryset(self):
        return Configuration.objects.filter(
            is_submitted=True
        ).select_related('user').order_by('-submitted_at')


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
