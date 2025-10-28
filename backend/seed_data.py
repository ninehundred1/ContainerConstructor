import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.development')
django.setup()

from apps.containers.models import ContainerType, ColorOption, InteriorStyle, Environment
from decimal import Decimal


def seed_container_types():
    print("Seeding container types...")
    
    containers = [
        {
            'name': 'Bar Container',
            'slug': 'bar',
            'description': 'Premium shipping container converted into a fully equipped mobile bar. Perfect for events, festivals, and outdoor venues.',
            'base_price': Decimal('2500.00'),
            'dimensions_length': Decimal('6.00'),
            'dimensions_width': Decimal('2.40'),
            'dimensions_height': Decimal('2.60'),
            'model_url': 'https://cdn.example.com/models/bar-container.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/bar-container.jpg',
        },
        {
            'name': 'Lounge Container',
            'slug': 'lounge',
            'description': 'Comfortable lounge space with seating, lighting, and climate control. Ideal for VIP areas and relaxation zones.',
            'base_price': Decimal('2200.00'),
            'dimensions_length': Decimal('6.00'),
            'dimensions_width': Decimal('2.40'),
            'dimensions_height': Decimal('2.60'),
            'model_url': 'https://cdn.example.com/models/lounge-container.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/lounge-container.jpg',
        },
        {
            'name': 'Food Stand Container',
            'slug': 'food-stand',
            'description': 'Commercial kitchen setup with serving windows, prep areas, and storage. Health department approved.',
            'base_price': Decimal('2800.00'),
            'dimensions_length': Decimal('6.00'),
            'dimensions_width': Decimal('2.40'),
            'dimensions_height': Decimal('2.60'),
            'model_url': 'https://cdn.example.com/models/food-stand-container.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/food-stand-container.jpg',
        },
        {
            'name': 'Info Booth Container',
            'slug': 'info-booth',
            'description': 'Information and ticketing booth with counter space, displays, and secure storage.',
            'base_price': Decimal('1800.00'),
            'dimensions_length': Decimal('6.00'),
            'dimensions_width': Decimal('2.40'),
            'dimensions_height': Decimal('2.60'),
            'model_url': 'https://cdn.example.com/models/info-booth-container.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/info-booth-container.jpg',
        },
    ]
    
    for data in containers:
        container, created = ContainerType.objects.get_or_create(
            slug=data['slug'],
            defaults=data
        )
        if created:
            print(f"  ✓ Created: {container.name}")
        else:
            print(f"  - Already exists: {container.name}")


def seed_color_options():
    print("\nSeeding color options...")
    
    colors = [
        {
            'name': 'Matte Black',
            'hex_code': '#1a1a1a',
            'price_modifier': Decimal('0.00'),
            'material_properties': {
                'metalness': 0.2,
                'roughness': 0.9,
            }
        },
        {
            'name': 'Ocean Blue',
            'hex_code': '#0284c7',
            'price_modifier': Decimal('150.00'),
            'material_properties': {
                'metalness': 0.6,
                'roughness': 0.4,
            }
        },
        {
            'name': 'Forest Green',
            'hex_code': '#15803d',
            'price_modifier': Decimal('150.00'),
            'material_properties': {
                'metalness': 0.5,
                'roughness': 0.5,
            }
        },
        {
            'name': 'Sunset Orange',
            'hex_code': '#ea580c',
            'price_modifier': Decimal('200.00'),
            'material_properties': {
                'metalness': 0.7,
                'roughness': 0.3,
            }
        },
        {
            'name': 'Pure White',
            'hex_code': '#ffffff',
            'price_modifier': Decimal('100.00'),
            'material_properties': {
                'metalness': 0.1,
                'roughness': 0.8,
            }
        },
        {
            'name': 'Crimson Red',
            'hex_code': '#dc2626',
            'price_modifier': Decimal('200.00'),
            'material_properties': {
                'metalness': 0.8,
                'roughness': 0.2,
            }
        },
        {
            'name': 'Steel Gray',
            'hex_code': '#6b7280',
            'price_modifier': Decimal('50.00'),
            'material_properties': {
                'metalness': 0.9,
                'roughness': 0.3,
            }
        },
        {
            'name': 'Gold',
            'hex_code': '#fbbf24',
            'price_modifier': Decimal('350.00'),
            'material_properties': {
                'metalness': 1.0,
                'roughness': 0.1,
            }
        },
        {
            'name': 'Navy Blue',
            'hex_code': '#1e3a8a',
            'price_modifier': Decimal('150.00'),
            'material_properties': {
                'metalness': 0.6,
                'roughness': 0.4,
            }
        },
        {
            'name': 'Lime Green',
            'hex_code': '#84cc16',
            'price_modifier': Decimal('200.00'),
            'material_properties': {
                'metalness': 0.5,
                'roughness': 0.5,
            }
        },
    ]
    
    for data in colors:
        color, created = ColorOption.objects.get_or_create(
            name=data['name'],
            defaults=data
        )
        if created:
            print(f"  ✓ Created: {color.name} ({color.hex_code})")
        else:
            print(f"  - Already exists: {color.name}")


def seed_interior_styles():
    print("\nSeeding interior styles...")
    
    bar_container = ContainerType.objects.get(slug='bar')
    lounge_container = ContainerType.objects.get(slug='lounge')
    food_container = ContainerType.objects.get(slug='food-stand')
    info_container = ContainerType.objects.get(slug='info-booth')
    
    interiors = [
        {
            'name': 'Modern Bar Setup',
            'interior_type': 'bar',
            'description': 'Sleek modern bar with LED lighting, glass shelving, and stainless steel fixtures.',
            'price_modifier': Decimal('800.00'),
            'model_url': 'https://cdn.example.com/models/interiors/modern-bar.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/modern-bar.jpg',
            'applicable_types': [bar_container],
        },
        {
            'name': 'Rustic Bar Setup',
            'interior_type': 'bar',
            'description': 'Warm rustic bar with wooden counters, Edison bulbs, and vintage decor.',
            'price_modifier': Decimal('750.00'),
            'model_url': 'https://cdn.example.com/models/interiors/rustic-bar.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/rustic-bar.jpg',
            'applicable_types': [bar_container],
        },
        {
            'name': 'VIP Lounge',
            'interior_type': 'lounge',
            'description': 'Luxury seating with leather couches, ambient lighting, and premium finishes.',
            'price_modifier': Decimal('1200.00'),
            'model_url': 'https://cdn.example.com/models/interiors/vip-lounge.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/vip-lounge.jpg',
            'applicable_types': [lounge_container],
        },
        {
            'name': 'Casual Lounge',
            'interior_type': 'lounge',
            'description': 'Comfortable casual seating with bean bags, low tables, and colorful decor.',
            'price_modifier': Decimal('600.00'),
            'model_url': 'https://cdn.example.com/models/interiors/casual-lounge.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/casual-lounge.jpg',
            'applicable_types': [lounge_container],
        },
        {
            'name': 'Gourmet Kitchen',
            'interior_type': 'food_stand',
            'description': 'Professional kitchen with commercial appliances, prep stations, and storage.',
            'price_modifier': Decimal('1500.00'),
            'model_url': 'https://cdn.example.com/models/interiors/gourmet-kitchen.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/gourmet-kitchen.jpg',
            'applicable_types': [food_container],
        },
        {
            'name': 'Street Food Setup',
            'interior_type': 'food_stand',
            'description': 'Compact kitchen optimized for quick service and high volume.',
            'price_modifier': Decimal('900.00'),
            'model_url': 'https://cdn.example.com/models/interiors/street-food.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/street-food.jpg',
            'applicable_types': [food_container],
        },
        {
            'name': 'Information Desk',
            'interior_type': 'info_booth',
            'description': 'Professional service counter with displays, storage, and ticketing system.',
            'price_modifier': Decimal('400.00'),
            'model_url': 'https://cdn.example.com/models/interiors/info-desk.glb',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/info-desk.jpg',
            'applicable_types': [info_container],
        },
    ]
    
    for data in interiors:
        applicable_types = data.pop('applicable_types')
        interior, created = InteriorStyle.objects.get_or_create(
            name=data['name'],
            defaults=data
        )
        if created:
            interior.applicable_container_types.set(applicable_types)
            print(f"  ✓ Created: {interior.name}")
        else:
            print(f"  - Already exists: {interior.name}")


def seed_environments():
    print("\nSeeding environments...")
    
    environments = [
        {
            'name': 'Urban Rooftop',
            'slug': 'urban',
            'description': 'Modern city rooftop setting with skyline views and urban atmosphere.',
            'hdri_url': 'https://cdn.example.com/hdri/urban-rooftop.hdr',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/urban.jpg',
            'lighting_config': {
                'sun_position': {'x': 50, 'y': 75, 'z': 30},
                'sun_intensity': 1.2,
                'ambient_intensity': 0.4,
            },
            'ground_texture_url': 'https://cdn.example.com/textures/concrete.jpg',
        },
        {
            'name': 'Park & Garden',
            'slug': 'park',
            'description': 'Outdoor park setting with natural lighting and greenery.',
            'hdri_url': 'https://cdn.example.com/hdri/park-garden.hdr',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/park.jpg',
            'lighting_config': {
                'sun_position': {'x': 30, 'y': 60, 'z': 40},
                'sun_intensity': 1.5,
                'ambient_intensity': 0.6,
            },
            'ground_texture_url': 'https://cdn.example.com/textures/grass.jpg',
        },
        {
            'name': 'Beachside',
            'slug': 'beach',
            'description': 'Coastal beach setting with golden hour lighting and ocean views.',
            'hdri_url': 'https://cdn.example.com/hdri/beachside.hdr',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/beach.jpg',
            'lighting_config': {
                'sun_position': {'x': 80, 'y': 20, 'z': 50},
                'sun_intensity': 1.8,
                'ambient_intensity': 0.8,
            },
            'ground_texture_url': 'https://cdn.example.com/textures/sand.jpg',
        },
        {
            'name': 'Studio White',
            'slug': 'studio',
            'description': 'Clean white studio environment for showcasing your design.',
            'hdri_url': 'https://cdn.example.com/hdri/studio-white.hdr',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/studio.jpg',
            'lighting_config': {
                'sun_position': {'x': 0, 'y': 90, 'z': 0},
                'sun_intensity': 1.0,
                'ambient_intensity': 0.9,
            },
            'ground_texture_url': 'https://cdn.example.com/textures/white.jpg',
        },
        {
            'name': 'Night City',
            'slug': 'night',
            'description': 'Urban nighttime setting with artificial lighting and city glow.',
            'hdri_url': 'https://cdn.example.com/hdri/night-city.hdr',
            'thumbnail_url': 'https://cdn.example.com/thumbnails/night.jpg',
            'lighting_config': {
                'sun_position': {'x': 0, 'y': -10, 'z': 0},
                'sun_intensity': 0.1,
                'ambient_intensity': 0.3,
            },
            'ground_texture_url': 'https://cdn.example.com/textures/asphalt.jpg',
        },
    ]
    
    for data in environments:
        env, created = Environment.objects.get_or_create(
            slug=data['slug'],
            defaults=data
        )
        if created:
            print(f"  ✓ Created: {env.name}")
        else:
            print(f"  - Already exists: {env.name}")


def main():
    print("=" * 60)
    print("GH Containers - Seeding Database")
    print("=" * 60)
    
    seed_container_types()
    seed_color_options()
    seed_interior_styles()
    seed_environments()
    
    print("\n" + "=" * 60)
    print("✓ Seeding complete!")
    print("=" * 60)
    
    print("\nSummary:")
    print(f"  Container Types: {ContainerType.objects.count()}")
    print(f"  Color Options: {ColorOption.objects.count()}")
    print(f"  Interior Styles: {InteriorStyle.objects.count()}")
    print(f"  Environments: {Environment.objects.count()}")


if __name__ == '__main__':
    main()
