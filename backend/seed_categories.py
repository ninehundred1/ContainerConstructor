#!/usr/bin/env python
"""
Seed script to create categories and sample props
"""
import os
import sys
import django

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.development')
django.setup()

from apps.containers.models import ItemCategory, ContainerType, PropItem

def create_categories_and_props():
    print("Creating categories...")
    
    # Create categories
    containers_cat = ItemCategory.objects.create(
        name='Containers',
        slug='containers',
        description='Shipping container types for different uses',
        sort_order=1,
        is_active=True
    )
    print(f"✓ Created category: {containers_cat.name}")
    
    stairs_cat = ItemCategory.objects.create(
        name='Stairs & Access',
        slug='stairs-access',
        description='Stairs, ramps, and access equipment',
        sort_order=2,
        is_active=True
    )
    print(f"✓ Created category: {stairs_cat.name}")
    
    decorations_cat = ItemCategory.objects.create(
        name='Decorations',
        slug='decorations',
        description='Decorative elements and signage',
        sort_order=3,
        is_active=True
    )
    print(f"✓ Created category: {decorations_cat.name}")
    
    furniture_cat = ItemCategory.objects.create(
        name='Furniture',
        slug='furniture',
        description='Tables, chairs, and seating',
        sort_order=4,
        is_active=True
    )
    print(f"✓ Created category: {furniture_cat.name}")
    
    # Assign existing containers to the Containers category
    print("\nAssigning existing containers to Containers category...")
    containers = ContainerType.objects.all()
    for container in containers:
        container.category = containers_cat
        container.save()
        print(f"  ✓ Assigned: {container.name}")
    
    # Create sample props
    print("\nCreating sample props...")
    
    # Stairs
    PropItem.objects.create(
        name='Metal Staircase (Standard)',
        slug='metal-stairs-standard',
        description='Standard metal stairs for container access',
        category=stairs_cat,
        base_price=150.00,
        dimensions_length=1.5,
        dimensions_width=0.8,
        dimensions_height=2.6,
        model_url='https://example.com/models/stairs-standard.glb',
        is_active=True
    )
    print(f"  ✓ Created: Metal Staircase (Standard)")
    
    PropItem.objects.create(
        name='Metal Staircase (Wide)',
        slug='metal-stairs-wide',
        description='Wide metal stairs with handrails',
        category=stairs_cat,
        base_price=200.00,
        dimensions_length=2.0,
        dimensions_width=1.2,
        dimensions_height=2.6,
        model_url='https://example.com/models/stairs-wide.glb',
        is_active=True
    )
    print(f"  ✓ Created: Metal Staircase (Wide)")
    
    PropItem.objects.create(
        name='Wooden Ramp',
        slug='wooden-ramp',
        description='Wooden accessibility ramp',
        category=stairs_cat,
        base_price=100.00,
        dimensions_length=3.0,
        dimensions_width=1.2,
        dimensions_height=0.5,
        model_url='https://example.com/models/ramp-wooden.glb',
        is_active=True
    )
    print(f"  ✓ Created: Wooden Ramp")
    
    # Decorations
    PropItem.objects.create(
        name='String Lights',
        slug='string-lights',
        description='Decorative outdoor string lights',
        category=decorations_cat,
        base_price=50.00,
        model_url='https://example.com/models/string-lights.glb',
        is_active=True
    )
    print(f"  ✓ Created: String Lights")
    
    PropItem.objects.create(
        name='Potted Plant (Large)',
        slug='potted-plant-large',
        description='Large decorative potted plant',
        category=decorations_cat,
        base_price=75.00,
        dimensions_length=0.6,
        dimensions_width=0.6,
        dimensions_height=1.2,
        model_url='https://example.com/models/plant-large.glb',
        is_active=True
    )
    print(f"  ✓ Created: Potted Plant (Large)")
    
    PropItem.objects.create(
        name='Neon Sign',
        slug='neon-sign',
        description='Custom LED neon sign',
        category=decorations_cat,
        base_price=120.00,
        dimensions_length=1.5,
        dimensions_width=0.1,
        dimensions_height=0.5,
        model_url='https://example.com/models/neon-sign.glb',
        is_active=True
    )
    print(f"  ✓ Created: Neon Sign")
    
    # Furniture
    PropItem.objects.create(
        name='Picnic Table',
        slug='picnic-table',
        description='Outdoor wooden picnic table',
        category=furniture_cat,
        base_price=80.00,
        dimensions_length=1.8,
        dimensions_width=1.5,
        dimensions_height=0.75,
        model_url='https://example.com/models/picnic-table.glb',
        is_active=True
    )
    print(f"  ✓ Created: Picnic Table")
    
    PropItem.objects.create(
        name='Bar Stool Set (4)',
        slug='bar-stool-set',
        description='Set of 4 metal bar stools',
        category=furniture_cat,
        base_price=100.00,
        dimensions_length=0.4,
        dimensions_width=0.4,
        dimensions_height=1.1,
        model_url='https://example.com/models/bar-stools.glb',
        is_active=True
    )
    print(f"  ✓ Created: Bar Stool Set")
    
    PropItem.objects.create(
        name='Lounge Chair',
        slug='lounge-chair',
        description='Comfortable outdoor lounge chair',
        category=furniture_cat,
        base_price=60.00,
        dimensions_length=1.5,
        dimensions_width=0.7,
        dimensions_height=0.9,
        model_url='https://example.com/models/lounge-chair.glb',
        is_active=True
    )
    print(f"  ✓ Created: Lounge Chair")
    
    print(f"\n✅ Successfully created {ItemCategory.objects.count()} categories")
    print(f"✅ Successfully created {PropItem.objects.count()} props")
    print(f"✅ Assigned {ContainerType.objects.filter(category=containers_cat).count()} containers to category")

if __name__ == '__main__':
    create_categories_and_props()
