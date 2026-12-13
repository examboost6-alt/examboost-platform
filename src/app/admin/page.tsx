"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Activity,
  CreditCard,
  TrendingUp,
  CheckCircle2,
  Loader2,
  ArrowUpRight,
  Globe,
  AlertTriangle,
  BookOpen,
  Medal,
  Zap,
  BrainCircuit,
  RefreshCw,
  UploadCloud,
  Unlock,
  Mail,
  FileCheck,
  Target,
  Eye,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabaseClient";
import Link from "next/link";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const TRAFFIC_COLORS = ["#1A5EA1", "#0F2249", "#FF7014", "#10B981", "#94a3b8"];

function formatInr(amount: number): string {
  const n = Number(amount) || 0;
  if (n >= 100000) {
    return `₹${(n / 100000).toFixed(2)}L`;
  }
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function AdminOverviewDashboard() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);

  const supabase = getSupabaseClient();

  const fetchOverview = useCallback(
    async (isInitial = false) => {
      if (isInitial) setLoading(true);
      else setRefreshing(true);

      try {
        const sessionRes = supabase ? await supabase.auth.getSession() : null;
        const token = sessionRes?.data?.session?.access_token;
        if (!token) {
          setError("Admin session unavailable. Please sign in again.");
          return;
        }

        const res = await fetch(`/api/admin/overview?t=${Date.now()}`, {
          cache: "no-store",
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();
        if (!res.ok || !json?.success) {
          setError(json?.error || "Failed to load admin overview.");
          return;
        }

        setError(null);
        setData(json);
      } catch (e: any) {
        setError(e?.message || "Network error loading admin overview.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [supabase]
  );

  useEffect(() => {
    fetchOverview(true);
    const interval = setInterval(() => {
      fetchOverview(false);
    }, 15000);
    return () => clearInterval(interval);
  }, [fetchOverview]);

  if (loading && !data) {
    return (
      <div className="h-[75vh] flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
        <p className="text-slate-600 dark:text-slate-400 font-semibold text-base tracking-wide">
          Loading ExamBoost Command Center...
        </p>
      </div>
    );
  }

  const kpis = data?.kpis || {};
  const charts = data?.charts || {};
  const categoryBreakdown = data?.categoryBreakdown || [];
  const targetExamDistribution = data?.targetExamDistribution || [];
  const topStates = data?.topStates || [];
  const topRoutes = data?.topRoutes || [];
  const topSeries = data?.topSeries || [];
  const topStudents = data?.topStudents || [];
  const recentPurchases = data?.recentPurchases || [];
  const recentAttempts = data?.recentAttempts || [];
  const recentSignups = data?.recentSignups || [];
  const recentContacts = data?.recentContacts || [];
  const liveFeed = data?.liveFeed || [];
  const insights = data?.insights || [];

  const kpiCards = [
    {
      label: "Total Students",
      value: (kpis.totalStudents || 0).toLocaleString("en-IN"),
      sub: `+${kpis.newStudentsWeek || 0} this week • ${kpis.newStudentsToday || 0} today`,
      positive: true,
      icon: Users,
      href: "/admin/students",
    },
    {
      label: "Total Revenue",
      value: formatInr(kpis.totalRevenue || 0),
      sub: `Today: ${formatInr(kpis.todaysRevenue || 0)} • 7d: ${formatInr(kpis.weekRevenue || 0)}`,
      positive: (kpis.todaysRevenue || 0) >= 0,
      icon: CreditCard,
      href: "/admin/finances",
    },
    {
      label: "Paid Orders & Grants",
      value: `${(kpis.paidOrdersCount || 0) + (kpis.adminGrantsCount || 0)}`,
      sub: `${kpis.paidOrdersCount || 0} paid • ${kpis.adminGrantsCount || 0} grants${kpis.failedCount ? ` • ${kpis.failedCount} failed` : ""}`,
      positive: (kpis.failedCount || 0) === 0,
      icon: TrendingUp,
      href: "/admin/finances",
    },
    {
      label: "Active Test Series",
      value: `${kpis.activeSeriesCount || 0}`,
      sub: `${(kpis.totalDeclaredTests || 0).toLocaleString("en-IN")} total tests • ${kpis.freeDiagnosticTestsCount || 0} free mocks`,
      positive: true,
      icon: BookOpen,
      href: "/admin/tests",
    },
    {
      label: "CBT Test Attempts",
      value: (kpis.totalAttempts || 0).toLocaleString("en-IN"),
      sub: `${kpis.attemptsToday || 0} today • Avg accuracy ${kpis.avgAccuracy || 0}%`,
      positive: true,
      icon: CheckCircle2,
      href: "/admin/reports",
    },
    {
      label: "Website Page Views",
      value: (kpis.totalPageViews || 0).toLocaleString("en-IN"),
      sub: `${kpis.todaysPageViews || 0} views today`,
      positive: true,
      icon: Eye,
      href: "/admin/analytics",
    },
    {
      label: "Verified Admissions",
      value: `${kpis.verifiedAdmissions || 0}`,
      sub: `${kpis.pendingAdmissions || 0} pending onboarding`,
      positive: (kpis.pendingAdmissions || 0) === 0,
      icon: FileCheck,
      href: "/admin/admissions",
    },
    {
      label: "Contact Inquiries",
      value: `${kpis.totalContacts || 0}`,
      sub: `${kpis.unreadContactsCount || 0} unread / pending`,
      positive: (kpis.unreadContactsCount || 0) === 0,
      icon: Mail,
      href: "/admin/contacts",
    },
  ];

  const quickActions = [
    { label: "Manage Test Series", href: "/admin/tests", icon: BookOpen },
    { label: "Upload Test JSON", href: "/admin/tests/upload", icon: UploadCloud },
    { label: "Grant Free Access", href: "/admin/access", icon: Unlock },
    { label: "Finances & Receipts", href: "/admin/finances", icon: CreditCard },
    { label: "Students & Visitors", href: "/admin/students", icon: Users },
    { label: "Contact Inbox", href: "/admin/contacts", icon: Mail },
  ];

  const revChartData = charts.revenue7Days || [];
  const growthChartData = charts.userGrowth6Months || [];
  const testActivityData = charts.testActivityToday || [];
  const deviceData = charts.deviceBreakdown || [];

  return (
    <div className="flex flex-col gap-8 pb-16 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      {error && (
        <div className="rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 px-5 py-4 flex items-center justify-between gap-4 text-sm font-semibold text-rose-700 dark:text-rose-300">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => fetchOverview(false)}
            className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-colors"
          >
            Retry
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 bg-white dark:bg-slate-900 rounded-3xl p-6 lg:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3 mb-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              ExamBoost Control Center
            </h1>
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 rounded-full text-xs font-bold tracking-wide border border-emerald-200 dark:border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Synced
            </div>
          </div>
          <p className="text-slate-500 dark:text-slate-400 max-w-3xl text-sm md:text-base leading-relaxed">
            Complete real-time view of students, test series across all exam tracks (JEE, NEET, US CPA/CMA/CIA/EA, UPSC, SSC, Banking), Razorpay sales, CBT attempts, traffic, and support inbox.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 w-full xl:w-auto shrink-0">
          <button
            type="button"
            onClick={() => fetchOverview(false)}
            disabled={refreshing}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-sm transition-all flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
          <Link
            href="/admin/tests/upload"
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-sm transition-all flex items-center gap-2"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload Test</span>
          </Link>
          <Link
            href="/admin/access"
            className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-sm transition-all flex items-center gap-2 shadow-md shadow-primary/20"
          >
            <Unlock className="w-4 h-4" />
            <span>Grant Access</span>
          </Link>
        </div>
      </div>

      {/* Quick Action Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {quickActions.map((act) => {
          const Icon = act.icon;
          return (
            <Link
              key={act.href}
              href={act.href}
              className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary/40 hover:shadow-sm transition-all group"
            >
              <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">
                {act.label}
              </span>
            </Link>
          );
        })}
      </div>

      {/* 8 Website KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpiCards.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <Link href={kpi.href} key={kpi.label} className="block group h-full">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="bg-white dark:bg-[#0b1221] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 hover:border-primary/50 shadow-sm hover:shadow-md transition-all h-full flex items-center gap-4 group-hover:-translate-y-0.5"
              >
                <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-primary dark:text-sky-400 group-hover:bg-primary group-hover:text-white transition-all duration-200 shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-slate-500 dark:text-slate-400 font-bold text-[11px] tracking-wider uppercase truncate mb-0.5">
                    {kpi.label}
                  </p>
                  <div className="text-2xl font-black text-slate-900 dark:text-white tracking-tight truncate">
                    {kpi.value}
                  </div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 truncate">
                    {kpi.sub}
                  </p>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* Automated Platform Intelligence */}
      <div className="bg-gradient-to-r from-secondary to-primary rounded-2xl p-0.5 shadow-md shadow-primary/10">
        <div className="bg-white dark:bg-[#020617] rounded-[14px] p-5 flex flex-col lg:flex-row items-start lg:items-center gap-4 justify-between">
          <div className="flex items-center gap-3.5 shrink-0">
            <div className="p-3 bg-primary/10 rounded-xl">
              <BrainCircuit className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">Platform Pulse &amp; Alerts</h3>
              <p className="text-xs text-slate-500 font-medium">
                Live diagnostics from purchases, onboarding &amp; support
              </p>
            </div>
          </div>
          <div className="flex gap-2.5 flex-wrap w-full lg:w-auto">
            {insights.map((ins: any, i: number) => {
              const style =
                ins.type === "success"
                  ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                  : ins.type === "warn"
                    ? "bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20 text-amber-800 dark:text-amber-300"
                    : "bg-sky-50 dark:bg-sky-500/10 border-sky-200 dark:border-sky-500/20 text-sky-800 dark:text-sky-300";
              const content = (
                <span className={`px-3.5 py-2 rounded-xl border font-semibold flex items-center gap-2 text-xs ${style}`}>
                  {ins.type === "warn" ? (
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{ins.msg}</span>
                </span>
              );
              return ins.href ? (
                <Link key={i} href={ins.href} className="hover:opacity-90 transition-opacity">
                  {content}
                </Link>
              ) : (
                <div key={i}>{content}</div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Exam Category Catalog & Student Demand */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary" />
                Exam Category Catalog &amp; Revenue
              </h2>
              <p className="text-sm text-slate-500 font-medium">
                Live active test series, test count, enrollments &amp; revenue per website category
              </p>
            </div>
            <Link
              href="/admin/tests"
              className="text-sm font-bold text-primary flex items-center gap-1 hover:underline shrink-0"
            >
              Manage Catalog <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {categoryBreakdown.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase font-bold text-slate-400 tracking-wider">
                    <th className="pb-3 px-3">Category</th>
                    <th className="pb-3 px-3 text-right">Active Series</th>
                    <th className="pb-3 px-3 text-right">Total Tests</th>
                    <th className="pb-3 px-3 text-right">Enrollments</th>
                    <th className="pb-3 px-3 text-right">Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {categoryBreakdown.map((cat: any) => (
                    <tr
                      key={cat.slug}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="py-3 px-3 font-bold text-sm text-slate-900 dark:text-white">
                        {cat.label}
                      </td>
                      <td className="py-3 px-3 text-right text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {cat.activeSeries}
                      </td>
                      <td className="py-3 px-3 text-right text-sm font-semibold text-slate-700 dark:text-slate-300">
                        {Number(cat.totalTests || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="py-3 px-3 text-right text-sm font-bold text-primary">
                        {cat.enrollments}
                      </td>
                      <td className="py-3 px-3 text-right text-sm font-black text-slate-900 dark:text-white">
                        ₹{Number(cat.revenue || 0).toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-10 text-center text-slate-400 text-sm font-medium bg-slate-50 dark:bg-slate-800/30 rounded-2xl">
              No active test series found in catalog.
            </div>
          )}
        </div>

        {/* Target Exam Demand + Top States */}
        <div className="xl:col-span-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8 flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
              <Target className="w-5 h-5 text-accent" />
              Student Target Exams
            </h2>
            <p className="text-xs text-slate-500 font-medium mb-4">
              Selected exam tracks from registered student profiles
            </p>
            <div className="space-y-3">
              {targetExamDistribution.length > 0 ? (
                targetExamDistribution.map((item: any) => {
                  const maxCount = targetExamDistribution[0]?.count || 1;
                  const pct = Math.max(8, Math.round((item.count / maxCount) * 100));
                  return (
                    <div key={item.exam}>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-slate-700 dark:text-slate-200 truncate pr-2">
                          {item.exam}
                        </span>
                        <span className="text-slate-900 dark:text-white shrink-0">
                          {item.count}
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-xs text-slate-400">No student profiles yet.</p>
              )}
            </div>
          </div>

          {topStates.length > 0 && (
            <div className="pt-5 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                Top Student States
              </h3>
              <div className="flex flex-wrap gap-2">
                {topStates.map((st: any) => (
                  <span
                    key={st.state}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    {st.state} ({st.count})
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                  7-Day Revenue Trajectory
                </h2>
                <p className="text-sm font-medium text-slate-500">
                  Daily verified checkout revenue across all test series
                </p>
              </div>
              <Link
                href="/admin/finances"
                className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Full Finance Ledger →
              </Link>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revChartData} margin={{ top: 10, right: 8, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="adminRevGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1A5EA1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#1A5EA1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: "#64748b" }}
                    tickFormatter={(val) => `₹${val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}`}
                  />
                  <Tooltip
                    formatter={(val: any) => [`₹${Number(val || 0).toLocaleString("en-IN")}`, "Revenue"]}
                    contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#1A5EA1"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#adminRevGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                Student Growth (6 Months)
              </h2>
              <p className="text-sm text-slate-500 mb-6 font-medium">
                New signups vs active monthly learners
              </p>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={growthChartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                    <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e2e8f0" }} />
                    <Bar dataKey="new" name="New Signups" fill="#1A5EA1" radius={[4, 4, 0, 0]} maxBarSize={28} />
                    <Bar dataKey="active" name="Active Users" fill="#FF7014" radius={[4, 4, 0, 0]} maxBarSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                    CBT Testing Load Today
                  </h2>
                  <p className="text-sm text-slate-500 font-medium">Hourly exam submissions</p>
                </div>
                <div className="p-2.5 bg-accent/10 text-accent rounded-xl">
                  <Zap className="w-5 h-5" />
                </div>
              </div>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={testActivityData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                    <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid #e2e8f0" }} />
                    <Line
                      type="monotone"
                      dataKey="attempts"
                      stroke="#FF7014"
                      strokeWidth={3}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Traffic + Top Routes + Top Series */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              Traffic &amp; Top Pages
            </h2>
            <p className="text-xs text-slate-500 mb-5 font-medium">
              Device split &amp; highest traffic routes on examboost.in
            </p>

            <div className="h-44 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={deviceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={74}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {deviceData.map((_: any, index: number) => (
                      <Cell key={index} fill={TRAFFIC_COLORS[index % TRAFFIC_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-black text-slate-900 dark:text-white leading-none">
                  {(kpis.totalPageViews || 0).toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">
                  Views
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-center my-4">
              {deviceData.map((d: any, i: number) => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: TRAFFIC_COLORS[i % TRAFFIC_COLORS.length] }}
                  />
                  <span>
                    {d.name}: <strong>{d.value}</strong>
                  </span>
                </div>
              ))}
            </div>

            {topRoutes.length > 0 && (
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  Top Visited Routes
                </div>
                {topRoutes.map((r: any) => (
                  <div key={r.path} className="flex items-center justify-between text-xs gap-2">
                    <span className="font-mono text-slate-700 dark:text-slate-300 truncate">
                      {r.path}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white shrink-0">
                      {r.views}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8 flex-1">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Top Selling Series
              </h2>
              <Link href="/admin/finances" className="text-xs font-bold text-primary hover:underline">
                Details
              </Link>
            </div>
            <div className="space-y-3">
              {topSeries.length > 0 ? (
                topSeries.map((s: any) => (
                  <div
                    key={`${s.seriesId}-${s.title}`}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
                        {s.title}
                      </p>
                      <p className="text-xs text-slate-500">{s.sales} enrollment{s.sales === 1 ? "" : "s"}</p>
                    </div>
                    <span className="text-sm font-black text-primary shrink-0">
                      ₹{Number(s.revenue || 0).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-400 py-6 text-center">No sales recorded yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Purchases Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8 w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Recent Student Purchases &amp; Grants ({recentPurchases.length})
            </h2>
            <p className="text-sm text-slate-500 font-medium">
              Every Razorpay checkout and admin access grant synced live
            </p>
          </div>
          <Link
            href="/admin/finances"
            className="text-sm font-bold text-primary flex items-center gap-1 hover:underline"
          >
            View All Finances <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="w-full overflow-x-auto">
          {recentPurchases.length > 0 ? (
            <table className="w-full text-left whitespace-nowrap">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase font-bold text-slate-400 tracking-wider">
                  <th className="pb-3 px-3">Student</th>
                  <th className="pb-3 px-3">Purchased Plan / Series</th>
                  <th className="pb-3 px-3">Order ID</th>
                  <th className="pb-3 px-3">Amount</th>
                  <th className="pb-3 px-3">Date</th>
                  <th className="pb-3 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentPurchases.map((p: any) => (
                  <tr
                    key={p.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-3.5 px-3">
                      <p className="font-bold text-slate-900 dark:text-white text-sm">
                        {p.student_name}
                      </p>
                      <p className="text-xs text-slate-500">{p.student_email}</p>
                    </td>
                    <td className="py-3.5 px-3">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {p.series_title}
                      </p>
                      <p className="text-[11px] text-slate-500">{p.payment_method}</p>
                    </td>
                    <td className="py-3.5 px-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                      {p.order_id}
                    </td>
                    <td className="py-3.5 px-3 text-sm font-black text-slate-900 dark:text-white">
                      ₹{Number(p.amount || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="py-3.5 px-3 text-xs text-slate-500">
                      {new Date(p.created_at).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                          p.status === "success"
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                            : "bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-10 text-center text-slate-400 font-medium bg-slate-50 dark:bg-slate-800/30 rounded-2xl">
              No purchase records found yet.
            </div>
          )}
        </div>
      </div>

      {/* Test Submissions + Hall of Fame */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        <div className="xl:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 lg:p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Recent CBT Test Submissions
              </h2>
              <p className="text-sm text-slate-500 font-medium">
                Live mock attempts across JEE, NEET, US CPA &amp; custom tests
              </p>
            </div>
            <Link href="/admin/reports" className="text-sm font-bold text-primary hover:underline">
              Reports
            </Link>
          </div>

          {recentAttempts.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase font-bold text-slate-400 tracking-wider">
                    <th className="pb-3 px-3">Student</th>
                    <th className="pb-3 px-3">Test</th>
                    <th className="pb-3 px-3 text-right">Score</th>
                    <th className="pb-3 px-3 text-right">Accuracy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {recentAttempts.map((a: any) => (
                    <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                      <td className="py-3 px-3">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                          {a.studentName}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {new Date(a.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                          })}
                        </p>
                      </td>
                      <td className="py-3 px-3">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 max-w-[240px] truncate">
                          {a.testTitle}
                        </p>
                        <p className="text-[11px] text-primary font-bold">{a.examLabel}</p>
                      </td>
                      <td className="py-3 px-3 text-right text-sm font-black text-slate-900 dark:text-white">
                        {a.score}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 dark:bg-sky-500/10 text-primary dark:text-sky-300">
                          {a.accuracy}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-10 text-center text-slate-400 text-sm bg-slate-50 dark:bg-slate-800/30 rounded-2xl">
              No student test submissions recorded yet.
            </div>
          )}
        </div>

        {/* Hall of Fame */}
        <div className="xl:col-span-5 bg-secondary rounded-3xl p-7 relative overflow-hidden flex flex-col shadow-xl border border-primary/20 w-full h-full">
          <div className="absolute top-6 right-7">
            <Medal className="w-14 h-14 text-white/10" strokeWidth={1.2} />
          </div>
          <div className="mb-6 relative z-10">
            <h2 className="text-2xl font-black text-white tracking-tight mb-1">Hall of Fame</h2>
            <p className="text-sm text-slate-300 font-medium">
              Top performers by average test accuracy
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-6 relative z-10">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                Total Attempts
              </p>
              <p className="text-2xl font-black text-white">{kpis.totalAttempts || 0}</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                Avg Accuracy
              </p>
              <p className="text-2xl font-black text-accent">{kpis.avgAccuracy || 0}%</p>
            </div>
          </div>
          <div className="flex flex-col gap-2.5 relative z-10">
            {topStudents.length > 0 ? (
              topStudents.map((s: any) => (
                <div
                  key={`${s.rank}-${s.name}`}
                  className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                        s.rank === 1
                          ? "bg-accent text-white"
                          : s.rank === 2
                            ? "bg-slate-300 text-slate-900"
                            : "bg-white/15 text-white"
                      }`}
                    >
                      #{s.rank}
                    </div>
                    <div className="min-w-0">
                      <span className="text-sm font-bold text-white block truncate">{s.name}</span>
                      <span className="text-xs text-slate-400">{s.tests} attempts</span>
                    </div>
                  </div>
                  <span className="text-sm font-black text-white px-2.5 py-1 bg-white/10 rounded-lg shrink-0">
                    {s.score}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-slate-400 text-sm font-medium flex items-center justify-center h-32 bg-white/5 rounded-2xl">
                Awaiting completed test attempts.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Signups + Contact Inbox + Live Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Signups & Admissions */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Recent Signups &amp; Admissions
              </h2>
              <p className="text-xs text-slate-500">Latest student profiles</p>
            </div>
            <Link href="/admin/admissions" className="text-xs font-bold text-primary hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {recentSignups.length > 0 ? (
              recentSignups.map((u: any) => (
                <div
                  key={u.id}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {u.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {u.targetExam} • {u.state}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                      u.verified
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                    }`}
                  >
                    {u.verified ? "Verified" : "Pending"}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 py-8 text-center">No signups found.</p>
            )}
          </div>
        </div>

        {/* Contact Messages */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Recent Contact Inquiries
              </h2>
              <p className="text-xs text-slate-500">From website /contact form</p>
            </div>
            <Link href="/admin/contacts" className="text-xs font-bold text-primary hover:underline">
              Open Inbox
            </Link>
          </div>
          <div className="space-y-3">
            {recentContacts.length > 0 ? (
              recentContacts.map((c: any) => (
                <div
                  key={c.id}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {c.subject || "General Inquiry"}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {c.name} ({c.email})
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 shrink-0">
                    {c.status || "Unread"}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 py-8 text-center">No contact messages yet.</p>
            )}
          </div>
        </div>

        {/* Live Visitor Feed */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Live Visitor Feed
              </h2>
              <p className="text-xs text-slate-500">Latest student &amp; guest sessions</p>
            </div>
            <Link href="/admin/students" className="text-xs font-bold text-primary hover:underline">
              Inspect All
            </Link>
          </div>
          <div className="space-y-3">
            {liveFeed.length > 0 ? (
              liveFeed.map((u: any, idx: number) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {u.name}
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 truncate">
                      {u.path} • {u.time}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                      u.status === "Online"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {u.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 py-8 text-center">No recent visitor telemetry.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
