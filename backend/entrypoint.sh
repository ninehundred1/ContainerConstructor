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

# Create migrations if needed
echo "Creating migrations..."
python manage.py makemigrations --noinput || true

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
