import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/adminServerAuth';
import { inferCategorySlug, SLUG_TO_DISPLAY } from '@/lib/testSeriesCatalog';
import { ENGINEERING_PLAN_BY_SERIES_ID } from '@/lib/engineeringPlans';
import { MEDICAL_PLAN_BY_SERIES_ID } from '@/lib/medicalPlans';
import { CPA_PLAN_BY_SERIES_ID } from '@/lib/cpaPlans';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

interface UnifiedAttempt {
  id: string;
  userId: string;
  studentName: string;
  testTitle: string;
  examLabel: string;
  score: number;
  accuracy: number;
  createdAt: string;
}

export async function GET(req: Request) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ success: false, error: auth.error }, { status: auth.status });
  }

  const { supabase } = auth;

  try {
    const [
      { data: profilesRows },
      { data: purchaseRows },
      { data: seriesRows },
      { data: testsRows },
      { data: dbAttemptsRows },
      { data: pageViewsRows },
      contactsRes,
      usersRes,
    ] = await Promise.all([
      supabase
        .from('profiles')
        .select('id, full_name, phone, state, target_exam, preparation_mode, admission_completed, photo_path, role, created_at')
        .order('created_at', { ascending: false })
        .limit(2000),
      supabase
        .from('purchases')
        .select('id, user_id, series_id, amount, order_id, payment_id, status, created_at')
        .order('created_at', { ascending: false })
        .limit(2000),
      supabase
        .from('test_series')
        .select('id, title, exam, category, total_tests, price, price_inr, is_active, created_at')
        .order('id', { ascending: true }),
      supabase
        .from('tests')
        .select('id, series_id, title, type, is_free'),
      supabase
        .from('user_tests')
        .select('id, user_id, test_id, score, accuracy, completed_at, created_at')
        .order('created_at', { ascending: false })
        .limit(1000),
      supabase
        .from('page_views')
        .select('id, path, device_type, user_id, city, country, created_at')
        .order('created_at', { ascending: false })
        .limit(3000),
      supabase
        .from('contact_messages')
        .select('id, name, email, subject, status, created_at')
        .order('created_at', { ascending: false })
        .limit(100),
      supabase.auth.admin.listUsers({ page: 1, perPage: 1000 }),
    ]);

    const profiles = profilesRows || [];
    const purchases = purchaseRows || [];
    const seriesList = seriesRows || [];
    const testsList = testsRows || [];
    const dbAttempts = dbAttemptsRows || [];
    const views = pageViewsRows || [];
    const contacts = contactsRes?.error ? [] : (contactsRes?.data || []);
    const authUsers = usersRes?.data?.users || [];

    const now = new Date();
    const todayStart = new Date(now);
    todayStart.setHours(0, 0, 0, 0);
    const weekAgo = new Date(now);
    weekAgo.setDate(now.getDate() - 7);

    const profileMap = new Map<string, any>();
    for (const p of profiles) profileMap.set(p.id, p);

    const authUserMap = new Map<string, any>();
    for (const u of authUsers) authUserMap.set(u.id, u);

    const seriesMap = new Map<number, any>();
    for (const s of seriesList) seriesMap.set(Number(s.id), s);

    const testMap = new Map<number, any>();
    const testsCountBySeries = new Map<number, number>();
    let freeDiagnosticTestsCount = 0;
    for (const t of testsList) {
      const tid = Number(t.id);
      const sid = Number(t.series_id);
      testMap.set(tid, t);
      if (Number.isFinite(sid)) {
        testsCountBySeries.set(sid, (testsCountBySeries.get(sid) || 0) + 1);
      }
      if (t.is_free) freeDiagnosticTestsCount++;
    }

    const resolveStudentName = (uid: string) => {
      const prof = profileMap.get(uid);
      const au = authUserMap.get(uid);
      return (
        prof?.full_name ||
        au?.user_metadata?.full_name ||
        au?.email?.split('@')[0] ||
        'Registered Student'
      );
    };

    // 1. Students & Admissions KPIs
    const totalStudents = Math.max(profiles.length, authUsers.length);
    const newStudentsWeek = profiles.filter((p: any) => new Date(p.created_at) >= weekAgo).length;
    const newStudentsToday = profiles.filter((p: any) => new Date(p.created_at) >= todayStart).length;
    const verifiedAdmissions = profiles.filter((p: any) => Boolean(p.admission_completed)).length;
    const pendingAdmissions = Math.max(0, profiles.length - verifiedAdmissions);

    const targetExamMap = new Map<string, number>();
    const stateMap = new Map<string, number>();
    for (const p of profiles) {
      const exam = String(p.target_exam || 'Not Selected').trim() || 'Not Selected';
      targetExamMap.set(exam, (targetExamMap.get(exam) || 0) + 1);
      const st = String(p.state || '').trim();
      if (st) stateMap.set(st, (stateMap.get(st) || 0) + 1);
    }
    const targetExamDistribution = Array.from(targetExamMap.entries())
      .map(([exam, count]) => ({ exam, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
    const topStates = Array.from(stateMap.entries())
      .map(([state, count]) => ({ state, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const recentSignups = profiles.slice(0, 6).map((p: any) => {
      const au = authUserMap.get(p.id);
      return {
        id: p.id,
        name: resolveStudentName(p.id),
        email: au?.email || '—',
        targetExam: p.target_exam || 'Not Set',
        state: p.state || '—',
        verified: Boolean(p.admission_completed),
        createdAt: p.created_at,
      };
    });

    // 2. Purchases, Revenue & Category Catalog Breakdown
    let totalRevenue = 0;
    let todaysRevenue = 0;
    let weekRevenue = 0;
    let paidOrdersCount = 0;
    let adminGrantsCount = 0;
    let failedCount = 0;
    let failedAmount = 0;
    let refundedCount = 0;

    const rev7DayMap = new Map<string, { name: string; revenue: number; orders: number }>();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      rev7DayMap.set(key, { name: DAY_NAMES[d.getDay()], revenue: 0, orders: 0 });
    }

    const categoryStatsMap = new Map<
      string,
      { slug: string; label: string; activeSeries: number; totalTests: number; enrollments: number; revenue: number }
    >();

    for (const s of seriesList) {
      if (!s.is_active) continue;
      const slug = inferCategorySlug(s.category, s.exam, String(s.title || ''));
      const label = SLUG_TO_DISPLAY[slug] || 'Other';
      const cur = categoryStatsMap.get(slug) || {
        slug,
        label,
        activeSeries: 0,
        totalTests: 0,
        enrollments: 0,
        revenue: 0,
      };
      cur.activeSeries += 1;
      const linkedCount = testsCountBySeries.get(Number(s.id)) || 0;
      const declaredTests = Number(s.total_tests || 0);
      cur.totalTests += declaredTests > 0 ? declaredTests : linkedCount;
      categoryStatsMap.set(slug, cur);
    }

    const seriesRevenueMap = new Map<string, { seriesId: number; title: string; sales: number; revenue: number }>();

    const recentPurchases = purchases.map((row: any) => {
      const sid = Number(row.series_id);
      const amt = Number(row.amount) || 0;
      const status = String(row.status || 'success').toLowerCase();
      const createdAt = row.created_at;
      const createdDate = new Date(createdAt);

      const au = authUserMap.get(row.user_id);
      const series = seriesMap.get(sid);
      const planFallback =
        CPA_PLAN_BY_SERIES_ID[String(sid)] ||
        MEDICAL_PLAN_BY_SERIES_ID[String(sid)] ||
        ENGINEERING_PLAN_BY_SERIES_ID[String(sid)];

      const seriesTitle =
        sid === 0 ? 'All-Access Admin Pass' : series?.title || planFallback?.title || `Series #${sid}`;

      const orderStr = String(row.order_id || '');
      const payStr = String(row.payment_id || '');
      const isAdminGrant = orderStr.startsWith('admin_grant') || payStr.startsWith('free_access');
      const paymentMethod = isAdminGrant
        ? 'Admin Grant'
        : payStr.includes('sandbox')
          ? 'Direct / Sandbox'
          : 'Razorpay';

      if (status === 'success') {
        totalRevenue += amt;
        if (isAdminGrant) adminGrantsCount++;
        else paidOrdersCount++;

        if (createdDate >= todayStart) todaysRevenue += amt;
        if (createdDate >= weekAgo) weekRevenue += amt;

        const dayKey = createdDate.toISOString().slice(0, 10);
        const dayBucket = rev7DayMap.get(dayKey);
        if (dayBucket) {
          dayBucket.revenue += amt;
          dayBucket.orders += 1;
        }

        const key = `${sid}::${seriesTitle}`;
        const existingSeries = seriesRevenueMap.get(key) || {
          seriesId: sid,
          title: seriesTitle,
          sales: 0,
          revenue: 0,
        };
        existingSeries.sales += 1;
        existingSeries.revenue += amt;
        seriesRevenueMap.set(key, existingSeries);

        if (series) {
          const slug = inferCategorySlug(series.category, series.exam, String(series.title || ''));
          const catEntry = categoryStatsMap.get(slug);
          if (catEntry) {
            catEntry.enrollments += 1;
            catEntry.revenue += amt;
          }
        }
      } else if (status === 'refunded') {
        refundedCount++;
      } else {
        failedCount++;
        failedAmount += amt;
      }

      return {
        id: row.id,
        order_id: row.order_id || `ORD-${row.id}`,
        user_id: row.user_id,
        student_name: resolveStudentName(row.user_id),
        student_email: au?.email || '—',
        series_id: sid,
        series_title: seriesTitle,
        amount: amt,
        status,
        payment_method: paymentMethod,
        created_at: createdAt,
      };
    });

    const topSeries = Array.from(seriesRevenueMap.values())
      .sort((a, b) => b.revenue - a.revenue || b.sales - a.sales)
      .slice(0, 6);

    const categoryBreakdown = Array.from(categoryStatsMap.values()).sort(
      (a, b) => b.revenue - a.revenue || b.activeSeries - a.activeSeries
    );

    const activeSeriesCount = seriesList.filter((s: any) => Boolean(s.is_active) && Number(s.id) > 0).length;
    const totalDeclaredTests = seriesList
      .filter((s: any) => Boolean(s.is_active) && Number(s.id) > 0)
      .reduce((acc: number, s: any) => acc + (Number(s.total_tests) || testsCountBySeries.get(Number(s.id)) || 0), 0);

    // 3. Unified Test Attempts (DB user_tests + user_metadata.examboost_workspace.testAttempts)
    const unifiedAttempts: UnifiedAttempt[] = [];
    const seenAttemptKeys = new Set<string>();

    for (const u of authUsers) {
      const metaAttempts = u.user_metadata?.examboost_workspace?.testAttempts;
      if (Array.isArray(metaAttempts)) {
        for (const a of metaAttempts) {
          const createdAt = a.completedAt || u.created_at;
          const dedupKey = `${u.id}::${a.testId}::${String(createdAt).slice(0, 16)}`;
          seenAttemptKeys.add(dedupKey);
          unifiedAttempts.push({
            id: String(a.attemptId || `${u.id}-${a.testId}`),
            userId: u.id,
            studentName: resolveStudentName(u.id),
            testTitle: String(a.testTitle || a.testId || 'Mock Test'),
            examLabel: String(a.examLabel || 'ExamBoost'),
            score: Number(a.score || 0),
            accuracy: Number(a.accuracy || 0),
            createdAt,
          });
        }
      }
    }

    for (const row of dbAttempts) {
      const createdAt = row.completed_at || row.created_at;
      const dedupKey = `${row.user_id}::${row.test_id}::${String(createdAt).slice(0, 16)}`;
      if (seenAttemptKeys.has(dedupKey)) continue;
      const linkedTest = testMap.get(Number(row.test_id));
      unifiedAttempts.push({
        id: `db-${row.id}`,
        userId: row.user_id,
        studentName: resolveStudentName(row.user_id),
        testTitle: linkedTest?.title || `Test #${row.test_id}`,
        examLabel: linkedTest?.type || 'CBT Mock',
        score: Number(row.score || 0),
        accuracy: Number(row.accuracy || 0),
        createdAt,
      });
    }

    unifiedAttempts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const attemptsToday = unifiedAttempts.filter((a) => new Date(a.createdAt) >= todayStart).length;
    const avgAccuracy =
      unifiedAttempts.length > 0
        ? Math.round(
            unifiedAttempts.reduce((acc, a) => acc + (Number.isFinite(a.accuracy) ? a.accuracy : 0), 0) /
              unifiedAttempts.length
          )
        : 0;

    // Hourly attempts today
    const hourlyBuckets: Record<string, number> = {
      '04:00': 0,
      '08:00': 0,
      '12:00': 0,
      '16:00': 0,
      '20:00': 0,
      '23:59': 0,
    };
    for (const a of unifiedAttempts) {
      const d = new Date(a.createdAt);
      if (d >= todayStart) {
        const h = d.getHours();
        if (h < 6) hourlyBuckets['04:00']++;
        else if (h < 10) hourlyBuckets['08:00']++;
        else if (h < 14) hourlyBuckets['12:00']++;
        else if (h < 18) hourlyBuckets['16:00']++;
        else if (h < 22) hourlyBuckets['20:00']++;
        else hourlyBuckets['23:59']++;
      }
    }

    // Leaderboard
    const scoreByUser = new Map<string, { name: string; totalAccuracy: number; totalScore: number; count: number }>();
    for (const a of unifiedAttempts) {
      const cur = scoreByUser.get(a.userId) || {
        name: a.studentName,
        totalAccuracy: 0,
        totalScore: 0,
        count: 0,
      };
      cur.totalAccuracy += a.accuracy > 0 ? a.accuracy : Math.min(100, Math.max(0, a.score));
      cur.totalScore += a.score;
      cur.count += 1;
      scoreByUser.set(a.userId, cur);
    }
    const topStudents = Array.from(scoreByUser.entries())
      .map(([, v]) => ({
        name: v.name,
        avgAccuracy: Number((v.totalAccuracy / v.count).toFixed(1)),
        tests: v.count,
      }))
      .sort((a, b) => b.avgAccuracy - a.avgAccuracy || b.tests - a.tests)
      .slice(0, 5)
      .map((item, idx) => ({
        rank: idx + 1,
        name: item.name,
        score: `${item.avgAccuracy}%`,
        tests: item.tests,
      }));

    // 4. Page Views, Device Breakdown, Top Routes & Live Users
    const totalPageViews = views.length;
    const todaysPageViews = views.filter((v: any) => new Date(v.created_at) >= todayStart).length;

    const deviceCounts: Record<string, number> = {};
    const routeCounts: Record<string, number> = {};
    for (const v of views) {
      const dev = v.device_type || 'Desktop';
      deviceCounts[dev] = (deviceCounts[dev] || 0) + 1;
      const path = String(v.path || '/').split('?')[0] || '/';
      routeCounts[path] = (routeCounts[path] || 0) + 1;
    }

    const deviceBreakdown = Object.entries(deviceCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const topRoutes = Object.entries(routeCounts)
      .map(([path, viewsCount]) => ({ path, views: viewsCount }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 6);

    const seenLive = new Set<string>();
    const liveFeed: any[] = [];
    for (const v of views) {
      const key = v.user_id ? `user:${v.user_id}` : `guest:${v.city || 'unknown'}-${v.device_type || 'Desktop'}`;
      if (seenLive.has(key)) continue;
      seenLive.add(key);
      const diffMin = Math.max(0, Math.floor((now.getTime() - new Date(v.created_at).getTime()) / 60000));
      liveFeed.push({
        name: v.user_id ? resolveStudentName(v.user_id) : `Guest (${v.city || v.country || 'Visitor'})`,
        isGuest: !v.user_id,
        path: v.path || '/',
        device: v.device_type || 'Desktop',
        time: diffMin === 0 ? 'Just now' : diffMin < 60 ? `${diffMin}m ago` : `${Math.floor(diffMin / 60)}h ago`,
        status: diffMin < 5 ? 'Online' : 'Recent',
      });
      if (liveFeed.length >= 6) break;
    }

    // 5. User Growth (Last 6 Months)
    const growthMap = new Map<string, { month: string; new: number; active: number }>();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      growthMap.set(key, { month: MONTH_NAMES[d.getMonth()], new: 0, active: 0 });
    }
    for (const p of profiles) {
      const d = new Date(p.created_at);
      const bucket = growthMap.get(`${d.getFullYear()}-${d.getMonth()}`);
      if (bucket) bucket.new += 1;
    }
    const activeByMonth = new Map<string, Set<string>>();
    for (const v of views) {
      if (!v.user_id) continue;
      const d = new Date(v.created_at);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!activeByMonth.has(key)) activeByMonth.set(key, new Set());
      activeByMonth.get(key)!.add(v.user_id);
    }
    growthMap.forEach((val, key) => {
      val.active = activeByMonth.get(key)?.size || 0;
    });

    // 6. Contact Inquiries
    const unreadContactsCount = contacts.filter(
      (c: any) => !c.status || String(c.status).toLowerCase() === 'unread' || String(c.status).toLowerCase() === 'pending'
    ).length;

    // 7. Automated Platform Insights
    const insights: { type: 'warn' | 'success' | 'info'; msg: string; href?: string }[] = [];
    if (failedCount > 0) {
      insights.push({
        type: 'warn',
        msg: `${failedCount} failed/dropped payment${failedCount > 1 ? 's' : ''} (₹${failedAmount.toLocaleString('en-IN')} at risk)`,
        href: '/admin/finances',
      });
    }
    if (unreadContactsCount > 0) {
      insights.push({
        type: 'warn',
        msg: `${unreadContactsCount} unread contact message${unreadContactsCount > 1 ? 's' : ''} awaiting reply`,
        href: '/admin/contacts',
      });
    }
    if (pendingAdmissions > 0) {
      insights.push({
        type: 'info',
        msg: `${pendingAdmissions} student profile${pendingAdmissions > 1 ? 's' : ''} with incomplete onboarding/admission`,
        href: '/admin/admissions',
      });
    }
    if (todaysRevenue > 0) {
      insights.push({
        type: 'success',
        msg: `Today's revenue: ₹${todaysRevenue.toLocaleString('en-IN')} across active test series`,
        href: '/admin/finances',
      });
    }
    if (insights.length === 0) {
      insights.push({
        type: 'success',
        msg: `All systems operational — ${activeSeriesCount} active test series live across ${categoryBreakdown.length} categories`,
      });
    }

    return NextResponse.json({
      success: true,
      generatedAt: now.toISOString(),
      kpis: {
        totalStudents,
        newStudentsWeek,
        newStudentsToday,
        verifiedAdmissions,
        pendingAdmissions,
        totalRevenue,
        todaysRevenue,
        weekRevenue,
        paidOrdersCount,
        adminGrantsCount,
        failedCount,
        failedAmount,
        refundedCount,
        activeSeriesCount,
        totalSeriesCount: seriesList.length,
        totalDeclaredTests,
        freeDiagnosticTestsCount,
        totalAttempts: unifiedAttempts.length,
        attemptsToday,
        avgAccuracy,
        totalPageViews,
        todaysPageViews,
        totalContacts: contacts.length,
        unreadContactsCount,
      },
      charts: {
        revenue7Days: Array.from(rev7DayMap.values()),
        userGrowth6Months: Array.from(growthMap.values()),
        testActivityToday: Object.entries(hourlyBuckets).map(([time, attempts]) => ({ time, attempts })),
        deviceBreakdown: deviceBreakdown.length > 0 ? deviceBreakdown : [{ name: 'No Traffic Yet', value: 1 }],
      },
      categoryBreakdown,
      targetExamDistribution,
      topStates,
      topRoutes,
      topSeries,
      topStudents,
      recentPurchases: recentPurchases.slice(0, 10),
      recentAttempts: unifiedAttempts.slice(0, 8),
      recentSignups,
      recentContacts: contacts.slice(0, 5),
      liveFeed,
      insights,
    });
  } catch (err: any) {
    console.error('Admin overview API error:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to build admin overview.' },
      { status: 500 }
    );
  }
}
