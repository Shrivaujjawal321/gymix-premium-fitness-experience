import { Router, Response } from 'express';
import prisma from '../config/database.js';
import { AuthRequest, authMiddleware } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// GET /api/notifications/expiring-members - Get members with expiring memberships
router.get(
  '/expiring-members',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const daysThreshold = parseInt(req.query.days as string) || 7;

    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysThreshold);

    const expiringMemberships = await prisma.membershipHistory.findMany({
      where: {
        status: 'ACTIVE',
        endDate: {
          gte: new Date(),
          lte: futureDate,
        },
      },
      include: {
        member: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
            memberNumber: true,
          },
        },
        plan: {
          select: {
            name: true,
            price: true,
          },
        },
      },
      orderBy: { endDate: 'asc' },
    });

    const formattedData = expiringMemberships.map((m) => ({
      membershipId: m.id,
      memberId: m.member.id,
      memberName: `${m.member.firstName} ${m.member.lastName}`,
      memberNumber: m.member.memberNumber,
      email: m.member.email,
      phone: m.member.phone,
      planName: m.plan.name,
      planPrice: Number(m.plan.price),
      endDate: m.endDate,
      daysRemaining: Math.ceil(
        (m.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
      ),
    }));

    res.json({
      data: formattedData,
      count: formattedData.length,
      threshold: daysThreshold,
    });
  })
);

// GET /api/notifications/expired-members - Get members with expired memberships
router.get(
  '/expired-members',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    // Get memberships that expired in the last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const expiredMemberships = await prisma.membershipHistory.findMany({
      where: {
        status: 'ACTIVE',
        endDate: {
          lt: new Date(),
          gte: thirtyDaysAgo,
        },
      },
      include: {
        member: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
            memberNumber: true,
            status: true,
          },
        },
        plan: {
          select: {
            name: true,
            price: true,
          },
        },
      },
      orderBy: { endDate: 'desc' },
    });

    const formattedData = expiredMemberships.map((m) => ({
      membershipId: m.id,
      memberId: m.member.id,
      memberName: `${m.member.firstName} ${m.member.lastName}`,
      memberNumber: m.member.memberNumber,
      memberStatus: m.member.status,
      email: m.member.email,
      phone: m.member.phone,
      planName: m.plan.name,
      endDate: m.endDate,
      daysSinceExpiry: Math.ceil(
        (new Date().getTime() - m.endDate.getTime()) / (1000 * 60 * 60 * 24)
      ),
    }));

    res.json({
      data: formattedData,
      count: formattedData.length,
    });
  })
);

// GET /api/notifications/recent-signups - Get recent member signups
router.get(
  '/recent-signups',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const limit = parseInt(req.query.limit as string) || 10;

    const recentMembers = await prisma.member.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        memberships: {
          where: { status: 'ACTIVE' },
          include: { plan: { select: { name: true } } },
          take: 1,
        },
      },
    });

    const formattedData = recentMembers.map((m) => ({
      id: m.id,
      memberName: `${m.firstName} ${m.lastName}`,
      memberNumber: m.memberNumber,
      email: m.email,
      joinDate: m.joinDate,
      currentPlan: m.memberships[0]?.plan?.name || null,
    }));

    res.json({
      data: formattedData,
      count: formattedData.length,
    });
  })
);

export default router;
