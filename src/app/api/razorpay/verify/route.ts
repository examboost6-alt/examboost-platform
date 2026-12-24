import { NextResponse } from 'next/server';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import { createClient } from '@supabase/supabase-js';
import { resolveEngineeringSeriesId } from '@/lib/engineeringPlans';
import { resolveMedicalSeriesId } from '@/lib/medicalPlans';
import { CPA_PLAN_BY_SERIES_ID, resolveCpaSeriesId } from '@/lib/cpaPlans';
import {
    buildPurchaseReceiptPayload,
    sendPurchaseReceiptEmail,
    type EmailSendResult,
} from '@/lib/purchaseReceipt';

function getSupabaseAdmin() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return null;
    return createClient(url, key, {
        auth: { autoRefreshToken: false, persistSession: false },
    });
}

export async function POST(req: Request) {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
        return NextResponse.json(
            { success: false, code: 'SUPABASE_UNCONFIGURED', error: 'Supabase environment variables missing' },
            { status: 500 }
        );
    }

    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            userId: bodyUserId,
            seriesId,
            amount: clientAmount,
        } = await req.json();

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return NextResponse.json(
                { success: false, code: 'MISSING_PAYMENT_PARAMS', error: 'Missing required payment verification fields.' },
                { status: 400 }
            );
        }

        const secret = process.env.RAZORPAY_KEY_SECRET;
        const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
        if (!secret || !keyId) {
            return NextResponse.json(
                { success: false, code: 'GATEWAY_UNCONFIGURED', error: 'Razorpay secret is not configured.' },
                { status: 503 }
            );
        }

        // Authenticate caller via Bearer token when available
        let verifiedUserId = bodyUserId as string | undefined;
        let verifiedUserEmail = '';
        let verifiedUserName = '';
        const authHeader = req.headers.get('authorization') || '';
        const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
        if (token) {
            const { data: userRes, error: authErr } = await supabase.auth.getUser(token);
            if (authErr || !userRes?.user) {
                return NextResponse.json(
                    { success: false, code: 'SESSION_EXPIRED', error: 'Session expired. Please sign in again.' },
                    { status: 401 }
                );
            }
            if (verifiedUserId && verifiedUserId !== userRes.user.id) {
                return NextResponse.json(
                    { success: false, code: 'USER_MISMATCH', error: 'Authenticated user does not match order user.' },
                    { status: 403 }
                );
            }
            verifiedUserId = userRes.user.id;
            verifiedUserEmail = userRes.user.email || '';
            verifiedUserName =
                userRes.user.user_metadata?.full_name ||
                userRes.user.user_metadata?.first_name ||
                verifiedUserEmail.split('@')[0] ||
                'Student';
        }

        if (!verifiedUserId) {
            return NextResponse.json(
                { success: false, code: 'AUTH_REQUIRED', error: 'User identity is required to verify purchase.' },
                { status: 401 }
            );
        }

        // 1. Verify HMAC-SHA256 signature with timing-safe comparison
        const payload = `${razorpay_order_id}|${razorpay_payment_id}`;
        const expectedSignature = crypto
            .createHmac('sha256', secret)
            .update(payload)
            .digest('hex');

        const sigBuf = Buffer.from(String(razorpay_signature));
        const expBuf = Buffer.from(expectedSignature);
        const isAuthentic = sigBuf.length === expBuf.length && crypto.timingSafeEqual(sigBuf, expBuf);

        if (!isAuthentic) {
            return NextResponse.json(
                { success: false, code: 'INVALID_SIGNATURE', error: 'Invalid payment signature.' },
                { status: 400 }
            );
        }

        // 2. Resolve numeric series ID cleanly (supports numeric IDs and Engineering/Medical/CPA plan slugs)
        const directNum = Number(seriesId);
        const mappedSlugId =
            resolveCpaSeriesId(seriesId) ??
            resolveMedicalSeriesId(seriesId) ??
            resolveEngineeringSeriesId(seriesId);
        const numExtracted = String(seriesId || '').replace(/[^0-9]/g, '');
        const numericSeriesId =
            Number.isInteger(directNum) && directNum > 0
                ? directNum
                : mappedSlugId
                  ? mappedSlugId
                  : numExtracted
                    ? parseInt(numExtracted, 10)
                    : -1;

        // 3. Idempotency check for duplicate Razorpay callbacks
        const { data: duplicateByPayment } = await supabase
            .from('purchases')
            .select('id, user_id, series_id, amount, order_id, payment_id, status, created_at')
            .or(`payment_id.eq.${razorpay_payment_id},order_id.eq.${razorpay_order_id}`)
            .eq('status', 'success')
            .limit(1);

        if (duplicateByPayment && duplicateByPayment.length > 0) {
            const existing = duplicateByPayment[0];
            if (existing.user_id !== verifiedUserId) {
                return NextResponse.json(
                    { success: false, code: 'PAYMENT_ALREADY_CLAIMED', error: 'This payment ID is already linked to another account.' },
                    { status: 409 }
                );
            }
            return NextResponse.json({
                success: true,
                alreadyVerified: true,
                purchase: existing,
                message: 'Payment already verified and package unlocked.',
            });
        }

        // 4. Authoritative backend lookup of product price from test_series
        let authoritativeAmountInr: number | null = null;
        let productTitle = 'ExamBoost Test Series';
        let dbSeriesRow: any = null;

        if (numericSeriesId > 0) {
            const { data: series, error: seriesErr } = await supabase
                .from('test_series')
                .select('*')
                .eq('id', numericSeriesId)
                .maybeSingle();

            if (!seriesErr && series) {
                dbSeriesRow = series;
                const dbPrice = Number(series.price_inr ?? series.price);
                if (Number.isFinite(dbPrice) && dbPrice > 0) {
                    authoritativeAmountInr = dbPrice;
                    productTitle = series.title || productTitle;
                }
            } else if (CPA_PLAN_BY_SERIES_ID[String(numericSeriesId)]) {
                const cpaSpec = CPA_PLAN_BY_SERIES_ID[String(numericSeriesId)];
                authoritativeAmountInr = cpaSpec.priceInr;
                productTitle = cpaSpec.title;
                await supabase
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
                    .select('id')
                    .maybeSingle();
            }
        }

        // 5. Server-to-server verification with Razorpay API (amount & payment capture status)
        const razorpay = new Razorpay({ key_id: keyId, key_secret: secret });
        const [rzpOrder, rzpPayment] = await Promise.all([
            razorpay.orders.fetch(razorpay_order_id),
            razorpay.payments.fetch(razorpay_payment_id),
        ]);

        if (!rzpOrder || !rzpPayment) {
            return NextResponse.json(
                { success: false, code: 'GATEWAY_LOOKUP_FAILED', error: 'Unable to confirm payment with gateway.' },
                { status: 502 }
            );
        }

        if (rzpPayment.order_id !== razorpay_order_id) {
            return NextResponse.json(
                { success: false, code: 'ORDER_MISMATCH', error: 'Payment does not belong to this order.' },
                { status: 400 }
            );
        }

        if (rzpPayment.status === 'failed') {
            return NextResponse.json(
                {
                    success: false,
                    code: 'PAYMENT_FAILED',
                    error: rzpPayment.error_description || 'Payment failed at the gateway.',
                },
                { status: 400 }
            );
        }

        if (rzpPayment.status === 'created') {
            return NextResponse.json(
                {
                    success: false,
                    pending: true,
                    code: 'PAYMENT_PENDING',
                    error: 'Payment is still pending confirmation from your bank. Access will unlock automatically once captured.',
                },
                { status: 202 }
            );
        }

        if (rzpPayment.status !== 'captured' && rzpPayment.status !== 'authorized') {
            return NextResponse.json(
                {
                    success: false,
                    code: 'UNEXPECTED_PAYMENT_STATUS',
                    error: `Payment status is "${rzpPayment.status}". Access cannot be granted yet.`,
                },
                { status: 400 }
            );
        }

        const expectedInr = authoritativeAmountInr ?? Number(clientAmount);
        if (!Number.isFinite(expectedInr) || expectedInr <= 0) {
            return NextResponse.json(
                { success: false, code: 'INVALID_PRICE', error: 'Unable to verify expected package amount.' },
                { status: 400 }
            );
        }

        const expectedPaise = Math.round(expectedInr * 100);
        if (Number(rzpPayment.amount) !== expectedPaise || Number(rzpOrder.amount) !== expectedPaise || rzpPayment.currency !== 'INR') {
            return NextResponse.json(
                {
                    success: false,
                    code: 'AMOUNT_MISMATCH',
                    error: 'Paid amount does not match the official package price.',
                },
                { status: 400 }
            );
        }

        // 6. Check if user already has an active purchase for this series
        const { data: ownedRows } = await supabase
            .from('purchases')
            .select('id, series_id, amount, order_id, payment_id, status, created_at')
            .eq('user_id', verifiedUserId)
            .eq('status', 'success')
            .in('series_id', [0, numericSeriesId])
            .limit(1);

        if (ownedRows && ownedRows.length > 0) {
            return NextResponse.json({
                success: true,
                alreadyVerified: true,
                purchase: ownedRows[0],
                message: 'Package is already active on your account.',
            });
        }

        // 7. Record verified purchase in database
        const { data: inserted, error: insertError } = await supabase
            .from('purchases')
            .insert({
                user_id: verifiedUserId,
                series_id: numericSeriesId,
                amount: expectedInr,
                order_id: razorpay_order_id,
                payment_id: razorpay_payment_id,
                status: 'success',
            })
            .select()
            .single();

        if (insertError) {
            console.error('Database error storing purchase:', insertError);
            return NextResponse.json(
                { success: false, code: 'DB_ERROR', error: 'Database error storing purchase.' },
                { status: 500 }
            );
        }

        // 8. Automatically generate PDF receipt and email directly to student
        let emailReceipt: EmailSendResult | null = null;
        try {
            if (!verifiedUserEmail) {
                const { data: uLookup } = await supabase.auth.admin.getUserById(verifiedUserId);
                verifiedUserEmail = uLookup?.user?.email || '';
                verifiedUserName =
                    verifiedUserName ||
                    uLookup?.user?.user_metadata?.full_name ||
                    verifiedUserEmail.split('@')[0] ||
                    'Student';
            }
            const receiptPayload = buildPurchaseReceiptPayload({
                purchaseId: inserted.id,
                orderId: razorpay_order_id,
                paymentId: razorpay_payment_id,
                seriesId: numericSeriesId,
                amountPaid: expectedInr,
                purchasedAtIso: inserted.created_at,
                studentId: verifiedUserId,
                studentName: verifiedUserName || 'Student',
                studentEmail: verifiedUserEmail,
                dbSeries: dbSeriesRow,
            });
            emailReceipt = await sendPurchaseReceiptEmail(receiptPayload);
        } catch (receiptErr) {
            console.error('Receipt automation error (verify):', receiptErr);
        }

        return NextResponse.json({
            success: true,
            purchase: inserted,
            product: {
                id: numericSeriesId,
                title: productTitle,
                priceInr: expectedInr,
            },
            emailReceipt,
            message: 'Payment verified and recorded successfully',
        });
    } catch (error: any) {
        console.error('Verify route error:', error);
        return NextResponse.json(
            { success: false, code: 'VERIFICATION_ERROR', error: error?.message || 'Payment verification failed.' },
            { status: 500 }
        );
    }
}
