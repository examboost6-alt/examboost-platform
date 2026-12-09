"use client";

import React, { useState } from "react";
import {
  FileText,
  Filter,
  CheckCircle2,
  Clock,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Layers,
  Award,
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
  const [filterType, setFilterType] = useState<"all" | "completed" | "unattempted">("all");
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
      {/* Test Series Packages Banner Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Enrolled Test Series Packages
            </h3>
            <p className="text-[11px] text-slate-500">
              Official CBT test packs mapped to latest 2026-2027 examination pattern
            </p>
          </div>
          <button
            onClick={() => router.push("/pricing")}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            Explore More Packs <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {examData.series.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group"
            >
              <div
                className={`bg-gradient-to-r ${item.gradient} p-4 text-white flex items-center justify-between`}
              >
                <div>
                  <p className="text-[10px] text-blue-200 uppercase tracking-wider font-bold">
                    {examData.shortName}
                  </p>
                  <p className="text-sm font-black text-white mt-0.5 leading-snug">
                    {item.title}
                  </p>
                </div>
                {item.isPremium && (
                  <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 shadow-xs">
                    Premium
                  </span>
                )}
              </div>

              <div className="p-4 flex flex-col gap-3 flex-1">
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  {item.subtitle}
                </p>

                <div className="mt-auto pt-2 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 font-medium">
                      Tests Completed
                    </span>
                    <span className="font-bold text-slate-800">
                      {item.completedTests} / {item.totalTests} ({item.progress}%)
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>

                <button
                  onClick={() => onStartTest(examData.mockPapers[0]?.id)}
                  className="w-full mt-2 py-2 border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                >
                  Enter Test Series <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mock Papers Directory */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        {/* Filter bar */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <GlassIcon3D icon={FileText} variant="blue" size="sm" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                All Mock Papers ({filteredMocks.length})
              </h3>
              <p className="text-[10px] text-slate-400">
                Strict CBT Engine simulation with instant AIR rank prediction
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:w-48">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search mock..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-blue-400"
              />
            </div>

            {/* Filter pills */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {(["all", "completed", "unattempted"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setFilterType(mode)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize transition-all ${
                    filterType === mode
                      ? "bg-white text-blue-600 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mock papers list */}
        <div className="divide-y divide-slate-100">
          {filteredMocks.map((paper, idx) => (
            <div
              key={paper.id}
              className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <GlassIcon3D
                  icon={FileText}
                  variant={
                    paper.status === "completed"
                      ? "emerald"
                      : idx % 2 === 0
                      ? "blue"
                      : "indigo"
                  }
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {paper.title}
                    </p>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        paper.difficulty === "Challenging"
                          ? "bg-rose-50 text-rose-700 border border-rose-200"
                          : paper.difficulty === "Moderate"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      }`}
                    >
                      {paper.difficulty}
                    </span>
                    {paper.status === "completed" && (
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Score: {paper.score}/{paper.maxScore} ({paper.badge})
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {paper.questions} Questions · {paper.duration} ·{" "}
                    {paper.attempts.toLocaleString()} Candidates Attempted
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                {paper.status === "completed" ? (
                  <>
                    <button
                      onClick={() =>
                        router.push(
                          `/test/${paper.id}/analysis?score=${paper.score || 180}&correct=45&incorrect=10&unattempted=20`
                        )
                      }
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-xl border border-blue-200 hover:bg-blue-50 transition-colors"
                    >
                      View Analysis
                    </button>
                    <button
                      onClick={() => onStartTest(paper.id)}
                      className="text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" /> Re-attempt
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => onStartTest(paper.id)}
                    className="text-xs font-bold bg-[#1A5EA1] hover:bg-[#144D86] text-white px-4 py-2 rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
                  >
                    Start Test <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
