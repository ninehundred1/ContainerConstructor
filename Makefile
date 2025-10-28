# ============================================================================
# GH Containers - Development Makefile
# Convenient commands for Docker operations
# ============================================================================

.PHONY: help build up down restart logs shell-backend shell-frontend db-shell migrate makemigrations createsuperuser test clean

# Colors for output
BLUE := \033[0;34m
GREEN := \033[0;32m
RESET := \033[0m

# Default target
help:
	@echo "$(BLUE)GH Containers - Available Commands:$(RESET)"
	@echo "===================================="
	@echo "  $(GREEN)make build$(RESET)          - Build all Docker images"
	@echo "  $(GREEN)make up$(RESET)             - Start all services"
	@echo "  $(GREEN)make up-logs$(RESET)        - Start services with logs"
	@echo "  $(GREEN)make down$(RESET)           - Stop all services"
	@echo "  $(GREEN)make restart$(RESET)        - Restart all services"
	@echo "  $(GREEN)make logs$(RESET)           - View logs from all services"
	@echo "  $(GREEN)make logs-backend$(RESET)   - View Django logs"
	@echo "  $(GREEN)make logs-frontend$(RESET)  - View React logs"
	@echo "  $(GREEN)make logs-db$(RESET)        - View PostgreSQL logs"
	@echo "  $(GREEN)make shell-backend$(RESET)  - Open Django shell"
	@echo "  $(GREEN)make shell-frontend$(RESET) - Open frontend shell"
	@echo "  $(GREEN)make db-shell$(RESET)       - Open PostgreSQL shell"
	@echo "  $(GREEN)make migrate$(RESET)        - Run Django migrations"
	@echo "  $(GREEN)make makemigrations$(RESET) - Create Django migrations"
	@echo "  $(GREEN)make createsuperuser$(RESET)- Create Django superuser"
	@echo "  $(GREEN)make test$(RESET)           - Run backend tests"
	@echo "  $(GREEN)make test-coverage$(RESET)  - Run tests with coverage"
	@echo "  $(GREEN)make lint-backend$(RESET)   - Lint backend code"
	@echo "  $(GREEN)make format-backend$(RESET) - Format backend code"
	@echo "  $(GREEN)make clean$(RESET)          - Remove containers and volumes"
	@echo "  $(GREEN)make rebuild$(RESET)        - Clean, build, and start"
	@echo "  $(GREEN)make status$(RESET)         - Show service status"

# Build all images
build:
	@echo "$(BLUE)Building Docker images...$(RESET)"
	docker-compose build

# Start all services
up:
	@echo "$(BLUE)Starting all services...$(RESET)"
	docker-compose up -d
	@echo "$(GREEN)Services started!$(RESET)"
	@echo "Frontend: http://localhost:5173"
	@echo "Backend:  http://localhost:8000"
	@echo "Admin:    http://localhost:8000/admin"

# Start with logs
up-logs:
	@echo "$(BLUE)Starting services with logs...$(RESET)"
	docker-compose up

# Stop all services
down:
	@echo "$(BLUE)Stopping all services...$(RESET)"
	docker-compose down

# Restart all services
restart:
	@echo "$(BLUE)Restarting services...$(RESET)"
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

logs-redis:
	docker-compose logs -f redis

logs-celery:
	docker-compose logs -f celery

# Backend shell (Django)
shell-backend:
	docker-compose exec backend python manage.py shell

# Backend bash
bash-backend:
	docker-compose exec backend bash

# Frontend shell
shell-frontend:
	docker-compose exec frontend sh

# Database shell
db-shell:
	docker-compose exec db psql -U $${POSTGRES_USER:-ghcontainers_user} -d $${POSTGRES_DB:-ghcontainers_dev}

# Django migrations
migrate:
	@echo "$(BLUE)Running migrations...$(RESET)"
	docker-compose exec backend python manage.py migrate

makemigrations:
	@echo "$(BLUE)Creating migrations...$(RESET)"
	docker-compose exec backend python manage.py makemigrations

showmigrations:
	docker-compose exec backend python manage.py showmigrations

# Create superuser
createsuperuser:
	docker-compose exec backend python manage.py createsuperuser

# Run tests
test:
	@echo "$(BLUE)Running tests...$(RESET)"
	docker-compose exec backend pytest

test-coverage:
	@echo "$(BLUE)Running tests with coverage...$(RESET)"
	docker-compose exec backend pytest --cov --cov-report=html

# Linting and formatting
lint-backend:
	@echo "$(BLUE)Linting backend code...$(RESET)"
	docker-compose exec backend ruff check .

format-backend:
	@echo "$(BLUE)Formatting backend code...$(RESET)"
	docker-compose exec backend black .

# Frontend commands
install-frontend:
	@echo "$(BLUE)Installing frontend dependencies...$(RESET)"
	docker-compose exec frontend pnpm install

lint-frontend:
	docker-compose exec frontend pnpm lint

# Clean up
clean:
	@echo "$(BLUE)Cleaning up containers and volumes...$(RESET)"
	docker-compose down -v --remove-orphans
	@echo "$(GREEN)Cleanup complete!$(RESET)"

# Rebuild everything
rebuild: clean build up
	@echo "$(GREEN)Rebuild complete!$(RESET)"

# Show service status
status:
	@echo "$(BLUE)Service Status:$(RESET)"
	@docker-compose ps

# Django management commands
collectstatic:
	docker-compose exec backend python manage.py collectstatic --noinput

# Database commands
db-reset:
	@echo "$(BLUE)Resetting database...$(RESET)"
	docker-compose down -v
	docker-compose up -d db redis
	@sleep 5
	docker-compose up -d backend
	@echo "$(GREEN)Database reset complete!$(RESET)"

# View environment
env:
	@echo "$(BLUE)Current environment:$(RESET)"
	@docker-compose exec backend python -c "import os; print('DJANGO_SETTINGS_MODULE:', os.getenv('DJANGO_SETTINGS_MODULE'))"
	@docker-compose exec backend python -c "from django.conf import settings; print('DEBUG:', settings.DEBUG)"
