"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Eye, Loader2, CheckCircle2 } from "lucide-react";
import { adminFetch } from "@/lib/adminFetch";

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("US CPA");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminFetch("/api/admin/cms?section=blogs")
      .then((res) => setBlogs(res.data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (status: "Published" | "Draft") => {
    if (!title.trim()) return;
    setSaving(true);
    try {
      const res = await adminFetch("/api/admin/cms", {
        method: "POST",
        body: JSON.stringify({
          section: "blogs",
          item: {
            title: title.trim(),
            category,
            content: content.trim(),
            status,
            views: 0,
            date: new Date().toISOString().slice(0, 10),
          },
        }),
      });
      setBlogs(res.data || []);
      setTitle("");
      setContent("");
    } catch (e: any) {
      alert(e.message);
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (blog: any) => {
    const nextStatus = blog.status === "Published" ? "Draft" : "Published";
    const res = await adminFetch("/api/admin/cms", {
      method: "PATCH",
      body: JSON.stringify({ section: "blogs", id: blog.id, updates: { status: nextStatus } }),
    });
    setBlogs(res.data || []);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this post?")) return;
    const res = await adminFetch("/api/admin/cms", {
      method: "DELETE",
      body: JSON.stringify({ section: "blogs", id }),
    });
    setBlogs(res.data || []);
  };

  return (
    <div className="flex flex-col gap-8 pb-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Blogs &amp; Content</h1>
        <p className="text-slate-500 font-medium">Create, publish, and manage articles across ExamBoost tracks.</p>
      </div>

      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Write New Post</h2>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post Title..."
              className="sm:col-span-2 px-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold outline-none"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold outline-none"
            >
              <option>US CPA</option>
              <option>US CMA / CIA / EA</option>
              <option>Engineering</option>
              <option>Medical</option>
              <option>UPSC &amp; Govt</option>
              <option>Strategy</option>
            </select>
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write article summary or body..."
            rows={4}
            className="w-full px-4 py-3 bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-700 rounded-xl text-sm outline-none resize-none"
          />
          <div className="flex justify-end gap-3">
            <button
              type="button"
              disabled={saving || !title.trim()}
              onClick={() => handleCreate("Draft")}
              className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-sm disabled:opacity-50"
            >
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving || !title.trim()}
              onClick={() => handleCreate("Published")}
              className="px-5 py-2.5 bg-primary text-white rounded-xl font-bold text-sm flex items-center gap-2 disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Publish Post
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-bold uppercase text-slate-500">
                  <th className="p-4">Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {blogs.map((b) => (
                  <tr key={b.id}>
                    <td className="p-4 font-bold text-sm text-slate-900 dark:text-white">{b.title}</td>
                    <td className="p-4 text-xs font-semibold text-slate-500">{b.category}</td>
                    <td className="p-4 text-xs text-slate-500">{b.date}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          b.status === "Published"
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="p-4 text-right flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => togglePublish(b)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold flex items-center gap-1"
                      >
                        {b.status === "Published" ? <Eye className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                        {b.status === "Published" ? "Unpublish" : "Publish"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(b.id)}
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
