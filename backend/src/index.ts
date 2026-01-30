import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Import routes
import authRoutes from './routes/auth.js';
import dashboardRoutes from './routes/dashboard.js';
import memberRoutes from './routes/members.js';
import planRoutes from './routes/plans.js';
import paymentRoutes from './routes/payments.js';
import invoiceRoutes from './routes/invoices.js';
import staffRoutes from './routes/staff.js';
import trainerRoutes from './routes/trainers.js';
import notificationRoutes from './routes/notifications.js';

// Import middleware
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003', 'http://localhost:3004', 'http://localhost:3005'],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging in development
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
  });
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin/dashboard', dashboardRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/notifications', notificationRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════════╗
  ║                                                       ║
  ║   🏋️  GYMIX Backend Server                            ║
  ║                                                       ║
  ║   Server running on: http://localhost:${PORT}           ║
  ║   Environment: ${(process.env.NODE_ENV || 'development').padEnd(34)}║
  ║                                                       ║
  ║   API Endpoints:                                      ║
  ║   • POST   /api/auth/login                            ║
  ║   • GET    /api/admin/dashboard/summary               ║
  ║   • GET    /api/members                               ║
  ║   • GET    /api/plans                                 ║
  ║   • GET    /api/payments                              ║
  ║   • GET    /api/invoices                              ║
  ║   • GET    /api/staff                                 ║
  ║   • GET    /api/trainers                              ║
  ║   • GET    /api/notifications/expiring-members        ║
  ║                                                       ║
  ╚═══════════════════════════════════════════════════════╝
  `);
});

export default app;
