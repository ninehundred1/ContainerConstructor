from rest_framework import serializers
from .models import ItemCategory, ContainerType, PropItem, ColorOption, InteriorStyle, Environment


class ItemCategorySerializer(serializers.ModelSerializer):
    item_count = serializers.SerializerMethodField()
    
    class Meta:
        model = ItemCategory
        fields = ['id', 'name', 'slug', 'description', 'sort_order', 'item_count']
        read_only_fields = ['id']
    
    def get_item_count(self, obj):
        return obj.container_types.filter(is_active=True).count() + obj.props.filter(is_active=True).count()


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
    category_name = serializers.CharField(source='category.name', read_only=True)
    
    class Meta:
        model = ContainerType
        fields = [
            'id', 'name', 'slug', 'description', 'category', 'category_name', 'base_price',
            'dimensions_length', 'dimensions_width', 'dimensions_height',
            'model_url', 'thumbnail_url', 'available_interiors', 'is_active',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class PropItemSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    
    class Meta:
        model = PropItem
        fields = [
            'id', 'name', 'slug', 'description', 'category', 'category_name', 'base_price',
            'dimensions_length', 'dimensions_width', 'dimensions_height',
            'model_url', 'thumbnail_url', 'is_active',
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
