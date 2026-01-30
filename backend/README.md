# Gymix Backend API

A comprehensive gym management backend API built with Node.js, Express, and Prisma ORM.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Zod
- **PDF Generation**: PDFKit

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/gymix_db"
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
```

### 3. Create Database

Create a PostgreSQL database named `gymix_db`:

```bash
psql -U postgres
CREATE DATABASE gymix_db;
```

### 4. Run Database Migrations

```bash
npm run prisma:generate
npm run prisma:migrate
```

### 5. Seed the Database

```bash
npm run seed
```

This will create:
- Admin user (admin@gymix.com / admin123)
- Manager user (manager@gymix.com / manager123)
- Staff user (staff@gymix.com / staff123)
- Sample membership plans
- Sample trainers, staff, and members

### 6. Start the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/logout` | User logout |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/auth/change-password` | Change password |

### Dashboard

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/dashboard/summary` | Get dashboard statistics |

### Members

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/members` | List members (paginated) |
| GET | `/api/members/:id` | Get member details |
| POST | `/api/members` | Create member |
| PUT | `/api/members/:id` | Update member |
| DELETE | `/api/members/:id` | Delete member (Admin) |
| GET | `/api/members/:id/membership-history` | Get membership history |
| POST | `/api/members/:id/membership` | Add membership |

### Membership Plans

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/plans` | List plans |
| GET | `/api/plans/:id` | Get plan details |
| POST | `/api/plans` | Create plan (Admin) |
| PUT | `/api/plans/:id` | Update plan (Admin) |
| DELETE | `/api/plans/:id` | Delete plan (Admin) |

### Payments

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/payments` | List payments |
| GET | `/api/payments/:id` | Get payment details |
| POST | `/api/payments` | Create payment |

### Invoices

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/invoices` | List invoices |
| GET | `/api/invoices/:id` | Get invoice details |
| GET | `/api/invoices/:id/pdf` | Download invoice PDF |

### Staff

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/staff` | List staff (Manager+) |
| GET | `/api/staff/:id` | Get staff details |
| POST | `/api/staff` | Create staff (Admin) |
| PUT | `/api/staff/:id` | Update staff (Admin) |
| DELETE | `/api/staff/:id` | Delete staff (Admin) |

### Trainers

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/trainers` | List trainers |
| GET | `/api/trainers/:id` | Get trainer details |
| POST | `/api/trainers` | Create trainer (Manager+) |
| PUT | `/api/trainers/:id` | Update trainer (Manager+) |
| DELETE | `/api/trainers/:id` | Delete trainer (Admin) |

### Notifications

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notifications/expiring-members` | Members expiring soon |
| GET | `/api/notifications/expired-members` | Recently expired members |
| GET | `/api/notifications/recent-signups` | Recent member signups |

## Query Parameters

Most list endpoints support:

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `search` - Search term
- `sortBy` - Field to sort by
- `sortOrder` - 'asc' or 'desc'

## Role-Based Access Control

| Role | Level | Permissions |
|------|-------|-------------|
| ADMIN | 4 | Full access to all resources |
| MANAGER | 3 | Manage members, trainers, view staff |
| STAFF | 2 | View and manage members, payments |
| TRAINER | 1 | Limited access |

## Database Schema

See `prisma/schema.prisma` for the complete database schema.

## Development

### View Database with Prisma Studio

```bash
npm run prisma:studio
```

### Reset Database

```bash
npx prisma migrate reset
```

## Error Handling

The API returns standardized error responses:

```json
{
  "error": "Error message",
  "details": [] // Optional validation details
}
```

Common status codes:
- `400` - Bad Request / Validation Error
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict (duplicate entry)
- `500` - Internal Server Error
