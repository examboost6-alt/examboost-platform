"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CreditCard,
  DollarSign,
  Download,
  RefreshCw,
  Search,
  TrendingUp,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabaseClient";

type AdminPurchaseRow = {
  id: number;
  order_id: string;
  payment_id: string;
  user_id: string;
  student_name: string;
  student_email: string;
  student_phone: string;
  student_state: string;
  series_id: number;
  series_title: string;
  series_exam: string;
  amount: number;
  status: string;
  payment_method: string;
  created_at: string;
};

type PurchasesSummary = {
  totalRevenue: number;
  todaysRevenue: number;
  successfulCount: number;
  failedCount: number;
  failedAmount: number;
  refundedCount: number;
  totalRecords: number;
  topSeries: {
    seriesId: number;
    title: string;
    sales: number;
    revenue: number;
  }[];
};

export default function AdminFinances() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [purchases, setPurchases] = useState<AdminPurchaseRow[]>([]);
  const [summary, setSummary] = useState<PurchasesSummary>({
    totalRevenue: 0,
    todaysRevenue: 0,
    successfulCount: 0,
    failedCount: 0,
    failedAmount: 0,
    refundedCount: 0,
    totalRecords: 0,
    topSeries: [],
  });
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchPurchases = useCallback(async (isInitial = false) => {
    if (isInitial) setLoading(true);
    else setRefreshing(true);

    try {
      const supabase = getSupabaseClient();
      const sessionRes = supabase ? await supabase.auth.getSession() : null;
      const token = sessionRes?.data?.session?.access_token;
      if (!token) {
        setError("Admin session unavailable.");
        return;
      }

      const res = await fetch(`/api/admin/purchases?t=${Date.now()}`, {
        cache: "no-store",
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (!res.ok || !json?.success) {
        setError(json?.error || "Failed to load purchases.");
        return;
      }

      setError(null);
      setPurchases(json.purchases || []);
      if (json.summary) setSummary(json.summary);
    } catch (e: any) {
      setError(e?.message || "Could not load purchase records.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPurchases(true);
    const interval = setInterval(() => fetchPurchases(false), 10000);
    return () => clearInterval(interval);
  }, [fetchPurchases]);

  const filteredPurchases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return purchases.filter((row) => {
      if (statusFilter !== "all" && row.status !== statusFilter) return false;
      if (!q) return true;
      return (
        row.student_name.toLowerCase().includes(q) ||
        row.student_email.toLowerCase().includes(q) ||
        row.student_phone.toLowerCase().includes(q) ||
        row.series_title.toLowerCase().includes(q) ||
        row.order_id.toLowerCase().includes(q) ||
        row.payment_id.toLowerCase().includes(q)
      );
    });
  }, [purchases, statusFilter, searchQuery]);

  const exportCsv = () => {
    const header = [
      "Order ID",
      "Payment ID",
      "Student Name",
      "Email",
      "Phone",
      "Series / Plan",
      "Amount (INR)",
      "Method",
      "Status",
      "Date",
    ];
    const escape = (v: unknown) =>
      `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = filteredPurchases.map((r) => [
      escape(r.order_id),
      escape(r.payment_id),
      escape(r.student_name),
      escape(r.student_email),
      escape(r.student_phone),
      escape(r.series_title),
      r.amount,
      escape(r.payment_method),
      escape(r.status),
      escape(new Date(r.created_at).toISOString()),
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `examboost-purchases-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-8 pb-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="mb-1 text-3xl font-black text-slate-900 dark:text-white">
            Finances &amp; All Purchases
          </h1>
          <p className="font-medium text-slate-500">
            Live record of every plan purchase, student enrollment, order ID, and
            revenue across ExamBoost.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => fetchPurchases(false)}
            className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0f172a] dark:text-slate-300"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            <span>Refresh Live</span>
          </button>
          <button
            type="button"
            onClick={exportCsv}
            disabled={filteredPurchases.length === 0}
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white shadow-md shadow-primary/20 transition-all hover:bg-secondary disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">
          {error}
        </div>
      )}

      {/* Live KPI Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Revenue",
            amount: `₹${summary.totalRevenue.toLocaleString("en-IN")}`,
            sub: `${summary.successfulCount} verified orders`,
            icon: DollarSign,
            color: "text-emerald-600",
            bg: "bg-emerald-50 dark:bg-emerald-500/10",
          },
          {
            label: "Today's Revenue",
            amount: `₹${summary.todaysRevenue.toLocaleString("en-IN")}`,
            sub: "Live daily total",
            icon: TrendingUp,
            color: "text-primary",
            bg: "bg-blue-50 dark:bg-primary/10",
          },
          {
            label: "Successful Purchases",
            amount: summary.successfulCount.toLocaleString("en-IN"),
            sub: `Across ${summary.topSeries.length} active plans`,
            icon: CreditCard,
            color: "text-indigo-600",
            bg: "bg-indigo-50 dark:bg-indigo-500/10",
          },
          {
            label: "Failed / Refunded",
            amount: `${summary.failedCount + summary.refundedCount}`,
            sub: `₹${summary.failedAmount.toLocaleString("en-IN")} dropped`,
            icon: AlertTriangle,
            color: "text-rose-600",
            bg: "bg-rose-50 dark:bg-rose-500/10",
          },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0f172a]"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {stat.sub}
                </span>
              </div>
              <p className="mb-1 text-sm font-semibold text-slate-500">
                {stat.label}
              </p>
              <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                {loading ? "..." : stat.amount}
              </h3>
            </motion.div>
          );
        })}
      </div>

      {/* Plan-wise Sales Breakdown */}
      {summary.topSeries.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0f172a]">
          <h2 className="mb-3 text-base font-extrabold text-slate-900 dark:text-white">
            Sales Breakdown by Plan / Series
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {summary.topSeries.map((s) => (
              <div
                key={`${s.seriesId}-${s.title}`}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <p className="truncate text-xs font-extrabold text-slate-800 dark:text-white">
                  {s.title}
                </p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-lg font-black text-primary">
                    ₹{s.revenue.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    {s.sales} {s.sales === 1 ? "order" : "orders"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full Purchases Ledger */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0f172a]">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-slate-50/50 p-4 md:flex-row md:items-center md:p-6 dark:border-slate-800 dark:bg-[#0f172a]/50">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              All Student Purchases ({filteredPurchases.length})
            </h2>
            <p className="text-xs font-medium text-slate-500">
              Directly synced with Supabase `purchases` ledger
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student, email, order, plan..."
                className="w-60 rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm font-medium text-slate-700 outline-none focus:border-primary dark:border-slate-700 dark:bg-[#020617] dark:text-slate-200"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 outline-none dark:border-slate-700 dark:bg-[#020617] dark:text-slate-300"
            >
              <option value="all">Status: All</option>
              <option value="success">Success</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-bold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-[#020617]/50">
                <th className="p-4 pl-6">Order &amp; Date</th>
                <th className="p-4">Student</th>
                <th className="p-4">Purchased Plan / Series</th>
                <th className="p-4">Method</th>
                <th className="p-4">Amount</th>
                <th className="p-4 pr-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="p-8 text-center text-sm font-semibold text-slate-500"
                  >
                    Loading live purchases from database...
                  </td>
                </tr>
              ) : filteredPurchases.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="p-8 text-center text-sm font-semibold text-slate-500"
                  >
                    No matching purchases found.
                  </td>
                </tr>
              ) : (
                filteredPurchases.map((trx) => (
                  <tr
                    key={trx.id}
                    className="transition-colors hover:bg-slate-50/60 dark:hover:bg-white/[0.02]"
                  >
                    <td className="p-4 pl-6">
                      <p className="font-mono text-xs font-bold text-primary">
                        {trx.order_id}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                        {new Date(trx.created_at).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {trx.student_name}
                      </p>
                      <p className="text-xs font-medium text-slate-500">
                        {trx.student_email}
                      </p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {trx.series_title}
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500">
                        {trx.series_exam} • ID #{trx.series_id}
                      </p>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {trx.payment_method}
                      </span>
                    </td>
                    <td className="p-4 text-sm font-black text-slate-900 dark:text-white">
                      ₹{trx.amount.toLocaleString("en-IN")}
                    </td>
                    <td className="p-4 pr-6">
                      <span
                        className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-bold uppercase ${
                          trx.status === "success"
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400"
                            : trx.status === "failed"
                              ? "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400"
                              : "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400"
                        }`}
                      >
                        {trx.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
