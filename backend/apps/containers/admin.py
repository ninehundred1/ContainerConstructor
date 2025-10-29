from django.contrib import admin
from .models import ItemCategory, ContainerType, PropItem, ColorOption, InteriorStyle, Environment


@admin.register(ItemCategory)
class ItemCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'sort_order', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['name', 'slug', 'description']
    prepopulated_fields = {'slug': ('name',)}
    readonly_fields = ['created_at', 'updated_at']
    list_editable = ['sort_order']


@admin.register(ContainerType)
class ContainerTypeAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'category', 'base_price', 'is_active', 'created_at']
    list_filter = ['category', 'is_active', 'created_at']
    search_fields = ['name', 'slug', 'description']
    prepopulated_fields = {'slug': ('name',)}
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'slug', 'category', 'description', 'is_active')
        }),
        ('Pricing', {
            'fields': ('base_price',)
        }),
        ('Dimensions', {
            'fields': ('dimensions_length', 'dimensions_width', 'dimensions_height')
        }),
        ('Assets', {
            'fields': ('model_url', 'thumbnail_url')
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )


@admin.register(PropItem)
class PropItemAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'category', 'base_price', 'is_active', 'created_at']
    list_filter = ['category', 'is_active', 'created_at']
    search_fields = ['name', 'slug', 'description']
    prepopulated_fields = {'slug': ('name',)}
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'slug', 'category', 'description', 'is_active')
        }),
        ('Pricing', {
            'fields': ('base_price',)
        }),
        ('Dimensions', {
            'fields': ('dimensions_length', 'dimensions_width', 'dimensions_height')
        }),
        ('Assets', {
            'fields': ('model_url', 'thumbnail_url')
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )


@admin.register(ColorOption)
class ColorOptionAdmin(admin.ModelAdmin):
    list_display = ['name', 'hex_code', 'price_modifier', 'is_active']
    list_filter = ['is_active']
    search_fields = ['name', 'hex_code']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'hex_code', 'is_active')
        }),
        ('Pricing', {
            'fields': ('price_modifier',)
        }),
        ('Material Properties', {
            'fields': ('material_properties',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )


@admin.register(InteriorStyle)
class InteriorStyleAdmin(admin.ModelAdmin):
    list_display = ['name', 'interior_type', 'price_modifier', 'is_active']
    list_filter = ['interior_type', 'is_active']
    search_fields = ['name', 'description']
    filter_horizontal = ['applicable_container_types']
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'interior_type', 'description', 'is_active')
        }),
        ('Pricing', {
            'fields': ('price_modifier',)
        }),
        ('Assets', {
            'fields': ('model_url', 'thumbnail_url')
        }),
        ('Compatibility', {
            'fields': ('applicable_container_types',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )


@admin.register(Environment)
class EnvironmentAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['name', 'slug', 'description']
    prepopulated_fields = {'slug': ('name',)}
    readonly_fields = ['created_at', 'updated_at']
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'slug', 'description', 'is_active')
        }),
        ('Assets', {
            'fields': ('hdri_url', 'thumbnail_url', 'ground_texture_url')
        }),
        ('Lighting Configuration', {
            'fields': ('lighting_config',)
        }),
        ('Metadata', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
