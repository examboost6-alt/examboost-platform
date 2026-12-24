"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Unlock,
  UserCheck,
  AlertCircle,
  PlusCircle,
  Loader2,
  XCircle,
  Search,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Send,
  Sparkles,
  Receipt,
  UserPlus,
  ExternalLink,
  Cpu,
  Check,
  Copy,
  X,
  KeyRound,
  RefreshCw,
  ArrowUpRight,
  Calculator,
  Atom,
  Stethoscope,
  Award,
  Zap,
} from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";
import { ORDERED_JEE_MAIN_PLANS, ORDERED_JEE_ADVANCED_PLANS } from "@/lib/engineeringPlans";
import { ORDERED_MEDICAL_PLANS } from "@/lib/medicalPlans";
import { ORDERED_CPA_PLANS } from "@/lib/cpaPlans";

interface BreakdownItem {
  key: string;
  label: string;
  count: number;
  note?: string;
}

interface LiveCoreSeries {
  id: number;
  slug: string;
  title: string;
  category: string;
  exam: "JEE Main" | "JEE Advanced" | "NEET UG" | "US CPA";
  planTier: "BASIC" | "PREMIUM" | "ELITE";
  planKey: "basic" | "premium" | "elite";
  badgeText: string;
  price_inr: number;
  originalPrice: number | null;
  total_tests: number;
  unitLabel: string;
  validity: string;
  tagline: string;
  sessionNote: string | null;
  breakdown: BreakdownItem[];
  features: string[];
  highlights: string[];
  hasAiBuilder: boolean;
  aiCredits: number;
  examRoute: string;
  seriesRoute: string;
  freeMockRoute: string;
  sortTierOrder: number;
}

interface StudentRecord {
  id: string;
  email: string;
  fullName: string;
  targetExam: string;
  ownedSeriesIds: number[];
}

interface GrantRecord {
  purchaseId: number;
  userId: string;
  fullName: string;
  email: string;
  targetExam: string;
  seriesId: number;
  seriesSlug: string;
  seriesRoute: string;
  seriesTitle: string;
  category: string;
  exam: string;
  planTier: string;
  orderId: string;
  amount: number;
  createdAt: string;
}

const LIVE_TRACK_META: {
  exam: "JEE Main" | "JEE Advanced" | "NEET UG" | "US CPA";
  category: string;
  subtitle: string;
  href: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    exam: "JEE Main",
    category: "Engineering",
    subtitle: "NTA Paper 1 • 75 Qs CBT",
    href: "/exams/engineering-entrance",
    accent: "from-blue-600 to-indigo-600",
    icon: Atom,
  },
  {
    exam: "JEE Advanced",
    category: "Engineering",
    subtitle: "IIT Paper 1 + Paper 2 Paired",
    href: "/exams/engineering-entrance",
    accent: "from-indigo-600 to-violet-600",
    icon: Zap,
  },
  {
    exam: "NEET UG",
    category: "Medical",
    subtitle: "NTA 180 Qs • NCERT PCB",
    href: "/exams/medical-entrance",
    accent: "from-emerald-600 to-teal-600",
    icon: Stethoscope,
  },
  {
    exam: "US CPA",
    category: "Finance & Accounting",
    subtitle: "AICPA Prometric MCQ + TBS",
    href: "/exams/us-cpa",
    accent: "from-[#164A83] to-[#FF7014]",
    icon: Calculator,
  },
];

const INITIAL_CORE_SERIES: LiveCoreSeries[] = [
  ...ORDERED_JEE_MAIN_PLANS.map((spec) => ({
    id: spec.dbSeriesId,
    slug: spec.seriesId,
    title: spec.title,
    category: "Engineering",
    exam: spec.examLabel,
    planTier: spec.name as "BASIC" | "PREMIUM" | "ELITE",
    planKey: spec.key as "basic" | "premium" | "elite",
    badgeText: spec.badgeText,
    price_inr: spec.priceInr,
    originalPrice: spec.originalPriceInr,
    total_tests: spec.totalPapers,
    unitLabel: spec.unitLabel,
    validity: spec.validityLabel,
    tagline: spec.tagline,
    sessionNote: spec.sessionNote || null,
    breakdown: spec.breakdown,
    features: spec.features,
    highlights: spec.differencesHighlight,
    hasAiBuilder: spec.hasAiBuilder,
    aiCredits: spec.aiCredits || 0,
    examRoute: "/exams/engineering-entrance",
    seriesRoute: `/series/${spec.seriesId}`,
    freeMockRoute: `/test/${spec.freeMockTestId}/instructions`,
    sortTierOrder: spec.key === "basic" ? 1 : spec.key === "premium" ? 2 : 3,
  })),
  ...ORDERED_JEE_ADVANCED_PLANS.map((spec) => ({
    id: spec.dbSeriesId,
    slug: spec.seriesId,
    title: spec.title,
    category: "Engineering",
    exam: spec.examLabel,
    planTier: spec.name as "BASIC" | "PREMIUM" | "ELITE",
    planKey: spec.key as "basic" | "premium" | "elite",
    badgeText: spec.badgeText,
    price_inr: spec.priceInr,
    originalPrice: spec.originalPriceInr,
    total_tests: spec.totalPapers,
    unitLabel: spec.unitLabel,
    validity: spec.validityLabel,
    tagline: spec.tagline,
    sessionNote: spec.sessionNote || null,
    breakdown: spec.breakdown,
    features: spec.features,
    highlights: spec.differencesHighlight,
    hasAiBuilder: spec.hasAiBuilder,
    aiCredits: spec.aiCredits || 0,
    examRoute: "/exams/engineering-entrance",
    seriesRoute: `/series/${spec.seriesId}`,
    freeMockRoute: `/test/${spec.freeMockTestId}/instructions`,
    sortTierOrder: spec.key === "basic" ? 1 : spec.key === "premium" ? 2 : 3,
  })),
  ...ORDERED_MEDICAL_PLANS.map((spec) => ({
    id: spec.dbSeriesId,
    slug: spec.seriesId,
    title: spec.title,
    category: "Medical",
    exam: spec.examLabel,
    planTier: spec.name as "BASIC" | "PREMIUM" | "ELITE",
    planKey: spec.key as "basic" | "premium" | "elite",
    badgeText: spec.badgeText,
    price_inr: spec.priceInr,
    originalPrice: spec.originalPriceInr,
    total_tests: spec.totalPapers,
    unitLabel: spec.unitLabel,
    validity: spec.validityLabel,
    tagline: spec.tagline,
    sessionNote: spec.sessionNote || null,
    breakdown: spec.breakdown,
    features: spec.features,
    highlights: spec.differencesHighlight,
    hasAiBuilder: spec.hasAiBuilder,
    aiCredits: spec.aiCredits || 0,
    examRoute: "/exams/medical-entrance",
    seriesRoute: `/series/${spec.seriesId}`,
    freeMockRoute: `/test/${spec.freeMockTestId}/instructions`,
    sortTierOrder: spec.key === "basic" ? 1 : spec.key === "premium" ? 2 : 3,
  })),
  ...ORDERED_CPA_PLANS.map((spec) => ({
    id: spec.dbSeriesId,
    slug: spec.seriesId,
    title: spec.title,
    category: "Finance & Accounting",
    exam: spec.examLabel,
    planTier: spec.name as "BASIC" | "PREMIUM" | "ELITE",
    planKey: spec.key as "basic" | "premium" | "elite",
    badgeText: spec.badgeText,
    price_inr: spec.priceInr,
    originalPrice: spec.originalPriceInr,
    total_tests: spec.totalPapers,
    unitLabel: spec.unitLabel,
    validity: spec.validityLabel,
    tagline: spec.tagline,
    sessionNote: spec.sessionNote || null,
    breakdown: spec.breakdown,
    features: spec.features,
    highlights: spec.differencesHighlight,
    hasAiBuilder: spec.hasAiBuilder,
    aiCredits: spec.aiCredits || 0,
    examRoute: "/exams/us-cpa",
    seriesRoute: `/series/${spec.seriesId}`,
    freeMockRoute: `/test/${spec.freeMockTestId}/instructions`,
    sortTierOrder: spec.key === "basic" ? 1 : spec.key === "premium" ? 2 : 3,
  })),
];

export default function AdminAccessStudio() {
  // Recipient account state
  const [targetEmail, setTargetEmail] = useState("");
  const [emailInputFocused, setEmailInputFocused] = useState(false);
  const [autoCreateIfMissing, setAutoCreateIfMissing] = useState(true);
  const [newStudentName, setNewStudentName] = useState("");
  const [tempPassword, setTempPassword] = useState("");

  // Track + plan selection state
  const [activeExam, setActiveExam] = useState<"JEE Main" | "JEE Advanced" | "NEET UG" | "US CPA">(
    "JEE Main"
  );
  const [selectedSeriesIds, setSelectedSeriesIds] = useState<number[]>([]);

  // API & feedback state
  const [loadingData, setLoadingData] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [liveSeries, setLiveSeries] = useState<LiveCoreSeries[]>(INITIAL_CORE_SERIES);
  const [grants, setGrants] = useState<GrantRecord[]>([]);
  const [students, setStudents] = useState<StudentRecord[]>([]);

  const [granting, setGranting] = useState(false);
  const [grantFeedback, setGrantFeedback] = useState<{
    type: "error" | "success";
    text: string;
    createdCredentials?: { email: string; password: string } | null;
    grantedPlans?: {
      seriesId: number;
      title: string;
      exam: string;
      planTier: string;
      seriesRoute: string;
      emailReceipt?: { sent: boolean; provider: string; to: string; reason?: string };
    }[];
  } | null>(null);
  const [copiedCred, setCopiedCred] = useState(false);

  // Ledger state
  const [searchLedger, setSearchLedger] = useState("");
  const [trackFilter, setTrackFilter] = useState<string>("ALL");
  const [revokeLoading, setRevokeLoading] = useState<Record<string, boolean>>({});
  const [resendLoading, setResendLoading] = useState<Record<string, boolean>>({});
  const [resendResult, setResendResult] = useState<Record<string, string>>({});

  // Sandbox demo state
  const [demoName, setDemoName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoPassword, setDemoPassword] = useState("");
  const [demoSelectedIds, setDemoSelectedIds] = useState<number[]>([]);
  const [creatingDemo, setCreatingDemo] = useState(false);
  const [demoFeedback, setDemoFeedback] = useState<{ type: "error" | "success"; text: string } | null>(
    null
  );

  const fetchAccessData = useCallback(async () => {
    setLoadingData(true);
    setLoadError(null);
    try {
      const json = await adminFetch(`/api/admin/access-data?scope=core&t=${Date.now()}`);
      if (Array.isArray(json.liveSeries) && json.liveSeries.length > 0) {
        setLiveSeries(json.liveSeries);
      }
      setGrants(json.grants || []);
      setStudents(json.students || []);
    } catch (err: any) {
      console.error("Failed to load access studio data:", err);
      setLoadError(err?.message || "Failed to load access data. Please verify your admin session.");
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    fetchAccessData();
  }, [fetchAccessData]);

  const matchedStudent = useMemo(() => {
    const q = targetEmail.trim().toLowerCase();
    if (!q) return null;
    return students.find((s) => s.email.toLowerCase() === q) || null;
  }, [targetEmail, students]);

  const emailSuggestions = useMemo(() => {
    const q = targetEmail.trim().toLowerCase();
    if (!q) return students.slice(0, 5);
    if (matchedStudent) return [];
    return students
      .filter(
        (s) =>
          s.email.toLowerCase().includes(q) ||
          s.fullName.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [targetEmail, students, matchedStudent]);

  const ownedSeriesSet = useMemo(
    () => new Set<number>(matchedStudent?.ownedSeriesIds || []),
    [matchedStudent]
  );

  // Strip already-owned plans from selection if admin picks a student who owns them
  useEffect(() => {
    if (ownedSeriesSet.size === 0) return;
    setSelectedSeriesIds((prev) => prev.filter((id) => !ownedSeriesSet.has(id)));
  }, [ownedSeriesSet]);

  const activeTrackPlans = useMemo(() => {
    return liveSeries
      .filter((s) => s.exam === activeExam)
      .sort((a, b) => a.sortTierOrder - b.sortTierOrder);
  }, [liveSeries, activeExam]);

  const selectedPlans = useMemo(
    () =>
      selectedSeriesIds
        .map((id) => liveSeries.find((s) => s.id === id))
        .filter((s): s is LiveCoreSeries => Boolean(s)),
    [selectedSeriesIds, liveSeries]
  );

  const totalRetailValue = useMemo(
    () => selectedPlans.reduce((sum, p) => sum + Number(p.price_inr || 0), 0),
    [selectedPlans]
  );

  const toggleSeriesSelection = (id: number) => {
    if (ownedSeriesSet.has(id)) return;
    setSelectedSeriesIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleGrantSubmit = async () => {
    const cleanEmail = targetEmail.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setGrantFeedback({
        type: "error",
        text: "Please enter a valid student email address.",
      });
      return;
    }
    if (selectedSeriesIds.length === 0) {
      setGrantFeedback({
        type: "error",
        text: "Please select at least one plan tier (Basic, Premium, or Elite) below.",
      });
      return;
    }

    setGranting(true);
    setGrantFeedback(null);
    try {
      const json = await adminFetch("/api/admin/access-data", {
        method: "POST",
        body: JSON.stringify({
          email: cleanEmail,
          seriesIds: selectedSeriesIds,
          autoCreateIfMissing,
          fullName: newStudentName.trim(),
          tempPassword: tempPassword.trim(),
        }),
      });

      setGrantFeedback({
        type: "success",
        text: json.message || "Free access unlocked successfully.",
        createdCredentials: json.createdCredentials || null,
        grantedPlans: json.grantedPlans || [],
      });
      setSelectedSeriesIds([]);
      setNewStudentName("");
      setTempPassword("");
      await fetchAccessData();
    } catch (err: any) {
      setGrantFeedback({
        type: "error",
        text: err?.message || "Could not complete free access grant.",
      });
    } finally {
      setGranting(false);
    }
  };

  const handleCreateDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    const idsToGrant = demoSelectedIds.length > 0 ? demoSelectedIds : selectedSeriesIds;
    setCreatingDemo(true);
    setDemoFeedback(null);
    try {
      const data = await adminFetch("/api/admin/create-demo", {
        method: "POST",
        body: JSON.stringify({
          name: demoName.trim(),
          email: demoEmail.trim(),
          password: demoPassword.trim(),
          seriesIds: idsToGrant,
        }),
      });
      setDemoFeedback({
        type: "success",
        text: data.message || `Sandbox demo account created for ${demoEmail}.`,
      });
      setDemoName("");
      setDemoEmail("");
      setDemoPassword("");
      setDemoSelectedIds([]);
      await fetchAccessData();
    } catch (err: any) {
      setDemoFeedback({
        type: "error",
        text: err?.message || "Failed to create demo account.",
      });
    } finally {
      setCreatingDemo(false);
    }
  };

  const handleResendReceipt = async (purchaseId: number) => {
    const key = String(purchaseId);
    setResendLoading((prev) => ({ ...prev, [key]: true }));
    try {
      const json = await adminFetch("/api/admin/access-data", {
        method: "PATCH",
        body: JSON.stringify({ purchaseId }),
      });
      const r = json.emailReceipt;
      setResendResult((prev) => ({
        ...prev,
        [key]: r?.sent
          ? `Sent ₹0 receipt to ${r.to} (${r.provider})`
          : `Failed: ${r?.reason || "Check email config"}`,
      }));
    } catch (err: any) {
      setResendResult((prev) => ({ ...prev, [key]: err?.message || "Send failed" }));
    } finally {
      setResendLoading((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleRevoke = async (purchaseId: number, userId: string, seriesId: number) => {
    if (!confirm("Immediately revoke this student's free access to this series?")) return;
    const key = String(purchaseId);
    setRevokeLoading((prev) => ({ ...prev, [key]: true }));
    try {
      await adminFetch("/api/admin/access-data", {
        method: "DELETE",
        body: JSON.stringify({ purchaseId, studentId: userId, seriesId }),
      });
      setGrants((prev) => prev.filter((g) => g.purchaseId !== purchaseId));
      await fetchAccessData();
    } catch (err: any) {
      alert("Revoke failed: " + (err?.message || "Unknown error"));
    } finally {
      setRevokeLoading((prev) => ({ ...prev, [key]: false }));
    }
  };

  const filteredGrants = useMemo(() => {
    return grants.filter((g) => {
      if (trackFilter !== "ALL" && g.exam !== trackFilter) return false;
      const q = searchLedger.trim().toLowerCase();
      if (!q) return true;
      return (
        g.fullName.toLowerCase().includes(q) ||
        g.email.toLowerCase().includes(q) ||
        g.seriesTitle.toLowerCase().includes(q) ||
        g.exam.toLowerCase().includes(q)
      );
    });
  }, [grants, trackFilter, searchLedger]);

  const uniqueGrantedStudents = useMemo(
    () => new Set(grants.map((g) => g.userId)).size,
    [grants]
  );

  const activeTrackMeta =
    LIVE_TRACK_META.find((t) => t.exam === activeExam) || LIVE_TRACK_META[0];

  return (
    <div className="flex flex-col gap-7 pb-14 animate-in fade-in slide-in-from-bottom-3 duration-500">
      {/* Top Studio Header */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white p-6 sm:p-8 border border-slate-800 shadow-2xl">
        <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-gradient-to-br from-[#FF7014]/25 to-sky-500/20 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sky-300 text-[11px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7014]" />
              Live Entitlement &amp; Receipt Studio
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Grant Access to Live Test Series
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Directly connected to ExamBoost&apos;s four complete live programs —{" "}
              <strong className="text-white">JEE Main, JEE Advanced, NEET UG, and US CPA</strong>.
              Choose a student, pick exact <strong className="text-white">Basic / Premium / Elite</strong>{" "}
              tiers, unlock instantly at <strong className="text-[#FF7014]">₹0</strong>, and email the
              official PDF payment receipt.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Live Plans
              </p>
              <p className="text-2xl font-black mt-0.5">{liveSeries.length}</p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Active Grants
              </p>
              <p className="text-2xl font-black mt-0.5">{grants.length}</p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 backdrop-blur-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Students
              </p>
              <p className="text-2xl font-black mt-0.5">{uniqueGrantedStudents}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sync / Session Error Alert (Never silent) */}
      {loadError && (
        <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-rose-800 dark:text-rose-200 text-sm font-semibold">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
            <div>
              <p className="font-bold">Unable to load live test series data</p>
              <p className="text-xs opacity-90">{loadError}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={fetchAccessData}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry Sync
          </button>
        </div>
      )}

      {/* Feedback Banner */}
      <AnimatePresence>
        {grantFeedback && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`rounded-2xl border p-5 space-y-3 shadow-sm ${
              grantFeedback.type === "success"
                ? "bg-emerald-50 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-800/50 text-emerald-950 dark:text-emerald-100"
                : "bg-rose-50 dark:bg-rose-950/25 border-rose-200 dark:border-rose-800/50 text-rose-950 dark:text-rose-100"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                {grantFeedback.type === "success" ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <p className="text-sm font-extrabold">{grantFeedback.text}</p>
                  {grantFeedback.type === "success" && (
                    <p className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                      Entitlement is immediately active on Student Dashboard, Test Engine, and Pricing pages.
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGrantFeedback(null)}
                className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {grantFeedback.createdCredentials && (
              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/40 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
                  <KeyRound className="w-4 h-4 text-[#FF7014]" />
                  <span>
                    New Account Ready — Email:{" "}
                    <strong>{grantFeedback.createdCredentials.email}</strong> • Password:{" "}
                    <code className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-bold">
                      {grantFeedback.createdCredentials.password}
                    </code>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(
                      `Email: ${grantFeedback.createdCredentials?.email}\nPassword: ${grantFeedback.createdCredentials?.password}`
                    );
                    setCopiedCred(true);
                    setTimeout(() => setCopiedCred(false), 2000);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-bold flex items-center gap-1.5 hover:bg-slate-800"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copiedCred ? "Copied" : "Copy Credentials"}
                </button>
              </div>
            )}

            {grantFeedback.grantedPlans && grantFeedback.grantedPlans.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {grantFeedback.grantedPlans.map((gp) => (
                  <div
                    key={gp.seriesId}
                    className="p-3 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-emerald-200/80 dark:border-emerald-800/40 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-extrabold text-slate-900 dark:text-white truncate">
                        {gp.title}
                      </p>
                      <p
                        className={`font-semibold mt-0.5 ${
                          gp.emailReceipt?.sent
                            ? "text-emerald-600 dark:text-emerald-400"
                            : "text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {gp.emailReceipt?.sent
                          ? `₹0 Receipt PDF emailed via ${gp.emailReceipt.provider}`
                          : `Unlocked (Email notice: ${gp.emailReceipt?.reason || "Config check needed"})`}
                      </p>
                    </div>
                    <a
                      href={gp.seriesRoute}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold flex items-center gap-1 shrink-0"
                    >
                      Open
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Studio Card */}
      <div className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Step 1: Student Recipient Bar */}
        <div className="p-6 sm:p-7 border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black flex items-center justify-center">
                1
              </span>
              <div>
                <h2 className="text-base font-black text-slate-900 dark:text-white">
                  Recipient Student Account
                </h2>
                <p className="text-xs text-slate-500">
                  Search any existing student or enter a new email to provision an account automatically.
                </p>
              </div>
            </div>

            {targetEmail.trim() && (
              <span
                className={`self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${
                  matchedStudent
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                    : "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
                }`}
              >
                {matchedStudent ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified Account ({matchedStudent.fullName})
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" />
                    New Student Email
                  </>
                )}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-6 relative">
              <Mail className="w-4 h-4 absolute left-4 top-3.5 text-slate-400" />
              <input
                type="email"
                value={targetEmail}
                onFocus={() => setEmailInputFocused(true)}
                onBlur={() => setTimeout(() => setEmailInputFocused(false), 180)}
                onChange={(e) => setTargetEmail(e.target.value)}
                placeholder="Enter student email (e.g. student@gmail.com)"
                className="w-full pl-11 pr-10 py-3 bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 text-sm font-semibold"
              />
              {targetEmail && (
                <button
                  type="button"
                  onClick={() => setTargetEmail("")}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Suggestions Popover */}
              {emailInputFocused && emailSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
                  {emailSuggestions.map((s) => (
                    <button
                      type="button"
                      key={s.id}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setTargetEmail(s.email);
                        setEmailInputFocused(false);
                      }}
                      className="w-full px-4 py-2.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/70 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                          {s.fullName}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">{s.email}</p>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                        {s.ownedSeriesIds.length} Active Plans
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {!matchedStudent ? (
              <div className="lg:col-span-6 p-3.5 rounded-2xl bg-white dark:bg-[#020617]/70 border border-slate-200 dark:border-slate-800 space-y-2.5">
                <label className="flex items-center gap-2.5 cursor-pointer text-xs font-bold text-slate-700 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={autoCreateIfMissing}
                    onChange={(e) => setAutoCreateIfMissing(e.target.checked)}
                    className="rounded accent-primary"
                  />
                  Auto-create verified student account if not signed up yet
                </label>
                {autoCreateIfMissing && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={newStudentName}
                      onChange={(e) => setNewStudentName(e.target.value)}
                      placeholder="Student Full Name (optional)"
                      className="px-3 py-2 bg-slate-50 dark:bg-[#0f172a] border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold outline-none focus:border-primary"
                    />
                    <input
                      type="text"
                      value={tempPassword}
                      onChange={(e) => setTempPassword(e.target.value)}
                      placeholder="Temp Password (min 6 chars, optional)"
                      className="px-3 py-2 bg-slate-50 dark:bg-[#0f172a] border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold outline-none focus:border-primary"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className="lg:col-span-6 p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mr-1">
                  Currently Unlocked:
                </span>
                {matchedStudent.ownedSeriesIds.length === 0 ? (
                  <span className="text-xs font-semibold text-slate-500">
                    No active live series yet
                  </span>
                ) : (
                  matchedStudent.ownedSeriesIds.map((oid) => {
                    const p = liveSeries.find((x) => x.id === oid);
                    return (
                      <span
                        key={oid}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-700/40 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300"
                      >
                        {p?.title || `Series #${oid}`}
                      </span>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>

        {/* Step 2: Select Live Test Series Track */}
        <div className="p-6 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black flex items-center justify-center">
                2
              </span>
              <div>
                <h2 className="text-base font-black text-slate-900 dark:text-white">
                  Select Live Exam Program
                </h2>
                <p className="text-xs text-slate-500">
                  Switch between exam tracks — each card connects directly to the live website series &amp; test engine.
                </p>
              </div>
            </div>

            <a
              href={activeTrackMeta.href}
              target="_blank"
              rel="noreferrer"
              className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
            >
              View Live {activeExam} Storefront
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {LIVE_TRACK_META.map((trk) => {
              const Icon = trk.icon;
              const isActive = trk.exam === activeExam;
              const trackPlans = liveSeries.filter((s) => s.exam === trk.exam);
              const selectedCount = trackPlans.filter((p) => selectedSeriesIds.includes(p.id)).length;
              const ownedCount = trackPlans.filter((p) => ownedSeriesSet.has(p.id)).length;

              return (
                <button
                  key={trk.exam}
                  type="button"
                  onClick={() => setActiveExam(trk.exam)}
                  className={`group text-left rounded-2xl p-4 border transition-all relative overflow-hidden ${
                    isActive
                      ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white shadow-lg"
                      : "bg-slate-50/70 dark:bg-[#020617]/50 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${trk.accent} text-white flex items-center justify-center shadow-sm`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      {ownedCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-500 border border-emerald-500/30">
                          {ownedCount} Owned
                        </span>
                      )}
                      {selectedCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#FF7014] text-white">
                          {selectedCount} Selected
                        </span>
                      )}
                    </div>
                  </div>
                  <p
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      isActive ? "text-slate-300 dark:text-slate-500" : "text-slate-400"
                    }`}
                  >
                    {trk.category}
                  </p>
                  <h3 className="text-base font-black mt-0.5">{trk.exam}</h3>
                  <p
                    className={`text-xs mt-1 ${
                      isActive ? "text-slate-300 dark:text-slate-600" : "text-slate-500"
                    }`}
                  >
                    {trk.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Step 3: Plan Comparison Selector (Basic vs Premium vs Elite) */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-xl bg-[#FF7014] text-white text-xs font-black flex items-center justify-center">
                  3
                </span>
                <div>
                  <h2 className="text-base font-black text-slate-900 dark:text-white">
                    Choose {activeExam} Plan Tier (Basic / Premium / Elite)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Click one or more tier cards to queue them for instant ₹0 unlock.
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <Award className="w-4 h-4 text-[#FF7014]" />
                Multi-select supported across tracks
              </span>
            </div>

            {activeTrackPlans.length === 0 ? (
              <div className="py-12 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-sm text-slate-400 font-semibold">
                No active plans found for {activeExam}. Check database connection and click Retry Sync.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {activeTrackPlans.map((plan) => {
                  const isSelected = selectedSeriesIds.includes(plan.id);
                  const isOwned = ownedSeriesSet.has(plan.id);
                  const isElite = plan.planKey === "elite";
                  const isPremium = plan.planKey === "premium";

                  return (
                    <div
                      key={plan.id}
                      onClick={() => toggleSeriesSelection(plan.id)}
                      role="button"
                      tabIndex={isOwned ? -1 : 0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleSeriesSelection(plan.id);
                        }
                      }}
                      className={`rounded-2xl border p-6 transition-all flex flex-col justify-between gap-5 relative select-none ${
                        isOwned
                          ? "bg-emerald-50/40 dark:bg-emerald-950/15 border-emerald-200 dark:border-emerald-800/40 opacity-85 cursor-not-allowed"
                          : isSelected
                            ? "bg-gradient-to-b from-[#EDF7FD] via-white to-white dark:from-sky-950/40 dark:via-[#0f172a] dark:to-[#0f172a] border-[#FF7014] ring-2 ring-[#FF7014]/25 shadow-lg cursor-pointer"
                            : isElite
                              ? "bg-slate-950 text-white border-slate-800 hover:border-[#FF7014]/70 cursor-pointer"
                              : "bg-white dark:bg-[#020617]/60 border-slate-200 dark:border-slate-800 hover:border-primary/60 cursor-pointer"
                      }`}
                    >
                      <div className="space-y-4">
                        {/* Header row */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                                isElite
                                  ? "bg-[#FF7014] text-white"
                                  : isPremium
                                    ? "bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300"
                                    : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                              }`}
                            >
                              {plan.planTier}
                            </span>
                            <span
                              className={`text-[11px] font-bold ${
                                isElite && !isSelected && !isOwned ? "text-sky-300" : "text-slate-500"
                              }`}
                            >
                              {plan.badgeText}
                            </span>
                          </div>

                          {isOwned ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black">
                              <CheckCircle2 className="w-3 h-3" />
                              Already Owned
                            </span>
                          ) : isSelected ? (
                            <span className="w-7 h-7 rounded-full bg-[#FF7014] text-white flex items-center justify-center shadow">
                              <Check className="w-4 h-4 stroke-[3]" />
                            </span>
                          ) : (
                            <span
                              className={`text-[11px] font-bold ${
                                isElite ? "text-slate-400" : "text-slate-400"
                              }`}
                            >
                              ID #{plan.id}
                            </span>
                          )}
                        </div>

                        {/* Title + Pricing */}
                        <div>
                          <h3
                            className={`text-lg font-black ${
                              isElite && !isSelected && !isOwned
                                ? "text-white"
                                : "text-slate-900 dark:text-white"
                            }`}
                          >
                            {plan.title}
                          </h3>
                          <div className="flex items-baseline gap-2 mt-1.5">
                            <span className="text-2xl font-black text-[#FF7014]">₹0</span>
                            <span className="text-xs line-through text-slate-400 font-semibold">
                              MRP ₹{plan.price_inr.toLocaleString("en-IN")}
                            </span>
                            <span
                              className={`text-[11px] font-bold ml-auto ${
                                isElite && !isSelected && !isOwned ? "text-slate-300" : "text-slate-500"
                              }`}
                            >
                              {plan.total_tests} {plan.unitLabel}
                            </span>
                          </div>
                          <p
                            className={`text-[11px] font-semibold mt-1 ${
                              isElite && !isSelected && !isOwned ? "text-sky-300" : "text-primary"
                            }`}
                          >
                            {plan.validity}
                          </p>
                        </div>

                        {/* Paper / Assessment Breakdown Grid */}
                        {plan.breakdown && plan.breakdown.length > 0 && (
                          <div className="grid grid-cols-2 gap-2">
                            {plan.breakdown.map((item) => (
                              <div
                                key={item.key}
                                className={`px-3 py-2 rounded-xl border text-[11px] ${
                                  isElite && !isSelected && !isOwned
                                    ? "bg-white/5 border-white/10 text-slate-200"
                                    : "bg-slate-50 dark:bg-slate-900/70 border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-200"
                                }`}
                              >
                                <span className="block font-black text-sm">{item.count}</span>
                                <span className="opacity-80 line-clamp-1 font-medium">{item.label}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {plan.hasAiBuilder && (
                          <div className="px-3 py-2 rounded-xl bg-gradient-to-r from-[#FF7014]/20 to-amber-500/10 border border-[#FF7014]/40 flex items-center gap-2 text-xs font-extrabold text-[#FF7014]">
                            <Cpu className="w-4 h-4 shrink-0" />
                            Includes AI Custom Test Builder ({plan.aiCredits} Credits)
                          </div>
                        )}
                      </div>

                      {/* Card Footer Links + Select Indicator */}
                      <div
                        className={`pt-4 border-t flex items-center justify-between gap-2 ${
                          isElite && !isSelected && !isOwned
                            ? "border-white/10"
                            : "border-slate-200/80 dark:border-slate-800"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <a
                            href={plan.seriesRoute}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={`text-[11px] font-bold inline-flex items-center gap-1 hover:underline ${
                              isElite && !isSelected && !isOwned
                                ? "text-sky-300"
                                : "text-primary dark:text-sky-400"
                            }`}
                          >
                            Live Series
                            <ExternalLink className="w-3 h-3" />
                          </a>
                          <a
                            href={plan.freeMockRoute}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={`text-[11px] font-bold inline-flex items-center gap-1 hover:underline ${
                              isElite && !isSelected && !isOwned
                                ? "text-emerald-300"
                                : "text-emerald-600 dark:text-emerald-400"
                            }`}
                          >
                            Free Mock
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </div>

                        <span
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-colors ${
                            isOwned
                              ? "bg-emerald-100 text-emerald-700"
                              : isSelected
                                ? "bg-[#FF7014] text-white"
                                : isElite
                                  ? "bg-white text-slate-900"
                                  : "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                          }`}
                        >
                          {isOwned ? "Unlocked" : isSelected ? "Selected" : "Select Plan"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Sticky-style Action Summary Bar */}
        <div className="px-6 sm:px-7 py-5 bg-slate-50 dark:bg-slate-900/70 border-t border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <Receipt className="w-5 h-5 text-primary shrink-0 mr-1" />
            {selectedPlans.length === 0 ? (
              <span className="text-xs font-semibold text-slate-500">
                Select one or more Basic / Premium / Elite plans above to activate ₹0 entitlement.
              </span>
            ) : (
              selectedPlans.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-900 dark:text-white shadow-sm"
                >
                  <span>{p.title}</span>
                  <span className="text-[#FF7014]">₹0</span>
                  <button
                    type="button"
                    onClick={() => toggleSeriesSelection(p.id)}
                    className="text-slate-400 hover:text-rose-500 ml-0.5"
                    aria-label={`Remove ${p.title}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            {totalRetailValue > 0 && (
              <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Invoice Total
                </p>
                <p className="text-sm font-black text-slate-900 dark:text-white">
                  <span className="line-through text-slate-400 mr-1.5 font-semibold">
                    ₹{totalRetailValue.toLocaleString("en-IN")}
                  </span>
                  <span className="text-lg text-[#FF7014]">₹0</span>
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={handleGrantSubmit}
              disabled={granting || selectedPlans.length === 0 || !targetEmail.trim()}
              className="px-6 py-3.5 rounded-xl bg-[#FF7014] hover:bg-[#e55f0b] disabled:opacity-45 disabled:cursor-not-allowed text-white font-extrabold text-sm shadow-lg shadow-orange-500/20 flex items-center gap-2 transition-all"
            >
              {granting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {granting
                ? "Unlocking & Emailing Receipt..."
                : selectedPlans.length > 1
                  ? `Grant ${selectedPlans.length} Plans & Send ₹0 Mail`
                  : "Grant Access & Email ₹0 Receipt"}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Active Entitlements Ledger + Sandbox Demo Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left 8 cols: Entitlements Ledger */}
        <div className="lg:col-span-8 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  Active ₹0 Grants Ledger ({filteredGrants.length})
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  Inspect live series access, jump to product pages, resend official ₹0 receipts, or revoke access.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {["ALL", "JEE Main", "JEE Advanced", "NEET UG", "US CPA"].map((trk) => (
                  <button
                    key={trk}
                    type="button"
                    onClick={() => setTrackFilter(trk)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
                      trackFilter === trk
                        ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                    }`}
                  >
                    {trk === "ALL" ? "All Tracks" : trk}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchLedger}
                onChange={(e) => setSearchLedger(e.target.value)}
                placeholder="Search student name, email, JEE Main Elite, US CPA Basic..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-xs sm:text-sm font-semibold outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="p-6 space-y-3 max-h-[560px] overflow-y-auto">
            {loadingData ? (
              <div className="py-16 flex justify-center">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : filteredGrants.length === 0 ? (
              <div className="py-16 text-center text-slate-400 text-sm font-medium">
                <UserCheck className="w-9 h-9 mx-auto mb-2 opacity-30" />
                No ₹0 free grants match this filter yet.
              </div>
            ) : (
              filteredGrants.map((g) => {
                const key = String(g.purchaseId);
                return (
                  <div
                    key={g.purchaseId}
                    className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#020617]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                          {g.fullName}
                        </h4>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300">
                          {g.exam}
                        </span>
                        <a
                          href={g.seriesRoute}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 hover:underline inline-flex items-center gap-1"
                        >
                          {g.seriesTitle}
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-orange-100 text-[#FF7014] dark:bg-orange-500/15">
                          ₹{Number(g.amount || 0).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate">
                        {g.email} • Granted {new Date(g.createdAt).toLocaleDateString("en-IN")}
                      </p>
                      {resendResult[key] && (
                        <p className="text-[11px] font-bold text-primary dark:text-sky-300">
                          {resendResult[key]}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleResendReceipt(g.purchaseId)}
                        disabled={resendLoading[key]}
                        className="px-3 py-2 rounded-xl bg-sky-50 hover:bg-primary text-primary hover:text-white dark:bg-sky-500/10 dark:text-sky-300 dark:hover:bg-primary dark:hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                      >
                        {resendLoading[key] ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Send className="w-3.5 h-3.5" />
                        )}
                        Resend Receipt
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRevoke(g.purchaseId, g.userId, g.seriesId)}
                        disabled={revokeLoading[key]}
                        className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-600 dark:hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                      >
                        {revokeLoading[key] ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <XCircle className="w-3.5 h-3.5" />
                        )}
                        Revoke
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right 4 cols: Sandbox Demo Account Provisioner */}
        <div className="lg:col-span-4 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                Create Testing Sandbox
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Instant verified test account for QA or demos
              </p>
            </div>
          </div>

          <form className="flex flex-col gap-3" onSubmit={handleCreateDemo}>
            {demoFeedback && (
              <div
                className={`p-3 rounded-xl border text-xs font-bold ${
                  demoFeedback.type === "success"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-rose-50 text-rose-700 border-rose-200"
                }`}
              >
                {demoFeedback.text}
              </div>
            )}

            <input
              type="text"
              required
              value={demoName}
              onChange={(e) => setDemoName(e.target.value)}
              placeholder="Tester Name (e.g. QA Reviewer)"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold outline-none focus:border-primary"
            />
            <input
              type="email"
              required
              value={demoEmail}
              onChange={(e) => setDemoEmail(e.target.value)}
              placeholder="qa-tester@examboost.in"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold outline-none focus:border-primary"
            />
            <input
              type="text"
              required
              minLength={6}
              value={demoPassword}
              onChange={(e) => setDemoPassword(e.target.value)}
              placeholder="Password (min 6 characters)"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold outline-none focus:border-primary"
            />

            <div className="space-y-1.5 pt-1">
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Assign Live Plan(s) to Demo Account
              </p>
              <div className="grid grid-cols-1 gap-1.5 max-h-44 overflow-y-auto pr-1">
                {liveSeries.map((s) => {
                  const checked = demoSelectedIds.includes(s.id);
                  return (
                    <label
                      key={s.id}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                        checked
                          ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200"
                          : "bg-slate-50 dark:bg-[#020617] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setDemoSelectedIds((prev) =>
                              prev.includes(s.id) ? prev.filter((x) => x !== s.id) : [...prev, s.id]
                            )
                          }
                          className="rounded accent-emerald-600"
                        />
                        <span className="truncate">{s.title}</span>
                      </span>
                      <span className="text-[10px] opacity-70 shrink-0">
                        {s.total_tests} {s.unitLabel}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={creatingDemo}
              className="w-full py-3 mt-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              {creatingDemo ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <PlusCircle className="w-4 h-4" />
              )}
              {creatingDemo ? "Provisioning Account..." : "Create Verified Demo Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
