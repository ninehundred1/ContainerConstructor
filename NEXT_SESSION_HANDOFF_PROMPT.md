# Next Session Handoff Prompt - Qbig 3D Container Configurator

**Session Date:** 2025-11-18  
**Project Status:** Production Deployment Complete - Live on AWS Lightsail  
**Repository:** https://gitlab.com/stephmey/qbig (Public)

---

## What We Accomplished This Session

### Primary Goal Achieved: AWS Lightsail Production Deployment

We successfully deployed the Qbig 3D container configurator application to AWS Lightsail for public demo and review. The application is now live and accessible at:

- **Frontend:** http://44.197.212.75:5173
- **Backend API:** http://44.197.212.75:8000
- **Admin Panel:** http://44.197.212.75:8000/admin (Username: `admin` / Password: `admin123`)

### Key Technical Accomplishments

#### 1. AWS Infrastructure Setup
- **Instance Provisioned:** AWS Lightsail `small_3_0` (2GB RAM, 2 CPUs) - $12/month
- **Operating System:** Ubuntu 24.04 LTS
- **Services Installed:** Docker, Docker Compose v2, Git
- **Firewall Configuration:** Opened ports 22 (SSH), 8000 (Django), 5173 (Vite)
- **Region:** us-east-1a
- **Instance Name:** qbig-prod
- **Public IP:** 44.197.212.75

**Important Learning:** We initially attempted deployment on a `micro_3_0` instance (1GB RAM) but it failed with out-of-memory errors during Docker image builds. The application requires a minimum of 2GB RAM to build successfully.

#### 2. Critical Bug Fix: Static Files Serving

**Problem:** Static files (logo images, CSS) were returning 404 errors even with `DEBUG=True`.

**Root Cause:** The Django URLs configuration in `backend/config/urls.py` was incorrectly using:
```python
urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
```

This pointed Django to serve files from `STATIC_ROOT` (the `staticfiles/` directory where `collectstatic` outputs), but Django's static file serving in DEBUG mode needs to use `STATICFILES_DIRS` (the `static/` source directory).

**Solution Implemented:** Changed lines 41-42 in `backend/config/urls.py` to:
```python
from django.contrib.staticfiles.urls import staticfiles_urlpatterns
urlpatterns += staticfiles_urlpatterns()
```

This uses Django's proper staticfiles serving mechanism which automatically handles files from `STATICFILES_DIRS` when `DEBUG=True`.

**Result:** All static files now load correctly, including `/static/images/qbig_logo.png` and `/static/images/qbig_splash.jpeg`.

#### 3. Deployment Workflow Established

**Step-by-step process executed:**

1. Created Lightsail instance using AWS CLI
2. SSH'd into server and installed Docker + Docker Compose
3. Made GitLab repository public for clone access
4. Cloned repository to server: `git clone https://gitlab.com/stephmey/qbig.git`
5. Created production `.env` file with:
   - `DJANGO_SECRET_KEY`: Generated using `openssl rand -hex 32`
   - `DJANGO_DEBUG=True` (for demo purposes, will need False + nginx for production)
   - `DJANGO_SETTINGS_MODULE=config.settings` (CRITICAL - was missing initially)
   - `DJANGO_ALLOWED_HOSTS=44.197.212.75,localhost,127.0.0.1`
   - `POSTGRES_PASSWORD`: Generated using `openssl rand -hex 16`
   - `VITE_API_BASE_URL=http://44.197.212.75:8000`
   - `CORS_ALLOWED_ORIGINS=http://44.197.212.75:5173`
6. Built and started containers: `docker compose up -d` (takes 5-10 minutes on first build)
7. Ran database migrations: `docker compose exec backend python manage.py migrate`
8. Seeded database: `docker compose exec backend python seed_data.py`
9. Created superuser via Django shell (non-interactive method)
10. Verified all services running: `docker compose ps`

**Important Note:** Environment variable changes require a full restart (`docker compose down && docker compose up -d`), not just `docker compose restart`.

#### 4. Comprehensive Documentation Created

We created extensive deployment documentation to ensure reproducibility:

**DEPLOYMENT.md** (658 lines):
- Complete DevOps guide with every command needed
- Local development setup instructions
- AWS Lightsail step-by-step deployment guide
- Environment variable reference table
- Database backup and restore procedures
- Monitoring and maintenance commands
- Troubleshooting common issues
- Resource requirements and cost breakdown

**README.md Updates:**
- Added AWS Lightsail deployment section with quick start guide
- Fixed incorrect `seed_data.py` command in instructions
- Added deployment access URLs

**spec.md Updates:**
- Updated version to 1.1
- Added Section 10: "Deployment & Infrastructure"
- Documented development vs production environments
- Static files configuration details
- Environment variables guide
- Deployment workflow steps
- Resource requirements (1GB fails, 2GB succeeds)

**CHANGELOG.md:**
- Added v1.1.0 release entry dated 2025-11-18
- Documented all deployment features added
- Listed static file serving fix
- Infrastructure section with build times

**TODO.md:**
- Updated project version to 1.1
- Updated last modified date to 2025-11-18
- Added Phase 10 completion section with deployment details
- Updated current project status summary

---

## Current State of the Project

### Code Status
- **Git Status:** Clean - All changes committed and pushed to GitLab
- **Last Commit:** `0b8aa74` - "feat: add AWS Lightsail production deployment with comprehensive documentation"
- **Branch:** main
- **Repository Visibility:** Public

### Deployment Status
- **Live Application:** Fully operational at http://44.197.212.75:8000
- **Services Running:** All 4 containers healthy (frontend, backend, db, redis)
- **Database:** Populated with seed data (5 container types, 10 colors, 4 environments, 7 interior styles)
- **Admin Access:** Working with superuser account (admin / admin123)
- **3D Configurator:** Functional - can add containers, change colors, transform objects
- **Static Files:** Loading correctly after fix

### Test Status
- No unit or integration tests exist in the project yet
- Manual testing confirms all features work end-to-end
- Tests are planned for Phase 9 in TODO.md

---

## Key Technical Decisions & Approaches

### 1. Instance Size Selection
**Decision:** Use small_3_0 (2GB RAM) instead of micro_3_0 (1GB RAM)  
**Reason:** Docker image builds require significant memory. The 1GB instance caused out-of-memory errors during `npm install` and Python package installation.  
**Cost Implication:** $12/month vs $7/month (additional $5/month for stability)

### 2. Static Files Strategy
**Decision:** Keep `DEBUG=True` for demo deployment with `staticfiles_urlpatterns()`  
**Reason:** Simplifies deployment for demo purposes. For production, we'll need to switch to `DEBUG=False` and add nginx or Whitenoise.  
**Trade-off:** Less secure but easier to debug. Production deployment will need proper static file serving.

### 3. Environment Variable Management
**Decision:** Use `.env` file in project root, loaded by docker-compose.yml  
**Reason:** Standard practice for Docker deployments, keeps secrets out of git  
**Important:** Changes to `.env` require full container restart (down/up), not just restart

### 4. Repository Visibility
**Decision:** Made GitLab repository public  
**Reason:** Allows cloning on server without SSH key or token management  
**Cleaned:** README was made professional before making public (removed "cringe" content per user request)

### 5. SSH Key Management
**Decision:** Use user's existing `~/.ssh/id_rsa` key instead of generating Lightsail keys  
**Reason:** Previous sessions had issues with corrupted/incomplete downloaded keys  
**Implementation:** Uploaded public key to Lightsail using `aws lightsail import-key-pair`

---

## Specific Code Changes Made

### File: backend/config/urls.py

**Lines Changed:** 41-42

**Before:**
```python
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
```

**After:**
```python
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    from django.contrib.staticfiles.urls import staticfiles_urlpatterns
    urlpatterns += staticfiles_urlpatterns()
```

**Why This Fix Was Needed:**
- `STATIC_ROOT` points to `backend/staticfiles/` - the destination for `collectstatic`
- `STATICFILES_DIRS` contains `backend/static/` - the source files
- In DEBUG mode, Django needs to serve from source directories, not collected output
- `staticfiles_urlpatterns()` automatically handles serving from all `STATICFILES_DIRS`
- This is the Django-recommended approach for development/DEBUG mode

**Impact:** Fixed 404 errors for `/static/images/qbig_logo.png`, `/static/images/qbig_splash.jpeg`, and all other static assets.

---

## Documentation Files Modified

### 1. DEPLOYMENT.md (NEW FILE)
- **Lines:** 658
- **Purpose:** Complete DevOps guide for deploying the application
- **Sections:**
  - Local development deployment (Docker Compose)
  - AWS Lightsail production deployment (step-by-step)
  - Environment configuration reference
  - Database management (backup/restore)
  - Monitoring and maintenance
  - Troubleshooting common issues
  - AWS resource management (shutdown commands)

### 2. README.md
- **Lines Added:** ~50
- **Changes:**
  - Fixed seed command: `docker exec ghcontainers_backend python seed_data.py`
  - Added "Deployment" section with AWS Lightsail instructions
  - Quick deploy script with environment setup
  - Access URLs for deployed application

### 3. spec.md
- **Version:** Updated from 1.0 to 1.1
- **Last Updated:** Changed from 2025-10-29 to 2025-11-18
- **Status:** Changed from "Phase 3 Complete" to "Production Deployment Ready"
- **Lines Added:** ~83
- **New Section:** Section 10 - "Deployment & Infrastructure"
  - Deployment environments (Development vs Production)
  - Static files configuration details
  - Environment variables reference
  - Deployment workflow steps
  - Resource requirements documentation
- **Updated Section:** Section 11 renumbered (was Section 10)

### 4. CHANGELOG.md
- **Lines Added:** 43
- **New Entry:** v1.1.0 - 2025-11-18
- **Sections:**
  - Added: AWS Lightsail deployment, static files fix, deployment docs
  - Fixed: Static file serving, Django URLs, environment variable loading
  - Changed: spec.md version, README corrections, repository visibility
  - Infrastructure: Docker builds, PostgreSQL/Redis containers, port exposure

### 5. TODO.md
- **Version:** Updated to 1.1
- **Last Updated:** 2025-11-18
- **Lines Added:** ~67
- **New Section:** Phase 10: Deployment & Launch - AWS Lightsail
  - Task 10.1 marked as completed
  - Documented all deployment steps
  - Added key learnings
  - Listed live URLs
  - Updated project status summary

---

## Troubleshooting We Encountered

### Issue 1: Out of Memory on 1GB Instance
**Symptom:** Docker build process killed unexpectedly during `npm install` for frontend  
**Diagnosis:** `micro_3_0` instance (1GB RAM) insufficient for concurrent Docker builds  
**Solution:** Deleted 1GB instance, created `small_3_0` instance (2GB RAM)  
**Prevention:** Always use minimum 2GB RAM for Docker-based deployments

### Issue 2: Static Files 404 Errors
**Symptom:** Browser showed 404 for `/static/images/qbig_logo.png` despite files existing  
**Diagnosis:** Django serving from `STATIC_ROOT` instead of `STATICFILES_DIRS` in DEBUG mode  
**Solution:** Changed to `staticfiles_urlpatterns()` in `backend/config/urls.py`  
**Verification:** Tested with `curl -I http://localhost:8000/static/images/qbig_logo.png` - returned 200

### Issue 3: Environment Variables Not Loading
**Symptom:** Django still showing `DEBUG=False` after changing `.env` to `DEBUG=True`  
**Diagnosis:** `docker compose restart` doesn't reload `.env` file  
**Solution:** Full restart: `docker compose down && docker compose up -d`  
**Lesson:** Always use down/up for environment changes, not just restart

### Issue 4: Server Became Unresponsive
**Symptom:** SSH connections timing out after first deployment failure on 1GB instance  
**Diagnosis:** Server ran out of memory and became unresponsive  
**Solution:** Rebooted instance using AWS CLI: `aws lightsail reboot-instance --instance-name qbig-demo`  
**Prevention:** Use adequate RAM (2GB+) to avoid memory pressure

---

## AWS Resource Information

### Active Resources

**Lightsail Instance:**
- **Name:** qbig-prod
- **Instance ID:** Retrieved via `aws lightsail get-instance --instance-name qbig-prod`
- **IP Address:** 44.197.212.75
- **Region:** us-east-1a
- **Availability Zone:** us-east-1a
- **Bundle:** small_3_0 (2GB RAM, 2 vCPUs, 60GB SSD)
- **Cost:** $12/month ($0.016/hour)
- **OS:** Ubuntu 24.04 LTS

**Open Ports:**
- 22 (SSH)
- 8000 (Django backend)
- 5173 (Vite frontend)

**SSH Access:**
- Key: User's existing `~/.ssh/id_rsa` key
- Key Name in Lightsail: `qbig-key`
- Connection: `ssh -i ~/.ssh/id_rsa ubuntu@44.197.212.75`

### To Shut Down (Stop Billing)

```bash
aws lightsail delete-instance \
  --instance-name qbig-prod \
  --profile personal \
  --region us-east-1
```

Billing stops immediately upon deletion. Hourly charges are approximately $0.016/hour.

### Deleted Resources

**Old Instance (Deleted):**
- Name: qbig-demo
- Reason: 1GB RAM insufficient for Docker builds
- IP: 13.223.98.201 (now invalid)

---

## Next Steps & Remaining Work

### If Continuing Deployment/DevOps Work:

**Immediate Production Improvements:**
1. **Add nginx reverse proxy** - Serve static files and proxy requests to Django
2. **Configure SSL/TLS** - Use Let's Encrypt for HTTPS
3. **Custom domain** - Replace IP with proper domain name
4. **Switch DEBUG=False** - Add Whitenoise or nginx for static file serving
5. **Automated backups** - Schedule PostgreSQL dumps to S3
6. **Auto-start on reboot** - Create systemd service for docker compose
7. **Monitoring** - Add Sentry for error tracking, CloudWatch for metrics
8. **CI/CD Pipeline** - GitLab CI to auto-deploy on push to main

**Current Limitations:**
- Using IP address instead of domain
- No HTTPS (HTTP only)
- DEBUG=True (not production-safe)
- No automated backups
- Containers don't auto-start on server reboot
- No monitoring or alerting

### If Continuing Feature Development (Per TODO.md):

**Phase 3 Remaining Tasks:**
- **Task 3.3:** Vertical Stacking - Allow containers to stack on top of each other
- **Task 3.4:** Collision Detection - Implement Box3 bounding box collision detection
- **Task 3.5:** Interior Styles - Wire up interior style selection to 3D models

**Phase 4:** Environment & Visual Polish
- Enhanced lighting and shadows
- Better ground textures
- Skybox improvements
- Post-processing effects

**Phase 5:** Mobile Optimization
- Touch controls for 3D scene
- Responsive UI for mobile screens
- LOD (Level of Detail) system for performance
- Reduced poly count models for mobile

**Phase 9:** Testing & QA
- Write unit tests for Django models and API endpoints
- Write frontend component tests
- Integration tests for configuration save/load workflow
- End-to-end tests for user flows

---

## Important Files & Locations

### Configuration Files (Local)
- `docker-compose.yml` - Service orchestration
- `.env.example` - Template for environment variables
- `backend/config/settings/base.py` - Django settings
- `backend/config/urls.py` - URL routing (includes static file fix)
- `frontend/vite.config.ts` - Vite build configuration

### Configuration Files (Server)
- `/home/ubuntu/qbig/.env` - Production environment variables (contains secrets)
- `/home/ubuntu/qbig/docker-compose.yml` - Same as local

### Documentation Files
- `DEPLOYMENT.md` - Full deployment guide (658 lines)
- `README.md` - Project overview and quick start
- `spec.md` - Technical specification (v1.1)
- `CHANGELOG.md` - Version history
- `TODO.md` - Project task list with phases
- `Handoff_Summary.md` - Session summaries (this session at top)
- `NEXT_SESSION_HANDOFF_PROMPT.md` - This file

### Database Seed Scripts
- `backend/seed_data.py` - Main seeding script (containers, colors, environments)
- `backend/seed_categories.py` - Item categories
- `backend/seed_presets.py` - Configuration presets

### Key Source Files
- `backend/config/urls.py:41-42` - Static file serving fix
- `frontend/src/store/useConfiguratorStore.ts` - Zustand state management
- `frontend/src/components/Scene.tsx` - 3D scene with Three.js
- `frontend/src/pages/Configurator.tsx` - Main configurator page

---

## Commands Reference

### Local Development

```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f [service_name]

# Restart service
docker compose restart [service_name]

# Stop all services
docker compose down

# Run migrations
docker compose exec backend python manage.py migrate

# Seed database
docker compose exec backend python seed_data.py

# Access database
docker compose exec db psql -U postgres -d ghcontainers

# Access backend shell
docker compose exec backend python manage.py shell
```

### Server Management (SSH'd into server)

```bash
# SSH into server
ssh -i ~/.ssh/id_rsa ubuntu@44.197.212.75

# Navigate to project
cd qbig

# Pull latest code
git pull origin main

# Restart services (full restart to reload .env)
docker compose down
docker compose up -d

# Check service status
docker compose ps

# View logs
docker compose logs -f backend
docker compose logs -f frontend

# Database backup
docker compose exec db pg_dump -U postgres ghcontainers > backup_$(date +%Y%m%d).sql
```

### AWS CLI Commands

```bash
# Get instance info
aws lightsail get-instance \
  --instance-name qbig-prod \
  --profile personal \
  --region us-east-1

# Check instance state
aws lightsail get-instance-state \
  --instance-name qbig-prod \
  --profile personal \
  --region us-east-1

# Reboot instance
aws lightsail reboot-instance \
  --instance-name qbig-prod \
  --profile personal \
  --region us-east-1

# Delete instance (STOPS BILLING)
aws lightsail delete-instance \
  --instance-name qbig-prod \
  --profile personal \
  --region us-east-1
```

---

## Critical Context for Next Session

### Don't Forget:
1. **AWS Credentials**: User has two AWS profiles configured:
   - `default` / `frameshare`: Work account
   - `personal`: Personal account (654654225758) - used for this deployment
   - Always use `--profile personal` for this project

2. **SSH Key**: Using user's existing `~/.ssh/id_rsa` key, NOT Lightsail-generated keys
   - Previous sessions had issues with corrupted downloaded keys
   - Key uploaded to Lightsail as "qbig-key"

3. **Environment Variable Loading**: Changes to `.env` require `docker compose down && up`, not just `restart`

4. **Static Files**: Currently using `DEBUG=True` with `staticfiles_urlpatterns()`
   - For production: Need nginx or Whitenoise when switching to `DEBUG=False`

5. **Repository**: Now public on GitLab (was private, made public for deployment)
   - URL: https://gitlab.com/stephmey/qbig.git

6. **Admin Credentials**: Username `admin` / Password `admin123` on production

7. **Seed Data**: Run with `docker compose exec backend python seed_data.py` (NOT manage.py command)

### Current Costs:
- **Active:** $12/month for Lightsail instance (can be deleted anytime)
- **User Request:** User asked about shutdown - confirmed they can request deletion anytime to stop charges

### User's Working Style (from CLAUDE.md):
1. First think through problem, read codebase, write plan to todo.md
2. Plan should have todo items to check off
3. Check in with user before beginning work
4. Then work on todos, marking complete as you go
5. Give high-level explanation of changes at each step
6. Make every change as simple as possible, minimize code impact
7. Finally add review section to todo.md with summary

---

## Questions to Ask User When Resuming

1. **What would you like to work on next?**
   - Continue deployment improvements (nginx, SSL, domain)?
   - Return to feature development (vertical stacking, collision detection)?
   - Something else?

2. **AWS Lightsail instance status:**
   - Should we keep the instance running ($12/month)?
   - Or shut it down and redeploy when needed?

3. **Priority focus:**
   - Production readiness (monitoring, backups, security)?
   - New features (Phase 3, 4, 5 from TODO.md)?
   - Testing and QA (Phase 9)?

---

## Final Notes

**Workspace Status:** Clean and ready for next session
- All changes committed to git
- All documentation updated
- No temporary files or uncommitted work
- Repository pushed to GitLab

**Application Status:** Fully functional and deployed
- Live demo available for testing
- All core features working
- Database populated with sample data

**Next Session Goal:** User will specify - could be:
- Production hardening (nginx, SSL, monitoring)
- Feature development (vertical stacking, mobile optimization)
- Testing infrastructure setup

**Reference Documents:**
- Start with TODO.md for project roadmap
- Check Handoff_Summary.md for this session's details
- Read DEPLOYMENT.md for deployment procedures
- Review spec.md for technical architecture

---

**Session completed successfully. Application is live and fully documented. Ready for next phase of development.**
