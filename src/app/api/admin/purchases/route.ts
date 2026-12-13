import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { ENGINEERING_PLAN_BY_SERIES_ID } from '@/lib/engineeringPlans';
import { MEDICAL_PLAN_BY_SERIES_ID } from '@/lib/medicalPlans';
import { CPA_PLAN_BY_SERIES_ID } from '@/lib/cpaPlans';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const ADMIN_EMAILS = new Set([
  'harshbudhauliya892@gmail.com',
  'pokicrazyyz@gmail.com',
]);

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function GET(req: Request) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { success: false, error: 'Database configuration missing.' },
      { status: 500 }
    );
  }

  // Verify admin caller via Supabase Bearer token
  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return NextResponse.json(
      { success: false, error: 'Admin authentication required.' },
      { status: 401 }
    );
  }

  const { data: callerRes, error: callerErr } = await supabase.auth.getUser(token);
  if (callerErr || !callerRes?.user) {
    return NextResponse.json(
      { success: false, error: 'Invalid or expired admin session.' },
      { status: 401 }
    );
  }

  const callerEmail = (callerRes.user.email || '').toLowerCase();
  const isWhitelisted = ADMIN_EMAILS.has(callerEmail);
  if (!isWhitelisted) {
    const { data: callerProfile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', callerRes.user.id)
      .maybeSingle();
    if (callerProfile?.role !== 'admin') {
      return NextResponse.json(
        { success: false, error: 'Admin role required.' },
        { status: 403 }
      );
    }
  }

  try {
    const [
      { data: purchaseRows, error: pErr },
      { data: profilesRows },
      { data: seriesRows },
      usersRes,
    ] = await Promise.all([
      supabase
        .from('purchases')
        .select('id, user_id, series_id, amount, order_id, payment_id, status, created_at')
        .order('created_at', { ascending: false })
        .limit(1000),
      supabase
        .from('profiles')
        .select('id, full_name, phone, state, target_exam'),
      supabase
        .from('test_series')
        .select('id, title, exam, category, total_tests, price, price_inr'),
      supabase.auth.admin.listUsers({ page: 1, perPage: 1000 }),
    ]);

    if (pErr) {
      return NextResponse.json(
        { success: false, error: pErr.message },
        { status: 500 }
      );
    }

    const profileMap = new Map<string, any>();
    for (const p of profilesRows || []) {
      profileMap.set(p.id, p);
    }

    const authUserMap = new Map<string, any>();
    for (const u of usersRes?.data?.users || []) {
      authUserMap.set(u.id, u);
    }

    const seriesMap = new Map<number, any>();
    for (const s of seriesRows || []) {
      seriesMap.set(Number(s.id), s);
    }

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    let totalRevenue = 0;
    let todaysRevenue = 0;
    let successfulCount = 0;
    let failedCount = 0;
    let failedAmount = 0;
    let refundedCount = 0;
    const planRevenueMap = new Map<
      string,
      { seriesId: number; title: string; sales: number; revenue: number }
    >();

    const enrichedPurchases = (purchaseRows || []).map((row: any) => {
      const sid = Number(row.series_id);
      const amt = Number(row.amount) || 0;
      const status = String(row.status || 'success').toLowerCase();
      const createdAt = row.created_at;

      const profile = profileMap.get(row.user_id);
      const authUser = authUserMap.get(row.user_id);
      const series = seriesMap.get(sid);
      const planFallback =
        CPA_PLAN_BY_SERIES_ID[String(sid)] ||
        MEDICAL_PLAN_BY_SERIES_ID[String(sid)] ||
        ENGINEERING_PLAN_BY_SERIES_ID[String(sid)];

      const studentName =
        profile?.full_name ||
        authUser?.user_metadata?.full_name ||
        authUser?.email?.split('@')[0] ||
        'Registered Student';
      const studentEmail = authUser?.email || '—';
      const studentPhone = profile?.phone || authUser?.phone || '—';

      const seriesTitle =
        sid === 0
          ? 'All-Access Admin Pass'
          : series?.title || planFallback?.title || `Series #${sid}`;
      const seriesExam =
        sid === 0
          ? 'All Exams'
          : series?.exam || series?.category || 'Engineering';

      const orderStr = String(row.order_id || '');
      const payStr = String(row.payment_id || '');
      const paymentMethod =
        orderStr.startsWith('admin_grant') || payStr.startsWith('free_access')
          ? 'Admin Grant'
          : payStr.includes('sandbox')
            ? 'Direct / Sandbox'
            : 'Razorpay';

      if (status === 'success') {
        totalRevenue += amt;
        successfulCount++;
        if (new Date(createdAt) >= todayStart) {
          todaysRevenue += amt;
        }

        const key = `${sid}::${seriesTitle}`;
        const existing = planRevenueMap.get(key) || {
          seriesId: sid,
          title: seriesTitle,
          sales: 0,
          revenue: 0,
        };
        existing.sales++;
        existing.revenue += amt;
        planRevenueMap.set(key, existing);
      } else if (status === 'refunded') {
        refundedCount++;
      } else {
        failedCount++;
        failedAmount += amt;
      }

      return {
        id: row.id,
        order_id: row.order_id || `ORD-${row.id}`,
        payment_id: row.payment_id || '—',
        user_id: row.user_id,
        student_name: studentName,
        student_email: studentEmail,
        student_phone: studentPhone,
        student_state: profile?.state || '—',
        series_id: sid,
        series_title: seriesTitle,
        series_exam: seriesExam,
        amount: amt,
        status,
        payment_method: paymentMethod,
        created_at: createdAt,
      };
    });

    const topSeries = Array.from(planRevenueMap.values()).sort(
      (a, b) => b.revenue - a.revenue
    );

    return NextResponse.json({
      success: true,
      summary: {
        totalRevenue,
        todaysRevenue,
        successfulCount,
        failedCount,
        failedAmount,
        refundedCount,
        totalRecords: enrichedPurchases.length,
        topSeries,
      },
      purchases: enrichedPurchases,
    });
  } catch (err: any) {
    console.error('Admin purchases API error:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to fetch purchases.' },
      { status: 500 }
    );
  }
}
