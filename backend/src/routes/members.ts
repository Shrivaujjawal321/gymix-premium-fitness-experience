import { Router, Response } from 'express';
import prisma from '../config/database.js';
import { AuthRequest, authMiddleware } from '../middleware/auth.js';
import { isAdmin } from '../middleware/rbac.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import {
  createMemberSchema,
  updateMemberSchema,
  memberQuerySchema,
  createMembershipSchema,
} from '../validators/schemas.js';
import {
  generateMemberNumber,
  buildOrderBy,
  buildSearchFilter,
  calculateEndDate,
} from '../utils/helpers.js';

const router = Router();

// GET /api/members - List all members with pagination
router.get(
  '/',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const query = memberQuerySchema.parse(req.query);
    const { page, limit, search, sortBy, sortOrder, status } = query;

    const skip = (page - 1) * limit;

    const where: any = {};

    // Apply status filter
    if (status) {
      where.status = status;
    }

    // Apply search filter
    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { memberNumber: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [members, total] = await Promise.all([
      prisma.member.findMany({
        where,
        skip,
        take: limit,
        orderBy: buildOrderBy(sortBy || 'createdAt', sortOrder) || { createdAt: 'desc' },
        include: {
          memberships: {
            where: { status: 'ACTIVE' },
            include: { plan: { select: { name: true, price: true } } },
            take: 1,
            orderBy: { endDate: 'desc' },
          },
        },
      }),
      prisma.member.count({ where }),
    ]);

    const formattedMembers = members.map((member) => ({
      ...member,
      currentPlan: member.memberships[0]?.plan?.name || null,
      membershipEndDate: member.memberships[0]?.endDate || null,
      memberships: undefined,
    }));

    res.json({
      data: formattedMembers,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  })
);

// GET /api/members/:id - Get single member
router.get(
  '/:id',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const member = await prisma.member.findUnique({
      where: { id },
      include: {
        memberships: {
          include: { plan: true },
          orderBy: { startDate: 'desc' },
        },
        payments: {
          include: { invoice: true },
          orderBy: { paymentDate: 'desc' },
          take: 10,
        },
      },
    });

    if (!member) {
      throw new AppError('Member not found', 404);
    }

    res.json({ data: member });
  })
);

// POST /api/members - Create new member
router.post(
  '/',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const validatedData = createMemberSchema.parse(req.body);

    // Get the last member number
    const lastMember = await prisma.member.findFirst({
      orderBy: { createdAt: 'desc' },
      select: { memberNumber: true },
    });

    const lastNumber = lastMember
      ? parseInt(lastMember.memberNumber.split('-')[2] || '0')
      : 0;

    const memberNumber = generateMemberNumber(lastNumber);

    const member = await prisma.member.create({
      data: {
        ...validatedData,
        memberNumber,
        dateOfBirth: validatedData.dateOfBirth
          ? new Date(validatedData.dateOfBirth)
          : null,
      },
    });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'CREATE',
          entity: 'Member',
          entityId: member.id,
          newData: member as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.status(201).json({
      message: 'Member created successfully',
      data: member,
    });
  })
);

// PUT /api/members/:id - Update member
router.put(
  '/:id',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const validatedData = updateMemberSchema.parse(req.body);

    const existingMember = await prisma.member.findUnique({ where: { id } });

    if (!existingMember) {
      throw new AppError('Member not found', 404);
    }

    const member = await prisma.member.update({
      where: { id },
      data: {
        ...validatedData,
        dateOfBirth: validatedData.dateOfBirth
          ? new Date(validatedData.dateOfBirth)
          : existingMember.dateOfBirth,
      },
    });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'UPDATE',
          entity: 'Member',
          entityId: member.id,
          oldData: existingMember as any,
          newData: member as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.json({
      message: 'Member updated successfully',
      data: member,
    });
  })
);

// DELETE /api/members/:id - Delete member (Admin only)
router.delete(
  '/:id',
  authMiddleware,
  isAdmin,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const existingMember = await prisma.member.findUnique({ where: { id } });

    if (!existingMember) {
      throw new AppError('Member not found', 404);
    }

    await prisma.member.delete({ where: { id } });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'DELETE',
          entity: 'Member',
          entityId: id,
          oldData: existingMember as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.json({ message: 'Member deleted successfully' });
  })
);

// GET /api/members/:id/membership-history - Get member's membership history
router.get(
  '/:id/membership-history',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const member = await prisma.member.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!member) {
      throw new AppError('Member not found', 404);
    }

    const history = await prisma.membershipHistory.findMany({
      where: { memberId: id },
      include: {
        plan: {
          select: {
            id: true,
            name: true,
            price: true,
            duration: true,
          },
        },
      },
      orderBy: { startDate: 'desc' },
    });

    res.json({ data: history });
  })
);

// POST /api/members/:id/membership - Add membership to member
router.post(
  '/:id/membership',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const member = await prisma.member.findUnique({ where: { id } });

    if (!member) {
      throw new AppError('Member not found', 404);
    }

    const validatedData = createMembershipSchema.parse({
      ...req.body,
      memberId: id,
    });

    const plan = await prisma.membershipPlan.findUnique({
      where: { id: validatedData.planId },
    });

    if (!plan) {
      throw new AppError('Membership plan not found', 404);
    }

    const startDate = new Date(validatedData.startDate);
    const endDate = validatedData.endDate
      ? new Date(validatedData.endDate)
      : calculateEndDate(startDate, plan.duration);

    // Expire any active memberships
    await prisma.membershipHistory.updateMany({
      where: {
        memberId: id,
        status: 'ACTIVE',
      },
      data: { status: 'EXPIRED' },
    });

    const membership = await prisma.membershipHistory.create({
      data: {
        memberId: id,
        planId: validatedData.planId,
        startDate,
        endDate,
        notes: validatedData.notes,
        status: 'ACTIVE',
      },
      include: { plan: true },
    });

    // Update member status to ACTIVE
    await prisma.member.update({
      where: { id },
      data: { status: 'ACTIVE' },
    });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'ADD_MEMBERSHIP',
          entity: 'MembershipHistory',
          entityId: membership.id,
          newData: membership as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.status(201).json({
      message: 'Membership added successfully',
      data: membership,
    });
  })
);

export default router;
