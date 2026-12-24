import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';
import {
  buildEntitlementPackage,
  buildWorkspacesFromPackages,
  type CustomTestRecord,
  type DashboardNotification,
  type EntitledPackage,
  type EntitledWorkspace,
  type InProgressTestState,
  type SavedBookmarkItem,
  type StoredTestAttempt,
  type SupportTicketRecord,
} from './studentEntitlements';

export interface StudentWorkspacePersistedMeta {
  testAttempts?: StoredTestAttempt[];
  bookmarks?: SavedBookmarkItem[];
  inProgressTests?: Record<string, InProgressTestState>;
  customTests?: CustomTestRecord[];
  readNotifications?: string[];
  supportTickets?: SupportTicketRecord[];
}

export function getSupabaseServerAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function authenticateStudentRequest(req: Request): Promise<
  | { ok: true; user: User; supabase: SupabaseClient }
  | { ok: false; status: number; error: string }
> {
  const supabase = getSupabaseServerAdmin();
  if (!supabase) {
    return { ok: false, status: 500, error: 'Supabase configuration missing.' };
  }

  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : '';
  if (!token) {
    return { ok: false, status: 401, error: 'Authentication required.' };
  }

  const { data: userRes, error: authErr } = await supabase.auth.getUser(token);
  if (authErr || !userRes?.user) {
    return { ok: false, status: 401, error: 'Session expired or invalid.' };
  }

  return { ok: true, user: userRes.user, supabase };
}

export async function loadStudentEntitlementsFromDb(
  supabase: SupabaseClient,
  userId: string
): Promise<{
  packages: EntitledPackage[];
  workspaces: EntitledWorkspace[];
  hasAllAccess: boolean;
}> {
  const { data: purchaseRows, error: pErr } = await supabase
    .from('purchases')
    .select('id, user_id, series_id, amount, order_id, payment_id, status, created_at')
    .eq('user_id', userId)
    .eq('status', 'success')
    .order('created_at', { ascending: false });

  if (pErr) {
    throw new Error(pErr.message);
  }

  const seriesIds = Array.from(
    new Set(
      (purchaseRows || [])
        .map((p: any) => Number(p.series_id))
        .filter((n) => Number.isFinite(n))
    )
  );

  const seriesMap = new Map<number, any>();
  const testsBySeries = new Map<number, any[]>();

  if (seriesIds.length > 0) {
    const [{ data: seriesRows }, { data: testRows }] = await Promise.all([
      supabase
        .from('test_series')
        .select('id, title, description, price, price_inr, total_tests, category, exam, thumbnail_url, is_active')
        .in('id', seriesIds),
      supabase
        .from('tests')
        .select('id, series_id, title, type, duration_minutes, total_questions, is_free')
        .in('series_id', seriesIds),
    ]);

    for (const s of seriesRows || []) {
      seriesMap.set(Number(s.id), s);
    }
    for (const t of testRows || []) {
      const sid = Number(t.series_id);
      const arr = testsBySeries.get(sid) || [];
      arr.push(t);
      testsBySeries.set(sid, arr);
    }
  }

  const packages: EntitledPackage[] = [];
  for (const p of purchaseRows || []) {
    const sid = Number(p.series_id);
    const pkg = buildEntitlementPackage(
      p,
      seriesMap.get(sid) || null,
      testsBySeries.get(sid) || []
    );
    if (pkg) packages.push(pkg);
  }

  const hasAllAccess = seriesIds.includes(0);
  const workspaces = buildWorkspacesFromPackages(packages, hasAllAccess);

  return { packages, workspaces, hasAllAccess };
}

export function isKnownFreeTestId(testId: string): boolean {
  const cleanId = String(testId || '').trim();
  return (
    cleanId === 'mock-eng-1-test-1' ||
    cleanId === 'mock-eng-2-test-1' ||
    cleanId === 'mock-eng-2-test-2' ||
    cleanId === 'mock-eng-2-test-3' ||
    cleanId === 'mock-eng-basic-test-1' ||
    cleanId === 'mock-eng-premium-test-1' ||
    cleanId === 'mock-eng-elite-test-1' ||
    cleanId === 'mock-eng-main-basic-test-1' ||
    cleanId === 'mock-eng-main-premium-test-1' ||
    cleanId === 'mock-eng-main-elite-test-1' ||
    cleanId === 'mock-eng-adv-basic-test-1' ||
    cleanId === 'mock-eng-adv-premium-test-1' ||
    cleanId === 'mock-eng-adv-elite-test-1' ||
    cleanId === 'mock-med-1-test-1' ||
    cleanId === 'mock-cpa-1-test-1' ||
    cleanId === 'mock-cpa-basic-test-1' ||
    cleanId === 'mock-cpa-premium-test-1' ||
    cleanId === 'mock-cpa-elite-test-1' ||
    cleanId === 'mock-cpa-far-pack-test-1' ||
    cleanId === 'mock-cpa-aud-pack-test-1' ||
    cleanId === 'mock-cpa-reg-pack-test-1' ||
    cleanId === 'mock-cpa-bar-pack-test-1' ||
    cleanId === 'mock-cpa-isc-pack-test-1' ||
    cleanId === 'mock-cpa-tcp-pack-test-1' ||
    cleanId === 'mock-cpa-diagnostic' ||
    cleanId.includes('daily-challenge')
  );
}

export async function isTestAuthorizedForStudent(
  supabase: SupabaseClient,
  userId: string,
  testId: string
): Promise<{
  authorized: boolean;
  reason?: string;
  isFreeTest?: boolean;
}> {
  const cleanId = String(testId || '').trim();
  if (!cleanId) {
    return { authorized: false, reason: 'Invalid test identifier.' };
  }

  // Known free diagnostic tests on public series
  if (isKnownFreeTestId(cleanId)) {
    return { authorized: true, isFreeTest: true };
  }

  // Numeric DB test ID check
  if (/^\d+$/.test(cleanId)) {
    const dbId = parseInt(cleanId, 10);
    const { data: testRow } = await supabase
      .from('tests')
      .select('id, series_id, is_free')
      .eq('id', dbId)
      .maybeSingle();

    if (!testRow) {
      return { authorized: false, reason: 'Requested test was not found.' };
    }
    if (testRow.is_free) {
      return { authorized: true, isFreeTest: true };
    }

    const { packages, hasAllAccess } = await loadStudentEntitlementsFromDb(supabase, userId);
    const activeOwnedIds = new Set(packages.filter((p) => p.isActive).map((p) => p.seriesId));
    if (hasAllAccess || activeOwnedIds.has(Number(testRow.series_id))) {
      return { authorized: true };
    }
    return {
      authorized: false,
      reason: 'An active purchased test series package is required to access this test.',
    };
  }

  const { workspaces, packages, hasAllAccess } = await loadStudentEntitlementsFromDb(supabase, userId);
  const hasAnyActive = packages.some((p) => p.isActive);

  if (hasAllAccess && hasAnyActive) {
    return { authorized: true };
  }

  if (cleanId.includes('ai-mock')) {
    const hasCustomEntitled = workspaces.some((w) => w.allowCustomBuilder);
    if (hasCustomEntitled) return { authorized: true };
    return {
      authorized: false,
      reason: 'Custom AI Test Builder requires an active JEE or NEET package.',
    };
  }

  if (cleanId.startsWith('mock-eng-2') || cleanId.startsWith('mock-eng-adv')) {
    const ok = workspaces.some((w) => w.workspaceKey === 'jee-advanced');
    return ok
      ? { authorized: true }
      : { authorized: false, reason: 'JEE Advanced package entitlement is required.' };
  }

  if (
    cleanId.startsWith('mock-eng-1') ||
    cleanId.startsWith('mock-eng-main') ||
    cleanId.startsWith('mock-eng-basic') ||
    cleanId.startsWith('mock-eng-premium') ||
    cleanId.startsWith('mock-eng-elite')
  ) {
    const ok = workspaces.some(
      (w) => w.workspaceKey === 'jee-main' || w.workspaceKey === 'jee-advanced'
    );
    return ok
      ? { authorized: true }
      : { authorized: false, reason: 'JEE Main package entitlement is required.' };
  }

  if (cleanId.startsWith('mock-med-1')) {
    if (cleanId.includes('intensive')) {
      const ok = workspaces.some((w) => w.workspaceKey === 'neet' && w.isElite);
      return ok
        ? { authorized: true }
        : { authorized: false, reason: 'NEET Elite intensive mocks require an active NEET Elite package.' };
    }
    const ok = workspaces.some((w) => w.workspaceKey === 'neet');
    return ok
      ? { authorized: true }
      : { authorized: false, reason: 'NEET package entitlement is required.' };
  }

  if (cleanId.startsWith('mock-cpa-')) {
    const ok = workspaces.some((w) => w.workspaceKey === 'finance-accounting');
    return ok
      ? { authorized: true }
      : { authorized: false, reason: 'US CPA Test Series package entitlement is required.' };
  }

  return hasAnyActive
    ? { authorized: true }
    : { authorized: false, reason: 'No active test series entitlement found.' };
}

export function extractWorkspaceMeta(user: User): StudentWorkspacePersistedMeta {
  const raw = (user.user_metadata || {}) as any;
  const ws = raw.examboost_workspace || {};
  return {
    testAttempts: Array.isArray(ws.testAttempts) ? ws.testAttempts : [],
    bookmarks: Array.isArray(ws.bookmarks) ? ws.bookmarks : [],
    inProgressTests:
      ws.inProgressTests && typeof ws.inProgressTests === 'object' ? ws.inProgressTests : {},
    customTests: Array.isArray(ws.customTests) ? ws.customTests : [],
    readNotifications: Array.isArray(ws.readNotifications) ? ws.readNotifications : [],
    supportTickets: Array.isArray(ws.supportTickets) ? ws.supportTickets : [],
  };
}

export async function saveWorkspaceMeta(
  supabase: SupabaseClient,
  user: User,
  updater: (current: StudentWorkspacePersistedMeta) => StudentWorkspacePersistedMeta
): Promise<StudentWorkspacePersistedMeta> {
  // Re-fetch latest metadata to avoid race overwrites
  const { data: latest } = await supabase.auth.admin.getUserById(user.id);
  const freshUser = latest?.user || user;
  const currentMeta = (freshUser.user_metadata || {}) as Record<string, any>;
  const currentWs = extractWorkspaceMeta(freshUser);
  const nextWs = updater(currentWs);

  await supabase.auth.admin.updateUserById(user.id, {
    user_metadata: {
      ...currentMeta,
      examboost_workspace: nextWs,
    },
  });

  return nextWs;
}

export function generateGenuineNotifications(
  packages: EntitledPackage[],
  workspaces: EntitledWorkspace[],
  readIds: string[]
): DashboardNotification[] {
  const notifications: DashboardNotification[] = [];
  const readSet = new Set(readIds);

  // 1. Payment confirmations from actual verified purchases
  for (const pkg of packages) {
    const id = `notif-pay-${pkg.purchaseId}`;
    notifications.push({
      id,
      type: 'payment',
      title: `Package Unlocked: ${pkg.title}`,
      message: `Your payment verification succeeded for ${pkg.title} (Order ${pkg.orderId}). All included resources are active in your workspace.`,
      createdAt: pkg.purchaseDate,
      read: readSet.has(id),
    });

    // 2. Expiry alerts ONLY when a genuine expiresAt exists and is expired or <= 30 days left
    if (pkg.expiresAt) {
      const expMs = new Date(pkg.expiresAt).getTime();
      const daysLeft = Math.ceil((expMs - Date.now()) / (1000 * 60 * 60 * 24));
      if (pkg.isExpired) {
        const expId = `notif-expired-${pkg.purchaseId}`;
        notifications.push({
          id: expId,
          type: 'expiry',
          title: `Package Expired: ${pkg.title}`,
          message: `Validity (${pkg.validityLabel}) ended on ${new Date(pkg.expiresAt).toLocaleDateString('en-IN')}.`,
          createdAt: pkg.expiresAt,
          read: readSet.has(expId),
        });
      } else if (daysLeft <= 30) {
        const warnId = `notif-exp-soon-${pkg.purchaseId}`;
        notifications.push({
          id: warnId,
          type: 'expiry',
          title: `Validity Notice: ${pkg.title}`,
          message: `Your ${pkg.title} package expires in ${daysLeft} day${daysLeft === 1 ? '' : 's'}.`,
          createdAt: new Date().toISOString(),
          read: readSet.has(warnId),
        });
      }
    }
  }

  // 3. Available tests announcement per entitled workspace
  for (const ws of workspaces) {
    if (ws.mockTests.length > 0) {
      const id = `notif-tests-${ws.workspaceKey}`;
      notifications.push({
        id,
        type: 'test',
        title: `${ws.examLabel} Workspace Ready`,
        message: `${ws.mockTests.length} mock test${ws.mockTests.length === 1 ? '' : 's'} ready in your ${ws.examLabel} portal.`,
        createdAt: ws.packages[0]?.purchaseDate || new Date().toISOString(),
        read: readSet.has(id),
      });
    }
  }

  return notifications.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
