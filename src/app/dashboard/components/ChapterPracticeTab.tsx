"use client";

import React, { useState } from "react";
import { Sparkles, Play, Search } from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";
import { useRouter } from "next/navigation";

interface ChapterPracticeTabProps {
  examData: ExamData;
  onStartTest: (testId?: string) => void;
}

export default function ChapterPracticeTab({
  examData,
}: ChapterPracticeTabProps) {
  const router = useRouter();
  const [activeSubject, setActiveSubject] = useState<string>(
    examData.subjects[0] || "Physics"
  );
  const [searchQuery, setSearchQuery] = useState("");

  React.useEffect(() => {
    if (
      examData.subjects.length > 0 &&
      !examData.subjects.includes(activeSubject)
    ) {
      setActiveSubject(examData.subjects[0]);
    }
  }, [examData, activeSubject]);

  const chapters = examData.chapters[activeSubject] || [];
  const filteredChapters = chapters.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Homepage-Matched Navy AI Generator Banner */}
      <div className="relative bg-gradient-to-r from-[#142B50] via-[#163B70] to-[#164A83] rounded-[22px] p-5 sm:p-7 text-white shadow-[0_18px_40px_-18px_rgba(20,43,80,0.45)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#FF7014]/20 blur-2xl pointer-events-none"
        />
        <div className="relative z-10 flex items-center gap-4">
          <GlassIcon3D icon={Sparkles} variant="orange" size="lg" styleMode="clay" />
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-sky-200 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
              ADAPTIVE PRACTICE
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
              AI Adaptive Chapter Drills
            </h2>
            <p className="text-xs text-sky-100/85 mt-1 max-w-xl leading-relaxed">
              Target individual high-weightage chapters. Pick topics and difficulty to generate a custom 10 to 100 question drill.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            router.push(
              `/series/${examData.series[0]?.id || "mock-eng-1"}/ai-generator`
            )
          }
          className="relative z-10 w-full md:w-auto bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs font-extrabold px-5 py-3 rounded-[12px] transition-all shadow-[0_10px_24px_-8px_rgba(255,112,20,0.65)] flex items-center justify-center gap-2 shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          Launch AI Question Generator
        </button>
      </div>

      {/* Subject Tabs and Search */}
      <div className="bg-white dark:bg-slate-900/95 rounded-[18px] border border-slate-200/90 dark:border-slate-800 p-4 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Subject Pills */}
        <div
          className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {examData.subjects.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setActiveSubject(sub)}
              className={`px-4 py-2 rounded-[12px] text-xs font-extrabold whitespace-nowrap transition-all shrink-0 ${
                activeSubject === sub
                  ? "bg-[#142B50] dark:bg-[#164A83] text-white shadow-xs"
                  : "bg-[#E5F3FC]/75 dark:bg-slate-800 text-[#142B50] dark:text-slate-300 hover:bg-[#E5F3FC]"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder={`Search ${activeSubject} chapters...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[12px] text-[#142B50] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#164A83]"
          />
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredChapters.map((ch, idx) => {
          const percent = Math.round(
            (ch.completedCount / Math.max(1, ch.questionsCount)) * 100
          );
          return (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900/95 rounded-[18px] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-[0_6px_22px_-12px_rgba(20,43,80,0.08)] hover:shadow-[0_16px_32px_-14px_rgba(20,43,80,0.16)] hover:border-[#164A83]/35 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span
                    className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      ch.difficulty === "Hard"
                        ? "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30"
                        : ch.difficulty === "Medium"
                        ? "bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#E8600A] dark:text-orange-300 border border-[#FF7014]/25"
                        : "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30"
                    }`}
                  >
                    {ch.difficulty}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
                    {ch.questionsCount} Questions
                  </span>
                </div>

                <h4 className="text-sm font-extrabold text-[#142B50] dark:text-white group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors line-clamp-2">
                  {ch.name}
                </h4>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400">
                    {ch.completedCount} / {ch.questionsCount} solved
                  </span>
                  <span className="font-extrabold text-[#142B50] dark:text-white">
                    {percent}%
                  </span>
                </div>
                <div className="h-2 bg-[#E5F3FC] dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#FF7014] rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    router.push(
                      `/series/${examData.series[0]?.id || "mock-eng-1"}/ai-generator`
                    )
                  }
                  className="w-full mt-2 py-2.5 bg-[#F4F9FE] dark:bg-slate-800 hover:bg-[#142B50] text-[#142B50] dark:text-slate-200 hover:text-white border border-[#164A83]/15 dark:border-slate-700 rounded-[12px] text-xs font-extrabold transition-all flex items-center justify-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 text-[#FF7014]" /> Practice Drill
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
