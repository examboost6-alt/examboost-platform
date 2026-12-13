import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/adminServerAuth';
import {
  buildPurchaseReceiptPayload,
  sendPurchaseReceiptEmail,
} from '@/lib/purchaseReceipt';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function listAllAuthUsers(supabase: any) {
  const allUsers: any[] = [];
  for (let page = 1; page <= 10; page++) {
    const res = await supabase.auth.admin.listUsers({ page, perPage: 1000 });
    const batch = res?.data?.users || [];
    allUsers.push(...batch);
    if (batch.length < 1000) break;
  }
  return allUsers;
}

export async function GET(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const [{ data: seriesRows }, { data: purchaseRows }, { data: profilesRows }, allUsers] =
      await Promise.all([
        auth.supabase
          .from('test_series')
          .select('id, title, exam, category, price_inr, total_tests, is_active')
          .order('id', { ascending: true }),
        auth.supabase
          .from('purchases')
          .select('id, user_id, series_id, order_id, payment_id, amount, status, created_at')
          .eq('status', 'success')
          .order('created_at', { ascending: false })
          .limit(1000),
        auth.supabase.from('profiles').select('id, full_name, target_exam'),
        listAllAuthUsers(auth.supabase),
      ]);

    const profileMap = new Map<string, any>();
    for (const p of profilesRows || []) profileMap.set(p.id, p);

    const authUserMap = new Map<string, any>();
    for (const u of allUsers) authUserMap.set(u.id, u);

    const seriesMap = new Map<number, any>();
    for (const s of seriesRows || []) seriesMap.set(Number(s.id), s);

    const grants = (purchaseRows || [])
      .filter((p: any) => {
        const sid = Number(p.series_id);
        const ord = String(p.order_id || '');
        const pay = String(p.payment_id || '');
        return sid === 0 || Number(p.amount) === 0 || ord.startsWith('admin_grant') || pay.startsWith('free_access');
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
          orderId: p.order_id || '',
          amount: Number(p.amount || 0),
          createdAt: p.created_at,
        };
      });

    const students = allUsers
      .filter((u: any) => Boolean(u.email))
      .map((u: any) => {
        const prof = profileMap.get(u.id);
        return {
          id: u.id,
          email: u.email,
          fullName: prof?.full_name || u.user_metadata?.full_name || u.email.split('@')[0],
          targetExam: prof?.target_exam || '',
        };
      })
      .slice(0, 500);

    return NextResponse.json({
      success: true,
      series: (seriesRows || []).filter((s: any) => Number(s.id) > 0),
      grants,
      students,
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
    const autoCreateIfMissing = Boolean(body.autoCreateIfMissing);
    const providedName = String(body.fullName || '').trim();
    const tempPassword = String(body.tempPassword || '').trim();
    let studentId = String(body.studentId || '').trim();
    let targetUser: any = null;
    let accountCreated = false;

    if (!studentId && emailInput) {
      const allUsers = await listAllAuthUsers(auth.supabase);
      targetUser = allUsers.find(
        (u: any) => String(u.email || '').toLowerCase() === emailInput
      );
      if (targetUser) studentId = targetUser.id;
    } else if (studentId) {
      const uRes = await auth.supabase.auth.admin.getUserById(studentId);
      targetUser = uRes?.data?.user || null;
    }

    if ((!studentId || !targetUser) && emailInput && autoCreateIfMissing) {
      const generatedPassword =
        tempPassword.length >= 6
          ? tempPassword
          : `Eb#${Math.random().toString(36).slice(2, 10)}9`;
      const derivedName = providedName || emailInput.split('@')[0] || 'Student';
      const { data: createdData, error: createErr } = await auth.supabase.auth.admin.createUser({
        email: emailInput,
        password: generatedPassword,
        email_confirm: true,
        user_metadata: {
          full_name: derivedName,
        },
      });
      if (createErr || !createdData?.user) {
        return NextResponse.json(
          { success: false, error: createErr?.message || 'Failed to create user account.' },
          { status: 400 }
        );
      }
      targetUser = createdData.user;
      studentId = createdData.user.id;
      accountCreated = true;

      await auth.supabase.from('profiles').upsert({
        id: studentId,
        email: emailInput,
        full_name: derivedName,
        admission_completed: true,
      });
    }

    if (!studentId || !targetUser) {
      return NextResponse.json(
        {
          success: false,
          error: `No registered account found for "${emailInput || studentId}". Enable "Auto-create account" if this is a new email.`,
        },
        { status: 404 }
      );
    }

    const orderId = `admin_grant_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;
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

    const [profileRes, seriesRes] = await Promise.all([
      auth.supabase.from('profiles').select('full_name').eq('id', studentId).maybeSingle(),
      seriesId > 0
        ? auth.supabase.from('test_series').select('*').eq('id', seriesId).maybeSingle()
        : Promise.resolve({ data: null }),
    ]);

    const sData = seriesRes?.data || null;
    const studentEmail = targetUser.email || emailInput;
    const studentName =
      profileRes?.data?.full_name ||
      targetUser.user_metadata?.full_name ||
      providedName ||
      studentEmail.split('@')[0] ||
      'Student';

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

    const emailReceipt = await sendPurchaseReceiptEmail(payload);

    return NextResponse.json({
      success: true,
      accountCreated,
      purchase: inserted,
      emailReceipt,
      message: `₹0 Free Access granted to ${studentEmail} for ${payload.planTitle}.`,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to grant access.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const { purchaseId } = await req.json();
    const pid = Number(purchaseId);
    if (!Number.isFinite(pid) || pid <= 0) {
      return NextResponse.json({ success: false, error: 'Valid purchaseId required.' }, { status: 400 });
    }

    const { data: purchase, error: pErr } = await auth.supabase
      .from('purchases')
      .select('*')
      .eq('id', pid)
      .maybeSingle();

    if (pErr || !purchase) {
      return NextResponse.json({ success: false, error: 'Grant record not found.' }, { status: 404 });
    }

    const sid = Number(purchase.series_id);
    const [uRes, profRes, sRes] = await Promise.all([
      auth.supabase.auth.admin.getUserById(purchase.user_id),
      auth.supabase.from('profiles').select('full_name').eq('id', purchase.user_id).maybeSingle(),
      sid > 0
        ? auth.supabase.from('test_series').select('*').eq('id', sid).maybeSingle()
        : Promise.resolve({ data: null }),
    ]);

    const user = uRes?.data?.user;
    const studentEmail = user?.email || '';
    if (!studentEmail) {
      return NextResponse.json({ success: false, error: 'Student email not found.' }, { status: 400 });
    }

    const studentName =
      profRes?.data?.full_name ||
      user?.user_metadata?.full_name ||
      studentEmail.split('@')[0] ||
      'Student';

    const payload = buildPurchaseReceiptPayload({
      purchaseId: purchase.id,
      orderId: purchase.order_id || `admin_grant_${purchase.id}`,
      paymentId: purchase.payment_id || `free_access_${purchase.id}`,
      seriesId: sid,
      amountPaid: Number(purchase.amount || 0),
      purchasedAtIso: purchase.created_at,
      studentId: purchase.user_id,
      studentName,
      studentEmail,
      dbSeries: sRes?.data || null,
    });

    const emailReceipt = await sendPurchaseReceiptEmail(payload);
    return NextResponse.json({ success: true, emailReceipt });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to resend receipt email.' },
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
