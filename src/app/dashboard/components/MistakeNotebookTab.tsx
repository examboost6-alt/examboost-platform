"use client";

import React, { useState } from "react";
import {
  Bookmark,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  Filter,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";

interface MistakeNotebookTabProps {
  examData: ExamData;
  onStartTest: (testId?: string) => void;
}

export default function MistakeNotebookTab({
  examData,
  onStartTest,
}: MistakeNotebookTabProps) {
  const [filterType, setFilterType] = useState<"all" | "incorrect" | "marked_review">("all");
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
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <GlassIcon3D icon={Bookmark} variant="rose" size="md" />
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Bookmarks & Mistake Notebook
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Every question you answered incorrectly or marked for review is
              cataloged here for targeted revision.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          {[
            { id: "all", label: "All Items" },
            { id: "incorrect", label: "Incorrect in Mocks" },
            { id: "marked_review", label: "Marked for Review" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filterType === tab.id
                  ? "bg-white text-rose-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mistake Questions List */}
      {mistakes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-xs">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">
            No mistakes recorded!
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Great job! You have revised all saved questions or haven't marked any
            mistakes in this category yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {mistakes.map((item) => {
            const isSolved = solvedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-5 shadow-xs transition-all ${
                  isSolved
                    ? "border-emerald-200 bg-emerald-50/20"
                    : "border-slate-200"
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {item.subject}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                      {item.topic}
                    </span>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        item.difficulty === "Hard"
                          ? "bg-rose-50 text-rose-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {item.difficulty}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {item.testTitle} · {item.date}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleSolved(item.id)}
                    className={`text-xs font-bold px-3 py-1 rounded-xl transition-all flex items-center gap-1 ${
                      isSolved
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isSolved ? "Mastered" : "Mark as Mastered"}
                  </button>
                </div>

                {/* Question */}
                <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                  {item.question}
                </p>

                {/* Answers Comparison */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  <div className="p-3 rounded-xl bg-red-50 border border-red-100">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-red-700 mb-1">
                      <XCircle className="w-4 h-4 text-red-500" />
                      Your Marked Answer:
                    </div>
                    <p className="text-xs text-slate-800 font-medium">
                      {item.studentAnswer}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Correct Answer:
                    </div>
                    <p className="text-xs text-slate-800 font-bold">
                      {item.correctAnswer}
                    </p>
                  </div>
                </div>

                {/* Step by step explanation */}
                <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5 mb-1">
                    <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
                    Conceptual Explanation:
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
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
