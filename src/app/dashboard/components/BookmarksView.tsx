"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Eye,
  Play,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { SavedBookmarkItem } from "@/lib/studentEntitlements";
import { formatShortDate } from "../types";

interface BookmarksViewProps {
  bookmarks: SavedBookmarkItem[];
  globalSearch: string;
  onRemoveBookmark: (questionKey: string) => Promise<void>;
}

export default function BookmarksView({
  bookmarks,
  globalSearch,
  onRemoveBookmark,
}: BookmarksViewProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [chapterFilter, setChapterFilter] = useState("all");
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const [revisionOpen, setRevisionOpen] = useState(false);
  const [revIndex, setRevIndex] = useState(0);
  const [revPicked, setRevPicked] = useState<Record<string, number>>({});

  const effectiveSearch = (search || globalSearch).trim().toLowerCase();

  const subjects = useMemo(
    () => ["all", ...Array.from(new Set(bookmarks.map((b) => b.subject)))],
    [bookmarks]
  );
  const chapters = useMemo(
    () => ["all", ...Array.from(new Set(bookmarks.map((b) => b.chapter)))],
    [bookmarks]
  );

  const filtered = useMemo(() => {
    return bookmarks.filter((b) => {
      if (subjectFilter !== "all" && b.subject !== subjectFilter) return false;
      if (chapterFilter !== "all" && b.chapter !== chapterFilter) return false;
      if (effectiveSearch) {
        const hay = `${b.questionText} ${b.subject} ${b.chapter}`.toLowerCase();
        if (!hay.includes(effectiveSearch)) return false;
      }
      return true;
    });
  }, [bookmarks, subjectFilter, chapterFilter, effectiveSearch]);

  const currentRevQ = filtered[revIndex] || null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full bg-[#EAF4FF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#102C63]">
            Saved Questions
          </span>
          <h2 className="mt-2 text-2xl font-black text-[#102C63] dark:text-white">
            Bookmarks &amp; Revision Bank
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Revisit important questions bookmarked during mock exams, PYQs, or analysis review.
          </p>
        </div>

        {filtered.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setRevIndex(0);
              setRevPicked({});
              setRevisionOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B16] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#EA5A08]"
          >
            <Play className="h-3.5 w-3.5 fill-white" />
            Start Revision Practice ({filtered.length})
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:grid-cols-4">
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved question text..."
            className="w-full rounded-xl border border-slate-200 bg-[#F6F8FC] py-2 pr-3 pl-9 text-xs font-medium text-[#102C63] outline-none"
          />
        </div>

        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          aria-label="Filter bookmarks by subject"
          className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-3 py-2 text-xs font-bold text-[#102C63]"
        >
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s === "all" ? "All Subjects" : s}
            </option>
          ))}
        </select>

        <select
          value={chapterFilter}
          onChange={(e) => setChapterFilter(e.target.value)}
          aria-label="Filter bookmarks by chapter"
          className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-3 py-2 text-xs font-bold text-[#102C63]"
        >
          {chapters.map((c) => (
            <option key={c} value={c}>
              {c === "all" ? "All Chapters" : c}
            </option>
          ))}
        </select>
      </div>

      {/* Bookmarks List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Bookmark className="mx-auto h-10 w-10 text-slate-400" />
          <p className="mt-3 text-sm font-extrabold text-[#102C63]">
            No Saved Questions Yet
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Click Save / Bookmark on any question during a mock test, PYQ drill, or
            result review to store it here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const isExpanded = expandedKey === item.questionKey;
            return (
              <div
                key={item.questionKey}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="rounded-md bg-[#EAF4FF] px-2.5 py-0.5 text-[#102C63]">
                        {item.subject}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-slate-600">
                        {item.chapter}
                      </span>
                      <span className="text-slate-400">
                        Saved {formatShortDate(item.savedAt)}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#102C63] dark:text-white">
                      {item.questionText}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedKey(isExpanded ? null : item.questionKey)
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#102C63] hover:bg-slate-50"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {isExpanded ? "Hide" : "Open"}
                    </button>

                    {!item.testId.startsWith("pyq-") && (
                      <button
                        type="button"
                        onClick={() => router.push(`/test/${item.testId}/instructions`)}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#EAF4FF] px-3 py-1.5 text-xs font-bold text-[#102C63] hover:bg-[#D6E9FF]"
                      >
                        Source Test
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onRemoveBookmark(item.questionKey)}
                      aria-label="Remove bookmark"
                      className="rounded-xl border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {(item.options || []).map((opt, idx) => {
                      const isCorrect = item.correctOption === opt.id;
                      return (
                        <div
                          key={opt.id}
                          className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                            isCorrect
                              ? "border-emerald-400 bg-emerald-50 text-emerald-950 font-bold"
                              : "border-slate-200 bg-[#F6F8FC] text-slate-700"
                          }`}
                        >
                          <strong className="mr-2">
                            {["A", "B", "C", "D"][idx] || idx + 1}.
                          </strong>
                          {opt.text}
                        </div>
                      );
                    })}
                    {item.correctAnswer && (
                      <p className="text-xs font-bold text-emerald-700">
                        Correct Answer: {item.correctAnswer}
                      </p>
                    )}
                    {item.explanation && (
                      <p className="rounded-xl bg-[#EAF7F4] p-3 text-xs text-[#102C63]">
                        {item.explanation}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Revision Practice Modal */}
      {revisionOpen && currentRevQ && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081529]/75 p-4"
        >
          <div className="relative w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setRevisionOpen(false)}
              aria-label="Close revision practice"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6B16]">
              Revision Question {revIndex + 1} of {filtered.length} ·{" "}
              {currentRevQ.subject}
            </span>

            <h3 className="mt-3 text-base font-bold leading-relaxed text-[#102C63]">
              {currentRevQ.questionText}
            </h3>

            <div className="mt-4 space-y-2">
              {(currentRevQ.options || []).map((opt, idx) => {
                const picked = revPicked[currentRevQ.questionKey];
                const showAns = picked !== undefined;
                const isRight = currentRevQ.correctOption === opt.id;
                let cls = "border-slate-200 bg-[#F6F8FC] text-slate-800";
                if (showAns) {
                  if (isRight) cls = "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold";
                  else if (picked === opt.id) cls = "border-rose-500 bg-rose-50 text-rose-950";
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={showAns}
                    onClick={() =>
                      setRevPicked((p) => ({
                        ...p,
                        [currentRevQ.questionKey]: opt.id,
                      }))
                    }
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs ${cls}`}
                  >
                    <span>
                      <strong className="mr-2">
                        {["A", "B", "C", "D"][idx] || idx + 1}.
                      </strong>
                      {opt.text}
                    </span>
                    {showAns && isRight && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                disabled={revIndex === 0}
                onClick={() => setRevIndex((i) => Math.max(0, i - 1))}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 disabled:opacity-40"
              >
                Previous
              </button>
              {revIndex < filtered.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setRevIndex((i) => i + 1)}
                  className="rounded-xl bg-[#102C63] px-5 py-2 text-xs font-bold text-white"
                >
                  Next Question
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevisionOpen(false)}
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white"
                >
                  Finish Revision
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
