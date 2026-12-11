"use client";

import React, { useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";

interface MistakeNotebookTabProps {
  examData: ExamData;
  onStartTest: (testId?: string) => void;
}

export default function MistakeNotebookTab({
  examData,
}: MistakeNotebookTabProps) {
  const [filterType, setFilterType] = useState<
    "all" | "incorrect" | "marked_review"
  >("all");
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  const mistakes = examData.mistakes.filter((m) => {
    if (filterType === "all") return true;
    return m.type === filterType;
  });

  const toggleSolved = (id: string) => {
    setSolvedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <GlassIcon3D icon={Bookmark} variant="orange" size="md" />
          <div>
            <h2 className="text-base font-extrabold text-[#142B50] dark:text-white">
              Bookmarks &amp; Mistake Notebook
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Questions you answered incorrectly or marked for review are cataloged here for targeted revision.
            </p>
          </div>
        </div>

        {/* Horizontally Scrollable Filter Pills on Mobile */}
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
              className={`px-3 py-1.5 rounded-[9px] text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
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
                    <span
                      className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                        item.difficulty === "Hard"
                          ? "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300"
                          : "bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#E8600A] dark:text-orange-300"
                      }`}
                    >
                      {item.difficulty}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {item.testTitle} &bull; {item.date}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSolved(item.id)}
                    className={`self-start sm:self-auto text-xs font-extrabold px-3.5 py-1.5 rounded-[10px] transition-all flex items-center gap-1.5 shrink-0 ${
                      isSolved
                        ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                        : "bg-[#F4F9FE] dark:bg-slate-800 text-[#142B50] dark:text-slate-200 border border-[#164A83]/15 dark:border-slate-700 hover:bg-[#E5F3FC]"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isSolved ? "Mastered" : "Mark as Mastered"}
                  </button>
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

                {/* Explanation */}
                <div className="mt-4 p-3.5 rounded-[14px] bg-[#F4F9FE] dark:bg-slate-800/70 border border-[#164A83]/12 dark:border-slate-700">
                  <p className="text-[11px] font-extrabold text-[#164A83] dark:text-sky-300 flex items-center gap-1.5 mb-1">
                    <HelpCircle className="w-3.5 h-3.5 text-[#FF7014]" />
                    Conceptual Explanation:
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
