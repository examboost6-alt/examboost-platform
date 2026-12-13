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
      { success: false, error: 'Authentication service unavailable.' },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const email = String(body.email || '').trim().toLowerCase();
    const redirectDest = String(body.redirectDest || '/exams').trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const user = await findAuthUserByEmail(supabase, email);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'No account found with this email address. Please sign up first.' },
        { status: 404 }
      );
    }

    if (user.email_confirmed_at) {
      return NextResponse.json(
        { success: false, error: 'This email is already verified! You can log in directly.' },
        { status: 400 }
      );
    }

    const origin = resolveSiteOrigin(req);
    const safeRedirect =
      redirectDest.startsWith('/') && !redirectDest.startsWith('//') ? redirectDest : '/exams';

    const { data: linkData, error: linkErr } = await supabase.auth.admin.generateLink({
      type: 'magiclink',
      email,
    });

    if (linkErr || !linkData?.properties?.hashed_token) {
      return NextResponse.json(
        { success: false, error: linkErr?.message || 'Unable to generate verification link.' },
        { status: 500 }
      );
    }

    const verifyUrl = `${origin}/auth/callback?token_hash=${encodeURIComponent(
      linkData.properties.hashed_token
    )}&type=magiclink&redirect=${encodeURIComponent(safeRedirect)}`;

    const meta = (user.user_metadata || {}) as any;
    const mailRes = await sendVerificationEmail({
      to: email,
      studentName: String(meta.full_name || email.split('@')[0] || 'Student'),
      targetExam: String(meta.target_exam || ''),
      verifyUrl,
    });

    if (!mailRes.sent) {
      return NextResponse.json(
        {
          success: false,
          error: `Could not resend verification email (${mailRes.reason || mailRes.provider}).`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      provider: mailRes.provider,
      message: `Fresh confirmation link dispatched to ${email}.`,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Could not resend confirmation link.' },
      { status: 500 }
    );
  }
}
