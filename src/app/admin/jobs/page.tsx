"use client";

import { useEffect, useState } from "react";
import { Briefcase, Search, Trash2, Loader2 } from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";

export default function AdminJobs() {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    adminFetch("/api/admin/cms?section=jobs")
      .then((res) => setApplications(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const res = await adminFetch("/api/admin/cms", {
      method: "PATCH",
      body: JSON.stringify({ section: "jobs", id, updates: { status } }),
    });
    setApplications(res.data || []);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete application?")) return;
    const res = await adminFetch("/api/admin/cms", {
      method: "DELETE",
      body: JSON.stringify({ section: "jobs", id }),
    });
    setApplications(res.data || []);
  };

  const filtered = applications.filter((a) => {
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      String(a.name || "").toLowerCase().includes(q) ||
      String(a.role || "").toLowerCase().includes(q) ||
      String(a.id || "").toLowerCase().includes(q);
    const matchS = statusFilter === "All" || a.status === statusFilter;
    return matchQ && matchS;
  });

  return (
    <div className="flex flex-col gap-8 pb-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Job Applications</h1>
        <p className="text-slate-500 font-medium">Review, shortlist, and manage faculty &amp; engineering candidates.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total", count: applications.length },
          { label: "Reviewing", count: applications.filter((a) => a.status === "Reviewing").length },
          { label: "Shortlisted", count: applications.filter((a) => a.status === "Shortlisted").length },
          { label: "Hired", count: applications.filter((a) => a.status === "Hired").length },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 mb-1">
              <Briefcase className="w-4 h-4 text-primary" /> {s.label}
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">{s.count}</div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 md:p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between gap-4">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search candidate or role..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
          >
            <option value="All">Status: All</option>
            <option value="Reviewing">Reviewing</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Hired">Hired</option>
            <option value="Rejected">Rejected</option>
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
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-500">
                  <th className="p-4">Candidate</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Experience / CTC</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filtered.map((app) => (
                  <tr key={app.id}>
                    <td className="p-4">
                      <p className="font-bold text-sm text-slate-900 dark:text-white">{app.name}</p>
                      <p className="text-xs text-slate-500">{app.email || app.id}</p>
                    </td>
                    <td className="p-4 font-semibold text-sm">{app.role}</td>
                    <td className="p-4 text-xs text-slate-500">
                      {app.exp} • {app.ctc}
                    </td>
                    <td className="p-4">
                      <select
                        value={app.status}
                        onChange={(e) => updateStatus(app.id, e.target.value)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold"
                      >
                        <option value="Reviewing">Reviewing</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Hired">Hired</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(app.id)}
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
