"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  ArrowRight,
  RotateCcw,
  Search,
  Play,
  Layers,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import type { EntitledWorkspace, WorkspaceKey } from "@/lib/studentEntitlements";
import type { LiveDashboardModel } from "../liveAdapter";

interface TestSeriesTabProps {
  model: LiveDashboardModel;
  workspaces: EntitledWorkspace[];
  onSelectWorkspace: (key: WorkspaceKey) => void;
  onStartTest: (testId: string) => void;
}

export default function TestSeriesTab({
  model,
  workspaces,
  onSelectWorkspace,
  onStartTest,
}: TestSeriesTabProps) {
  const router = useRouter();
  const [filterType, setFilterType] = useState<
    "all" | "completed" | "unattempted"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMocks = useMemo(() => {
    return model.mockPapers.filter((paper) => {
      const q = searchQuery.trim().toLowerCase();
      if (q && !`${paper.title} ${paper.categoryType}`.toLowerCase().includes(q)) {
        return false;
      }
      if (filterType === "completed") return paper.status === "completed";
      if (filterType === "unattempted") return paper.status !== "completed";
      return true;
    });
  }, [model.mockPapers, searchQuery, filterType]);

  return (
    <div className="space-y-6">
      {/* Enrolled Packages Banner Grid */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Enrolled Test Series Packages ({model.activePackages.length})
            </h3>
            <p className="text-[11px] text-slate-500">
              Showing only verified active packages owned by your account
            </p>
          </div>

          {workspaces.length > 1 && (
            <div className="flex flex-wrap gap-1.5">
              {workspaces.map((ws) => (
                <button
                  key={ws.workspaceKey}
                  type="button"
                  onClick={() => onSelectWorkspace(ws.workspaceKey)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                    model.activeWorkspace?.workspaceKey === ws.workspaceKey
                      ? "bg-[#104E9E] text-white"
                      : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {ws.examLabel}
                </button>
              ))}
            </div>
          )}
        </div>

        {model.activePackages.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <Layers className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-800">
              No active enrolled packages found
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Visit the catalog to enroll in JEE, NEET, or competitive exam test series.
            </p>
            <button
              type="button"
              onClick={() => router.push("/exams")}
              className="mt-4 px-5 py-2 rounded-xl bg-[#104E9E] text-white text-xs font-bold"
            >
              Browse Exam Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {model.activePackages.map((pkg) => {
              const isMedical = pkg.workspaceKey === "neet";
              return (
                <div
                  key={`purchased-series-${pkg.purchaseId}-${pkg.seriesId}`}
                  className="bg-white rounded-2xl border border-emerald-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  <div
                    className={`p-4 text-white flex items-center justify-between gap-2 ${
                      isMedical
                        ? "bg-gradient-to-r from-[#084A36] to-[#087C72]"
                        : "bg-gradient-to-r from-[#0F2249] to-[#1A5EA1]"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[10px] text-sky-200 uppercase tracking-wider font-bold">
                        {pkg.examName} · {pkg.planTier}
                      </p>
                      <p className="text-sm font-black text-white mt-0.5 leading-snug truncate">
                        {pkg.title}
                      </p>
                    </div>
                    <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 shrink-0">
                      Unlocked
                    </span>
                  </div>
                  <div className="p-4 flex flex-col gap-3 flex-1">
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {pkg.description}
                    </p>
                    <div className="mt-auto text-[11px] font-bold text-slate-700 flex justify-between">
                      <span>
                        {pkg.availableTestsCount > 0
                          ? `${pkg.availableTestsCount} Tests Included`
                          : "AI Custom & Mock Tests"}
                      </span>
                      <span className="text-slate-400 font-medium">
                        {pkg.validityLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (pkg.workspaceKey !== "general") {
                          onSelectWorkspace(pkg.workspaceKey);
                        }
                        const firstMock = model.mockPapers[0]?.id;
                        if (firstMock) onStartTest(firstMock);
                      }}
                      className="w-full py-2 bg-[#FF7014] hover:bg-[#E8600A] text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                    >
                      Enter Test Series <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Mock Papers Directory */}
      {model.activeWorkspace && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <GlassIcon3D icon={FileText} variant="blue" size="sm" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {model.activeWorkspace.examLabel} Mock Papers ({filteredMocks.length})
                </h3>
                <p className="text-[10px] text-slate-400">
                  Real CBT simulation with automatic progress saving &amp; scoring
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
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

              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                {(["all", "completed", "unattempted"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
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

          <div className="divide-y divide-slate-100">
            {filteredMocks.length === 0 ? (
              <div className="p-10 text-center text-xs text-slate-500">
                No mock papers match this filter in {model.activeWorkspace.examLabel}.
              </div>
            ) : (
              filteredMocks.map((paper, idx) => (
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
                          : paper.status === "in_progress"
                            ? "amber"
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
                        {paper.difficulty && (
                          <span
                            className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              paper.difficulty === "Advanced"
                                ? "bg-rose-50 text-rose-700 border border-rose-200"
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}
                          >
                            {paper.difficulty}
                          </span>
                        )}
                        {paper.status === "completed" && paper.latestAttempt && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            Score: {paper.latestAttempt.score}/{paper.maxMarks} (
                            {paper.latestAttempt.accuracy}%)
                          </span>
                        )}
                        {paper.status === "in_progress" && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                            In Progress
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">
                        {paper.categoryType} · {paper.totalQuestions} Questions ·{" "}
                        {paper.durationMinutes} Mins · Max {paper.maxMarks} Marks
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {paper.status === "completed" && paper.latestAttempt ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            router.push(
                              `/test/${paper.id}/analysis?attemptId=${encodeURIComponent(paper.latestAttempt!.attemptId)}&score=${paper.latestAttempt!.score}&correct=${paper.latestAttempt!.correctCount}&incorrect=${paper.latestAttempt!.incorrectCount}&unattempted=${paper.latestAttempt!.unattemptedCount}`
                            )
                          }
                          className="text-xs font-bold text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-xl border border-blue-200 hover:bg-blue-50 transition-colors"
                        >
                          View Analysis
                        </button>
                        <button
                          type="button"
                          onClick={() => onStartTest(paper.id)}
                          className="text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors flex items-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" /> Re-attempt
                        </button>
                      </>
                    ) : paper.status === "in_progress" ? (
                      <button
                        type="button"
                        onClick={() => onStartTest(paper.id)}
                        className="text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" /> Resume Test
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onStartTest(paper.id)}
                        className="text-xs font-bold bg-[#1A5EA1] hover:bg-[#144D86] text-white px-4 py-2 rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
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
      )}
    </div>
  );
}
