"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  CheckCircle2,
  Trash2,
  Play,
  Search,
  X,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import type { SavedBookmarkItem } from "@/lib/studentEntitlements";
import type { LiveDashboardModel } from "../liveAdapter";
import { formatShortDate } from "../types";

interface MistakeNotebookTabProps {
  model: LiveDashboardModel;
  onRemoveBookmark: (questionKey: string) => Promise<void>;
}

export default function MistakeNotebookTab({
  model,
  onRemoveBookmark,
}: MistakeNotebookTabProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [revisionOpen, setRevisionOpen] = useState(false);
  const [revIdx, setRevIdx] = useState(0);
  const [revPicked, setRevPicked] = useState<Record<string, number>>({});

  const bookmarks = model.bookmarks;

  const subjectOptions = useMemo(
    () => ["all", ...Array.from(new Set(bookmarks.map((b) => b.subject)))],
    [bookmarks]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookmarks.filter((b) => {
      if (subjectFilter !== "all" && b.subject !== subjectFilter) return false;
      if (q && !`${b.questionText} ${b.subject} ${b.chapter}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [bookmarks, subjectFilter, searchQuery]);

  const currentRevQ: SavedBookmarkItem | null = filtered[revIdx] || null;

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <GlassIcon3D icon={Bookmark} variant="rose" size="md" />
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Bookmarks &amp; Saved Revision Questions ({bookmarks.length})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Questions saved during mock tests, PYQ sessions, or analysis review sync
              directly here.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 sm:w-52">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search saved..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none"
            />
          </div>

          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="Filter bookmarks by subject"
            className="bg-slate-100 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700"
          >
            {subjectOptions.map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All Subjects" : s}
              </option>
            ))}
          </select>

          {filtered.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setRevIdx(0);
                setRevPicked({});
                setRevisionOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF7014] hover:bg-[#E8600A] px-3.5 py-1.5 text-xs font-bold text-white"
            >
              <Play className="w-3.5 h-3.5 fill-white" /> Revise ({filtered.length})
            </button>
          )}
        </div>
      </div>

      {/* Saved List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">
            No saved questions yet
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Click &ldquo;Save&rdquo; on any question while attempting a mock test or reviewing
            solutions to build your personalized revision list.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item.questionKey}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {item.subject}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                    {item.chapter}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Saved {formatShortDate(item.savedAt)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {!item.testId.startsWith("pyq-") && (
                    <button
                      type="button"
                      onClick={() => router.push(`/test/${item.testId}/instructions`)}
                      className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                    >
                      Open Test
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(item.questionKey)}
                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                    title="Remove bookmark"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                {item.questionText}
              </p>

              {(item.options || []).length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {item.options!.map((opt, idx) => {
                    const isRight = item.correctOption === opt.id;
                    return (
                      <div
                        key={opt.id}
                        className={`p-2.5 rounded-xl border text-xs ${
                          isRight
                            ? "border-emerald-300 bg-emerald-50 text-emerald-900 font-bold"
                            : "border-slate-100 bg-slate-50 text-slate-700"
                        }`}
                      >
                        <strong className="mr-1.5">
                          {["A", "B", "C", "D"][idx] || idx + 1}.
                        </strong>
                        {opt.text}
                      </div>
                    );
                  })}
                </div>
              )}

              {item.explanation && (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600">
                  <strong className="text-slate-800">Explanation: </strong>
                  {item.explanation}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Interactive Revision Practice Modal */}
      {revisionOpen && currentRevQ && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <button
              type="button"
              onClick={() => setRevisionOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-extrabold uppercase text-[#FF7014]">
              Saved Revision {revIdx + 1} / {filtered.length} · {currentRevQ.subject}
            </span>
            <p className="text-sm font-bold text-slate-900 leading-relaxed">
              {currentRevQ.questionText}
            </p>

            <div className="space-y-2">
              {(currentRevQ.options || []).map((opt, idx) => {
                const picked = revPicked[currentRevQ.questionKey];
                const revealed = picked !== undefined;
                const isRight = currentRevQ.correctOption === opt.id;
                let cls = "border-slate-200 bg-slate-50 text-slate-800";
                if (revealed) {
                  if (isRight) cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
                  else if (picked === opt.id) cls = "border-rose-500 bg-rose-50 text-rose-900";
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={revealed}
                    onClick={() =>
                      setRevPicked((p) => ({ ...p, [currentRevQ.questionKey]: opt.id }))
                    }
                    className={`w-full text-left rounded-xl border p-3 text-xs ${cls}`}
                  >
                    <strong className="mr-2">{["A", "B", "C", "D"][idx] || idx + 1}.</strong>
                    {opt.text}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                disabled={revIdx === 0}
                onClick={() => setRevIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold disabled:opacity-40"
              >
                Prev
              </button>
              {revIdx < filtered.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setRevIdx((i) => i + 1)}
                  className="px-5 py-2 rounded-xl bg-[#104E9E] text-white text-xs font-bold"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevisionOpen(false)}
                  className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                >
                  Done
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
