import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function GET(req: Request) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ success: false, error: 'Supabase configuration missing.' }, { status: 500 });
  }

  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
  }

  const { data: userRes, error: authErr } = await supabase.auth.getUser(token);
  if (authErr || !userRes?.user) {
    return NextResponse.json({ success: false, error: 'Session expired or invalid.' }, { status: 401 });
  }

  const userId = userRes.user.id;

  const { data: purchaseRows, error: pErr } = await supabase
    .from('purchases')
    .select('id, user_id, series_id, amount, order_id, payment_id, status, created_at')
    .eq('user_id', userId)
    .eq('status', 'success')
    .order('created_at', { ascending: false });

  if (pErr) {
    return NextResponse.json({ success: false, error: pErr.message }, { status: 500 });
  }

  const seriesIds = Array.from(
    new Set((purchaseRows || []).map((p: any) => Number(p.series_id)).filter((n) => Number.isFinite(n)))
  );

  let seriesMap = new Map<number, any>();
  let testsBySeries = new Map<number, any[]>();

  if (seriesIds.length > 0) {
    const [{ data: seriesRows }, { data: testRows }] = await Promise.all([
      supabase
        .from('test_series')
        .select('id, title, description, price, price_inr, total_tests, category, exam, is_active')
        .in('id', seriesIds),
      supabase
        .from('tests')
        .select('id, series_id, title, type, duration_minutes, total_questions, is_free')
        .in('series_id', seriesIds),
    ]);

    for (const s of seriesRows || []) {
      seriesMap.set(Number(s.id), s);
    }
    for (const t of testRows || []) {
      const sid = Number(t.series_id);
      const arr = testsBySeries.get(sid) || [];
      arr.push(t);
      testsBySeries.set(sid, arr);
    }
  }

  const enrichedPurchases = (purchaseRows || []).map((p: any) => {
    const sid = Number(p.series_id);
    const series = seriesMap.get(sid) || null;
    const tests = testsBySeries.get(sid) || [];
    return {
      ...p,
      series_id: sid,
      series,
      tests,
    };
  });

  const ownedSeriesIds = seriesIds;
  const hasAllAccess = ownedSeriesIds.includes(0);

  return NextResponse.json({
    success: true,
    purchases: enrichedPurchases,
    ownedSeriesIds,
    hasAllAccess,
  });
}
