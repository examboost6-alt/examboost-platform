import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import {
  ENGINEERING_PLAN_BY_SERIES_ID,
  resolveEngineeringSeriesId,
} from '@/lib/engineeringPlans';
import {
  MEDICAL_PLAN_BY_SERIES_ID,
  resolveMedicalSeriesId,
} from '@/lib/medicalPlans';
import {
  CPA_PLAN_BY_SERIES_ID,
  resolveCpaSeriesId,
} from '@/lib/cpaPlans';
import {
  buildPurchaseReceiptPayload,
  sendPurchaseReceiptEmail,
  type EmailSendResult,
} from '@/lib/purchaseReceipt';

export const dynamic = 'force-dynamic';

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

/**
 * Authoritative test/sandbox checkout endpoint used only when Razorpay gateway
 * merchant keys are not configured in the environment.
 * Always verifies the caller via Supabase Bearer JWT and resolves price/title from test_series DB.
 */
export async function POST(req: Request) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { success: false, code: 'SUPABASE_UNCONFIGURED', error: 'Database configuration missing.' },
      { status: 500 }
    );
  }

  // If live Razorpay keys are configured in production, enforce standard Razorpay flow
  const hasLiveRazorpay = Boolean(
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
  );
  if (hasLiveRazorpay && process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      {
        success: false,
        code: 'LIVE_GATEWAY_REQUIRED',
        error: 'Live Razorpay checkout must be used in production.',
      },
      { status: 403 }
    );
  }

  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return NextResponse.json(
      {
        success: false,
        code: 'AUTH_REQUIRED',
        error: 'Please sign in to complete your purchase.',
      },
      { status: 401 }
    );
  }

  const { data: userRes, error: authErr } = await supabase.auth.getUser(token);
  if (authErr || !userRes?.user) {
    return NextResponse.json(
      {
        success: false,
        code: 'SESSION_EXPIRED',
        error: 'Your session has expired. Please sign in again.',
      },
      { status: 401 }
    );
  }

  const user = userRes.user;

  try {
    const body = await req.json();
    const rawSeriesId = body?.seriesId ?? body?.courseId;
    const numericSeriesId =
      resolveCpaSeriesId(rawSeriesId) ??
      resolveMedicalSeriesId(rawSeriesId) ??
      resolveEngineeringSeriesId(rawSeriesId);

    if (!numericSeriesId || numericSeriesId <= 0) {
      return NextResponse.json(
        { success: false, code: 'INVALID_PRODUCT', error: 'Valid test series package ID is required.' },
        { status: 400 }
      );
    }

    // Fetch authoritative price and product info from DB
    const { data: dbSeries, error: dbErr } = await supabase
      .from('test_series')
      .select('*')
      .eq('id', numericSeriesId)
      .maybeSingle();

    if (dbErr) {
      return NextResponse.json(
        { success: false, code: 'DB_ERROR', error: dbErr.message },
        { status: 500 }
      );
    }

    const planSpec =
      CPA_PLAN_BY_SERIES_ID[String(numericSeriesId)] ||
      MEDICAL_PLAN_BY_SERIES_ID[String(numericSeriesId)] ||
      ENGINEERING_PLAN_BY_SERIES_ID[String(numericSeriesId)];

    if (!dbSeries && !planSpec) {
      return NextResponse.json(
        { success: false, code: 'PRODUCT_UNAVAILABLE', error: 'Requested test series was not found.' },
        { status: 404 }
      );
    }

    if (dbSeries && !dbSeries.is_active) {
      return NextResponse.json(
        { success: false, code: 'PRODUCT_UNAVAILABLE', error: 'This test series is currently inactive.' },
        { status: 404 }
      );
    }

    if (!dbSeries && planSpec && planSpec.examTrack === 'us-cpa') {
      await supabase
        .from('test_series')
        .upsert({
          id: planSpec.dbSeriesId,
          title: planSpec.title,
          description: planSpec.tagline,
          price: planSpec.priceInr,
          price_inr: planSpec.priceInr,
          total_tests: planSpec.totalPapers,
          category: 'CPA / CMA / CIA / EA',
          exam: 'US CPA',
          is_active: true,
        })
        .select('id')
        .maybeSingle();
    }

    const authoritativeAmount = Number(
      dbSeries?.price_inr ?? dbSeries?.price ?? planSpec?.priceInr ?? 0
    );
    if (!Number.isFinite(authoritativeAmount) || authoritativeAmount <= 0) {
      return NextResponse.json(
        { success: false, code: 'INVALID_PRICE', error: 'Invalid package pricing configured.' },
        { status: 400 }
      );
    }

    const productTitle = dbSeries?.title || planSpec?.title || `Series #${numericSeriesId}`;

    // Check duplicate active purchase
    const { data: existingRows, error: exErr } = await supabase
      .from('purchases')
      .select('id, series_id, amount, order_id, payment_id, status, created_at')
      .eq('user_id', user.id)
      .eq('status', 'success')
      .in('series_id', [0, numericSeriesId])
      .limit(1);

    if (exErr) {
      return NextResponse.json(
        { success: false, code: 'DB_ERROR', error: exErr.message },
        { status: 500 }
      );
    }

    if (existingRows && existingRows.length > 0) {
      return NextResponse.json({
        success: true,
        alreadyVerified: true,
        purchase: existingRows[0],
        product: {
          id: numericSeriesId,
          title: productTitle,
          priceInr: authoritativeAmount,
        },
        message: 'You already own this test series.',
      });
    }

    // Ensure profile exists for admin visibility (best-effort)
    const fullName =
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split('@')[0] ||
      'Student';
    await supabase
      .from('profiles')
      .upsert(
        {
          id: user.id,
          full_name: fullName,
        },
        { onConflict: 'id', ignoreDuplicates: true }
      );

    const suffix = crypto.randomBytes(5).toString('hex');
    const orderId = `eb_ord_${numericSeriesId}_${suffix}`;
    const paymentId = `eb_pay_sandbox_${suffix}`;

    const { data: inserted, error: insertErr } = await supabase
      .from('purchases')
      .insert({
        user_id: user.id,
        series_id: numericSeriesId,
        amount: authoritativeAmount,
        order_id: orderId,
        payment_id: paymentId,
        status: 'success',
      })
      .select()
      .single();

    if (insertErr) {
      return NextResponse.json(
        { success: false, code: 'DB_ERROR', error: insertErr.message },
        { status: 500 }
      );
    }

    // Automatically generate PDF receipt and email directly to student
    let emailReceipt: EmailSendResult | null = null;
    try {
      const receiptPayload = buildPurchaseReceiptPayload({
        purchaseId: inserted.id,
        orderId,
        paymentId,
        seriesId: numericSeriesId,
        amountPaid: authoritativeAmount,
        purchasedAtIso: inserted.created_at,
        studentId: user.id,
        studentName: fullName,
        studentEmail: user.email || '',
        dbSeries,
      });
      emailReceipt = await sendPurchaseReceiptEmail(receiptPayload);
    } catch (receiptErr) {
      console.error('Receipt automation error (checkout/complete):', receiptErr);
    }

    return NextResponse.json({
      success: true,
      sandbox: true,
      purchase: inserted,
      product: {
        id: numericSeriesId,
        title: productTitle,
        priceInr: authoritativeAmount,
      },
      emailReceipt,
      message: 'Purchase completed and recorded in Student & Admin dashboards.',
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, code: 'CHECKOUT_ERROR', error: err?.message || 'Purchase failed.' },
      { status: 500 }
    );
  }
}
