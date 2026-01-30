import { Router, Response } from 'express';
import prisma from '../config/database.js';
import { AuthRequest, authMiddleware } from '../middleware/auth.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { paginationSchema } from '../validators/schemas.js';
import { generateInvoicePDF } from '../services/pdfService.js';

const router = Router();

// GET /api/invoices - List all invoices
router.get(
  '/',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const query = paginationSchema.parse(req.query);
    const { page, limit, search, sortBy, sortOrder } = query;

    const skip = (page - 1) * limit;

    const where: any = {};

    if (search) {
      where.OR = [
        { invoiceNumber: { contains: search, mode: 'insensitive' } },
        {
          payment: {
            member: {
              OR: [
                { firstName: { contains: search, mode: 'insensitive' } },
                { lastName: { contains: search, mode: 'insensitive' } },
                { memberNumber: { contains: search, mode: 'insensitive' } },
              ],
            },
          },
        },
      ];
    }

    const [invoices, total] = await Promise.all([
      prisma.invoice.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy
          ? { [sortBy]: sortOrder }
          : { issuedDate: 'desc' },
        include: {
          payment: {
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
            },
          },
        },
      }),
      prisma.invoice.count({ where }),
    ]);

    const formattedInvoices = invoices.map((invoice) => ({
      ...invoice,
      totalAmount: Number(invoice.totalAmount),
      tax: invoice.tax ? Number(invoice.tax) : null,
      discount: invoice.discount ? Number(invoice.discount) : null,
      payment: {
        ...invoice.payment,
        amount: Number(invoice.payment.amount),
      },
    }));

    res.json({
      data: formattedInvoices,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  })
);

// GET /api/invoices/:id - Get single invoice
router.get(
  '/:id',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const invoice = await prisma.invoice.findUnique({
      where: { id },
      include: {
        payment: {
          include: {
            member: true,
          },
        },
      },
    });

    if (!invoice) {
      throw new AppError('Invoice not found', 404);
    }

    res.json({
      data: {
        ...invoice,
        totalAmount: Number(invoice.totalAmount),
        tax: invoice.tax ? Number(invoice.tax) : null,
        discount: invoice.discount ? Number(invoice.discount) : null,
        payment: {
          ...invoice.payment,
          amount: Number(invoice.payment.amount),
        },
      },
    });
  })
);

// GET /api/invoices/:id/pdf - Download invoice as PDF
router.get(
  '/:id/pdf',
  authMiddleware,
  asyncHandler(async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    const invoice = await prisma.invoice.findUnique({
      where: { id },
      include: {
        payment: {
          include: {
            member: true,
          },
        },
      },
    });

    if (!invoice) {
      throw new AppError('Invoice not found', 404);
    }

    const pdfBuffer = await generateInvoicePDF({
      invoice,
      payment: invoice.payment,
    });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="invoice-${invoice.invoiceNumber}.pdf"`
    );
    res.setHeader('Content-Length', pdfBuffer.length);

    res.send(pdfBuffer);
  })
);

export default router;
