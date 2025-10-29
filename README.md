# GH Containers - 3D Container Configurator

![Version](https://img.shields.io/badge/version-1.0.0--alpha-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Django](https://img.shields.io/badge/Django-5.1-darkgreen)
![React](https://img.shields.io/badge/React-18.3-blue)
![Three.js](https://img.shields.io/badge/Three.js-R3F-black)

A modern, interactive 3D web application that allows customers to design and visualize custom shipping container configurations for commercial use. Built with Django, React, and React Three Fiber.

---

## 🎯 Overview

GH Containers enables users to:
- **Design** custom container layouts with an intuitive 3D interface
- **Customize** container types (bars, lounges, food stands, info booths)
- **Visualize** configurations in real-time with photorealistic 3D rendering
- **Stack** containers vertically with intelligent collision detection
- **Configure** colors, interior styles, and environmental settings
- **Save & Share** designs with others
- **Request Quotes** directly from configurations

Perfect for event organizers, business owners, venue managers, and architects planning pop-up spaces, food markets, outdoor events, or retail experiences.

---

## ✨ Features

### Core Functionality
- 🎨 **Real-time 3D Configurator** - WebGL-based interactive container builder
- 🖱️ **Transform Controls** - Professional 3D gizmos for precise positioning and rotation
- 📦 **Item Categories** - Browse containers, stairs, decorations, and furniture by category
- 🎭 **Material Customization** - Real-time color and texture changes
- 🌍 **Environment Presets** - Multiple background settings (urban, park, beach, etc.)
- 📋 **Layout Presets** - Pre-configured container arrangements (L-shape, grid, staircase)
- 💰 **Live Pricing** - Real-time cost calculation with itemized breakdown
- 💾 **Configuration Management** - Save, load, and share designs
- 📱 **Collapsible UI** - Space-efficient interface with expandable sections
- 👨‍💼 **Admin Panel** - Manage inventory, quotes, presets, and promote user configurations

### Technical Highlights
- **Performance**: 60 FPS on desktop, 30+ FPS on mobile
- **Browser Support**: Chrome 90+, Safari 14+, Firefox 88+, Edge 90+
- **Mobile Support**: iOS 14+, Android 10+
- **Responsive Design**: Works seamlessly on all screen sizes

---

## 🏗️ Architecture

### Tech Stack

#### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Three Fiber** - 3D rendering
- **Zustand** - State management
- **TailwindCSS** - Styling
- **React Query** - Server state

#### Backend
- **Django 5.1** - Web framework
- **Django REST Framework** - API
- **PostgreSQL 16** - Database
- **Django-Q2** - Task queue
- **Redis** - Cache & broker

#### Infrastructure
- **Vercel** - Frontend hosting
- **Railway** - Backend hosting
- **Cloudflare R2** - Asset CDN
- **Docker** - Containerization

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.12+**
- **Node.js 18+** and **pnpm 8+**
- **PostgreSQL 16+**
- **Redis 7+** (optional for development)
- **Docker & Docker Compose** (optional, recommended)

### Quick Start (Docker)

The fastest way to get started:

```bash
# Clone the repository
git clone https://github.com/yourusername/ghcontainers.git
cd ghcontainers

# Start all services with Docker Compose
docker-compose up -d

# Seed database with sample data
docker compose exec backend python backend/seed_data.py

# Frontend will be available at http://localhost:5173
# Backend API will be available at http://localhost:8000
# Django admin at http://localhost:8000/admin
# Configurator at http://localhost:8000/configurator
```

### Manual Setup

#### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements/development.txt

# Setup environment variables
cp .env.example .env
# Edit .env with your database credentials

# Run migrations
python manage.py migrate

# Create superuser for admin access
python manage.py createsuperuser

# Load sample data (optional)
python manage.py loaddata fixtures/sample_data.json

# Start development server
python manage.py runserver
```

#### 2. Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies (with legacy peer deps for React 18)
npm install --legacy-peer-deps

# Setup environment variables
cp .env.example .env
# Edit .env with your API base URL

# Start development server
npm run dev
```

#### 3. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000/api
- **Django Admin**: http://localhost:8000/admin
- **API Documentation**: http://localhost:8000/api/docs

---

## 📖 Usage Guide

### For End Users

#### 1. **Add Containers**
- Click a container type button in the side panel
- Choose from: Bar, Lounge, Food Stand, or Info Booth
- Container appears in the 3D scene at y=1.3

#### 2. **Transform Containers**
- Click a container to select it (highlighted with emissive glow)
- Use **Move** mode to drag containers in 3D space (arrow gizmos)
- Use **Rotate** mode to spin containers (arc gizmos)
- Free 3D positioning - no ground snap constraint
- OrbitControls auto-disable while dragging

#### 3. **Customize Colors**
- Select a container
- Click color swatches in the side panel
- Colors apply immediately with independent materials
- Each container preserves its color when selected/deselected

#### 5. **Choose Interior Style**
- Select a container
- Open "Interior" tab
- Browse available interior designs
- Select to apply

#### 6. **Change Environment**
- Choose from environment presets
- Available: City, Sunset (Park), Forest (Beach), Dawn (Studio), Night
- Custom lighting with directional lights (no HDRI)
- Ground colors and sky gradients change per environment

#### 7. **Photo Mode**
- Click "Photo Mode" button (top right)
- Fixed camera angle and enhanced tone mapping
- Transform controls hide for clean screenshots
- Exit photo mode to resume editing

#### 7. **Save Configuration**
- Click "Save" button
- Login required (or create account)
- Give your configuration a name
- Access from "My Designs" later

#### 8. **Request a Quote**
- Complete your configuration
- Click "Request Quote"
- Fill in event details (date, location, duration)
- Submit for pricing review
- Receive email confirmation

#### 9. **Share Configuration**
- Click "Share" button
- Copy shareable link
- Anyone with link can view (read-only)

### For Administrators

#### Managing Container Types
1. Access Django admin: http://localhost:8000/admin
2. Navigate to "Container Types"
3. Add/edit types with pricing, models, thumbnails
4. Upload GLB 3D models to CDN
5. Associate available colors and interiors

#### Managing Quotes
1. View pending quotes in admin dashboard
2. Review configuration details
3. Calculate final pricing
4. Approve or reject with notes
5. Customer receives email notification

#### Monitoring
- Check Sentry for errors
- Review Vercel Analytics for usage
- Monitor API performance in logs

---

## 🛠️ Development

### Project Structure

```
GHContainers/
├── backend/                 # Django backend
│   ├── config/             # Django settings
│   ├── apps/
│   │   ├── accounts/       # User management
│   │   ├── containers/     # Container models
│   │   ├── configurations/ # Saved configs
│   │   └── quotes/         # Quote system
│   ├── requirements/       # Python dependencies
│   └── manage.py
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── 3d/        # Three.js components
│   │   │   ├── ui/        # UI components
│   │   │   └── layout/    # Layout components
│   │   ├── hooks/         # Custom hooks
│   │   ├── store/         # Zustand state
│   │   ├── services/      # API services
│   │   ├── utils/         # Utilities
│   │   └── types/         # TypeScript types
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
├── docker-compose.yml
├── spec.md                # Technical specification
├── TODO.md               # Implementation roadmap
└── README.md             # This file
```

### Available Scripts

#### Backend

```bash
# Run development server
python manage.py runserver

# Run migrations
python manage.py migrate

# Create migrations
python manage.py makemigrations

# Create superuser
python manage.py createsuperuser

# Run tests
pytest

# Run linting
ruff check .

# Format code
black .

# Collect static files
python manage.py collectstatic

# Start Django-Q cluster
python manage.py qcluster
```

#### Frontend

```bash
# Start dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run tests
pnpm test

# Run type checking
pnpm type-check

# Run linting
pnpm lint

# Format code
pnpm format
```

### Database Schema

See [spec.md](./spec.md) for complete database schema documentation.

Key models:
- **ContainerType** - Available container types
- **ColorOption** - Color choices with material properties
- **InteriorStyle** - Interior design options
- **Environment** - Background and lighting presets
- **Configuration** - User-saved designs
- **Quote** - Customer quote requests

### API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/api/docs/
- **ReDoc**: http://localhost:8000/api/redoc/

Key endpoints:
```
GET    /api/container-types/    # List container types
GET    /api/colors/             # List color options
GET    /api/environments/       # List environments
POST   /api/configurations/     # Save configuration
GET    /api/configurations/:id/ # Load configuration
POST   /api/quotes/             # Request quote
```

---

## 🧪 Testing

### Backend Testing

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=apps --cov-report=html

# Run specific test file
pytest apps/containers/tests/test_models.py

# Run with verbose output
pytest -v
```

### Frontend Testing

```bash
# Run all tests
pnpm test

# Run with coverage
pnpm test:coverage

# Run in watch mode
pnpm test:watch

# E2E tests with Playwright
pnpm test:e2e
```

---

## 📦 Deployment

### Production Checklist

- [ ] Set `DEBUG=False` in Django settings
- [ ] Configure production database
- [ ] Setup Redis for production
- [ ] Upload 3D models to CDN
- [ ] Configure environment variables
- [ ] Setup Sentry error tracking
- [ ] Configure email backend
- [ ] Run security checks
- [ ] Setup SSL certificates
- [ ] Configure CORS properly
- [ ] Enable rate limiting
- [ ] Setup backup strategy

### Environment Variables

#### Backend (.env)
```bash
SECRET_KEY=your-secret-key
DEBUG=False
ALLOWED_HOSTS=api.yourdomain.com
DATABASE_URL=postgresql://user:pass@host:5432/dbname
REDIS_URL=redis://localhost:6379/0
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
CORS_ALLOWED_ORIGINS=https://yourdomain.com
```

#### Frontend (.env)
```bash
VITE_API_BASE_URL=https://api.yourdomain.com
VITE_CDN_URL=https://cdn.yourdomain.com
VITE_SENTRY_DSN=https://...
```

### Deployment Commands

```bash
# Build frontend
cd frontend
pnpm build

# Deploy to Vercel
vercel --prod

# Deploy backend to Railway
# (Automatic via GitHub integration)

# Run database migrations on production
python manage.py migrate --no-input

# Collect static files
python manage.py collectstatic --no-input
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- **Python**: Follow PEP 8, use Black formatter
- **JavaScript/TypeScript**: Follow Airbnb style guide, use Prettier
- **Commits**: Use conventional commits (feat:, fix:, docs:, etc.)

### Testing Requirements

- All new features must include tests
- Maintain >80% code coverage
- All tests must pass before merging

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📧 Support & Contact

- **Issues**: [GitHub Issues](https://github.com/yourusername/ghcontainers/issues)
- **Email**: support@ghcontainers.com
- **Documentation**: [Full Documentation](https://docs.ghcontainers.com)

---

## 🙏 Acknowledgments

- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - Amazing 3D React library
- [Django REST Framework](https://www.django-rest-framework.org/) - Powerful API framework
- [TailwindCSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Blender](https://www.blender.org/) - 3D modeling software

---

## 📊 Project Status

**Current Version**: 1.0.0-alpha  
**Status**: In Development  
**Target Release**: Q2 2025

See [CHANGELOG.md](./CHANGELOG.md) for version history and [TODO.md](./TODO.md) for upcoming features.

---

## 🗺️ Roadmap

### Phase 1 (Current - MVP)
- [x] Project setup and architecture
- [ ] Basic 3D scene with container rendering
- [ ] Drag-and-drop functionality
- [ ] Color customization
- [ ] Backend API endpoints
- [ ] Quote request system

### Phase 2 (Q2 2025)
- [ ] Advanced stacking presets
- [ ] Screenshot/export functionality
- [ ] Undo/redo system
- [ ] Configuration sharing
- [ ] Mobile optimization
- [ ] Public launch

### Phase 3 (Q3 2025)
- [ ] AR preview mode
- [ ] Virtual tour (first-person walkthrough)
- [ ] Collaboration features
- [ ] AI-powered layout suggestions
- [ ] Integration with event management platforms

---

**Built with ❤️ by the GH Containers Team**
