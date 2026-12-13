import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/adminServerAuth';
import {
  buildPurchaseReceiptPayload,
  sendPurchaseReceiptEmail,
} from '@/lib/purchaseReceipt';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const [{ data: seriesRows }, { data: purchaseRows }, { data: profilesRows }, usersRes] =
      await Promise.all([
        auth.supabase
          .from('test_series')
          .select('id, title, exam, category, price_inr, is_active')
          .order('id', { ascending: true }),
        auth.supabase
          .from('purchases')
          .select('id, user_id, series_id, order_id, payment_id, amount, status, created_at')
          .eq('status', 'success')
          .order('created_at', { ascending: false })
          .limit(500),
        auth.supabase.from('profiles').select('id, full_name, target_exam'),
        auth.supabase.auth.admin.listUsers({ page: 1, perPage: 1000 }),
      ]);

    const profileMap = new Map<string, any>();
    for (const p of profilesRows || []) profileMap.set(p.id, p);

    const authUserMap = new Map<string, any>();
    for (const u of usersRes?.data?.users || []) authUserMap.set(u.id, u);

    const seriesMap = new Map<number, any>();
    for (const s of seriesRows || []) seriesMap.set(Number(s.id), s);

    const grants = (purchaseRows || [])
      .filter((p: any) => {
        const sid = Number(p.series_id);
        const ord = String(p.order_id || '');
        const pay = String(p.payment_id || '');
        return sid === 0 || ord.startsWith('admin_grant') || pay.startsWith('free_access');
      })
      .map((p: any) => {
        const sid = Number(p.series_id);
        const prof = profileMap.get(p.user_id);
        const au = authUserMap.get(p.user_id);
        const series = seriesMap.get(sid);
        return {
          purchaseId: p.id,
          userId: p.user_id,
          fullName:
            prof?.full_name ||
            au?.user_metadata?.full_name ||
            au?.email?.split('@')[0] ||
            'Registered User',
          email: au?.email || '—',
          targetExam: prof?.target_exam || '—',
          seriesId: sid,
          seriesTitle: sid === 0 ? 'All-Access Platform Pass' : series?.title || `Series #${sid}`,
          createdAt: p.created_at,
        };
      });

    return NextResponse.json({
      success: true,
      series: (seriesRows || []).filter((s: any) => Number(s.id) > 0),
      grants,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to load access records.' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const body = await req.json();
    const emailInput = String(body.email || '').trim().toLowerCase();
    const seriesId = Number(body.seriesId ?? 0);
    let studentId = String(body.studentId || '').trim();
    let targetUser: any = null;

    if (!studentId && emailInput) {
      const usersRes = await auth.supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
      targetUser = (usersRes?.data?.users || []).find(
        (u: any) => String(u.email || '').toLowerCase() === emailInput
      );
      if (targetUser) studentId = targetUser.id;
    } else if (studentId) {
      const uRes = await auth.supabase.auth.admin.getUserById(studentId);
      targetUser = uRes?.data?.user || null;
    }

    if (!studentId || !targetUser) {
      return NextResponse.json(
        { success: false, error: `No registered account found for "${emailInput || studentId}".` },
        { status: 404 }
      );
    }

    const orderId = `admin_grant_${Math.random().toString(36).substring(2, 9)}`;
    const paymentId = `free_access_${Math.random().toString(36).substring(2, 9)}`;

    const { data: inserted, error: insertErr } = await auth.supabase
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

    if (insertErr) {
      return NextResponse.json({ success: false, error: insertErr.message }, { status: 500 });
    }

    try {
      const sData =
        seriesId > 0
          ? (await auth.supabase.from('test_series').select('*').eq('id', seriesId).maybeSingle()).data
          : null;
      const studentEmail = targetUser.email || '';
      const studentName =
        targetUser.user_metadata?.full_name || studentEmail.split('@')[0] || 'Student';
      const payload = buildPurchaseReceiptPayload({
        purchaseId: inserted?.id,
        orderId,
        paymentId,
        seriesId,
        amountPaid: 0,
        purchasedAtIso: inserted?.created_at,
        studentId,
        studentName,
        studentEmail,
        dbSeries: sData,
      });
      await sendPurchaseReceiptEmail(payload);
    } catch {
      // Non-blocking receipt email
    }

    return NextResponse.json({
      success: true,
      message: `Access unlocked for ${targetUser.email} (${seriesId === 0 ? 'All-Access Pass' : `Series #${seriesId}`}).`,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to grant access.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const body = await req.json();
    const purchaseId = body.purchaseId ? Number(body.purchaseId) : null;
    const studentId = body.studentId ? String(body.studentId) : null;
    const seriesId = body.seriesId !== undefined ? Number(body.seriesId) : null;

    if (purchaseId) {
      const { error } = await auth.supabase.from('purchases').delete().eq('id', purchaseId);
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      return NextResponse.json({ success: true });
    }

    if (studentId && seriesId !== null) {
      const { error } = await auth.supabase
        .from('purchases')
        .delete()
        .eq('user_id', studentId)
        .eq('series_id', seriesId);
      if (error) return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, error: 'purchaseId or studentId+seriesId required.' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to revoke access.' },
      { status: 500 }
    );
  }
}
