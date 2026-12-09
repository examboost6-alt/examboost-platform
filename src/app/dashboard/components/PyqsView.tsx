"use client";

import React, { useMemo, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileQuestion,
  XCircle,
} from "lucide-react";
import {
  getPyqsForWorkspace,
  type EntitledWorkspace,
  type SavedBookmarkItem,
  type WorkspaceKey,
} from "@/lib/studentEntitlements";

interface PyqsViewProps {
  workspaces: EntitledWorkspace[];
  activeWorkspace: EntitledWorkspace | null;
  bookmarks: SavedBookmarkItem[];
  onToggleBookmark: (item: SavedBookmarkItem) => Promise<void>;
}

export default function PyqsView({
  workspaces,
  activeWorkspace,
  bookmarks,
  onToggleBookmark,
}: PyqsViewProps) {
  const pyqWorkspaces = useMemo(
    () => workspaces.filter((w) => w.allowPyqs),
    [workspaces]
  );

  const [selectedWsKey, setSelectedWsKey] = useState<WorkspaceKey>(
    () =>
      (activeWorkspace?.allowPyqs
        ? activeWorkspace.workspaceKey
        : pyqWorkspaces[0]?.workspaceKey) || "jee-main"
  );
  const [yearFilter, setYearFilter] = useState<string>("all");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [chapterFilter, setChapterFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [selectedOptByQ, setSelectedOptByQ] = useState<Record<string, number>>({});
  const [checkedByQ, setCheckedByQ] = useState<Record<string, boolean>>({});
  const [showSolutionByQ, setShowSolutionByQ] = useState<Record<string, boolean>>({});

  const allPyqs = useMemo(
    () => getPyqsForWorkspace(selectedWsKey),
    [selectedWsKey]
  );

  const years = useMemo(
    () => ["all", ...Array.from(new Set(allPyqs.map((q) => String(q.year))))],
    [allPyqs]
  );
  const subjects = useMemo(
    () => ["all", ...Array.from(new Set(allPyqs.map((q) => q.subject)))],
    [allPyqs]
  );
  const chapters = useMemo(
    () => ["all", ...Array.from(new Set(allPyqs.map((q) => q.chapter)))],
    [allPyqs]
  );

  const filtered = useMemo(() => {
    return allPyqs.filter((q) => {
      if (yearFilter !== "all" && String(q.year) !== yearFilter) return false;
      if (subjectFilter !== "all" && q.subject !== subjectFilter) return false;
      if (chapterFilter !== "all" && q.chapter !== chapterFilter) return false;
      if (typeFilter !== "all" && q.questionType !== typeFilter) return false;
      return true;
    });
  }, [allPyqs, yearFilter, subjectFilter, chapterFilter, typeFilter]);

  const currentQ = filtered[activeIdx] || filtered[0] || null;
  const attemptedCount = Object.keys(checkedByQ).length;

  if (pyqWorkspaces.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <FileQuestion className="mx-auto h-10 w-10 text-slate-400" />
        <h3 className="mt-3 text-base font-extrabold text-[#102C63]">
          PYQs Not Included in Current Active Plan
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Only packages with verified Previous Year Questions display PYQ banks here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded-full bg-[#EAF7F4] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#087C72]">
            Previous Year Questions
          </span>
          <h2 className="mt-2 text-2xl font-black text-[#102C63] dark:text-white">
            PYQ Practice Workspace
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Practice verified past paper questions included in your enrolled package.
          </p>
        </div>

        <div className="rounded-xl bg-[#EAF4FF] px-4 py-2 text-xs font-bold text-[#102C63]">
          Attempted in session: {attemptedCount} / {allPyqs.length}
        </div>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:grid-cols-5">
        <select
          value={selectedWsKey}
          onChange={(e) => {
            setSelectedWsKey(e.target.value as WorkspaceKey);
            setYearFilter("all");
            setSubjectFilter("all");
            setChapterFilter("all");
            setActiveIdx(0);
          }}
          aria-label="Filter PYQ exam"
          className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-3 py-2 text-xs font-bold text-[#102C63]"
        >
          {pyqWorkspaces.map((w) => (
            <option key={w.workspaceKey} value={w.workspaceKey}>
              {w.examLabel}
            </option>
          ))}
        </select>

        <select
          value={yearFilter}
          onChange={(e) => {
            setYearFilter(e.target.value);
            setActiveIdx(0);
          }}
          aria-label="Filter PYQ year"
          className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-3 py-2 text-xs font-bold text-[#102C63]"
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y === "all" ? "All Years" : `Year ${y}`}
            </option>
          ))}
        </select>

        <select
          value={subjectFilter}
          onChange={(e) => {
            setSubjectFilter(e.target.value);
            setActiveIdx(0);
          }}
          aria-label="Filter PYQ subject"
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
          onChange={(e) => {
            setChapterFilter(e.target.value);
            setActiveIdx(0);
          }}
          aria-label="Filter PYQ chapter"
          className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-3 py-2 text-xs font-bold text-[#102C63]"
        >
          {chapters.map((c) => (
            <option key={c} value={c}>
              {c === "all" ? "All Chapters" : c}
            </option>
          ))}
        </select>

        <select
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setActiveIdx(0);
          }}
          aria-label="Filter PYQ type"
          className="rounded-xl border border-slate-200 bg-[#F6F8FC] px-3 py-2 text-xs font-bold text-[#102C63]"
        >
          <option value="all">All Question Types</option>
          <option value="MCQ">MCQ</option>
          <option value="Numerical">Numerical</option>
        </select>
      </div>

      {/* Practice Panel */}
      {!currentQ ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-xs font-bold text-slate-500">
          No PYQ items match the selected filter criteria.
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-2xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#102C63] px-2.5 py-1 text-xs font-extrabold text-white">
                {currentQ.exam} ({currentQ.year})
              </span>
              <span className="rounded-lg bg-[#EAF4FF] px-2.5 py-1 text-xs font-bold text-[#102C63]">
                {currentQ.subject}
              </span>
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                {currentQ.chapter}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                onToggleBookmark({
                  questionKey: currentQ.id,
                  testId: currentQ.id,
                  workspaceKey: currentQ.workspaceKey,
                  examLabel: currentQ.exam,
                  subject: currentQ.subject,
                  chapter: currentQ.chapter,
                  questionText: currentQ.questionText,
                  options: currentQ.options,
                  correctOption: currentQ.correctOption,
                  correctAnswer: currentQ.correctAnswer,
                  explanation: currentQ.solution,
                  savedAt: new Date().toISOString(),
                })
              }
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                bookmarks.some((b) => b.questionKey === currentQ.id)
                  ? "border-amber-300 bg-amber-50 text-amber-700"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              {bookmarks.some((b) => b.questionKey === currentQ.id)
                ? "Saved"
                : "Bookmark"}
            </button>
          </div>

          <h3 className="text-base font-semibold leading-relaxed text-[#102C63] dark:text-white sm:text-lg">
            {currentQ.questionText}
          </h3>

          <div className="space-y-2.5">
            {(currentQ.options || []).map((opt, idx) => {
              const chosen = selectedOptByQ[currentQ.id] === opt.id;
              const isChecked = Boolean(checkedByQ[currentQ.id]);
              const isRight = currentQ.correctOption === opt.id;

              let style =
                "border-slate-200 bg-white hover:bg-slate-50 text-slate-800";
              if (isChecked) {
                if (isRight) {
                  style = "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold";
                } else if (chosen && !isRight) {
                  style = "border-rose-500 bg-rose-50 text-rose-950 font-bold";
                }
              } else if (chosen) {
                style = "border-[#102C63] bg-[#EAF4FF] text-[#102C63] font-bold";
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isChecked}
                  onClick={() =>
                    setSelectedOptByQ((p) => ({ ...p, [currentQ.id]: opt.id }))
                  }
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm transition-colors ${style}`}
                >
                  <span>
                    <strong className="mr-2">
                      {["A", "B", "C", "D"][idx] || idx + 1}.
                    </strong>
                    {opt.text}
                  </span>
                  {isChecked && isRight && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  )}
                  {isChecked && chosen && !isRight && (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!selectedOptByQ[currentQ.id] || checkedByQ[currentQ.id]}
                onClick={() =>
                  setCheckedByQ((p) => ({ ...p, [currentQ.id]: true }))
                }
                className="rounded-xl bg-[#FF6B16] px-4 py-2 text-xs font-bold text-white hover:bg-[#EA5A08] disabled:opacity-45"
              >
                Submit Answer
              </button>

              {currentQ.solution && (
                <button
                  type="button"
                  onClick={() =>
                    setShowSolutionByQ((p) => ({
                      ...p,
                      [currentQ.id]: !p[currentQ.id],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-[#102C63] hover:bg-slate-50"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {showSolutionByQ[currentQ.id] ? "Hide Solution" : "View Solution"}
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <span className="text-xs font-bold text-slate-500">
                {activeIdx + 1} / {filtered.length}
              </span>
              <button
                type="button"
                disabled={activeIdx >= filtered.length - 1}
                onClick={() =>
                  setActiveIdx((i) => Math.min(filtered.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {showSolutionByQ[currentQ.id] && currentQ.solution && (
            <div className="rounded-2xl border border-[#C6E8E1] bg-[#EAF7F4] p-4 text-xs leading-relaxed text-[#102C63]">
              <strong className="block text-[#087C72] uppercase tracking-wider mb-1">
                Detailed Explanation
              </strong>
              {currentQ.solution}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
