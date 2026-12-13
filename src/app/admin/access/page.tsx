"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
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
  Layers,
  GraduationCap,
  Award,
  Check,
  Copy,
  X,
  KeyRound,
} from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";

interface EnrichedSeries {
  id: number;
  title: string;
  category: string;
  exam: string;
  planTier: string;
  badgeText?: string;
  price_inr: number;
  originalPrice?: number | null;
  total_tests: number;
  unitLabel?: string;
  validity?: string;
  highlights?: string[];
  hasAiBuilder?: boolean;
  aiCredits?: number;
  sortTierOrder?: number;
}

interface StudentSuggestion {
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
  seriesTitle: string;
  category: string;
  exam: string;
  planTier: string;
  orderId: string;
  amount: number;
  createdAt: string;
}

const CATEGORY_ORDER = [
  "CPA / CMA / CIA / EA",
  "Engineering (JEE)",
  "Medical (NEET)",
  "UPSC",
  "SSC",
  "Banking",
  "Railways",
  "State PSC",
  "Police",
  "Teaching",
  "Competitive Exams",
];

const EXAM_TRACK_ORDER: Record<string, number> = {
  "US CPA": 1,
  "US CMA": 2,
  CIA: 3,
  "EA (IRS SEE)": 4,
  "JEE Main": 1,
  "JEE Advanced": 2,
  "NEET UG": 1,
  "UPSC CSE Prelims": 1,
  "UPSC CSE Mains": 2,
  "UPSC CDS": 3,
  "UPSC CAPF (AC)": 4,
  "SSC CGL": 1,
  "SSC CHSL": 2,
  "SSC MTS": 3,
  "SSC CPO": 4,
  "IBPS PO": 1,
  "SBI PO": 2,
  "IBPS Clerk": 3,
  "SBI Clerk": 4,
};

export default function AdminAccess() {
  // Student & account creation state
  const [targetEmail, setTargetEmail] = useState("");
  const [autoCreateIfMissing, setAutoCreateIfMissing] = useState(true);
  const [newStudentName, setNewStudentName] = useState("");
  const [tempPassword, setTempPassword] = useState("");

  // Guided selector state: Category -> Exam Track -> Selected Series Plan IDs
  const [activeCategory, setActiveCategory] = useState<string>("Engineering (JEE)");
  const [activeExam, setActiveExam] = useState<string>("JEE Main");
  const [selectedSeriesIds, setSelectedSeriesIds] = useState<number[]>([]);
  const [planSearchQuery, setPlanSearchQuery] = useState("");

  // Submit / Feedback state
  const [grantingUser, setGrantingUser] = useState(false);
  const [grantFeedback, setGrantFeedback] = useState<{
    type: "error" | "success";
    text: string;
    createdCredentials?: { email: string; password: string } | null;
    grantedPlans?: {
      seriesId: number;
      title: string;
      emailReceipt?: { sent: boolean; provider: string; to: string; reason?: string };
    }[];
  } | null>(null);

  // Demo account state (specific selected plans or none — never All-Access)
  const [demoName, setDemoName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoPassword, setDemoPassword] = useState("");
  const [demoUseSelectedPlans, setDemoUseSelectedPlans] = useState(true);
  const [loadingDemo, setLoadingDemo] = useState(false);
  const [demoMessage, setDemoMessage] = useState<{ type: "error" | "success"; text: string } | null>(
    null
  );

  // Data state
  const [seriesList, setSeriesList] = useState<EnrichedSeries[]>([]);
  const [grants, setGrants] = useState<GrantRecord[]>([]);
  const [students, setStudents] = useState<StudentSuggestion[]>([]);
  const [searchLedger, setSearchLedger] = useState("");
  const [ledgerCategoryFilter, setLedgerCategoryFilter] = useState<string>("all");
  const [fetchingUsers, setFetchingUsers] = useState(true);
  const [revokeLoading, setRevokeLoading] = useState<Record<string, boolean>>({});
  const [resendLoading, setResendLoading] = useState<Record<string, boolean>>({});
  const [resendResult, setResendResult] = useState<Record<string, string>>({});
  const [copiedCred, setCopiedCred] = useState(false);

  const fetchAccessData = useCallback(async () => {
    setFetchingUsers(true);
    try {
      const json = await adminFetch(`/api/admin/access-data?t=${Date.now()}`);
      setSeriesList(json.series || []);
      setGrants(json.grants || []);
      setStudents(json.students || []);
    } catch (err) {
      console.error(err);
    } finally {
      setFetchingUsers(false);
    }
  }, []);

  useEffect(() => {
    fetchAccessData();
  }, [fetchAccessData]);

  // Derived student lookup
  const matchedStudent = useMemo(() => {
    const q = targetEmail.trim().toLowerCase();
    if (!q) return null;
    return students.find((s) => s.email.toLowerCase() === q) || null;
  }, [targetEmail, students]);

  const emailSuggestions = useMemo(() => {
    const q = targetEmail.trim().toLowerCase();
    if (!q || matchedStudent) return [];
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

  // Build Category -> Exam -> Plan tree
  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of seriesList) {
      map.set(s.category, (map.get(s.category) || 0) + 1);
    }
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => {
        const ia = CATEGORY_ORDER.indexOf(a.name);
        const ib = CATEGORY_ORDER.indexOf(b.name);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });
  }, [seriesList]);

  // Keep activeCategory valid when seriesList loads
  useEffect(() => {
    if (categories.length === 0) return;
    if (!categories.some((c) => c.name === activeCategory)) {
      setActiveCategory(categories[0].name);
    }
  }, [categories, activeCategory]);

  const examTracks = useMemo(() => {
    const map = new Map<string, EnrichedSeries[]>();
    for (const s of seriesList) {
      if (s.category !== activeCategory) continue;
      if (!map.has(s.exam)) map.set(s.exam, []);
      map.get(s.exam)!.push(s);
    }
    return Array.from(map.entries())
      .map(([exam, plans]) => ({ exam, count: plans.length }))
      .sort((a, b) => {
        const oa = EXAM_TRACK_ORDER[a.exam] ?? 50;
        const ob = EXAM_TRACK_ORDER[b.exam] ?? 50;
        if (oa !== ob) return oa - ob;
        return a.exam.localeCompare(b.exam);
      });
  }, [seriesList, activeCategory]);

  // Auto-select first exam track whenever category changes
  useEffect(() => {
    if (examTracks.length === 0) return;
    if (!examTracks.some((e) => e.exam === activeExam)) {
      setActiveExam(examTracks[0].exam);
    }
  }, [examTracks, activeExam]);

  // Plans visible in Step 3 (either filtered by search across all exams OR for activeCategory + activeExam)
  const visiblePlans = useMemo(() => {
    const q = planSearchQuery.trim().toLowerCase();
    const list = q
      ? seriesList.filter(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.exam.toLowerCase().includes(q) ||
            s.category.toLowerCase().includes(q) ||
            s.planTier.toLowerCase().includes(q)
        )
      : seriesList.filter((s) => s.category === activeCategory && s.exam === activeExam);

    return [...list].sort((a, b) => {
      const ta = a.sortTierOrder ?? 5;
      const tb = b.sortTierOrder ?? 5;
      if (ta !== tb) return ta - tb;
      return a.price_inr - b.price_inr;
    });
  }, [seriesList, activeCategory, activeExam, planSearchQuery]);

  const selectedPlans = useMemo(
    () =>
      selectedSeriesIds
        .map((id) => seriesList.find((s) => s.id === id))
        .filter((s): s is EnrichedSeries => Boolean(s)),
    [selectedSeriesIds, seriesList]
  );

  // Strip already-owned plans from selection if admin picks a student who owns them
  useEffect(() => {
    if (ownedSeriesSet.size === 0) return;
    setSelectedSeriesIds((prev) => prev.filter((id) => !ownedSeriesSet.has(id)));
  }, [ownedSeriesSet]);

  const toggleSelectSeries = (seriesId: number) => {
    if (ownedSeriesSet.has(seriesId)) return;
    setSelectedSeriesIds((prev) =>
      prev.includes(seriesId) ? prev.filter((id) => id !== seriesId) : [...prev, seriesId]
    );
  };

  const handleGrantFreeAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSeriesIds.length === 0) {
      setGrantFeedback({
        type: "error",
        text: "Please select at least one Exam & Plan Tier (e.g. JEE Main Basic/Elite or US CPA Elite) before granting access.",
      });
      return;
    }

    setGrantingUser(true);
    setGrantFeedback(null);
    try {
      const json = await adminFetch("/api/admin/access-data", {
        method: "POST",
        body: JSON.stringify({
          email: targetEmail.trim(),
          seriesIds: selectedSeriesIds,
          autoCreateIfMissing,
          fullName: newStudentName.trim(),
          tempPassword: tempPassword.trim(),
        }),
      });
      setGrantFeedback({
        type: "success",
        text: `${json.message}${json.accountCreated ? " New verified account created." : ""}`,
        createdCredentials: json.createdCredentials || null,
        grantedPlans: json.grantedPlans || [],
      });
      setTargetEmail("");
      setNewStudentName("");
      setTempPassword("");
      setSelectedSeriesIds([]);
      await fetchAccessData();
    } catch (err: any) {
      setGrantFeedback({ type: "error", text: err.message || "Failed to grant access." });
    } finally {
      setGrantingUser(false);
    }
  };

  const handleCreateDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingDemo(true);
    setDemoMessage(null);
    try {
      const data = await adminFetch("/api/admin/create-demo", {
        method: "POST",
        body: JSON.stringify({
          name: demoName.trim(),
          email: demoEmail.trim(),
          password: demoPassword.trim(),
          seriesIds: demoUseSelectedPlans ? selectedSeriesIds : [],
        }),
      });
      setDemoMessage({
        type: "success",
        text: data.message || `Demo account created (${demoEmail}).`,
      });
      setDemoName("");
      setDemoEmail("");
      setDemoPassword("");
      await fetchAccessData();
    } catch (err: any) {
      setDemoMessage({ type: "error", text: err.message || "Failed to create demo account." });
    } finally {
      setLoadingDemo(false);
    }
  };

  const handleResendEmail = async (purchaseId: number) => {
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
          : `Not sent: ${r?.reason || "Email provider error"}`,
      }));
    } catch (err: any) {
      setResendResult((prev) => ({ ...prev, [key]: err.message || "Failed" }));
    } finally {
      setResendLoading((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleRevoke = async (purchaseId: number, userId: string, seriesId: number) => {
    if (!confirm("Revoke this granted access immediately?")) return;
    const key = String(purchaseId);
    setRevokeLoading((prev) => ({ ...prev, [key]: true }));
    try {
      await adminFetch("/api/admin/access-data", {
        method: "DELETE",
        body: JSON.stringify({ purchaseId, studentId: userId, seriesId }),
      });
      setGrants((prev) => prev.filter((g) => g.purchaseId !== purchaseId));
    } catch (e: any) {
      alert("Error: " + e.message);
    } finally {
      setRevokeLoading((prev) => ({ ...prev, [key]: false }));
    }
  };

  const ledgerCategories = useMemo(() => {
    const set = new Set<string>();
    for (const g of grants) {
      if (g.category) set.add(g.category);
    }
    return ["all", ...Array.from(set)];
  }, [grants]);

  const filteredGrants = useMemo(() => {
    return grants.filter((g) => {
      if (ledgerCategoryFilter !== "all" && g.category !== ledgerCategoryFilter) return false;
      const q = searchLedger.trim().toLowerCase();
      if (!q) return true;
      return (
        String(g.fullName || "").toLowerCase().includes(q) ||
        String(g.email || "").toLowerCase().includes(q) ||
        String(g.seriesTitle || "").toLowerCase().includes(q) ||
        String(g.exam || "").toLowerCase().includes(q) ||
        String(g.category || "").toLowerCase().includes(q)
      );
    });
  }, [grants, ledgerCategoryFilter, searchLedger]);

  const uniqueStudentsGranted = useMemo(
    () => new Set(grants.map((g) => g.userId)).size,
    [grants]
  );

  const totalMrpSelected = useMemo(
    () => selectedPlans.reduce((sum, p) => sum + Number(p.price_inr || 0), 0),
    [selectedPlans]
  );

  return (
    <div className="flex flex-col gap-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F2249] via-[#164A83] to-[#1A5EA1] p-7 sm:p-9 shadow-xl border border-sky-400/20">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-extrabold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7014]" />
              Exam-Specific ₹0 Grant Center
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white mb-2 tracking-tight">
              Grant Exact Exam &amp; Plan Access
            </h1>
            <p className="text-sky-100/85 font-medium text-sm sm:text-base">
              Pick the exact <strong>Category → Exam Track (e.g. JEE Main vs JEE Advanced, US CPA vs US CMA) → Tier (Basic / Premium / Elite)</strong> for any student email. Each grant unlocks only the selected plan(s) and emails the official <strong>₹0 Purchase Confirmation + PDF Receipt</strong>.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-white">
              <div className="text-[11px] uppercase tracking-wider text-sky-200 font-bold">Total Grants</div>
              <div className="text-2xl font-black mt-0.5">{grants.length}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-white">
              <div className="text-[11px] uppercase tracking-wider text-sky-200 font-bold">Students</div>
              <div className="text-2xl font-black mt-0.5">{uniqueStudentsGranted}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-white">
              <div className="text-[11px] uppercase tracking-wider text-sky-200 font-bold">Active Plans</div>
              <div className="text-2xl font-black mt-0.5">{seriesList.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Guided Interactive Grant Builder */}
      <motion.form
        onSubmit={handleGrantFreeAccess}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-8"
      >
        {grantFeedback && (
          <div
            className={`p-4 sm:p-5 rounded-2xl border text-sm space-y-3 ${
              grantFeedback.type === "success"
                ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 border-emerald-200 dark:border-emerald-500/25"
                : "bg-rose-50 dark:bg-rose-500/10 text-rose-900 dark:text-rose-200 border-rose-200 dark:border-rose-500/25"
            }`}
          >
            <div className="font-bold flex items-start gap-2.5">
              {grantFeedback.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              <span>{grantFeedback.text}</span>
            </div>

            {grantFeedback.createdCredentials && (
              <div className="p-3.5 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-emerald-200 dark:border-emerald-700/40 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
                  <KeyRound className="w-4 h-4 text-[#FF7014]" />
                  <span>
                    Created Login: <strong>{grantFeedback.createdCredentials.email}</strong> • Password:{" "}
                    <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-bold">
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
                  {copiedCred ? "Copied!" : "Copy Login"}
                </button>
              </div>
            )}

            {grantFeedback.grantedPlans && grantFeedback.grantedPlans.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {grantFeedback.grantedPlans.map((gp) => (
                  <div
                    key={gp.seriesId}
                    className="text-xs font-semibold px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-emerald-200/80 dark:border-emerald-700/30 flex items-center justify-between gap-2"
                  >
                    <span className="truncate font-bold">{gp.title}</span>
                    <span
                      className={
                        gp.emailReceipt?.sent
                          ? "text-emerald-700 dark:text-emerald-300 shrink-0"
                          : "text-amber-700 dark:text-amber-300 shrink-0"
                      }
                    >
                      {gp.emailReceipt?.sent
                        ? `✓ ₹0 Mail Sent (${gp.emailReceipt.provider})`
                        : `⚠ Email skipped (${gp.emailReceipt?.reason || "Config"})`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* LEFT: Step 1 Student Info + Step 5 Summary */}
          <div className="xl:col-span-4 space-y-6">
            {/* Step 1: Student Email */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#020617]/60 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center">
                    1
                  </span>
                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Student Account
                  </h2>
                </div>
                {targetEmail.trim() && (
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      matchedStudent
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                    }`}
                  >
                    {matchedStudent ? "Registered Student" : "New Email"}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Student Email Address <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={targetEmail}
                    onChange={(e) => setTargetEmail(e.target.value)}
                    placeholder="student@gmail.com"
                    className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-primary text-sm font-semibold"
                  />
                </div>

                {emailSuggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {emailSuggestions.map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => setTargetEmail(s.email)}
                        className="px-2.5 py-1 rounded-lg bg-white hover:bg-primary/10 border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        {s.fullName} • {s.email}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {matchedStudent && matchedStudent.ownedSeriesIds.length > 0 && (
                <div className="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/40 space-y-1.5">
                  <p className="text-[11px] font-extrabold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
                    Already Active on {matchedStudent.fullName}&apos;s Account:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {matchedStudent.ownedSeriesIds.map((oid) => {
                      const found = seriesList.find((x) => x.id === oid);
                      return (
                        <span
                          key={oid}
                          className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-700/40 text-[11px] font-bold text-emerald-700 dark:text-emerald-300"
                        >
                          {oid === 0 ? "Legacy All-Access" : found?.title || `Plan #${oid}`}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {!matchedStudent && (
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 space-y-2.5">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoCreateIfMissing}
                      onChange={(e) => setAutoCreateIfMissing(e.target.checked)}
                      className="mt-0.5 rounded accent-primary"
                    />
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-snug">
                      Auto-create verified account if email isn&apos;t registered yet
                    </span>
                  </label>

                  {autoCreateIfMissing && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={newStudentName}
                        onChange={(e) => setNewStudentName(e.target.value)}
                        placeholder="Full Name (optional)"
                        className="px-3 py-2 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={tempPassword}
                        onChange={(e) => setTempPassword(e.target.value)}
                        placeholder="Password (optional)"
                        className="px-3 py-2 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-semibold"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Selected Plans Summary & Submit */}
            <div className="p-5 rounded-2xl bg-[#EDF7FD] dark:bg-sky-950/25 border border-sky-200 dark:border-sky-800/40 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-primary" />
                  <h3 className="text-sm font-black text-slate-900 dark:text-white">
                    Selected Plans to Unlock ({selectedPlans.length})
                  </h3>
                </div>
                {selectedPlans.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedSeriesIds([])}
                    className="text-[11px] font-bold text-rose-600 hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {selectedPlans.length === 0 ? (
                <div className="p-4 rounded-xl bg-white/80 dark:bg-slate-900/60 border border-dashed border-sky-300 dark:border-sky-800 text-xs font-semibold text-slate-500 text-center">
                  Right side se <strong>Exam Category → Sub-Exam → Plan Tier (Basic / Premium / Elite)</strong> select karein.
                </div>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {selectedPlans.map((p) => (
                    <div
                      key={p.id}
                      className="p-3 rounded-xl bg-white dark:bg-[#0f172a] border border-sky-200/80 dark:border-slate-800 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300">
                            {p.exam}
                          </span>
                          <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-orange-100 text-[#FF7014] dark:bg-orange-500/15">
                            {p.planTier}
                          </span>
                        </div>
                        <p className="text-xs font-extrabold text-slate-900 dark:text-white truncate mt-1">
                          {p.title}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="text-right">
                          <span className="text-[10px] line-through text-slate-400 block">
                            ₹{Number(p.price_inr || 0).toLocaleString("en-IN")}
                          </span>
                          <span className="text-xs font-black text-[#FF7014]">₹0</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSelectSeries(p.id)}
                          className="p-1 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600"
                          title="Remove"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2 border-t border-sky-200/70 dark:border-sky-800/40 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Total Official Invoice Amount
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Sends ₹0 PDF Receipt + Terms + Privacy
                  </p>
                </div>
                <div className="text-right">
                  {totalMrpSelected > 0 && (
                    <span className="text-xs line-through text-slate-400 mr-1.5">
                      ₹{totalMrpSelected.toLocaleString("en-IN")}
                    </span>
                  )}
                  <span className="text-xl font-black text-[#FF7014]">₹0</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={grantingUser || selectedPlans.length === 0}
                className="w-full py-3.5 bg-[#FF7014] hover:bg-[#e55f0b] disabled:opacity-50 text-white rounded-xl font-extrabold text-sm shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 transition-all"
              >
                {grantingUser ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {grantingUser
                  ? "Unlocking Selected Plan(s) & Sending ₹0 Mail..."
                  : selectedPlans.length > 1
                    ? `Grant ₹0 Access for ${selectedPlans.length} Plans`
                    : "Grant ₹0 Access & Send Purchase Email"}
              </button>
            </div>
          </div>

          {/* RIGHT: Guided Steps 2 -> 3 -> 4 */}
          <div className="xl:col-span-8 space-y-6">
            {/* Quick search bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Unlock className="w-5 h-5 text-[#FF7014]" />
                  Kaunsa Access Dena Hai? (Pick Exam &amp; Plan Tier)
                </h2>
                <p className="text-xs text-slate-500 font-semibold">
                  Step-by-step Category, Sub-Exam aur Basic/Premium/Elite plan choose karein — ya quick search use karein.
                </p>
              </div>
              <div className="relative w-full sm:w-64 shrink-0">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={planSearchQuery}
                  onChange={(e) => setPlanSearchQuery(e.target.value)}
                  placeholder="Quick search JEE Elite, CPA..."
                  className="w-full pl-9 pr-8 py-2 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold outline-none focus:border-primary"
                />
                {planSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setPlanSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {!planSearchQuery.trim() && (
              <>
                {/* STEP 2: Exam Category */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-black flex items-center justify-center">
                      2
                    </span>
                    <span className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-primary" />
                      Select Exam Category
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => {
                      const active = cat.name === activeCategory;
                      const selectedInCat = selectedPlans.filter((p) => p.category === cat.name).length;
                      return (
                        <button
                          key={cat.name}
                          type="button"
                          onClick={() => setActiveCategory(cat.name)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all flex items-center gap-2 ${
                            active
                              ? "bg-primary text-white border-primary shadow-sm shadow-primary/25"
                              : "bg-slate-50 dark:bg-[#020617] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-primary/50"
                          }`}
                        >
                          <span>{cat.name}</span>
                          <span
                            className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${
                              active
                                ? "bg-white/20 text-white"
                                : "bg-slate-200/80 dark:bg-slate-800 text-slate-500"
                            }`}
                          >
                            {cat.count}
                          </span>
                          {selectedInCat > 0 && (
                            <span className="w-4 h-4 rounded-full bg-[#FF7014] text-white text-[10px] font-black flex items-center justify-center">
                              {selectedInCat}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* STEP 3: Specific Exam Track (e.g. JEE Main vs JEE Advanced) */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-black flex items-center justify-center">
                      3
                    </span>
                    <span className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-primary" />
                      Select Exam Track ({activeCategory})
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                    {examTracks.map((trk) => {
                      const active = trk.exam === activeExam;
                      const selectedInExam = selectedPlans.filter((p) => p.exam === trk.exam).length;
                      return (
                        <button
                          key={trk.exam}
                          type="button"
                          onClick={() => setActiveExam(trk.exam)}
                          className={`p-3 rounded-xl border text-left transition-all relative ${
                            active
                              ? "bg-[#EDF7FD] dark:bg-sky-950/40 border-primary ring-2 ring-primary/20"
                              : "bg-white dark:bg-[#020617]/50 border-slate-200 dark:border-slate-800 hover:border-primary/40"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                              {trk.exam}
                            </span>
                            {selectedInExam > 0 && (
                              <span className="px-1.5 py-0.5 rounded-full bg-[#FF7014] text-white text-[10px] font-black shrink-0">
                                {selectedInExam}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] font-semibold text-slate-500 block mt-0.5">
                            {trk.count} {trk.count === 1 ? "Plan" : "Plans"} available
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* STEP 4: Tier / Plan Cards (Basic vs Premium vs Elite) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#FF7014] text-white text-[11px] font-black flex items-center justify-center">
                    {planSearchQuery.trim() ? "★" : "4"}
                  </span>
                  <span className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#FF7014]" />
                    {planSearchQuery.trim()
                      ? `Search Results (${visiblePlans.length})`
                      : `Choose Plan Tier for ${activeExam} (Basic / Premium / Elite)`}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-slate-400">
                  Click card(s) to select
                </span>
              </div>

              {fetchingUsers ? (
                <div className="py-16 flex justify-center">
                  <Loader2 className="w-7 h-7 animate-spin text-primary" />
                </div>
              ) : visiblePlans.length === 0 ? (
                <div className="py-12 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-sm text-slate-400 font-semibold">
                  No plans found matching your filter.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {visiblePlans.map((plan) => {
                    const isSelected = selectedSeriesIds.includes(plan.id);
                    const isAlreadyOwned = ownedSeriesSet.has(plan.id);
                    const isElite = /elite|ultimate|pro|mentorship|complete/i.test(plan.planTier);
                    const isPopular = /premium|popular/i.test(plan.planTier);

                    return (
                      <button
                        key={plan.id}
                        type="button"
                        disabled={isAlreadyOwned}
                        onClick={() => toggleSelectSeries(plan.id)}
                        className={`text-left rounded-2xl p-5 border transition-all flex flex-col justify-between gap-4 relative ${
                          isAlreadyOwned
                            ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40 opacity-80 cursor-not-allowed"
                            : isSelected
                              ? "bg-gradient-to-b from-[#EDF7FD] to-white dark:from-sky-950/50 dark:to-[#0f172a] border-[#FF7014] ring-2 ring-[#FF7014]/25 shadow-md"
                              : "bg-slate-50/70 dark:bg-[#020617]/60 border-slate-200 dark:border-slate-800 hover:border-primary/60 hover:bg-white dark:hover:bg-[#0f172a]"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                                isElite
                                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                                  : isPopular
                                    ? "bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300"
                                    : "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                              }`}
                            >
                              {plan.planTier}
                            </span>

                            {isAlreadyOwned ? (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black">
                                Already Owned
                              </span>
                            ) : isSelected ? (
                              <span className="w-6 h-6 rounded-full bg-[#FF7014] text-white flex items-center justify-center shadow-sm">
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold text-slate-400">
                                #{plan.id}
                              </span>
                            )}
                          </div>

                          <div>
                            {planSearchQuery.trim() && (
                              <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-0.5">
                                {plan.category} • {plan.exam}
                              </p>
                            )}
                            <h3 className="text-base font-black text-slate-900 dark:text-white leading-snug">
                              {plan.title}
                            </h3>
                            <p className="text-xs font-bold text-slate-500 mt-1">
                              {plan.total_tests} {plan.unitLabel || "Tests"} •{" "}
                              <span className="text-slate-700 dark:text-slate-300">
                                {plan.validity}
                              </span>
                            </p>
                          </div>

                          {plan.highlights && plan.highlights.length > 0 && (
                            <ul className="space-y-1.5 pt-1 border-t border-slate-200/70 dark:border-slate-800">
                              {plan.highlights.slice(0, 3).map((hl, idx) => (
                                <li
                                  key={idx}
                                  className="text-[11px] font-medium text-slate-600 dark:text-slate-400 flex items-start gap-1.5 leading-snug"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 block">
                              Free Grant Value
                            </span>
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-lg font-black text-[#FF7014]">₹0</span>
                              {plan.price_inr > 0 && (
                                <span className="text-xs line-through text-slate-400 font-semibold">
                                  MRP ₹{Number(plan.price_inr).toLocaleString("en-IN")}
                                </span>
                              )}
                            </div>
                          </div>
                          <span
                            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold ${
                              isAlreadyOwned
                                ? "bg-emerald-100 text-emerald-700"
                                : isSelected
                                  ? "bg-[#FF7014] text-white"
                                  : "bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                            }`}
                          >
                            {isAlreadyOwned ? "Unlocked" : isSelected ? "Selected" : "Select"}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.form>

      {/* Bottom Grid: Granted Access Ledger (Left 8 cols) + Quick Demo Account Generator (Right 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Granted Access Ledger */}
        <div className="lg:col-span-8 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col min-h-[520px]">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  Granted Access Ledger ({filteredGrants.length})
                </h2>
                <p className="text-xs text-slate-500 font-semibold">
                  Specific ₹0 exam grants with 1-click official ₹0 receipt resend &amp; revoke
                </p>
              </div>
              <select
                value={ledgerCategoryFilter}
                onChange={(e) => setLedgerCategoryFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 text-xs font-bold outline-none"
              >
                {ledgerCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchLedger}
                onChange={(e) => setSearchLedger(e.target.value)}
                placeholder="Search by student name, email, exam (JEE Main, US CPA), or plan tier..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-xs sm:text-sm font-semibold outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-3 max-h-[600px]">
            {fetchingUsers ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="w-7 h-7 animate-spin text-primary" />
              </div>
            ) : filteredGrants.length === 0 ? (
              <div className="py-16 text-center text-slate-400 text-sm font-medium">
                <UserCheck className="w-9 h-9 mx-auto mb-2 opacity-30" />
                No ₹0 access grants match this filter yet.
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
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                          {g.fullName}
                        </h4>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300">
                          {g.exam}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                          {g.seriesTitle}
                        </span>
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
                        onClick={() => handleResendEmail(g.purchaseId)}
                        disabled={resendLoading[key]}
                        className="px-3 py-2 rounded-xl bg-sky-50 hover:bg-primary text-primary hover:text-white dark:bg-sky-500/10 dark:text-sky-300 dark:hover:bg-primary dark:hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                        title="Resend Official ₹0 Purchase Email & PDF Receipt"
                      >
                        {resendLoading[key] ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Send className="w-3.5 h-3.5" />
                        )}
                        Resend ₹0 Mail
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

        {/* Demo Sandbox Generator (Uses Specific Selected Plans — never All-Access) */}
        <div className="lg:col-span-4 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-7">
          <div className="flex items-center gap-3.5 mb-5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Create Demo Sandbox
              </h2>
              <p className="text-xs text-slate-500 font-semibold">
                Verified testing account with exact selected plans
              </p>
            </div>
          </div>

          <form className="flex flex-col gap-3" onSubmit={handleCreateDemo}>
            {demoMessage && (
              <div
                className={`p-3 rounded-xl border text-xs font-bold ${
                  demoMessage.type === "success"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-rose-50 text-rose-700 border-rose-200"
                }`}
              >
                {demoMessage.text}
              </div>
            )}

            <input
              type="text"
              required
              value={demoName}
              onChange={(e) => setDemoName(e.target.value)}
              placeholder="Demo Name (e.g. JEE Tester)"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold"
            />
            <input
              type="email"
              required
              value={demoEmail}
              onChange={(e) => setDemoEmail(e.target.value)}
              placeholder="demo-jee@examboost.in"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold"
            />
            <input
              type="text"
              required
              minLength={6}
              value={demoPassword}
              onChange={(e) => setDemoPassword(e.target.value)}
              placeholder="Password (min 6 chars)"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold"
            />

            <label className="flex items-start gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={demoUseSelectedPlans}
                onChange={(e) => setDemoUseSelectedPlans(e.target.checked)}
                className="mt-0.5 rounded accent-emerald-600"
              />
              <span>
                Unlock currently selected plan(s) ({selectedPlans.length > 0 ? selectedPlans.map((p) => p.title).join(", ") : "none selected above"})
              </span>
            </label>

            <button
              type="submit"
              disabled={loadingDemo}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all mt-1"
            >
              {loadingDemo ? <Loader2 className="w-4 h-4 animate-spin" /> : <PlusCircle className="w-4 h-4" />}
              {loadingDemo ? "Creating..." : "Create Demo Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
