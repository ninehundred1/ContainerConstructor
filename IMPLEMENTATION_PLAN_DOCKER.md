# Implementation Plan: Tasks 1.1 + 1.2 + 1.12 - Docker-Based Setup

**Combined Tasks:**
- Task 1.1: Initialize Django Project
- Task 1.2: Setup PostgreSQL Database  
- Task 1.12: Setup Docker Compose

**Status:** 📝 Planning  
**Priority:** 🔴 Critical  
**Estimated Time:** 3 hours (combined)  
**Dependencies:** None  
**Created:** 2025-10-28  
**Updated:** 2025-10-28 (Revised for Docker)

---

## 🎯 Objective

Create a **Docker-based** development environment with:
- Django 5.1 backend with proper structure
- PostgreSQL 16 database
- Redis 7 for caching/Celery
- React/Vite frontend (structure only)
- All services orchestrated with Docker Compose
- Hot-reload for both frontend and backend
- Volume mounts for development

---

## 📋 Requirements Analysis

### From spec.md:
- Django 5.1+ framework
- PostgreSQL 16+ database
- Redis 7+ for cache/broker
- Python 3.12+ in container
- Node.js 18+ for frontend
- Docker & Docker Compose for local dev

### From rules.md:
- Clear, descriptive names
- All code with docstrings
- Modular, reusable structure
- Update all documentation
- Semantic commits

### From CLAUDE.md:
- Simple, minimal changes
- Step-by-step execution
- High-level explanations

### Docker-Specific Requirements:
- Multi-stage builds for optimization
- Development vs production Dockerfiles
- Volume mounts for hot-reload
- Health checks for all services
- Network isolation
- Environment variable management

---

## 🏗️ Docker Architecture

```
┌─────────────────────────────────────────────┐
│         Docker Compose Network              │
│                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │          │  │          │  │          │ │
│  │ Frontend │  │ Backend  │  │PostgreSQL│ │
│  │  React   │←→│  Django  │←→│    DB    │ │
│  │  :5173   │  │  :8000   │  │  :5432   │ │
│  │          │  │          │  │          │ │
│  └──────────┘  └────┬─────┘  └──────────┘ │
│                     │                       │
│                     ↓                       │
│                ┌──────────┐                 │
│                │          │                 │
│                │  Redis   │                 │
│                │  :6379   │                 │
│                │          │                 │
│                └──────────┘                 │
│                                             │
└─────────────────────────────────────────────┘

Volumes:
- ./backend → /app (Django code)
- ./frontend → /app (React code)
- postgres_data (persistent DB)
- redis_data (persistent cache)
```

---

## 📁 Project Structure (Docker-Based)

```
GHContainers/
├── backend/                    # Django backend
│   ├── Dockerfile             # Backend container image
│   ├── Dockerfile.prod        # Production image
│   ├── config/                # Django project config
│   │   ├── settings/
│   │   │   ├── base.py
│   │   │   ├── development.py
│   │   │   └── production.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── apps/                  # Django applications
│   │   ├── accounts/
│   │   ├── containers/
│   │   ├── configurations/
│   │   ├── quotes/
│   │   └── core/
│   ├── requirements/
│   │   ├── base.txt
│   │   ├── development.txt
│   │   └── production.txt
│   ├── .dockerignore
│   ├── entrypoint.sh          # Container startup script
│   ├── manage.py
│   └── README.md
├── frontend/                   # React frontend
│   ├── Dockerfile             # Frontend container image
│   ├── Dockerfile.prod        # Production image
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   ├── .dockerignore
│   └── README.md
├── docker/                     # Docker utilities
│   ├── nginx/                 # Nginx config (production)
│   │   └── nginx.conf
│   └── postgres/              # PostgreSQL init scripts
│       └── init.sql
├── docker-compose.yml          # Development orchestration
├── docker-compose.prod.yml     # Production orchestration
├── .env.example               # Environment template
├── .dockerignore              # Root docker ignore
└── Makefile                   # Convenient commands
```

---

## 🚀 Implementation Strategy

### Phase 1: Root Configuration Files
Create Docker orchestration and environment files

### Phase 2: Backend Docker Setup
Create Django project with Dockerfile and entrypoint

### Phase 3: Frontend Docker Setup
Create React/Vite structure with Dockerfile

### Phase 4: Database & Redis Configuration
Configure PostgreSQL and Redis services

### Phase 5: Docker Compose Configuration
Wire all services together

### Phase 6: Helper Scripts & Documentation
Create Makefile and update docs

### Phase 7: Verification
Test full stack startup

---

## 📝 Detailed Task Breakdown

### Task 1: Create Root Docker Configuration

#### File: `.env.example`
```bash
# ============================================================================
# DOCKER ENVIRONMENT CONFIGURATION
# ============================================================================

# Compose
COMPOSE_PROJECT_NAME=ghcontainers

# Backend (Django)
DJANGO_SECRET_KEY=django-insecure-CHANGE-IN-PRODUCTION-abc123xyz
DJANGO_DEBUG=True
DJANGO_SETTINGS_MODULE=config.settings.development
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1,backend

# Database (PostgreSQL)
POSTGRES_DB=ghcontainers_dev
POSTGRES_USER=ghcontainers_user
POSTGRES_PASSWORD=ghcontainers_pass_dev_CHANGE_IN_PROD
POSTGRES_HOST=db
POSTGRES_PORT=5432

# Redis
REDIS_URL=redis://redis:6379/0

# Frontend (React/Vite)
VITE_API_BASE_URL=http://localhost:8000
VITE_CDN_URL=http://localhost:8000/media

# CORS
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

# Celery
CELERY_BROKER_URL=redis://redis:6379/0
CELERY_RESULT_BACKEND=redis://redis:6379/0

# Development
PYTHONUNBUFFERED=1
WATCHFILES_FORCE_POLLING=true
```

**Time:** 10 minutes  
**Complexity:** Simple

---

#### File: `.dockerignore` (Root)
```
# Git
.git
.gitignore

# Documentation
*.md
docs/

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# Logs
*.log

# Environment
.env
.env.local

# Dependencies (will be installed in container)
**/node_modules/
**/__pycache__/
**/venv/
**/env/

# Build artifacts
**/dist/
**/build/
**/staticfiles/

# Testing
**/.pytest_cache/
**/coverage/
**/htmlcov/

# Misc
**/.cache/
**/tmp/
```

**Time:** 5 minutes  
**Complexity:** Simple

---

### Task 2: Create Backend Dockerfile

#### File: `backend/Dockerfile` (Development)
```dockerfile
# ============================================================================
# Django Backend Development Image
# ============================================================================
FROM python:3.12-slim

# Set environment variables
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

# Set work directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    postgresql-client \
    build-essential \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements/base.txt requirements/development.txt /app/requirements/
RUN pip install --upgrade pip && \
    pip install -r requirements/development.txt

# Copy project files
COPY . /app/

# Make entrypoint executable
RUN chmod +x /app/entrypoint.sh

# Create media and static directories
RUN mkdir -p /app/media /app/staticfiles

# Expose port
EXPOSE 8000

# Set entrypoint
ENTRYPOINT ["/app/entrypoint.sh"]

# Default command
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
```

**Time:** 15 minutes  
**Complexity:** Medium

---

#### File: `backend/Dockerfile.prod` (Production - for reference)
```dockerfile
# ============================================================================
# Django Backend Production Image (Multi-stage build)
# ============================================================================

# Stage 1: Builder
FROM python:3.12-slim as builder

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app

RUN apt-get update && apt-get install -y \
    postgresql-client \
    build-essential \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

COPY requirements/base.txt requirements/production.txt /app/requirements/
RUN pip install --upgrade pip && \
    pip install --user -r requirements/production.txt

# Stage 2: Runtime
FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

WORKDIR /app

RUN apt-get update && apt-get install -y \
    postgresql-client \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy Python dependencies from builder
COPY --from=builder /root/.local /root/.local
ENV PATH=/root/.local/bin:$PATH

# Copy project
COPY . /app/

RUN chmod +x /app/entrypoint.sh && \
    mkdir -p /app/media /app/staticfiles

# Collect static files
RUN python manage.py collectstatic --noinput --clear

EXPOSE 8000

ENTRYPOINT ["/app/entrypoint.sh"]
CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "4"]
```

**Time:** 10 minutes  
**Complexity:** Medium

---

#### File: `backend/.dockerignore`
```
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
*.egg-info/
dist/
build/

# Virtual environments
venv/
env/
ENV/

# Django
*.log
db.sqlite3
media/
staticfiles/

# Environment
.env
.env.*
*.env

# IDE
.vscode/
.idea/
*.swp

# Testing
.pytest_cache/
.coverage
htmlcov/

# Git
.git/
.gitignore

# Documentation
README.md
docs/
```

**Time:** 5 minutes  
**Complexity:** Simple

---

#### File: `backend/entrypoint.sh`
```bash
#!/bin/bash

# ============================================================================
# Django Backend Entrypoint Script
# Handles database migrations and other startup tasks
# ============================================================================

set -e

echo "==================================="
echo "GH Containers Backend Starting..."
echo "==================================="

# Wait for PostgreSQL to be ready
echo "Waiting for PostgreSQL..."
while ! nc -z $POSTGRES_HOST $POSTGRES_PORT; do
  sleep 0.1
done
echo "PostgreSQL started!"

# Wait for Redis to be ready
echo "Waiting for Redis..."
while ! nc -z redis 6379; do
  sleep 0.1
done
echo "Redis started!"

# Run migrations
echo "Running database migrations..."
python manage.py migrate --noinput

# Collect static files (in production)
if [ "$DJANGO_SETTINGS_MODULE" = "config.settings.production" ]; then
  echo "Collecting static files..."
  python manage.py collectstatic --noinput --clear
fi

echo "==================================="
echo "Startup complete!"
echo "==================================="

# Execute the main command
exec "$@"
```

**Time:** 10 minutes  
**Complexity:** Simple

---

### Task 3: Create Frontend Dockerfile

#### File: `frontend/Dockerfile` (Development)
```dockerfile
# ============================================================================
# React Frontend Development Image
# ============================================================================
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Install dependencies for better compatibility
RUN apk add --no-cache \
    python3 \
    make \
    g++

# Install pnpm
RUN npm install -g pnpm@8

# Copy package files
COPY package.json pnpm-lock.yaml* ./

# Install dependencies
RUN pnpm install

# Copy project files
COPY . .

# Expose Vite dev server port
EXPOSE 5173

# Start development server
CMD ["pnpm", "dev", "--host", "0.0.0.0"]
```

**Time:** 10 minutes  
**Complexity:** Simple

---

#### File: `frontend/Dockerfile.prod` (Production - for reference)
```dockerfile
# ============================================================================
# React Frontend Production Image (Multi-stage build)
# ============================================================================

# Stage 1: Builder
FROM node:18-alpine as builder

WORKDIR /app

RUN npm install -g pnpm@8

COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

# Stage 2: Nginx server
FROM nginx:alpine

# Copy built files from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY docker/nginx/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

**Time:** 10 minutes  
**Complexity:** Simple

---

#### File: `frontend/.dockerignore`
```
# Dependencies
node_modules/
.pnpm-store/

# Build output
dist/
build/
.next/
out/

# Development
.env.local
.env.development

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Testing
coverage/

# Git
.git/
.gitignore
```

**Time:** 5 minutes  
**Complexity:** Simple

---

### Task 4: Create Docker Compose Configuration

#### File: `docker-compose.yml` (Development)
```yaml
# ============================================================================
# GH Containers - Docker Compose Development Configuration
# ============================================================================
version: '3.9'

services:
  # PostgreSQL Database
  db:
    image: postgres:16-alpine
    container_name: ghcontainers_db
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./docker/postgres:/docker-entrypoint-initdb.d
    environment:
      - POSTGRES_DB=${POSTGRES_DB}
      - POSTGRES_USER=${POSTGRES_USER}
      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER}"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - ghcontainers_network

  # Redis Cache & Broker
  redis:
    image: redis:7-alpine
    container_name: ghcontainers_redis
    volumes:
      - redis_data:/data
    ports:
      - "6379:6379"
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - ghcontainers_network

  # Django Backend
  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: ghcontainers_backend
    volumes:
      - ./backend:/app
      - backend_static:/app/staticfiles
      - backend_media:/app/media
    ports:
      - "8000:8000"
    environment:
      - DJANGO_SECRET_KEY=${DJANGO_SECRET_KEY}
      - DJANGO_DEBUG=${DJANGO_DEBUG}
      - DJANGO_SETTINGS_MODULE=${DJANGO_SETTINGS_MODULE}
      - DJANGO_ALLOWED_HOSTS=${DJANGO_ALLOWED_HOSTS}
      - POSTGRES_DB=${POSTGRES_DB}
      - POSTGRES_USER=${POSTGRES_USER}
      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
      - POSTGRES_HOST=${POSTGRES_HOST}
      - POSTGRES_PORT=${POSTGRES_PORT}
      - REDIS_URL=${REDIS_URL}
      - CORS_ALLOWED_ORIGINS=${CORS_ALLOWED_ORIGINS}
      - CELERY_BROKER_URL=${CELERY_BROKER_URL}
      - CELERY_RESULT_BACKEND=${CELERY_RESULT_BACKEND}
      - PYTHONUNBUFFERED=${PYTHONUNBUFFERED}
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_healthy
    networks:
      - ghcontainers_network

  # React Frontend
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: ghcontainers_frontend
    volumes:
      - ./frontend:/app
      - /app/node_modules  # Prevent overwriting node_modules
    ports:
      - "5173:5173"
    environment:
      - VITE_API_BASE_URL=${VITE_API_BASE_URL}
      - VITE_CDN_URL=${VITE_CDN_URL}
      - WATCHFILES_FORCE_POLLING=${WATCHFILES_FORCE_POLLING}
    depends_on:
      - backend
    networks:
      - ghcontainers_network

  # Celery Worker (for async tasks)
  celery:
    build:
      context: ./backend
      dockerfile: Dockerfile
    container_name: ghcontainers_celery
    command: celery -A config worker -l info
    volumes:
      - ./backend:/app
    environment:
      - DJANGO_SECRET_KEY=${DJANGO_SECRET_KEY}
      - DJANGO_SETTINGS_MODULE=${DJANGO_SETTINGS_MODULE}
      - POSTGRES_DB=${POSTGRES_DB}
      - POSTGRES_USER=${POSTGRES_USER}
      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
      - POSTGRES_HOST=${POSTGRES_HOST}
      - POSTGRES_PORT=${POSTGRES_PORT}
      - CELERY_BROKER_URL=${CELERY_BROKER_URL}
      - CELERY_RESULT_BACKEND=${CELERY_RESULT_BACKEND}
    depends_on:
      - backend
      - redis
    networks:
      - ghcontainers_network

networks:
  ghcontainers_network:
    driver: bridge

volumes:
  postgres_data:
  redis_data:
  backend_static:
  backend_media:
```

**Time:** 30 minutes  
**Complexity:** Medium

---

### Task 5: Create Makefile for Convenience

#### File: `Makefile`
```makefile
# ============================================================================
# GH Containers - Development Makefile
# Convenient commands for Docker operations
# ============================================================================

.PHONY: help build up down restart logs shell-backend shell-frontend db-shell migrate makemigrations createsuperuser test clean

# Default target
help:
	@echo "GH Containers - Available Commands:"
	@echo "===================================="
	@echo "  make build          - Build all Docker images"
	@echo "  make up             - Start all services"
	@echo "  make down           - Stop all services"
	@echo "  make restart        - Restart all services"
	@echo "  make logs           - View logs from all services"
	@echo "  make logs-backend   - View Django logs"
	@echo "  make logs-frontend  - View React logs"
	@echo "  make shell-backend  - Open Django shell"
	@echo "  make shell-frontend - Open frontend shell"
	@echo "  make db-shell       - Open PostgreSQL shell"
	@echo "  make migrate        - Run Django migrations"
	@echo "  make makemigrations - Create Django migrations"
	@echo "  make createsuperuser- Create Django superuser"
	@echo "  make test           - Run backend tests"
	@echo "  make clean          - Remove all containers and volumes"
	@echo "  make rebuild        - Clean build and start"

# Build all images
build:
	docker-compose build

# Start all services
up:
	docker-compose up -d

# Start with logs
up-logs:
	docker-compose up

# Stop all services
down:
	docker-compose down

# Restart all services
restart:
	docker-compose restart

# View logs
logs:
	docker-compose logs -f

logs-backend:
	docker-compose logs -f backend

logs-frontend:
	docker-compose logs -f frontend

logs-db:
	docker-compose logs -f db

# Backend shell
shell-backend:
	docker-compose exec backend python manage.py shell

# Frontend shell
shell-frontend:
	docker-compose exec frontend sh

# Database shell
db-shell:
	docker-compose exec db psql -U $(POSTGRES_USER) -d $(POSTGRES_DB)

# Django migrations
migrate:
	docker-compose exec backend python manage.py migrate

makemigrations:
	docker-compose exec backend python manage.py makemigrations

# Create superuser
createsuperuser:
	docker-compose exec backend python manage.py createsuperuser

# Run tests
test:
	docker-compose exec backend pytest

test-coverage:
	docker-compose exec backend pytest --cov

# Linting
lint-backend:
	docker-compose exec backend ruff check .

format-backend:
	docker-compose exec backend black .

# Clean up
clean:
	docker-compose down -v --remove-orphans

# Rebuild everything
rebuild: clean build up

# Install frontend dependencies
install-frontend:
	docker-compose exec frontend pnpm install

# Check service status
status:
	docker-compose ps
```

**Time:** 15 minutes  
**Complexity:** Simple

---

### Task 6: Create Backend Django Structure

This is the same as the original plan, but adjusted for Docker:

#### File: `backend/config/settings/base.py`
(Same as original plan, but with Docker-specific adjustments)

**Changes from original:**
```python
# Database - uses Docker service names
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': config('POSTGRES_DB', default='ghcontainers_dev'),
        'USER': config('POSTGRES_USER', default='ghcontainers_user'),
        'PASSWORD': config('POSTGRES_PASSWORD', default=''),
        'HOST': config('POSTGRES_HOST', default='db'),  # Docker service name
        'PORT': config('POSTGRES_PORT', default='5432'),
    }
}

# Redis - uses Docker service name
CACHES = {
    'default': {
        'BACKEND': 'django_redis.cache.RedisCache',
        'LOCATION': config('REDIS_URL', default='redis://redis:6379/0'),  # Docker service
        'OPTIONS': {
            'CLIENT_CLASS': 'django_redis.client.DefaultClient',
        }
    }
}
```

**Time:** 20 minutes (same files as original plan)  
**Complexity:** Medium

---

### Task 7: Create Initial Django Apps Structure

Create placeholder apps (same as original plan):
- `apps/accounts/`
- `apps/containers/`
- `apps/configurations/`
- `apps/quotes/`
- `apps/core/`

**Time:** 5 minutes  
**Complexity:** Simple

---

### Task 8: Create Requirements Files

(Same as original plan)

**Files:**
- `backend/requirements/base.txt`
- `backend/requirements/development.txt`
- `backend/requirements/production.txt`

**Additional in base.txt for Docker:**
```txt
# Add netcat for health checks
```

**Time:** 10 minutes  
**Complexity:** Simple

---

### Task 9: Create Frontend Structure Placeholder

#### File: `frontend/package.json` (Minimal)
```json
{
  "name": "ghcontainers-frontend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext js,jsx,ts,tsx",
    "format": "prettier --write \"src/**/*.{js,jsx,ts,tsx,css,md}\""
  },
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.0",
    "typescript": "^5.5.0",
    "vite": "^5.4.0",
    "eslint": "^8.57.0",
    "prettier": "^3.3.0"
  }
}
```

#### File: `frontend/vite.config.ts` (Basic)
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    watch: {
      usePolling: true,
    },
  },
})
```

**Time:** 10 minutes  
**Complexity:** Simple

**Note:** Full frontend setup is Task 1.7-1.11, this is just for Docker testing

---

### Task 10: Create Documentation

#### File: `README.md` (Update)
Add Docker section:

```markdown
## 🐳 Docker Setup (Recommended)

### Prerequisites
- Docker 20.10+
- Docker Compose 2.0+

### Quick Start

1. **Clone and setup environment**
   ```bash
   cd GHContainers
   cp .env.example .env
   # Edit .env if needed
   ```

2. **Build and start all services**
   ```bash
   make build
   make up
   ```

3. **Create Django superuser**
   ```bash
   make createsuperuser
   ```

4. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - Django Admin: http://localhost:8000/admin
   - API Docs: http://localhost:8000/api/docs

### Common Commands

```bash
# View logs
make logs

# Run migrations
make migrate

# Django shell
make shell-backend

# Frontend shell
make shell-frontend

# Run tests
make test

# Stop everything
make down

# Clean and rebuild
make rebuild
```

### Service URLs
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:8000
- **PostgreSQL:** localhost:5432
- **Redis:** localhost:6379
```

**Time:** 15 minutes  
**Complexity:** Simple

---

#### File: `backend/README.md`
```markdown
# GH Containers Backend

Django REST API backend for the GH Containers 3D configurator.

## Docker Setup (Recommended)

See root README.md for Docker setup instructions.

## Manual Setup (Without Docker)

If you need to run without Docker:

### 1. Install PostgreSQL 16
- macOS: `brew install postgresql@16`
- Ubuntu: `sudo apt install postgresql-16`
- Windows: Download from postgresql.org

### 2. Create Database
```bash
createdb ghcontainers_dev
```

### 3. Create Virtual Environment
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

### 4. Install Dependencies
```bash
pip install -r requirements/development.txt
```

### 5. Setup Environment
```bash
cp .env.example .env
# Edit .env with your database credentials
```

### 6. Run Migrations
```bash
python manage.py migrate
```

### 7. Create Superuser
```bash
python manage.py createsuperuser
```

### 8. Run Server
```bash
python manage.py runserver
```

## Project Structure
```
backend/
├── config/          # Django project configuration
├── apps/            # Django applications
├── requirements/    # Python dependencies
├── Dockerfile       # Development container
└── entrypoint.sh    # Container startup script
```

## Available Commands

### With Docker
```bash
make shell-backend   # Django shell
make migrate         # Run migrations
make test            # Run tests
```

### Without Docker
```bash
python manage.py runserver
python manage.py shell
python manage.py migrate
pytest
```
```

**Time:** 10 minutes  
**Complexity:** Simple

---

### Task 11: Create Helper Scripts

#### File: `docker/postgres/init.sql` (Optional)
```sql
-- ============================================================================
-- PostgreSQL Initialization Script
-- Runs on first container startup
-- ============================================================================

-- Create extensions if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Set timezone
SET timezone = 'UTC';

-- You can add any initial SQL setup here
```

**Time:** 5 minutes  
**Complexity:** Simple

---

### Task 12: Verification & Testing

1. **Verify all files created**
   ```bash
   ls -la docker-compose.yml
   ls -la backend/Dockerfile
   ls -la frontend/Dockerfile
   ls -la Makefile
   ```

2. **Copy environment file**
   ```bash
   cp .env.example .env
   ```

3. **Build images**
   ```bash
   make build
   ```

4. **Start services**
   ```bash
   make up
   ```

5. **Check service health**
   ```bash
   make status
   docker-compose ps
   ```

6. **View logs**
   ```bash
   make logs
   ```

7. **Run migrations**
   ```bash
   make migrate
   ```

8. **Create superuser**
   ```bash
   make createsuperuser
   ```

9. **Access services**
   - Backend: http://localhost:8000
   - Frontend: http://localhost:5173
   - Admin: http://localhost:8000/admin

**Time:** 30 minutes  
**Complexity:** Medium

---

## 📦 Files Created Summary

| File | Purpose | Lines | Time |
|------|---------|-------|------|
| `.env.example` | Environment variables | ~40 | 10min |
| `.dockerignore` | Root docker ignores | ~30 | 5min |
| `docker-compose.yml` | Service orchestration | ~150 | 30min |
| `Makefile` | Helper commands | ~100 | 15min |
| `backend/Dockerfile` | Django dev image | ~40 | 15min |
| `backend/Dockerfile.prod` | Django prod image | ~50 | 10min |
| `backend/.dockerignore` | Backend ignores | ~30 | 5min |
| `backend/entrypoint.sh` | Startup script | ~40 | 10min |
| `backend/config/settings/base.py` | Django settings | ~180 | 20min |
| `backend/config/settings/development.py` | Dev settings | ~35 | 5min |
| `backend/config/settings/production.py` | Prod settings | ~60 | 5min |
| `backend/config/settings/__init__.py` | Settings init | ~15 | 2min |
| `backend/config/urls.py` | URL routing | ~25 | 5min |
| `backend/manage.py` | Django CLI | ~25 | 2min |
| `backend/requirements/base.txt` | Core deps | ~20 | 5min |
| `backend/requirements/development.txt` | Dev deps | ~10 | 2min |
| `backend/requirements/production.txt` | Prod deps | ~5 | 2min |
| `backend/README.md` | Backend docs | ~100 | 10min |
| `frontend/Dockerfile` | React dev image | ~25 | 10min |
| `frontend/Dockerfile.prod` | React prod image | ~30 | 10min |
| `frontend/.dockerignore` | Frontend ignores | ~25 | 5min |
| `frontend/package.json` | Node dependencies | ~30 | 5min |
| `frontend/vite.config.ts` | Vite config | ~15 | 5min |
| `docker/postgres/init.sql` | DB initialization | ~10 | 5min |
| Root `README.md` (update) | Docker section | +50 | 15min |

**Total: 24 files, ~1,150 lines, ~3 hours**

---

## ✅ Validation Checklist

Before marking complete, verify:

- [ ] All Docker files created
- [ ] `docker-compose.yml` is valid
- [ ] `.env.example` has all required variables
- [ ] Makefile commands work
- [ ] `make build` succeeds
- [ ] `make up` starts all services
- [ ] PostgreSQL is accessible
- [ ] Redis is accessible
- [ ] Backend responds at :8000
- [ ] Frontend responds at :5173
- [ ] Migrations run successfully
- [ ] Superuser can be created
- [ ] Django admin accessible
- [ ] Hot-reload works for backend
- [ ] Hot-reload works for frontend
- [ ] Logs are viewable
- [ ] All health checks passing

---

## 🔄 Updates to Documentation

### CHANGELOG.md
```markdown
## [1.0.0-alpha] - 2025-10-28

### Added
- **Docker Development Environment (Tasks 1.1 + 1.2 + 1.12)** ✅
  - Docker Compose orchestration for all services
  - PostgreSQL 16 database container
  - Redis 7 cache/broker container
  - Django backend with hot-reload
  - React frontend with hot-reload
  - Celery worker for async tasks
  - Makefile with convenient commands
  - Health checks for all services
  - Volume mounts for development
  - Multi-stage production Dockerfiles
```

### spec.md
```markdown
## 15. Implementation Notes

### Docker Development Environment (Completed: 2025-10-28)
- **Services:** Django, PostgreSQL, Redis, React, Celery
- **Orchestration:** Docker Compose with health checks
- **Development:** Hot-reload for backend and frontend
- **Networks:** Isolated Docker network for services
- **Volumes:** Persistent data for DB and Redis
- **Entry:** Automated migrations and static collection
- **Convenience:** Makefile with 20+ helper commands
```

---

## 🎯 Advantages of Docker Approach

### Development Benefits
1. **Zero Installation** - No need to install PostgreSQL, Redis locally
2. **Consistency** - Same environment for all developers
3. **Isolation** - Services don't conflict with system
4. **Easy Reset** - `make rebuild` to start fresh
5. **Hot Reload** - Changes reflect immediately
6. **Multi-Service** - All services start with one command

### Production Benefits
1. **Parity** - Dev/prod use same images
2. **Scalability** - Easy to add workers
3. **Portability** - Deploy anywhere
4. **CI/CD Ready** - Docker builds in pipelines

### Time Savings
- No database installation (15 min saved)
- No Redis installation (10 min saved)
- No virtual environment setup (5 min saved)
- No dependency conflicts (1 hour saved)
- **Total: ~1.5 hours saved on setup**

---

## ⚠️ Known Considerations

### Docker-Specific
1. **First Build** - Takes 5-10 minutes to download images
2. **Disk Space** - ~2GB for all images and volumes
3. **Performance** - Slightly slower on macOS (Docker Desktop)
4. **Permissions** - May need `sudo` on Linux

### Development
1. **Hot Reload** - Works but may be slower than native
2. **IDE Integration** - May need Docker extension
3. **Debugging** - Remote debugging setup needed

### Solutions
- Use Docker BuildKit for faster builds
- Regular `docker system prune` to free space
- Use Docker Desktop on macOS
- Configure IDE Docker extensions

---

## 💬 Questions for User

Before implementation:

1. **Docker Installed?** Do you have Docker Desktop installed?
2. **Docker Version?** Run `docker --version` and `docker-compose --version`
3. **Disk Space?** Do you have at least 5GB free?
4. **Approach Confirmed?** Happy with this Docker-first approach?
5. **Environment Variables?** Any specific values for .env?

---

## 🚀 Next Steps After Completion

Once Docker environment is running:

1. ✅ **Tasks 1.1, 1.2, 1.12 Complete**
2. **Task 1.3:** DRF configuration (already included in Docker setup)
3. **Task 1.4:** Create database models
4. **Task 1.5:** Create serializers
5. **Task 1.6:** Setup Django admin

All remaining tasks can now be developed inside Docker containers!

---

## ✅ Approval Checklist

- [ ] User has Docker installed
- [ ] User reviewed Docker approach
- [ ] All questions answered
- [ ] Ready to proceed
- [ ] Time estimate OK (3 hours)
- [ ] Disk space available

---

**Status:** 📝 Awaiting Approval  
**Combined Tasks:** 1.1 + 1.2 + 1.12  
**Time Saved:** ~1.5 hours (no local installs)  
**Total Time:** 3 hours

---

