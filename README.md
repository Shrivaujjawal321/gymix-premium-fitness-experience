<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Gymix - Premium Fitness Experience

A modern gym website with a full-featured admin management system for managing members, memberships, payments, staff, and trainers.

## Features

### Public Website
- Modern, responsive design
- Service information pages
- Pricing plans
- Class schedules
- AI Health Hub (Gemini API integration)
- Blog section
- Contact form

### Admin Panel
- Secure JWT authentication with role-based access control
- Dashboard with real-time statistics
- Member management with membership tracking
- Membership plan management
- Payment processing and invoice generation
- Staff and trainer management
- Expiring membership notifications

## Tech Stack

### Frontend
- React 19 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Lucide React for icons

### Backend
- Node.js with Express
- TypeScript
- PostgreSQL database
- Prisma ORM
- JWT authentication
- Zod validation
- PDFKit for invoice generation

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### 1. Clone and Install Frontend Dependencies

```bash
npm install
```

### 2. Set up Frontend Environment

Create `.env.local` with:
```env
GEMINI_API_KEY=your_gemini_api_key
VITE_API_URL=http://localhost:5000/api
```

### 3. Set up Backend

```bash
cd backend
npm install
```

Create `backend/.env`:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/gymix_db"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
```

### 4. Initialize Database

```bash
# Create database
psql -U postgres -c "CREATE DATABASE gymix_db;"

# Run migrations and generate Prisma client
npm run prisma:generate
npm run prisma:migrate

# Seed sample data
npm run seed
```

### 5. Run the Application

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
npm run dev
```

### 6. Access the Application

- **Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/#ADMIN_LOGIN

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@gymix.com | admin123 |
| Manager | manager@gymix.com | manager123 |
| Staff | staff@gymix.com | staff123 |

## Project Structure

```
gymix---premium-fitness-experience/
├── backend/                    # Backend API
│   ├── prisma/
│   │   └── schema.prisma      # Database schema
│   ├── src/
│   │   ├── config/            # Configuration
│   │   ├── middleware/        # Auth, RBAC, error handling
│   │   ├── routes/            # API routes
│   │   ├── services/          # Business logic
│   │   ├── validators/        # Zod schemas
│   │   ├── utils/             # Helper functions
│   │   ├── seed/              # Database seeding
│   │   └── index.ts           # Server entry point
│   └── package.json
├── components/
│   ├── admin/                 # Admin UI components
│   │   ├── AdminNavbar.tsx
│   │   ├── AdminSidebar.tsx
│   │   ├── StatsCard.tsx
│   │   ├── DataTable.tsx
│   │   ├── Modal.tsx
│   │   └── AlertCard.tsx
│   └── ...                    # Public website components
├── pages/
│   ├── admin/                 # Admin pages
│   │   ├── AdminLoginPage.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── AdminLayout.tsx
│   │   ├── MembersPage.tsx
│   │   ├── PlansPage.tsx
│   │   └── PaymentsPage.tsx
│   └── ...                    # Public pages
├── contexts/
│   └── AuthContext.tsx        # Authentication context
├── services/
│   └── api.ts                 # API client
├── types.ts                   # TypeScript types
├── constants.tsx              # App constants
├── App.tsx                    # Main app component
└── package.json
```

## API Documentation

See [backend/README.md](backend/README.md) for complete API documentation.

### Key Endpoints

- `POST /api/auth/login` - User authentication
- `GET /api/admin/dashboard/summary` - Dashboard statistics
- `GET/POST/PUT/DELETE /api/members` - Member CRUD
- `GET/POST/PUT/DELETE /api/plans` - Membership plan CRUD
- `GET/POST /api/payments` - Payment management
- `GET /api/invoices/:id/pdf` - Invoice PDF download

## Role-Based Access Control

| Role | Permissions |
|------|-------------|
| ADMIN | Full access to all features |
| MANAGER | Manage members, trainers, view staff |
| STAFF | Manage members and payments |
| TRAINER | Limited view access |

## Design System

The admin panel follows the existing Gymix design system:

- **Primary Background**: #0D0D0D (near black)
- **Secondary Background**: #1A1A1A (dark gray)
- **Accent Color**: #F97316 (orange)
- **Typography**: Inter font family
- **Components**: Rounded corners, subtle borders, shadow effects

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is private and proprietary.
