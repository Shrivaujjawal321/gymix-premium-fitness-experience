import { Router, Response } from 'express';
import prisma from '../config/database.js';
import { AuthRequest, authMiddleware } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { getTodayRange, getCurrentMonthRange } from '../utils/helpers.js';

const router = Router();

// GET /api/admin/dashboard/summary
router.get(
  '/summary',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const todayRange = getTodayRange();
    const monthRange = getCurrentMonthRange();

    // Get member statistics
    const [
      totalMembers,
      activeMembers,
      inactiveMembers,
      expiredMembers,
      newMembersToday,
      newMembersThisMonth,
    ] = await Promise.all([
      prisma.member.count(),
      prisma.member.count({ where: { status: 'ACTIVE' } }),
      prisma.member.count({ where: { status: 'INACTIVE' } }),
      prisma.member.count({ where: { status: 'EXPIRED' } }),
      prisma.member.count({
        where: {
          createdAt: { gte: todayRange.start, lte: todayRange.end },
        },
      }),
      prisma.member.count({
        where: {
          createdAt: { gte: monthRange.start, lte: monthRange.end },
        },
      }),
    ]);

    // Get expiring memberships (next 7 days)
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);

    const expiringMemberships = await prisma.membershipHistory.findMany({
      where: {
        status: 'ACTIVE',
        endDate: {
          gte: new Date(),
          lte: sevenDaysFromNow,
        },
      },
      include: {
        member: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            memberNumber: true,
          },
        },
        plan: {
          select: {
            name: true,
          },
        },
      },
      orderBy: { endDate: 'asc' },
      take: 10,
    });

    // Get revenue statistics
    const [todayRevenue, monthRevenue, totalRevenue] = await Promise.all([
      prisma.payment.aggregate({
        _sum: { amount: true },
        where: {
          status: 'COMPLETED',
          paymentDate: { gte: todayRange.start, lte: todayRange.end },
        },
      }),
      prisma.payment.aggregate({
        _sum: { amount: true },
        where: {
          status: 'COMPLETED',
          paymentDate: { gte: monthRange.start, lte: monthRange.end },
        },
      }),
      prisma.payment.aggregate({
        _sum: { amount: true },
        where: { status: 'COMPLETED' },
      }),
    ]);

    // Get recent payments
    const recentPayments = await prisma.payment.findMany({
      where: { status: 'COMPLETED' },
      include: {
        member: {
          select: {
            firstName: true,
            lastName: true,
            memberNumber: true,
          },
        },
      },
      orderBy: { paymentDate: 'desc' },
      take: 5,
    });

    // Get staff and trainer counts
    const [totalStaff, activeStaff, totalTrainers, activeTrainers] = await Promise.all([
      prisma.staff.count(),
      prisma.staff.count({ where: { status: 'ACTIVE' } }),
      prisma.trainer.count(),
      prisma.trainer.count({ where: { status: 'ACTIVE' } }),
    ]);

    // Get membership plan statistics
    const planStats = await prisma.membershipPlan.findMany({
      where: { isActive: true },
      select: {
        id: true,
        name: true,
        price: true,
        _count: {
          select: {
            memberships: {
              where: { status: 'ACTIVE' },
            },
          },
        },
      },
      orderBy: { sortOrder: 'asc' },
    });

    res.json({
      members: {
        total: totalMembers,
        active: activeMembers,
        inactive: inactiveMembers,
        expired: expiredMembers,
        newToday: newMembersToday,
        newThisMonth: newMembersThisMonth,
      },
      revenue: {
        today: Number(todayRevenue._sum.amount) || 0,
        thisMonth: Number(monthRevenue._sum.amount) || 0,
        total: Number(totalRevenue._sum.amount) || 0,
      },
      expiringMemberships: expiringMemberships.map((m) => ({
        id: m.id,
        memberId: m.member.id,
        memberName: `${m.member.firstName} ${m.member.lastName}`,
        memberNumber: m.member.memberNumber,
        email: m.member.email,
        planName: m.plan.name,
        endDate: m.endDate,
        daysRemaining: Math.ceil(
          (m.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
        ),
      })),
      recentPayments: recentPayments.map((p) => ({
        id: p.id,
        memberName: `${p.member.firstName} ${p.member.lastName}`,
        memberNumber: p.member.memberNumber,
        amount: Number(p.amount),
        paymentMethod: p.paymentMethod,
        paymentDate: p.paymentDate,
      })),
      staff: {
        total: totalStaff,
        active: activeStaff,
      },
      trainers: {
        total: totalTrainers,
        active: activeTrainers,
      },
      planStats: planStats.map((p) => ({
        id: p.id,
        name: p.name,
        price: Number(p.price),
        activeMembers: p._count.memberships,
      })),
    });
  })
);

export default router;
