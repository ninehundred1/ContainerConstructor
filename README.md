# Qbig - 3D Container Configurator

A modern 3D web application for designing and visualizing custom shipping container configurations.

## Features

- Real-time 3D visualization with React Three Fiber
- Interactive container placement and rotation
- Multiple environment presets (Beachside, Park & Garden, Night City, Studio White)
- PBR ground textures with realistic lighting
- Live pricing calculation
- Save and share configurations
- Category-based item browser (Containers, Furniture, Stairs & Access, Decorations)

## Tech Stack

- **Backend:** Django 5.1, Django REST Framework, PostgreSQL
- **Frontend:** React 18, TypeScript, Vite, Zustand
- **3D:** Three.js, React Three Fiber, GLTF models
- **Infrastructure:** Docker, Docker Compose

## Getting Started

### Prerequisites

- Docker & Docker Compose
- Git

### Installation

1. Clone the repository:
```bash
git clone https://gitlab.com/stephmey/qbig.git
cd qbig
```

2. Create `.env` file in the root directory:
```bash
# Django
DJANGO_SECRET_KEY=your-secret-key-here
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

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
```

3. Start the application:
```bash
docker compose up -d
```

4. Run migrations and seed data:
```bash
docker exec ghcontainers_backend python manage.py migrate
docker exec ghcontainers_backend python manage.py seed_data
```

5. Create a superuser:
```bash
docker exec -it ghcontainers_backend python manage.py createsuperuser
```

6. Access the application:
- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- Admin: http://localhost:8000/admin

## Project Structure

```
qbig/
├── backend/          # Django application
│   ├── apps/         # Django apps
│   ├── templates/    # Django templates
│   └── static/       # Static assets
├── frontend/         # React application
│   ├── src/          # Source code
│   └── public/       # Public assets (models, textures)
└── docker-compose.yml
```

## License

MIT
