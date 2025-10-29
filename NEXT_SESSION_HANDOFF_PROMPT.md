# Session Handoff Prompt - 2025-10-29

Copy and paste this entire prompt to the next Claude Code session:

---

# GH Containers 3D Configurator - Session Handoff

## Project Overview
You are working on a 3D container configurator built with Django 5.1 (backend) and React 18 + Three.js (frontend). The application allows users to design custom shipping container layouts with real-time 3D visualization.

## Current State (2025-10-29)

### What's Working
The following features are fully implemented and working:
1. **3D Scene** - React Three Fiber canvas with OrbitControls, lighting, ground plane
2. **Container Rendering** - Real GLTF model (Cargo Container.gltf) from frontend/public/models
3. **Transform Controls** - Move (translate) and rotate modes with 3D gizmos from @react-three/drei
4. **Color System** - 10 color options, each container has independent material (deep cloned)
5. **Environment Presets** - 5 custom lighting setups (city, sunset, forest, dawn, night) with unique ground/sky colors
6. **Photo Mode** - Fixed camera angle with enhanced tone mapping for screenshots
7. **Multiple Containers** - Can add multiple containers, each maintains its own position/rotation/color
8. **Selection System** - Click to select container (emissive glow highlight), transform controls appear
9. **Configuration Presets** - Admin-curated layout presets with apply functionality (4 seeded)
10. **Category Navigation** - Hierarchical item browser (containers, stairs, decorations, furniture)
11. **Live Pricing** - Real-time cost calculation with collapsible inventory panel
12. **Two-Way Selection** - Click in 3D or inventory list to select, with camera pan and auto-scroll
13. **Collapsible UI** - Space-efficient sidebar with expandable sections

### Key Technical Details

#### Dependencies (Pinned for React 18 Compatibility)
```json
{
  "three": "0.151.3",
  "@react-three/fiber": "8.15.19",
  "@react-three/drei": "9.88.17",
  "zustand": "^5.0.0"
}
```
**Important**: Do NOT upgrade these. R3F 9.x requires React 19. We use React 18.

#### Component Architecture
- **Scene.tsx** - Main R3F Canvas, contains lighting, environment, all containers, camera pan on selection
- **Container3D** - Loads GLTF model, handles material cloning/colors
- **ContainerWithTransform** - Wraps Container3D, adds TransformControls when selected
- **Configurator.tsx** - UI with presets, categories, colors, environment, inventory panel
- **PresetSelector.tsx** - Browse and apply configuration presets
- **CategoryItemSelector.tsx** - Two-level navigation for items by category

#### State Management (Zustand)
Store at `frontend/src/store/useConfiguratorStore.ts`:
```typescript
interface Container {
  id: string
  typeId: number
  typeName: string
  colorId: number
  colorHex: string
  position: [number, number, number]
  rotation: [number, number, number]
  stackedOnId: string | null
  isColliding?: boolean
  price?: number
}

interface ConfiguratorStore {
  containers: Container[]
  selectedContainerId: string | null
  selectedEnvironment: 'city' | 'sunset' | 'forest' | 'dawn' | 'night'
  photoMode: boolean
  transformMode: 'translate' | 'rotate'
  addContainer: (typeId, typeName, colorId, colorHex, price) => void
  removeContainer: (id) => void
  selectContainer: (id) => void
  updateContainerTransform: (id, position, rotation) => void
  updateContainerColor: (id, colorId, colorHex) => void
  clearContainers: () => void
  loadPreset: (configData) => void
  setTransformMode: (mode) => void
  setEnvironment: (env) => void
  setPhotoMode: (enabled) => void
}
```

#### Database Models (Backend)
**ItemCategory**: name, slug, description, sort_order, is_active  
**ContainerType**: name, slug, description, category (FK), base_price, model_url, thumbnail_url, dimensions, is_active  
**PropItem**: name, slug, description, category (FK), base_price, dimensions, model_url, thumbnail_url, is_active  
**Configuration**: user (FK), name, description, thumbnail_url, config_data (JSON), is_public  
**ConfigurationPreset**: configuration (OneToOne), name, description, thumbnail_url, category, sort_order, is_active, usage_count, created_by (FK)

#### API Endpoints
- `GET /api/container-types/` - List container types
- `GET /api/colors/` - List color options
- `GET /api/environments/` - List environments
- `GET /api/categories/` - List item categories
- `GET /api/categories/:id/items/` - Get containers + props for category
- `GET /api/props/` - List prop items
- `GET /api/presets/` - List configuration presets
- `POST /api/presets/:id/apply/` - Apply preset and increment usage_count
- `POST /api/configurations/` - Save configuration (TODO)
- `GET /api/configurations/:id/` - Load configuration (TODO)

#### Critical Implementation Details
1. **Material Cloning** - MUST use `.clone(true)` for deep clone, wrapped in `useMemo` to prevent re-creation
2. **Color Updates** - Only update `material.color.set(color)` in useEffect, NOT re-clone material
3. **Transform Controls** - MUST disable OrbitControls on mouseDown, re-enable on mouseUp
4. **Model Path** - `/models/container/container1/Cargo%20Container.gltf` (space is URL-encoded)
5. **Free Positioning** - No ground snap, containers can be positioned anywhere in 3D space
6. **Camera Pan** - OrbitControls.target.set() on selection from inventory
7. **Auto-Scroll** - useRef with scrollIntoView for inventory list
8. **No Cache Decorators** - Removed @cache_page in development to prevent stale data

### Recent Changes (Session 2025-10-29)

#### 1. Configuration Presets System
- Added ConfigurationPreset model with OneToOne to Configuration
- Admin action to promote user configs to public presets
- PresetSelector component with collapsible UI
- API endpoints for listing and applying presets
- Seeded 4 sample presets (L-Shape, 2x2 Grid, Staircase, Single Row)

#### 2. Category-Based Item Selector
- Added ItemCategory and PropItem models
- Added category ForeignKey to ContainerType
- CategoryItemSelector component with two-level navigation
- API endpoints for categories and items
- Seeded 4 categories with 9 props

#### 3. Live Pricing & Inventory
- Real-time price calculation
- Collapsible inventory panel (bottom-left)
- Two-way selection with camera pan and auto-scroll
- Delete buttons per item

#### 4. UI/UX Polish
- Visual hierarchy (main headers white/text-base, subcategories gray-300/text-sm)
- Collapsible sections (only one open at a time)
- Color picker moved to Selected box
- Environment changed to dropdown
- Transform controls with thicker lines (lineWidth: 4)

### Recent Bug Fixes (Don't Reintroduce)
1. ✅ React Reconciler error - Fixed by downgrading to R3F 8.15.19
2. ✅ CORS with HDRI - Fixed by replacing Environment component with custom lighting
3. ✅ GLTF CORS - Fixed by moving models to frontend/public
4. ✅ All containers highlight bug - Fixed with deep clone `.clone(true)`
5. ✅ Color reset bug - Fixed by moving material creation to useMemo
6. ✅ Transform crash - Fixed by proper ref attachment
7. ✅ Camera moves during drag - Fixed by disabling OrbitControls during transform
8. ✅ Paginated API response - Fixed with `data.results || data`
9. ✅ API cache issues - Removed @cache_page decorators, restarted backend

### Project Setup

#### Running the Project
```bash
docker compose up -d

# Seed database
docker compose exec backend python backend/seed_data.py
docker compose exec backend python backend/seed_categories.py
docker compose exec backend python backend/seed_presets.py

# Access points:
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
# Configurator: http://localhost:8000/configurator
# Admin: http://localhost:8000/admin
```

#### Git Status
- Working tree clean
- All changes committed (commit 5854291)
- Main branch

#### Docker Containers
All running and healthy:
- backend (Django + DRF on port 8000)
- frontend (Vite dev server on port 5173)
- db (PostgreSQL 16 on port 5432)
- redis (Redis 7 on port 6379)

### Important Project Rules (from CLAUDE.md)

**CRITICAL - MUST FOLLOW:**
1. First think through problem, read codebase, write plan to TODO.md
2. Check in with user before beginning work
3. Then work on todo items, marking complete as you go
4. Provide high-level explanations of changes (not detailed code breakdowns)
5. Make every change as simple as possible - impact minimal code
6. **DO NOT ADD COMMENTS** unless user explicitly requests
7. Add review section to TODO.md when done

### Next Steps (Priority Order)

#### 1. Vertical Stacking (TODO Phase 3, Task 3.3)
**Goal**: Allow containers to stack on top of each other (max 3 high)

**Requirements**:
- Detect when container is dragged over another container
- Snap to top surface of base container (y = baseY + baseHeight)
- Allow stacks up to 3 containers high
- Visual feedback for valid/invalid stack positions
- Update useConfiguratorStore to track stack relationships

**Approach**:
- Use Three.js raycasting to detect container-to-container proximity
- Calculate top position based on base container dimensions
- Add `stackedOnId` property to container state (ALREADY EXISTS)
- Add validation: prevent stacking if base already has 2 containers on top

**Files to modify**:
- `frontend/src/components/Scene.tsx` - Add stacking detection logic
- `frontend/src/store/useConfiguratorStore.ts` - Update stackedOnId tracking
- `frontend/src/utils/stacking.ts` - Create utility for stack calculations (NEW FILE - optional)

#### 2. Collision Detection (TODO Phase 3, Task 3.4)
**Goal**: Prevent containers from overlapping on the same level

**Requirements**:
- Check for overlaps when container position changes
- Use bounding boxes (Three.js Box3)
- Visual feedback (red highlight) for invalid positions
- Set isColliding flag in state (ALREADY EXISTS)

**Approach**:
- Create collision detection utility using Three.js Box3
- Check all container bounding boxes on position update
- Add `isValidPosition` check before updating state
- Show red emissive on container if isColliding true

**Files to modify**:
- `frontend/src/utils/collision.ts` - Create collision detection utility (NEW FILE - optional)
- `frontend/src/components/Scene.tsx` - Add collision checks
- `frontend/src/components/Container3D.tsx` - Visual feedback for collisions

#### 3. Interior Styles (TODO Phase 3, Task 3.5)
**Goal**: Wire up interior style selection (UI doesn't exist yet)

**Requirements**:
- Backend has InteriorStyle model and API endpoint
- Need to add interior selector to UI
- Apply interior textures or show metadata

**Note**: This is lower priority - may require more 3D work

### Files You'll Need to Read First
1. `Handoff_Summary.md` - Complete session history (read session 2025-10-29)
2. `frontend/src/components/Scene.tsx` - Current 3D scene structure
3. `frontend/src/store/useConfiguratorStore.ts` - State management
4. `TODO.md` - Full task list and phase breakdown
5. `spec.md` - Technical specification and architecture

### Testing
- No tests exist yet (0 tests found)
- This is acceptable for MVP stage
- Focus on functionality first

### Package Management
- Use `npm install --legacy-peer-deps` (NOT pnpm)
- Docker uses npm in Dockerfile
- Don't change package versions without discussing with user

### Documentation
- README.md, spec.md, and CHANGELOG.md are all up to date (v1.0.0-alpha.4)
- Update CHANGELOG.md when adding new features
- Update TODO.md task status as you work

## How to Start

1. **Read the context files**:
   - `Handoff_Summary.md` - Session 2025-10-29 entry (lines 274-451)
   - `TODO.md` - Phase 3 tasks (check current status)
   - `frontend/src/components/Scene.tsx` - Current implementation

2. **Verify environment**:
   ```bash
   docker compose ps  # All containers should be running
   git status         # Should be clean
   ```

3. **Create plan for next task**:
   - Ask user what they want to work on
   - Think through the approach
   - Break down into subtasks
   - Write plan to TODO.md
   - **Check with user before coding**

4. **Begin implementation**:
   - Mark task as in_progress in TODO.md
   - Make changes (remember: simple, minimal, no comments)
   - Test in browser at localhost:8000/configurator
   - Mark task as completed
   - Commit with semantic message

## Important Reminders

- **Don't break existing features** - All features listed above must continue working
- **Follow React 18 + Three.js 0.151.3 compatibility** - Don't upgrade R3F
- **Material cloning pattern** - useMemo for creation, useEffect for color updates only
- **Keep changes simple** - Minimal code impact per the project rules
- **No comments** - Unless user explicitly asks
- **Check in with user** - Before starting implementation
- **Two-way selection** - Camera pan and auto-scroll must continue working
- **Collapsible UI** - Maintain single-open-section behavior

## Questions to Ask User (if needed)

1. What would you like to work on next?
2. For stacking: Should it be automatic (snap) or require user confirmation?
3. For collision detection: Should invalid placement be prevented or just warned?
4. What visual feedback for valid vs invalid positions?
5. Should there be a "snap to grid" option for ground-level containers?

---

**You are now ready to continue work on the GH Containers 3D configurator. Start by asking the user what they want to work on next, then read the relevant files and create a plan following the CLAUDE.md workflow.**
