import { Router, Response } from 'express';
import prisma from '../config/database.js';
import { AuthRequest, authMiddleware } from '../middleware/auth.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { createPaymentSchema, paginationSchema } from '../validators/schemas.js';
import { generateInvoiceNumber } from '../utils/helpers.js';

const router = Router();

// GET /api/payments - List all payments
router.get(
  '/',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const query = paginationSchema.parse(req.query);
    const { page, limit, search, sortBy, sortOrder } = query;
    const memberId = req.query.memberId as string | undefined;

    const skip = (page - 1) * limit;

    const where: any = {};

    if (memberId) {
      where.memberId = memberId;
    }

    if (search) {
      where.OR = [
        { description: { contains: search, mode: 'insensitive' } },
        { referenceNo: { contains: search, mode: 'insensitive' } },
        {
          member: {
            OR: [
              { firstName: { contains: search, mode: 'insensitive' } },
              { lastName: { contains: search, mode: 'insensitive' } },
              { memberNumber: { contains: search, mode: 'insensitive' } },
            ],
          },
        },
      ];
    }

    const [payments, total] = await Promise.all([
      prisma.payment.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy
          ? { [sortBy]: sortOrder }
          : { paymentDate: 'desc' },
        include: {
          member: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              memberNumber: true,
              email: true,
            },
          },
          invoice: {
            select: {
              id: true,
              invoiceNumber: true,
              status: true,
            },
          },
        },
      }),
      prisma.payment.count({ where }),
    ]);

    const formattedPayments = payments.map((payment) => ({
      ...payment,
      amount: Number(payment.amount),
    }));

    res.json({
      data: formattedPayments,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  })
);

// GET /api/payments/:id - Get single payment
router.get(
  '/:id',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const payment = await prisma.payment.findUnique({
      where: { id },
      include: {
        member: true,
        invoice: true,
      },
    });

    if (!payment) {
      throw new AppError('Payment not found', 404);
    }

    res.json({
      data: {
        ...payment,
        amount: Number(payment.amount),
      },
    });
  })
);

// POST /api/payments - Create new payment
router.post(
  '/',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const validatedData = createPaymentSchema.parse(req.body);

    // Verify member exists
    const member = await prisma.member.findUnique({
      where: { id: validatedData.memberId },
    });

    if (!member) {
      throw new AppError('Member not found', 404);
    }

    // Create payment
    const payment = await prisma.payment.create({
      data: {
        memberId: validatedData.memberId,
        amount: validatedData.amount,
        paymentMethod: validatedData.paymentMethod,
        description: validatedData.description,
        referenceNo: validatedData.referenceNo,
        status: 'COMPLETED',
      },
      include: {
        member: {
          select: {
            firstName: true,
            lastName: true,
            memberNumber: true,
          },
        },
      },
    });

    // Create invoice if requested
    let invoice = null;
    if (validatedData.createInvoice) {
      // Get the last invoice number
      const lastInvoice = await prisma.invoice.findFirst({
        orderBy: { createdAt: 'desc' },
        select: { invoiceNumber: true },
      });

      const lastNumber = lastInvoice
        ? parseInt(lastInvoice.invoiceNumber.split('-')[2] || '0')
        : 0;

      const invoiceNumber = generateInvoiceNumber(lastNumber);

      invoice = await prisma.invoice.create({
        data: {
          invoiceNumber,
          paymentId: payment.id,
          totalAmount: validatedData.amount,
          status: 'PAID',
        },
      });
    }

    // Log the action
    if (req.user) {
      await prisma.auditLog.create({
        data: {
          userId: req.user.userId,
          action: 'CREATE',
          entity: 'Payment',
          entityId: payment.id,
          newData: { payment, invoice } as any,
          ipAddress: req.ip || req.socket.remoteAddress,
        },
      });
    }

    res.status(201).json({
      message: 'Payment recorded successfully',
      data: {
        ...payment,
        amount: Number(payment.amount),
        invoice,
      },
    });
  })
);

export default router;
