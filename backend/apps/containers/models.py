from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator


class ItemCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    sort_order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['sort_order', 'name']
        verbose_name_plural = 'Item Categories'
    
    def __str__(self):
        return self.name


class ContainerType(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)
    description = models.TextField()
    category = models.ForeignKey(ItemCategory, on_delete=models.PROTECT, related_name='container_types', null=True, blank=True)
    base_price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    dimensions_length = models.DecimalField(max_digits=5, decimal_places=2, help_text="Length in meters")
    dimensions_width = models.DecimalField(max_digits=5, decimal_places=2, help_text="Width in meters")
    dimensions_height = models.DecimalField(max_digits=5, decimal_places=2, help_text="Height in meters")
    model_url = models.URLField(help_text="URL to 3D model file (GLB)")
    thumbnail_url = models.URLField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['name']
        indexes = [
            models.Index(fields=['slug']),
            models.Index(fields=['is_active']),
        ]
    
    def __str__(self):
        return self.name


class ColorOption(models.Model):
    name = models.CharField(max_length=100)
    hex_code = models.CharField(max_length=7, help_text="Hex color code (e.g., #FF5733)")
    price_modifier = models.DecimalField(max_digits=10, decimal_places=2, default=0, help_text="Additional cost for this color")
    material_properties = models.JSONField(default=dict, help_text="Material properties (metalness, roughness, etc.)")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['name']
        indexes = [
            models.Index(fields=['is_active']),
        ]
    
    def __str__(self):
        return f"{self.name} ({self.hex_code})"


class InteriorStyle(models.Model):
    INTERIOR_TYPES = [
        ('bar', 'Bar'),
        ('lounge', 'Lounge'),
        ('food_stand', 'Food Stand'),
        ('info_booth', 'Info Booth'),
        ('office', 'Office'),
        ('retail', 'Retail'),
    ]
    
    name = models.CharField(max_length=100)
    interior_type = models.CharField(max_length=20, choices=INTERIOR_TYPES)
    description = models.TextField()
    price_modifier = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    model_url = models.URLField(help_text="URL to interior 3D model file (GLB)")
    thumbnail_url = models.URLField(blank=True)
    applicable_container_types = models.ManyToManyField(ContainerType, related_name='available_interiors')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['name']
        indexes = [
            models.Index(fields=['interior_type']),
            models.Index(fields=['is_active']),
        ]
    
    def __str__(self):
        return f"{self.name} ({self.get_interior_type_display()})"


class PropItem(models.Model):
    """Props and accessories like stairs, decorations, furniture, etc."""
    name = models.CharField(max_length=100)
    slug = models.SlugField(max_length=100, unique=True)
    description = models.TextField()
    category = models.ForeignKey(ItemCategory, on_delete=models.PROTECT, related_name='props')
    base_price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    dimensions_length = models.DecimalField(max_digits=5, decimal_places=2, help_text="Length in meters", null=True, blank=True)
    dimensions_width = models.DecimalField(max_digits=5, decimal_places=2, help_text="Width in meters", null=True, blank=True)
    dimensions_height = models.DecimalField(max_digits=5, decimal_places=2, help_text="Height in meters", null=True, blank=True)
    model_url = models.URLField(help_text="URL to 3D model file (GLB)")
    thumbnail_url = models.URLField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['category', 'name']
        indexes = [
            models.Index(fields=['slug']),
            models.Index(fields=['category', 'is_active']),
        ]
    
    def __str__(self):
        return f"{self.name} ({self.category.name})"


class Environment(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)
    description = models.TextField()
    hdri_url = models.URLField(help_text="URL to HDRI environment map")
    thumbnail_url = models.URLField(blank=True)
    lighting_config = models.JSONField(default=dict, help_text="Lighting configuration (sun position, intensity, etc.)")
    ground_texture_url = models.URLField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['name']
        indexes = [
            models.Index(fields=['slug']),
            models.Index(fields=['is_active']),
        ]
    
    def __str__(self):
        return self.name
