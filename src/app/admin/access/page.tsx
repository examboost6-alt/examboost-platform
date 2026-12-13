"use client";

import React, { useState, useEffect, useCallback } from "react";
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
} from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";

export default function AdminAccess() {
  const [demoName, setDemoName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoPassword, setDemoPassword] = useState("");
  const [grantAllAccess, setGrantAllAccess] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const [targetEmail, setTargetEmail] = useState("");
  const [selectedSeriesId, setSelectedSeriesId] = useState<number>(0);
  const [grantingUser, setGrantingUser] = useState(false);
  const [userMessage, setUserMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const [seriesList, setSeriesList] = useState<any[]>([]);
  const [grants, setGrants] = useState<any[]>([]);
  const [searchLedger, setSearchLedger] = useState("");
  const [fetchingUsers, setFetchingUsers] = useState(true);
  const [revokeLoading, setRevokeLoading] = useState<Record<string, boolean>>({});

  const fetchAccessData = useCallback(async () => {
    setFetchingUsers(true);
    try {
      const json = await adminFetch(`/api/admin/access-data?t=${Date.now()}`);
      setSeriesList(json.series || []);
      setGrants(json.grants || []);
    } catch (err) {
      console.error(err);
    } finally {
      setFetchingUsers(false);
    }
  }, []);

  useEffect(() => {
    fetchAccessData();
  }, [fetchAccessData]);

  const handleCreateDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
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
        setMessage({
          type: "success",
          text: `Demo account created (${demoEmail}) with ${grantAllAccess ? "All-Access" : "Standard"} privileges.`,
        });
        setDemoName("");
        setDemoEmail("");
        setDemoPassword("");
        fetchAccessData();
      } else {
        setMessage({ type: "error", text: data.error || "Failed to create account" });
      }
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGrantRealUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setGrantingUser(true);
    setUserMessage(null);
    try {
      const json = await adminFetch("/api/admin/access-data", {
        method: "POST",
        body: JSON.stringify({
          email: targetEmail.trim(),
          seriesId: selectedSeriesId,
        }),
      });
      setUserMessage({ type: "success", text: json.message || "Access granted!" });
      setTargetEmail("");
      fetchAccessData();
    } catch (err: any) {
      setUserMessage({ type: "error", text: err.message || "Failed to grant access." });
    } finally {
      setGrantingUser(false);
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
    const q = searchLedger.trim().toLowerCase();
    if (!q) return true;
    return (
      String(g.fullName || "").toLowerCase().includes(q) ||
      String(g.email || "").toLowerCase().includes(q) ||
      String(g.seriesTitle || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex flex-col gap-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-8 sm:p-10 shadow-xl border border-indigo-500/20">
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-white/10 border border-white/10">
                <ShieldCheck className="w-6 h-6 text-indigo-300" />
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-black uppercase tracking-widest">
                Admin Access Authority
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-2 tracking-tight">
              Free Access &amp; Series Grants
            </h1>
            <p className="text-indigo-200/80 font-medium text-sm sm:text-base">
              Unlock All-Access or any specific Test Series (US CPA, US CMA, CIA, EA, JEE, NEET, UPSC, SSC) for any registered student by email, or spin up demo accounts.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Grant Access Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shrink-0">
                <Unlock className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Grant Student Access</h2>
                <p className="text-xs text-slate-500 font-semibold">Unlock All-Access or specific package</p>
              </div>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleGrantRealUser}>
              {userMessage && (
                <div
                  className={`p-3.5 rounded-xl border font-semibold text-sm ${
                    userMessage.type === "success"
                      ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/20"
                      : "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/20"
                  }`}
                >
                  {userMessage.text}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Student Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={targetEmail}
                    onChange={(e) => setTargetEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-indigo-500 text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Package / Test Series to Unlock
                </label>
                <div className="relative">
                  <BookOpen className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select
                    value={selectedSeriesId}
                    onChange={(e) => setSelectedSeriesId(Number(e.target.value))}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-indigo-500 text-sm font-semibold"
                  >
                    <option value={0}>All-Access Platform Pass (Every Exam &amp; Series)</option>
                    {seriesList.map((s) => (
                      <option key={s.id} value={s.id}>
                        #{s.id} — {s.title} (₹{Number(s.price_inr || 0).toLocaleString("en-IN")})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={grantingUser}
                className="w-full mt-2 py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all"
              >
                {grantingUser ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                {grantingUser ? "Unlocking Access..." : "Grant Access Now"}
              </button>
            </form>
          </motion.div>

          {/* Demo Account Generator */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Create Demo Account</h2>
                <p className="text-xs text-slate-500 font-semibold">Generate verified test account instantly</p>
              </div>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleCreateDemo}>
              {message && (
                <div
                  className={`p-3.5 rounded-xl border font-semibold text-sm ${
                    message.type === "success"
                      ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/20"
                      : "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/20"
                  }`}
                >
                  {message.text}
                </div>
              )}

              <input
                type="text"
                required
                value={demoName}
                onChange={(e) => setDemoName(e.target.value)}
                placeholder="Full Name (e.g. Sales Demo)"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-emerald-500 text-sm font-semibold"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  required
                  value={demoEmail}
                  onChange={(e) => setDemoEmail(e.target.value)}
                  placeholder="demo@examboost.in"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-emerald-500 text-sm font-semibold"
                />
                <input
                  type="text"
                  required
                  minLength={6}
                  value={demoPassword}
                  onChange={(e) => setDemoPassword(e.target.value)}
                  placeholder="Password (min 6)"
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-emerald-500 text-sm font-semibold"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={grantAllAccess}
                  onChange={(e) => setGrantAllAccess(e.target.checked)}
                  className="rounded"
                />
                Grant All-Access Platform Pass automatically
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <PlusCircle className="w-4 h-4" />}
                {loading ? "Creating..." : "Create Verified Demo Account"}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Active Grants Ledger */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0f172a] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col min-h-[540px]">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Active Free / Admin Access Grants ({filteredGrants.length})
              </h2>
              <p className="text-xs text-slate-500 font-semibold">
                All-Access passes and individual package overrides
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchLedger}
                onChange={(e) => setSearchLedger(e.target.value)}
                placeholder="Search student or series..."
                className="w-full pl-10 pr-3 py-2 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-3">
            {fetchingUsers ? (
              <div className="py-20 flex justify-center">
                <Loader2 className="w-7 h-7 animate-spin text-indigo-500" />
              </div>
            ) : filteredGrants.length === 0 ? (
              <div className="py-16 text-center text-slate-400 text-sm font-medium">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-30" />
                No active admin grants found.
              </div>
            ) : (
              filteredGrants.map((g) => (
                <div
                  key={g.purchaseId}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#020617]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{g.fullName}</h4>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                        {g.seriesTitle}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {g.email} • Granted {new Date(g.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRevoke(g.purchaseId, g.userId, g.seriesId)}
                    disabled={revokeLoading[String(g.purchaseId)]}
                    className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-600 dark:hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0"
                  >
                    {revokeLoading[String(g.purchaseId)] ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5" />
                    )}
                    Revoke
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
