import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/adminServerAuth';
import {
  buildPurchaseReceiptPayload,
  sendPurchaseReceiptEmail,
} from '@/lib/purchaseReceipt';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const { name, email, password, seriesIds } = await req.json();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(name || '').trim() || 'Demo Student';
    const cleanPassword = String(password || '').trim();

    if (!cleanEmail || cleanPassword.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Valid email and password (min 6 chars) are required.' },
        { status: 400 }
      );
    }

    const requestedIds: number[] = Array.isArray(seriesIds)
      ? Array.from(new Set(seriesIds.map((n: any) => Number(n)).filter((n) => Number.isInteger(n) && n > 0)))
      : [];

    // 1. Create User with Admin API (auto-confirms email)
    const { data: userResponse, error: createUserError } =
      await auth.supabase.auth.admin.createUser({
        email: cleanEmail,
        password: cleanPassword,
        email_confirm: true,
        user_metadata: {
          full_name: cleanName,
          first_name: cleanName.split(' ')[0] || 'Demo',
          last_name: cleanName.split(' ').slice(1).join(' ') || 'User',
          is_demo: true,
        },
      });

    if (createUserError || !userResponse?.user) {
      return NextResponse.json(
        { success: false, error: createUserError?.message || 'Failed to create demo user.' },
        { status: 400 }
      );
    }

    const userId = userResponse.user.id;

    // 2. Ensure Profile is set up cleanly
    await auth.supabase.from('profiles').upsert({
      id: userId,
      email: cleanEmail,
      full_name: cleanName,
      admission_completed: true,
    });

    // 3. Grant ONLY the explicitly selected positive series IDs (never blanket All-Access 0)
    const grantedTitles: string[] = [];
    if (requestedIds.length > 0) {
      const { data: seriesRows } = await auth.supabase
        .from('test_series')
        .select('*')
        .in('id', requestedIds);

      for (const sData of seriesRows || []) {
        if (sData.is_active === false || Number(sData.id) <= 0) continue;
        const sid = Number(sData.id);
        const orderId = `admin_grant_demo_${sid}_${Date.now().toString(36)}`;
        const paymentId = `free_access_demo_${sid}_${Math.random().toString(36).substring(2, 8)}`;

        const { data: inserted, error: purchaseError } = await auth.supabase
          .from('purchases')
          .insert({
            user_id: userId,
            series_id: sid,
            amount: 0,
            status: 'success',
            order_id: orderId,
            payment_id: paymentId,
          })
          .select()
          .single();

        if (purchaseError) {
          return NextResponse.json(
            { success: false, error: purchaseError.message },
            { status: 500 }
          );
        }

        const payload = buildPurchaseReceiptPayload({
          purchaseId: inserted?.id,
          orderId,
          paymentId,
          seriesId: sid,
          amountPaid: 0,
          purchasedAtIso: inserted?.created_at,
          studentId: userId,
          studentName: cleanName,
          studentEmail: cleanEmail,
          dbSeries: sData,
        });
        await sendPurchaseReceiptEmail(payload);
        grantedTitles.push(payload.planTitle);
      }
    }

    return NextResponse.json({
      success: true,
      grantedTitles,
      message:
        grantedTitles.length > 0
          ? `Demo account created (${cleanEmail}) with access to: ${grantedTitles.join(', ')}.`
          : `Standard demo account created (${cleanEmail}) with no paid plans unlocked.`,
      user: userResponse.user,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || 'Demo creation failed.' },
      { status: 500 }
    );
  }
}
