# Changelog

All notable changes to the GH Containers project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned
- Basic 3D scene with container rendering
- Drag-and-drop positioning system
- Vertical stacking with collision detection
- Color and interior customization
- Backend API endpoints (in progress)
- Quote request system
- Mobile optimization
- Configuration save/load
- Admin panel for quote management (in progress)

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
