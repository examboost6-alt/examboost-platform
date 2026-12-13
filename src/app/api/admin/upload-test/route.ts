import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/adminServerAuth';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const body = await req.json();
    const seriesId = Number(body.seriesId);
    const payload = body.payload;

    if (!Number.isFinite(seriesId) || seriesId <= 0) {
      return NextResponse.json({ success: false, error: 'Valid target seriesId is required.' }, { status: 400 });
    }
    if (!payload || typeof payload !== 'object' || !payload.title) {
      return NextResponse.json({ success: false, error: 'Valid test JSON payload with title is required.' }, { status: 400 });
    }

    let totalQuestions = Number(payload.totalQuestions || 0);
    if (!totalQuestions && Array.isArray(payload.subjects)) {
      for (const s of payload.subjects) {
        for (const sec of s.sections || []) {
          totalQuestions += Array.isArray(sec.questions) ? sec.questions.length : 0;
        }
      }
    }

    const durationMinutes = Number(payload.durationMinutes || payload.duration || 180);
    const testType = String(payload.type || 'Full Mock');
    const isFree = Boolean(payload.isFree);

    const { data: inserted, error: insertErr } = await auth.supabase
      .from('tests')
      .insert({
        series_id: seriesId,
        title: String(payload.title).trim(),
        type: testType,
        duration_minutes: durationMinutes,
        total_questions: totalQuestions || 0,
        is_free: isFree,
      })
      .select()
      .single();

    if (insertErr) {
      return NextResponse.json({ success: false, error: insertErr.message }, { status: 500 });
    }

    // Store full JSON payload in Supabase Storage so CBT engine can fetch custom uploaded papers if needed
    try {
      const bucketName = 'admin-cms';
      const { data: buckets } = await auth.supabase.storage.listBuckets();
      if (!buckets?.some((b) => b.name === bucketName)) {
        await auth.supabase.storage.createBucket(bucketName, { public: false });
      }
      await auth.supabase.storage
        .from(bucketName)
        .upload(`tests/${inserted.id}.json`, JSON.stringify(payload, null, 2), {
          upsert: true,
          contentType: 'application/json',
        });
    } catch {
      // Storage backup is best-effort; DB row is primary
    }

    // Update linked count on test_series if total_tests is smaller
    const { data: allTestsInSeries } = await auth.supabase
      .from('tests')
      .select('id')
      .eq('series_id', seriesId);
    const count = allTestsInSeries?.length || 0;
    const { data: seriesRow } = await auth.supabase
      .from('test_series')
      .select('total_tests')
      .eq('id', seriesId)
      .maybeSingle();
    if (seriesRow && Number(seriesRow.total_tests || 0) < count) {
      await auth.supabase.from('test_series').update({ total_tests: count }).eq('id', seriesId);
    }

    return NextResponse.json({
      success: true,
      test: inserted,
      totalQuestions,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to upload test.' },
      { status: 500 }
    );
  }
}
