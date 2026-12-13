"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Check, Search, Loader2, Trash2 } from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";

export default function AdminSupport() {
  const [doubts, setDoubts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [replyTarget, setReplyTarget] = useState<any>(null);
  const [replyText, setReplyText] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminFetch("/api/admin/cms?section=support");
      setDoubts(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const updateTicket = async (ticket: any, updates: Record<string, any>) => {
    const res = await adminFetch("/api/admin/cms", {
      method: "PATCH",
      body: JSON.stringify({
        section: "support",
        id: ticket.id,
        updates,
        fallbackItem: ticket,
      }),
    });
    setDoubts(res.data || []);
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this ticket?")) return;
    await adminFetch("/api/admin/cms", {
      method: "DELETE",
      body: JSON.stringify({ section: "support", id }),
    });
    setDoubts((prev) => prev.filter((d) => d.id !== id));
  };

  const filtered = doubts.filter((d) => {
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      String(d.subject || "").toLowerCase().includes(q) ||
      String(d.student || "").toLowerCase().includes(q) ||
      String(d.id || "").toLowerCase().includes(q);
    const matchS = statusFilter === "All" || d.status === statusFilter;
    return matchQ && matchS;
  });

  const openCount = doubts.filter((d) => d.status === "Open").length;
  const inProgCount = doubts.filter((d) => d.status === "In Progress").length;
  const resolvedCount = doubts.filter((d) => d.status === "Resolved").length;

  return (
    <div className="flex flex-col gap-8 pb-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Student Doubts &amp; Support</h1>
        <p className="text-slate-500 font-medium">Live student support tickets &amp; subject doubts across all exams.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Open Doubts", count: openCount, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-500/10" },
          { label: "In Progress", count: inProgCount, color: "text-primary", bg: "bg-blue-50 dark:bg-primary/10" },
          { label: "Resolved", count: resolvedCount, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-[#0f172a] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3"
          >
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">{stat.count}</h3>
              <p className="text-slate-500 font-semibold text-sm">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 md:p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subject, student, or ID..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
          >
            <option value="All">Status: All</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        {loading ? (
          <div className="p-12 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-sm font-medium">
            No student support tickets found.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((d) => (
              <div key={d.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-slate-400">{d.id}</span>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{d.subject}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-primary dark:bg-sky-500/10 dark:text-sky-300">
                      {d.course}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        d.status === "Resolved"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {d.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {d.student} {d.email ? `(${d.email})` : ""} • {d.message}
                  </p>
                  {d.reply && (
                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      Reply: {d.reply}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setReplyTarget(d);
                      setReplyText(d.reply || "");
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold"
                  >
                    Reply
                  </button>
                  {d.status !== "Resolved" && (
                    <button
                      type="button"
                      onClick={() => updateTicket(d, { status: "Resolved" })}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Resolve
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(d.id)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {replyTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 space-y-4 border border-slate-200 dark:border-slate-700">
            <h3 className="font-bold text-lg">Reply to {replyTarget.student}</h3>
            <textarea
              rows={4}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Write your answer..."
              className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReplyTarget(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  await updateTicket(replyTarget, { reply: replyText, status: "Resolved" });
                  setReplyTarget(null);
                }}
                className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-bold"
              >
                Send &amp; Resolve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
