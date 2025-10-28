# Next Session Handoff Prompt

Copy and paste this entire prompt to the next Claude Code session:

---

# GH Containers 3D Configurator - Session Handoff

## Project Overview
You are working on a 3D container configurator built with Django 5.1 (backend) and React 18 + Three.js (frontend). The application allows users to design custom shipping container layouts with real-time 3D visualization.

## Current State (2025-10-28)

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
- **Scene.tsx** - Main R3F Canvas, contains lighting, environment, all containers
- **Container3D** - Loads GLTF model, handles material cloning/colors
- **ContainerWithTransform** - Wraps Container3D, adds TransformControls when selected
- **Configurator.tsx** - UI with type selector, color picker, environment selector, transform mode toggles

#### State Management (Zustand)
Store at `frontend/src/store/useConfiguratorStore.ts`:
```typescript
interface ConfiguratorStore {
  containers: Array<{
    id: string,
    typeId: number,
    typeName: string,
    colorId: number,
    colorHex: string,
    position: [number, number, number],
    rotation: [number, number, number]
  }>,
  selectedContainerId: string | null,
  selectedEnvironment: 'city' | 'sunset' | 'forest' | 'dawn' | 'night',
  photoMode: boolean,
  transformMode: 'translate' | 'rotate'
}
```

#### Critical Implementation Details
1. **Material Cloning** - MUST use `.clone(true)` for deep clone, wrapped in `useMemo` to prevent re-creation
2. **Color Updates** - Only update `material.color.set(color)` in useEffect, NOT re-clone material
3. **Transform Controls** - MUST disable OrbitControls on mouseDown, re-enable on mouseUp
4. **Model Path** - `/models/container/container1/Cargo%20Container.gltf` (space is URL-encoded)
5. **Free Positioning** - No ground snap, containers can be positioned anywhere in 3D space

### Recent Bug Fixes (Don't Reintroduce)
1. ✅ React Reconciler error - Fixed by downgrading to R3F 8.15.19
2. ✅ CORS with HDRI - Fixed by replacing Environment component with custom lighting
3. ✅ GLTF CORS - Fixed by moving models to frontend/public
4. ✅ All containers highlight bug - Fixed with deep clone `.clone(true)`
5. ✅ Color reset bug - Fixed by moving material creation to useMemo
6. ✅ Transform crash - Fixed by proper ref attachment
7. ✅ Camera moves during drag - Fixed by disabling OrbitControls during transform

### Project Setup

#### Running the Project
```bash
docker compose up -d

# Access points:
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
# Configurator: http://localhost:8000/configurator (embeds React via iframe)
# Admin: http://localhost:8000/admin
```

#### Git Status
- Working tree clean
- All changes committed
- Main branch
- Recent commits:
  - `2b63a78` - feat: add 3D transform controls and photo mode
  - `fe26775` - docs: update documentation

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
- Add `stackedOnId` property to container state
- Add validation: prevent stacking if base already has 2 containers on top

**Files to modify**:
- `frontend/src/components/Scene.tsx` - Add stacking detection logic
- `frontend/src/store/useConfiguratorStore.ts` - Add stackedOnId field
- `frontend/src/utils/stacking.ts` - Create utility for stack calculations (NEW FILE)

#### 2. Collision Detection (TODO Phase 3, Task 3.4)
**Goal**: Prevent containers from overlapping on the same level

**Requirements**:
- Check for overlaps when container position changes
- Use bounding boxes (Three.js Box3)
- Visual feedback (red highlight) for invalid positions
- Prevent placement if overlap detected

**Approach**:
- Create collision detection utility using Three.js Box3
- Check all container bounding boxes on position update
- Add `isValidPosition` check before updating state
- Show red emissive on container if position invalid

**Files to modify**:
- `frontend/src/utils/collision.ts` - Create collision detection utility (NEW FILE)
- `frontend/src/components/Scene.tsx` - Add collision checks
- `frontend/src/store/useConfiguratorStore.ts` - Add validation method

#### 3. Interior Styles (TODO Phase 3, Task 3.5)
**Goal**: Wire up interior style selection (UI exists but doesn't work)

**Requirements**:
- Interior selector UI already exists in Configurator.tsx
- Backend has InteriorStyle model and API endpoint
- Need to connect UI to state and display interior somehow

**Note**: This is lower priority - interiors may require more 3D work or just metadata display

### Files You'll Need to Read First
1. `frontend/src/components/Scene.tsx` - Understand current 3D scene structure
2. `frontend/src/store/useConfiguratorStore.ts` - Understand state management
3. `TODO.md` - See full task list and phase breakdown
4. `spec.md` - Technical specification and architecture

### Testing
- No tests exist yet (0 tests found)
- This is acceptable for MVP stage
- Focus on functionality first

### Package Management
- Use `npm install --legacy-peer-deps` (NOT pnpm)
- Docker uses npm in Dockerfile
- Don't change package versions without discussing with user

### Documentation
- README.md, spec.md, and CHANGELOG.md are all up to date
- Update CHANGELOG.md when adding new features
- Update TODO.md task status as you work

## How to Start

1. **Read the context files**:
   - `Handoff_Summary.md` - Full session history
   - `TODO.md` - Phase 3 tasks (lines 200-300 for configurator core logic)
   - `frontend/src/components/Scene.tsx` - Current implementation

2. **Verify environment**:
   ```bash
   docker compose ps  # All containers should be running
   git status         # Should be clean
   ```

3. **Create TODO items for vertical stacking** (Task 3.3):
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

- **Don't break existing features** - Transform controls, colors, environment switching all work
- **Follow React 18 + Three.js 0.151.3 compatibility** - Don't upgrade R3F
- **Material cloning pattern** - useMemo for creation, useEffect for color updates only
- **Keep changes simple** - Minimal code impact per the project rules
- **No comments** - Unless user explicitly asks
- **Check in with user** - Before starting implementation

## Questions to Ask User (if needed)

1. Should stacking be automatic (snap) or require user confirmation?
2. For collision detection, should invalid placement be prevented or just warned?
3. What visual feedback for valid vs invalid positions?
4. Should there be a "snap to grid" option for ground-level containers?

---

**You are now ready to continue work on the GH Containers 3D configurator. Start by reading Scene.tsx and the TODO.md Phase 3 section, then create a plan for vertical stacking implementation.**
