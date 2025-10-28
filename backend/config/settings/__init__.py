"""
Django settings initialization.
Automatically loads the appropriate settings module based on DJANGO_SETTINGS_MODULE.
If not set, defaults to development settings.
"""
import os

settings_module = os.environ.get('DJANGO_SETTINGS_MODULE', 'config.settings.development')

if 'development' in settings_module:
    from .development import *
elif 'production' in settings_module:
    from .production import *
else:
    from .base import *
