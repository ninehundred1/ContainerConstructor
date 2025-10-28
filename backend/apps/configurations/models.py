from django.db import models
from django.contrib.auth import get_user_model
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid


User = get_user_model()


class Configuration(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='configurations', null=True, blank=True)
    name = models.CharField(max_length=200, default="Untitled Configuration")
    description = models.TextField(blank=True)
    config_data = models.JSONField(help_text="Complete configuration state (containers, positions, colors, etc.)")
    thumbnail_url = models.URLField(blank=True)
    is_public = models.BooleanField(default=False, help_text="Public configurations can be viewed by anyone")
    view_count = models.IntegerField(default=0, validators=[MinValueValidator(0)])
    last_viewed_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-updated_at']
        indexes = [
            models.Index(fields=['user', '-updated_at']),
            models.Index(fields=['is_public', '-created_at']),
            models.Index(fields=['-view_count']),
        ]
    
    def __str__(self):
        return f"{self.name} ({self.id})"
