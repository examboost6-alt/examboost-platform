"use client";

import React, { useState } from "react";
import {
  FileText,
  ArrowRight,
  RotateCcw,
  Search,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";
import { useRouter } from "next/navigation";

interface TestSeriesTabProps {
  examData: ExamData;
  onStartTest: (testId?: string) => void;
}

export default function TestSeriesTab({
  examData,
  onStartTest,
}: TestSeriesTabProps) {
  const router = useRouter();
  const [filterType, setFilterType] = useState<
    "all" | "completed" | "unattempted"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMocks = examData.mockPapers.filter((paper) => {
    const matchesSearch = paper.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (filterType === "completed") return paper.status === "completed";
    if (filterType === "unattempted") return paper.status !== "completed";
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Test Series Packages Grid */}
      <div className="space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-[#142B50] dark:text-white tracking-tight">
              Enrolled Test Series Packages
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Official CBT test packs mapped to latest examination patterns
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push("/pricing")}
            className="text-xs font-extrabold text-[#FF7014] hover:text-[#E8600A] inline-flex items-center gap-1 self-start sm:self-auto transition-colors"
          >
            Explore More Packs <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {examData.series.map((item, idx) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/35 overflow-hidden shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] hover:shadow-[0_18px_36px_-14px_rgba(20,43,80,0.16)] transition-all flex flex-col group"
            >
              <div
                className={`p-4 text-white flex items-center justify-between ${
                  idx % 3 === 0
                    ? "bg-gradient-to-r from-[#142B50] to-[#164A83]"
                    : idx % 3 === 1
                    ? "bg-gradient-to-r from-[#0F2249] to-[#1D5CA1]"
                    : "bg-gradient-to-r from-[#0F4C5C] to-[#16697A]"
                }`}
              >
                <div className="min-w-0 pr-2">
                  <p className="text-[10px] text-sky-200 uppercase tracking-wider font-extrabold">
                    {examData.shortName}
                  </p>
                  <p className="text-sm font-extrabold text-white mt-0.5 leading-snug truncate">
                    {item.title}
                  </p>
                </div>
                {item.isPremium && (
                  <span className="text-[9px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#FF7014] text-white shrink-0 shadow-xs">
                    Premium
                  </span>
                )}
              </div>

              <div className="p-4 flex flex-col gap-3 flex-1">
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {item.subtitle}
                </p>

                <div className="mt-auto pt-2 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400 font-medium">
                      Tests Completed
                    </span>
                    <span className="font-extrabold text-[#142B50] dark:text-white">
                      {item.completedTests} / {item.totalTests} ({item.progress}%)
                    </span>
                  </div>
                  <div className="h-2 bg-[#E5F3FC] dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#FF7014] rounded-full transition-all duration-500"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onStartTest(examData.mockPapers[0]?.id)}
                  className="w-full mt-2 py-2.5 border border-[#164A83]/25 dark:border-sky-400/25 text-[#142B50] dark:text-sky-200 hover:bg-[#142B50] hover:text-white dark:hover:bg-[#164A83] rounded-[12px] text-xs font-extrabold transition-colors flex items-center justify-center gap-1.5"
                >
                  Enter Test Series <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mock Papers Directory */}
      <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)]">
        {/* Filter Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5">
          <div className="flex items-center gap-2.5">
            <GlassIcon3D icon={FileText} variant="blue" size="sm" />
            <div>
              <h3 className="text-sm font-extrabold text-[#142B50] dark:text-white">
                All Mock Papers ({filteredMocks.length})
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Real CBT Engine simulation with post-test AIR prediction
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {/* Search */}
            <div className="relative sm:w-52">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search mock..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[12px] text-[#142B50] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#164A83]"
              />
            </div>

            {/* Filter Pills */}
            <div
              className="flex items-center gap-1 bg-[#F4F9FE] dark:bg-slate-800 p-1 rounded-[12px] border border-[#164A83]/10 dark:border-slate-700 overflow-x-auto"
              style={{ scrollbarWidth: "none" }}
            >
              {(["all", "completed", "unattempted"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFilterType(mode)}
                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-[9px] text-[11px] font-bold capitalize transition-all whitespace-nowrap ${
                    filterType === mode
                      ? "bg-[#142B50] dark:bg-[#164A83] text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-300 hover:text-[#142B50] dark:hover:text-white"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mock Papers List */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {filteredMocks.length === 0 ? (
            <div className="p-10 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
              No mock papers match your filter.
            </div>
          ) : (
            filteredMocks.map((paper, idx) => (
              <div
                key={paper.id}
                className="p-4 sm:px-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5 hover:bg-[#F4F9FE]/70 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <GlassIcon3D
                    icon={FileText}
                    variant={
                      paper.status === "completed"
                        ? "emerald"
                        : idx % 2 === 0
                        ? "blue"
                        : "orange"
                    }
                    size="md"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-xs sm:text-sm font-extrabold text-[#142B50] dark:text-white truncate">
                        {paper.title}
                      </p>
                      <span
                        className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                          paper.difficulty === "Challenging" ||
                          paper.difficulty === "Advanced"
                            ? "bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30"
                            : paper.difficulty === "Moderate"
                            ? "bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#E8600A] dark:text-orange-300 border border-[#FF7014]/25"
                            : "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30"
                        }`}
                      >
                        {paper.difficulty}
                      </span>
                      {paper.status === "completed" && (
                        <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300">
                          Score: {paper.score}/{paper.maxScore} ({paper.badge})
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {paper.questions} Questions &bull; {paper.duration} &bull;{" "}
                      {paper.attempts.toLocaleString()} Attempts
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  {paper.status === "completed" ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          router.push(
                            `/test/${paper.id}/analysis?score=${paper.score || 180}&correct=45&incorrect=10&unattempted=20`
                          )
                        }
                        className="flex-1 sm:flex-none text-xs font-extrabold text-[#164A83] dark:text-sky-300 px-3.5 py-2 rounded-[10px] border border-[#164A83]/25 dark:border-sky-400/25 hover:bg-[#E5F3FC] dark:hover:bg-[#164A83]/30 transition-colors"
                      >
                        View Analysis
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartTest(paper.id)}
                        className="flex-1 sm:flex-none text-xs font-extrabold text-[#142B50] dark:text-slate-200 px-3.5 py-2 rounded-[10px] border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Re-attempt
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onStartTest(paper.id)}
                      className="w-full sm:w-auto text-xs font-extrabold bg-[#FF7014] hover:bg-[#E8600A] text-white px-4 py-2.5 rounded-[12px] transition-colors shadow-xs flex items-center justify-center gap-1.5"
                    >
                      Start Test <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
