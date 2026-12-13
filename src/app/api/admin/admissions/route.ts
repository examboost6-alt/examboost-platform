import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/adminServerAuth';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  try {
    const [{ data: profiles, error }, usersRes] = await Promise.all([
      auth.supabase.from('profiles').select('*').order('created_at', { ascending: false }).limit(1000),
      auth.supabase.auth.admin.listUsers({ page: 1, perPage: 1000 }),
    ]);

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const authMap = new Map<string, any>();
    for (const u of usersRes?.data?.users || []) authMap.set(u.id, u);

    const admissions = (profiles || []).map((p: any) => {
      const au = authMap.get(p.id);
      let status: 'Verified' | 'Pending' | 'Incomplete' = 'Pending';
      if (p.admission_completed) status = 'Verified';
      else if (!p.phone || !p.target_exam) status = 'Incomplete';

      let photoUrl: string | null = null;
      if (p.photo_path) {
        const { data: pub } = auth.supabase.storage.from('student-photos').getPublicUrl(p.photo_path);
        photoUrl = pub?.publicUrl || null;
      }

      return {
        id: `ADM-${String(p.id).substring(0, 6).toUpperCase()}`,
        authId: p.id,
        name: p.full_name || au?.user_metadata?.full_name || au?.email?.split('@')[0] || 'Student',
        email: p.email || au?.email || '—',
        phone: p.phone || '—',
        photo: Boolean(p.photo_path),
        photo_path: p.photo_path || null,
        photoUrl,
        state: p.state || p.state_location || 'Not Set',
        exam: p.target_exam || 'Not Selected',
        appliedDate: p.created_at ? new Date(p.created_at).toLocaleDateString('en-IN') : '—',
        createdAt: p.created_at,
        status,
        dob: p.dob || '—',
        preparationMode: p.preparation_mode || 'Online Self Study',
      };
    });

    return NextResponse.json({ success: true, admissions });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to load admissions.' },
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
    const { authId, verified } = await req.json();
    if (!authId) {
      return NextResponse.json({ success: false, error: 'authId required.' }, { status: 400 });
    }

    const { error } = await auth.supabase
      .from('profiles')
      .update({ admission_completed: Boolean(verified) })
      .eq('id', authId);

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to update admission status.' },
      { status: 500 }
    );
  }
}
