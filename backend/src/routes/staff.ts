import { Router, Response } from 'express';
import prisma from '../config/database.js';
import { AuthRequest, authMiddleware } from '../middleware/auth.js';
import { isAdmin, isManager } from '../middleware/rbac.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { createStaffSchema, updateStaffSchema, paginationSchema } from '../validators/schemas.js';
import { generateEmployeeId } from '../utils/helpers.js';

const router = Router();

// GET /api/staff - List all staff
router.get(
  '/',
  authMiddleware,
  isManager,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const query = paginationSchema.parse(req.query);
    const { page, limit, search, sortBy, sortOrder } = query;
    const status = req.query.status as string | undefined;

    const skip = (page - 1) * limit;

    const where: any = {};

    if (status) {
      where.status = status;
    }

    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { employeeId: { contains: search, mode: 'insensitive' } },
        { position: { contains: search, mode: 'insensitive' } },
        { department: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [staff, total] = await Promise.all([
      prisma.staff.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy
          ? { [sortBy]: sortOrder }
          : { createdAt: 'desc' },
      }),
      prisma.staff.count({ where }),
    ]);

    const formattedStaff = staff.map((s) => ({
      ...s,
      salary: s.salary ? Number(s.salary) : null,
    }));

    res.json({
      data: formattedStaff,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  })
);

// GET /api/staff/:id - Get single staff member
router.get(
  '/:id',
  authMiddleware,
  isManager,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const staff = await prisma.staff.findUnique({
      where: { id },
    });

    if (!staff) {
      throw new AppError('Staff member not found', 404);
    }

    res.json({
      data: {
        ...staff,
        salary: staff.salary ? Number(staff.salary) : null,
      },
    });
  })
);

// POST /api/staff - Create new staff (Admin only)
router.post(
  '/',
  authMiddleware,
  isAdmin,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const validatedData = createStaffSchema.parse(req.body);

    // Get the last employee ID
    const lastStaff = await prisma.staff.findFirst({
      orderBy: { createdAt: 'desc' },
      select: { employeeId: true },
    });

    const lastNumber = lastStaff
      ? parseInt(lastStaff.employeeId.split('-')[1] || '0')
      : 0;

    const employeeId = generateEmployeeId(lastNumber);

    const staff = await prisma.staff.create({
      data: {
        ...validatedData,
        employeeId,
        hireDate: new Date(validatedData.hireDate),
      },
    });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'CREATE',
          entity: 'Staff',
          entityId: staff.id,
          newData: staff as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.status(201).json({
      message: 'Staff member created successfully',
      data: {
        ...staff,
        salary: staff.salary ? Number(staff.salary) : null,
      },
    });
  })
);

// PUT /api/staff/:id - Update staff (Admin only)
router.put(
  '/:id',
  authMiddleware,
  isAdmin,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const validatedData = updateStaffSchema.parse(req.body);

    const existingStaff = await prisma.staff.findUnique({ where: { id } });

    if (!existingStaff) {
      throw new AppError('Staff member not found', 404);
    }

    const staff = await prisma.staff.update({
      where: { id },
      data: {
        ...validatedData,
        hireDate: validatedData.hireDate
          ? new Date(validatedData.hireDate)
          : existingStaff.hireDate,
      },
    });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'UPDATE',
          entity: 'Staff',
          entityId: staff.id,
          oldData: existingStaff as any,
          newData: staff as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.json({
      message: 'Staff member updated successfully',
      data: {
        ...staff,
        salary: staff.salary ? Number(staff.salary) : null,
      },
    });
  })
);

// DELETE /api/staff/:id - Delete staff (Admin only)
router.delete(
  '/:id',
  authMiddleware,
  isAdmin,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const existingStaff = await prisma.staff.findUnique({ where: { id } });

    if (!existingStaff) {
      throw new AppError('Staff member not found', 404);
    }

    await prisma.staff.delete({ where: { id } });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'DELETE',
          entity: 'Staff',
          entityId: id,
          oldData: existingStaff as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.json({ message: 'Staff member deleted successfully' });
  })
);

export default router;
