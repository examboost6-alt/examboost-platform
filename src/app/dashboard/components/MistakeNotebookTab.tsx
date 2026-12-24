"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  XCircle,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";
import {
  categorizeCpaMistake,
  generateMistakeRecoveryQuestions,
  type MistakeCategory,
} from "@/lib/cpaFeatures";
import type { QuestionType } from "@/app/test/[testId]/mockData";

interface MistakeNotebookTabProps {
  examData: ExamData;
  onStartTest: (testId?: string) => void;
}

const MISTAKE_CATEGORIES: MistakeCategory[] = [
  "Conceptual mistake",
  "Calculation mistake",
  "Misreading question",
  "Time management",
  "Incorrect accounting treatment",
];

export default function MistakeNotebookTab({
  examData,
}: MistakeNotebookTabProps) {
  const isCpa = examData.id === "us-cpa";
  const [filterType, setFilterType] = useState<
    "all" | "incorrect" | "marked_review"
  >("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  // 5-Question Mistake Recovery Drill state
  const [recoveryDrill, setRecoveryDrill] = useState<{
    topic: string;
    section: string;
    questions: QuestionType[];
    answers: Record<number, number | string>;
    checked: boolean;
  } | null>(null);

  const enrichedMistakes = useMemo(
    () =>
      examData.mistakes.map((m) => ({
        ...m,
        category: categorizeCpaMistake(
          m.question,
          m.topic,
          "MCQ",
          m.studentAnswer
        ),
      })),
    [examData.mistakes]
  );

  const mistakes = enrichedMistakes.filter((m) => {
    if (filterType !== "all" && m.type !== filterType) return false;
    if (isCpa && categoryFilter !== "ALL" && m.category !== categoryFilter)
      return false;
    return true;
  });

  const toggleSolved = (id: string) => {
    setSolvedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleLaunchRecovery = (section: string, topic: string) => {
    const qs = generateMistakeRecoveryQuestions(section, topic, Date.now());
    setRecoveryDrill({
      topic,
      section,
      questions: qs,
      answers: {},
      checked: false,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <GlassIcon3D icon={Bookmark} variant="orange" size="md" />
          <div>
            <h2 className="text-base font-extrabold text-[#142B50] dark:text-white">
              {isCpa
                ? "CPA Mistake Recovery System & Bookmarks"
                : "Bookmarks & Mistake Notebook"}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isCpa
                ? "Wrong answers auto-categorized by root cause — launch 5 targeted recovery questions for any mistake."
                : "Questions you answered incorrectly or marked for review are cataloged here for targeted revision."}
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div
          className="flex items-center gap-1 bg-[#F4F9FE] dark:bg-slate-800 p-1 rounded-[12px] border border-[#164A83]/10 dark:border-slate-700 overflow-x-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {[
            { id: "all", label: "All Items" },
            { id: "incorrect", label: "Incorrect in Mocks" },
            { id: "marked_review", label: "Marked for Review" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id as any)}
              className={`px-3 py-1.5 rounded-[9px] text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                filterType === tab.id
                  ? "bg-[#142B50] dark:bg-[#164A83] text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-300 hover:text-[#142B50] dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 5 Mistake Recovery Categories (CPA) */}
      {isCpa && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter("ALL")}
            className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-extrabold ${
              categoryFilter === "ALL"
                ? "bg-[#142B50] text-white"
                : "border border-slate-200 bg-white text-[#142B50]"
            }`}
          >
            All Root Causes ({enrichedMistakes.length})
          </button>
          {MISTAKE_CATEGORIES.map((cat) => {
            const cnt = enrichedMistakes.filter((m) => m.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-extrabold ${
                  categoryFilter === cat
                    ? "bg-[#FF7014] text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#164A83]/40"
                }`}
              >
                {cat} ({cnt})
              </button>
            );
          })}
        </div>
      )}

      {/* 5-Question Mistake Recovery Drill Modal/Panel */}
      {recoveryDrill && (
        <div className="rounded-[22px] border-2 border-[#FF7014] bg-white p-5 sm:p-6 shadow-md space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#C2410C]">
                5-Question Mistake Recovery Drill
              </span>
              <h3 className="mt-1 text-base font-extrabold text-[#142B50]">
                {recoveryDrill.section} • {recoveryDrill.topic}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setRecoveryDrill(null)}
              className="cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              Close Drill
            </button>
          </div>

          <div className="space-y-4">
            {recoveryDrill.questions.map((rq, idx) => {
              const userPick = recoveryDrill.answers[rq.id];
              return (
                <div
                  key={rq.id}
                  className="rounded-xl border border-slate-200 bg-[#F8FBFF] p-4 space-y-2.5"
                >
                  <p className="text-xs font-extrabold text-[#164A83]">
                    Recovery Q{idx + 1} ({rq.type === "MCQ" ? "MCQ" : "Numerical TBS"})
                  </p>
                  <p className="text-xs font-bold leading-relaxed text-[#142B50] sm:text-sm">
                    {rq.textEn}
                  </p>

                  {rq.type === "MCQ" && rq.options ? (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {rq.options.map((opt) => {
                        const selected = Number(userPick) === opt.id;
                        const isRight = recoveryDrill.checked && opt.id === rq.correctOption;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setRecoveryDrill((prev) =>
                                prev
                                  ? {
                                      ...prev,
                                      answers: { ...prev.answers, [rq.id]: opt.id },
                                    }
                                  : null
                              )
                            }
                            className={`cursor-pointer rounded-lg border px-3 py-2 text-left text-xs font-semibold ${
                              isRight
                                ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                                : selected
                                  ? "border-[#164A83] bg-[#EDF7FD] text-[#142B50]"
                                  : "border-slate-200 bg-white text-slate-700"
                            }`}
                          >
                            {opt.textEn}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={String(userPick || "")}
                      onChange={(e) =>
                        setRecoveryDrill((prev) =>
                          prev
                            ? {
                                ...prev,
                                answers: { ...prev.answers, [rq.id]: e.target.value },
                              }
                            : null
                        )
                      }
                      placeholder="Enter numeric answer (no commas)..."
                      className="w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs font-bold text-[#142B50]"
                    />
                  )}

                  {recoveryDrill.checked && (
                    <div className="rounded-lg bg-white p-3 text-xs text-slate-700 border border-slate-200">
                      <p className="font-extrabold text-emerald-700">
                        Answer:{" "}
                        {rq.type === "MCQ"
                          ? rq.options?.find((o) => o.id === rq.correctOption)?.textEn
                          : rq.correctAnswer}
                      </p>
                      <p className="mt-1">{rq.solutionEn}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setRecoveryDrill((prev) => (prev ? { ...prev, checked: true } : null))
            }
            className="cursor-pointer rounded-xl bg-[#FF7014] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#E8600A]"
          >
            Check All 5 Recovery Answers
          </button>
        </div>
      )}

      {/* Mistake Questions List */}
      {mistakes.length === 0 ? (
        <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200 dark:border-slate-800 p-10 text-center shadow-xs">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
          <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
            No mistakes recorded!
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
            Great job! You have revised all saved questions or haven&apos;t marked any mistakes in this category yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {mistakes.map((item) => {
            const isSolved = solvedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`bg-white dark:bg-slate-900/95 rounded-[20px] border p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] transition-all ${
                  isSolved
                    ? "border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/20 dark:bg-emerald-500/5"
                    : "border-slate-200/90 dark:border-slate-800"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300">
                      {item.subject}
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[#142B50] dark:text-slate-200">
                      {item.topic}
                    </span>
                    {isCpa && (
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                        {item.category}
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400">
                      {item.testTitle} &bull; {item.date}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {isCpa && (
                      <button
                        type="button"
                        onClick={() => handleLaunchRecovery(item.subject, item.topic)}
                        className="cursor-pointer rounded-[10px] bg-[#FF7014] px-3 py-1.5 text-xs font-extrabold text-white hover:bg-[#E8600A] inline-flex items-center gap-1"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Generate 5 Practice Qs</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleSolved(item.id)}
                      className={`text-xs font-extrabold px-3.5 py-1.5 rounded-[10px] transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                        isSolved
                          ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                          : "bg-[#F4F9FE] dark:bg-slate-800 text-[#142B50] dark:text-slate-200 border border-[#164A83]/15 dark:border-slate-700 hover:bg-[#E5F3FC]"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isSolved ? "Mastered" : "Mark as Mastered"}
                    </button>
                  </div>
                </div>

                {/* Question */}
                <p className="text-sm font-bold text-[#142B50] dark:text-white leading-relaxed">
                  {item.question}
                </p>

                {/* Answers Comparison */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  <div className="p-3.5 rounded-[14px] bg-rose-50/75 dark:bg-rose-500/10 border border-rose-200/80 dark:border-rose-500/25">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-rose-700 dark:text-rose-300 mb-1">
                      <XCircle className="w-4 h-4 text-rose-500" />
                      Your Marked Answer:
                    </div>
                    <p className="text-xs text-[#142B50] dark:text-slate-200 font-semibold">
                      {item.studentAnswer}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-[14px] bg-emerald-50/75 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/25">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Correct Answer:
                    </div>
                    <p className="text-xs text-[#142B50] dark:text-white font-extrabold">
                      {item.correctAnswer}
                    </p>
                  </div>
                </div>

                {/* Explain My Answer / Conceptual Rule + Trap */}
                <div className="mt-4 p-3.5 rounded-[14px] bg-[#F4F9FE] dark:bg-slate-800/70 border border-[#164A83]/12 dark:border-slate-700 space-y-1.5">
                  <p className="text-[11px] font-extrabold text-[#164A83] dark:text-sky-300 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-[#FF7014]" />
                    Explain My Answer — Authoritative Rule &amp; Why Correct:
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item.explanation}
                  </p>
                  {isCpa && (
                    <p className="text-[11px] font-bold text-amber-800 flex items-center gap-1 pt-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      Root Cause Tag: {item.category} — click &ldquo;Generate 5 Practice Qs&rdquo; above to eliminate this trap.
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
