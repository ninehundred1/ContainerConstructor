# GH Containers - Implementation TODO List

**Project:** 3D Container Configurator  
**Version:** 1.0  
**Last Updated:** 2025-10-28  
**Estimated Timeline:** 10 weeks (MVP: 6 weeks)

---

## Quick Navigation

- [Phase 1: Project Setup & Foundation](#phase-1-project-setup--foundation) (Week 1-2)
- [Phase 2: 3D Scene Foundation](#phase-2-3d-scene-foundation) (Week 2-3)
- [Phase 3: Configurator Core Logic](#phase-3-configurator-core-logic) (Week 3-4)
- [Phase 4: Environments & Visual Polish](#phase-4-environments--visual-polish) (Week 4-5)
- [Phase 5: Mobile Optimization](#phase-5-mobile-optimization) (Week 5-6)
- [Phase 6: Backend API Endpoints](#phase-6-backend-api-endpoints) (Week 6)
- [Phase 7: Frontend-Backend Integration](#phase-7-frontend-backend-integration) (Week 7)
- [Phase 8: Advanced Features](#phase-8-advanced-features) (Week 8)
- [Phase 9: Testing & QA](#phase-9-testing--qa) (Week 8-9)
- [Phase 10: Deployment & Launch](#phase-10-deployment--launch) (Week 9-10)

**Legend:**
- � Time estimate
- = Dependencies
- <� Priority: =4 Critical | =� Important | =� Nice to have
-  Status markers for tracking

---

## PHASE 1: Project Setup & Foundation
**Timeline:** Week 1-2 (26 hours)  
**Goal:** Complete development environment setup for both frontend and backend

### Backend Setup

####  Task 1.1: Initialize Django Project [COMPLETED]
- **Description:** Create Django 5 project with proper structure, configure settings for dev/prod
- **Details:**
  - Create `backend/` directory
  - Initialize Django project: `django-admin startproject config .`
  - Split settings into base.py, development.py, production.py
  - Setup initial apps structure
- **Dependencies:** None
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 1.2: Setup PostgreSQL Database [COMPLETED]
- **Description:** Install PostgreSQL, create database, configure Django to use it
- **Details:**
  - Install PostgreSQL 16
  - Create database: `ghcontainers_dev`
  - Update Django DATABASES setting
  - Install psycopg2-binary
- **Dependencies:** = Task 1.1
- **Priority:** =4 Critical
- **Time:** � 1 hour

####  Task 1.3: Install [COMPLETED] & Configure Django REST Framework
- **Description:** Add DRF, configure CORS, setup JWT authentication, create base API structure
- **Details:**
  - Install: `djangorestframework`, `django-cors-headers`, `djangorestframework-simplejwt`
  - Configure CORS allowed origins
  - Setup JWT settings (15min access, 7day refresh)
  - Create `/api/` URL structure
- **Dependencies:** = Task 1.1
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 1.4: Create Database Models [COMPLETED]
- **Description:** Models for ContainerType, ColorOption, Configuration, Quote, User
- **Details:**
  - Create `containers` app: ContainerType, ColorOption, InteriorStyle, Environment
  - Create `configurations` app: Configuration model
  - Create `quotes` app: Quote, QuoteStatusHistory models
  - Create `accounts` app: Extend User model
  - Add all fields per spec.md schema
  - Create relationships (ForeignKeys, M2M)
  - Add indexes and constraints
- **Dependencies:** = Task 1.2
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 1.5: Create API Serializers [COMPLETED]
- **Description:** DRF serializers for all models with validation
- **Details:**
  - ContainerTypeSerializer (include available colors/interiors)
  - ColorOptionSerializer
  - InteriorStyleSerializer
  - EnvironmentSerializer
  - ConfigurationSerializer (with nested container data)
  - QuoteSerializer
  - UserSerializer
  - Add custom validation methods
- **Dependencies:** = Task 1.4
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 1.6: Setup Django Admin [COMPLETED] Interface
- **Description:** Customize admin for managing containers, colors, quotes
- **Details:**
  - Register all models
  - Customize list_display, list_filter, search_fields
  - Add inline editing for related objects
  - Create custom admin actions (bulk approve quotes)
  - Add thumbnails in admin list view
- **Dependencies:** = Task 1.4
- **Priority:** =� Important
- **Time:** � 2 hours

### Frontend Setup

####  Task 1.7: Initialize React [COMPLETED] + Vite Project
- **Description:** Create Vite project with React + TypeScript template
- **Details:**
  - Create `frontend/` directory
  - Run: `pnpm create vite@latest . --template react-ts`
  - Configure tsconfig.json for path aliases
  - Setup project folder structure (components, hooks, store, etc.)
- **Dependencies:** None
- **Priority:** =4 Critical
- **Time:** � 1 hour

####  Task 1.8: Install [COMPLETED] & Configure Core Dependencies
- **Description:** Install R3F, Drei, Zustand, TailwindCSS, configure tsconfig
- **Details:**
  - Install: `three @react-three/fiber @react-three/drei @react-three/postprocessing`
  - Install: `zustand @tanstack/react-query axios`
  - Install: `tailwindcss postcss autoprefixer`
  - Install: `react-router-dom react-hook-form zod`
  - Configure Tailwind config
  - Setup path aliases in vite.config.ts
- **Dependencies:** = Task 1.7
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 1.9: Setup Project Structure [COMPLETED]
- **Description:** Create folder structure (components, store, hooks, types, utils)
- **Details:**
  - Create directories:
    - `src/components/3d/`
    - `src/components/ui/`
    - `src/components/layout/`
    - `src/components/common/`
    - `src/hooks/`
    - `src/store/`
    - `src/services/`
    - `src/utils/`
    - `src/types/`
    - `src/pages/`
  - Create index.ts barrel exports
- **Dependencies:** = Task 1.8
- **Priority:** =4 Critical
- **Time:** � 1 hour

####  Task 1.10: Configure TailwindCSS [COMPLETED]
- **Description:** Setup Tailwind with custom theme colors, shadows
- **Details:**
  - Run: `npx tailwindcss init -p`
  - Add content paths to config
  - Extend theme with brand colors
  - Add custom shadows, spacing
  - Create base styles in index.css
- **Dependencies:** = Task 1.8
- **Priority:** =4 Critical
- **Time:** � 1 hour

####  Task 1.11: Setup API Client [COMPLETED]
- **Description:** Create Axios instance with base URL, interceptors, types
- **Details:**
  - Create `src/services/api.ts`
  - Configure axios instance with baseURL
  - Add request interceptor (add JWT token)
  - Add response interceptor (handle 401, refresh token)
  - Create TypeScript interfaces for API responses
  - Setup React Query client with defaults
- **Dependencies:** = Task 1.8
- **Priority:** =4 Critical
- **Time:** � 2 hours

### DevOps Setup

####  Task 1.12: Setup Docker Compose [COMPLETED]
- **Description:** Dockerfiles for Django, React, PostgreSQL, Redis local dev
- **Details:**
  - Create `docker-compose.yml`
  - Service: PostgreSQL (port 5432)
  - Service: Redis (port 6379)
  - Service: Django (port 8000, volume mount)
  - Service: React (port 5173, volume mount)
  - Create `backend/Dockerfile`
  - Create `.dockerignore`
- **Dependencies:** = Task 1.1, Task 1.7
- **Priority:** =� Important
- **Time:** � 3 hours

####  Task 1.13: Configure Environment Variables [COMPLETED]
- **Description:** Create .env templates, setup python-decouple, vite env vars
- **Details:**
  - Create `backend/.env.example`
  - Create `frontend/.env.example`
  - Install `python-decouple`
  - Document all required env vars
  - Add `.env` to `.gitignore`
  - Setup Vite env variable access (VITE_ prefix)
- **Dependencies:** = Task 1.1, Task 1.7
- **Priority:** =4 Critical
- **Time:** � 1 hour

---

## PHASE 2: 3D Scene Foundation [COMPLETED - 2025-10-28]
**Timeline:** Week 2-3 (39 hours)  
**Goal:** Create 3D models and basic scene with container rendering  
**Status:** ✅ COMPLETED - All core 3D scene features implemented

### 3D Models Creation

####  Task 2.1: Model Base Container in Blender
- **Description:** Create low-poly container shell (exterior only), proper UVs
- **Details:**
  - Dimensions: 6m (L) � 2.4m (W) � 2.6m (H)
  - Target: 2000-4000 triangles
  - Add corrugated texture details
  - Model doors, hinges, vents
  - Smart UV unwrap
  - Set origin to bottom-center
- **Dependencies:** None
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 2.2: Create Interior Variations
- **Description:** Model bar interior, lounge interior, food stand interior, info booth
- **Details:**
  - **Bar Interior:** Counter, shelves, refrigeration units, sink (1500 tris)
  - **Lounge Interior:** Seating, tables, lighting fixtures (1200 tris)
  - **Food Stand Interior:** Prep counter, storage, serving window (1400 tris)
  - **Info Booth Interior:** Desk, display screens, storage (1000 tris)
  - Optimize for performance (low-poly)
  - Each interior as separate object for swapping
- **Dependencies:** = Task 2.1
- **Priority:** =4 Critical
- **Time:** � 8 hours (2hrs each)

####  Task 2.3: Create Modular Elements
- **Description:** Doors, windows, stairs, awnings as separate objects
- **Details:**
  - Sliding door (open/closed states)
  - Roll-up door (open/closed)
  - Windows (various sizes)
  - External stairs (2 variations)
  - Awning/canopy (retractable)
  - All < 500 triangles each
- **Dependencies:** = Task 2.1
- **Priority:** =� Important
- **Time:** � 6 hours

####  Task 2.4: UV Unwrap & Texture All Models
- **Description:** Smart UV unwrap, create PBR materials (base, metallic, roughness, normal)
- **Details:**
  - Create material setup for metal exterior
  - Base color texture (2048px)
  - Metallic map
  - Roughness map
  - Normal map for corrugation
  - Create vertex color layer for color variations
  - Bake ambient occlusion
- **Dependencies:** = Task 2.2, Task 2.3
- **Priority:** =4 Critical
- **Time:** � 6 hours

####  Task 2.5: Optimize & Export to GLTF
- **Description:** Reduce polys, apply modifiers, export GLB with Draco compression
- **Details:**
  - Apply all modifiers
  - Merge by distance (remove doubles)
  - Export as GLB (binary)
  - Enable Draco compression
  - Export with +Y up, scale applied
  - Test file size (target < 500KB per variant)
  - Create low-poly LOD versions (50% poly reduction)
- **Dependencies:** = Task 2.4
- **Priority:** =4 Critical
- **Time:** � 3 hours

### Basic 3D Scene

####  Task 2.6: Create Main Scene Component
- **Description:** Setup R3F Canvas with proper settings, lights, camera
- **Details:**
  - Create `Scene.tsx` component
  - Configure Canvas: `shadows`, `gl` settings, `dpr`
  - Setup default camera position (10, 8, 10)
  - Add ambient light (intensity 0.5)
  - Add directional light (sun, intensity 1.2)
  - Configure tone mapping
- **Dependencies:** = Task 1.8
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 2.7: Implement Container3D Component
- **Description:** Load GLB model, handle material switching, position props
- **Details:**
  - Create `Container3D.tsx`
  - Use `useGLTF` hook for loading
  - Props: `type`, `color`, `interior`, `position`, `rotation`, `selected`
  - Implement material color override
  - Add selection highlight (outline or glow)
  - Handle click events
  - Cleanup on unmount
- **Dependencies:** = Task 2.6, Task 2.5
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 2.8: Setup OrbitControls
- **Description:** Camera controls with limits, touch support, smooth damping
- **Details:**
  - Use `<OrbitControls>` from Drei
  - Set min/max distance (5m to 50m)
  - Set max polar angle (prevent going underground)
  - Enable damping for smooth movement
  - Configure touch support (1 finger rotate, 2 finger pan/zoom)
  - Set target to ground level (0, 0, 0)
- **Dependencies:** = Task 2.6
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 2.9: Add Ground Plane & Grid
- **Description:** Visual reference grid, ground with shadows
- **Details:**
  - Create `StackingGrid.tsx`
  - Render ground plane (50m � 50m)
  - Add grid helper (0.5m spacing)
  - Enable shadow receiving on ground
  - Add subtle texture or gradient
  - Grid lines fade with distance
- **Dependencies:** = Task 2.6
- **Priority:** =4 Critical
- **Time:** � 1 hour

####  Task 2.10: Implement Lighting System
- **Description:** Directional light, ambient, HDRI environment map
- **Details:**
  - Create `Environment.tsx` component
  - Use `<Environment>` from Drei for HDRI
  - Directional light with shadow mapping
  - Configure shadow camera frustum
  - Add fill light (subtle)
  - Create preset lighting configs
- **Dependencies:** = Task 2.6
- **Priority:** =4 Critical
- **Time:** � 3 hours

---

## PHASE 3: Configurator Core Logic [IN PROGRESS]
**Timeline:** Week 3-4 (44 hours)  
**Goal:** Implement drag-and-drop, stacking, color selection, and UI controls  
**Status:** 🏗️ IN PROGRESS - Transform controls done, stacking pending

### State Management

####  Task 3.1: Create Zustand Configuration Store
- **Description:** Store for containers array, colors, positions, camera state
- **Details:**
  - Create `src/store/configStore.ts`
  - State: `containers[]`, `selectedContainerId`, `environmentId`, `cameraPosition`
  - State: `isPanelOpen`, `activeTab`, `isLoading`, `hasUnsavedChanges`
  - Actions: `addContainer`, `removeContainer`, `updateContainer`, `selectContainer`
  - Actions: `setEnvironment`, `reset`, `loadConfiguration`
  - Add TypeScript interfaces for state shape
  - Implement localStorage persistence
- **Dependencies:** = Task 1.8
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 3.2: Implement Add/Remove Container Logic
- **Description:** Functions to add new containers, remove selected, validate max count
- **Details:**
  - `addContainer(type)`: Generate UUID, position at origin, add to array
  - `removeContainer(id)`: Remove from array, clear selection if deleted
  - Validate max 10 containers
  - Auto-position new containers (find empty spot)
  - Update metadata (count, footprint)
- **Dependencies:** = Task 3.1
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 3.3: Create Material/Color Switching System
- **Description:** Hot-swap materials without re-loading models, color palette
- **Details:**
  - Update container material.color on change
  - Apply metalness/roughness from ColorOption
  - Smooth transition animation
  - Preload textures for instant switching
  - Handle interior material changes separately
- **Dependencies:** = Task 2.7, Task 3.1
- **Priority:** =4 Critical
- **Time:** � 3 hours

### Positioning & Stacking

####  Task 3.4: Implement Drag-and-Drop for Containers
- **Description:** Use @use-gesture for dragging containers in 3D space
- **Details:**
  - Install `@use-gesture/react`
  - Create `useContainerDrag` hook
  - Convert screen drag to world coordinates
  - Raycast to ground plane
  - Update container position in real-time
  - Visual feedback during drag (ghost/preview)
  - Support touch and mouse
- **Dependencies:** = Task 2.7, Task 3.1
- **Priority:** =4 Critical
- **Time:** � 6 hours

####  Task 3.5: Create Snap-to-Grid System
- **Description:** Round positions to grid (0.5m increments), visual grid feedback
- **Details:**
  - Create `snapToGrid(position, gridSize)` utility
  - Grid size: 0.5m
  - Highlight target grid cell during drag
  - Animate smooth snap on drop
  - Visual indicator of snap points
- **Dependencies:** = Task 3.4
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 3.6: Implement Vertical Stacking Logic
- **Description:** Detect when container is above another, snap to top, stack validation
- **Details:**
  - Create `useStackingLogic` hook
  - Detect container below (raycast downward)
  - Calculate stack height (Y position)
  - Snap to top surface (Y = container_below.height)
  - Validate max 3 levels high
  - Check container below can support weight
- **Dependencies:** = Task 3.5
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 3.7: Add Collision Detection
- **Description:** Prevent overlapping containers, highlight invalid positions in red
- **Details:**
  - Create `useCollisionDetection` hook
  - Check AABB (Axis-Aligned Bounding Box) intersection
  - Mark position invalid if collision detected
  - Visual feedback (red tint, reject icon)
  - Prevent drop on invalid position
  - Account for rotation
- **Dependencies:** = Task 3.6
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 3.8: Create Stacking Presets
- **Description:** Preset buttons for common configs (L-shape, T-shape, 2x2 grid, staircase)
- **Details:**
  - Define preset configurations:
    - L-Shape (3 containers)
    - T-Shape (4 containers)
    - 2x2 Grid (4 containers)
    - Staircase (3 containers, stacked)
    - Linear (2-5 containers in a row)
  - "Apply Preset" button in UI
  - Clear existing + place preset
  - Animate containers into position
- **Dependencies:** = Task 3.6
- **Priority:** =� Important
- **Time:** � 3 hours

### UI Controls

####  Task 3.9: Build Configuration Side Panel
- **Description:** Panel with tabs for Add, Edit, Colors, Environment
- **Details:**
  - Create `ConfigPanel.tsx`
  - Tabs: "Add Container", "Edit", "Colors", "Environment", "Summary"
  - Responsive width (collapsible on mobile)
  - Smooth animations (Framer Motion)
  - Keyboard shortcut to toggle (Tab key)
- **Dependencies:** = Task 1.8
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 3.10: Create Container Type Selector
- **Description:** Grid of container types (bar, lounge, food, info) with icons
- **Details:**
  - Create `ContainerSelector.tsx`
  - Fetch container types from API (mocked for now)
  - Display as grid of cards
  - Show thumbnail, name, description
  - Click to add to scene
  - Show base price
- **Dependencies:** = Task 3.9, Task 3.2
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 3.11: Build Color Picker Component
- **Description:** Swatch grid, real-time preview, HSL sliders
- **Details:**
  - Create `ColorPicker.tsx`
  - Display color swatches (from API)
  - Click swatch to apply color
  - Show selected container preview
  - Optional: Custom color picker (HSL sliders)
  - Show price modifier for premium colors
- **Dependencies:** = Task 3.9, Task 3.3
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 3.12: Create Interior Style Selector
- **Description:** Dropdown or cards showing interior options
- **Details:**
  - Create `InteriorSelector.tsx`
  - Display applicable interiors for selected container type
  - Show thumbnail and description
  - Preview interior in scene (if possible)
  - Show price modifier
- **Dependencies:** = Task 3.9
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 3.13: Build Container List/Inspector
- **Description:** List of all containers in scene, select/delete/edit
- **Details:**
  - Create `ContainerList.tsx`
  - Show each container as list item
  - Display: type, color, position
  - Click to select (focus camera)
  - Delete button per item
  - Drag to reorder (priority/layer)
  - Show validation warnings
- **Dependencies:** = Task 3.9, Task 3.1
- **Priority:** =4 Critical
- **Time:** � 3 hours

---

## PHASE 4: Environments & Visual Polish
**Timeline:** Week 4-5 (17 hours)  
**Goal:** Add environments, visual effects, and polish the user experience

### Environments

####  Task 4.1: Create Environment Presets
- **Description:** 6 HDRI backgrounds (urban, park, beach, warehouse, night, studio)
- **Details:**
  - Download/create HDRIs:
    - Urban Rooftop (daytime)
    - Park/Garden (sunny)
    - Beachside (golden hour)
    - Warehouse (industrial)
    - Night City (lights)
    - Studio (neutral white)
  - Optimize file sizes (< 2MB each)
  - Convert to .exr or .hdr format
  - Upload to CDN
- **Dependencies:** = Task 2.10
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 4.2: Implement Environment Switcher
- **Description:** UI to change background, lighting adapts to environment
- **Details:**
  - Create `EnvironmentSelector.tsx`
  - Grid of environment thumbnails
  - Click to switch HDRI
  - Adjust sun position/intensity per environment
  - Smooth transition (fade)
  - Update ground texture to match
- **Dependencies:** = Task 4.1, Task 3.9
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 4.3: Add Ground Texture Variations
- **Description:** Concrete, grass, wood deck, sand textures for ground
- **Details:**
  - Create/source 4 ground textures
  - Concrete (urban)
  - Grass (park)
  - Wood decking (beach/event)
  - Sand (beach)
  - Seamless tiling textures
  - Apply based on selected environment
- **Dependencies:** = Task 2.9, Task 4.2
- **Priority:** =� Important
- **Time:** � 2 hours

### Visual Effects

####  Task 4.4: Implement Shadows
- **Description:** ContactShadows or real-time shadows, optimize for mobile
- **Details:**
  - Use `<ContactShadows>` from Drei (desktop)
  - Configure shadow resolution (1024px)
  - Set shadow opacity and blur
  - Mobile: Simpler baked shadows
  - Shadows under each container
  - Adapt shadow intensity to environment
- **Dependencies:** = Task 2.10
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 4.5: Add Post-Processing Effects
- **Description:** Subtle bloom, SSAO, tone mapping for realism
- **Details:**
  - Install `@react-three/postprocessing`
  - Add `<EffectComposer>`
  - Add Bloom effect (subtle, threshold 1.0)
  - Add SSAO (Screen Space Ambient Occlusion)
  - Add ToneMapping (ACESFilmic)
  - Desktop only (disable on mobile)
  - Toggle in debug UI
- **Dependencies:** = Task 2.6
- **Priority:** =� Important
- **Time:** � 3 hours

####  Task 4.6: Create Selection Highlight
- **Description:** Outline or glow effect on selected container
- **Details:**
  - Use `<Select>` from Drei
  - Outline effect (white or accent color)
  - Animate pulse effect
  - Clear on deselect
  - Also highlight in ContainerList
- **Dependencies:** = Task 3.1, Task 2.7
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 4.7: Add Loading Animations
- **Description:** Spinner, progress bar, skeleton screens for 3D loading
- **Details:**
  - Create `Loading.tsx` component
  - Show during model load
  - Progress bar for multiple models
  - Skeleton UI for panel while loading data
  - Smooth fade-in when loaded
  - Handle load errors gracefully
- **Dependencies:** = Task 2.7
- **Priority:** =4 Critical
- **Time:** � 2 hours

---

## PHASE 5: Mobile Optimization
**Timeline:** Week 5-6 (31 hours)  
**Goal:** Optimize performance and UX for mobile devices

### Performance

####  Task 5.1: Implement Level of Detail (LOD)
- **Description:** Use drei's `<Detailed>` to show low-poly on mobile
- **Details:**
  - Create 3 LOD levels (high, med, low)
  - Use `<Detailed>` component
  - Desktop: High poly (4000 tris)
  - Tablet: Medium poly (2000 tris)
  - Mobile: Low poly (1000 tris)
  - Base distance thresholds on viewport
  - Test performance on real devices
- **Dependencies:** = Task 2.7, Task 2.5
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 5.2: Optimize Textures for Mobile
- **Description:** Detect device, load 512px textures instead of 2K
- **Details:**
  - Create `useMobileDetection` hook
  - Detect GPU capabilities
  - Load appropriate texture resolution:
    - Desktop: 2048px
    - Tablet: 1024px
    - Mobile: 512px
  - Use KTX2/Basis compression
  - Lazy load textures
- **Dependencies:** = Task 2.4
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 5.3: Implement Lazy Loading
- **Description:** Only load visible containers, unload off-screen
- **Details:**
  - Create `useModelLoader` hook
  - Load models on-demand when added
  - Suspend/fallback during load
  - Consider viewport frustum culling
  - Preload next likely container
  - Cleanup unused models
- **Dependencies:** = Task 2.7
- **Priority:** =� Important
- **Time:** � 3 hours

####  Task 5.4: Reduce Shadows on Mobile
- **Description:** Switch to baked shadows or ContactShadows on mobile
- **Details:**
  - Detect mobile device
  - Disable real-time shadows
  - Use simpler ContactShadows
  - Lower shadow resolution (512px)
  - Reduce shadow distance
  - Consider fake blob shadows
- **Dependencies:** = Task 4.4
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 5.5: Optimize Post-Processing
- **Description:** Disable expensive effects on mobile, simpler SSAO
- **Details:**
  - Detect mobile
  - Disable Bloom on mobile
  - Disable or simplify SSAO
  - Keep tone mapping only
  - Reduce effect samples
  - Monitor FPS, adjust dynamically
- **Dependencies:** = Task 4.5
- **Priority:** =� Important
- **Time:** � 2 hours

### Touch Controls

####  Task 5.6: Improve Touch Gesture Handling
- **Description:** Pinch-to-zoom, two-finger rotate, single-finger pan
- **Details:**
  - Configure OrbitControls for touch
  - 1 finger: Rotate camera
  - 2 fingers: Pan camera
  - Pinch: Zoom in/out
  - Test gesture conflicts
  - Add momentum/inertia
  - Prevent page scroll during interaction
- **Dependencies:** = Task 2.8, Task 3.4
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 5.7: Create Mobile-Optimized UI
- **Description:** Bottom sheet instead of side panel, larger touch targets
- **Details:**
  - Create `MobileControls.tsx`
  - Bottom sheet UI (slide up)
  - Larger buttons (min 44px)
  - Simplified tabs
  - Floating action buttons
  - Hide unnecessary info
  - Portrait/landscape handling
- **Dependencies:** = Task 3.9
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 5.8: Add Touch Feedback
- **Description:** Haptic feedback, visual ripples on tap
- **Details:**
  - Implement haptic feedback API
  - Vibrate on: select, add, delete, snap
  - Visual ripple effect on buttons
  - Toast notifications for actions
  - Sound effects (optional, with mute)
- **Dependencies:** = Task 5.7
- **Priority:** =� Nice to have
- **Time:** � 2 hours

### Responsive Design

####  Task 5.9: Implement Breakpoint System
- **Description:** Mobile/tablet/desktop layouts with TailwindCSS
- **Details:**
  - Define breakpoints:
    - Mobile: < 768px
    - Tablet: 768px - 1024px
    - Desktop: > 1024px
  - Responsive panel width
  - Hide/show elements per breakpoint
  - Adjust camera FOV for mobile
  - Test all components at each breakpoint
- **Dependencies:** = Task 1.10
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 5.10: Test on Real Devices
- **Description:** Test iOS Safari, Chrome Android, various screen sizes
- **Details:**
  - Test devices:
    - iPhone 12+ (iOS Safari)
    - Samsung Galaxy S21+ (Chrome)
    - iPad (Safari)
    - Android tablet
  - Test scenarios:
    - Add/remove containers
    - Drag and stack
    - Color changes
    - Environment switching
  - Document performance (FPS)
  - Fix device-specific issues
- **Dependencies:** = All previous 5.x tasks
- **Priority:** =4 Critical
- **Time:** � 4 hours

---

## PHASE 6: Backend API Endpoints
**Timeline:** Week 6 (27 hours)  
**Goal:** Build all REST API endpoints for frontend consumption

### Configuration Management

####  Task 6.1: Create Configuration List/Create API
- **Description:** `GET /api/configurations/`, `POST /api/configurations/`
- **Details:**
  - ViewSet: ConfigurationViewSet
  - List: User's configurations (filtered by user)
  - Create: Validate config_data, save with user FK
  - Permissions: IsAuthenticatedOrReadOnly
  - Pagination: 20 per page
  - Filters: is_public, created_at
- **Dependencies:** = Task 1.5
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 6.2: Create Configuration Detail/Update API
- **Description:** `GET/PUT/DELETE /api/configurations/:id/`
- **Details:**
  - Retrieve: Get single configuration
  - Update: Only owner can edit
  - Delete: Soft delete (mark inactive)
  - Update last_viewed_at on GET
  - Increment view_count
- **Dependencies:** = Task 6.1
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 6.3: Implement Configuration Validation
- **Description:** Validate physics (no floating containers, max stack height)
- **Details:**
  - Create `validators.py` in configurations app
  - Validate max 10 containers
  - Validate max 3 stack height
  - Check no floating containers (each must be on ground or another)
  - Check no overlapping (AABB collision)
  - Return detailed error messages
- **Dependencies:** = Task 6.1
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 6.4: Add Configuration Thumbnail Generation
- **Description:** Celery task to capture 3D scene screenshot (headless browser)
- **Details:**
  - Install Playwright for Python
  - Celery task: `generate_thumbnail(config_id)`
  - Launch headless browser
  - Navigate to frontend with config loaded
  - Wait for 3D scene to render
  - Capture screenshot
  - Upload to CDN (S3/R2)
  - Save thumbnail_url to model
  - Handle errors gracefully
- **Dependencies:** = Task 6.1, Task 1.12
- **Priority:** =� Important
- **Time:** � 4 hours

### Quote System

####  Task 6.5: Create Quote Request API
- **Description:** `POST /api/quotes/` with customer info, configuration FK
- **Details:**
  - Create QuoteViewSet
  - POST: Validate all required fields
  - Link to configuration (FK)
  - Set status = 'pending'
  - Set expires_at = now + 30 days
  - Trigger Celery tasks (emails)
  - Return quote with estimated_price
- **Dependencies:** = Task 1.5
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 6.6: Implement Quote Pricing Calculator
- **Description:** Calculate price based on container count, types, customizations
- **Details:**
  - Create `PricingService` in quotes/services.py
  - Calculate:
    - Base: sum(container.type.base_price � duration)
    - Colors: sum(container.color.price_modifier)
    - Interiors: sum(container.interior.price_modifier)
  - Apply discounts for multi-container
  - Return itemized breakdown
  - Round to 2 decimals
- **Dependencies:** = Task 6.5
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 6.7: Add Email Notification System
- **Description:** Send quote confirmation email to customer, alert to admin
- **Details:**
  - Configure Django email backend (SendGrid/Mailgun)
  - Create Celery task: `send_quote_confirmation_email(quote_id)`
  - Create Celery task: `send_admin_quote_alert(quote_id)`
  - Design HTML email templates
  - Include quote details, configuration thumbnail
  - Add unsubscribe link
- **Dependencies:** = Task 6.5, Task 1.12 (Celery)
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 6.8: Create Admin Quote Management
- **Description:** Admin can view, approve, reject quotes, change status
- **Details:**
  - Custom admin actions:
    - Bulk approve
    - Bulk reject
  - Custom admin views:
    - Pending quotes dashboard
  - Add `approve_quote(quote_id, final_price)` method
  - Add `reject_quote(quote_id, reason)` method
  - Create QuoteStatusHistory on status change
  - Send email on status change
- **Dependencies:** = Task 6.5, Task 1.6
- **Priority:** =4 Critical
- **Time:** � 2 hours

### Asset Management

####  Task 6.9: Create Container Types API
- **Description:** `GET /api/container-types/` with metadata, 3D model URLs
- **Details:**
  - ListAPIView: List all active container types
  - Include: available_colors, available_interiors
  - Return model_url (CDN link to GLB)
  - Return thumbnail_url
  - Cache response (1 hour)
  - No authentication required
- **Dependencies:** = Task 1.5
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 6.10: Create Color Options API
- **Description:** `GET /api/colors/` with hex codes, material properties
- **Details:**
  - ListAPIView: List all active colors
  - Return hex_code, material_properties
  - Return price_modifier
  - Filter by container type (optional param)
  - Cache response (1 hour)
- **Dependencies:** = Task 1.5
- **Priority:** =4 Critical
- **Time:** � 1 hour

####  Task 6.11: Setup Static File Storage
- **Description:** Configure S3/R2 for GLB files, configure CDN URLs
- **Details:**
  - Install `boto3`, `django-storages`
  - Configure AWS_S3_* settings
  - Setup Cloudflare R2 credentials
  - Create bucket: `gh-containers`
  - Configure CORS for bucket
  - Upload sample GLB files
  - Test public CDN URLs
  - Configure CloudFront/R2 custom domain
- **Dependencies:** None
- **Priority:** =4 Critical
- **Time:** � 3 hours

---

## PHASE 7: Frontend-Backend Integration
**Timeline:** Week 7 (19 hours)  
**Goal:** Connect frontend to backend APIs, implement auth flow

####  Task 7.1: Connect Frontend to Container Types API
- **Description:** Fetch container types on load, populate selector
- **Details:**
  - Create `containerService.ts`
  - React Query hook: `useContainerTypes()`
  - Fetch on app load
  - Cache results
  - Update ContainerSelector to use real data
  - Handle loading and error states
- **Dependencies:** = Task 6.9, Task 3.10
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 7.2: Connect Frontend to Colors API
- **Description:** Fetch colors dynamically, update color picker
- **Details:**
  - Create `useColorOptions()` hook
  - Fetch colors (optionally filtered by container type)
  - Update ColorPicker to use real data
  - Display price modifiers
  - Handle loading states
- **Dependencies:** = Task 6.10, Task 3.11
- **Priority:** =4 Critical
- **Time:** � 1 hour

####  Task 7.3: Implement Save Configuration
- **Description:** "Save" button serializes Zustand state, POST to API
- **Details:**
  - Create `useConfigurationMutation()` hook
  - Serialize Zustand state to API format
  - POST to `/api/configurations/`
  - Handle success: Show toast, update configId
  - Handle error: Show error message
  - Mark hasUnsavedChanges = false
  - Require authentication
- **Dependencies:** = Task 6.1, Task 3.1
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 7.4: Implement Load Configuration
- **Description:** Load saved config from API, populate scene
- **Details:**
  - Create `useConfiguration(id)` hook
  - Fetch configuration by ID
  - Parse config_data JSON
  - Populate Zustand store
  - Render all containers in scene
  - Set environment, camera position
  - Handle not found
- **Dependencies:** = Task 6.2, Task 3.1
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 7.5: Create Authentication Flow
- **Description:** Login/signup forms, JWT token storage, protected routes
- **Details:**
  - Create `Login.tsx`, `Signup.tsx` pages
  - Create `authService.ts`
  - Implement login (POST /api/auth/login/)
  - Store JWT in httpOnly cookie or localStorage
  - Create `useAuth()` hook (current user)
  - Implement ProtectedRoute wrapper
  - Auto-refresh token
  - Logout functionality
- **Dependencies:** = Task 1.3, Task 1.11
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 7.6: Implement Quote Request Form
- **Description:** Form with customer details, submit to API, success message
- **Details:**
  - Create `QuoteForm.tsx`
  - Use React Hook Form + Zod validation
  - Fields: name, email, phone, company, event_date, location, duration, requirements
  - Show estimated price
  - POST to `/api/quotes/`
  - Success: Show confirmation, email sent message
  - Error: Show validation errors
- **Dependencies:** = Task 6.5, Task 3.1
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 7.7: Add Configuration Sharing
- **Description:** Generate shareable URL, view-only mode for sharing
- **Details:**
  - Create "Share" button
  - Generate share link: `/shared/:token`
  - Copy to clipboard
  - View shared config (public, no auth)
  - Read-only mode (disable editing)
  - Show "Create Your Own" CTA
- **Dependencies:** = Task 6.2
- **Priority:** =� Important
- **Time:** � 3 hours

---

## PHASE 8: Advanced Features
**Timeline:** Week 8 (32 hours)  
**Goal:** Add polish features and enhanced functionality

####  Task 8.1: Add Screenshot/Export Feature
- **Description:** Capture canvas as PNG, download or save to account
- **Details:**
  - Create "Screenshot" button
  - Use `gl.render()` to capture canvas
  - Convert to PNG blob
  - Download file or upload to server
  - Option: Save to configuration as thumbnail
  - Set camera to optimal angle first
  - High resolution export (2x)
- **Dependencies:** = Task 2.6
- **Priority:** =� Important
- **Time:** � 3 hours

####  Task 8.2: Implement Undo/Redo
- **Description:** History stack for configuration changes
- **Details:**
  - Create `useHistory` hook
  - Track state changes in stack
  - Limit to 50 history entries
  - Undo: Ctrl+Z / Cmd+Z
  - Redo: Ctrl+Shift+Z / Cmd+Shift+Z
  - Update UI to show undo/redo availability
  - Debounce rapid changes
- **Dependencies:** = Task 3.1
- **Priority:** =� Important
- **Time:** � 4 hours

####  Task 8.3: Add Measurement Tools
- **Description:** Show dimensions when hovering, total footprint display
- **Details:**
  - Display ruler lines between containers
  - Show distance in meters
  - Hover container: Show dimensions
  - Summary panel: Total footprint, max height
  - Optional: Grid measurements
  - Toggle measurement display
- **Dependencies:** = Task 3.1, Task 2.7
- **Priority:** =� Important
- **Time:** � 4 hours

####  Task 8.4: Create Virtual Tour Mode
- **Description:** First-person camera walk through configuration
- **Details:**
  - "Virtual Tour" button
  - Switch to FirstPersonControls
  - WASD or touch joystick for movement
  - Look around with mouse/touch
  - Walk through containers
  - "Exit Tour" to return to orbit mode
  - Collision with containers (can't walk through)
- **Dependencies:** = Task 2.6
- **Priority:** =� Nice to have
- **Time:** � 6 hours

####  Task 8.5: Implement AR Preview (Optional)
- **Description:** Use WebXR or 8th Wall for AR placement
- **Details:**
  - Check WebXR support
  - "View in AR" button (mobile only)
  - Use WebXR AR module
  - Place configuration in real space
  - Hit testing for ground placement
  - Scale to real size
  - Fallback: QR code to AR app
- **Dependencies:** = Task 2.7
- **Priority:** =� Nice to have
- **Time:** � 8 hours

####  Task 8.6: Add Configuration Templates
- **Description:** Pre-made configurations users can start from
- **Details:**
  - Create 5-10 template configurations
  - "Templates" tab in UI
  - Display template thumbnails
  - "Use Template" loads configuration
  - User can then modify
  - Admin can create featured templates
- **Dependencies:** = Task 6.1, Task 3.1
- **Priority:** =� Important
- **Time:** � 3 hours

####  Task 8.7: Create Inspiration Gallery
- **Description:** Public gallery of featured configurations
- **Details:**
  - Create `Gallery.tsx` page
  - Fetch public configurations
  - Display as grid of cards
  - Show thumbnail, title, view count
  - Click to view/clone
  - Filter by container count, type
  - "Featured" section (admin curated)
- **Dependencies:** = Task 6.2
- **Priority:** =� Important
- **Time:** � 4 hours

---

## PHASE 9: Testing & QA
**Timeline:** Week 8-9 (34 hours)  
**Goal:** Comprehensive testing for reliability and performance

####  Task 9.1: Write Unit Tests for Utils
- **Description:** Test collision detection, positioning logic, validation
- **Details:**
  - Test `snapToGrid()` function
  - Test collision detection (AABB)
  - Test stacking logic
  - Test pricing calculation
  - Test validation rules
  - Target: 90% coverage for utils
- **Dependencies:** = Task 3.6, Task 3.7
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 9.2: Write Component Tests
- **Description:** Test React components with Vitest + React Testing Library
- **Details:**
  - Test UI components (Button, Input, Modal)
  - Test ConfigPanel interactions
  - Test ColorPicker selection
  - Test ContainerList CRUD
  - Mock 3D components (Three.js)
  - Target: 70% coverage for components
- **Dependencies:** = All Phase 3 tasks
- **Priority:** =4 Critical
- **Time:** � 6 hours

####  Task 9.3: Write API Tests
- **Description:** Django test cases for all endpoints
- **Details:**
  - Test configuration CRUD
  - Test quote creation and validation
  - Test pricing calculator
  - Test authentication (login, token refresh)
  - Test permissions (owner only edits)
  - Test rate limiting
  - Target: 80% coverage for views
- **Dependencies:** = All Phase 6 tasks
- **Priority:** =4 Critical
- **Time:** � 6 hours

####  Task 9.4: E2E Tests with Playwright
- **Description:** Test full user flows (configure, save, request quote)
- **Details:**
  - Install Playwright
  - Test: Add containers, drag, stack
  - Test: Change colors, environment
  - Test: Save configuration (logged in)
  - Test: Request quote
  - Test: Share configuration
  - Test: Load shared config
  - Run in CI pipeline
- **Dependencies:** = Task 7.x
- **Priority:** =� Important
- **Time:** � 6 hours

####  Task 9.5: Performance Testing
- **Description:** Lighthouse audits, 3D performance profiling, load testing
- **Details:**
  - Run Lighthouse on all pages
  - Test with 1, 5, 10 containers (FPS)
  - Test on various devices
  - Profile memory usage
  - Load test API with Locust (100 concurrent users)
  - Identify bottlenecks
  - Optimize critical paths
- **Dependencies:** = All Phase 5 tasks
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 9.6: Cross-Browser Testing
- **Description:** Test on Chrome, Firefox, Safari (iOS/macOS), Edge
- **Details:**
  - Chrome 90+ (Windows, Mac, Android)
  - Firefox 88+ (Windows, Mac)
  - Safari 14+ (macOS, iOS)
  - Edge 90+ (Windows)
  - Test all major features
  - Document browser-specific issues
  - Add polyfills if needed
- **Dependencies:** = All previous tasks
- **Priority:** =4 Critical
- **Time:** � 4 hours

####  Task 9.7: Accessibility Audit
- **Description:** Keyboard navigation, screen reader support, WCAG compliance
- **Details:**
  - Test keyboard navigation (Tab, Enter, Esc)
  - Test with screen reader (NVDA, VoiceOver)
  - Check color contrast (4.5:1)
  - Add ARIA labels where needed
  - Focus management (modals, dialogs)
  - Skip links for navigation
  - Run axe DevTools audit
- **Dependencies:** = Task 3.9
- **Priority:** =� Important
- **Time:** � 4 hours

---

## PHASE 10: Deployment & Launch
**Timeline:** Week 9-10 (29 hours + 1 week beta)  
**Goal:** Deploy to production and launch publicly

### Infrastructure Setup

####  Task 10.1: Setup Production Database
- **Description:** Provision PostgreSQL on Railway/Render, configure backups
- **Details:**
  - Create Railway account
  - Provision PostgreSQL service
  - Configure automatic backups (daily)
  - Set retention policy (7 days)
  - Note connection string
  - Test connection
- **Dependencies:** = Task 1.2
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 10.2: Configure Backend Deployment
- **Description:** Deploy Django to Railway/Render, configure env vars
- **Details:**
  - Create Railway Django service
  - Link GitHub repository
  - Configure build command: `pip install -r requirements/production.txt`
  - Configure start command: `gunicorn config.wsgi`
  - Set environment variables (SECRET_KEY, DATABASE_URL, etc.)
  - Enable auto-deploy on main branch push
  - Test deployment
- **Dependencies:** = Task 10.1, all backend tasks
- **Priority:** =4 Critical
- **Time:** � 3 hours

####  Task 10.3: Setup File Storage CDN
- **Description:** Configure Cloudflare R2/S3, upload GLB files, set CORS
- **Details:**
  - Create Cloudflare R2 bucket
  - Configure CORS policy (allow GET from domain)
  - Upload all GLB models
  - Upload HDRI environments
  - Setup custom domain (cdn.ghcontainers.com)
  - Configure caching rules (1 year for models)
  - Update model URLs in database
- **Dependencies:** = Task 6.11
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 10.4: Deploy Frontend to Vercel
- **Description:** Connect GitHub repo, configure build settings, env vars
- **Details:**
  - Create Vercel account
  - Import GitHub repository
  - Configure build:
    - Framework: Vite
    - Build command: `pnpm build`
    - Output directory: `dist`
  - Set environment variables
  - Configure custom domain
  - Enable auto-deploy on main branch
  - Test deployment
- **Dependencies:** = All frontend tasks
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 10.5: Configure Custom Domain
- **Description:** Setup DNS, SSL certificates, configure CORS for domain
- **Details:**
  - Purchase domain: ghcontainers.com
  - Configure DNS records:
    - A/CNAME: ghcontainers.com � Vercel
    - A/CNAME: api.ghcontainers.com � Railway
    - CNAME: cdn.ghcontainers.com � R2
  - Verify SSL certificates (automatic)
  - Update CORS_ALLOWED_ORIGINS in Django
  - Update VITE_API_BASE_URL
  - Test all subdomains
- **Dependencies:** = Task 10.2, Task 10.4
- **Priority:** =4 Critical
- **Time:** � 1 hour

### Monitoring & Analytics

####  Task 10.6: Setup Error Tracking
- **Description:** Configure Sentry for frontend & backend
- **Details:**
  - Create Sentry account
  - Create projects: ghcontainers-frontend, ghcontainers-backend
  - Install Sentry SDK (frontend & backend)
  - Configure DSN in env vars
  - Test error reporting
  - Setup alerts (email/Slack)
  - Configure release tracking
- **Dependencies:** = Task 10.2, Task 10.4
- **Priority:** =4 Critical
- **Time:** � 2 hours

####  Task 10.7: Add Analytics
- **Description:** Vercel Analytics or Google Analytics, track configurator usage
- **Details:**
  - Enable Vercel Analytics
  - Or setup Google Analytics 4
  - Track events:
    - Container added
    - Color changed
    - Configuration saved
    - Quote requested
  - Setup conversion goals
  - Create dashboard
- **Dependencies:** = Task 10.4
- **Priority:** =� Important
- **Time:** � 2 hours

####  Task 10.8: Setup Uptime Monitoring
- **Description:** Configure UptimeRobot or similar, alert on downtime
- **Details:**
  - Create UptimeRobot account (free)
  - Monitor: Frontend (ghcontainers.com)
  - Monitor: Backend API (api.ghcontainers.com/health)
  - Check interval: 5 minutes
  - Alert via email on downtime
  - Create status page (public)
- **Dependencies:** = Task 10.2
- **Priority:** =� Important
- **Time:** � 1 hour

### Documentation & Launch

####  Task 10.9: Write User Documentation
- **Description:** Help page explaining how to use configurator
- **Details:**
  - Create Help/FAQ page
  - Sections:
    - Getting Started
    - Adding Containers
    - Drag and Stack
    - Customizing Colors
    - Saving & Sharing
    - Requesting a Quote
  - Add video tutorial (screen recording)
  - Link from header
- **Dependencies:** = All features complete
- **Priority:** =� Important
- **Time:** � 3 hours

####  Task 10.10: Create Admin Guide
- **Description:** Document for staff on managing quotes, containers
- **Details:**
  - Write internal documentation:
    - Accessing Django admin
    - Managing container types
    - Reviewing quotes
    - Approving/rejecting quotes
    - Pricing guidelines
  - Document troubleshooting steps
  - Share with team
- **Dependencies:** = Task 6.8
- **Priority:** =� Important
- **Time:** � 2 hours

####  Task 10.11: Prepare Marketing Materials
- **Description:** Screenshots, demo video, social media assets
- **Details:**
  - Capture screenshots of best configurations
  - Record demo video (2-3 minutes)
  - Create social media graphics
  - Write launch announcement
  - Prepare email campaign
  - Create press kit
- **Dependencies:** = All features complete
- **Priority:** =� Important
- **Time:** � 4 hours

####  Task 10.12: Soft Launch & Beta Testing
- **Description:** Invite 10-20 users, gather feedback, fix critical issues
- **Details:**
  - Invite beta testers (friends, colleagues)
  - Create feedback form (Google Form/Typeform)
  - Monitor usage (analytics, Sentry)
  - Collect feedback
  - Prioritize bug fixes
  - Deploy fixes rapidly
  - Iterate based on feedback
- **Dependencies:** = All previous tasks
- **Priority:** =4 Critical
- **Time:** � 1 week

####  Task 10.13: Public Launch
- **Description:** Announce on social media, submit to directories
- **Details:**
  - Post on:
    - Product Hunt
    - Hacker News (Show HN)
    - Reddit (r/webdev, r/InternetIsBeautiful)
    - Twitter/X
    - LinkedIn
  - Submit to directories:
    - awwwards
    - CSS Design Awards
    - Muzli
  - Send email announcement
  - Press release (if budget allows)
  - Monitor traffic and feedback
- **Dependencies:** = Task 10.12
- **Priority:** =4 Critical
- **Time:** � 1 day

---

## MVP Priority Tasks (6-week version)

If building an MVP first, focus on these **essential tasks only**:

### Must-Have (MVP)
-  All Phase 1 tasks (Setup)
-  Tasks 2.1-2.5 (3D models)
-  Tasks 2.6-2.10 (Basic scene)
-  Tasks 3.1-3.7 (Core configurator logic)
-  Tasks 3.9-3.13 (UI controls)
-  Task 4.1-4.2 (Basic environments)
-  Tasks 5.1, 5.4, 5.6-5.7, 5.9 (Essential mobile optimization)
-  All Phase 6 tasks (Backend API)
-  Tasks 7.1-7.6 (Integration)
-  Tasks 9.5-9.6 (Performance & browser testing)
-  All Phase 10 tasks (Deployment)

### Skip for MVP (Add in Phase 2)
- � Task 3.8 (Presets)
- � Tasks 4.3-4.7 (Visual polish)
- � Tasks 5.3, 5.5, 5.8, 5.10 (Advanced mobile)
- � Task 7.7 (Sharing)
- � All Phase 8 tasks (Advanced features)
- � Tasks 9.1-9.4, 9.7 (Comprehensive testing)

---

## Task Status Tracking Template

Use this format to track progress:

```markdown
## Task X.Y: Task Name
- [ ] Not Started
- [x] In Progress
- [x] Completed
- [!] Blocked (reason)
- [~] Skipped (reason)

**Status:** In Progress  
**Started:** 2025-11-01  
**Completed:** -  
**Time Spent:** 2.5 / 4 hours  
**Notes:** Encountered issue with X, resolved by doing Y
```

---

## Success Metrics

### Technical Metrics
- [ ] Initial load < 3s on 4G
- [ ] 60 FPS desktop, 30 FPS mobile
- [ ] Lighthouse score > 90
- [ ] Zero critical security issues
- [ ] 80%+ test coverage
- [ ] < 5% error rate in Sentry

### Business Metrics
- [ ] 100+ configurations created
- [ ] 20+ quote requests
- [ ] 5+ approved quotes
- [ ] 1000+ unique visitors (month 1)
- [ ] < 5% bounce rate on configurator

### User Experience Metrics
- [ ] Average session > 5 minutes
- [ ] 70%+ save configuration rate
- [ ] 30%+ share configuration rate
- [ ] 20%+ quote request conversion
- [ ] 4.5+ star user rating (if applicable)

---

## SESSION REVIEW - 2025-10-28

### Session Goals
Complete deployment checklist for 3D configurator feature including tests, cleanup, commits, and documentation updates.

### What Was Completed This Session

#### 1. Deployment Checklist (✅ Complete)
- **Tests**: Verified 0 tests exist (acceptable for MVP stage)
- **Cleanup**: Removed .DS_Store and __pycache__ files from project
- **CI/CD**: Confirmed no GitLab CI config exists
- **Commits**: Created 2 semantic commits:
  - `2b63a78` - feat: add 3D transform controls and photo mode
  - `fe26775` - docs: update documentation
- **Documentation**: Updated README.md, spec.md, CHANGELOG.md with comprehensive feature details

#### 2. Documentation Updates (✅ Complete)
- **README.md**: Updated usage guide, quick start, prerequisites, npm instructions
- **spec.md**: Updated dependency versions (Three.js 0.151.3, R3F 8.15.19, Drei 9.88.17, Zustand 5.0)
- **CHANGELOG.md**: Added v1.0.0-alpha.3 entry with all features, fixes, technical details, and dependencies

### Phase 2 Status Update

✅ **PHASE 2: 3D Scene Foundation** - COMPLETED
- ✅ Task 2.6: Main Scene Component (Scene.tsx with R3F Canvas, lighting, camera)
- ✅ Task 2.7: Container3D Component (GLTF loading, material management, colors)
- ✅ Task 2.8: OrbitControls (camera controls with damping, limits)
- ✅ Task 2.9: Ground Plane & Grid (visual reference grid, shadows)
- ✅ Task 2.10: Lighting System (custom presets instead of HDRI - CORS issues)

**Implementation Notes for Phase 2**:
- Used custom lighting presets (city, sunset, forest, dawn, night) instead of HDRI Environment
- HDRI Environment component caused CORS issues with external CDNs
- Custom directional lights provide full control without external dependencies
- Ground plane has environment-specific colors
- Sky gradients implemented as background planes

### Phase 3 Status Update

🏗️ **PHASE 3: Configurator Core Logic** - IN PROGRESS (6/13 tasks complete)

**Completed Tasks**:
- ✅ Task 3.1: Zustand Configuration Store (containers, selection, environment, photo mode, transform mode)
- ✅ Task 3.2: Add/Remove Container Logic (add, remove, update functions)
- ✅ Task 3.3: Material/Color Switching (deep clone materials, independent color per container)
- ✅ Task 3.4: Drag-and-Drop (IMPLEMENTED via TransformControls from Drei)
- 🔄 Task 3.5: Snap-to-Grid (SKIPPED - opted for free 3D positioning, grid still visible as reference)
- ⏳ Task 3.6: Vertical Stacking Logic (NEXT PRIORITY - ready to implement)
- ⏳ Task 3.7: Collision Detection (PENDING - after stacking)

**Additional Features Completed Beyond Original Tasks**:
- **TransformControls**: Professional 3D gizmos (translate arrows, rotate arcs)
- **Photo Mode**: Fixed camera angle with enhanced tone mapping for screenshots
- **Free Positioning**: Containers can be positioned anywhere in 3D space (no ground snap)
- **Selection System**: Click to select, emissive glow highlight
- **Environment Switching**: 5 custom presets with unique lighting/colors

**Implementation Notes for Phase 3**:
- **Material Cloning Pattern**: Use `.clone(true)` for deep clone, wrap in useMemo
- **Color Updates**: Only update `material.color.set(color)` in useEffect, never re-clone
- **Transform Controls**: Must disable OrbitControls on mouseDown, re-enable on mouseUp
- **Model Path**: `/models/container/container1/Cargo%20Container.gltf` (space URL-encoded)
- **Positioning**: Free 3D positioning implemented, no grid snap constraint

### Key Technical Decisions This Session

1. **Dependency Version Pinning** - Locked to React 18 compatible versions:
   - three@0.151.3
   - @react-three/fiber@8.15.19
   - @react-three/drei@9.88.17
   - Reason: R3F 9.x requires React 19, project uses React 18

2. **Custom Lighting Over HDRI** - Replaced Environment component with custom presets:
   - HDRI caused CORS issues with external CDNs
   - Custom lighting provides full control
   - Five presets: city, sunset, forest, dawn, night

3. **Models in Frontend** - Moved GLTF files from Django static to frontend/public:
   - Django static files had CORS restrictions
   - Vite serves models directly, no CORS issues

4. **Deep Material Cloning** - Use `.clone(true)` wrapped in useMemo:
   - Prevents all containers sharing material references
   - Prevents color reset bugs on selection changes

5. **Free Positioning Over Grid Snap** - Opted for unrestricted 3D movement:
   - Grid still visible as visual reference
   - Grid snap can be added later as optional feature
   - Provides more flexibility for creative layouts

### Next Session Priorities

#### Immediate Focus: Vertical Stacking (Task 3.6)
**Goal**: Allow containers to stack on top of each other (max 3 high)

**Approach**:
1. Add `stackedOnId` property to container state
2. Use raycasting to detect container-to-container proximity
3. Calculate top position based on base container dimensions
4. Validate max 3 containers in a stack
5. Visual feedback for valid/invalid stack positions

**Files to Modify**:
- `frontend/src/components/Scene.tsx` - Add stacking detection
- `frontend/src/store/useConfiguratorStore.ts` - Add stackedOnId field
- `frontend/src/utils/stacking.ts` - Create stacking utility (NEW)

#### Secondary Focus: Collision Detection (Task 3.7)
After stacking is complete, implement collision detection to prevent overlapping containers on the same level using Three.js Box3.

### Current Working State
- ✅ All Docker containers running (backend, frontend, db, redis)
- ✅ Working tree clean, all changes committed
- ✅ Documentation up to date
- ✅ Transform controls, colors, environment switching all working
- ✅ Photo mode functional
- ✅ Selection and highlighting working

### Files Modified This Session
- README.md (documentation updates)
- spec.md (dependency versions)
- CHANGELOG.md (v1.0.0-alpha.3 entry)
- Handoff_Summary.md (created)
- NEXT_SESSION_HANDOFF_PROMPT.md (created)
- TODO.md (this file - status updates)

### Important Reminders for Next Session
1. **Follow CLAUDE.md rules** - Think first, write plan, check with user, simple changes, no comments
2. **Don't break existing features** - Transform controls, colors, environment switching all work
3. **React 18 compatibility** - Don't upgrade R3F, Three.js, or Drei
4. **Material cloning pattern** - useMemo for creation, useEffect for color only
5. **Test in browser** - http://localhost:8000/configurator

---

**End of TODO List**

*Track your progress by checking off tasks as you complete them. Good luck building GH Containers!*
