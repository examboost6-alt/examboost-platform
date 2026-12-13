"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Trash2, Power, Loader2 } from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showCreate, setShowCreate] = useState(false);

  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("20%");
  const [maxUses, setMaxUses] = useState("500");
  const [validUntil, setValidUntil] = useState("2027-06-30");

  useEffect(() => {
    adminFetch("/api/admin/cms?section=coupons")
      .then((res) => setCoupons(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    const res = await adminFetch("/api/admin/cms", {
      method: "POST",
      body: JSON.stringify({
        section: "coupons",
        item: {
          code: code.trim().toUpperCase(),
          discount: discount.trim(),
          maxUses: Number(maxUses) || "Unlimited",
          used: 0,
          validUntil,
          status: "Active",
        },
      }),
    });
    setCoupons(res.data || []);
    setCode("");
    setShowCreate(false);
  };

  const toggleStatus = async (c: any) => {
    const next = c.status === "Active" ? "Disabled" : "Active";
    const res = await adminFetch("/api/admin/cms", {
      method: "PATCH",
      body: JSON.stringify({ section: "coupons", id: c.id, updates: { status: next } }),
    });
    setCoupons(res.data || []);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this coupon?")) return;
    const res = await adminFetch("/api/admin/cms", {
      method: "DELETE",
      body: JSON.stringify({ section: "coupons", id }),
    });
    setCoupons(res.data || []);
  };

  const filtered = coupons.filter((c) => {
    const matchQ = !search.trim() || String(c.code).toLowerCase().includes(search.trim().toLowerCase());
    const matchS = statusFilter === "All" || c.status === statusFilter;
    return matchQ && matchS;
  });

  return (
    <div className="flex flex-col gap-8 pb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Coupons &amp; Offers</h1>
          <p className="text-slate-500 font-medium">Create and manage promo codes for students.</p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((prev) => !prev)}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl font-bold text-sm"
        >
          <Plus className="w-4 h-4" /> {showCreate ? "Close Form" : "Create Coupon"}
        </button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 grid grid-cols-1 sm:grid-cols-5 gap-4 items-end"
        >
          <div>
            <label className="text-xs font-bold text-slate-500 block mb-1">Code</label>
            <input
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="CPA30"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold uppercase"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 block mb-1">Discount</label>
            <input
              required
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              placeholder="20% or ₹500"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 block mb-1">Max Uses</label>
            <input
              type="number"
              value={maxUses}
              onChange={(e) => setMaxUses(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 block mb-1">Valid Until</label>
            <input
              type="date"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
            />
          </div>
          <button type="submit" className="py-2.5 px-4 bg-emerald-600 text-white rounded-xl font-bold text-sm">
            Save Coupon
          </button>
        </form>
      )}

      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 md:p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between gap-4">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coupon codes..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
          >
            <option value="All">Status: All</option>
            <option value="Active">Active</option>
            <option value="Disabled">Disabled</option>
            <option value="Expired">Expired</option>
          </select>
        </div>

        {loading ? (
          <div className="p-12 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-500 uppercase">
                  <th className="p-4">Code</th>
                  <th className="p-4">Discount</th>
                  <th className="p-4">Usage</th>
                  <th className="p-4">Valid Until</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td className="p-4 font-mono font-black text-sm text-primary">{c.code}</td>
                    <td className="p-4 font-bold text-sm">{c.discount}</td>
                    <td className="p-4 text-xs font-semibold text-slate-500">
                      {c.used || 0} / {c.maxUses}
                    </td>
                    <td className="p-4 text-xs text-slate-500">{c.validUntil}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          c.status === "Active"
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                            : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td className="p-4 text-right flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => toggleStatus(c)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold flex items-center gap-1"
                      >
                        <Power className="w-3.5 h-3.5" />
                        {c.status === "Active" ? "Disable" : "Enable"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(c.id)}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
