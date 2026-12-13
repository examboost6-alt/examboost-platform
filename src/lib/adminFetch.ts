import { getSupabaseClient } from '@/lib/supabaseClient';

export async function adminFetch(input: string, init: RequestInit = {}) {
  const supabase = getSupabaseClient();
  const sessionRes = supabase ? await supabase.auth.getSession() : null;
  const token = sessionRes?.data?.session?.access_token;
  if (!token) {
    throw new Error('Admin session unavailable. Please log in again.');
  }

  const headers = new Headers(init.headers || {});
  headers.set('Authorization', `Bearer ${token}`);
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const res = await fetch(input, {
    ...init,
    cache: 'no-store',
    headers,
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok || json?.success === false) {
    throw new Error(json?.error || `Request failed (${res.status})`);
  }
  return json;
}
