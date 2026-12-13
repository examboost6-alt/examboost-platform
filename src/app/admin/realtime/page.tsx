"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Activity,
  Users,
  Eye,
  Play,
  Pause,
  RefreshCw,
  CreditCard,
  CheckCircle2,
  Loader2,
  Globe,
} from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";

export default function RealTimeMonitoringPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(true);
  const [filterType, setFilterType] = useState<"all" | "purchase" | "test" | "visit">("all");

  const loadLive = useCallback(async () => {
    try {
      const json = await adminFetch(`/api/admin/overview?t=${Date.now()}`);
      setData(json);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadLive();
    if (!isLive) return;
    const id = setInterval(loadLive, 8000);
    return () => clearInterval(id);
  }, [isLive, loadLive]);

  if (loading && !data) {
    return (
      <div className="h-72 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const kpis = data?.kpis || {};
  const liveFeed = (data?.liveFeed || []).map((v: any, idx: number) => ({
    id: `visit-${idx}`,
    type: "visit",
    title: v.name,
    detail: `Visited ${v.path} (${v.device})`,
    time: v.time,
    status: v.status,
  }));
  const recentPurchases = (data?.recentPurchases || []).slice(0, 6).map((p: any) => ({
    id: `pur-${p.id}`,
    type: "purchase",
    title: p.student_name,
    detail: `${p.series_title} • ₹${Number(p.amount || 0).toLocaleString("en-IN")} (${p.payment_method})`,
    time: new Date(p.created_at).toLocaleTimeString("en-IN"),
    status: p.status,
  }));
  const recentAttempts = (data?.recentAttempts || []).slice(0, 6).map((a: any) => ({
    id: `att-${a.id}`,
    type: "test",
    title: a.studentName,
    detail: `${a.testTitle} (${a.examLabel}) • Score ${a.score} (${a.accuracy}%)`,
    time: new Date(a.createdAt).toLocaleTimeString("en-IN"),
    status: "Completed",
  }));

  const events = [...recentPurchases, ...recentAttempts, ...liveFeed].filter(
    (e) => filterType === "all" || e.type === filterType
  );

  return (
    <div className="flex flex-col gap-6 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#0f172a] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Real-Time Platform Monitor
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 text-xs font-bold">
              <span className={`w-2 h-2 rounded-full bg-emerald-500 ${isLive ? "animate-pulse" : ""}`} />
              {isLive ? "LIVE STREAM" : "PAUSED"}
            </span>
          </div>
          <p className="text-sm text-slate-500 font-medium">
            Live database stream of website traffic, purchases, and CBT test completions.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsLive((prev) => !prev)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-2"
          >
            {isLive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isLive ? "Pause" : "Resume"}
          </button>
          <button
            type="button"
            onClick={loadLive}
            className="px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Sync Now
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 mb-1">
            <Eye className="w-4 h-4 text-primary" /> Views Today
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {kpis.todaysPageViews || 0}
          </div>
        </div>
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 mb-1">
            <Users className="w-4 h-4 text-emerald-500" /> Online Sessions
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {(data?.liveFeed || []).filter((f: any) => f.status === "Online").length}
          </div>
        </div>
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 mb-1">
            <CheckCircle2 className="w-4 h-4 text-accent" /> Attempts Today
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {kpis.attemptsToday || 0}
          </div>
        </div>
        <div className="bg-white dark:bg-[#0f172a] p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 mb-1">
            <CreditCard className="w-4 h-4 text-primary" /> Today&apos;s Revenue
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            ₹{Number(kpis.todaysRevenue || 0).toLocaleString("en-IN")}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" /> Live Event Stream
          </h2>
          <div className="flex gap-2">
            {(["all", "purchase", "test", "visit"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilterType(t)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-colors ${
                  filterType === t
                    ? "bg-primary text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {events.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-sm">No events in this filter yet.</div>
          ) : (
            events.map((ev) => (
              <div
                key={ev.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {ev.type === "purchase" ? (
                      <CreditCard className="w-4 h-4" />
                    ) : ev.type === "test" ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Globe className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{ev.title}</p>
                    <p className="text-xs text-slate-500 truncate">{ev.detail}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-slate-400 font-medium">{ev.time}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    {ev.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
