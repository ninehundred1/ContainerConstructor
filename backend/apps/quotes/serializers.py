from rest_framework import serializers
from .models import Quote, QuoteStatusHistory
from apps.configurations.serializers import ConfigurationSerializer
from django.utils import timezone
from datetime import timedelta


class QuoteStatusHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = QuoteStatusHistory
        fields = ['id', 'status', 'notes', 'changed_by', 'created_at']
        read_only_fields = fields


class QuoteSerializer(serializers.ModelSerializer):
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    status_history = QuoteStatusHistorySerializer(many=True, read_only=True)
    configuration_details = ConfigurationSerializer(source='configuration', read_only=True)
    
    class Meta:
        model = Quote
        fields = [
            'id', 'configuration', 'configuration_details',
            'customer_name', 'customer_email', 'customer_phone', 'company_name',
            'event_date', 'event_location', 'duration_days',
            'requirements', 'estimated_price', 'final_price',
            'status', 'status_display', 'admin_notes',
            'expires_at', 'created_at', 'updated_at',
            'status_history'
        ]
        read_only_fields = ['id', 'estimated_price', 'final_price', 'status', 'admin_notes', 'expires_at', 'created_at', 'updated_at']
    
    def validate_event_date(self, value):
        if value < timezone.now().date():
            raise serializers.ValidationError("Event date cannot be in the past")
        return value
    
    def validate_duration_days(self, value):
        if value < 1:
            raise serializers.ValidationError("Duration must be at least 1 day")
        if value > 365:
            raise serializers.ValidationError("Duration cannot exceed 365 days")
        return value
    
    def create(self, validated_data):
        validated_data['expires_at'] = timezone.now() + timedelta(days=30)
        validated_data['estimated_price'] = self._calculate_price(validated_data)
        return super().create(validated_data)
    
    def _calculate_price(self, data):
        config = data.get('configuration')
        duration = data.get('duration_days', 1)
        
        if not config or not config.config_data:
            return 0
        
        containers = config.config_data.get('containers', [])
        base_price = len(containers) * 500 * duration
        
        return base_price


class QuoteListSerializer(serializers.ModelSerializer):
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = Quote
        fields = [
            'id', 'customer_name', 'customer_email', 'event_date',
            'estimated_price', 'status', 'status_display', 'created_at'
        ]
        read_only_fields = fields
