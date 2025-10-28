from rest_framework import serializers
from .models import ContainerType, ColorOption, InteriorStyle, Environment


class ColorOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ColorOption
        fields = ['id', 'name', 'hex_code', 'price_modifier', 'material_properties', 'is_active']
        read_only_fields = ['id']


class InteriorStyleSerializer(serializers.ModelSerializer):
    interior_type_display = serializers.CharField(source='get_interior_type_display', read_only=True)
    
    class Meta:
        model = InteriorStyle
        fields = [
            'id', 'name', 'interior_type', 'interior_type_display', 
            'description', 'price_modifier', 'model_url', 'thumbnail_url', 
            'is_active'
        ]
        read_only_fields = ['id']


class ContainerTypeSerializer(serializers.ModelSerializer):
    available_interiors = InteriorStyleSerializer(many=True, read_only=True)
    
    class Meta:
        model = ContainerType
        fields = [
            'id', 'name', 'slug', 'description', 'base_price',
            'dimensions_length', 'dimensions_width', 'dimensions_height',
            'model_url', 'thumbnail_url', 'available_interiors', 'is_active',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class EnvironmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Environment
        fields = [
            'id', 'name', 'slug', 'description', 'hdri_url',
            'thumbnail_url', 'lighting_config', 'ground_texture_url',
            'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
