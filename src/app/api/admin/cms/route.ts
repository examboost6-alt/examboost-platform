import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/adminServerAuth';
import type { SupabaseClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const BUCKET = 'admin-cms';
type SectionName = 'blogs' | 'coupons' | 'support' | 'jobs' | 'settings';

const DEFAULT_DATA: Record<SectionName, any> = {
  blogs: [
    {
      id: 'blog-1',
      title: 'US CPA Evolution Blueprint: Core vs Discipline Strategy (2026–27)',
      category: 'US CPA',
      status: 'Published',
      views: 4820,
      date: '2026-12-10',
      content: 'Complete breakdown of FAR, AUD, REG and choosing between BAR, ISC & TCP.',
    },
    {
      id: 'blog-2',
      title: 'How to Score 99+ Percentile in JEE Main CBT Mocks',
      category: 'Engineering',
      status: 'Published',
      views: 12450,
      date: '2026-12-08',
      content: 'Time management, numerical section accuracy, and post-mock mistake notebook workflow.',
    },
  ],
  coupons: [
    { id: 'c-1', code: 'CPABOOST20', discount: '20%', maxUses: 500, used: 64, validUntil: '2027-03-31', status: 'Active' },
    { id: 'c-2', code: 'WELCOME10', discount: '10%', maxUses: 2000, used: 312, validUntil: '2027-06-30', status: 'Active' },
    { id: 'c-3', code: 'NEETWIN30', discount: '₹300', maxUses: 300, used: 88, validUntil: '2027-05-01', status: 'Active' },
  ],
  support: [],
  jobs: [
    {
      id: 'APP-401',
      name: 'Preeti Singh',
      email: 'preeti.singh@example.com',
      role: 'US CPA Subject Matter Expert (FAR/AUD)',
      applyDate: '2026-12-09',
      exp: '4 Years',
      status: 'Shortlisted',
      ctc: '14 LPA',
    },
    {
      id: 'APP-402',
      name: 'Sunil Kumar',
      email: 'sunil.kumar@example.com',
      role: 'Physics Faculty (JEE Advanced)',
      applyDate: '2026-12-11',
      exp: '5 Years',
      status: 'Reviewing',
      ctc: '16 LPA',
    },
  ],
  settings: {
    platformName: 'ExamBoost',
    supportEmail: 'support@examboost.in',
    billingEmail: 'billing@examboost.com',
    helpline: '+91 89299 89312',
    maintenanceMode: false,
    allowNewSignups: true,
    requireEmailVerification: true,
    singleDeviceSessionGuard: true,
    razorpayLiveMode: true,
    autoEmailReceipts: true,
    updatedAt: new Date().toISOString(),
  },
};

async function ensureBucket(supabase: SupabaseClient) {
  const { data: buckets } = await supabase.storage.listBuckets();
  if (!buckets?.some((b) => b.name === BUCKET)) {
    await supabase.storage.createBucket(BUCKET, { public: false });
  }
}

async function readSection(supabase: SupabaseClient, section: SectionName) {
  try {
    await ensureBucket(supabase);
    const { data, error } = await supabase.storage.from(BUCKET).download(`${section}.json`);
    if (error || !data) {
      const seed = DEFAULT_DATA[section];
      await writeSection(supabase, section, seed);
      return seed;
    }
    const text = await data.text();
    return JSON.parse(text);
  } catch {
    return DEFAULT_DATA[section];
  }
}

async function writeSection(supabase: SupabaseClient, section: SectionName, payload: any) {
  await ensureBucket(supabase);
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(`${section}.json`, JSON.stringify(payload, null, 2), {
      upsert: true,
      contentType: 'application/json',
    });
  if (error) throw new Error(error.message);
}

export async function GET(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  const url = new URL(req.url);
  const section = url.searchParams.get('section') as SectionName | null;
  if (!section || !(section in DEFAULT_DATA)) {
    return NextResponse.json({ success: false, error: 'Valid section required.' }, { status: 400 });
  }

  const stored = await readSection(auth.supabase, section);

  // Merge live student support tickets from auth.users metadata when viewing support
  if (section === 'support') {
    const storedList = Array.isArray(stored) ? stored : [];
    const storedIds = new Set(storedList.map((t: any) => String(t.id)));
    const usersRes = await auth.supabase.auth.admin.listUsers({ page: 1, perPage: 500 });
    const liveTickets: any[] = [];
    for (const u of usersRes?.data?.users || []) {
      const tickets = u.user_metadata?.examboost_workspace?.supportTickets;
      if (Array.isArray(tickets)) {
        for (const t of tickets) {
          const tid = String(t.id || `${u.id}-${t.createdAt}`);
          if (!storedIds.has(tid)) {
            liveTickets.push({
              id: tid,
              userId: u.id,
              student: u.user_metadata?.full_name || u.email?.split('@')[0] || 'Student',
              email: u.email || '—',
              subject: t.subject || 'Student Doubt',
              message: t.message || '',
              course: t.exam || t.category || 'General',
              status: t.status || 'Open',
              priority: t.priority || 'Medium',
              time: t.createdAt || u.created_at,
              reply: t.adminReply || '',
            });
          }
        }
      }
    }
    return NextResponse.json({ success: true, data: [...liveTickets, ...storedList] });
  }

  return NextResponse.json({ success: true, data: stored });
}

export async function POST(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const body = await req.json();
    const section = body.section as SectionName;
    if (!section || !(section in DEFAULT_DATA)) {
      return NextResponse.json({ success: false, error: 'Valid section required.' }, { status: 400 });
    }

    if (section === 'settings') {
      const nextSettings = {
        ...(await readSection(auth.supabase, 'settings')),
        ...(body.data || {}),
        updatedAt: new Date().toISOString(),
      };
      await writeSection(auth.supabase, 'settings', nextSettings);
      return NextResponse.json({ success: true, data: nextSettings });
    }

    const list = await readSection(auth.supabase, section);
    const items = Array.isArray(list) ? list : [];
    const item = {
      id: body.item?.id || `${section}-${Date.now()}`,
      ...body.item,
    };
    const next = [item, ...items];
    await writeSection(auth.supabase, section, next);
    return NextResponse.json({ success: true, data: next, item });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Save failed.' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const body = await req.json();
    const section = body.section as SectionName;
    const id = String(body.id || '');
    const updates = body.updates || {};

    if (!section || !(section in DEFAULT_DATA) || !id) {
      return NextResponse.json({ success: false, error: 'section and id required.' }, { status: 400 });
    }

    const list = await readSection(auth.supabase, section);
    const items = Array.isArray(list) ? list : [];
    let found = false;
    const next = items.map((item: any) => {
      if (String(item.id) === id) {
        found = true;
        return { ...item, ...updates };
      }
      return item;
    });
    if (!found && body.fallbackItem) {
      next.unshift({ ...body.fallbackItem, ...updates, id });
    }
    await writeSection(auth.supabase, section, next);
    return NextResponse.json({ success: true, data: next });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Update failed.' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const body = await req.json();
    const section = body.section as SectionName;
    const id = String(body.id || '');
    if (!section || !(section in DEFAULT_DATA) || !id) {
      return NextResponse.json({ success: false, error: 'section and id required.' }, { status: 400 });
    }
    const list = await readSection(auth.supabase, section);
    const items = Array.isArray(list) ? list : [];
    const next = items.filter((item: any) => String(item.id) !== id);
    await writeSection(auth.supabase, section, next);
    return NextResponse.json({ success: true, data: next });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Delete failed.' }, { status: 500 });
  }
}
