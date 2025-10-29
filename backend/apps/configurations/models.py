from django.db import models
from django.contrib.auth import get_user_model
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid


User = get_user_model()


class Configuration(models.Model):
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('submitted', 'Submitted'),
        ('reviewed', 'Reviewed'),
        ('approved', 'Approved'),
        ('feedback_required', 'Feedback Required'),
        ('in_progress', 'In Progress'),
        ('done', 'Done'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='configurations', null=True, blank=True)
    name = models.CharField(max_length=200, default="Untitled Configuration")
    description = models.TextField(blank=True)
    config_data = models.JSONField(help_text="Complete configuration state (containers, positions, colors, etc.)")
    thumbnail_url = models.URLField(blank=True)
    is_public = models.BooleanField(default=False, help_text="Public configurations can be viewed by anyone")
    view_count = models.IntegerField(default=0, validators=[MinValueValidator(0)])
    last_viewed_at = models.DateTimeField(null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='draft')
    is_submitted = models.BooleanField(default=False)
    submitted_at = models.DateTimeField(null=True, blank=True)
    comments = models.TextField(blank=True, help_text="User comments, wishes, and questions")
    rental_start = models.DateField(null=True, blank=True, help_text="Rental period start date")
    rental_end = models.DateField(null=True, blank=True, help_text="Rental period end date")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-updated_at']
        indexes = [
            models.Index(fields=['user', '-updated_at']),
            models.Index(fields=['is_public', '-created_at']),
            models.Index(fields=['-view_count']),
            models.Index(fields=['user', 'status']),
            models.Index(fields=['is_submitted', '-submitted_at']),
        ]
    
    def __str__(self):
        return f"{self.name} ({self.id})"


class ConfigurationPreset(models.Model):
    """Admin-curated presets available to all users"""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    configuration = models.OneToOneField(Configuration, on_delete=models.CASCADE, related_name='preset')
    name = models.CharField(max_length=200, help_text="Display name for the preset")
    description = models.TextField(blank=True, help_text="Description of the preset layout")
    thumbnail_url = models.URLField(blank=True)
    category = models.CharField(max_length=100, blank=True, help_text="e.g., 'Popular', 'Compact', 'Multi-level'")
    sort_order = models.IntegerField(default=0, help_text="Display order in preset selector")
    is_active = models.BooleanField(default=True, help_text="Whether this preset is available to users")
    usage_count = models.IntegerField(default=0, validators=[MinValueValidator(0)])
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='created_presets')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['sort_order', 'name']
        indexes = [
            models.Index(fields=['is_active', 'sort_order']),
            models.Index(fields=['category', 'sort_order']),
        ]
    
    def __str__(self):
        return self.name
