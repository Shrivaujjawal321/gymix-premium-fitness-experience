import { Router, Response } from 'express';
import prisma from '../config/database.js';
import { AuthRequest, authMiddleware } from '../middleware/auth.js';
import { isAdmin, isManager } from '../middleware/rbac.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { createTrainerSchema, updateTrainerSchema, paginationSchema } from '../validators/schemas.js';

const router = Router();

// GET /api/trainers - List all trainers
router.get(
  '/',
  authMiddleware,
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
        { specializations: { has: search } },
      ];
    }

    const [trainers, total] = await Promise.all([
      prisma.trainer.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy
          ? { [sortBy]: sortOrder }
          : { createdAt: 'desc' },
      }),
      prisma.trainer.count({ where }),
    ]);

    const formattedTrainers = trainers.map((trainer) => ({
      ...trainer,
      hourlyRate: trainer.hourlyRate ? Number(trainer.hourlyRate) : null,
    }));

    res.json({
      data: formattedTrainers,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  })
);

// GET /api/trainers/:id - Get single trainer
router.get(
  '/:id',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const trainer = await prisma.trainer.findUnique({
      where: { id },
    });

    if (!trainer) {
      throw new AppError('Trainer not found', 404);
    }

    res.json({
      data: {
        ...trainer,
        hourlyRate: trainer.hourlyRate ? Number(trainer.hourlyRate) : null,
      },
    });
  })
);

// POST /api/trainers - Create new trainer (Manager+)
router.post(
  '/',
  authMiddleware,
  isManager,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const validatedData = createTrainerSchema.parse(req.body);

    const trainer = await prisma.trainer.create({
      data: {
        ...validatedData,
        hireDate: validatedData.hireDate ? new Date(validatedData.hireDate) : null,
      },
    });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'CREATE',
          entity: 'Trainer',
          entityId: trainer.id,
          newData: trainer as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.status(201).json({
      message: 'Trainer created successfully',
      data: {
        ...trainer,
        hourlyRate: trainer.hourlyRate ? Number(trainer.hourlyRate) : null,
      },
    });
  })
);

// PUT /api/trainers/:id - Update trainer (Manager+)
router.put(
  '/:id',
  authMiddleware,
  isManager,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const validatedData = updateTrainerSchema.parse(req.body);

    const existingTrainer = await prisma.trainer.findUnique({ where: { id } });

    if (!existingTrainer) {
      throw new AppError('Trainer not found', 404);
    }

    const trainer = await prisma.trainer.update({
      where: { id },
      data: {
        ...validatedData,
        hireDate: validatedData.hireDate
          ? new Date(validatedData.hireDate)
          : existingTrainer.hireDate,
      },
    });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'UPDATE',
          entity: 'Trainer',
          entityId: trainer.id,
          oldData: existingTrainer as any,
          newData: trainer as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.json({
      message: 'Trainer updated successfully',
      data: {
        ...trainer,
        hourlyRate: trainer.hourlyRate ? Number(trainer.hourlyRate) : null,
      },
    });
  })
);

// DELETE /api/trainers/:id - Delete trainer (Admin only)
router.delete(
  '/:id',
  authMiddleware,
  isAdmin,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const existingTrainer = await prisma.trainer.findUnique({ where: { id } });

    if (!existingTrainer) {
      throw new AppError('Trainer not found', 404);
    }

    await prisma.trainer.delete({ where: { id } });

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'DELETE',
          entity: 'Trainer',
          entityId: id,
          oldData: existingTrainer as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.json({ message: 'Trainer deleted successfully' });
  })
);

export default router;
