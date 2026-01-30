import PDFDocument from 'pdfkit';
import { Payment, Invoice, Member } from '@prisma/client';
import { formatCurrency } from '../utils/helpers.js';

interface InvoiceData {
  invoice: Invoice;
  payment: Payment & { member: Member };
}

export const generateInvoicePDF = async (data: InvoiceData): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50 });
      const buffers: Buffer[] = [];

      doc.on('data', (chunk) => buffers.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      const { invoice, payment } = data;
      const member = payment.member;

      // Header
      doc
        .fillColor('#F97316')
        .fontSize(28)
        .font('Helvetica-Bold')
        .text('GYMIX', 50, 50);

      doc
        .fillColor('#666666')
        .fontSize(10)
        .font('Helvetica')
        .text('Premium Fitness Experience', 50, 82);

      // Invoice details (right side)
      doc
        .fillColor('#1A1A1A')
        .fontSize(20)
        .font('Helvetica-Bold')
        .text('INVOICE', 400, 50, { align: 'right' });

      doc
        .fillColor('#666666')
        .fontSize(10)
        .font('Helvetica')
        .text(`Invoice #: ${invoice.invoiceNumber}`, 400, 75, { align: 'right' })
        .text(`Date: ${new Date(invoice.issuedDate).toLocaleDateString()}`, 400, 90, { align: 'right' })
        .text(`Status: ${invoice.status}`, 400, 105, { align: 'right' });

      // Divider
      doc
        .strokeColor('#E5E5E5')
        .lineWidth(1)
        .moveTo(50, 140)
        .lineTo(550, 140)
        .stroke();

      // Bill To section
      doc
        .fillColor('#F97316')
        .fontSize(10)
        .font('Helvetica-Bold')
        .text('BILL TO', 50, 160);

      doc
        .fillColor('#1A1A1A')
        .fontSize(12)
        .font('Helvetica-Bold')
        .text(`${member.firstName} ${member.lastName}`, 50, 178);

      doc
        .fillColor('#666666')
        .fontSize(10)
        .font('Helvetica')
        .text(`Member #: ${member.memberNumber}`, 50, 196)
        .text(`Email: ${member.email}`, 50, 211);

      if (member.phone) {
        doc.text(`Phone: ${member.phone}`, 50, 226);
      }

      // From section
      doc
        .fillColor('#F97316')
        .fontSize(10)
        .font('Helvetica-Bold')
        .text('FROM', 350, 160);

      doc
        .fillColor('#1A1A1A')
        .fontSize(12)
        .font('Helvetica-Bold')
        .text('Gymix Fitness Center', 350, 178);

      doc
        .fillColor('#666666')
        .fontSize(10)
        .font('Helvetica')
        .text('12/A, New Bustin Tower', 350, 196)
        .text('NYC, US', 350, 211)
        .text('info@gymix.com', 350, 226)
        .text('+1 (800) 123-4567', 350, 241);

      // Table header
      const tableTop = 290;
      doc
        .fillColor('#1A1A1A')
        .rect(50, tableTop, 500, 25)
        .fill();

      doc
        .fillColor('#FFFFFF')
        .fontSize(10)
        .font('Helvetica-Bold')
        .text('DESCRIPTION', 60, tableTop + 8)
        .text('PAYMENT METHOD', 280, tableTop + 8)
        .text('AMOUNT', 450, tableTop + 8, { align: 'right' });

      // Table row
      const rowTop = tableTop + 35;
      doc
        .fillColor('#1A1A1A')
        .fontSize(10)
        .font('Helvetica')
        .text(payment.description || 'Membership Payment', 60, rowTop)
        .text(payment.paymentMethod, 280, rowTop)
        .text(formatCurrency(Number(payment.amount)), 450, rowTop, { align: 'right' });

      // Totals section
      const totalsTop = rowTop + 60;

      doc
        .strokeColor('#E5E5E5')
        .lineWidth(1)
        .moveTo(350, totalsTop)
        .lineTo(550, totalsTop)
        .stroke();

      doc
        .fillColor('#666666')
        .fontSize(10)
        .text('Subtotal:', 350, totalsTop + 15)
        .text(formatCurrency(Number(invoice.totalAmount)), 450, totalsTop + 15, { align: 'right' });

      if (invoice.tax && Number(invoice.tax) > 0) {
        doc
          .text('Tax:', 350, totalsTop + 35)
          .text(formatCurrency(Number(invoice.tax)), 450, totalsTop + 35, { align: 'right' });
      }

      if (invoice.discount && Number(invoice.discount) > 0) {
        doc
          .text('Discount:', 350, totalsTop + 55)
          .text(`-${formatCurrency(Number(invoice.discount))}`, 450, totalsTop + 55, { align: 'right' });
      }

      const totalOffset = (invoice.tax ? 20 : 0) + (invoice.discount ? 20 : 0);

      doc
        .strokeColor('#F97316')
        .lineWidth(2)
        .moveTo(350, totalsTop + 55 + totalOffset)
        .lineTo(550, totalsTop + 55 + totalOffset)
        .stroke();

      doc
        .fillColor('#1A1A1A')
        .fontSize(14)
        .font('Helvetica-Bold')
        .text('TOTAL:', 350, totalsTop + 70 + totalOffset)
        .fillColor('#F97316')
        .text(formatCurrency(Number(invoice.totalAmount)), 450, totalsTop + 70 + totalOffset, { align: 'right' });

      // Notes
      if (invoice.notes) {
        doc
          .fillColor('#666666')
          .fontSize(10)
          .font('Helvetica')
          .text('Notes:', 50, totalsTop + 120 + totalOffset)
          .text(invoice.notes, 50, totalsTop + 135 + totalOffset);
      }

      // Footer
      doc
        .fillColor('#999999')
        .fontSize(9)
        .font('Helvetica')
        .text(
          'Thank you for choosing Gymix. Transform Energy Into Power!',
          50,
          700,
          { align: 'center', width: 500 }
        );

      doc
        .fillColor('#F97316')
        .fontSize(8)
        .text(
          'www.gymix.com | info@gymix.com | +1 (800) 123-4567',
          50,
          720,
          { align: 'center', width: 500 }
        );

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};
