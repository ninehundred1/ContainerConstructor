"""
Development settings for GH Containers project.
These settings are used during local development.
"""
from .base import *

# Debug mode
DEBUG = True

# Security - relaxed for development
SECRET_KEY = config('DJANGO_SECRET_KEY', default='django-insecure-dev-key-CHANGE-IN-PRODUCTION')

# Hosts
ALLOWED_HOSTS = ['localhost', '127.0.0.1', '0.0.0.0', 'backend']

# CORS - allow all origins in development
CORS_ALLOW_ALL_ORIGINS = True

# Email - console backend for development
EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'

# Logging
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'formatters': {
        'verbose': {
            'format': '{levelname} {asctime} {module} {message}',
            'style': '{',
        },
    },
    'handlers': {
        'console': {
            'class': 'logging.StreamHandler',
            'formatter': 'verbose',
        },
    },
    'root': {
        'handlers': ['console'],
        'level': 'INFO',
    },
    'loggers': {
        'django': {
            'handlers': ['console'],
            'level': 'INFO',
            'propagate': False,
        },
    },
}

# Development-specific apps
INSTALLED_APPS += [
    'django_extensions',
]
