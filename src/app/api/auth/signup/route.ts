import { NextResponse } from 'next/server';
import { getSupabaseAdminClient } from '@/lib/adminServerAuth';
import { resolveSiteOrigin, sendVerificationEmail } from '@/lib/authMailer';

export const dynamic = 'force-dynamic';

async function findAuthUserByEmail(supabase: any, emailLower: string) {
  for (let page = 1; page <= 10; page++) {
    const res = await supabase.auth.admin.listUsers({ page, perPage: 1000 });
    const users = res?.data?.users || [];
    const hit = users.find((u: any) => String(u.email || '').toLowerCase() === emailLower);
    if (hit) return hit;
    if (users.length < 1000) break;
  }
  return null;
}

export async function POST(req: Request) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      { success: false, error: 'Authentication service is not configured.' },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const firstName = String(body.firstName || '').trim();
    const lastName = String(body.lastName || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').replace(/\D/g, '');
    const state = String(body.state || '').trim();
    const targetExam = String(body.targetExam || '').trim();
    const intentGoal = String(body.intentGoal || 'explore_series').trim();
    const password = String(body.password || '');
    const redirectDest = String(body.redirectDest || '/exams').trim();

    if (!firstName || firstName.length < 2) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid first name (minimum 2 characters).' },
        { status: 400 }
      );
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }
    if (phone.length < 7 || phone.length > 15) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid phone / WhatsApp number.' },
        { status: 400 }
      );
    }
    if (!state) {
      return NextResponse.json(
        { success: false, error: 'Please select your State or Region.' },
        { status: 400 }
      );
    }
    if (!targetExam) {
      return NextResponse.json(
        { success: false, error: 'Please select your target exam.' },
        { status: 400 }
      );
    }
    if (!password || password.length < 8) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 8 characters long.' },
        { status: 400 }
      );
    }

    const fullName = `${firstName} ${lastName}`.trim();
    const userMetadata = {
      first_name: firstName,
      last_name: lastName,
      full_name: fullName,
      phone,
      state,
      target_exam: targetExam,
      intent_goal: intentGoal,
    };

    const existing = await findAuthUserByEmail(supabase, email);
    if (existing) {
      if (existing.email_confirmed_at) {
        return NextResponse.json(
          {
            success: false,
            error:
              'An account with this email address already exists! Click "Login instead" to sign in.',
          },
          { status: 409 }
        );
      }

      // Unconfirmed user retrying signup: remove stale unconfirmed shell so fresh signup link generates cleanly
      await supabase.from('profiles').delete().eq('id', existing.id);
      await supabase.auth.admin.deleteUser(existing.id);
    }

    const origin = resolveSiteOrigin(req);
    const safeRedirect =
      redirectDest.startsWith('/') && !redirectDest.startsWith('//') ? redirectDest : '/exams';
    const callbackBase = `${origin}/auth/callback?redirect=${encodeURIComponent(safeRedirect)}`;

    const { data: linkData, error: linkErr } = await supabase.auth.admin.generateLink({
      type: 'signup',
      email,
      password,
      options: {
        data: userMetadata,
        redirectTo: callbackBase,
      },
    });

    if (linkErr || !linkData?.user || !linkData?.properties?.hashed_token) {
      return NextResponse.json(
        {
          success: false,
          error: linkErr?.message || 'Unable to generate verification link. Please try again.',
        },
        { status: 400 }
      );
    }

    const userId = linkData.user.id;
    const hashedToken = linkData.properties.hashed_token;
    const verifyUrl = `${origin}/auth/callback?token_hash=${encodeURIComponent(
      hashedToken
    )}&type=signup&redirect=${encodeURIComponent(safeRedirect)}`;

    // Save initial profile row so student details exist cleanly once verified
    await supabase.from('profiles').upsert({
      id: userId,
      email,
      full_name: fullName,
      phone,
      state,
      target_exam: targetExam,
      role: 'student',
      admission_completed: true,
    });

    const mailRes = await sendVerificationEmail({
      to: email,
      studentName: fullName,
      targetExam,
      verifyUrl,
    });

    if (!mailRes.sent) {
      // Roll back unconfirmed user only if mailer completely failed due to provider missing/error?
      // Better: report clear actionable error so they aren't left wondering why mail didn't arrive!
      await supabase.from('profiles').delete().eq('id', userId);
      await supabase.auth.admin.deleteUser(userId);
      return NextResponse.json(
        {
          success: false,
          error:
            mailRes.reason === 'EMAIL_PROVIDER_NOT_CONFIGURED'
              ? 'Email server is not configured on Vercel yet (add GMAIL_USER & GMAIL_APP_PASSWORD in Vercel Environment Variables and redeploy).'
              : `Could not send verification email (${mailRes.reason || mailRes.provider}). Please try again or contact support.`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      provider: mailRes.provider,
      message: `Confirmation link sent to ${email} via ${mailRes.provider}.`,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Signup failed. Please try again.' },
      { status: 500 }
    );
  }
}
