async function loadNodemailer(): Promise<any> {
  const mod: any = await import('nodemailer');
  return mod?.default || mod;
}

function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface AuthEmailResult {
  sent: boolean;
  provider: 'resend' | 'smtp' | 'gmail' | 'none';
  reason?: string;
}

export async function sendVerificationEmail(params: {
  to: string;
  studentName: string;
  targetExam: string;
  verifyUrl: string;
}): Promise<AuthEmailResult> {
  const { to, studentName, targetExam, verifyUrl } = params;
  const subject = 'Confirm your ExamBoost account — Verify Email';

  const html = `
  <div style="margin:0;padding:24px;background:#F4F8FD;font-family:Arial,Helvetica,sans-serif;color:#142B50;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;">
      <tr>
        <td style="background:#142B50;padding:24px 28px;border-bottom:4px solid #FF7014;">
          <div style="font-size:20px;font-weight:800;color:#FFFFFF;letter-spacing:0.5px;">EXAMBOOST</div>
          <div style="font-size:12px;color:#BAE6FD;margin-top:4px;">Account Verification • Activate Your Exam Preparation Portal</div>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <p style="margin:0 0 12px;font-size:15px;">Hi <strong>${escapeHtml(studentName || 'Student')}</strong>,</p>
          <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#475569;">
            Welcome to ExamBoost! Click the button below to verify your email address and activate your account${
              targetExam
                ? ` for <strong style="color:#142B50;">${escapeHtml(targetExam)}</strong>`
                : ''
            }.
          </p>

          <div style="margin:24px 0;text-align:center;">
            <a href="${escapeHtml(verifyUrl)}" style="display:inline-block;background:#FF7014;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:14px;padding:14px 28px;border-radius:12px;">
              Verify Email &amp; Activate Account &rarr;
            </a>
          </div>

          <p style="margin:18px 0 6px;font-size:12px;color:#64748B;">
            If the button above doesn&apos;t work, copy and paste this verification link into your browser:
          </p>
          <p style="margin:0;padding:10px 12px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;font-size:11px;color:#164A83;word-break:break-all;">
            ${escapeHtml(verifyUrl)}
          </p>
        </td>
      </tr>
      <tr>
        <td style="background:#F8FAFC;padding:14px 28px;border-top:1px solid #E2E8F0;text-align:center;font-size:11px;color:#64748B;">
          ExamBoost Online Exams &bull; Support: support@examboost.in
        </td>
      </tr>
    </table>
  </div>`;

  const fromAddress =
    process.env.EMAIL_FROM ||
    process.env.SMTP_FROM ||
    process.env.SMTP_USER ||
    process.env.GMAIL_USER ||
    'ExamBoost <info@examboost.in>';

  // 1. Resend API
  if (process.env.RESEND_API_KEY) {
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [to],
          subject,
          html,
        }),
      });
      if (resp.ok) {
        return { sent: true, provider: 'resend' };
      }
      const errText = await resp.text();
      return { sent: false, provider: 'resend', reason: errText.slice(0, 180) };
    } catch (err: any) {
      return { sent: false, provider: 'resend', reason: err?.message || 'RESEND_FAILED' };
    }
  }

  // 2. Custom SMTP
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const nodemailer = await loadNodemailer();
      const port = Number(process.env.SMTP_PORT || 587);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: fromAddress,
        to,
        subject,
        html,
      });
      return { sent: true, provider: 'smtp' };
    } catch (err: any) {
      return { sent: false, provider: 'smtp', reason: err?.message || 'SMTP_FAILED' };
    }
  }

  // 3. Gmail App Password SMTP
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    try {
      const nodemailer = await loadNodemailer();
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      });
      await transporter.sendMail({
        from: `ExamBoost <${process.env.GMAIL_USER}>`,
        to,
        subject,
        html,
      });
      return { sent: true, provider: 'gmail' };
    } catch (err: any) {
      return { sent: false, provider: 'gmail', reason: err?.message || 'GMAIL_FAILED' };
    }
  }

  return {
    sent: false,
    provider: 'none',
    reason: 'EMAIL_PROVIDER_NOT_CONFIGURED',
  };
}

export function resolveSiteOrigin(req: Request): string {
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host') || '';
  const proto =
    req.headers.get('x-forwarded-proto') ||
    (host.includes('localhost') || host.includes('127.0.0.1') ? 'http' : 'https');
  if (host) {
    return `${proto}://${host}`;
  }
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://www.examboost.in';
}
