"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getSupabaseClient } from "@/lib/supabaseClient";
import UserActivityTimeline from "@/components/UserActivityTimeline";
import {
  Search,
  Eye,
  X,
  Image as ImageIcon,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  BookOpen,
  ShieldCheck,
  Copy,
  Users,
  Globe,
  Smartphone,
  Laptop,
  Tablet,
  Clock,
  Activity,
  MonitorCheck,
  Layers,
  RefreshCw,
} from "lucide-react";

type StudentRow = {
  id: string;
  full_name?: string | null;
  phone?: string | null;
  dob?: string | null;
  state?: string | null;
  target_exam?: string | null;
  preparation_mode?: string | null;
  admission_completed?: boolean | null;
  photo_path?: string | null;
  created_at?: string | null;
  total_visits?: number;
  last_active?: string | null;
  purchased_plans?: string[];
  total_spent?: number;
};

type AnonymousVisitor = {
  fingerprint: string;
  city: string;
  state: string;
  country: string;
  os: string;
  browser: string;
  device_type: string;
  device_model: string;
  isBot?: boolean;
  views: number;
  uniquePages: number;
  visitCount: number;
  latestPath: string;
  firstSeen: string;
  lastActive: string;
  paths: { path: string; timestamp: string }[];
};

function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return "Just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

function formatLocation(city: string, state: string, country: string): string {
  const parts = [city, state, country].filter((x) => x && x !== "Unknown");
  return parts.length > 0 ? parts.join(", ") : "Location Unavailable";
}

export default function AdminStudentsPage() {
  const [activeTab, setActiveTab] = useState<"registered" | "anonymous">("registered");
  const [loading, setLoading] = useState(true);
  const [rows, setRows] = useState<StudentRow[]>([]);
  const [anonymousVisitors, setAnonymousVisitors] = useState<AnonymousVisitor[]>([]);
  const [totalPageViews, setTotalPageViews] = useState(0);
  const [query, setQuery] = useState("");
  const [hideBots, setHideBots] = useState(true);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedAnonymousFp, setSelectedAnonymousFp] = useState<string | null>(null);

  const selected = useMemo(() => rows.find((r) => r.id === selectedId) || null, [rows, selectedId]);
  const selectedAnonymous = useMemo(
    () => anonymousVisitors.find((v) => v.fingerprint === selectedAnonymousFp) || null,
    [anonymousVisitors, selectedAnonymousFp]
  );

  const [signedPhotoUrl, setSignedPhotoUrl] = useState<string | null>(null);
  const [photoLoading, setPhotoLoading] = useState(false);

  const fetchStudentsData = async (isInitial = false) => {
    if (isInitial) setLoading(true);
    try {
      const res = await fetch(`/api/admin/students-data?t=${Date.now()}`, {
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        },
      });
      const json = await res.json();
      if (json.success) {
        setRows(json.profiles || []);
        setAnonymousVisitors(json.anonymousVisitors || []);
        setTotalPageViews(Number(json.totalPageViews || 0));
      }
    } catch (err) {
      console.error("Failed to load students data", err);
    } finally {
      if (isInitial) setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    fetchStudentsData(true);

    const interval = setInterval(() => {
      if (!cancelled) fetchStudentsData(false);
    }, 6000);

    const supabase = getSupabaseClient();
    let channel: any;
    if (supabase) {
      channel = supabase
        .channel("live-admin-board")
        .on("postgres_changes", { event: "INSERT", schema: "public", table: "page_views" }, () => {
          if (!cancelled) fetchStudentsData(false);
        })
        .subscribe();
    }

    return () => {
      cancelled = true;
      clearInterval(interval);
      if (channel) supabase?.removeChannel(channel);
    };
  }, []);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => {
      const name = (r.full_name || "").toLowerCase();
      const phone = (r.phone || "").toLowerCase();
      const id = (r.id || "").toLowerCase();
      const exam = (r.target_exam || "").toLowerCase();
      const st = (r.state || "").toLowerCase();
      return name.includes(q) || phone.includes(q) || id.includes(q) || exam.includes(q) || st.includes(q);
    });
  }, [rows, query]);

  const filteredAnonymous = useMemo(() => {
    const q = query.trim().toLowerCase();
    return anonymousVisitors.filter((v) => {
      if (hideBots && v.isBot) return false;
      if (!q) return true;
      const location = `${v.city} ${v.state} ${v.country}`.toLowerCase();
      const platform = `${v.os} ${v.browser} ${v.device_type} ${v.device_model}`.toLowerCase();
      const pathsText = v.paths.map((p) => p.path).join(" ").toLowerCase();
      return (
        location.includes(q) ||
        platform.includes(q) ||
        v.fingerprint.toLowerCase().includes(q) ||
        pathsText.includes(q)
      );
    });
  }, [anonymousVisitors, query, hideBots]);

  const onlineVisitorsCount = useMemo(() => {
    const fiveMinAgo = Date.now() - 5 * 60 * 1000;
    const anonOnline = anonymousVisitors.filter((v) => new Date(v.lastActive).getTime() >= fiveMinAgo).length;
    const regOnline = rows.filter((r) => r.last_active && new Date(r.last_active).getTime() >= fiveMinAgo).length;
    return anonOnline + regOnline;
  }, [anonymousVisitors, rows]);

  // Selected Student Details + Grant Access
  const [selectedStudentEmail, setSelectedStudentEmail] = useState<string | null>(null);
  const [allSeries, setAllSeries] = useState<{ id: string; title: string; exam: string }[]>([]);
  const [ownedSeries, setOwnedSeries] = useState<string[]>([]);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [grantingSeriesId, setGrantingSeriesId] = useState("");
  const [grantLoading, setGrantLoading] = useState(false);

  useEffect(() => {
    const run = async () => {
      setSignedPhotoUrl(null);
      setSelectedStudentEmail(null);
      setOwnedSeries([]);
      setGrantingSeriesId("");

      if (!selectedId) return;
      const row = rows.find((r) => r.id === selectedId);
      if (!row) return;

      const supabase = getSupabaseClient();
      if (!supabase) return;
      const { data: sess } = await supabase.auth.getSession();
      const token = sess.session?.access_token;
      if (!token) return;

      setLoadingDetails(true);
      try {
        const detailsResp = await fetch("/api/admin/student-details", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ studentId: row.id }),
        });
        const detailsJson = await detailsResp.json();
        if (detailsResp.ok && detailsJson.success) {
          setSelectedStudentEmail(detailsJson.email);
          setAllSeries(detailsJson.allSeries || []);
          setOwnedSeries(detailsJson.ownedSeriesIds || []);
        }

        if (row.photo_path) {
          setPhotoLoading(true);
          const photoResp = await fetch("/api/admin/student-photo", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ studentId: row.id }),
          });
          const photoJson = await photoResp.json();
          if (photoResp.ok && photoJson?.signedUrl) {
            setSignedPhotoUrl(photoJson.signedUrl);
          }
          setPhotoLoading(false);
        }
      } finally {
        setLoadingDetails(false);
      }
    };
    run();
  }, [selectedId, rows]);

  const handleGrantAccess = async () => {
    if (!selectedId || !grantingSeriesId) return;
    setGrantLoading(true);
    try {
      const res = await fetch("/api/admin/grant-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: selectedId, seriesId: grantingSeriesId }),
      });
      const data = await res.json();
      if (data.success) {
        setOwnedSeries((prev) => [...prev, grantingSeriesId]);
        const mailStatus = data.emailReceipt?.sent
          ? `₹0 Purchase Receipt emailed to ${data.emailReceipt.to}`
          : "Access unlocked";
        alert(`Free access granted! (${mailStatus})`);
      } else {
        alert("Error granting access: " + data.error);
      }
    } catch (e: any) {
      alert("Error: " + e.message);
    } finally {
      setGrantLoading(false);
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore
    }
  };

  const renderDeviceIcon = (deviceType: string) => {
    const dt = deviceType.toLowerCase();
    if (dt === "mobile") return <Smartphone className="w-4 h-4" />;
    if (dt === "tablet") return <Tablet className="w-4 h-4" />;
    return <Laptop className="w-4 h-4" />;
  };

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 bg-white dark:bg-slate-900 rounded-3xl p-6 lg:p-8 shadow-sm border border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Students &amp; Device Visitors
            </h1>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 rounded-full text-xs font-bold border border-emerald-200 dark:border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              1 Profile Per Device • Live
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl text-sm">
            Registered student profiles and deduplicated anonymous device visitors sorted by most recent visit, with accurate City, State, Country, OS, Browser, and multi-tab page journeys.
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, state, device, route..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-primary text-sm font-semibold"
            />
          </div>
          <button
            type="button"
            onClick={() => fetchStudentsData(false)}
            className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
            title="Refresh live data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 mb-1">
            <Users className="w-4 h-4 text-primary" /> Registered Students
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {rows.length.toLocaleString("en-IN")}
          </div>
        </div>
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 mb-1">
            <MonitorCheck className="w-4 h-4 text-emerald-500" /> Unique Guest Devices
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {anonymousVisitors.length.toLocaleString("en-IN")}
          </div>
        </div>
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 mb-1">
            <Activity className="w-4 h-4 text-[#FF7014]" /> Active Last 5 Mins
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {onlineVisitorsCount}
          </div>
        </div>
        <div className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 mb-1">
            <Layers className="w-4 h-4 text-indigo-500" /> Total Tracked Views
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {totalPageViews.toLocaleString("en-IN")}
          </div>
        </div>
      </div>

      {/* Tabs + Bot Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center p-1.5 bg-slate-100 dark:bg-slate-800/50 rounded-2xl w-fit border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTab("registered")}
            className={`flex items-center gap-2 py-2.5 px-5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "registered"
                ? "bg-white dark:bg-[#0f172a] text-primary shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            <Users className="w-4 h-4" /> Registered Students ({filteredRows.length})
          </button>
          <button
            onClick={() => setActiveTab("anonymous")}
            className={`flex items-center gap-2 py-2.5 px-5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === "anonymous"
                ? "bg-white dark:bg-[#0f172a] text-emerald-600 dark:text-emerald-400 shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            <Globe className="w-4 h-4" /> Anonymous Visitors ({filteredAnonymous.length})
          </button>
        </div>

        {activeTab === "anonymous" && (
          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={hideBots}
              onChange={(e) => setHideBots(e.target.checked)}
              className="rounded accent-emerald-600"
            />
            Hide Headless Bots / Crawlers
          </label>
        )}
      </div>

      {/* Main Table Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        key={activeTab}
        className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col min-h-[420px]"
      >
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            {activeTab === "registered" ? (
              <>
                <thead>
                  <tr className="bg-slate-50/80 dark:bg-[#020617]/50 border-b border-slate-200 dark:border-slate-800 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    <th className="p-4 pl-6">Student Profile</th>
                    <th className="p-4">Phone &amp; State</th>
                    <th className="p-4">Target Exam / Plans</th>
                    <th className="p-4 text-center">Visits</th>
                    <th className="p-4 pr-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
                  {loading ? (
                    <tr>
                      <td className="p-6 font-semibold text-slate-500" colSpan={5}>
                        Loading students...
                      </td>
                    </tr>
                  ) : filteredRows.length === 0 ? (
                    <tr>
                      <td className="p-6 font-semibold text-slate-500" colSpan={5}>
                        No students found.
                      </td>
                    </tr>
                  ) : (
                    filteredRows.map((r) => (
                      <tr
                        key={r.id}
                        className="hover:bg-slate-50/50 dark:hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="p-4 pl-6">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-black shrink-0 overflow-hidden border border-slate-200 dark:border-slate-700">
                              {r.photo_path ? (
                                <img
                                  src={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/student-photos/${r.photo_path}`}
                                  className="w-full h-full object-cover"
                                  alt={r.full_name || "Student"}
                                />
                              ) : (
                                (r.full_name || "S").charAt(0)
                              )}
                            </div>
                            <div>
                              <p className="font-bold text-sm text-slate-900 dark:text-white">
                                {r.full_name || "Student"}
                              </p>
                              <p className="font-mono text-[10px] text-slate-400 flex items-center gap-1.5">
                                {r.id.slice(0, 14)}...
                                <button
                                  aria-label="Copy user id"
                                  onClick={() => copy(r.id)}
                                  className="hover:text-primary"
                                >
                                  <Copy className="w-3 h-3" />
                                </button>
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="font-semibold text-slate-700 dark:text-slate-200">
                            {r.phone || "—"}
                          </p>
                          <p className="text-[11px] text-slate-500">{r.state || "State not set"}</p>
                        </td>
                        <td className="p-4">
                          {r.purchased_plans && r.purchased_plans.length > 0 ? (
                            <div className="flex flex-col gap-1">
                              <span className="inline-flex w-fit items-center rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400">
                                {r.purchased_plans.join(", ")}
                              </span>
                              <span className="text-[11px] font-extrabold text-slate-500">
                                Paid: ₹{(r.total_spent || 0).toLocaleString("en-IN")}
                              </span>
                            </div>
                          ) : (
                            <span className="font-semibold text-slate-500">
                              {r.target_exam || "Free / Unpurchased"}
                            </span>
                          )}
                        </td>
                        <td className="p-4 text-center">
                          <span className="inline-flex items-center justify-center min-w-[2rem] bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 px-2.5 py-1 rounded-lg font-black text-xs">
                            {r.total_visits || 0}
                          </span>
                        </td>
                        <td className="p-4 pr-6 text-right">
                          <button
                            onClick={() => setSelectedId(r.id)}
                            className="text-white bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 transition-colors py-2 px-4 rounded-xl font-bold inline-flex items-center gap-2"
                          >
                            <Eye className="w-4 h-4" /> View History
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </>
            ) : (
              <>
                <thead>
                  <tr className="bg-slate-50/80 dark:bg-[#020617]/50 border-b border-slate-200 dark:border-slate-800 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    <th className="p-4 pl-6">Device Profile</th>
                    <th className="p-4">City, State &amp; Country</th>
                    <th className="p-4">Device / OS / Browser</th>
                    <th className="p-4">Latest Route &amp; Tabs</th>
                    <th className="p-4">Recent Visit</th>
                    <th className="p-4 pr-6 text-right">Journey</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-xs">
                  {loading ? (
                    <tr>
                      <td className="p-6 font-semibold text-slate-500" colSpan={6}>
                        Aggregating unique device visitors...
                      </td>
                    </tr>
                  ) : filteredAnonymous.length === 0 ? (
                    <tr>
                      <td className="p-6 font-semibold text-slate-500" colSpan={6}>
                        No anonymous device traffic found.
                      </td>
                    </tr>
                  ) : (
                    filteredAnonymous.map((v) => {
                      const isOnlineNow = Date.now() - new Date(v.lastActive).getTime() < 5 * 60 * 1000;
                      const isRecentToday = Date.now() - new Date(v.lastActive).getTime() < 60 * 60 * 1000;
                      return (
                        <tr
                          key={v.fingerprint}
                          className="hover:bg-emerald-50/25 dark:hover:bg-white/[0.02] transition-colors cursor-pointer"
                          onClick={() => setSelectedAnonymousFp(v.fingerprint)}
                        >
                          <td className="p-4 pl-6">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                                  isOnlineNow
                                    ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300"
                                    : "bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-900/25 dark:text-orange-400"
                                }`}
                              >
                                {renderDeviceIcon(v.device_type)}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-bold text-sm text-slate-900 dark:text-white">
                                    {v.device_model || v.device_type}
                                  </p>
                                  {isOnlineNow ? (
                                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 text-[9px] font-black uppercase">
                                      Online Now
                                    </span>
                                  ) : isRecentToday ? (
                                    <span className="px-2 py-0.5 rounded-full bg-orange-100 text-[#FF7014] dark:bg-orange-500/15 text-[9px] font-black uppercase">
                                      Recent Visit
                                    </span>
                                  ) : null}
                                </div>
                                <p className="font-mono text-[10px] text-slate-400 mt-0.5">
                                  {v.fingerprint}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="p-4">
                            <div className="flex items-start gap-1.5">
                              <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <div>
                                <p className="font-bold text-slate-800 dark:text-slate-100">
                                  {v.state !== "Unknown" ? v.state : v.city !== "Unknown" ? v.city : "Unknown State"}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {formatLocation(v.city, v.state, v.country)}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="p-4">
                            <p className="font-bold text-slate-800 dark:text-slate-200">
                              {v.device_type} • {v.os}
                            </p>
                            <p className="text-[11px] text-slate-500">{v.browser}</p>
                          </td>

                          <td className="p-4">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 font-black text-[11px]">
                                {v.views} views
                              </span>
                              <span className="text-[11px] font-semibold text-slate-500">
                                {v.uniquePages} pages • {v.visitCount} visit{v.visitCount > 1 ? "s" : ""}
                              </span>
                            </div>
                            <p className="font-mono text-[11px] text-primary dark:text-sky-300 truncate max-w-[200px]">
                              {v.latestPath}
                            </p>
                          </td>

                          <td className="p-4">
                            <p className="font-bold text-slate-800 dark:text-slate-200">
                              {formatRelativeTime(v.lastActive)}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {new Date(v.lastActive).toLocaleTimeString("en-IN", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </td>

                          <td className="p-4 pr-6 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedAnonymousFp(v.fingerprint);
                              }}
                              className="text-white bg-emerald-600 hover:bg-emerald-700 transition-colors py-2 px-4 rounded-xl font-bold inline-flex items-center gap-2"
                            >
                              <Eye className="w-4 h-4" /> Trace
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </>
            )}
          </table>
        </div>
      </motion.div>

      {/* REGISTERED PROFILE DRAWER */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
              onClick={() => setSelectedId(null)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="fixed right-0 top-0 bottom-0 w-full md:w-[520px] bg-white dark:bg-[#0f172a] z-[110] border-l border-slate-200 dark:border-slate-800 flex flex-col"
            >
              <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
                <div>
                  <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" /> Enrolled Profile
                  </h2>
                  <p className="text-xs font-bold text-slate-500">{selected.id}</p>
                </div>
                <button
                  aria-label="Close"
                  className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                  onClick={() => setSelectedId(null)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6 overflow-y-auto">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-black text-xl">
                    {(selected.full_name || "S").charAt(0)}
                  </div>
                  <div>
                    <div className="text-xl font-black text-slate-900 dark:text-white">
                      {selected.full_name || "Student"}
                    </div>
                    <div className="text-sm font-semibold text-slate-500">
                      {selected.target_exam || "—"}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-xs font-black uppercase text-slate-500">
                      <Phone className="w-4 h-4" /> Phone
                    </div>
                    <div className="mt-2 font-bold">{selected.phone || "—"}</div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-xs font-black uppercase text-slate-500">
                      <Calendar className="w-4 h-4" /> DOB
                    </div>
                    <div className="mt-2 font-bold">{selected.dob || "—"}</div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-xs font-black uppercase text-slate-500">
                      <MapPin className="w-4 h-4" /> State
                    </div>
                    <div className="mt-2 font-bold">{selected.state || "—"}</div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-xs font-black uppercase text-slate-500">
                      <BookOpen className="w-4 h-4" /> Mode
                    </div>
                    <div className="mt-2 font-bold">{selected.preparation_mode || "—"}</div>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-sm font-black">Student Photo</div>
                    <div className="text-xs font-bold text-slate-400">
                      {selected.photo_path ? "Stored" : "Not uploaded"}
                    </div>
                  </div>
                  {selected.photo_path ? (
                    photoLoading ? (
                      <div className="p-4 text-sm text-slate-500">Loading photo...</div>
                    ) : signedPhotoUrl ? (
                      <img src={signedPhotoUrl} alt="Student Photo" className="w-full h-64 object-cover rounded-xl" />
                    ) : (
                      <div className="p-4 text-sm text-slate-500 flex items-center gap-2">
                        <ImageIcon className="w-5 h-5" /> Unable to load photo.
                      </div>
                    )
                  ) : (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/40 text-sm text-slate-500 flex items-center gap-2">
                      <User className="w-5 h-5" /> No photo uploaded.
                    </div>
                  )}
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-sm font-black mb-1">
                    <Mail className="w-4 h-4 text-slate-400" /> Account Email
                  </div>
                  <div className="font-bold text-sm">
                    {loadingDetails ? "Fetching..." : selectedStudentEmail || "Not available"}
                  </div>
                </div>

                <div className="bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-800/30 rounded-2xl p-5 space-y-3">
                  <h3 className="text-sm font-black flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-primary" /> Grant Free Access (₹0 Receipt)
                  </h3>
                  <select
                    value={grantingSeriesId}
                    onChange={(e) => setGrantingSeriesId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#0f172a] border border-indigo-200 dark:border-indigo-800 text-sm font-bold"
                  >
                    <option value="" disabled>
                      -- Select a Series to Grant --
                    </option>
                    {allSeries.map((s) => {
                      const isOwned = ownedSeries.includes(s.id);
                      return (
                        <option key={s.id} value={s.id} disabled={isOwned}>
                          {s.title} {isOwned ? "(Already Owned)" : ""}
                        </option>
                      );
                    })}
                  </select>
                  <button
                    onClick={handleGrantAccess}
                    disabled={!grantingSeriesId || grantLoading}
                    className="w-full py-3 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-bold text-sm rounded-xl"
                  >
                    {grantLoading ? "Granting & Sending ₹0 Mail..." : "Grant ₹0 Free Access"}
                  </button>
                </div>

                <UserActivityTimeline userId={selected.id} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ANONYMOUS DEVICE JOURNEY DRAWER */}
      <AnimatePresence>
        {selectedAnonymous && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
              onClick={() => setSelectedAnonymousFp(null)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="fixed right-0 top-0 bottom-0 w-full md:w-[520px] bg-white dark:bg-[#0f172a] z-[110] border-l border-slate-200 dark:border-slate-800 flex flex-col"
            >
              <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-emerald-50/50 dark:bg-emerald-900/10 shrink-0">
                <div>
                  <h2 className="text-lg font-black text-emerald-800 dark:text-emerald-400 flex items-center gap-2">
                    <Activity className="w-5 h-5" /> Unified Device Journey
                  </h2>
                  <p className="text-xs font-mono font-bold text-slate-500">
                    {selectedAnonymous.fingerprint} • {selectedAnonymous.device_model}
                  </p>
                </div>
                <button
                  aria-label="Close"
                  className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                  onClick={() => setSelectedAnonymousFp(null)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6 overflow-y-auto bg-slate-50 dark:bg-[#0a0f1c] flex-1">
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-4">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-500" /> City &amp; State
                    </div>
                    <div className="mt-1.5 font-bold text-sm text-slate-900 dark:text-white">
                      {formatLocation(selectedAnonymous.city, selectedAnonymous.state, selectedAnonymous.country)}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-4">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                      <Laptop className="w-3.5 h-3.5 text-emerald-500" /> Device &amp; OS
                    </div>
                    <div className="mt-1.5 font-bold text-sm text-slate-900 dark:text-white">
                      {selectedAnonymous.device_type} • {selectedAnonymous.os}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-4">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-emerald-500" /> Browser
                    </div>
                    <div className="mt-1.5 font-bold text-sm text-slate-900 dark:text-white">
                      {selectedAnonymous.browser}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/50 rounded-2xl p-4">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-500" /> Visits Summary
                    </div>
                    <div className="mt-1.5 font-bold text-xs text-slate-900 dark:text-white">
                      {selectedAnonymous.views} views • {selectedAnonymous.uniquePages} pages •{" "}
                      {selectedAnonymous.visitCount} visit{selectedAnonymous.visitCount > 1 ? "s" : ""}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-black text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-primary" />
                    All Tabs &amp; Pages Visited ({selectedAnonymous.paths.length})
                  </h3>

                  <div className="relative border-l-2 border-emerald-200 dark:border-slate-800 ml-3 pb-2 space-y-4">
                    {selectedAnonymous.paths.slice(0, 80).map((p, i) => (
                      <div key={i} className="relative pl-6">
                        <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 border-slate-50 dark:border-[#0a0f1c] bg-emerald-500" />
                        <div className="bg-white dark:bg-slate-800/50 rounded-xl p-3.5 border border-slate-200 dark:border-slate-800">
                          <p className="font-bold text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 font-mono break-all">
                            {p.path}
                          </p>
                          <p className="flex items-center gap-1 mt-1.5 text-[10px] font-semibold text-slate-500">
                            <Clock className="w-3 h-3" />
                            {new Date(p.timestamp).toLocaleString("en-IN", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                              second: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
