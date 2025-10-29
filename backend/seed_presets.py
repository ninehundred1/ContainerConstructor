#!/usr/bin/env python
"""
Seed script to create sample configuration presets
"""
import os
import sys
import django

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.development')
django.setup()

from apps.configurations.models import Configuration, ConfigurationPreset
from django.contrib.auth import get_user_model

User = get_user_model()

def create_presets():
    # Get or create admin user
    admin_user, _ = User.objects.get_or_create(
        username='admin',
        defaults={
            'email': 'admin@example.com',
            'is_staff': True,
            'is_superuser': True
        }
    )
    
    presets_data = [
        {
            'name': 'L-Shape',
            'description': '3 containers arranged in an L-shape configuration',
            'category': 'Compact',
            'sort_order': 1,
            'config_data': {
                'environment': 'city',
                'containers': [
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 1,
                        'colorHex': '#0284c7',
                        'position': [0, 1.3, 0],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    },
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 1,
                        'colorHex': '#0284c7',
                        'position': [6.5, 1.3, 0],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    },
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 1,
                        'colorHex': '#0284c7',
                        'position': [6.5, 1.3, 2.5],
                        'rotation': [0, 1.5708, 0],
                        'stackedOnId': None
                    }
                ]
            }
        },
        {
            'name': '2x2 Grid',
            'description': '4 containers arranged in a 2x2 grid',
            'category': 'Popular',
            'sort_order': 2,
            'config_data': {
                'environment': 'city',
                'containers': [
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 2,
                        'colorHex': '#dc2626',
                        'position': [0, 1.3, 0],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    },
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 2,
                        'colorHex': '#dc2626',
                        'position': [6.5, 1.3, 0],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    },
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 2,
                        'colorHex': '#dc2626',
                        'position': [0, 1.3, 2.5],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    },
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 2,
                        'colorHex': '#dc2626',
                        'position': [6.5, 1.3, 2.5],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    }
                ]
            }
        },
        {
            'name': 'Staircase',
            'description': '3 containers stacked in a staircase pattern',
            'category': 'Multi-level',
            'sort_order': 3,
            'config_data': {
                'environment': 'sunset',
                'containers': [
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 3,
                        'colorHex': '#16a34a',
                        'position': [0, 1.3, 0],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    },
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 3,
                        'colorHex': '#16a34a',
                        'position': [6.5, 1.3, 0],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    },
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 3,
                        'colorHex': '#16a34a',
                        'position': [6.5, 3.9, 0],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    }
                ]
            }
        },
        {
            'name': 'Single Row',
            'description': '3 containers in a straight line',
            'category': 'Compact',
            'sort_order': 4,
            'config_data': {
                'environment': 'city',
                'containers': [
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 5,
                        'colorHex': '#f59e0b',
                        'position': [0, 1.3, 0],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    },
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 5,
                        'colorHex': '#f59e0b',
                        'position': [6.5, 1.3, 0],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    },
                    {
                        'typeId': 1,
                        'typeName': 'Bar & Beverage',
                        'colorId': 5,
                        'colorHex': '#f59e0b',
                        'position': [13, 1.3, 0],
                        'rotation': [0, 0, 0],
                        'stackedOnId': None
                    }
                ]
            }
        }
    ]
    
    print("Creating configuration presets...")
    
    for preset_info in presets_data:
        # Create the configuration first
        config = Configuration.objects.create(
            name=preset_info['name'],
            description=preset_info['description'],
            config_data=preset_info['config_data'],
            is_public=True
        )
        
        # Create the preset linked to this configuration
        preset = ConfigurationPreset.objects.create(
            configuration=config,
            name=preset_info['name'],
            description=preset_info['description'],
            category=preset_info['category'],
            sort_order=preset_info['sort_order'],
            created_by=admin_user,
            is_active=True
        )
        
        print(f"✓ Created preset: {preset.name}")
    
    print(f"\nSuccessfully created {len(presets_data)} presets!")

if __name__ == '__main__':
    create_presets()
