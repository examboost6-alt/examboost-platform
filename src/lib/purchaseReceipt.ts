import {
  ENGINEERING_PLAN_BY_SERIES_ID,
  type EngineeringPlanSpec,
} from './engineeringPlans';
import {
  MEDICAL_PLAN_BY_SERIES_ID,
  type MedicalPlanSpec,
} from './medicalPlans';
import {
  CPA_PLAN_BY_SERIES_ID,
  type CpaPlanSpec,
} from './cpaPlans';
import { PACKAGE_METADATA_BY_TITLE_PUBLIC } from './catalogHelpers';
import {
  EMAIL_LEGAL_SUMMARY_POINTS,
  LEGAL_ENTITY_INFO,
  PRIVACY_SECTIONS,
  TERMS_SECTIONS,
  type LegalSection,
} from './legalDocuments';

async function loadPdfDocumentClass(): Promise<any> {
  const mod: any = await import('pdfkit');
  return mod?.default || mod;
}

async function loadNodemailer(): Promise<any> {
  const mod: any = await import('nodemailer');
  return mod?.default || mod;
}

function pdfEscapeText(input: string): string {
  return String(input || '')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function buildFallbackA4PdfBuffer(heading: string, lines: string[]): Buffer {
  const safeLines = [heading, '', ...lines].slice(0, 48);
  const ops: string[] = [
    '0.078 0.169 0.314 rg',
    '0 760 595 82 re f',
    '1 0.439 0.078 rg',
    '0 755 595 5 re f',
    'BT',
    '/F2 18 Tf',
    '1 1 1 rg',
    '42 798 Td',
    `(EXAMBOOST OFFICIAL DOCUMENT) Tj`,
    '/F1 10 Tf',
    '0.729 0.902 0.992 rg',
    '0 -18 Td',
    `(${pdfEscapeText(heading)}) Tj`,
    'ET',
    'BT',
    '/F1 10 Tf',
    '0.118 0.161 0.231 rg',
    '42 720 Td',
    '14 TL',
  ];

  for (const line of safeLines) {
    ops.push(`(${pdfEscapeText(line.slice(0, 92))}) Tj T*`);
  }
  ops.push('ET');

  const stream = ops.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let body = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(body, 'utf8'));
    body += obj;
  }
  const xrefPos = Buffer.byteLength(body, 'utf8');
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    body += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return Buffer.from(body, 'utf8');
}

function buildFallbackReceiptPdfBuffer(payload: PurchaseReceiptPayload): Buffer {
  const ops: string[] = [];
  const text = (
    str: string,
    x: number,
    y: number,
    size = 9.5,
    bold = false,
    rgb = '0.118 0.161 0.231'
  ) => {
    ops.push(
      `BT ${bold ? '/F2' : '/F1'} ${size} Tf ${rgb} rg ${x} ${y} Td (${pdfEscapeText(str)}) Tj ET`
    );
  };
  const rect = (
    x: number,
    y: number,
    w: number,
    h: number,
    fillRgb?: string,
    strokeRgb?: string
  ) => {
    if (fillRgb) {
      ops.push(`${fillRgb} rg ${x} ${y} ${w} ${h} re f`);
    }
    if (strokeRgb) {
      ops.push(`0.6 w ${strokeRgb} RG ${x} ${y} ${w} ${h} re S`);
    }
  };
  const line = (x1: number, y1: number, x2: number, y2: number, strokeRgb = '0.886 0.910 0.941') => {
    ops.push(`0.6 w ${strokeRgb} RG ${x1} ${y1} m ${x2} ${y2} l S`);
  };

  // Header
  rect(0, 756, 595, 86, '0.078 0.169 0.314');
  rect(0, 751, 595, 5, '1 0.439 0.078');
  text('EXAMBOOST', 40, 804, 20, true, '1 1 1');
  text('OFFICIAL PAYMENT RECEIPT & TAX INVOICE', 40, 784, 9, false, '0.729 0.902 0.992');

  // Status Pill on Header Right
  rect(445, 792, 110, 22, '0.063 0.725 0.506');
  text('PAID / ACTIVE', 466, 799, 9, true, '1 1 1');
  text(`Receipt: ${payload.receiptNumber}`, 445, 774, 8.5, false, '0.886 0.910 0.941');

  // Two-Column Metadata Cards
  rect(40, 622, 248, 112, '0.973 0.980 0.988', '0.886 0.910 0.941');
  rect(40, 712, 248, 22, '0.945 0.961 0.976', '0.886 0.910 0.941');
  text('BILLED TO (STUDENT)', 50, 719, 8.5, true, '0.078 0.169 0.314');
  text(String(payload.studentName || 'Student').slice(0, 36), 50, 694, 10, true, '0.059 0.090 0.165');
  text(String(payload.studentEmail || '').slice(0, 40), 50, 678, 8.8, false, '0.278 0.333 0.412');
  text(`Student ID: ${String(payload.studentId || 'N/A').slice(0, 28)}`, 50, 660, 8.5, false, '0.392 0.455 0.545');
  text(`Validity: ${String(payload.validityLabel || '').slice(0, 34)}`, 50, 642, 8.5, false, '0.392 0.455 0.545');

  rect(307, 622, 248, 112, '0.973 0.980 0.988', '0.886 0.910 0.941');
  rect(307, 712, 248, 22, '0.945 0.961 0.976', '0.886 0.910 0.941');
  text('RECEIPT DETAILS', 317, 719, 8.5, true, '0.078 0.169 0.314');
  text(`Receipt No: ${payload.receiptNumber}`, 317, 694, 8.8, true, '0.059 0.090 0.165');
  text(`Date: ${String(payload.purchasedAtFormatted || '').slice(0, 32)}`, 317, 678, 8.5, false, '0.278 0.333 0.412');
  text(`Order ID: ${String(payload.orderId || '').slice(0, 30)}`, 317, 662, 8.2, false, '0.278 0.333 0.412');
  text(`Payment ID: ${String(payload.paymentId || '').slice(0, 28)}`, 317, 646, 8.2, false, '0.278 0.333 0.412');
  text(`Method: ${String(payload.paymentMethodLabel || '').slice(0, 30)}`, 317, 630, 8.2, false, '0.278 0.333 0.412');

  // Plan Banner
  rect(40, 560, 515, 48, '0.937 0.965 1', '0.749 0.859 0.996');
  text('PURCHASED PLAN', 52, 591, 8, true, '0.145 0.388 0.922');
  text(`${payload.planTitle} (${payload.examLabel} - ${payload.planTier})`.slice(0, 74), 52, 572, 11, true, '0.078 0.169 0.314');

  // Breakdown Table
  const tableTop = 538;
  rect(40, tableTop - 22, 515, 22, '0.078 0.169 0.314');
  text('INCLUDED TEST SERIES & RESOURCES', 52, tableTop - 15, 8.5, true, '1 1 1');
  text('QUANTITY / ACCESS', 440, tableTop - 15, 8.5, true, '1 1 1');

  const rows = (payload.breakdown || []).slice(0, 10);
  let rowY = tableTop - 22;
  rows.forEach((row, idx) => {
    const h = 22;
    rowY -= h;
    const bg = idx % 2 === 0 ? '1 1 1' : '0.973 0.980 0.988';
    rect(40, rowY, 515, h, bg, '0.886 0.910 0.941');
    text(String(row.label || '').slice(0, 62), 52, rowY + 7, 9, false, '0.118 0.161 0.231');
    text(String(row.count ?? ''), 440, rowY + 7, 9, true, '0.078 0.169 0.314');
  });

  // Payment Summary Box
  const summaryY = Math.max(170, rowY - 82);
  rect(307, summaryY, 248, 66, '0.973 0.980 0.988', '0.886 0.910 0.941');
  text('Amount Paid:', 320, summaryY + 44, 9.5, false, '0.278 0.333 0.412');
  text(formatInrPlain(payload.amountPaid), 450, summaryY + 44, 11, true, '0.078 0.169 0.314');
  line(320, summaryY + 34, 542, summaryY + 34);
  text('Status:', 320, summaryY + 16, 9, false, '0.278 0.333 0.412');
  text('Verified & Active', 450, summaryY + 16, 9.5, true, '0.063 0.725 0.506');

  // Footer
  line(40, 92, 555, 92);
  text('ExamBoost Education  |  https://www.examboost.in  |  support@examboost.in', 40, 74, 8.5, true, '0.278 0.333 0.412');
  text('This is a computer-generated official receipt and does not require a physical signature.', 40, 58, 8, false, '0.392 0.455 0.545');

  const stream = ops.join('\n');
  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let body = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(body, 'utf8'));
    body += obj;
  }
  const xrefPos = Buffer.byteLength(body, 'utf8');
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    body += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return Buffer.from(body, 'utf8');
}

export interface ReceiptPlanBreakdownRow {
  label: string;
  count: number;
  note?: string;
}

export interface PurchaseReceiptPayload {
  receiptNumber: string;
  orderId: string;
  paymentId: string;
  seriesId: number;
  amountPaid: number;
  currency: string;
  purchasedAtIso: string;
  purchasedAtFormatted: string;
  paymentMethodLabel: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  planTitle: string;
  examLabel: string;
  planTier: string;
  validityLabel: string;
  totalTestsCount: number;
  totalTestsUnit: string;
  sessionNote?: string;
  aiCreditNote?: string;
  breakdown: ReceiptPlanBreakdownRow[];
  features: string[];
}

export interface EmailSendResult {
  sent: boolean;
  provider: 'resend' | 'smtp' | 'gmail' | 'none';
  to: string;
  reason?: string;
  pdfByteLength: number;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInrPlain(amount: number): string {
  return `INR ${Number(amount || 0).toLocaleString('en-IN')}`;
}

function formatDateIst(isoString: string): string {
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return isoString;
  return (
    d.toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }) + ' IST'
  );
}

export function buildPurchaseReceiptPayload(args: {
  purchaseId?: number | string;
  orderId: string;
  paymentId: string;
  seriesId: number;
  amountPaid: number;
  purchasedAtIso?: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  dbSeries?: any;
}): PurchaseReceiptPayload {
  const sid = Number(args.seriesId);
  const purchasedAtIso = args.purchasedAtIso || new Date().toISOString();
  const engPlanSpec: EngineeringPlanSpec | undefined =
    ENGINEERING_PLAN_BY_SERIES_ID[String(sid)];
  const medPlanSpec: MedicalPlanSpec | undefined =
    MEDICAL_PLAN_BY_SERIES_ID[String(sid)];
  const cpaPlanSpec: CpaPlanSpec | undefined =
    CPA_PLAN_BY_SERIES_ID[String(sid)];
  const planSpec = engPlanSpec || medPlanSpec || cpaPlanSpec;
  const sessionNote = engPlanSpec?.sessionNote;

  const rawTitle =
    sid === 0
      ? 'ExamBoost All-Access Pass'
      : planSpec?.title ||
        String(args.dbSeries?.title || `ExamBoost Test Series #${sid}`);

  const pubMeta = PACKAGE_METADATA_BY_TITLE_PUBLIC[rawTitle] || {};

  const examLabel =
    sid === 0
      ? 'All Exams'
      : planSpec?.examLabel ||
        String(args.dbSeries?.exam || args.dbSeries?.category || 'Competitive Exam');

  const planTier =
    planSpec?.name ||
    String(args.dbSeries?.plan_tier || pubMeta.planTier || 'Standard');

  const validityLabel =
    planSpec?.validityLabel ||
    String(args.dbSeries?.validity || pubMeta.validity || 'Till Respective Exam Cycle');

  const totalTestsCount =
    planSpec?.totalPapers ??
    (Number(args.dbSeries?.total_tests || 0) > 0
      ? Number(args.dbSeries.total_tests)
      : 0);

  const totalTestsUnit = planSpec?.unitLabel || 'Tests';

  const breakdown: ReceiptPlanBreakdownRow[] = planSpec
    ? planSpec.breakdown.map((b) => ({
        label: b.label,
        count: b.count,
        note: b.note,
      }))
    : [];

  const features: string[] = planSpec
    ? [...planSpec.features]
    : Array.isArray(args.dbSeries?.features) && args.dbSeries.features.length > 0
      ? args.dbSeries.features.map(String)
      : [
          'Full online CBT test series access unlocked in Student Dashboard',
          'Step-by-step written solutions & performance analytics',
          'Unlimited re-attempts during validity cycle',
        ];

  const paymentMethodLabel = String(args.paymentId || '').includes('sandbox')
    ? 'Sandbox / Instant Enrollment'
    : String(args.orderId || '').startsWith('admin_grant')
      ? 'Admin Grant'
      : 'Razorpay Online Payment';

  const receiptSuffix = String(args.purchaseId || args.orderId || Date.now())
    .replace(/[^a-zA-Z0-9]/g, '')
    .slice(-8)
    .toUpperCase();

  return {
    receiptNumber: `EB-REC-${receiptSuffix}`,
    orderId: String(args.orderId || `ORD-${sid}`),
    paymentId: String(args.paymentId || 'CONFIRMED'),
    seriesId: sid,
    amountPaid: Number(args.amountPaid || 0),
    currency: 'INR',
    purchasedAtIso,
    purchasedAtFormatted: formatDateIst(purchasedAtIso),
    paymentMethodLabel,
    studentId: args.studentId,
    studentName: args.studentName || 'Student',
    studentEmail: args.studentEmail || '',
    planTitle: rawTitle,
    examLabel,
    planTier,
    validityLabel,
    totalTestsCount,
    totalTestsUnit,
    sessionNote,
    aiCreditNote: planSpec?.aiCreditExplanation,
    breakdown,
    features,
  };
}

/**
 * Generates an official, branded ExamBoost A4 PDF receipt containing
 * payment details, student info, and full plan breakdown.
 */
export async function generateReceiptPdfBuffer(
  payload: PurchaseReceiptPayload,
  options?: { copyLabel?: string }
): Promise<Buffer> {
  const copyLabel = options?.copyLabel || 'OFFICIAL PAYMENT RECEIPT';
  try {
    const PDFDocument = await loadPdfDocumentClass();
    return await new Promise<Buffer>((resolve, reject) => {
      try {
        const doc = new PDFDocument({
          size: 'A4',
          margin: 42,
          info: {
            Title: `ExamBoost Receipt - ${payload.receiptNumber}`,
            Author: 'ExamBoost Online Exams',
            Subject: `Payment Receipt for ${payload.planTitle}`,
          },
        });

      const chunks: Buffer[] = [];
      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', (err: Error) => reject(err));

      const pageWidth = doc.page.width;
      const pageHeight = doc.page.height;
      const contentWidth = pageWidth - 84;
      const navy = '#0F172A';
      const blue = '#1D4ED8';
      const orange = '#F97316';
      const skyBg = '#F1F5F9';
      const slateText = '#475569';
      const borderCol = '#CBD5E1';

      // Subtle page tint so the receipt has clear depth & official framing
      doc.rect(0, 0, pageWidth, pageHeight).fill('#F8FAFC');
      doc
        .roundedRect(24, 18, pageWidth - 48, pageHeight - 36, 10)
        .fillAndStroke('#FFFFFF', '#E2E8F0');

      // 1. Top Navy Brand Header
      doc.rect(0, 0, pageWidth, 102).fill(navy);
      doc.rect(0, 102, pageWidth, 5).fill(orange);

      doc
        .fillColor('#FFFFFF')
        .font('Helvetica-Bold')
        .fontSize(22)
        .text('EXAMBOOST', 42, 28);
      doc
        .fillColor('#BAE6FD')
        .font('Helvetica')
        .fontSize(9.5)
        .text('Online Exams • Mock Tests • Performance Analytics', 42, 56);

      doc
        .fillColor(orange)
        .font('Helvetica-Bold')
        .fontSize(10)
        .text(copyLabel, pageWidth - 242, 30, {
          width: 200,
          align: 'right',
        });
      doc
        .fillColor('#FFFFFF')
        .font('Helvetica-Bold')
        .fontSize(11)
        .text(payload.receiptNumber, pageWidth - 242, 46, {
          width: 200,
          align: 'right',
        });
      doc
        .fillColor('#86EFAC')
        .font('Helvetica-Bold')
        .fontSize(9)
        .text('STATUS: PAID & VERIFIED', pageWidth - 242, 64, {
          width: 200,
          align: 'right',
        });

      let y = 126;

      // 2. Two-Column Info Cards: Billed To & Transaction Info
      const colGap = 14;
      const colW = (contentWidth - colGap) / 2;

      // Left Card: Student Details
      doc
        .roundedRect(42, y, colW, 92, 8)
        .fillAndStroke(skyBg, '#BFDBFE');
      doc
        .fillColor(blue)
        .font('Helvetica-Bold')
        .fontSize(8.5)
        .text('BILLED TO (STUDENT)', 54, y + 12);
      doc
        .fillColor(navy)
        .font('Helvetica-Bold')
        .fontSize(11.5)
        .text(payload.studentName, 54, y + 27, { width: colW - 24 });
      doc
        .fillColor(slateText)
        .font('Helvetica')
        .fontSize(9.5)
        .text(payload.studentEmail || 'Registered Account', 54, y + 45, {
          width: colW - 24,
        });
      doc
        .fontSize(8.5)
        .text(`Account ID: ${payload.studentId.slice(0, 18)}...`, 54, y + 63, {
          width: colW - 24,
        });

      // Right Card: Transaction Details
      const rx = 42 + colW + colGap;
      doc
        .roundedRect(rx, y, colW, 92, 8)
        .fillAndStroke('#F8FAFC', borderCol);
      doc
        .fillColor(blue)
        .font('Helvetica-Bold')
        .fontSize(8.5)
        .text('TRANSACTION DETAILS', rx + 12, y + 12);

      const txLines = [
        ['Order ID:', payload.orderId],
        ['Payment ID:', payload.paymentId],
        ['Date:', payload.purchasedAtFormatted],
        ['Method:', payload.paymentMethodLabel],
      ];
      let ty = y + 27;
      for (const [label, val] of txLines) {
        doc
          .fillColor(slateText)
          .font('Helvetica-Bold')
          .fontSize(8.5)
          .text(label, rx + 12, ty, { width: 64 });
        doc
          .fillColor(navy)
          .font('Helvetica')
          .fontSize(8.5)
          .text(val, rx + 76, ty, { width: colW - 88, ellipsis: true });
        ty += 14.5;
      }

      y += 110;

      // 3. Purchased Plan Summary Table
      doc
        .fillColor(navy)
        .font('Helvetica-Bold')
        .fontSize(11)
        .text('PURCHASED PLAN SUMMARY', 42, y);
      y += 16;

      // Table Header
      doc.rect(42, y, contentWidth, 24).fill(navy);
      doc
        .fillColor('#FFFFFF')
        .font('Helvetica-Bold')
        .fontSize(8.5)
        .text('PLAN & EXAM TRACK', 52, y + 8, { width: 220 })
        .text('VALIDITY', 280, y + 8, { width: 140 })
        .text('AMOUNT', pageWidth - 135, y + 8, {
          width: 85,
          align: 'right',
        });
      y += 24;

      // Table Row
      doc.rect(42, y, contentWidth, 44).fillAndStroke('#FFFFFF', borderCol);
      doc
        .fillColor(navy)
        .font('Helvetica-Bold')
        .fontSize(10.5)
        .text(payload.planTitle, 52, y + 9, { width: 220 });
      doc
        .fillColor(slateText)
        .font('Helvetica')
        .fontSize(8.5)
        .text(
          `${payload.examLabel} • ${payload.totalTestsCount > 0 ? `${payload.totalTestsCount} ${payload.totalTestsUnit}` : 'Full Access'}`,
          52,
          y + 24,
          { width: 220 }
        );
      doc
        .fillColor(navy)
        .font('Helvetica-Bold')
        .fontSize(9)
        .text(payload.validityLabel, 280, y + 12, { width: 145 });
      doc
        .fillColor(navy)
        .font('Helvetica-Bold')
        .fontSize(11.5)
        .text(formatInrPlain(payload.amountPaid), pageWidth - 135, y + 13, {
          width: 85,
          align: 'right',
        });
      y += 44;

      // Total Row
      doc.rect(42, y, contentWidth, 28).fillAndStroke(skyBg, borderCol);
      doc
        .fillColor(navy)
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .text('TOTAL PAID (ONE-TIME PAYMENT • INCLUSIVE OF TAXES)', 52, y + 9, {
          width: 340,
        });
      doc
        .fillColor(orange)
        .font('Helvetica-Bold')
        .fontSize(12)
        .text(formatInrPlain(payload.amountPaid), pageWidth - 135, y + 8, {
          width: 85,
          align: 'right',
        });
      y += 44;

      // 4. Plan Paper Breakdown (if available)
      if (payload.breakdown.length > 0) {
        doc
          .fillColor(navy)
          .font('Helvetica-Bold')
          .fontSize(11)
          .text('INCLUDED TEST PAPER BREAKDOWN', 42, y);
        y += 16;

        doc.rect(42, y, contentWidth, 22).fill('#E5F3FC');
        doc
          .fillColor(blue)
          .font('Helvetica-Bold')
          .fontSize(8.5)
          .text('TEST CATEGORY', 52, y + 7)
          .text('QUANTITY', pageWidth - 140, y + 7, {
            width: 90,
            align: 'right',
          });
        y += 22;

        for (const row of payload.breakdown) {
          doc.rect(42, y, contentWidth, 22).fillAndStroke('#FFFFFF', '#E2E8F0');
          const labelWithNote = row.note ? `${row.label} (${row.note})` : row.label;
          doc
            .fillColor('#1E293B')
            .font('Helvetica')
            .fontSize(9)
            .text(labelWithNote, 52, y + 6, { width: 360 });
          doc
            .fillColor(navy)
            .font('Helvetica-Bold')
            .fontSize(9.5)
            .text(String(row.count), pageWidth - 140, y + 6, {
              width: 90,
              align: 'right',
            });
          y += 22;
        }

        if (payload.sessionNote) {
          y += 6;
          doc
            .roundedRect(42, y, contentWidth, 24, 6)
            .fillAndStroke('#FFF7ED', '#FED7AA');
          doc
            .fillColor('#9A3412')
            .font('Helvetica-Bold')
            .fontSize(8.5)
            .text(payload.sessionNote, 52, y + 8, { width: contentWidth - 20 });
          y += 32;
        } else {
          y += 12;
        }
      }

      // 5. Key Plan Features & AI Credits
      doc
        .fillColor(navy)
        .font('Helvetica-Bold')
        .fontSize(11)
        .text('PLAN FEATURES & ACCESS DETAILS', 42, y);
      y += 16;

      for (const feat of payload.features.slice(0, 9)) {
        doc
          .fillColor(orange)
          .font('Helvetica-Bold')
          .fontSize(9.5)
          .text('•', 48, y);
        doc
          .fillColor('#334155')
          .font('Helvetica')
          .fontSize(9.2)
          .text(feat, 62, y, { width: contentWidth - 24 });
        y += 15;
      }

      if (payload.aiCreditNote) {
        y += 4;
        doc
          .roundedRect(42, y, contentWidth, 40, 6)
          .fillAndStroke(skyBg, '#BFDBFE');
        doc
          .fillColor(blue)
          .font('Helvetica-Bold')
          .fontSize(8.5)
          .text('AI CUSTOM TEST CREDITS:', 52, y + 6);
        doc
          .fillColor(navy)
          .font('Helvetica')
          .fontSize(8.3)
          .text(payload.aiCreditNote, 52, y + 17, { width: contentWidth - 20 });
        y += 46;
      }

      // 6. Footer (positioned cleanly above bottom margin so it stays 1 page)
      const footerY = Math.max(y + 10, doc.page.height - 92);
      doc
        .moveTo(42, footerY)
        .lineTo(pageWidth - 42, footerY)
        .strokeColor(borderCol)
        .stroke();

      doc
        .fillColor(slateText)
        .font('Helvetica')
        .fontSize(7.8)
        .text(
          'This is a computer-generated official receipt from ExamBoost. Access your unlocked tests anytime at https://www.examboost.in/dashboard. For billing support, write to support@examboost.in.',
          42,
          footerY + 8,
          { width: contentWidth, align: 'center', lineGap: 2 }
        );

      doc
        .fillColor('#2563EB')
        .font('Helvetica-Bold')
        .fontSize(8.2)
        .text('Terms and Conditions', 42, footerY + 34, {
          width: contentWidth,
          align: 'center',
          link: 'https://www.examboost.in/terms',
          underline: true,
        });

        doc.end();
      } catch (err) {
        reject(err);
      }
    });
  } catch (pdfErr) {
    console.error('PDFKit receipt fallback triggered:', pdfErr);
    return buildFallbackReceiptPdfBuffer(payload);
  }
}

export async function generateLegalPolicyPdfBuffer(
  kind: 'terms' | 'privacy'
): Promise<Buffer> {
  const isTerms = kind === 'terms';
  const docTitle = isTerms
    ? 'EXAMBOOST TERMS & CONDITIONS, TERMS OF USE & DIGITAL PRODUCT PURCHASE POLICY'
    : 'EXAMBOOST PRIVACY POLICY & PERSONAL DATA PROTECTION NOTICE';
  const sections: LegalSection[] = isTerms ? TERMS_SECTIONS : PRIVACY_SECTIONS;

  try {
    const PDFDocument = await loadPdfDocumentClass();
    return await new Promise<Buffer>((resolve, reject) => {
      try {
        const doc = new PDFDocument({
          size: 'A4',
          margins: { top: 44, bottom: 48, left: 42, right: 42 },
          info: {
            Title: docTitle,
            Author: 'ExamBoost',
            Subject: isTerms ? 'Terms & Conditions' : 'Privacy Policy',
          },
        });

      const chunks: Buffer[] = [];
      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      const pageWidth = doc.page.width;
      const contentWidth = pageWidth - 84;
      const navy = '#142B50';
      const blue = '#164A83';
      const orange = '#FF7014';
      const slateText = '#475569';
      const bodyText = '#1E293B';

      // Top Header Banner on Page 1
      doc.rect(0, 0, pageWidth, 88).fill(navy);
      doc.rect(0, 88, pageWidth, 4).fill(orange);
      doc
        .fillColor('#FFFFFF')
        .font('Helvetica-Bold')
        .fontSize(17)
        .text('EXAMBOOST', 42, 20);
      doc
        .fillColor('#BAE6FD')
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .text(docTitle, 42, 43, { width: contentWidth });
      doc
        .fillColor('#E2E8F0')
        .font('Helvetica')
        .fontSize(8)
        .text(
          `Effective & Last Updated: ${LEGAL_ENTITY_INFO.effectiveDate} • ${LEGAL_ENTITY_INFO.websiteUrl} • ${LEGAL_ENTITY_INFO.supportEmail} • ${LEGAL_ENTITY_INFO.phone}`,
          42,
          68,
          { width: contentWidth }
        );

      doc.y = 104;

      const ensureSpace = (minHeight: number) => {
        if (doc.y + minHeight > doc.page.height - 56) {
          doc.addPage();
        }
      };

      // Entity summary bar
      doc
        .fillColor(slateText)
        .font('Helvetica')
        .fontSize(8.2)
        .text(`Operated By: ${LEGAL_ENTITY_INFO.operatedBy}`, 42, doc.y, {
          width: contentWidth,
        });
      doc.moveDown(0.25);
      doc
        .fillColor(slateText)
        .font('Helvetica')
        .fontSize(8.2)
        .text(
          `Grievance & Privacy Contact: ${LEGAL_ENTITY_INFO.grievanceOfficerName} (${LEGAL_ENTITY_INFO.grievanceEmail} | ${LEGAL_ENTITY_INFO.phone})`,
          { width: contentWidth }
        );
      doc.moveDown(0.75);

      for (const sec of sections) {
        ensureSpace(46);
        doc
          .fillColor(navy)
          .font('Helvetica-Bold')
          .fontSize(10)
          .text(`${sec.number}. ${sec.title}`, 42, doc.y, {
            width: contentWidth,
          });
        doc.moveDown(0.25);

        if (sec.intro) {
          for (const para of sec.intro) {
            ensureSpace(22);
            doc
              .fillColor(bodyText)
              .font('Helvetica')
              .fontSize(8.5)
              .text(para, 42, doc.y, { width: contentWidth, lineGap: 1.5 });
            doc.moveDown(0.2);
          }
        }

        if (sec.bullets) {
          for (const b of sec.bullets) {
            ensureSpace(20);
            doc
              .fillColor(bodyText)
              .font('Helvetica')
              .fontSize(8.3)
              .text(`• ${b}`, 50, doc.y, {
                width: contentWidth - 10,
                lineGap: 1.4,
              });
            doc.moveDown(0.15);
          }
        }

        if (sec.subsections) {
          for (const sub of sec.subsections) {
            if (sub.heading) {
              ensureSpace(24);
              doc
                .fillColor(blue)
                .font('Helvetica-Bold')
                .fontSize(8.8)
                .text(sub.heading, 46, doc.y, { width: contentWidth - 4 });
              doc.moveDown(0.15);
            }
            if (sub.paragraphs) {
              for (const p of sub.paragraphs) {
                ensureSpace(22);
                doc
                  .fillColor(bodyText)
                  .font('Helvetica')
                  .fontSize(8.4)
                  .text(p, 46, doc.y, {
                    width: contentWidth - 4,
                    lineGap: 1.5,
                  });
                doc.moveDown(0.15);
              }
            }
            if (sub.bullets) {
              for (const b of sub.bullets) {
                ensureSpace(20);
                doc
                  .fillColor(bodyText)
                  .font('Helvetica')
                  .fontSize(8.2)
                  .text(`• ${b}`, 54, doc.y, {
                    width: contentWidth - 14,
                    lineGap: 1.4,
                  });
                doc.moveDown(0.15);
              }
            }
          }
        }

        doc.moveDown(0.5);
      }

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
  } catch (pdfErr) {
    console.error('PDFKit legal fallback triggered:', pdfErr);
    return buildFallbackA4PdfBuffer(docTitle, [
      `Operated By: ${LEGAL_ENTITY_INFO.operatedBy}`,
      `Website: ${LEGAL_ENTITY_INFO.websiteUrl} | Support: ${LEGAL_ENTITY_INFO.supportEmail}`,
      `Effective Date: ${LEGAL_ENTITY_INFO.effectiveDate}`,
      '',
      ...sections.slice(0, 12).map((s) => `${s.number}. ${s.title}`),
    ]);
  }
}

function buildReceiptEmailHtml(payload: PurchaseReceiptPayload): string {
  const breakdownRowsHtml =
    payload.breakdown.length > 0
      ? `
      <h3 style="margin:22px 0 10px;font-size:14px;color:#142B50;">Included Test Paper Breakdown</h3>
      <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #E2E8F0;border-radius:8px;overflow:hidden;font-size:13px;">
        <thead>
          <tr style="background:#EDF7FD;color:#164A83;text-align:left;">
            <th style="padding:10px 12px;border-bottom:1px solid #CBD5E1;">Test Category</th>
            <th style="padding:10px 12px;border-bottom:1px solid #CBD5E1;text-align:right;">Papers</th>
          </tr>
        </thead>
        <tbody>
          ${payload.breakdown
            .map(
              (b) => `
            <tr>
              <td style="padding:9px 12px;border-bottom:1px solid #F1F5F9;color:#334155;">
                ${escapeHtml(b.label)}${b.note ? ` <span style="color:#64748B;font-size:11px;">(${escapeHtml(b.note)})</span>` : ''}
              </td>
              <td style="padding:9px 12px;border-bottom:1px solid #F1F5F9;text-align:right;font-weight:700;color:#142B50;">${b.count}</td>
            </tr>`
            )
            .join('')}
          <tr style="background:#F8FAFC;">
            <td style="padding:10px 12px;font-weight:800;color:#142B50;">Total Included</td>
            <td style="padding:10px 12px;text-align:right;font-weight:800;color:#FF7014;">${payload.totalTestsCount} ${escapeHtml(payload.totalTestsUnit)}</td>
          </tr>
        </tbody>
      </table>`
      : '';

  const featuresHtml = payload.features
    .map(
      (f) =>
        `<li style="margin:0 0 6px;color:#334155;font-size:13px;">&#10003; ${escapeHtml(f)}</li>`
    )
    .join('');

  return `
  <div style="margin:0;padding:24px;background:#F4F8FD;font-family:Arial,Helvetica,sans-serif;color:#142B50;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;">
      <tr>
        <td style="background:#142B50;padding:24px 28px;border-bottom:4px solid #FF7014;">
          <div style="font-size:20px;font-weight:800;color:#FFFFFF;letter-spacing:0.5px;">EXAMBOOST</div>
          <div style="font-size:12px;color:#BAE6FD;margin-top:4px;">Enrollment Confirmed • Official PDF Receipt, Terms &amp; Privacy Policy Attached</div>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <p style="margin:0 0 12px;font-size:15px;">Hi <strong>${escapeHtml(payload.studentName)}</strong>,</p>
          <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#475569;">
            Thank you for enrolling in <strong style="color:#142B50;">${escapeHtml(payload.planTitle)}</strong>! Your package is now active in your ExamBoost Student Dashboard. Attached to this email are your <strong>Official Payment Receipt PDF</strong>, <strong>Terms &amp; Conditions PDF</strong>, and <strong>Privacy Policy PDF</strong>.
          </p>

          <table width="100%" cellpadding="0" cellspacing="0" style="background:#EDF7FD;border:1px solid #BFDBFE;border-radius:12px;padding:14px;font-size:13px;">
            <tr>
              <td style="padding:4px 8px;color:#64748B;">Receipt Number:</td>
              <td style="padding:4px 8px;text-align:right;font-weight:700;color:#142B50;">${escapeHtml(payload.receiptNumber)}</td>
            </tr>
            <tr>
              <td style="padding:4px 8px;color:#64748B;">Plan Name:</td>
              <td style="padding:4px 8px;text-align:right;font-weight:700;color:#142B50;">${escapeHtml(payload.planTitle)}</td>
            </tr>
            <tr>
              <td style="padding:4px 8px;color:#64748B;">Exam &amp; Validity:</td>
              <td style="padding:4px 8px;text-align:right;font-weight:700;color:#164A83;">${escapeHtml(payload.examLabel)} • ${escapeHtml(payload.validityLabel)}</td>
            </tr>
            <tr>
              <td style="padding:4px 8px;color:#64748B;">Order ID:</td>
              <td style="padding:4px 8px;text-align:right;font-family:monospace;color:#142B50;">${escapeHtml(payload.orderId)}</td>
            </tr>
            <tr>
              <td style="padding:4px 8px;color:#64748B;">Payment ID:</td>
              <td style="padding:4px 8px;text-align:right;font-family:monospace;color:#142B50;">${escapeHtml(payload.paymentId)}</td>
            </tr>
            <tr>
              <td style="padding:8px 8px 4px;border-top:1px solid #BFDBFE;font-weight:700;color:#142B50;">Amount Paid (One-Time):</td>
              <td style="padding:8px 8px 4px;border-top:1px solid #BFDBFE;text-align:right;font-size:16px;font-weight:800;color:#FF7014;">&#8377;${payload.amountPaid.toLocaleString('en-IN')}</td>
            </tr>
          </table>

          ${breakdownRowsHtml}

          ${
            payload.sessionNote
              ? `<p style="margin:14px 0 0;padding:10px 12px;background:#FFF7ED;border:1px solid #FED7AA;border-radius:8px;font-size:12px;font-weight:700;color:#9A3412;">${escapeHtml(payload.sessionNote)}</p>`
              : ''
          }

          <h3 style="margin:22px 0 10px;font-size:14px;color:#142B50;">Plan Highlights</h3>
          <ul style="margin:0;padding-left:16px;list-style:none;">
            ${featuresHtml}
          </ul>

          ${
            payload.aiCreditNote
              ? `<p style="margin:14px 0 0;padding:10px 12px;background:#EDF7FD;border:1px solid #BFDBFE;border-radius:8px;font-size:12px;color:#142B50;"><strong>AI Credits:</strong> ${escapeHtml(payload.aiCreditNote)}</p>`
              : ''
          }

          <div style="margin:26px 0 18px;text-align:center;">
            <a href="${escapeHtml(process.env.NEXT_PUBLIC_SITE_URL || LEGAL_ENTITY_INFO.websiteUrl)}/dashboard?tab=test-series" style="display:inline-block;background:#FF7014;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:14px;padding:13px 26px;border-radius:10px;">
              Open My Student Dashboard &rarr;
            </a>
          </div>

          <div style="margin-top:22px;padding:16px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:12px;">
            <div style="font-size:13px;font-weight:800;color:#142B50;margin-bottom:8px;">
              Terms &amp; Conditions, Purchase Policy &amp; Privacy Summary
            </div>
            <p style="margin:0 0 10px;font-size:12px;line-height:1.5;color:#475569;">
              By completing this purchase and activating digital access on ExamBoost (${escapeHtml(LEGAL_ENTITY_INFO.websiteUrl)}), your enrolment is governed by our Terms &amp; Conditions and Privacy Policy (full copies attached as PDFs):
            </p>
            <ul style="margin:0 0 12px;padding-left:16px;">
              ${EMAIL_LEGAL_SUMMARY_POINTS.map(
                (pt) =>
                  `<li style="margin:0 0 6px;font-size:11.5px;line-height:1.5;color:#334155;">${escapeHtml(pt)}</li>`
              ).join('')}
            </ul>
            <div style="padding-top:8px;border-top:1px solid #E2E8F0;font-size:12px;">
              <a href="${escapeHtml(LEGAL_ENTITY_INFO.termsUrl)}" style="color:#164A83;font-weight:700;text-decoration:underline;margin-right:14px;">Read Full Terms &amp; Conditions</a>
              <a href="${escapeHtml(LEGAL_ENTITY_INFO.privacyUrl)}" style="color:#164A83;font-weight:700;text-decoration:underline;margin-right:14px;">Read Privacy Policy</a>
              <a href="${escapeHtml(LEGAL_ENTITY_INFO.refundUrl)}" style="color:#164A83;font-weight:700;text-decoration:underline;">Refund Policy</a>
            </div>
          </div>
        </td>
      </tr>
      <tr>
        <td style="background:#F8FAFC;padding:16px 28px;border-top:1px solid #E2E8F0;text-align:center;font-size:11px;color:#64748B;">
          ${escapeHtml(LEGAL_ENTITY_INFO.brandName)} • Support &amp; Grievance Desk: ${escapeHtml(LEGAL_ENTITY_INFO.supportEmail)} • Tel: ${escapeHtml(LEGAL_ENTITY_INFO.phone)}
        </td>
      </tr>
    </table>
  </div>`;
}

/**
 * Generates the official PDF receipt and sends it automatically to the student's email.
 * Supports Resend API (RESEND_API_KEY), custom SMTP (SMTP_HOST/SMTP_USER/SMTP_PASS),
 * or Gmail App Password (GMAIL_USER/GMAIL_APP_PASSWORD).
 */
export async function sendPurchaseReceiptEmail(
  payload: PurchaseReceiptPayload
): Promise<EmailSendResult> {
  const pdfBuffer = await generateReceiptPdfBuffer(payload, {
    copyLabel: 'OFFICIAL PAYMENT RECEIPT',
  });
  const safeOrder = payload.orderId.replace(/[^a-zA-Z0-9_-]/g, '');
  const filename = `ExamBoost-Receipt-${safeOrder}.pdf`;

  if (!payload.studentEmail) {
    return {
      sent: false,
      provider: 'none',
      to: '',
      reason: 'STUDENT_EMAIL_MISSING',
      pdfByteLength: pdfBuffer.length,
    };
  }

  const subject = `Payment Confirmed: ${payload.planTitle} (${payload.receiptNumber}) — ExamBoost`;
  const html = buildReceiptEmailHtml(payload);
  const fromAddress =
    process.env.EMAIL_FROM ||
    process.env.SMTP_FROM ||
    process.env.SMTP_USER ||
    process.env.GMAIL_USER ||
    'ExamBoost <info@examboost.in>';

  // Option 1: Resend HTTPS API
  if (process.env.RESEND_API_KEY) {
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [payload.studentEmail],
          subject,
          html,
          attachments: [
            {
              filename,
              content: pdfBuffer.toString('base64'),
            },
          ],
        }),
      });
      if (resp.ok) {
        return {
          sent: true,
          provider: 'resend',
          to: payload.studentEmail,
          pdfByteLength: pdfBuffer.length,
        };
      }
      const errBody = await resp.text();
      console.error('Resend email error:', errBody);
      return {
        sent: false,
        provider: 'resend',
        to: payload.studentEmail,
        reason: errBody.slice(0, 200),
        pdfByteLength: pdfBuffer.length,
      };
    } catch (err: any) {
      console.error('Resend send exception:', err);
      return {
        sent: false,
        provider: 'resend',
        to: payload.studentEmail,
        reason: err?.message || 'RESEND_FAILED',
        pdfByteLength: pdfBuffer.length,
      };
    }
  }

  // Option 2: Standard SMTP via Nodemailer
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const nodemailer = await loadNodemailer();
      const port = Number(process.env.SMTP_PORT || 587);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: fromAddress,
        to: payload.studentEmail,
        subject,
        html,
        attachments: [
          {
            filename,
            content: pdfBuffer,
            contentType: 'application/pdf',
          },
        ],
      });
      return {
        sent: true,
        provider: 'smtp',
        to: payload.studentEmail,
        pdfByteLength: pdfBuffer.length,
      };
    } catch (err: any) {
      console.error('SMTP email send error:', err);
      return {
        sent: false,
        provider: 'smtp',
        to: payload.studentEmail,
        reason: err?.message || 'SMTP_FAILED',
        pdfByteLength: pdfBuffer.length,
      };
    }
  }

  // Option 3: Gmail SMTP with App Password
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    try {
      const nodemailer = await loadNodemailer();
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      });
      await transporter.sendMail({
        from: `ExamBoost <${process.env.GMAIL_USER}>`,
        to: payload.studentEmail,
        subject,
        html,
        attachments: [
          {
            filename,
            content: pdfBuffer,
            contentType: 'application/pdf',
          },
        ],
      });
      return {
        sent: true,
        provider: 'gmail',
        to: payload.studentEmail,
        pdfByteLength: pdfBuffer.length,
      };
    } catch (err: any) {
      console.error('Gmail email send error:', err);
      return {
        sent: false,
        provider: 'gmail',
        to: payload.studentEmail,
        reason: err?.message || 'GMAIL_FAILED',
        pdfByteLength: pdfBuffer.length,
      };
    }
  }

  return {
    sent: false,
    provider: 'none',
    to: payload.studentEmail,
    reason: 'EMAIL_PROVIDER_NOT_CONFIGURED',
    pdfByteLength: pdfBuffer.length,
  };
}
