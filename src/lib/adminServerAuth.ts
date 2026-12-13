import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';

export const ADMIN_EMAILS = new Set([
  'harshbudhauliya892@gmail.com',
  'pokicrazyyz@gmail.com',
]);

export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function verifyAdminRequest(req: Request): Promise<
  | { ok: true; supabase: SupabaseClient; user: User }
  | { ok: false; status: number; error: string }
> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { ok: false, status: 500, error: 'Database configuration missing.' };
  }

  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return { ok: false, status: 401, error: 'Admin authentication required.' };
  }

  const { data: callerRes, error: callerErr } = await supabase.auth.getUser(token);
  if (callerErr || !callerRes?.user) {
    return { ok: false, status: 401, error: 'Invalid or expired admin session.' };
  }

  const callerEmail = (callerRes.user.email || '').toLowerCase();
  if (!ADMIN_EMAILS.has(callerEmail)) {
    const { data: callerProfile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', callerRes.user.id)
      .maybeSingle();

    if (callerProfile?.role !== 'admin') {
      return { ok: false, status: 403, error: 'Admin role required.' };
    }
  }

  return { ok: true, supabase, user: callerRes.user };
}
