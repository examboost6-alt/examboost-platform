import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/adminServerAuth';
import {
  buildPurchaseReceiptPayload,
  sendPurchaseReceiptEmail,
  type EmailSendResult,
} from '@/lib/purchaseReceipt';
import { ENGINEERING_PLAN_BY_SERIES_ID } from '@/lib/engineeringPlans';
import { MEDICAL_PLAN_BY_SERIES_ID } from '@/lib/medicalPlans';
import { CPA_PLAN_BY_SERIES_ID } from '@/lib/cpaPlans';
import { PACKAGE_METADATA_BY_TITLE_PUBLIC } from '@/lib/catalogHelpers';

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

function enrichSeriesRow(row: any) {
  const id = Number(row.id);
  const sidKey = String(id);
  const eng = ENGINEERING_PLAN_BY_SERIES_ID[sidKey];
  const med = MEDICAL_PLAN_BY_SERIES_ID[sidKey];
  const cpa = CPA_PLAN_BY_SERIES_ID[sidKey];
  const spec = eng || med || cpa;
  const title = String(row.title || '');
  const pubMeta = PACKAGE_METADATA_BY_TITLE_PUBLIC[title] || {};

  if (spec) {
    return {
      ...row,
      id,
      title: spec.title,
      category: eng ? 'Engineering (JEE)' : med ? 'Medical (NEET)' : 'CPA / CMA / CIA / EA',
      exam: spec.examLabel,
      planTier: spec.name,
      badgeText: spec.badgeText,
      price_inr: Number(row.price_inr ?? spec.priceInr),
      originalPrice: spec.originalPriceInr,
      total_tests: spec.totalPapers,
      unitLabel: spec.unitLabel,
      validity: spec.validityLabel,
      highlights: spec.differencesHighlight,
      hasAiBuilder: spec.hasAiBuilder,
      aiCredits: spec.aiCredits || 0,
      sortTierOrder: spec.key === 'basic' ? 1 : spec.key === 'premium' ? 2 : 3,
    };
  }

  const hay = `${row.category || ''} ${row.exam || ''} ${title}`.toLowerCase();
  let category = row.category ? String(row.category).trim() : '';
  if (!category) {
    if (/\b(cpa|cma|cia|enrolled agent|irs see)\b/.test(hay)) category = 'CPA / CMA / CIA / EA';
    else if (/\b(jee|engineering)\b/.test(hay)) category = 'Engineering (JEE)';
    else if (/\b(neet|medical)\b/.test(hay)) category = 'Medical (NEET)';
    else if (/\b(upsc|ias|cds|capf)\b/.test(hay)) category = 'UPSC';
    else if (/\b(ssc|cgl|chsl|mts|cpo)\b/.test(hay)) category = 'SSC';
    else if (/\b(bank|ibps|sbi)\b/.test(hay)) category = 'Banking';
    else if (/\b(rrb|railway|ntpc|group d|alp)\b/.test(hay)) category = 'Railways';
    else if (/\b(uppsc|bpsc|rpsc|mpsc|psc|ras)\b/.test(hay)) category = 'State PSC';
    else if (/\b(police|constable|daroga)\b/.test(hay)) category = 'Police';
    else if (/\b(ctet|kvs|dsssb|uptet|tet|teaching)\b/.test(hay)) category = 'Teaching';
    else category = 'Competitive Exams';
  }

  let exam = row.exam ? String(row.exam).trim() : '';
  if (!exam) {
    if (/ssc\s*cgl/i.test(title)) exam = 'SSC CGL';
    else if (/sbi\s*po/i.test(title)) exam = 'SBI PO';
    else exam = title;
  }

  const inferredTier =
    pubMeta.planTier ||
    (/elite/i.test(title)
      ? 'Elite'
      : /ultimate/i.test(title)
        ? 'Ultimate'
        : /pro\s*infinity/i.test(title)
          ? 'Pro Infinity'
          : /technical\s*pro/i.test(title)
            ? 'Technical Pro'
            : /mentorship/i.test(title)
              ? 'Mentorship'
              : /officer\s*bundle/i.test(title)
                ? 'Officer Bundle'
                : /complete|full/i.test(title)
                  ? 'Complete'
                  : /essential|starter|general|basic/i.test(title)
                    ? 'Starter / Essential'
                    : 'Standard');

  const sortTierOrder = /basic|starter|essential|general|focus|special/i.test(inferredTier)
    ? 1
    : /premium|standard|complete/i.test(inferredTier)
      ? 2
      : 3;

  return {
    ...row,
    id,
    title,
    category,
    exam,
    planTier: inferredTier,
    badgeText: sortTierOrder >= 3 ? 'Complete / Pro' : sortTierOrder === 2 ? 'Popular' : 'Essential',
    price_inr: Number(row.price_inr ?? row.price ?? 0),
    originalPrice: null,
    total_tests: Number(row.total_tests || 0),
    unitLabel: 'Tests',
    validity: pubMeta.validity || 'Full Exam Cycle Access',
    highlights: [
      `${Number(row.total_tests || 0)} Full & Sectional Mock Tests`,
      pubMeta.pyqIncluded && pubMeta.pyqCount
        ? `Includes ${pubMeta.pyqCount} Previous Year Papers (PYQs)`
        : 'Detailed Solutions & Rank Analytics',
      `Validity: ${pubMeta.validity || 'Full Exam Cycle'}`,
    ],
    hasAiBuilder: false,
    aiCredits: 0,
    sortTierOrder,
  };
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
          .limit(2000),
        auth.supabase.from('profiles').select('id, full_name, target_exam'),
        listAllAuthUsers(auth.supabase),
      ]);

    const profileMap = new Map<string, any>();
    for (const p of profilesRows || []) profileMap.set(p.id, p);

    const authUserMap = new Map<string, any>();
    for (const u of allUsers) authUserMap.set(u.id, u);

    const activeEnrichedSeries = (seriesRows || [])
      .filter((s: any) => Number(s.id) > 0 && s.is_active !== false)
      .map(enrichSeriesRow);

    const seriesMap = new Map<number, any>();
    for (const s of seriesRows || []) seriesMap.set(Number(s.id), enrichSeriesRow(s));

    const ownedByUser = new Map<string, Set<number>>();
    for (const p of purchaseRows || []) {
      const uid = String(p.user_id || '');
      const sid = Number(p.series_id);
      if (!uid || !Number.isFinite(sid)) continue;
      if (!ownedByUser.has(uid)) ownedByUser.set(uid, new Set());
      ownedByUser.get(uid)!.add(sid);
    }

    const grants = (purchaseRows || [])
      .filter((p: any) => {
        const sid = Number(p.series_id);
        const ord = String(p.order_id || '');
        const pay = String(p.payment_id || '');
        return (
          Number(p.amount) === 0 ||
          ord.startsWith('admin_grant') ||
          pay.startsWith('free_access') ||
          sid === 0
        );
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
          seriesTitle: sid === 0 ? 'All-Access Platform Pass (Legacy)' : series?.title || `Series #${sid}`,
          category: sid === 0 ? 'Legacy All-Access' : series?.category || 'Competitive Exams',
          exam: sid === 0 ? 'All Exams' : series?.exam || 'Exam',
          planTier: sid === 0 ? 'All-Access' : series?.planTier || 'Standard',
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
          ownedSeriesIds: Array.from(ownedByUser.get(u.id) || []),
        };
      })
      .slice(0, 800);

    return NextResponse.json({
      success: true,
      series: activeEnrichedSeries,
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
    const autoCreateIfMissing = Boolean(body.autoCreateIfMissing);
    const providedName = String(body.fullName || '').trim();
    const tempPassword = String(body.tempPassword || '').trim();
    let studentId = String(body.studentId || '').trim();
    let targetUser: any = null;
    let accountCreated = false;
    let createdCredentials: { email: string; password: string } | null = null;

    // Collect explicit positive series IDs (never default to 0 / All-Access)
    const requestedIdsRaw: number[] = Array.isArray(body.seriesIds)
      ? body.seriesIds.map((x: any) => Number(x))
      : body.seriesId !== undefined && body.seriesId !== null
        ? [Number(body.seriesId)]
        : [];

    const uniqueSeriesIds = Array.from(
      new Set(requestedIdsRaw.filter((n) => Number.isInteger(n) && n > 0))
    );

    if (uniqueSeriesIds.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please select a specific Exam & Plan Tier (e.g. JEE Main Basic/Elite, US CPA Elite). Blanket "All Tests" grants are disabled here.',
        },
        { status: 400 }
      );
    }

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
      createdCredentials = { email: emailInput, password: generatedPassword };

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
          error: `No registered account found for "${emailInput || studentId}". Enable "Auto-create verified account" to create it automatically.`,
        },
        { status: 404 }
      );
    }

    // Load active series definitions & check already-owned packages for this user
    const [{ data: seriesRows }, { data: existingPurchases }, profileRes] = await Promise.all([
      auth.supabase
        .from('test_series')
        .select('*')
        .in('id', uniqueSeriesIds),
      auth.supabase
        .from('purchases')
        .select('id, series_id')
        .eq('user_id', studentId)
        .eq('status', 'success')
        .in('series_id', uniqueSeriesIds),
      auth.supabase.from('profiles').select('full_name').eq('id', studentId).maybeSingle(),
    ]);

    const seriesLookup = new Map<number, any>();
    for (const s of seriesRows || []) {
      seriesLookup.set(Number(s.id), s);
    }

    const validSeriesIds = uniqueSeriesIds.filter((sid) => {
      const row = seriesLookup.get(sid);
      return Boolean(row && row.is_active !== false);
    });

    if (validSeriesIds.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Selected test series package(s) not found or inactive.' },
        { status: 404 }
      );
    }

    const alreadyOwnedSet = new Set(
      (existingPurchases || []).map((p: any) => Number(p.series_id))
    );

    const studentEmail = targetUser.email || emailInput;
    const studentName =
      profileRes?.data?.full_name ||
      targetUser.user_metadata?.full_name ||
      providedName ||
      studentEmail.split('@')[0] ||
      'Student';

    const grantedPlans: {
      seriesId: number;
      title: string;
      purchaseId: number;
      orderId: string;
      emailReceipt: EmailSendResult;
    }[] = [];
    const skippedPlans: { seriesId: number; title: string }[] = [];

    for (const sid of validSeriesIds) {
      const sData = seriesLookup.get(sid);
      const enriched = enrichSeriesRow(sData);

      if (alreadyOwnedSet.has(sid)) {
        skippedPlans.push({ seriesId: sid, title: enriched.title });
        continue;
      }

      const orderId = `admin_grant_${sid}_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`;
      const paymentId = `free_access_${sid}_${Math.random().toString(36).substring(2, 9)}`;

      const { data: inserted, error: insertErr } = await auth.supabase
        .from('purchases')
        .insert({
          user_id: studentId,
          series_id: sid,
          amount: 0,
          status: 'success',
          order_id: orderId,
          payment_id: paymentId,
        })
        .select()
        .single();

      if (insertErr || !inserted) {
        return NextResponse.json(
          { success: false, error: insertErr?.message || `Failed to unlock ${enriched.title}` },
          { status: 500 }
        );
      }

      const payload = buildPurchaseReceiptPayload({
        purchaseId: inserted.id,
        orderId,
        paymentId,
        seriesId: sid,
        amountPaid: 0,
        purchasedAtIso: inserted.created_at,
        studentId,
        studentName,
        studentEmail,
        dbSeries: sData,
      });

      const emailReceipt = await sendPurchaseReceiptEmail(payload);
      grantedPlans.push({
        seriesId: sid,
        title: payload.planTitle,
        purchaseId: inserted.id,
        orderId,
        emailReceipt,
      });
    }

    if (grantedPlans.length === 0 && skippedPlans.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `${studentEmail} already has active access to: ${skippedPlans.map((p) => p.title).join(', ')}.`,
        },
        { status: 409 }
      );
    }

    const planNames = grantedPlans.map((p) => p.title).join(', ');
    const skippedNote =
      skippedPlans.length > 0
        ? ` (Skipped already owned: ${skippedPlans.map((p) => p.title).join(', ')})`
        : '';

    return NextResponse.json({
      success: true,
      accountCreated,
      createdCredentials,
      grantedPlans,
      skippedPlans,
      emailReceipt: grantedPlans[0]?.emailReceipt || null,
      message: `₹0 Free Access unlocked for ${studentEmail}: ${planNames}.${skippedNote}`,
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
