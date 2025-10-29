from rest_framework import serializers
from .models import Configuration, ConfigurationPreset
from django.contrib.auth import get_user_model

User = get_user_model()


class ConfigurationSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = Configuration
        fields = [
            'id', 'user', 'user_username', 'user_email', 'name', 'description',
            'config_data', 'thumbnail_url', 'is_public', 'view_count',
            'last_viewed_at', 'status', 'is_submitted', 'submitted_at', 'comments',
            'rental_start', 'rental_end', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'user', 'view_count', 'last_viewed_at', 'submitted_at', 'created_at', 'updated_at']
    
    def validate_config_data(self, value):
        if not isinstance(value, dict):
            raise serializers.ValidationError("config_data must be a JSON object")
        
        if 'containers' not in value:
            raise serializers.ValidationError("config_data must include 'containers' array")
        
        if not isinstance(value['containers'], list):
            raise serializers.ValidationError("'containers' must be an array")
        
        if len(value['containers']) > 10:
            raise serializers.ValidationError("Maximum 10 containers allowed")
        
        return value


class ConfigurationListSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = Configuration
        fields = [
            'id', 'user_username', 'user_email', 'name', 'thumbnail_url',
            'is_public', 'view_count', 'status', 'is_submitted', 'submitted_at', 'comments',
            'rental_start', 'rental_end', 'created_at', 'updated_at'
        ]
        read_only_fields = fields


class ConfigurationPresetSerializer(serializers.ModelSerializer):
    config_data = serializers.JSONField(source='configuration.config_data', read_only=True)
    
    class Meta:
        model = ConfigurationPreset
        fields = [
            'id', 'name', 'description', 'thumbnail_url', 'category',
            'sort_order', 'config_data', 'usage_count', 'created_at'
        ]
        read_only_fields = fields
