# GH Containers - Technical Specification

**Version:** 1.1  
**Last Updated:** 2025-11-18  
**Project Status:** Active Development - Production Deployment Ready

---

## 1. Project Overview

### 1.1 Purpose
GH Containers is a web-based 3D configurator that allows customers to design and visualize custom shipping container setups for commercial use. The platform enables users to:
- Select and arrange multiple shipping containers in various configurations
- Customize container types (cocktail bars, lounges, food stands, information booths)
- Choose colors, interior styles, and environmental settings
- Stack containers vertically in creative arrangements
- Generate quotes for their custom configurations
- Save and share their designs

### 1.2 Target Users
- **Primary:** Event organizers, business owners, venue managers
- **Secondary:** Interior designers, architects, marketing agencies
- **Use Cases:** Pop-up bars, food markets, outdoor events, retail spaces, exhibitions

### 1.3 Core Features
1. **Real-time 3D Configurator** - Interactive WebGL-based container builder
2. **Transform Controls** - Professional 3D gizmos for precise positioning and rotation
3. **Item Categories** - Browse containers, stairs, decorations, and furniture by category
4. **Material Customization** - Real-time color and texture changes
5. **Environment Presets** - Multiple background settings (urban, park, beach, etc.)
6. **Layout Presets** - Pre-configured container arrangements with admin promotion system
7. **Live Pricing** - Real-time cost calculation with itemized inventory breakdown
8. **Configuration Management** - Save, load, and share designs
9. **Quote Generation** - Automated pricing based on configuration
10. **Collapsible UI** - Space-efficient interface with expandable sections
11. **Admin Panel** - Manage inventory, quotes, presets, and promote user configurations

### 1.4 Technical Goals
- **Performance:** 60 FPS on desktop, 30+ FPS on mobile
- **Load Time:** < 3 seconds initial load on 4G
- **Browser Support:** Chrome 90+, Safari 14+, Firefox 88+, Edge 90+
- **Mobile Support:** iOS 14+, Android 10+
- **Accessibility:** WCAG 2.1 AA compliance (where applicable to 3D content)

---

## 2. Database Schema

### 2.1 Core Models

#### User (Django built-in, extended)
```python
User (extends AbstractUser)
├── id: UUID (PK)
├── email: EmailField (unique, required)
├── first_name: CharField(50)
├── last_name: CharField(50)
├── company_name: CharField(100, optional)
├── phone: CharField(20, optional)
├── is_verified: BooleanField (default=False)
├── created_at: DateTimeField (auto_now_add)
└── updated_at: DateTimeField (auto_now)

Relationships:
- One-to-Many with Configuration
- One-to-Many with Quote
```

#### ItemCategory
```python
ItemCategory
├── id: AutoField (PK)
├── name: CharField(100) [unique] # "Containers", "Stairs & Access", "Decorations", "Furniture"
├── slug: SlugField(100) [unique, indexed]
├── description: TextField
├── sort_order: IntegerField (default=0)
├── is_active: BooleanField (default=True)
├── created_at: DateTimeField (auto_now_add)
└── updated_at: DateTimeField (auto_now)

Relationships:
- One-to-Many with ContainerType
- One-to-Many with PropItem
```

#### ContainerType
```python
ContainerType
├── id: UUID (PK)
├── name: CharField(50) [unique] # "Bar", "Lounge", "Food Stand", "Info Booth"
├── slug: SlugField(50) [unique, indexed]
├── description: TextField
├── category: ForeignKey(ItemCategory) [NEW - added 2025-10-29]
├── base_price: DecimalField(10, 2) # Base rental price per day
├── model_url: URLField # CDN URL to GLB file
├── thumbnail_url: URLField # Preview image
├── interior_thumbnail_url: URLField # Interior view image
├── polygon_count: IntegerField # For performance metrics
├── file_size_kb: IntegerField # Model file size
├── dimensions: JSONField # {"length": 6, "width": 2.4, "height": 2.6} in meters
├── features: JSONField # ["Refrigeration", "Sink", "Counter Space"]
├── is_active: BooleanField (default=True)
├── sort_order: IntegerField (default=0)
├── created_at: DateTimeField (auto_now_add)
└── updated_at: DateTimeField (auto_now)

Relationships:
- Many-to-Many with ColorOption (through ContainerColorOption)
- Many-to-Many with InteriorStyle
- ForeignKey to ItemCategory
```

#### PropItem
```python
PropItem
├── id: AutoField (PK)
├── name: CharField(100) # "Metal Staircase", "String Lights", "Picnic Table"
├── slug: SlugField(100) [unique, indexed]
├── description: TextField
├── category: ForeignKey(ItemCategory, on_delete=PROTECT)
├── base_price: DecimalField(10, 2)
├── dimensions_length: DecimalField(5, 2) [nullable]
├── dimensions_width: DecimalField(5, 2) [nullable]
├── dimensions_height: DecimalField(5, 2) [nullable]
├── model_url: URLField # CDN URL to GLB file
├── thumbnail_url: URLField
├── is_active: BooleanField (default=True)
├── created_at: DateTimeField (auto_now_add)
└── updated_at: DateTimeField (auto_now)

Relationships:
- ForeignKey to ItemCategory
```

#### ColorOption
```python
ColorOption
├── id: UUID (PK)
├── name: CharField(50) # "Matte Black", "Ocean Blue", etc.
├── slug: SlugField(50) [unique, indexed]
├── hex_code: CharField(7) # "#1A1A1A"
├── material_properties: JSONField # PBR properties
│   {
│     "metalness": 0.8,
│     "roughness": 0.3,
│     "clearcoat": 0.1,
│     "type": "metal" | "painted" | "wood"
│   }
├── price_modifier: DecimalField(6, 2) # Additional cost (can be 0)
├── thumbnail_url: URLField # Swatch image
├── is_premium: BooleanField (default=False)
├── is_active: BooleanField (default=True)
├── sort_order: IntegerField (default=0)
├── created_at: DateTimeField (auto_now_add)
└── updated_at: DateTimeField (auto_now)

Relationships:
- Many-to-Many with ContainerType (through ContainerColorOption)
```

#### ContainerColorOption
```python
ContainerColorOption (Junction Table)
├── id: UUID (PK)
├── container_type: ForeignKey(ContainerType)
├── color_option: ForeignKey(ColorOption)
└── is_default: BooleanField (default=False)

Constraints:
- Unique together: (container_type, color_option)
```

#### InteriorStyle
```python
InteriorStyle
├── id: UUID (PK)
├── name: CharField(50) # "Modern Minimalist", "Rustic Wood", etc.
├── slug: SlugField(50) [unique, indexed]
├── description: TextField
├── thumbnail_url: URLField
├── price_modifier: DecimalField(8, 2)
├── applicable_types: ManyToManyField(ContainerType)
├── features: JSONField # ["LED Lighting", "Premium Flooring"]
├── is_active: BooleanField (default=True)
├── sort_order: IntegerField (default=0)
├── created_at: DateTimeField (auto_now_add)
└── updated_at: DateTimeField (auto_now)

Relationships:
- Many-to-Many with ContainerType
```

#### Environment
```python
Environment
├── id: UUID (PK)
├── name: CharField(50) # "Urban Rooftop", "Beachside", etc.
├── slug: SlugField(50) [unique, indexed]
├── description: TextField
├── hdri_url: URLField # HDRI environment map
├── ground_texture_url: URLField # Ground plane texture
├── thumbnail_url: URLField
├── lighting_config: JSONField # Three.js lighting settings
│   {
│     "ambientIntensity": 0.5,
│     "sunIntensity": 1.2,
│     "sunPosition": [10, 10, 5],
│     "sunColor": "#ffffff"
│   }
├── is_active: BooleanField (default=True)
├── sort_order: IntegerField (default=0)
├── created_at: DateTimeField (auto_now_add)
└── updated_at: DateTimeField (auto_now)
```

#### Configuration
```python
Configuration
├── id: UUID (PK)
├── user: ForeignKey(User, null=True, on_delete=SET_NULL) # Null for anonymous
├── name: CharField(200) # User-provided or auto-generated [RENAMED from title]
├── description: TextField [NEW - added 2025-10-29]
├── comments: TextField (null=True, blank=True) # User notes/questions [NEW - added 2025-10-29]
├── config_data: JSONField # Complete configuration state
│   {
│     "containers": [
│       {
│         "id": "container-1",
│         "type_id": "uuid",
│         "color_id": "uuid",
│         "interior_id": "uuid",
│         "position": {"x": 0, "y": 0, "z": 0},
│         "rotation": {"x": 0, "y": 0, "z": 0}
│       }
│     ],
│     "environment": "city",
│     "camera_position": {"x": 10, "y": 8, "z": 10},
│     "metadata": {
│       "total_footprint": "36sqm",
│       "max_height": "5.2m",
│       "num_containers": 3
│     }
│   }
├── thumbnail_url: URLField (optional) # Generated screenshot
├── is_public: BooleanField (default=False) # Allow sharing
├── is_submitted: BooleanField (default=False) # Submitted for review
├── submitted_at: DateTimeField (null=True) # Submission timestamp
├── status: CharField(20) # "draft", "submitted", "reviewed", "approved"
├── rental_start: DateField (null=True, blank=True) # Rental period start [NEW - added 2025-10-29]
├── rental_end: DateField (null=True, blank=True) # Rental period end [NEW - added 2025-10-29]
├── share_token: CharField(32, unique=True, indexed) # For sharing URLs
├── view_count: IntegerField (default=0)
├── estimated_price: DecimalField(10, 2, null=True)
├── created_at: DateTimeField (auto_now_add, indexed)
├── updated_at: DateTimeField (auto_now)
└── last_viewed_at: DateTimeField (null=True)

Relationships:
- Many-to-One with User
- One-to-Many with Quote
- One-to-One with ConfigurationPreset (optional)

Indexes:
- share_token (unique)
- user + created_at (composite)
- is_public + created_at (for gallery)
- is_submitted + status (for admin)

Computed Properties (calculated in views):
- daily_price: Sum of all container prices (Decimal)
- rental_days: (rental_end - rental_start).days (int)
- total_price: daily_price × rental_days (Decimal)
```

#### ConfigurationPreset
```python
ConfigurationPreset
├── id: UUID (PK)
├── configuration: OneToOneField(Configuration, on_delete=CASCADE)
├── name: CharField(200) # Display name for preset
├── description: TextField
├── thumbnail_url: URLField
├── category: CharField(100) # "Popular", "Compact", "Multi-level"
├── sort_order: IntegerField (default=0)
├── is_active: BooleanField (default=True)
├── usage_count: IntegerField (default=0)
├── created_by: ForeignKey(User, null=True, on_delete=SET_NULL)
├── created_at: DateTimeField (auto_now_add)
└── updated_at: DateTimeField (auto_now)

Relationships:
- One-to-One with Configuration
- ForeignKey to User (creator/admin)
```

#### Quote
```python
Quote
├── id: UUID (PK)
├── configuration: ForeignKey(Configuration, on_delete=PROTECT)
├── user: ForeignKey(User, null=True, on_delete=SET_NULL)
├── status: CharField(20) # "pending", "reviewing", "approved", "rejected", "expired"
│   choices = [
│     ("pending", "Pending Review"),
│     ("reviewing", "Under Review"),
│     ("approved", "Approved"),
│     ("rejected", "Rejected"),
│     ("expired", "Expired")
│   ]
├── customer_email: EmailField
├── customer_name: CharField(100)
├── customer_phone: CharField(20, optional)
├── company_name: CharField(100, optional)
├── event_date: DateField (optional)
├── event_location: CharField(200)
├── event_duration_days: IntegerField
├── special_requirements: TextField (optional)
├── estimated_price: DecimalField(10, 2)
├── final_price: DecimalField(10, 2, null=True) # Admin sets this
├── admin_notes: TextField (optional)
├── rejection_reason: TextField (optional)
├── expires_at: DateTimeField # Quote validity (30 days default)
├── created_at: DateTimeField (auto_now_add, indexed)
├── updated_at: DateTimeField (auto_now)
└── reviewed_at: DateTimeField (null=True)

Relationships:
- Many-to-One with Configuration
- Many-to-One with User

Indexes:
- status + created_at (composite)
- customer_email (for lookups)

Constraints:
- expires_at must be > created_at
- final_price must be > 0 if status = "approved"
```

#### QuoteStatusHistory
```python
QuoteStatusHistory (Audit trail)
├── id: UUID (PK)
├── quote: ForeignKey(Quote, on_delete=CASCADE)
├── old_status: CharField(20)
├── new_status: CharField(20)
├── changed_by: ForeignKey(User, on_delete=SET_NULL, null=True)
├── notes: TextField (optional)
└── created_at: DateTimeField (auto_now_add)

Relationships:
- Many-to-One with Quote
- Many-to-One with User (staff who made change)
```

### 2.2 Database Relationships Diagram

```
User (1) ─────< (N) Configuration
         └────< (N) Quote

Configuration (1) ─────< (N) Quote

ContainerType (N) ────< (N) ColorOption
    via ContainerColorOption

ContainerType (N) ────< (N) InteriorStyle

Quote (1) ─────< (N) QuoteStatusHistory
```

### 2.3 Data Constraints & Validation

#### Business Rules
1. **Configuration Validation:**
   - Maximum 10 containers per configuration
   - Maximum stack height: 3 containers (7.8m)
   - No floating containers (must be on ground or on another container)
   - No overlapping containers (collision detection)

2. **Quote Rules:**
   - Minimum rental duration: 1 day
   - Maximum rental duration: 365 days
   - Quote expires after 30 days unless approved
   - Cannot modify configuration after quote is approved

3. **Pricing Rules:**
   - Base price = sum of (container_type.base_price × duration_days)
   - Color modifier = sum of color_option.price_modifier per container
   - Interior modifier = sum of interior_style.price_modifier per container
   - Total = base_price + color_modifiers + interior_modifiers

---

## 3. Technology Stack

### 3.1 Frontend

#### Core Framework
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **React** | 18.3+ | UI Framework | Industry standard, component-based, great ecosystem |
| **TypeScript** | 5.x | Type System | Type safety, better IDE support, fewer runtime errors |
| **Vite** | 6.x | Build Tool | 10x faster than CRA, HMR, optimal bundle size |

#### 3D Rendering
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **Three.js** | 0.151.3 | WebGL Library | Pinned version for React 18 compatibility with R3F 8.x |
| **React Three Fiber** | 8.15.19 | React Renderer for Three.js | Declarative 3D, React integration, pinned for React 18 compatibility |
| **@react-three/drei** | 9.88.17 | R3F Helpers | Pre-built components (OrbitControls, TransformControls), pinned for compatibility |
| **@react-three/postprocessing** | 2.x | Visual Effects | Bloom, SSAO, tone mapping |

#### State & Data
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **Zustand** | 5.0 | State Management | Lightweight, simple API, stores container state with transform data |
| **React Query** | 5.x | Server State | Caching, background refetch, optimistic updates |
| **Axios** | 1.x | HTTP Client | Interceptors, request cancellation, TypeScript support |

#### UI & Styling
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **TailwindCSS** | 3.x | Utility CSS | Rapid development, consistent design system |
| **Headless UI** | 2.x | Unstyled Components | Accessible components (dialogs, dropdowns) |
| **Framer Motion** | 11.x | Animations | Smooth transitions, gesture support |
| **React Hook Form** | 7.x | Form Management | Performance, validation, less re-renders |

#### Utilities
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **@use-gesture/react** | 10.x | Gesture Handler | Touch/mouse gestures for 3D interactions |
| **leva** | 0.9.x | Debug UI | Dev tools for tweaking 3D parameters |
| **date-fns** | 3.x | Date Utilities | Lightweight alternative to moment.js |
| **zod** | 3.x | Schema Validation | TypeScript-first validation |

### 3.2 Backend

#### Core Framework
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **Django** | 5.1+ | Web Framework | Batteries-included, mature, secure |
| **Python** | 3.12+ | Language | Django requirement, modern features |
| **Django REST Framework** | 3.15+ | API Framework | Best-in-class REST API tools |
| **PostgreSQL** | 16+ | Database | ACID compliant, JSON support, reliability |

#### API & Documentation
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **drf-spectacular** | 0.27+ | API Docs | Auto-generate OpenAPI 3.0 spec |
| **django-filter** | 24.x | Query Filtering | Complex filtering for list endpoints |
| **djangorestframework-simplejwt** | 5.x | JWT Auth | Stateless authentication |

#### Task Processing
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **Celery** | 5.x | Task Queue | Async tasks (emails, screenshots) |
| **Redis** | 7.x | Message Broker & Cache | Fast, reliable, simple setup |
| **django-redis** | 5.x | Django Cache Backend | Session storage, API caching |

#### File Storage & Media
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **Pillow** | 10.x | Image Processing | Generate thumbnails, resize images |
| **boto3** | 1.x | AWS SDK | Upload to S3/R2 |
| **django-storages** | 1.x | Storage Backends | Abstract storage layer |

#### Security & Validation
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **django-cors-headers** | 4.x | CORS | Allow React frontend requests |
| **django-environ** | 0.11+ | Environment Config | 12-factor app configuration |
| **django-ratelimit** | 4.x | Rate Limiting | Prevent abuse |

### 3.3 3D Assets & Tools

#### 3D Modeling
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **Blender** | 4.2+ | 3D Modeling | Free, powerful, GLTF export |
| **gltf-transform** | 4.x | GLTF Optimization | CLI tool for compressing models |
| **Draco** | 1.5+ | Mesh Compression | 80-90% size reduction |

#### Texture & Materials
| Technology | Format | Purpose |
|------------|--------|---------|
| **KTX2** | .ktx2 | GPU-compressed textures (Basis Universal) |
| **WebP** | .webp | Fallback textures, thumbnails |
| **HDRI Haven** | .hdr → .exr | Free HDRI environments |

### 3.4 DevOps & Infrastructure

#### Containerization
| Technology | Version | Purpose | Justification |
|------------|---------|---------|---------------|
| **Docker** | 27.x | Containerization | Consistent dev/prod environments |
| **Docker Compose** | 2.x | Local Orchestration | Multi-service local setup |

#### Hosting & Deployment
| Service | Purpose | Tier | Cost |
|---------|---------|------|------|
| **Vercel** | Frontend Hosting | Free → Pro | $0-20/month |
| **Railway** | Backend + DB Hosting | Developer | $5-20/month |
| **Cloudflare R2** | Object Storage (GLB files) | Free → Standard | $0-15/month |
| **Cloudflare CDN** | Global CDN | Free | $0 |
| **Redis Cloud** | Redis Instance | Free | $0 |

#### CI/CD
| Technology | Purpose | Justification |
|------------|---------|---------------|
| **GitHub Actions** | CI/CD Pipeline | Free for public repos, integrated |
| **pytest** | Backend Testing | Django standard |
| **Vitest** | Frontend Testing | Vite-native, fast |
| **Playwright** | E2E Testing | Cross-browser, reliable |

#### Monitoring & Analytics
| Service | Purpose | Tier | Cost |
|---------|---------|------|------|
| **Sentry** | Error Tracking | Developer | $0-26/month |
| **Vercel Analytics** | Frontend Analytics | Free | $0 |
| **Uptime Robot** | Uptime Monitoring | Free | $0 |

### 3.5 Development Tools

| Tool | Purpose |
|------|---------|
| **pnpm** | Fast package manager |
| **ESLint** | JavaScript/TypeScript linting |
| **Prettier** | Code formatting |
| **Black** | Python code formatting |
| **Ruff** | Python linting (fast) |
| **pre-commit** | Git hooks for code quality |
| **commitlint** | Enforce commit message convention |

---

## 4. API Design

### 4.1 Authentication
All authenticated endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

### 4.2 API Endpoints

#### Authentication
```
POST   /api/auth/register/          - User registration
POST   /api/auth/login/             - Login (returns JWT)
POST   /api/auth/refresh/           - Refresh JWT token
POST   /api/auth/logout/            - Logout (blacklist token)
GET    /api/auth/me/                - Get current user
```

#### Container Types
```
GET    /api/container-types/        - List all container types
GET    /api/container-types/:id/    - Get container type details
```

Response:
```json
{
  "id": "uuid",
  "name": "Cocktail Bar",
  "slug": "cocktail-bar",
  "description": "...",
  "base_price": "150.00",
  "model_url": "https://cdn.../bar.glb",
  "thumbnail_url": "https://cdn.../bar-thumb.webp",
  "dimensions": {"length": 6, "width": 2.4, "height": 2.6},
  "available_colors": [...],
  "available_interiors": [...]
}
```

#### Colors
```
GET    /api/colors/                 - List all color options
GET    /api/colors/:id/             - Get color details
```

#### Interior Styles
```
GET    /api/interior-styles/        - List all interior styles
GET    /api/interior-styles/:id/    - Get style details
```

#### Environments
```
GET    /api/environments/           - List all environments
GET    /api/environments/:id/       - Get environment details
```

#### Configurations
```
GET    /api/configurations/         - List user's configurations
POST   /api/configurations/         - Create new configuration
GET    /api/configurations/:id/     - Get configuration details
PUT    /api/configurations/:id/     - Update configuration
DELETE /api/configurations/:id/     - Delete configuration
GET    /api/configurations/shared/:token/  - Get shared config (public)
POST   /api/configurations/:id/screenshot/ - Generate screenshot
```

Request (POST/PUT):
```json
{
  "title": "Beachside Bar Setup",
  "config_data": {
    "containers": [
      {
        "id": "container-1",
        "type_id": "uuid",
        "color_id": "uuid",
        "interior_id": "uuid",
        "position": {"x": 0, "y": 0, "z": 0},
        "rotation": {"x": 0, "y": 0, "z": 0}
      }
    ],
    "environment_id": "uuid",
    "camera_position": {"x": 10, "y": 8, "z": 10}
  },
  "is_public": false
}
```

#### Quotes
```
GET    /api/quotes/                 - List user's quotes
POST   /api/quotes/                 - Create quote request
GET    /api/quotes/:id/             - Get quote details
PUT    /api/quotes/:id/             - Update quote (admin only)
POST   /api/quotes/:id/approve/     - Approve quote (admin)
POST   /api/quotes/:id/reject/      - Reject quote (admin)
```

Request (POST):
```json
{
  "configuration_id": "uuid",
  "customer_name": "John Doe",
  "customer_email": "john@example.com",
  "customer_phone": "+1234567890",
  "company_name": "Event Co.",
  "event_date": "2025-06-15",
  "event_location": "Santa Monica Beach",
  "event_duration_days": 3,
  "special_requirements": "Need power supply and water hookup"
}
```

#### Admin
```
GET    /api/admin/quotes/           - List all quotes (admin)
GET    /api/admin/quotes/pending/   - List pending quotes
GET    /api/admin/stats/            - Dashboard statistics
POST   /api/admin/container-types/  - Create container type
PUT    /api/admin/container-types/:id/ - Update container type
```

### 4.3 Error Response Format
```json
{
  "error": "validation_error",
  "message": "Invalid configuration data",
  "details": {
    "containers": ["At least one container is required"]
  },
  "status_code": 400
}
```

### 4.4 Pagination
List endpoints use cursor pagination:
```json
{
  "count": 45,
  "next": "https://api.../configurations/?cursor=xyz",
  "previous": null,
  "results": [...]
}
```

### 4.5 Rate Limiting
- Anonymous: 100 requests/hour
- Authenticated: 1000 requests/hour
- Quote creation: 10 requests/hour per user

---

## 5. Frontend Architecture

### 5.1 Project Structure
```
frontend/
├── public/
│   ├── favicon.ico
│   └── models/              # Fallback local models for dev
├── src/
│   ├── assets/              # Static images, icons
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── Scene.tsx              # Main R3F Canvas wrapper
│   │   │   ├── Container3D.tsx        # Single container component
│   │   │   ├── StackingGrid.tsx       # Ground grid with snap points
│   │   │   ├── Environment.tsx        # HDRI + lighting
│   │   │   ├── CameraController.tsx   # Custom camera logic
│   │   │   └── Effects.tsx            # Post-processing effects
│   │   ├── ui/
│   │   │   ├── ConfigPanel.tsx        # Side configuration panel
│   │   │   ├── ContainerSelector.tsx  # Type picker
│   │   │   ├── ColorPicker.tsx        # Color swatches
│   │   │   ├── InteriorSelector.tsx   # Interior styles
│   │   │   ├── EnvironmentSelector.tsx
│   │   │   ├── ContainerList.tsx      # List of containers in scene
│   │   │   ├── MobileControls.tsx     # Touch-optimized UI
│   │   │   └── QuoteForm.tsx          # Quote request form
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   └── common/
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       ├── Modal.tsx
│   │       ├── Toast.tsx
│   │       └── Loading.tsx
│   ├── hooks/
│   │   ├── useContainerDrag.ts        # 3D drag-and-drop logic
│   │   ├── useStackingLogic.ts        # Vertical stacking validation
│   │   ├── useCollisionDetection.ts   # Overlap prevention
│   │   ├── useOptimization.ts         # LOD, lazy loading
│   │   ├── useMobileDetection.ts      # Device capabilities
│   │   ├── useConfigStore.ts          # Zustand store hook
│   │   └── useApi.ts                  # API hooks with React Query
│   ├── store/
│   │   └── configStore.ts             # Zustand configuration state
│   ├── services/
│   │   ├── api.ts                     # Axios instance & interceptors
│   │   ├── containerService.ts        # Container CRUD
│   │   ├── quoteService.ts            # Quote operations
│   │   └── modelLoader.ts             # GLTF loading & caching
│   ├── utils/
│   │   ├── positioning.ts             # 3D math helpers
│   │   ├── validation.ts              # Configuration validation
│   │   ├── pricing.ts                 # Price calculation
│   │   └── screenshot.ts              # Canvas screenshot capture
│   ├── types/
│   │   ├── container.ts               # TypeScript interfaces
│   │   ├── configuration.ts
│   │   ├── api.ts
│   │   └── index.ts
│   ├── pages/
│   │   ├── Configurator.tsx           # Main configurator page
│   │   ├── Gallery.tsx                # Public configurations
│   │   ├── MyDesigns.tsx              # User's saved configs
│   │   ├── Login.tsx
│   │   ├── Signup.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── .env.example
```

### 5.2 State Management (Zustand)

```typescript
interface ConfigStore {
  // Scene State
  containers: Container[];
  selectedContainerId: string | null;
  environmentId: string;
  cameraPosition: Vector3;
  
  // UI State
  isPanelOpen: boolean;
  activeTab: 'add' | 'edit' | 'colors' | 'environment';
  isLoading: boolean;
  
  // Configuration Metadata
  configId: string | null;
  configTitle: string;
  lastSaved: Date | null;
  hasUnsavedChanges: boolean;
  
  // Actions
  addContainer: (type: ContainerType) => void;
  removeContainer: (id: string) => void;
  updateContainer: (id: string, updates: Partial<Container>) => void;
  selectContainer: (id: string | null) => void;
  setEnvironment: (id: string) => void;
  updateCameraPosition: (position: Vector3) => void;
  loadConfiguration: (config: Configuration) => void;
  reset: () => void;
  
  // Validation
  validateConfiguration: () => ValidationResult;
  canAddContainer: () => boolean;
  
  // Persistence
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
}
```

### 5.3 Component Hierarchy

```
App
└── Router
    ├── Layout
    │   ├── Header
    │   └── Footer
    └── Pages
        ├── Configurator
        │   ├── Scene (R3F Canvas)
        │   │   ├── CameraController
        │   │   ├── Environment
        │   │   ├── StackingGrid
        │   │   ├── Container3D (multiple)
        │   │   │   ├── ContainerMesh
        │   │   │   └── DragControls
        │   │   └── Effects
        │   ├── ConfigPanel
        │   │   ├── ContainerSelector
        │   │   ├── ColorPicker
        │   │   ├── InteriorSelector
        │   │   ├── EnvironmentSelector
        │   │   └── ContainerList
        │   └── ActionBar
        │       ├── SaveButton
        │       ├── ShareButton
        │       ├── ScreenshotButton
        │       └── QuoteButton
        ├── MyDesigns
        │   └── ConfigurationCard (list)
        └── Gallery
            └── PublicConfigCard (grid)
```

### 5.4 Routing

```typescript
const routes = [
  { path: '/', element: <Configurator /> },
  { path: '/gallery', element: <Gallery /> },
  { path: '/my-designs', element: <MyDesigns />, protected: true },
  { path: '/config/:id', element: <Configurator /> },
  { path: '/shared/:token', element: <Configurator />, readOnly: true },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  { path: '/quote/:id', element: <QuoteDetails />, protected: true },
  { path: '*', element: <NotFound /> }
];
```

### 5.5 3D Scene Architecture

#### Performance Optimization Strategies

1. **Level of Detail (LOD)**
   - Desktop: Full poly models (4000 tris)
   - Tablet: Medium poly (2000 tris)
   - Mobile: Low poly (1000 tris)

2. **Lazy Loading**
   - Load models on-demand
   - Unload off-screen containers
   - Preload next likely selection

3. **Texture Optimization**
   - Desktop: 2048px textures
   - Mobile: 512px textures
   - Use KTX2/Basis compression

4. **Shadow Optimization**
   - Desktop: Real-time shadows
   - Mobile: ContactShadows or baked

5. **Rendering**
   - Use `frameloop="demand"` when idle
   - Switch to `frameloop="always"` during interaction
   - Throttle non-critical updates

---

## 6. Backend Architecture

### 6.1 Django Project Structure

```
backend/
├── config/                    # Project settings
│   ├── __init__.py
│   ├── settings/
│   │   ├── __init__.py
│   │   ├── base.py           # Shared settings
│   │   ├── development.py    # Dev overrides
│   │   └── production.py     # Prod overrides
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── apps/
│   ├── accounts/             # User management
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── tests.py
│   ├── containers/           # Container types, colors, interiors
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests.py
│   ├── configurations/       # Saved configurations
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── services.py       # Business logic
│   │   ├── validators.py     # Configuration validation
│   │   └── tests.py
│   ├── quotes/               # Quote management
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── services.py       # Pricing calculator
│   │   ├── tasks.py          # Celery tasks (emails)
│   │   └── tests.py
│   └── core/                 # Shared utilities
│       ├── middleware.py
│       ├── exceptions.py
│       ├── permissions.py
│       └── utils.py
├── media/                    # User uploads (dev only)
├── staticfiles/              # Collected static files
├── requirements/
│   ├── base.txt
│   ├── development.txt
│   └── production.txt
├── docker/
│   ├── Dockerfile
│   └── docker-compose.yml
├── .env.example
├── manage.py
└── pytest.ini
```

### 6.2 Services Layer

#### ConfigurationService
```python
class ConfigurationService:
    @staticmethod
    def validate_configuration(config_data: dict) -> ValidationResult:
        # Check container count (max 10)
        # Check stack height (max 3)
        # Check for floating containers
        # Check for overlapping containers
        pass
    
    @staticmethod
    def calculate_footprint(config_data: dict) -> dict:
        # Calculate total ground area
        # Calculate max height
        pass
    
    @staticmethod
    async def generate_thumbnail(config_id: UUID) -> str:
        # Use Playwright to capture screenshot
        # Upload to CDN
        # Return URL
        pass
```

#### PricingService
```python
class PricingService:
    @staticmethod
    def calculate_quote(
        config_data: dict,
        duration_days: int
    ) -> Decimal:
        # Sum base prices × duration
        # Add color modifiers
        # Add interior modifiers
        # Apply any discounts
        pass
    
    @staticmethod
    def get_price_breakdown(config_data: dict) -> dict:
        # Return itemized pricing
        pass
```

### 6.3 Celery Tasks

```python
# quotes/tasks.py
from celery import shared_task

@shared_task
def send_quote_confirmation_email(quote_id: str):
    # Send email to customer
    pass

@shared_task
def send_quote_notification_to_admin(quote_id: str):
    # Alert admin of new quote
    pass

@shared_task
def cleanup_expired_quotes():
    # Run daily, mark old quotes as expired
    pass

@shared_task
def generate_configuration_thumbnail(config_id: str):
    # Headless browser screenshot
    pass
```

### 6.4 Middleware

```python
# core/middleware.py
class RequestLoggingMiddleware:
    # Log all API requests for analytics
    pass

class PerformanceMonitoringMiddleware:
    # Track slow endpoints
    pass
```

### 6.5 Custom Permissions

```python
# core/permissions.py
class IsOwnerOrReadOnly(BasePermission):
    # Users can only edit their own configurations
    pass

class IsAdminOrReadOnly(BasePermission):
    # Only admins can modify container types, colors
    pass

class CanApproveQuotes(BasePermission):
    # Only staff can approve/reject quotes
    pass
```

---

## 7. Deployment Strategy

### 7.1 Infrastructure Overview

```
┌─────────────────────────────────────────────────┐
│                    Internet                      │
└────────────┬────────────────────────────────────┘
             │
    ┌────────┴────────┐
    │  Cloudflare CDN │ (Static assets, 3D models)
    └────────┬────────┘
             │
    ┌────────┴─────────────────────────────┐
    │                                       │
┌───┴────────┐                    ┌────────┴──────┐
│   Vercel   │ (React Frontend)   │   Railway     │ (Django Backend)
│  - Auto CD │                    │  - Auto CD    │
│  - CDN     │                    │  - PostgreSQL │
└────────────┘                    │  - Redis      │
                                  └───────────────┘
                                          │
                                  ┌───────┴────────┐
                                  │  Cloudflare R2 │ (Object Storage)
                                  │  - GLB files   │
                                  │  - Images      │
                                  └────────────────┘
```

### 7.2 Environment Variables

#### Frontend (.env)
```bash
VITE_API_BASE_URL=https://api.ghcontainers.com
VITE_CDN_URL=https://cdn.ghcontainers.com
VITE_ENVIRONMENT=production
VITE_SENTRY_DSN=https://...
```

#### Backend (.env)
```bash
# Django
SECRET_KEY=...
DEBUG=False
ALLOWED_HOSTS=api.ghcontainers.com
CORS_ALLOWED_ORIGINS=https://ghcontainers.com

# Database
DATABASE_URL=postgresql://...

# Redis
REDIS_URL=redis://...

# Storage
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_STORAGE_BUCKET_NAME=gh-containers
AWS_S3_ENDPOINT_URL=https://...r2.cloudflarestorage.com
AWS_S3_CUSTOM_DOMAIN=cdn.ghcontainers.com

# Email
EMAIL_BACKEND=django.core.mail.backends.smtp.EmailBackend
EMAIL_HOST=smtp.sendgrid.net
EMAIL_HOST_USER=apikey
EMAIL_HOST_PASSWORD=...

# Celery
CELERY_BROKER_URL=redis://...
CELERY_RESULT_BACKEND=redis://...

# Monitoring
SENTRY_DSN=https://...
```

### 7.3 CI/CD Pipeline (GitHub Actions)

#### Frontend Workflow
```yaml
# .github/workflows/frontend.yml
name: Frontend CI/CD
on:
  push:
    branches: [main]
    paths: ['frontend/**']
jobs:
  test:
    - Checkout code
    - Setup Node.js
    - Install dependencies (pnpm)
    - Run linting (ESLint)
    - Run type checking (tsc)
    - Run tests (Vitest)
  
  deploy:
    needs: test
    - Deploy to Vercel (automatic via integration)
```

#### Backend Workflow
```yaml
# .github/workflows/backend.yml
name: Backend CI/CD
on:
  push:
    branches: [main]
    paths: ['backend/**']
jobs:
  test:
    - Checkout code
    - Setup Python
    - Install dependencies
    - Run linting (Ruff)
    - Run tests (pytest)
    - Check migrations
  
  deploy:
    needs: test
    - Deploy to Railway (automatic via integration)
    - Run migrations
    - Collect static files
```

### 7.4 Database Migrations

Migrations run automatically on Railway deployment:
```bash
python manage.py migrate --no-input
```

Backup before migrations (Railway automatic backups).

### 7.5 Static File Strategy

- **Frontend build files:** Vercel CDN (automatic)
- **3D models (.glb):** Cloudflare R2 → CDN
- **Django static files:** Collected to R2 (collectstatic)
- **User uploads:** R2 (via django-storages)

### 7.6 Caching Strategy

1. **API Responses:**
   - Container types, colors, environments: Cache 1 hour
   - User configurations: No cache (dynamic)

2. **CDN:**
   - 3D models: Cache 1 year (immutable)
   - Thumbnails: Cache 1 month
   - HDRI environments: Cache 1 year

3. **Redis:**
   - Session data: 2 weeks
   - Rate limiting counters: 1 hour
   - Celery results: 1 day

### 7.7 Backup Strategy

- **Database:** Railway automatic daily backups (7-day retention)
- **Media files:** R2 versioning enabled
- **Configuration exports:** Weekly JSON dumps to S3

---

## 8. Security Considerations

### 8.1 Authentication & Authorization

1. **JWT Tokens:**
   - Access token: 15 minutes lifetime
   - Refresh token: 7 days lifetime
   - Tokens stored in httpOnly cookies (XSS protection)

2. **Password Requirements:**
   - Minimum 8 characters
   - Must include: uppercase, lowercase, number
   - Django password validators

3. **Rate Limiting:**
   - Login attempts: 5 per 15 minutes
   - Quote creation: 10 per hour
   - API calls: 1000/hour (authenticated)

### 8.2 Input Validation

1. **Configuration Data:**
   - Maximum 10 containers per config
   - Position coordinates within bounds (-100 to 100)
   - Valid UUID references for types, colors, interiors
   - JSON schema validation

2. **File Uploads:**
   - No direct file uploads from users
   - Admin uploads validated (file type, size)

3. **SQL Injection:**
   - Django ORM prevents SQL injection
   - Parameterized queries only

### 8.3 CORS Configuration

```python
CORS_ALLOWED_ORIGINS = [
    "https://ghcontainers.com",
    "https://www.ghcontainers.com",
]
CORS_ALLOW_CREDENTIALS = True
```

### 8.4 HTTPS & SSL

- All traffic over HTTPS (enforced)
- Vercel/Railway provide free SSL
- HSTS headers enabled
- Secure cookie flags

### 8.5 Content Security Policy

```python
CSP_DEFAULT_SRC = ["'self'"]
CSP_SCRIPT_SRC = ["'self'", "https://cdn.ghcontainers.com"]
CSP_IMG_SRC = ["'self'", "https://cdn.ghcontainers.com", "data:"]
CSP_STYLE_SRC = ["'self'", "'unsafe-inline'"]  # Tailwind requires inline
CSP_FONT_SRC = ["'self'", "https://cdn.ghcontainers.com"]
CSP_CONNECT_SRC = ["'self'", "https://api.ghcontainers.com"]
```

### 8.6 Data Privacy

1. **User Data:**
   - Email addresses hashed in logs
   - No logging of sensitive data
   - GDPR compliance (right to deletion)

2. **Quote Data:**
   - Customer info encrypted at rest
   - Quote IDs are UUIDs (not sequential)
   - Share tokens are cryptographically random

3. **Anonymous Usage:**
   - Users can configure without account
   - Optional account for saving

---

## 9. Performance Targets & Optimization

### 9.1 Performance Benchmarks

#### Frontend
| Metric | Target | Measurement |
|--------|--------|-------------|
| **Initial Load (Desktop)** | < 2s | Time to Interactive |
| **Initial Load (Mobile)** | < 3s | Time to Interactive |
| **First 3D Render** | < 1s | After assets loaded |
| **FPS (Desktop)** | 60 FPS | Sustained during interaction |
| **FPS (Mobile)** | 30 FPS | Sustained during interaction |
| **Bundle Size** | < 500KB | Main JS bundle (gzipped) |
| **Model Load** | < 1s | Per container GLB |
| **Lighthouse Score** | > 90 | Performance score |

#### Backend
| Metric | Target | Measurement |
|--------|--------|-------------|
| **API Response Time** | < 200ms | p95 for simple queries |
| **Configuration Save** | < 500ms | Including validation |
| **Quote Creation** | < 1s | Including price calculation |
| **Concurrent Users** | 100+ | Without degradation |

### 9.2 Optimization Techniques

#### Frontend
1. **Code Splitting:**
   - Route-based splitting
   - Lazy load configurator components
   - Dynamic imports for heavy libraries

2. **Asset Optimization:**
   - Draco mesh compression (90% reduction)
   - KTX2 texture compression
   - WebP images with fallbacks
   - Preload critical 3D models

3. **Rendering Optimization:**
   - Frustum culling (don't render off-screen)
   - Instanced rendering for duplicate containers
   - LOD based on distance
   - Demand-based rendering (pause when idle)

4. **Caching:**
   - Service Worker for offline support
   - Cache 3D models in IndexedDB
   - React Query cache for API data

#### Backend
1. **Database:**
   - Index on frequently queried fields
   - Use select_related/prefetch_related
   - Connection pooling
   - Query optimization (avoid N+1)

2. **Caching:**
   - Redis cache for container types, colors
   - Cache template fragments in Django
   - ETags for API responses

3. **Async Processing:**
   - Celery for emails, thumbnails
   - Don't block API responses

### 9.3 Monitoring & Metrics

#### Key Metrics to Track
1. **User Engagement:**
   - Time spent in configurator
   - Containers added per session
   - Configuration save rate
   - Quote conversion rate

2. **Performance:**
   - API response times (p50, p95, p99)
   - 3D FPS by device type
   - Error rates
   - Slow query log

3. **Business:**
   - Daily active users
   - Configurations created
   - Quotes requested
   - Quote approval rate

---

## 10. Deployment & Infrastructure

### 10.1 Deployment Environments

#### Development
- Docker Compose for local development
- Hot-reload enabled for both frontend and backend
- DEBUG mode enabled for static file serving
- Database: PostgreSQL 16 (dockerized)
- Cache: Redis 7 (dockerized)

#### Production (AWS Lightsail)
- **Instance Type:** small_3_0 (2GB RAM, 2 CPUs) - $12/month
- **OS:** Ubuntu 24.04 LTS
- **Container Runtime:** Docker + Docker Compose v2
- **Ports:** 8000 (backend), 5173 (frontend), 22 (SSH)
- **Static Files:** Served via Django staticfiles in DEBUG mode
- **Database:** PostgreSQL 16 (containerized)
- **Cache:** Redis 7 (containerized)

### 10.2 Static Files Configuration

Django static files are configured with:
- `STATIC_URL = '/static/'`
- `STATIC_ROOT = BASE_DIR / 'staticfiles'` (collected files)
- `STATICFILES_DIRS = [BASE_DIR / 'static']` (source files)
- Static serving in DEBUG mode via `django.contrib.staticfiles.urls.staticfiles_urlpatterns()`

**Important:** With `DEBUG=False`, static files require proper web server configuration (nginx/whitenoise). Current deployment uses `DEBUG=True` for demo purposes.

### 10.3 Environment Variables

Required environment variables for deployment:
```bash
DJANGO_SECRET_KEY          # Cryptographically secure random string
DJANGO_DEBUG               # True for dev/demo, False for production
DJANGO_ALLOWED_HOSTS       # Comma-separated hostnames/IPs
DJANGO_SETTINGS_MODULE     # config.settings
POSTGRES_DB                # Database name
POSTGRES_USER              # Database user
POSTGRES_PASSWORD          # Database password
POSTGRES_HOST              # Database host (db for docker compose)
VITE_API_BASE_URL          # Backend URL for frontend
VITE_CDN_URL               # CDN URL for media files
CORS_ALLOWED_ORIGINS       # Comma-separated frontend URLs
```

### 10.4 Deployment Workflow

1. **Provision Instance:** AWS Lightsail Ubuntu 24.04 with minimum 2GB RAM
2. **Install Docker:** `docker.io` and `docker-compose-v2` packages
3. **Clone Repository:** Public GitLab repo (https://gitlab.com/stephmey/qbig.git)
4. **Configure Environment:** Create `.env` file with production values
5. **Build & Start:** `docker compose up -d` (builds images on first run)
6. **Initialize Database:** `docker compose exec -T backend python seed_data.py`
7. **Create Admin:** `docker compose exec backend python manage.py createsuperuser`

### 10.5 Resource Requirements

**Minimum Instance Requirements:**
- 1GB RAM causes out-of-memory during Docker builds
- 2GB RAM successfully builds and runs application
- 2 CPU cores recommended for concurrent builds
- 20GB storage minimum (Docker images + database)

**Build Time:**
- Backend image: ~2-3 minutes (Python dependencies)
- Frontend image: ~3-5 minutes (npm install + Vite build)

---

## 11. Known Limitations & Constraints

### 11.1 Technical Constraints

1. **WebGL Compatibility:**
   - Requires WebGL 2.0 support
   - Falls back to WebGL 1.0 (limited features)
   - No support for IE11 or very old browsers
   - May not work on some corporate networks (WebGL blocked)

2. **Mobile Performance:**
   - Limited poly count on low-end devices
   - Simplified shadows/effects
   - May struggle on devices > 3 years old
   - High battery consumption during use

3. **3D Model Limitations:**
   - Cannot add fully custom models (only predefined types)
   - Limited interior detail (performance trade-off)
   - No real-time lighting changes to interiors

4. **Configuration Constraints:**
   - Maximum 10 containers per configuration
   - Maximum stack height of 3 containers
   - Fixed grid-based positioning (0.5m increments)
   - No rotation beyond 90° increments

### 11.2 Business Constraints

1. **Quote Process:**
   - Not a full e-commerce checkout (requires manual approval)
   - Pricing is estimated (admin sets final price)
   - No real-time availability checking

2. **Customization:**
   - Pre-defined container types only
   - Cannot upload custom textures
   - Interior styles are templates (not fully customizable)

3. **Sharing:**
   - Share links are public (anyone with link can view)
   - No password protection on shared configs
   - No collaboration features (single-user editing)

### 10.3 Scalability Considerations

1. **Current Architecture:**
   - Designed for up to 10,000 users
   - Railway/Vercel free tiers support limited traffic
   - May need upgrade as traffic grows

2. **Database:**
   - Single PostgreSQL instance (no replication initially)
   - Vertical scaling only (easier on Railway)

3. **CDN:**
   - Cloudflare handles traffic spikes well
   - R2 has unlimited bandwidth (no egress fees)

### 10.4 Future Improvements

1. **Phase 2 Features (3-6 months):**
   - AR mode for mobile (place in real space)
   - Virtual tour (first-person walkthrough)
   - Multiplayer collaboration (multiple users editing)
   - Full e-commerce checkout
   - Real-time inventory availability

2. **Phase 3 Features (6-12 months):**
   - Custom container uploads (user-provided 3D models)
   - AI-powered layout suggestions
   - Cost optimizer (cheapest config for requirements)
   - Integration with event management platforms
   - White-label solution for partners

---

## 11. Development Workflow

### 11.1 Git Workflow

#### Branch Strategy
```
main (production)
├── develop (staging)
    ├── feature/container-stacking
    ├── feature/quote-system
    ├── bugfix/mobile-touch
    └── hotfix/api-auth
```

#### Commit Message Convention
```
<type>(<scope>): <subject>

Types: feat, fix, docs, style, refactor, test, chore
Examples:
- feat(3d): add vertical stacking with collision detection
- fix(api): resolve quote creation validation error
- docs(spec): update database schema for interiors
```

### 11.2 Code Review Process

1. All changes via Pull Requests
2. Require 1 approval before merge
3. Automated checks must pass:
   - Linting (ESLint, Ruff)
   - Type checking (TypeScript, mypy)
   - Tests (Vitest, pytest)
4. Manual testing on preview deployment

### 11.3 Testing Strategy

#### Frontend Testing
```
Unit Tests (Vitest)
├── Utils (positioning, validation, pricing)
├── Hooks (custom React hooks)
└── Pure components

Component Tests (Vitest + Testing Library)
├── UI components (buttons, forms)
└── 3D components (mocked Three.js)

E2E Tests (Playwright)
├── Happy path: Configure → Save → Request Quote
├── Mobile touch interactions
└── Share configuration flow
```

#### Backend Testing
```
Unit Tests (pytest)
├── Models (validation, methods)
├── Serializers (validation)
└── Services (pricing, validation logic)

Integration Tests (pytest + DRF test client)
├── API endpoints (CRUD operations)
├── Authentication flow
└── Quote lifecycle

Performance Tests (locust)
├── API load testing
└── Concurrent user simulation
```

### 11.4 Local Development Setup

```bash
# Clone repository
git clone https://github.com/yourusername/ghcontainers.git
cd ghcontainers

# Backend setup
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements/development.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver

# Frontend setup (new terminal)
cd frontend
pnpm install
cp .env.example .env
pnpm dev

# Start services (Docker)
docker-compose up -d  # PostgreSQL, Redis
```

---

## 12. Glossary

### Domain Terms

| Term | Definition |
|------|------------|
| **Container** | A single shipping container unit (20ft or 40ft) configured as a specific type |
| **Configuration** | A complete setup of one or more containers with positions, colors, and styles |
| **Stack** | Vertical arrangement of containers (up to 3 high) |
| **Footprint** | Total ground area occupied by a configuration (in square meters) |
| **Quote** | Customer request for pricing and availability for a specific configuration |
| **Environment** | Background setting and lighting for the 3D scene (urban, beach, etc.) |

### Technical Terms

| Term | Definition |
|------|------------|
| **R3F** | React Three Fiber - React renderer for Three.js |
| **Drei** | Helper library for React Three Fiber with pre-built components |
| **GLTF/GLB** | 3D model format optimized for web (GLB is binary version) |
| **HDRI** | High Dynamic Range Image used for realistic environment lighting |
| **LOD** | Level of Detail - showing different model complexity based on distance/device |
| **Draco** | Mesh compression algorithm (reduces 3D file sizes 80-90%) |
| **WebGL** | Web Graphics Library - JavaScript API for rendering 3D in browser |
| **PBR** | Physically Based Rendering - realistic material rendering technique |
| **JWT** | JSON Web Token - stateless authentication token format |
| **DRF** | Django REST Framework - toolkit for building REST APIs in Django |
| **Celery** | Distributed task queue for Python (async background jobs) |

### Acronyms

| Acronym | Full Form |
|---------|-----------|
| **API** | Application Programming Interface |
| **CDN** | Content Delivery Network |
| **CORS** | Cross-Origin Resource Sharing |
| **CRUD** | Create, Read, Update, Delete |
| **FPS** | Frames Per Second |
| **ORM** | Object-Relational Mapping |
| **UUID** | Universally Unique Identifier |
| **WCAG** | Web Content Accessibility Guidelines |
| **CI/CD** | Continuous Integration / Continuous Deployment |
| **TTI** | Time to Interactive |
| **CSP** | Content Security Policy |
| **HSTS** | HTTP Strict Transport Security |

---

## 13. Contact & Maintenance

### Project Owner
- **Name:** [Your Name]
- **Email:** [your.email@example.com]
- **GitHub:** [github.com/yourusername]

### Repository
- **URL:** https://github.com/yourusername/ghcontainers
- **Issues:** https://github.com/yourusername/ghcontainers/issues
- **Docs:** https://github.com/yourusername/ghcontainers/wiki

### Maintenance Schedule
- **Dependency Updates:** Monthly (automated by Dependabot)
- **Security Patches:** As needed (within 48 hours)
- **Feature Releases:** Bi-weekly sprint cycle
- **Database Backups:** Daily (automated by Railway)

---

**End of Technical Specification**

*This document should be updated as the project evolves. All major architectural changes must be reflected here.*
