import { NextResponse } from 'next/server';
import { authenticateStudentRequest } from '@/lib/studentWorkspaceStore';
import {
  buildPurchaseReceiptPayload,
  generateReceiptPdfBuffer,
} from '@/lib/purchaseReceipt';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(req: Request) {
  const auth = await authenticateStudentRequest(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, error: auth.error },
      { status: auth.status }
    );
  }

  const { user, supabase } = auth;
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get('orderId')?.trim() || '';
  const seriesIdParam = searchParams.get('seriesId')?.trim() || '';
  const purchaseIdParam = searchParams.get('purchaseId')?.trim() || '';

  try {
    let query = supabase
      .from('purchases')
      .select('id, user_id, series_id, amount, order_id, payment_id, status, created_at')
      .eq('user_id', user.id)
      .eq('status', 'success');

    if (orderId) {
      query = query.eq('order_id', orderId);
    } else if (purchaseIdParam && /^\d+$/.test(purchaseIdParam)) {
      query = query.eq('id', Number(purchaseIdParam));
    } else if (seriesIdParam && /^\d+$/.test(seriesIdParam)) {
      query = query.eq('series_id', Number(seriesIdParam));
    } else {
      return NextResponse.json(
        { success: false, error: 'orderId, purchaseId, or seriesId is required.' },
        { status: 400 }
      );
    }

    const { data: purchase, error: pErr } = await query
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (pErr) {
      return NextResponse.json(
        { success: false, error: pErr.message },
        { status: 500 }
      );
    }

    if (!purchase) {
      return NextResponse.json(
        { success: false, error: 'No verified purchase found for this receipt.' },
        { status: 404 }
      );
    }

    const sid = Number(purchase.series_id);
    const { data: dbSeries } =
      sid > 0
        ? await supabase
            .from('test_series')
            .select('*')
            .eq('id', sid)
            .maybeSingle()
        : { data: null };

    const studentEmail = user.email || '';
    const studentName =
      user.user_metadata?.full_name ||
      user.user_metadata?.first_name ||
      studentEmail.split('@')[0] ||
      'Student';

    const payload = buildPurchaseReceiptPayload({
      purchaseId: purchase.id,
      orderId: purchase.order_id || `ORD-${purchase.id}`,
      paymentId: purchase.payment_id || 'VERIFIED',
      seriesId: sid,
      amountPaid: Number(purchase.amount ?? dbSeries?.price_inr ?? dbSeries?.price ?? 0),
      purchasedAtIso: purchase.created_at,
      studentId: user.id,
      studentName,
      studentEmail,
      dbSeries,
    });

    const pdfBuffer = await generateReceiptPdfBuffer(payload);
    const safeFilename = `ExamBoost-Receipt-${payload.orderId.replace(/[^a-zA-Z0-9_-]/g, '')}.pdf`;

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${safeFilename}"`,
        'Content-Length': String(pdfBuffer.length),
        'Cache-Control': 'no-store',
      },
    });
  } catch (err: any) {
    console.error('PDF receipt endpoint error:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Could not generate PDF receipt.' },
      { status: 500 }
    );
  }
}
