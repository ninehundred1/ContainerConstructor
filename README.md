# 3D Container Configurator

A web application for designing and visualizing custom shipping container configurations in real-time 3D. Built for commercial use cases such as pop-up bars, food markets, outdoor events, retail spaces, and exhibitions.

Users can place, rotate, and customize containers in a 3D scene, apply colors and interior styles, add furniture and accessories, and submit their designs for pricing quotes.

![Landing page](screenshots/sh0.png)

![3D Configurator with live pricing](screenshots/Sh1.png)

![Saved builds overview](screenshots/sh2.png)

![Admin submissions dashboard](screenshots/sh3.png)

## Features

- Interactive 3D scene built with Three.js and React Three Fiber
- Place, rotate, and stack shipping containers with transform controls and collision detection
- Category-based item browser (Containers, Furniture, Stairs & Access, Decorations)
- Color and interior style customization applied in real-time
- Environment presets with PBR ground textures and HDRI lighting (Beachside, Park & Garden, Night City, Studio White)
- Preset layouts for quick-start configurations
- Live pricing calculation with itemized cost breakdowns
- Save, load, and share configurations
- Submit configurations for admin review and quote generation
- Admin panel for managing submissions, updating statuses, and handling inventory
- JWT-based authentication with user accounts

## Tech Stack

**Frontend:** React 18, TypeScript, Vite, Three.js / React Three Fiber, Zustand, Tailwind CSS, React Router, TanStack Query, React Hook Form + Zod

**Backend:** Django 5.1, Django REST Framework, PostgreSQL 16, Redis 7, JWT authentication (simplejwt), drf-spectacular (API docs)

**Infrastructure:** Docker, Docker Compose

## Getting Started

### Prerequisites

- Docker and Docker Compose
- Git

### Setup

1. Clone the repository:

```bash
git clone <repo-url>
cd GHContainers
```

2. Copy the example environment file and adjust as needed:

```bash
cp .env.example .env
```

3. Start the application:

```bash
docker compose up -d
```

4. Run migrations and seed the database:

```bash
docker compose exec -T backend python manage.py migrate
docker compose exec -T backend python seed_data.py
```

5. Create a superuser:

```bash
docker compose exec -it backend python manage.py createsuperuser
```

6. Access the application:

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- Admin panel: http://localhost:8000/admin
- API docs: http://localhost:8000/api/docs/

### Makefile Commands

A Makefile is included for common operations:

```
make build          # Build Docker images
make up             # Start services
make down           # Stop services
make migrate        # Run database migrations
make test           # Run tests
make lint-backend   # Lint backend code
make db-reset       # Reset the database
make rebuild        # Full clean rebuild
```

## Project Structure

```
GHContainers/
├── backend/
│   ├── apps/
│   │   ├── accounts/        # User authentication and profiles
│   │   ├── configurations/  # Saved configurations and presets
│   │   ├── containers/      # Container types, props, colors, environments
│   │   ├── core/            # Shared utilities
│   │   └── quotes/          # Quote generation and status tracking
│   ├── config/
│   │   └── settings/        # Django settings (base, development, production)
│   ├── requirements/        # Python dependencies (base, dev, production)
│   ├── entrypoint.sh        # Container startup script
│   └── seed_data.py         # Database seeding
├── frontend/
│   ├── src/
│   │   ├── components/      # React components (Scene, UI panels, modals)
│   │   ├── pages/           # Configurator, YourBuilds, Admin views
│   │   ├── stores/          # Zustand state management
│   │   ├── services/        # API client (Axios)
│   │   └── types/           # TypeScript type definitions
│   └── public/
│       ├── models/          # GLTF 3D models and textures
│       └── textures/        # PBR ground textures and HDRIs
├── docker/
│   └── postgres/
│       └── init.sql         # PostgreSQL initialization
├── docker-compose.yml
├── Makefile
└── DEPLOYMENT.md
```

## Configuration Workflow

1. Open the configurator and start from a preset or build from scratch
2. Add containers, furniture, stairs, and decorations from the item browser
3. Position and rotate items in the 3D scene
4. Customize colors and interior styles
5. Select an environment preset for the scene backdrop
6. Save the configuration
7. Submit for review with comments and rental dates
8. Admin reviews the submission and generates a pricing quote

## Deployment

The application can be deployed to any server that supports Docker. See [DEPLOYMENT.md](DEPLOYMENT.md) for a detailed guide using AWS Lightsail.

Minimum requirements: 2GB RAM, 2 CPUs, 20GB storage.

## License

MIT
