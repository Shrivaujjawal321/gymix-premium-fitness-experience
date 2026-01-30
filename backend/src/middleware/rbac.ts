import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.js';

type Role = 'ADMIN' | 'MANAGER' | 'STAFF' | 'TRAINER';

const roleHierarchy: Record<Role, number> = {
  ADMIN: 4,
  MANAGER: 3,
  STAFF: 2,
  TRAINER: 1,
};

/**
 * Middleware to check if user has required role(s)
 * @param allowedRoles - Array of roles that are allowed to access the route
 */
export const requireRole = (...allowedRoles: Role[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const userRole = req.user.role as Role;

    if (!allowedRoles.includes(userRole)) {
      res.status(403).json({
        error: 'Access denied. Insufficient permissions.',
        required: allowedRoles,
        current: userRole,
      });
      return;
    }

    next();
  };
};

/**
 * Middleware to check if user has at least the minimum required role level
 * @param minimumRole - The minimum role level required
 */
export const requireMinRole = (minimumRole: Role) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const userRole = req.user.role as Role;
    const userLevel = roleHierarchy[userRole] || 0;
    const requiredLevel = roleHierarchy[minimumRole];

    if (userLevel < requiredLevel) {
      res.status(403).json({
        error: 'Access denied. Insufficient permissions.',
        required: minimumRole,
        current: userRole,
      });
      return;
    }

    next();
  };
};

/**
 * Check if user is admin
 */
export const isAdmin = requireRole('ADMIN');

/**
 * Check if user is at least manager
 */
export const isManager = requireMinRole('MANAGER');

/**
 * Check if user is at least staff
 */
export const isStaff = requireMinRole('STAFF');
