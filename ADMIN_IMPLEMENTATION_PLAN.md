# Gymix Admin Implementation Plan

## Phase 1: Tech Stack Analysis Summary

### Frontend Stack
- **Framework**: React 19.2.4 with TypeScript
- **Build Tool**: Vite 6.2.0
- **Styling**: Tailwind CSS (via CDN in index.html)
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)
- **State Management**: React useState hooks (no external state library)
- **Routing**: Hash-based routing with custom implementation (no React Router)
- **API Client**: None currently (static data in constants.tsx)

### Design System
- **Color Palette**:
  - Primary Background: `#0D0D0D` (near black)
  - Secondary Background: `#1A1A1A` (dark gray)
  - Card Background: `#141414` (slightly lighter dark)
  - Text Primary: `#FFFFFF` (white)
  - Text Secondary: `#9CA3AF` (gray-400)
  - Accent Primary: `#F97316` (orange-500)
  - Accent Secondary: `#FB923C` (orange-400)
  - Alternative Light Theme: `#F5F0E8` (cream), `#C4A052` (gold)

- **Typography**:
  - Font: Inter
  - Headers: `font-black uppercase` with tight leading
  - Labels: `text-xs font-black uppercase tracking-widest` or `tracking-[0.3em]`
  - Body: `text-sm` or `text-lg` with `leading-relaxed`

- **Component Patterns**:
  - Cards: `rounded-[2.5rem]` or `rounded-[3rem]` with `border border-white/5`
  - Buttons: `rounded-xl` or `rounded-2xl` or `rounded-full`
  - Inputs: `bg-[#1A1A1A] border border-white/5 rounded-xl px-6 py-5`
  - Hover states: `hover:border-[#F97316]/30` or `hover:scale-105`
  - Shadows: `shadow-xl` or `shadow-2xl`

### Folder Structure
```
gymix---premium-fitness-experience/
├── components/          # Reusable UI components
├── pages/              # Page-level components
├── constants.tsx       # Static data and color constants
├── types.ts           # TypeScript interfaces and enums
├── App.tsx            # Main app with routing
├── index.tsx          # React entry point
├── index.html         # HTML template with Tailwind
├── vite.config.ts     # Vite configuration
└── package.json       # Dependencies
```

---

## Phase 2: Admin Implementation Plan

### New Folder Structure
```
gymix---premium-fitness-experience/
├── backend/                        # NEW: Backend API
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   ├── rbac.ts
│   │   │   ├── errorHandler.ts
│   │   │   └── validation.ts
│   │   ├── models/                 # Prisma schema
│   │   │   └── schema.prisma
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── members.ts
│   │   │   ├── plans.ts
│   │   │   ├── payments.ts
│   │   │   ├── invoices.ts
│   │   │   ├── staff.ts
│   │   │   ├── trainers.ts
│   │   │   └── dashboard.ts
│   │   ├── services/
│   │   │   ├── memberService.ts
│   │   │   ├── paymentService.ts
│   │   │   └── pdfService.ts
│   │   ├── validators/
│   │   │   └── schemas.ts
│   │   ├── utils/
│   │   │   └── helpers.ts
│   │   ├── seed/
│   │   │   └── seed.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── components/
│   ├── admin/                      # NEW: Admin-specific components
│   │   ├── AdminNavbar.tsx
│   │   ├── AdminSidebar.tsx
│   │   ├── StatsCard.tsx
│   │   ├── DataTable.tsx
│   │   ├── Modal.tsx
│   │   ├── MemberForm.tsx
│   │   ├── PlanForm.tsx
│   │   ├── PaymentForm.tsx
│   │   └── AlertCard.tsx
│   └── ... (existing components)
├── pages/
│   ├── admin/                      # NEW: Admin pages
│   │   ├── AdminLoginPage.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── MembersPage.tsx
│   │   ├── PlansPage.tsx
│   │   ├── PaymentsPage.tsx
│   │   ├── StaffPage.tsx
│   │   └── TrainersPage.tsx
│   └── ... (existing pages)
├── services/                       # NEW: API service layer
│   └── api.ts
├── contexts/                       # NEW: Auth context
│   └── AuthContext.tsx
└── ... (existing files)
```

### Database Schema Design

```prisma
// User model for admin/staff authentication
model User {
  id            String    @id @default(uuid())
  email         String    @unique
  password      String
  name          String
  role          Role      @default(STAFF)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  auditLogs     AuditLog[]
}

enum Role {
  ADMIN
  MANAGER
  STAFF
  TRAINER
}

// Gym Member
model Member {
  id                  String              @id @default(uuid())
  memberNumber        String              @unique
  firstName           String
  lastName            String
  email               String              @unique
  phone               String?
  dateOfBirth         DateTime?
  address             String?
  emergencyContact    String?
  profileImage        String?
  status              MemberStatus        @default(ACTIVE)
  createdAt           DateTime            @default(now())
  updatedAt           DateTime            @updatedAt
  memberships         MembershipHistory[]
  payments            Payment[]
}

enum MemberStatus {
  ACTIVE
  INACTIVE
  SUSPENDED
  EXPIRED
}

// Membership Plan
model MembershipPlan {
  id              String              @id @default(uuid())
  name            String
  description     String?
  price           Decimal             @db.Decimal(10, 2)
  duration        Int                 // in days
  features        String[]
  isActive        Boolean             @default(true)
  createdAt       DateTime            @default(now())
  updatedAt       DateTime            @updatedAt
  memberships     MembershipHistory[]
}

// Membership History
model MembershipHistory {
  id              String          @id @default(uuid())
  memberId        String
  planId          String
  startDate       DateTime
  endDate         DateTime
  status          MembershipStatus @default(ACTIVE)
  createdAt       DateTime        @default(now())
  member          Member          @relation(fields: [memberId], references: [id])
  plan            MembershipPlan  @relation(fields: [planId], references: [id])
}

enum MembershipStatus {
  ACTIVE
  EXPIRED
  CANCELLED
}

// Payment
model Payment {
  id              String        @id @default(uuid())
  memberId        String
  amount          Decimal       @db.Decimal(10, 2)
  paymentMethod   PaymentMethod
  paymentDate     DateTime      @default(now())
  description     String?
  status          PaymentStatus @default(COMPLETED)
  createdAt       DateTime      @default(now())
  member          Member        @relation(fields: [memberId], references: [id])
  invoice         Invoice?
}

enum PaymentMethod {
  CASH
  CARD
  BANK_TRANSFER
  ONLINE
}

enum PaymentStatus {
  PENDING
  COMPLETED
  FAILED
  REFUNDED
}

// Invoice
model Invoice {
  id              String        @id @default(uuid())
  invoiceNumber   String        @unique
  paymentId       String        @unique
  issuedDate      DateTime      @default(now())
  dueDate         DateTime?
  totalAmount     Decimal       @db.Decimal(10, 2)
  status          InvoiceStatus @default(PAID)
  pdfUrl          String?
  createdAt       DateTime      @default(now())
  payment         Payment       @relation(fields: [paymentId], references: [id])
}

enum InvoiceStatus {
  DRAFT
  ISSUED
  PAID
  OVERDUE
  CANCELLED
}

// Staff
model Staff {
  id              String        @id @default(uuid())
  employeeId      String        @unique
  firstName       String
  lastName        String
  email           String        @unique
  phone           String?
  position        String
  department      String?
  hireDate        DateTime
  salary          Decimal?      @db.Decimal(10, 2)
  status          StaffStatus   @default(ACTIVE)
  profileImage    String?
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt
}

enum StaffStatus {
  ACTIVE
  ON_LEAVE
  TERMINATED
}

// Trainer
model Trainer {
  id              String          @id @default(uuid())
  firstName       String
  lastName        String
  email           String          @unique
  phone           String?
  specializations String[]
  certifications  String[]
  bio             String?
  profileImage    String?
  hourlyRate      Decimal?        @db.Decimal(10, 2)
  status          TrainerStatus   @default(ACTIVE)
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt
}

enum TrainerStatus {
  ACTIVE
  INACTIVE
  ON_LEAVE
}

// Audit Log
model AuditLog {
  id              String        @id @default(uuid())
  userId          String
  action          String
  entity          String
  entityId        String?
  details         Json?
  ipAddress       String?
  createdAt       DateTime      @default(now())
  user            User          @relation(fields: [userId], references: [id])
}
```

### API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/login | User login | No |
| POST | /api/auth/logout | User logout | Yes |
| GET | /api/auth/me | Get current user | Yes |
| GET | /api/admin/dashboard/summary | Dashboard stats | Yes |
| GET | /api/members | List members (paginated) | Yes |
| GET | /api/members/:id | Get member details | Yes |
| POST | /api/members | Create member | Yes |
| PUT | /api/members/:id | Update member | Yes |
| DELETE | /api/members/:id | Delete member | Yes (Admin) |
| GET | /api/members/:id/membership-history | Member history | Yes |
| GET | /api/plans | List plans | Yes |
| POST | /api/plans | Create plan | Yes (Admin) |
| PUT | /api/plans/:id | Update plan | Yes (Admin) |
| DELETE | /api/plans/:id | Delete plan | Yes (Admin) |
| GET | /api/payments | List payments | Yes |
| POST | /api/payments | Create payment | Yes |
| GET | /api/invoices/:id | Get invoice | Yes |
| GET | /api/invoices/:id/pdf | Download invoice PDF | Yes |
| GET | /api/staff | List staff | Yes (Manager+) |
| POST | /api/staff | Create staff | Yes (Admin) |
| PUT | /api/staff/:id | Update staff | Yes (Admin) |
| DELETE | /api/staff/:id | Delete staff | Yes (Admin) |
| GET | /api/trainers | List trainers | Yes |
| POST | /api/trainers | Create trainer | Yes (Manager+) |
| PUT | /api/trainers/:id | Update trainer | Yes (Manager+) |
| DELETE | /api/trainers/:id | Delete trainer | Yes (Admin) |
| GET | /api/notifications/expiring-members | Expiring soon | Yes |

### Reusable Components from Existing Design

1. **SectionLabel** - Use as-is for admin section headers
2. **Button Styles** - Replicate orange CTA and secondary button styles
3. **Card Styles** - Use dark card patterns from ContactPage
4. **Form Styles** - Use input styles from ContactPage form
5. **Color System** - Use COLORS constant

### New Admin Components (Matching Design)

1. **AdminSidebar** - Dark sidebar with orange accents
2. **StatsCard** - Similar to trainer cards but with stats
3. **DataTable** - Dark theme table with orange highlights
4. **Modal** - Dark overlay with card-style modal
5. **Forms** - Following existing input patterns

---

## Phase 3: Implementation Order

1. Backend setup (Express + Prisma)
2. Database models and migrations
3. Authentication middleware
4. API routes
5. Seed data
6. Admin context and API service
7. Admin layout (sidebar + navbar)
8. Login page
9. Dashboard page
10. Members management
11. Plans management
12. Payments and invoices
13. Staff management
14. Trainers management
15. Testing and documentation

---

## Environment Variables Required

### Backend (.env)
```
DATABASE_URL="postgresql://user:password@localhost:5432/gymix_db"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="development"
```

### Frontend (.env.local)
```
VITE_API_URL="http://localhost:5000/api"
```
