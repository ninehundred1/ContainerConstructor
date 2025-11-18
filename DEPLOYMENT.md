# Qbig - Deployment Guide

This document provides comprehensive deployment instructions for the Qbig 3D container configurator application.

---

## Table of Contents

1. [Overview](#overview)
2. [Local Development Deployment](#local-development-deployment)
3. [AWS Lightsail Production Deployment](#aws-lightsail-production-deployment)
4. [Environment Configuration](#environment-configuration)
5. [Database Management](#database-management)
6. [Static Files & Media](#static-files--media)
7. [Monitoring & Maintenance](#monitoring--maintenance)
8. [Troubleshooting](#troubleshooting)

---

## Overview

### Architecture

The application consists of four main services orchestrated via Docker Compose:

1. **Frontend** - React + Vite (Port 5173)
2. **Backend** - Django + DRF (Port 8000)
3. **Database** - PostgreSQL 16 (Port 5432)
4. **Cache** - Redis 7 (Port 6379)

### Technology Stack

- **Backend:** Django 5.1, Django REST Framework, PostgreSQL, Redis
- **Frontend:** React 18, TypeScript, Vite, Zustand, React Three Fiber
- **DevOps:** Docker, Docker Compose, Git (GitLab)
- **Cloud:** AWS Lightsail (Ubuntu 24.04 LTS)

---

## Local Development Deployment

### Prerequisites

- Docker Engine 20.10+
- Docker Compose v2.0+
- Git
- 4GB RAM minimum
- 10GB free disk space

### Step-by-Step Instructions

#### 1. Clone Repository

```bash
git clone https://gitlab.com/stephmey/qbig.git
cd qbig
```

#### 2. Create Environment File

Create `.env` in the project root:

```bash
cat > .env << 'EOF'
# Django
DJANGO_SECRET_KEY=dev-secret-key-change-in-production
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
DJANGO_SETTINGS_MODULE=config.settings

# Database
POSTGRES_DB=ghcontainers
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_HOST=db
POSTGRES_PORT=5432

# Redis
REDIS_URL=redis://redis:6379/0
CELERY_BROKER_URL=redis://redis:6379/0
CELERY_RESULT_BACKEND=redis://redis:6379/0

# Frontend
VITE_API_BASE_URL=http://localhost:8000
VITE_CDN_URL=http://localhost:8000

# CORS
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
PYTHONUNBUFFERED=1
WATCHFILES_FORCE_POLLING=true
EOF
```

#### 3. Build and Start Services

```bash
# Build images and start all services
docker compose up -d

# View logs (optional)
docker compose logs -f
```

**Build Time:** 5-8 minutes on first run (downloads base images, installs dependencies)

#### 4. Initialize Database

```bash
# Run migrations
docker compose exec backend python manage.py migrate

# Seed initial data (container types, colors, environments)
docker compose exec backend python seed_data.py
```

#### 5. Create Admin User

```bash
# Interactive superuser creation
docker compose exec -it backend python manage.py createsuperuser

# Or non-interactive
docker compose exec backend python manage.py shell << 'PYEOF'
from django.contrib.auth import get_user_model
User = get_user_model()
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
PYEOF
```

#### 6. Collect Static Files (if needed)

```bash
docker compose exec backend python manage.py collectstatic --noinput
```

#### 7. Access Application

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:8000
- **Admin Panel:** http://localhost:8000/admin
- **API Docs:** http://localhost:8000/api/docs/

### Development Commands

```bash
# View logs
docker compose logs -f [service_name]

# Restart a service
docker compose restart [service_name]

# Stop all services
docker compose down

# Stop and remove volumes (clean slate)
docker compose down -v

# Execute commands in backend
docker compose exec backend python manage.py [command]

# Execute commands in frontend
docker compose exec frontend npm run [script]

# Access database shell
docker compose exec db psql -U postgres -d ghcontainers

# Access Redis CLI
docker compose exec redis redis-cli
```

---

## AWS Lightsail Production Deployment

### Prerequisites

- AWS Account with Lightsail access
- AWS CLI configured with credentials
- SSH key pair for instance access
- Domain name (optional, can use public IP)

### Instance Requirements

**Minimum Specifications:**
- Instance Type: `small_3_0` (2GB RAM, 2 CPUs) - $12/month
- OS: Ubuntu 24.04 LTS
- Storage: 20GB minimum
- Open Ports: 22 (SSH), 8000 (backend), 5173 (frontend)

**Note:** The `micro_3_0` instance (1GB RAM) causes out-of-memory errors during Docker builds.

### Step-by-Step Deployment

#### 1. Create Lightsail Instance

Using AWS CLI:

```bash
# Set your AWS profile
export AWS_PROFILE=your-profile-name

# Create SSH key pair (if needed)
aws lightsail import-key-pair \
  --key-pair-name qbig-key \
  --public-key-base64 "$(cat ~/.ssh/id_rsa.pub | base64)" \
  --region us-east-1

# Create instance
aws lightsail create-instances \
  --instance-names qbig-prod \
  --availability-zone us-east-1a \
  --blueprint-id ubuntu_24_04 \
  --bundle-id small_3_0 \
  --key-pair-name qbig-key \
  --region us-east-1

# Wait for instance to be running (takes ~2 minutes)
aws lightsail get-instance-state \
  --instance-name qbig-prod \
  --region us-east-1

# Get public IP
aws lightsail get-instance \
  --instance-name qbig-prod \
  --region us-east-1 \
  --query 'instance.publicIpAddress' \
  --output text
```

#### 2. Configure Firewall Rules

```bash
# Open backend port (8000)
aws lightsail open-instance-public-ports \
  --instance-name qbig-prod \
  --port-info fromPort=8000,toPort=8000,protocol=TCP \
  --region us-east-1

# Open frontend port (5173)
aws lightsail open-instance-public-ports \
  --instance-name qbig-prod \
  --port-info fromPort=5173,toPort=5173,protocol=TCP \
  --region us-east-1
```

#### 3. SSH into Instance and Install Dependencies

```bash
# SSH into instance (replace with your IP)
ssh -i ~/.ssh/id_rsa ubuntu@YOUR_IP_ADDRESS

# Update system packages
sudo apt-get update
sudo apt-get upgrade -y

# Install Docker
sudo apt-get install -y docker.io docker-compose-v2 git

# Add ubuntu user to docker group
sudo usermod -aG docker ubuntu

# Log out and back in for group changes to take effect
exit
ssh -i ~/.ssh/id_rsa ubuntu@YOUR_IP_ADDRESS
```

#### 4. Clone Repository

```bash
git clone https://gitlab.com/stephmey/qbig.git
cd qbig
```

#### 5. Create Production Environment File

```bash
# Generate secure secrets
SECRET_KEY=$(openssl rand -hex 32)
DB_PASSWORD=$(openssl rand -hex 16)

# Replace YOUR_IP with actual instance IP
cat > .env << EOF
DJANGO_SECRET_KEY=$SECRET_KEY
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=YOUR_IP,localhost,127.0.0.1
DJANGO_SETTINGS_MODULE=config.settings

POSTGRES_DB=ghcontainers
POSTGRES_USER=postgres
POSTGRES_PASSWORD=$DB_PASSWORD
POSTGRES_HOST=db
POSTGRES_PORT=5432

REDIS_URL=redis://redis:6379/0
CELERY_BROKER_URL=redis://redis:6379/0
CELERY_RESULT_BACKEND=redis://redis:6379/0

VITE_API_BASE_URL=http://YOUR_IP:8000
VITE_CDN_URL=http://YOUR_IP:8000

CORS_ALLOWED_ORIGINS=http://YOUR_IP:5173,http://YOUR_IP:3000,http://localhost:5173
PYTHONUNBUFFERED=1
WATCHFILES_FORCE_POLLING=true
EOF
```

**Important:** Replace `YOUR_IP` with your actual Lightsail instance IP address.

#### 6. Build and Deploy

```bash
# Build and start all services (takes 5-10 minutes)
docker compose up -d

# Monitor build progress
docker compose logs -f
```

**Build Times:**
- Backend image: 2-3 minutes
- Frontend image: 3-5 minutes
- Total deployment: 5-10 minutes

#### 7. Initialize Production Database

```bash
# Wait for services to be healthy
sleep 30

# Run migrations
docker compose exec -T backend python manage.py migrate

# Seed database with initial data
docker compose exec -T backend python seed_data.py

# Create admin superuser
docker compose exec -T backend python manage.py shell << 'PYEOF'
from django.contrib.auth import get_user_model
User = get_user_model()
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@qbig.com', 'admin123')
    print('Superuser created: admin / admin123')
PYEOF
```

#### 8. Verify Deployment

```bash
# Check all services are running
docker compose ps

# Test backend
curl http://localhost:8000/

# Test frontend
curl http://localhost:5173/
```

Access the application:
- Frontend: `http://YOUR_IP:5173`
- Backend: `http://YOUR_IP:8000`
- Admin: `http://YOUR_IP:8000/admin`

---

## Environment Configuration

### Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DJANGO_SECRET_KEY` | Cryptographically secure random string | `openssl rand -hex 32` |
| `DJANGO_DEBUG` | Enable debug mode (True/False) | `True` for dev, `False` for prod |
| `DJANGO_ALLOWED_HOSTS` | Comma-separated allowed hosts | `example.com,www.example.com` |
| `DJANGO_SETTINGS_MODULE` | Django settings module | `config.settings` |
| `POSTGRES_DB` | PostgreSQL database name | `ghcontainers` |
| `POSTGRES_USER` | PostgreSQL username | `postgres` |
| `POSTGRES_PASSWORD` | PostgreSQL password | `openssl rand -hex 16` |
| `POSTGRES_HOST` | PostgreSQL host | `db` (Docker service name) |
| `VITE_API_BASE_URL` | Backend API URL for frontend | `http://localhost:8000` |
| `VITE_CDN_URL` | CDN/media files URL | `http://localhost:8000` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated CORS origins | `http://localhost:5173` |

### Environment-Specific Configurations

**Development:**
- `DJANGO_DEBUG=True`
- `DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1`
- Simple passwords acceptable
- CORS allows localhost origins

**Production:**
- `DJANGO_DEBUG=False` (after testing with True)
- `DJANGO_ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com,YOUR_IP`
- Strong, randomly generated secrets
- CORS restricted to production frontend URL
- Consider adding Whitenoise or nginx for static files with DEBUG=False

---

## Database Management

### Backup Database

```bash
# Create backup
docker compose exec db pg_dump -U postgres ghcontainers > backup_$(date +%Y%m%d_%H%M%S).sql

# Or with compression
docker compose exec db pg_dump -U postgres ghcontainers | gzip > backup_$(date +%Y%m%d_%H%M%S).sql.gz
```

### Restore Database

```bash
# Restore from backup
cat backup_20251118_120000.sql | docker compose exec -T db psql -U postgres -d ghcontainers

# Or from compressed backup
gunzip -c backup_20251118_120000.sql.gz | docker compose exec -T db psql -U postgres -d ghcontainers
```

### Reset Database

```bash
# Stop services
docker compose down

# Remove database volume
docker volume rm qbig_postgres_data

# Restart and re-initialize
docker compose up -d
docker compose exec backend python manage.py migrate
docker compose exec backend python seed_data.py
```

### Database Console Access

```bash
# PostgreSQL shell
docker compose exec db psql -U postgres -d ghcontainers

# Common queries
\dt                          # List tables
\d+ containers_containertype # Describe table
SELECT * FROM auth_user;     # Query users
\q                           # Quit
```

---

## Static Files & Media

### Static Files Configuration

Django static files are served via:
- **Development (DEBUG=True):** Django's staticfiles app with `staticfiles_urlpatterns()`
- **Production (DEBUG=False):** Requires nginx or Whitenoise

**Paths:**
- Source files: `backend/static/`
- Collected files: `backend/staticfiles/`
- URL path: `/static/`

### Collect Static Files

```bash
# Collect all static files to STATIC_ROOT
docker compose exec backend python manage.py collectstatic --noinput
```

### Media Files

User-uploaded files (future feature):
- Path: `backend/media/`
- URL: `/media/`
- Served via Django in development, nginx in production

---

## Monitoring & Maintenance

### View Logs

```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f backend
docker compose logs -f frontend

# Last 100 lines
docker compose logs --tail=100 backend
```

### Check Service Health

```bash
# List running containers
docker compose ps

# Check resource usage
docker stats

# Check disk usage
docker system df
```

### Update Deployment

```bash
# Pull latest code
git pull origin main

# Rebuild and restart services
docker compose down
docker compose up -d --build

# Run any new migrations
docker compose exec backend python manage.py migrate
```

### Restart Services

```bash
# Restart all services
docker compose restart

# Restart specific service
docker compose restart backend

# Full restart (down + up)
docker compose down
docker compose up -d
```

---

## Troubleshooting

### Static Files Not Loading

**Symptom:** 404 errors for `/static/images/qbig_logo.png`

**Solution:**
```bash
# Ensure DEBUG=True for demo
grep DJANGO_DEBUG .env

# Restart backend to reload .env
docker compose down
docker compose up -d

# Verify static files exist
docker compose exec backend ls -la /app/static/images/
docker compose exec backend ls -la /app/staticfiles/images/
```

### Out of Memory During Build

**Symptom:** Docker build fails with "Killed" or exits unexpectedly

**Solution:**
- Upgrade to minimum 2GB RAM instance (small_3_0 or higher)
- The micro_3_0 (1GB RAM) instance is insufficient

### Database Connection Errors

**Symptom:** `could not connect to server: Connection refused`

**Solution:**
```bash
# Check database is running
docker compose ps db

# Check database logs
docker compose logs db

# Wait for database to be ready
docker compose exec db pg_isready -U postgres
```

### Container Exits Immediately

**Symptom:** Backend or frontend container stops right after starting

**Solution:**
```bash
# Check logs for errors
docker compose logs backend
docker compose logs frontend

# Common issues:
# - Missing DJANGO_SETTINGS_MODULE
# - Invalid environment variables
# - Port conflicts
```

### Environment Variables Not Loading

**Symptom:** Settings use default values instead of .env values

**Solution:**
```bash
# Full restart to reload .env
docker compose down
docker compose up -d

# Verify environment inside container
docker compose exec backend env | grep DJANGO
```

### Port Already in Use

**Symptom:** `Error starting userland proxy: listen tcp 0.0.0.0:8000: bind: address already in use`

**Solution:**
```bash
# Find process using port
sudo lsof -i :8000
sudo lsof -i :5173

# Kill process or change port in docker-compose.yml
```

---

## Deleting AWS Lightsail Instance

To stop incurring charges:

```bash
# Delete instance
aws lightsail delete-instance \
  --instance-name qbig-prod \
  --region us-east-1

# Verify deletion
aws lightsail get-instances --region us-east-1
```

**Note:** Billing stops immediately upon deletion. Hourly charges for small_3_0 are ~$0.016/hour.

---

## Additional Resources

- **Repository:** https://gitlab.com/stephmey/qbig
- **Django Docs:** https://docs.djangoproject.com/
- **Docker Compose Docs:** https://docs.docker.com/compose/
- **AWS Lightsail Docs:** https://docs.aws.amazon.com/lightsail/

---

**Last Updated:** 2025-11-18
