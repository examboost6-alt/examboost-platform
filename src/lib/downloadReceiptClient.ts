import { getSupabaseClient } from './supabaseClient';

export async function downloadStudentReceiptPdf(orderId: string): Promise<{
  ok: boolean;
  error?: string;
}> {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return { ok: false, error: 'Authentication client unavailable.' };
    }
    const { data } = await supabase.auth.getSession();
    const token = data?.session?.access_token;
    if (!token) {
      return { ok: false, error: 'Please sign in to download your receipt.' };
    }

    const res = await fetch(
      `/api/student/receipt?orderId=${encodeURIComponent(orderId)}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      }
    );

    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      return { ok: false, error: json?.error || 'Could not download receipt.' };
    }

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeOrder = orderId.replace(/[^a-zA-Z0-9_-]/g, '') || 'Receipt';
    link.href = url;
    link.download = `ExamBoost-Receipt-${safeOrder}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => window.URL.revokeObjectURL(url), 1500);
    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || 'Download failed.' };
  }
}
