import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import {
  buildPurchaseReceiptPayload,
  sendPurchaseReceiptEmail,
} from '@/lib/purchaseReceipt';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

export async function POST(req: Request) {
  try {
    const { studentId, seriesId } = await req.json();

    if (!studentId || seriesId === undefined || seriesId === null) {
      return NextResponse.json({ success: false, error: 'Student ID and Series ID required' }, { status: 400 });
    }

    const orderId = `admin_grant_${Math.random().toString(36).substring(7)}`;
    const paymentId = `free_access_${Math.random().toString(36).substring(7)}`;

    // Insert purchase record to grant free access
    const { data: inserted, error: purchaseError } = await supabaseAdmin
      .from('purchases')
      .insert({
        user_id: studentId,
        series_id: seriesId,
        amount: 0,
        status: 'success',
        order_id: orderId,
        payment_id: paymentId,
      })
      .select()
      .single();

    if (purchaseError) {
      console.error('Error granting access:', purchaseError.message);
      return NextResponse.json({ success: false, error: purchaseError.message }, { status: 500 });
    }

    let emailReceipt = null;
    try {
      const [{ data: uData }, { data: sData }] = await Promise.all([
        supabaseAdmin.auth.admin.getUserById(studentId),
        Number(seriesId) > 0
          ? supabaseAdmin.from('test_series').select('*').eq('id', Number(seriesId)).maybeSingle()
          : Promise.resolve({ data: null }),
      ]);
      const studentEmail = uData?.user?.email || '';
      const studentName =
        uData?.user?.user_metadata?.full_name ||
        studentEmail.split('@')[0] ||
        'Student';
      const payload = buildPurchaseReceiptPayload({
        purchaseId: inserted?.id,
        orderId,
        paymentId,
        seriesId: Number(seriesId),
        amountPaid: 0,
        purchasedAtIso: inserted?.created_at,
        studentId,
        studentName,
        studentEmail,
        dbSeries: sData,
      });
      emailReceipt = await sendPurchaseReceiptEmail(payload);
    } catch (e) {
      console.error('Admin grant receipt email error:', e);
    }

    return NextResponse.json({
      success: true,
      emailReceipt,
      message: 'Free access granted successfully!'
    });

  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
