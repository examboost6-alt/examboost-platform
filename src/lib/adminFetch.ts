import { getSupabaseClient } from '@/lib/supabaseClient';

export async function adminFetch(input: string, init: RequestInit = {}) {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  let { data: sessionData } = await supabase.auth.getSession();
  let token = sessionData?.session?.access_token;

  if (!token) {
    const { data: refreshed } = await supabase.auth.refreshSession();
    token = refreshed?.session?.access_token;
  }

  if (!token) {
    throw new Error('Admin session unavailable. Please sign in again at /login.');
  }

  const execute = async (bearer: string) => {
    const headers = new Headers(init.headers || {});
    headers.set('Authorization', `Bearer ${bearer}`);
    if (init.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }
    return fetch(input, {
      ...init,
      cache: 'no-store',
      headers,
    });
  };

  let res = await execute(token);

  // Retry once with refreshed JWT if session expired right before request
  if (res.status === 401) {
    const { data: refreshed } = await supabase.auth.refreshSession();
    const newToken = refreshed?.session?.access_token;
    if (newToken && newToken !== token) {
      res = await execute(newToken);
    }
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok || json?.success === false) {
    throw new Error(json?.error || `Request failed (${res.status})`);
  }
  return json;
}
