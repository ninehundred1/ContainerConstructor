from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from decimal import Decimal
from .models import Quote
from .serializers import QuoteSerializer
from apps.configurations.models import Configuration


class QuoteViewSet(viewsets.ModelViewSet):
    serializer_class = QuoteSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        if self.request.user.is_staff:
            return Quote.objects.all().select_related(
                'configuration', 'configuration__user'
            ).order_by('-created_at')
        
        return Quote.objects.filter(
            configuration__user=self.request.user
        ).select_related('configuration').order_by('-created_at')
    
    def perform_create(self, serializer):
        configuration = serializer.validated_data.get('configuration')
        
        if configuration.user != self.request.user:
            raise PermissionError('You can only request quotes for your own configurations.')
        
        estimated_price = self.calculate_estimated_price(configuration)
        
        serializer.save(
            estimated_price=estimated_price,
            status='pending'
        )
    
    def calculate_estimated_price(self, configuration):
        config_data = configuration.config_data
        containers = config_data.get('containers', [])
        
        total_price = Decimal('0.00')
        
        for container in containers:
            container_type_id = container.get('container_type_id')
            color_id = container.get('color_id')
            interior_id = container.get('interior_id')
            
            from apps.containers.models import ContainerType, ColorOption, InteriorStyle
            
            try:
                container_type = ContainerType.objects.get(id=container_type_id)
                total_price += container_type.base_price
            except ContainerType.DoesNotExist:
                pass
            
            if color_id:
                try:
                    color = ColorOption.objects.get(id=color_id)
                    total_price += color.price_modifier
                except ColorOption.DoesNotExist:
                    pass
            
            if interior_id:
                try:
                    interior = InteriorStyle.objects.get(id=interior_id)
                    total_price += interior.price_modifier
                except InteriorStyle.DoesNotExist:
                    pass
        
        if len(containers) >= 5:
            total_price *= Decimal('0.90')
        elif len(containers) >= 3:
            total_price *= Decimal('0.95')
        
        return total_price.quantize(Decimal('0.01'))
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def approve(self, request, pk=None):
        if not request.user.is_staff:
            return Response(
                {'detail': 'Only staff can approve quotes.'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        quote = self.get_object()
        final_price = request.data.get('final_price')
        notes = request.data.get('notes', '')
        
        if not final_price:
            return Response(
                {'detail': 'final_price is required.'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        quote.status = 'approved'
        quote.final_price = Decimal(final_price)
        quote.admin_notes = notes
        quote.save()
        
        serializer = self.get_serializer(quote)
        return Response(serializer.data)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated])
    def reject(self, request, pk=None):
        if not request.user.is_staff:
            return Response(
                {'detail': 'Only staff can reject quotes.'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        quote = self.get_object()
        reason = request.data.get('reason', '')
        
        quote.status = 'rejected'
        quote.admin_notes = reason
        quote.save()
        
        serializer = self.get_serializer(quote)
        return Response(serializer.data)
