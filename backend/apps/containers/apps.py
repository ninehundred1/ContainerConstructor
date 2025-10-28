"""
Containers app configuration.
"""
from django.apps import AppConfig


class ContainersConfig(AppConfig):
    """Configuration for the containers application."""
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.containers'
    verbose_name = 'Container Management'
