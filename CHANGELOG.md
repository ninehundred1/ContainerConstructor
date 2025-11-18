# Changelog

All notable changes to the GH Containers project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned
- Interior style customization
- Mobile optimization (LOD system, touch controls)
- Virtual tour mode (first-person walkthrough)
- AR preview with WebXR
- Advanced filtering and search
- Multi-language support

---

## [1.1.0] - 2025-11-18

### Added
- **AWS Lightsail Production Deployment**
  - Deployed application to AWS Lightsail small_3_0 instance (2GB RAM, 2 CPUs)
  - Public demo available at http://44.197.212.75:8000 (backend) and http://44.197.212.75:5173 (frontend)
  - Automated deployment workflow documented in README.md
  - Environment-specific configuration via .env file
  - Production database seeding with sample data
  - Admin user creation for production instance

- **Static Files Serving Configuration**
  - Fixed static file serving in DEBUG mode using staticfiles_urlpatterns
  - Proper configuration for STATIC_ROOT and STATICFILES_DIRS
  - Documentation for production static file serving with nginx/whitenoise

- **Deployment Documentation**
  - Added AWS Lightsail deployment section to README.md
  - Created comprehensive deployment workflow in spec.md
  - Documented minimum resource requirements (2GB RAM vs 1GB RAM failures)
  - Environment variable configuration guide
  - Build time and resource usage metrics

### Fixed
- Static files (images, CSS) now properly served in both DEBUG=True and DEBUG=False modes
- Django URLs configuration using staticfiles_urlpatterns instead of incorrect STATIC_ROOT path
- Container restart issues with environment variable loading
- Out-of-memory failures on 1GB RAM instances during Docker builds

### Changed
- Updated spec.md to version 1.1 with deployment infrastructure section
- Repository now public on GitLab for deployment access
- Cleaned up README.md with corrected seed_data.py command
- Project status changed to "Production Deployment Ready"

### Infrastructure
- Docker builds successfully complete on 2GB RAM instances
- PostgreSQL 16 and Redis 7 running in containers
- All services (frontend, backend, db, redis) orchestrated via docker-compose.yml
- Ports 8000 and 5173 exposed for external access

---

## [1.0.0-alpha.5] - 2025-10-29

### Added
- **Rental Period Management System**
  - Added rental_start and rental_end DateField to Configuration model
  - Real-time rental period calculation with daily pricing
  - Total price calculation based on date range (days × daily rate)
  - Date picker inputs in submission modal with validation
  - Display format: "X days × $Y,XXX/day = Total: $Z,ZZZ"
  - Minimum date validation (no past dates, end after start)
  - Edit rental dates functionality in Your Builds page

- **Enhanced Admin Submissions Page**
  - Rental Start and Rental End columns in submissions table
  - Total Price column with breakdown display (13×$7,100 format)
  - Compact text sizing (text-xs) for better table density
  - Clickable configuration names opening detail modals
  - Configuration detail modal matching Your Builds card layout
  - Status change modal with three status options (Submitted, Reviewed, Approved)
  - Customer information display (username, email)
  - Humanize template tags for thousand separators

- **Profile Dropdown System**
  - Profile button in navbar with user initials (first + last name)
  - Dropdown menu showing username and email
  - Admin navigation links (Submissions, 3D Models) for staff users
  - Logout functionality moved from navbar to profile dropdown
  - Grouped admin links in bordered box with "ADMIN" label
  - Click-outside and ESC key handling

- **UI/UX Improvements**
  - Reduced all page headers by 40% (text-4xl to text-2xl)
  - Removed Home link from navbar (GH Containers logo serves as home)
  - About link only shows when not authenticated
  - Configurator link with hammer-and-wrench emoji (🛠️)
  - Admin section boxed design with label
  - Edit button for configurations with pencil icon
  - Thousand separator formatting for all prices using intcomma filter
  - Daily rate display (/day suffix) throughout application
  - Consistent card layouts and styling

### Changed
- **Configuration Model Updates**
  - Added rental_start and rental_end fields (nullable DateField)
  - Added comments field for user notes and questions
  - Updated serializers to include rental dates and comments
  - Modified views to calculate daily_price, rental_days, and total_price

- **Your Builds Page Enhancements**
  - Renamed total to daily_price in display
  - Added rental period information box (blue theme)
  - Edit modal now includes date pickers and comments
  - Price calculations include rental period breakdown
  - Build items sorted by price (highest first)

- **Navigation Structure**
  - Removed redundant Home and Models links
  - Consolidated admin features in profile dropdown
  - Cleaner navbar with fewer items
  - Better separation of user vs admin navigation

### Fixed
- Missing humanize template library in admin_submissions.html
- Status modal and details modal z-index conflicts
- Edit modal not passing rental dates correctly
- Price formatting inconsistencies across pages

### Technical
- **New Migrations**: 
  - 0004_configuration_comments.py
  - 0005_configuration_rental_end_configuration_rental_start.py
- **New Templates**: 
  - Profile dropdown in base.html
  - Status change modal in admin_submissions.html
  - Configuration details modal in admin_submissions.html
  - Edit modal updates in your_builds.html
- **Updated Models**: Configuration (rental_start, rental_end, comments fields)
- **Updated Views**: 
  - admin_submissions_view: Calculate prices and rental days
  - your_builds_view: Calculate prices and rental days
  - ConfigurationViewSet: Handle rental dates in PATCH requests
- **Template Filters**: Added {% load humanize %} for intcomma filter

### Database Schema Updates
- Configuration table:
  - rental_start: DateField (nullable)
  - rental_end: DateField (nullable)
  - comments: TextField (nullable)

### Related Tasks
- Task 3.5: Configuration save/submit system ✅ (enhanced with rental dates)
- Task 3.12: Admin submission management ✅ (enhanced with status changes)
- Task 3.14: Profile and authentication UI ✅

---

## [1.0.0-alpha.4] - 2025-10-29

### Added
- **Configuration Presets System**
  - ConfigurationPreset model with OneToOne relationship to Configuration
  - Admin action to promote user configurations to public presets
  - PresetSelector component with collapsible UI and 2-column grid layout
  - Preset API endpoints: list presets, apply preset (increments usage_count)
  - Sample presets: L-Shape, 2x2 Grid, Staircase, Single Row
  - Seed script (seed_presets.py) for creating demo presets
  
- **Category-Based Item Selector**
  - ItemCategory model for organizing containers and props hierarchically
  - PropItem model for non-container items (stairs, decorations, furniture)
  - CategoryItemSelector component with two-level navigation
  - Category API endpoint with item filtering
  - Four categories seeded: Containers, Stairs & Access, Decorations, Furniture
  - Nine sample props across categories (stairs, lights, plants, furniture)
  - Breadcrumb navigation showing "Add Items / Category Name"
  - Grid layout with thumbnail images and prices
  
- **Live Pricing & Inventory System**
  - Real-time price calculation with itemized breakdown
  - Collapsible inventory panel in bottom-left showing total cost
  - Individual item prices with per-day or flat pricing
  - Delete buttons per item in inventory list
  - Item selection highlighting (blue border) in inventory
  - Auto-scroll to selected item in inventory list
  - Click item in inventory to select and pan camera to it in 3D view
  - Price property added to container state
  
- **Enhanced UI Hierarchy**
  - Main section headers (Layout Presets, Add Items, Colors, Environment) in white/text-base
  - Subcategory text in gray-300/text-sm for visual hierarchy
  - Collapsible sections that collapse each other (only one open at a time)
  - Reopening Add Items resets to category view
  - Color picker moved into Selected container box
  - Environment changed to dropdown selector
  - Selected container box moved to top of sidebar
  - Category buttons with transparent background and item counts
  - Preset layout thumbnails with hover effects

### Changed
- **UI Organization**
  - Moved color selection into Selected container panel
  - Changed Environments from button list to dropdown
  - Made main headers larger (text-base) and brighter (white)
  - Made category buttons more compact with inline counts "Category (4)"
  - Removed borders from category buttons for cleaner look
  - Item tiles now match preset style with borders and hover effects
  - Transform control arrows made thicker (lineWidth: 4) for better visibility
  - Floating buttons repositioned (rotate left, delete right)
  
- **State Management**
  - Added price field to Container interface
  - Added price parameter to addContainer function
  - Presets and Items sections use shared expanded state
  - Camera pans to selected container when clicked in inventory

### Fixed
- **API Cache Issues**
  - Removed @cache_page decorators from all ViewSets during development
  - Fixed paginated API response handling (data.results fallback)
  - Backend restart clears Django cache for new seeded data

### Technical
- **New Models**: ItemCategory, PropItem, ConfigurationPreset
- **New Migrations**: 
  - 0002_itemcategory_containertype_category_propitem.py
  - 0002_configurationpreset.py
- **New Components**: PresetSelector, CategoryItemSelector
- **New API Endpoints**:
  - GET /api/presets/ - List configuration presets
  - POST /api/presets/:id/apply/ - Apply preset and increment usage
  - GET /api/categories/ - List item categories
  - GET /api/categories/:id/items/ - Get containers and props for category
  - GET /api/props/ - List prop items
- **Seed Scripts**: seed_categories.py, seed_presets.py

### Database Schema Updates
- ContainerType: Added category ForeignKey to ItemCategory
- Configuration: Added description field, renamed title to name
- New table: ItemCategory (id, name, slug, sort_order, is_active)
- New table: PropItem (id, name, category_id, base_price, dimensions, model_url)
- New table: ConfigurationPreset (id, configuration_id, name, category, usage_count)

### Related Tasks
- Task 3.8: Create Stacking Presets ✅
- Task 3.9: Build Configuration Side Panel ✅ (enhanced)
- Task 3.10: Create Container Type Selector ✅ (enhanced with categories)
- Task 3.11: Build Color Picker Component ✅ (moved to Selected box)
- Task 3.13: Build Container List/Inspector ✅ (inventory panel with pricing)

---

## [1.0.0-alpha.3] - 2025-10-28

### Added
- **3D Transform Controls**
  - Implemented TransformControls from @react-three/drei with translate/rotate modes
  - Arrow gizmos for translate mode (3-axis movement)
  - Arc gizmos for rotate mode (3-axis rotation)
  - ContainerWithTransform wrapper component handles transform events
  - OrbitControls auto-disable during drag to prevent camera movement
  - Transform mode toggle buttons in UI (Move/Rotate)
  
- **Photo Mode**
  - Fixed camera position (12, 6, 12) with FOV 45°
  - Enhanced tone mapping (ACESFilmicToneMapping) and exposure 1.2
  - Transform controls hide when photo mode active
  - Toggle button in top-right corner
  
- **Custom Lighting Presets**
  - Replaced HDRI Environment component with custom directional lighting
  - Five environment presets: city, sunset, forest, dawn, night
  - Each preset has unique ambient intensity, sun position/color, fill lights
  - Environment-specific ground colors and sky gradients
  - SkyGradient and GroundPlane components with preset colors
  
- **Material System Improvements**
  - Deep cloning of GLTF scenes with `.clone(true)` for independent materials
  - Material cloning wrapped in useMemo to prevent re-creation
  - Color changes via material.color.set() in useEffect
  - Emissive highlight for selected containers (emissiveIntensity 0.2)
  - Each container maintains its own material instance
  
- **3D Model Integration**
  - Copied Cargo Container.gltf from backend/static to frontend/public
  - URL-encoded space in filename: `/models/container/container1/Cargo%20Container.gltf`
  - useGLTF.preload for faster loading
  - Model served directly from Vite dev server (no CORS issues)
  - Includes textures: bcolor, metal-rough, norm maps

### Changed
- **Free 3D Positioning**
  - Removed ground snap constraint (previously forced y=1.3)
  - Containers can now be positioned anywhere in 3D space
  - updateContainerTransform passes full position [x, y, z]
  
- **Package Management**
  - Switched from pnpm to npm with `--legacy-peer-deps` flag
  - Updated Dockerfile to use npm install --legacy-peer-deps
  - Removed pnpm lockfile references
  
- **Version Pinning**
  - three@0.151.3 (downgraded from 0.172.0 for React 18 compatibility)
  - @react-three/fiber@8.15.19 (downgraded from 9.4.0 to avoid React 19 requirement)
  - @react-three/drei@9.88.17 (downgraded from 9.122.0 for compatibility)
  - Zustand@5.0 (upgraded from 4.x)
  
- **Docker Configuration**
  - Updated docker-compose.yml volumes: removed `/app/node_modules` bind mount
  - Only mount src/ and public/ directories to avoid node_modules conflicts
  
- **Scene Architecture**
  - Container3D component handles mesh rendering with independent materials
  - ContainerWithTransform handles transform gizmos and state updates
  - Scene component orchestrates containers, lighting, environment

### Fixed
- **React Reconciler Error**
  - Fixed "can't access property 'S', ReactSharedInternals is undefined"
  - Caused by R3F 9.4.0 requiring React 19
  - Solution: Downgrade to R3F 8.15.19 + Three.js 0.151.3
  
- **CORS Errors with HDRI**
  - Removed Environment component due to external CDN CORS restrictions
  - Replaced with custom directional lights and gradients
  
- **GLTF Loading CORS**
  - Fixed "Could not load model: NetworkError"
  - Moved models from Django static to frontend/public
  - Vite serves models directly without CORS issues
  
- **Material Cloning Bug**
  - Fixed all containers highlighting when one selected
  - Used deep clone .clone(true) instead of shallow clone
  - Fixed color reset on deselection by moving material creation to useMemo
  
- **Transform Controls Crashes**
  - Fixed "can't access property 'position', acc is undefined"
  - Properly attached TransformControls to group ref
  - ContainerWithTransform wrapper ensures ref is ready before rendering controls
  
- **Camera Movement During Drag**
  - Fixed OrbitControls interference with TransformControls
  - Disable OrbitControls on TransformControls mouseDown
  - Re-enable on mouseUp

### Technical Details
- **Component Structure:**
  - Scene.tsx: Main R3F Canvas with lighting, environment, containers
  - Container3D: GLTF model loading, material cloning, color management
  - ContainerWithTransform: Transform gizmos and position/rotation updates
  - GroundPlane: Grid + mesh with environment-specific color
  - SkyGradient: Background plane with gradient
  
- **State Management (Zustand):**
  - containers: Array with id, typeId, colorId, colorHex, position, rotation
  - selectedContainerId: Currently selected container
  - photoMode: Boolean for photo mode toggle
  - transformMode: 'translate' | 'rotate'
  - selectedEnvironment: Environment preset key
  
- **Lighting Configuration:**
  - Ambient light + directional sun + optional fill light
  - Shadow mapping 2048x2048
  - Tone mapping in photo mode (ACESFilmic)
  
- **Model Details:**
  - Cargo Container.gltf: 663KB bin file
  - Textures: bcolor (9.5MB), metal-rough (14MB), norm (327KB)
  - Scaled to 0.01 in scene (model is 100x actual size)

### Dependencies Added/Changed
```json
{
  "three": "0.151.3",
  "@react-three/fiber": "8.15.19",
  "@react-three/drei": "9.88.17",
  "zustand": "^5.0.0"
}
```

### Related Tasks
- TODO Phase 2: 3D Scene Foundation (✅ Completed)
- TODO Phase 3: Configurator Core Logic (✅ Transform controls, ⏳ Stacking pending)

---

## [1.0.0-alpha.2] - 2025-10-28

### Added
- **Django Template Pages with Dark Theme**
  - Landing page with full-screen hero section using shipping container background image
  - About page with company information and service details
  - Login page with modern dark card design
  - Signup/registration page with comprehensive form fields
  - Modern dark theme with gradient backgrounds
  - Custom fonts (Montserrat for headings, Inter for body text)
  - Scroll-triggered fade-in animations using Intersection Observer
  - Fixed translucent navbar with backdrop blur
  - Mobile-responsive layouts with Tailwind CSS
  - Premium visual design targeting business/events/sales audience

- **Authentication System**
  - Django views for login, signup, and logout
  - Custom signup form with validation (password match, unique username/email)
  - User creation with extended User model fields (phone, company)
  - Login redirect to configurator page
  - Session-based authentication
  - URL routing for all authentication flows

- **Static Files Configuration**
  - STATICFILES_DIRS configured to collect from backend/static/
  - Background image (shipping-container-festival-6-600.jpg) properly served
  - Static files collection working via collectstatic command

- **UI/UX Improvements**
  - Smooth scroll animations with CSS transitions
  - Hover effects with scale transforms and shadow glows
  - Modern button styling with gradient effects
  - Dark color palette (#0a0a0a, #1a1a1a, #2a2a2a)
  - Gradient cards and borders
  - Professional footer with improved typography

### Changed
- Updated base template to use dark background theme
- Migrated from Celery to Django-Q2 for background task processing
- Enhanced navbar with fixed positioning and glassmorphism effect
- Improved form styling with dark inputs and better focus states
- Updated authentication settings (LOGIN_URL, LOGIN_REDIRECT_URL, LOGOUT_REDIRECT_URL)

### Technical Details
- Google Fonts integration (Montserrat, Inter)
- Tailwind CSS custom configuration with animations
- Intersection Observer API for scroll animations
- Django template inheritance structure
- Custom color scheme matching business requirements

---

## [1.0.0-alpha] - 2025-10-28

### Added
- Initial project structure and documentation
- **spec.md** - Complete technical specification
  - Database schema with 9 models
  - API endpoint definitions
  - Frontend and backend architecture
  - Deployment strategy
  - Security considerations
  - Performance targets
- **TODO.md** - Comprehensive task breakdown
  - 98 tasks across 10 phases
  - Time estimates and dependencies
  - MVP vs full version breakdown
  - Success metrics
- **README.md** - Project overview and setup guide
  - Feature descriptions
  - Getting started instructions
  - Usage guide for end users and admins
  - Development documentation
  - Deployment checklist
- **.gitignore** - Comprehensive ignore patterns
  - Python/Django exclusions
  - Node.js/React exclusions
  - Docker, IDE, and OS files
  - 15 well-organized sections
- **.claudeignore** - Claude Code optimization
  - Excludes build artifacts and dependencies
  - Focuses on source code
  - Project-specific exclusions for 3D assets
- **CHANGELOG.md** - This file
- **Docker Configuration**
  - docker-compose.yml with 5 services (db, redis, backend, frontend, celery)
  - .env.example with all required environment variables
  - Makefile with helper commands
- **Backend Structure** (Django 5.1)
  - Django project with split settings (base, development, production)
  - 4 Django apps: accounts, containers, configurations, quotes
  - Core app for shared utilities
  - Dockerfile with multi-stage build
  - entrypoint.sh script for initialization
  - Requirements split (base, development, production)
  - PostgreSQL init scripts
- **Frontend Structure** (React 18 + TypeScript + Vite)
  - Vite project with TypeScript
  - package.json with core dependencies
  - Basic component structure (App, index, styles)
  - Dockerfile with pnpm
  - Vite and TypeScript configuration

### Project Structure
```
GHContainers/
├── backend/                 # Django backend
│   ├── config/             # Settings (base, dev, prod)
│   ├── apps/
│   │   ├── accounts/       # User management
│   │   ├── containers/     # Container models
│   │   ├── configurations/ # Saved configs
│   │   ├── quotes/         # Quote system
│   │   └── core/           # Shared utilities
│   ├── requirements/       # Split requirements
│   ├── Dockerfile
│   ├── entrypoint.sh
│   └── manage.py
├── frontend/               # React frontend
│   ├── src/               # Source files
│   ├── public/            # Static assets
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.ts
├── docker/
│   └── postgres/          # PostgreSQL init scripts
├── docker-compose.yml
├── Makefile
├── .env.example
├── spec.md
├── TODO.md
├── README.md
├── CHANGELOG.md
├── .gitignore
└── .claudeignore
```

### Technical Decisions
- **Frontend**: React 18 + TypeScript + Vite + React Three Fiber
- **Backend**: Django 5.1 + DRF + PostgreSQL 16
- **State Management**: Zustand (lightweight, 3KB)
- **3D Rendering**: React Three Fiber + Drei
- **Styling**: TailwindCSS
- **Deployment**: Vercel (frontend) + Railway (backend) + Cloudflare R2 (CDN)

### Documentation
- Complete database schema with all models and relationships
- API endpoint specifications with request/response examples
- Frontend component hierarchy
- Backend service layer architecture
- Mobile optimization strategy with LOD system
- Security considerations (JWT, CORS, rate limiting)
- Performance targets (60 FPS desktop, 30 FPS mobile)

---

## Project Milestones

### Phase 1: Project Setup & Foundation
**Status**: 🏗️ In Progress (Docker setup complete)  
**Timeline**: Week 1-2 (26 hours)  
**Tasks**: 13 tasks covering Django setup, React initialization, Docker configuration  
**Completed**: Docker configuration, directory structure, initial files

### Phase 2: 3D Scene Foundation
**Status**: ⏳ Not Started  
**Timeline**: Week 2-3 (39 hours)  
**Tasks**: 10 tasks covering Blender modeling and basic R3F scene

### Phase 3: Configurator Core Logic
**Status**: ⏳ Not Started  
**Timeline**: Week 3-4 (44 hours)  
**Tasks**: 13 tasks covering drag-drop, stacking, and UI controls

### Phase 4: Environments & Visual Polish
**Status**: ⏳ Not Started  
**Timeline**: Week 4-5 (17 hours)  
**Tasks**: 7 tasks covering environments and effects

### Phase 5: Mobile Optimization
**Status**: ⏳ Not Started  
**Timeline**: Week 5-6 (31 hours)  
**Tasks**: 10 tasks covering LOD, touch controls, responsive design

### Phase 6: Backend API Endpoints
**Status**: ⏳ Not Started  
**Timeline**: Week 6 (27 hours)  
**Tasks**: 11 tasks covering REST API implementation

### Phase 7: Frontend-Backend Integration
**Status**: ⏳ Not Started  
**Timeline**: Week 7 (19 hours)  
**Tasks**: 7 tasks covering API integration and auth

### Phase 8: Advanced Features
**Status**: ⏳ Not Started  
**Timeline**: Week 8 (32 hours)  
**Tasks**: 7 tasks covering screenshots, undo/redo, AR preview

### Phase 9: Testing & QA
**Status**: ⏳ Not Started  
**Timeline**: Week 8-9 (34 hours)  
**Tasks**: 7 tasks covering unit, E2E, and performance testing

### Phase 10: Deployment & Launch
**Status**: ⏳ Not Started  
**Timeline**: Week 9-10 (29 hours + beta)  
**Tasks**: 13 tasks covering production deployment

---

## Version History Legend

### Types of Changes
- **Added** - New features
- **Changed** - Changes to existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security improvements

### Status Icons
- 📝 Planning
- 🏗️ In Progress
- ✅ Completed
- ⏳ Not Started
- 🚀 Released
- 🔒 Security Update
- 🐛 Bug Fix
- ⚡ Performance Improvement

---

## Notes for Maintainers

### When to Update This File
- After completing major features or tasks
- When fixing significant bugs
- Before and after releases
- When making breaking changes
- When adding/removing dependencies

### Commit Message Format
Follow conventional commits for automatic changelog generation:
```
feat: add drag-and-drop container positioning
fix: resolve collision detection edge case
docs: update API documentation
perf: optimize 3D model loading
refactor: restructure state management
test: add E2E tests for quote flow
```

### Version Numbering
- **Major (X.0.0)**: Breaking changes, major features
- **Minor (0.X.0)**: New features, backwards compatible
- **Patch (0.0.X)**: Bug fixes, minor improvements

Example progression:
- 1.0.0-alpha → 1.0.0-beta → 1.0.0-rc1 → 1.0.0 → 1.1.0 → 2.0.0

---

## Links

- [GitHub Repository](https://github.com/yourusername/ghcontainers)
- [Technical Specification](./spec.md)
- [Implementation Roadmap](./TODO.md)
- [Issue Tracker](https://github.com/yourusername/ghcontainers/issues)

---

**Last Updated**: 2025-10-28  
**Maintained By**: Claude Code & Development Team
