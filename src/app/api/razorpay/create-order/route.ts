import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';
import { resolveEngineeringSeriesId } from '@/lib/engineeringPlans';
import { resolveMedicalSeriesId } from '@/lib/medicalPlans';
import { CPA_PLAN_BY_SERIES_ID, resolveCpaSeriesId } from '@/lib/cpaPlans';

function getSupabaseAdmin() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return null;
    return createClient(url, key, {
        auth: { autoRefreshToken: false, persistSession: false },
    });
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const {
            seriesId,
            courseId,
            amount: clientAmount,
            currency = 'INR',
            receipt,
        } = body || {};

        const supabase = getSupabaseAdmin();
        if (!supabase) {
            return NextResponse.json(
                { success: false, code: 'SUPABASE_UNCONFIGURED', error: 'Database configuration missing' },
                { status: 500 }
            );
        }

        // Authenticate user via Supabase access token when creating a catalog purchase order
        const authHeader = req.headers.get('authorization') || '';
        const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

        let authenticatedUserId: string | null = null;
        let authenticatedUserEmail: string | null = null;

        if (token) {
            const { data: userRes, error: authErr } = await supabase.auth.getUser(token);
            if (authErr || !userRes?.user) {
                return NextResponse.json(
                    {
                        success: false,
                        code: 'SESSION_EXPIRED',
                        error: 'Your session has expired. Please sign in again to continue.',
                    },
                    { status: 401 }
                );
            }
            authenticatedUserId = userRes.user.id;
            authenticatedUserEmail = userRes.user.email || null;
        }

        // Resolve numeric seriesId from request (supports numeric IDs and Engineering/Medical/CPA plan slugs)
        const resolvedSlugId =
            resolveCpaSeriesId(seriesId ?? courseId) ??
            resolveMedicalSeriesId(seriesId ?? courseId) ??
            resolveEngineeringSeriesId(seriesId ?? courseId);
        const numericSeriesId =
            seriesId !== undefined && seriesId !== null && Number.isFinite(Number(seriesId))
                ? Number(seriesId)
                : resolvedSlugId;

        let authoritativeAmountInr: number | null = null;
        let resolvedProductTitle = 'ExamBoost Test Series';

        if (numericSeriesId !== null) {
            if (!authenticatedUserId) {
                return NextResponse.json(
                    {
                        success: false,
                        code: 'AUTH_REQUIRED',
                        error: 'Authentication is required before creating a payment order.',
                    },
                    { status: 401 }
                );
            }

            if (numericSeriesId <= 0) {
                return NextResponse.json(
                    { success: false, code: 'INVALID_PRODUCT', error: 'Invalid test series selected.' },
                    { status: 400 }
                );
            }

            // Independently fetch authoritative price and status from database
            let { data: series, error: seriesErr } = await supabase
                .from('test_series')
                .select('id, title, price, price_inr, is_active')
                .eq('id', numericSeriesId)
                .maybeSingle();

            if (seriesErr) {
                return NextResponse.json(
                    { success: false, code: 'DB_ERROR', error: seriesErr.message },
                    { status: 500 }
                );
            }

            const cpaSpec = CPA_PLAN_BY_SERIES_ID[String(numericSeriesId)];
            if (!series && cpaSpec) {
                const { data: upserted } = await supabase
                    .from('test_series')
                    .upsert({
                        id: cpaSpec.dbSeriesId,
                        title: cpaSpec.title,
                        description: cpaSpec.tagline,
                        price: cpaSpec.priceInr,
                        price_inr: cpaSpec.priceInr,
                        total_tests: cpaSpec.totalPapers,
                        category: 'CPA / CMA / CIA / EA',
                        exam: 'US CPA',
                        is_active: true,
                    })
                    .select('id, title, price, price_inr, is_active')
                    .maybeSingle();
                series = upserted || {
                    id: cpaSpec.dbSeriesId,
                    title: cpaSpec.title,
                    price: cpaSpec.priceInr,
                    price_inr: cpaSpec.priceInr,
                    is_active: true,
                };
            }

            if (!series || !series.is_active) {
                return NextResponse.json(
                    {
                        success: false,
                        code: 'PRODUCT_UNAVAILABLE',
                        error: 'This test series is currently unavailable or no longer active.',
                    },
                    { status: 404 }
                );
            }

            const dbPrice = Number(series.price_inr ?? series.price);
            if (!Number.isFinite(dbPrice) || dbPrice <= 0) {
                return NextResponse.json(
                    {
                        success: false,
                        code: 'INVALID_PRICE',
                        error: 'Product pricing is invalid or unavailable.',
                    },
                    { status: 400 }
                );
            }

            // Prevent duplicate purchase if student already owns this package or global access (series_id = 0)
            const { data: existingPurchases, error: existingErr } = await supabase
                .from('purchases')
                .select('id, series_id, order_id')
                .eq('user_id', authenticatedUserId)
                .eq('status', 'success')
                .in('series_id', [0, numericSeriesId]);

            if (existingErr) {
                return NextResponse.json(
                    { success: false, code: 'DB_ERROR', error: existingErr.message },
                    { status: 500 }
                );
            }

            if (existingPurchases && existingPurchases.length > 0) {
                return NextResponse.json(
                    {
                        success: false,
                        code: 'ALREADY_PURCHASED',
                        error: 'You already have active access to this test series in your dashboard.',
                    },
                    { status: 409 }
                );
            }

            authoritativeAmountInr = dbPrice;
            resolvedProductTitle = series.title || resolvedProductTitle;
        } else if (courseId && Number.isFinite(Number(clientAmount)) && Number(clientAmount) > 0) {
            // Backward-compatible fallback for legacy /series/[id] mock IDs
            authoritativeAmountInr = Number(clientAmount);
        } else {
            return NextResponse.json(
                { success: false, code: 'INVALID_REQUEST', error: 'A valid seriesId is required.' },
                { status: 400 }
            );
        }

        if (!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
            return NextResponse.json(
                {
                    success: false,
                    code: 'GATEWAY_UNCONFIGURED',
                    sandboxAvailable: process.env.NODE_ENV !== 'production',
                    product: numericSeriesId
                      ? {
                          id: numericSeriesId,
                          title: resolvedProductTitle,
                          priceInr: authoritativeAmountInr,
                        }
                      : undefined,
                    error: 'Razorpay payment gateway keys are not configured in this environment.',
                },
                { status: 503 }
            );
        }

        const razorpay = new Razorpay({
            key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET,
        });

        const amountPaise = Math.round(authoritativeAmountInr * 100);
        const safeReceipt =
            receipt ||
            `eb_${numericSeriesId ?? 'pkg'}_${crypto.randomBytes(6).toString('hex')}`.slice(0, 40);

        const order = await razorpay.orders.create({
            amount: amountPaise,
            currency,
            receipt: safeReceipt,
            notes: {
                series_id: String(numericSeriesId ?? courseId ?? ''),
                user_id: authenticatedUserId || '',
                user_email: authenticatedUserEmail || '',
                expected_amount_inr: String(authoritativeAmountInr),
                product_title: resolvedProductTitle.slice(0, 120),
            },
        });

        return NextResponse.json({
            success: true,
            order,
            product: {
                id: numericSeriesId,
                title: resolvedProductTitle,
                priceInr: authoritativeAmountInr,
            },
        });
    } catch (error: any) {
        console.error('Razorpay Order error:', error);
        return NextResponse.json(
            {
                success: false,
                code: 'ORDER_CREATION_FAILED',
                error: error?.message || 'Failed to initiate payment order.',
            },
            { status: 500 }
        );
    }
}
