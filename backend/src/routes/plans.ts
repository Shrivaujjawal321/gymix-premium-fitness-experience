import { Router, Response } from 'express';
import prisma from '../config/database.js';
import { AuthRequest, authMiddleware } from '../middleware/auth.js';
import { isAdmin, isManager } from '../middleware/rbac.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { createPlanSchema, updatePlanSchema, paginationSchema } from '../validators/schemas.js';

const router = Router();

// GET /api/plans - List all plans
router.get(
  '/',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const query = paginationSchema.parse(req.query);
    const { page, limit, search, sortBy, sortOrder } = query;
    const includeInactive = req.query.includeInactive === 'true';

    const skip = (page - 1) * limit;

    const where: any = {};

    if (!includeInactive) {
      where.isActive = true;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [plans, total] = await Promise.all([
      prisma.membershipPlan.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy
          ? { [sortBy]: sortOrder }
          : { sortOrder: 'asc' },
        include: {
          _count: {
            select: {
              memberships: {
                where: { status: 'ACTIVE' },
              },
            },
          },
        },
      }),
      prisma.membershipPlan.count({ where }),
    ]);

    const formattedPlans = plans.map((plan) => ({
      ...plan,
      price: Number(plan.price),
      activeMembers: plan._count.memberships,
      _count: undefined,
    }));

    res.json({
      data: formattedPlans,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  })
);

// GET /api/plans/:id - Get single plan
router.get(
  '/:id',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const plan = await prisma.membershipPlan.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            memberships: true,
          },
        },
      },
    });

    if (!plan) {
      throw new AppError('Plan not found', 404);
    }

    res.json({
      data: {
        ...plan,
        price: Number(plan.price),
        totalMemberships: plan._count.memberships,
      },
    });
  })
);

// POST /api/plans - Create new plan (Admin only)
router.post(
  '/',
  authMiddleware,
  isAdmin,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const validatedData = createPlanSchema.parse(req.body);

    const plan = await prisma.membershipPlan.create({
      data: validatedData,
    });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'CREATE',
          entity: 'MembershipPlan',
          entityId: plan.id,
          newData: plan as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.status(201).json({
      message: 'Plan created successfully',
      data: { ...plan, price: Number(plan.price) },
    });
  })
);

// PUT /api/plans/:id - Update plan (Admin only)
router.put(
  '/:id',
  authMiddleware,
  isAdmin,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const validatedData = updatePlanSchema.parse(req.body);

    const existingPlan = await prisma.membershipPlan.findUnique({ where: { id } });

    if (!existingPlan) {
      throw new AppError('Plan not found', 404);
    }

    const plan = await prisma.membershipPlan.update({
      where: { id },
      data: validatedData,
    });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'UPDATE',
          entity: 'MembershipPlan',
          entityId: plan.id,
          oldData: existingPlan as any,
          newData: plan as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.json({
      message: 'Plan updated successfully',
      data: { ...plan, price: Number(plan.price) },
    });
  })
);

// DELETE /api/plans/:id - Delete plan (Admin only)
router.delete(
  '/:id',
  authMiddleware,
  isAdmin,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const existingPlan = await prisma.membershipPlan.findUnique({
      where: { id },
      include: {
        _count: {
          select: { memberships: true },
        },
      },
    });

    if (!existingPlan) {
      throw new AppError('Plan not found', 404);
    }

    // Check if plan has any memberships
    if (existingPlan._count.memberships > 0) {
      // Soft delete by deactivating instead
      await prisma.membershipPlan.update({
        where: { id },
        data: { isActive: false },
      });

      res.json({
        message: 'Plan deactivated (has existing memberships)',
      });
      return;
    }

    await prisma.membershipPlan.delete({ where: { id } });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'DELETE',
          entity: 'MembershipPlan',
          entityId: id,
          oldData: existingPlan as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.json({ message: 'Plan deleted successfully' });
  })
);

export default router;
