"""
Configurations app configuration.
"""
from django.apps import AppConfig


class ConfigurationsConfig(AppConfig):
    """Configuration for the configurations application."""
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'apps.configurations'
    verbose_name = 'Configurations'
