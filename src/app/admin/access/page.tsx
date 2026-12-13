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
  BookOpen,
  CheckCircle2,
  Send,
  Sparkles,
  Receipt,
  UserPlus,
} from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";

export default function AdminAccess() {
  // Grant Free Access form state
  const [targetEmail, setTargetEmail] = useState("");
  const [selectedSeriesId, setSelectedSeriesId] = useState<number>(0);
  const [autoCreateIfMissing, setAutoCreateIfMissing] = useState(true);
  const [newStudentName, setNewStudentName] = useState("");
  const [tempPassword, setTempPassword] = useState("");
  const [grantingUser, setGrantingUser] = useState(false);
  const [grantFeedback, setGrantFeedback] = useState<{
    type: "error" | "success";
    text: string;
    emailReceipt?: { sent: boolean; provider: string; to: string; reason?: string; pdfByteLength?: number };
  } | null>(null);

  // Demo account state
  const [demoName, setDemoName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoPassword, setDemoPassword] = useState("");
  const [grantAllAccess, setGrantAllAccess] = useState(true);
  const [loadingDemo, setLoadingDemo] = useState(false);
  const [demoMessage, setDemoMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  // Data state
  const [seriesList, setSeriesList] = useState<any[]>([]);
  const [grants, setGrants] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [searchLedger, setSearchLedger] = useState("");
  const [ledgerFilter, setLedgerFilter] = useState<"all" | "all-access" | "series">("all");
  const [fetchingUsers, setFetchingUsers] = useState(true);
  const [revokeLoading, setRevokeLoading] = useState<Record<string, boolean>>({});
  const [resendLoading, setResendLoading] = useState<Record<string, boolean>>({});
  const [resendResult, setResendResult] = useState<Record<string, string>>({});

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

  const emailSuggestions = useMemo(() => {
    const q = targetEmail.trim().toLowerCase();
    if (!q) return [];
    return students
      .filter(
        (s) =>
          String(s.email).toLowerCase().includes(q) ||
          String(s.fullName || "").toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [targetEmail, students]);

  const isExistingUser = useMemo(() => {
    const q = targetEmail.trim().toLowerCase();
    return Boolean(q && students.some((s) => String(s.email).toLowerCase() === q));
  }, [targetEmail, students]);

  const selectedSeriesObj = useMemo(
    () => seriesList.find((s) => Number(s.id) === Number(selectedSeriesId)) || null,
    [seriesList, selectedSeriesId]
  );

  const handleGrantFreeAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    setGrantingUser(true);
    setGrantFeedback(null);
    try {
      const json = await adminFetch("/api/admin/access-data", {
        method: "POST",
        body: JSON.stringify({
          email: targetEmail.trim(),
          seriesId: selectedSeriesId,
          autoCreateIfMissing,
          fullName: newStudentName.trim(),
          tempPassword: tempPassword.trim(),
        }),
      });
      setGrantFeedback({
        type: "success",
        text: `${json.message}${json.accountCreated ? " (New verified student account also created.)" : ""}`,
        emailReceipt: json.emailReceipt,
      });
      setTargetEmail("");
      setNewStudentName("");
      setTempPassword("");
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
      const res = await fetch("/api/admin/create-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: demoName,
          email: demoEmail,
          password: demoPassword,
          grantAllAccess,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setDemoMessage({
          type: "success",
          text: `Demo account created (${demoEmail}) with ${grantAllAccess ? "All-Access" : "Standard"} privileges.`,
        });
        setDemoName("");
        setDemoEmail("");
        setDemoPassword("");
        fetchAccessData();
      } else {
        setDemoMessage({ type: "error", text: data.error || "Failed to create account" });
      }
    } catch (err: any) {
      setDemoMessage({ type: "error", text: err.message });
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

  const filteredGrants = grants.filter((g) => {
    if (ledgerFilter === "all-access" && Number(g.seriesId) !== 0) return false;
    if (ledgerFilter === "series" && Number(g.seriesId) === 0) return false;
    const q = searchLedger.trim().toLowerCase();
    if (!q) return true;
    return (
      String(g.fullName || "").toLowerCase().includes(q) ||
      String(g.email || "").toLowerCase().includes(q) ||
      String(g.seriesTitle || "").toLowerCase().includes(q)
    );
  });

  const allAccessCount = grants.filter((g) => Number(g.seriesId) === 0).length;
  const seriesGrantCount = grants.filter((g) => Number(g.seriesId) > 0).length;

  return (
    <div className="flex flex-col gap-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F2249] via-[#164A83] to-[#1A5EA1] p-7 sm:p-9 shadow-xl border border-sky-400/20">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-extrabold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7014]" />
              ₹0 Official Purchase Receipt &amp; Instant Unlock
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white mb-2 tracking-tight">
              Free Access &amp; ₹0 Grant Center
            </h1>
            <p className="text-sky-100/85 font-medium text-sm sm:text-base">
              Enter any email to unlock All-Access or any specific ExamBoost test series (US CPA, US CMA, CIA, EA, JEE, NEET, UPSC, SSC). The student automatically receives the exact same official Purchase Confirmation Email + A4 PDF Receipt (at <strong>₹0</strong>), Terms &amp; Privacy PDFs.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-white">
              <div className="text-[11px] uppercase tracking-wider text-sky-200 font-bold">Total Grants</div>
              <div className="text-2xl font-black mt-0.5">{grants.length}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-white">
              <div className="text-[11px] uppercase tracking-wider text-sky-200 font-bold">All-Access</div>
              <div className="text-2xl font-black mt-0.5">{allAccessCount}</div>
            </div>
            <div className="col-span-2 sm:col-span-1 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-white">
              <div className="text-[11px] uppercase tracking-wider text-sky-200 font-bold">Series Grants</div>
              <div className="text-2xl font-black mt-0.5">{seriesGrantCount}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Grant Form + Demo Generator */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF7014] to-orange-600 flex items-center justify-center shrink-0 shadow-md shadow-orange-500/20">
                <Unlock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Grant Free Access (₹0)
                </h2>
                <p className="text-xs text-slate-500 font-semibold">
                  Unlocks series + sends official ₹0 purchase email &amp; PDF receipt
                </p>
              </div>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleGrantFreeAccess}>
              {grantFeedback && (
                <div
                  className={`p-4 rounded-2xl border text-sm space-y-2 ${
                    grantFeedback.type === "success"
                      ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-500/25"
                      : "bg-rose-50 dark:bg-rose-500/10 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-500/25"
                  }`}
                >
                  <div className="font-bold flex items-start gap-2">
                    {grantFeedback.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    )}
                    <span>{grantFeedback.text}</span>
                  </div>
                  {grantFeedback.emailReceipt && (
                    <div
                      className={`text-xs font-semibold px-3 py-2 rounded-xl border ${
                        grantFeedback.emailReceipt.sent
                          ? "bg-white/80 dark:bg-slate-900/60 border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                          : "bg-amber-50 dark:bg-amber-500/10 border-amber-200 text-amber-800 dark:text-amber-300"
                      }`}
                    >
                      {grantFeedback.emailReceipt.sent ? (
                        <>
                          ✓ Official ₹0 Purchase Receipt PDF emailed to{" "}
                          <strong>{grantFeedback.emailReceipt.to}</strong> via{" "}
                          <span className="uppercase">{grantFeedback.emailReceipt.provider}</span>.
                        </>
                      ) : (
                        <>
                          ⚠ Access unlocked, but email could not be sent (
                          {grantFeedback.emailReceipt.reason || "Check SMTP/Gmail config"}).
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Email input + live registered student suggestions */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500">
                    Student Email Address <span className="text-rose-500">*</span>
                  </label>
                  {targetEmail.trim() && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isExistingUser
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                      }`}
                    >
                      {isExistingUser ? "Registered Account" : "New Email"}
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={targetEmail}
                    onChange={(e) => setTargetEmail(e.target.value)}
                    placeholder="rahul.sharma@gmail.com"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-primary text-sm font-semibold"
                  />
                </div>
                {emailSuggestions.length > 0 && !isExistingUser && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {emailSuggestions.map((s) => (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => setTargetEmail(s.email)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-primary/10 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        {s.fullName} ({s.email})
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Series Selector */}
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Select Plan / Test Series
                </label>
                <div className="relative">
                  <BookOpen className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select
                    value={selectedSeriesId}
                    onChange={(e) => setSelectedSeriesId(Number(e.target.value))}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-primary text-sm font-semibold"
                  >
                    <option value={0}>All-Access Platform Pass (Every Exam &amp; Series)</option>
                    {seriesList.map((s) => (
                      <option key={s.id} value={s.id}>
                        #{s.id} — {s.title} (MRP ₹{Number(s.price_inr || 0).toLocaleString("en-IN")} → ₹0)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Auto-create toggle for unregistered emails */}
              {!isExistingUser && (
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoCreateIfMissing}
                      onChange={(e) => setAutoCreateIfMissing(e.target.checked)}
                      className="mt-0.5 rounded accent-primary"
                    />
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-snug">
                      Auto-create verified account if this email hasn&apos;t signed up yet
                    </span>
                  </label>

                  {autoCreateIfMissing && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={newStudentName}
                        onChange={(e) => setNewStudentName(e.target.value)}
                        placeholder="Student Name (optional)"
                        className="px-3 py-2 bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={tempPassword}
                        onChange={(e) => setTempPassword(e.target.value)}
                        placeholder="Temp password (optional)"
                        className="px-3 py-2 bg-white dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* ₹0 Receipt Summary Preview */}
              <div className="p-3.5 rounded-2xl bg-[#EDF7FD] dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/40 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Receipt className="w-5 h-5 text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                      {selectedSeriesId === 0
                        ? "ExamBoost All-Access Pass"
                        : selectedSeriesObj?.title || `Series #${selectedSeriesId}`}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Official PDF Receipt + Terms + Privacy Email
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  {selectedSeriesObj?.price_inr ? (
                    <span className="text-[11px] line-through text-slate-400 mr-1.5">
                      ₹{Number(selectedSeriesObj.price_inr).toLocaleString("en-IN")}
                    </span>
                  ) : null}
                  <span className="text-base font-black text-[#FF7014]">₹0</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={grantingUser}
                className="w-full py-3.5 bg-[#FF7014] hover:bg-[#e55f0b] disabled:opacity-50 text-white rounded-xl font-extrabold text-sm shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 transition-all"
              >
                {grantingUser ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {grantingUser ? "Unlocking & Sending ₹0 Receipt..." : "Grant ₹0 Access & Send Purchase Email"}
              </button>
            </form>
          </motion.div>

          {/* Demo Account Generator */}
          <div className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-7">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Create Demo Sandbox</h2>
                <p className="text-xs text-slate-500 font-semibold">Instant verified testing account</p>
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
                placeholder="Demo Name (e.g. Sales Demo)"
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  required
                  value={demoEmail}
                  onChange={(e) => setDemoEmail(e.target.value)}
                  placeholder="demo@examboost.in"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold"
                />
                <input
                  type="text"
                  required
                  minLength={6}
                  value={demoPassword}
                  onChange={(e) => setDemoPassword(e.target.value)}
                  placeholder="Password (min 6)"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-semibold"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={grantAllAccess}
                  onChange={(e) => setGrantAllAccess(e.target.checked)}
                  className="rounded accent-emerald-600"
                />
                Grant All-Access Platform Pass automatically
              </label>

              <button
                type="submit"
                disabled={loadingDemo}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
              >
                {loadingDemo ? <Loader2 className="w-4 h-4 animate-spin" /> : <PlusCircle className="w-4 h-4" />}
                {loadingDemo ? "Creating..." : "Create Demo Account"}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Active Free Grants Ledger */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col min-h-[620px]">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  Granted Access Ledger ({filteredGrants.length})
                </h2>
                <p className="text-xs text-slate-500 font-semibold">
                  All ₹0 grants &amp; All-Access passes with 1-click ₹0 receipt resend and revoke
                </p>
              </div>
              <div className="flex gap-1.5">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "all-access", label: "All-Access" },
                    { id: "series", label: "Series" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLedgerFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                      ledgerFilter === tab.id
                        ? "bg-primary text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {tab.label}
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
                placeholder="Search by student name, email, or series title..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-xs sm:text-sm font-semibold outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-3">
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
      </div>
    </div>
  );
}
