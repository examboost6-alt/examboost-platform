"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Layers,
  Sparkles,
  BarChart3,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Atom,
  FlaskConical,
  Play,
  CheckCircle2,
  CheckSquare,
  GraduationCap,
  ShoppingBag,
  BookOpen,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import type { EntitledWorkspace, WorkspaceKey } from "@/lib/studentEntitlements";
import type { LiveDashboardModel } from "../liveAdapter";
import { type StudentProfileData, formatShortDate } from "../types";

interface OverviewTabProps {
  model: LiveDashboardModel;
  profile: StudentProfileData;
  workspaces: EntitledWorkspace[];
  examDropOpen: boolean;
  onOpenExamDropdown: () => void;
  onSelectWorkspace: (key: WorkspaceKey) => void;
  onStartTest: (testId: string) => void;
  onStartChapterDrill: (subject: string, chapterName: string) => void;
  onSelectTab: (tabId: string) => void;
}

export default function OverviewTab({
  model,
  profile,
  workspaces,
  examDropOpen,
  onOpenExamDropdown,
  onSelectWorkspace,
  onStartTest,
  onStartChapterDrill,
  onSelectTab,
}: OverviewTabProps) {
  const activeWs = model.activeWorkspace;
  const [activeSubject, setActiveSubject] = useState<string>(
    model.subjects[0] || "Physics"
  );

  React.useEffect(() => {
    if (model.subjects.length > 0 && !model.subjects.includes(activeSubject)) {
      setActiveSubject(model.subjects[0]);
    }
  }, [model.subjects, activeSubject]);

  const currentChapters = model.chaptersBySubject[activeSubject] || [];
  const totalChaptersCount = Object.values(model.chaptersBySubject).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  const completedCount = model.stats.testsCompleted;
  const totalMockCount = model.stats.totalMocks;
  const seriesProgressPercent =
    totalMockCount > 0
      ? Math.min(100, Math.round((completedCount / totalMockCount) * 100))
      : 0;

  const nextMockItem =
    model.mockPapers.find((m) => m.status === "in_progress") ||
    model.mockPapers.find((m) => m.status === "not_started") ||
    model.mockPapers[0] ||
    null;

  const activeInProgress = model.inProgressList[0] || null;

  // Empty state if student has NO active purchased packages yet
  if (model.activePackages.length === 0 || !activeWs) {
    return (
      <div className="space-y-6">
        <div className="relative rounded-2xl overflow-hidden border border-blue-100/80 bg-[#E8F2FF] min-h-[210px] flex items-center px-6 sm:px-9 py-6 shadow-xs">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/studentdashboardbanner.png"
              alt="Student preparing for exam"
              fill
              priority
              className="object-cover object-bottom"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#EBF3FF] via-[#EBF3FF]/92 via-45% to-transparent" />
          </div>
          <div className="relative z-10 max-w-lg space-y-2.5">
            <p className="text-xs font-semibold text-[#2563EB] tracking-wide">
              Welcome to ExamBoost,
            </p>
            <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#0F172A] tracking-tight">
              {profile.fullName}
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              No active test series package is enrolled on your account yet. Choose an
              exam test series to unlock mock tests, AI chapter practice, and analytics.
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <Link
                href="/exams"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#104E9E] hover:bg-[#0D3E80] px-4 py-2 text-xs font-bold text-white shadow-xs"
              >
                Explore Test Series <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => onSelectTab("purchases")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Check My Purchases
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_310px] 2xl:grid-cols-[1fr_330px] gap-6 items-start">
      {/* ── LEFT / MAIN CONTENT ─────────────────────────────────── */}
      <div className="space-y-6">
        {/* 1. Hero Banner matching classic ExamBoost layout */}
        <div className="relative rounded-2xl overflow-hidden border border-blue-100/80 bg-[#E8F2FF] min-h-[195px] sm:min-h-[220px] h-auto flex items-center px-5 sm:px-8 py-5 shadow-xs">
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/studentdashboardbanner.png"
              alt="Student preparing for exam"
              fill
              priority
              className="object-cover object-bottom"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#EBF3FF] via-[#EBF3FF]/90 via-38% to-transparent" />
          </div>

          <div className="relative z-10 max-w-sm sm:max-w-md space-y-2">
            <p className="text-xs sm:text-[13px] font-semibold text-[#2563EB] tracking-wide">
              Welcome back,
            </p>
            <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
              {profile.fullName}
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-normal">
              Your preparation for{" "}
              <strong className="text-slate-900 font-bold">
                {activeWs.examLabel} ({activeWs.planTier})
              </strong>{" "}
              continues. Let&apos;s make today count!
            </p>

            {/* Target Exam Switcher (Strictly Enrolled Exams Only) */}
            <div className="relative pt-1">
              <button
                type="button"
                onClick={onOpenExamDropdown}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 hover:border-blue-300 transition-all shadow-2xs"
              >
                <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                <span>{activeWs.examLabel}</span>
                {workspaces.length > 1 && (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>

              {examDropOpen && workspaces.length > 1 && (
                <div className="absolute top-10 left-0 z-30 bg-white rounded-xl shadow-xl border border-slate-200/90 p-1.5 w-56 space-y-0.5">
                  <p className="text-[10px] uppercase font-bold text-slate-400 px-3 py-1.5 tracking-wider">
                    Enrolled Workspaces
                  </p>
                  {workspaces.map((ws) => (
                    <button
                      key={ws.workspaceKey}
                      type="button"
                      onClick={() => onSelectWorkspace(ws.workspaceKey)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center justify-between ${
                        activeWs.workspaceKey === ws.workspaceKey
                          ? "bg-blue-50 text-blue-600 font-bold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span>{ws.examLabel}</span>
                      <span className="text-[10px] opacity-75">{ws.planTier}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="hidden sm:block absolute right-8 sm:right-12 xl:right-16 top-2 sm:top-2.5 z-10 text-center pointer-events-none select-none">
            <p className="font-handwriting font-bold text-slate-800 text-[15px] sm:text-[17px] leading-tight tracking-wide">
              Big dreams
            </p>
            <p className="font-handwriting font-bold text-slate-800 text-[15px] sm:text-[17px] leading-tight tracking-wide">
              need the right
            </p>
            <p className="font-handwriting font-bold text-slate-800 text-[15px] sm:text-[17px] leading-tight tracking-wide">
              practice.
            </p>
            <svg
              className="w-14 sm:w-16 h-1.5 sm:h-2 text-amber-500 mt-0.5 mx-auto"
              viewBox="0 0 60 8"
              fill="none"
            >
              <path
                d="M2 5C16 1.5 45 1.5 58 5.5"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* 2. Four Real Action / Status Cards */}
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Card 1: Next Mock Paper */}
          <div className="relative bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-2 min-h-[164px] h-auto shadow-xs hover:shadow-sm hover:border-slate-300 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-[#2563EB]" strokeWidth={2} />
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wide uppercase">
                {activeInProgress ? "Resume Mock" : "Next Mock"}
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <p className="text-[13px] font-bold text-slate-900 leading-snug line-clamp-1">
                {activeInProgress
                  ? activeInProgress.testTitle
                  : nextMockItem?.title || `${activeWs.examLabel} Practice`}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
                {nextMockItem
                  ? `${nextMockItem.durationMinutes} Mins · ${nextMockItem.totalQuestions} Qs`
                  : "Custom Practice Ready"}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                activeInProgress
                  ? onStartTest(activeInProgress.testId)
                  : nextMockItem
                    ? onStartTest(nextMockItem.id)
                    : onSelectTab("chapterwise")
              }
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[11px] font-bold py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all"
            >
              {activeInProgress ? "Resume Now" : "Start Now"}{" "}
              <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
            </button>
          </div>

          {/* Card 2: Active Test Series Progress */}
          <div className="relative bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-2 min-h-[164px] h-auto shadow-xs hover:shadow-sm hover:border-slate-300 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] flex items-center justify-center shrink-0">
                <CheckSquare className="w-4 h-4 text-[#4F46E5]" strokeWidth={2} />
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wide uppercase">
                Test Series
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <p className="text-[13px] font-bold text-slate-900 leading-snug line-clamp-1">
                {activeWs.packages[0]?.title || activeWs.examLabel}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
                {completedCount} of {totalMockCount} mocks completed
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#4F46E5] rounded-full transition-all duration-700"
                  style={{ width: `${seriesProgressPercent}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-slate-700 w-7 text-right">
                {seriesProgressPercent}%
              </span>
            </div>
          </div>

          {/* Card 3: Real Score / Accuracy Stat */}
          <div className="relative bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-2 min-h-[164px] h-auto shadow-xs hover:shadow-sm hover:border-slate-300 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#FFF7ED] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#EA580C]" strokeWidth={2} />
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wide uppercase">
                Accuracy &amp; Avg
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[28px] font-black text-slate-900 leading-none">
                  {model.stats.accuracy !== null ? `${model.stats.accuracy}%` : "—"}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  {model.stats.avgScore !== null
                    ? `Avg ${model.stats.avgScore}`
                    : "No attempts"}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 font-medium">
                {model.stats.testsAttempted} tests attempted
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#EA580C] rounded-full transition-all duration-700"
                  style={{ width: `${model.stats.accuracy || 0}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-slate-700 w-8 text-right">
                {model.stats.accuracy !== null ? `${model.stats.accuracy}%` : "0%"}
              </span>
            </div>
          </div>

          {/* Card 4: Chapter Practice */}
          <div className="relative bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-2 min-h-[164px] h-auto shadow-xs hover:shadow-sm hover:border-slate-300 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4 text-[#059669]" strokeWidth={2} />
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wide uppercase">
                Chapter Practice
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-baseline gap-1">
                <span className="text-[30px] font-black text-slate-900 leading-none">
                  {totalChaptersCount}
                </span>
                <span className="text-[12px] font-semibold text-slate-400">
                  chapters
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5 font-medium truncate">
                {model.subjects.join(" · ")}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectTab("chapterwise")}
              className="w-full bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#059669] text-[11px] font-bold py-2 rounded-xl flex items-center justify-center gap-1 transition-colors"
            >
              Open Chapters <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* 3. My Test Series Enrolled Packages */}
        <div>
          <div className="flex items-baseline justify-between mb-3.5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                My Enrolled Test Series ({model.activePackages.length})
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Access your verified test series packages and track mock completion
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("series")}
              className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-0.5 shrink-0 ml-4 transition-colors"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3 gap-4">
            {model.activePackages.map((pkg, idx) => {
              const isMedical = pkg.workspaceKey === "neet";
              return (
                <div
                  key={`${pkg.purchaseId}-${pkg.seriesId}`}
                  className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden hover:shadow-md transition-all flex flex-col shadow-xs"
                >
                  <div
                    className={`p-4 flex items-center justify-between ${
                      isMedical
                        ? "bg-gradient-to-r from-[#084A36] to-[#087C72]"
                        : idx % 2 === 0
                          ? "bg-gradient-to-r from-[#0C2456] to-[#1A4594]"
                          : "bg-gradient-to-r from-[#16184A] to-[#232572]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                        {isMedical ? (
                          <FlaskConical className="w-4 h-4 text-white" />
                        ) : (
                          <Atom className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-white leading-none truncate">
                          {pkg.examName}
                        </p>
                        <p className="text-[10px] text-blue-100 mt-0.5 truncate">
                          {pkg.validityLabel}
                        </p>
                      </div>
                    </div>
                    <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 shrink-0">
                      {pkg.planTier}
                    </span>
                  </div>

                  <div className="p-4 flex flex-col gap-3 flex-1">
                    <div>
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {pkg.title}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {pkg.availableTestsCount > 0
                          ? `${pkg.availableTestsCount} Tests Included`
                          : "Custom AI & Mock Access"}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (pkg.workspaceKey !== "general") {
                          onSelectWorkspace(pkg.workspaceKey);
                        }
                        onSelectTab("mocks");
                      }}
                      className="mt-auto w-full py-2 border border-blue-600 text-blue-600 rounded-xl text-xs font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-1"
                    >
                      Open Workspace <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Mock Papers + Chapter Practice Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Mock Papers Column */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-start gap-2">
                <GlassIcon3D icon={FileText} variant="blue" size="sm" />
                <div>
                  <p className="text-xs font-bold text-slate-900">Mock Papers</p>
                  <p className="text-[10px] text-slate-500">
                    Full length tests for {activeWs.examLabel}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectTab("mocks")}
                className="text-[11px] font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-0.5 shrink-0 ml-3 transition-colors"
              >
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden divide-y divide-slate-100 shadow-xs">
              {model.mockPapers.slice(0, 3).map((paper, i) => (
                <div
                  key={paper.id}
                  className="flex items-center justify-between px-4 py-3 hover:bg-slate-50/80 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1 mr-3">
                    <GlassIcon3D icon={FileText} variant="blue" size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {paper.title}
                        </p>
                        {paper.status === "completed" && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 shrink-0">
                            {paper.latestAttempt?.score}/{paper.maxMarks}
                          </span>
                        )}
                        {paper.status === "in_progress" && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                            In Progress
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        {paper.totalQuestions} Questions · {paper.durationMinutes} Mins
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartTest(paper.id)}
                    className={`text-[11px] font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 shrink-0 transition-colors ${
                      i === 0
                        ? "bg-[#104E9E] hover:bg-[#0C3F82] text-white shadow-xs"
                        : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {paper.status === "in_progress"
                      ? "Resume"
                      : paper.status === "completed"
                        ? "Retake"
                        : "Start Test"}{" "}
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Chapter-wise Practice Column */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-start gap-2">
                <GlassIcon3D icon={Layers} variant="slate" size="sm" />
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    Chapter-wise Practice
                  </p>
                  <p className="text-[10px] text-slate-500">
                    Click any chapter to start an instant NCERT practice drill
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectTab("chapterwise")}
                className="text-[11px] font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-0.5 shrink-0 ml-3 transition-colors"
              >
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs">
              <div className="flex items-center gap-2 px-4 pt-3 pb-2.5 border-b border-slate-100 overflow-x-auto flex-nowrap no-scrollbar">
                {model.subjects.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setActiveSubject(sub)}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                      activeSubject === sub
                        ? "bg-[#104E9E] text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              <div className="divide-y divide-slate-100">
                {currentChapters.slice(0, 4).map((ch) => (
                  <button
                    key={ch.name}
                    type="button"
                    onClick={() => onStartChapterDrill(activeSubject, ch.name)}
                    className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-blue-50/50 cursor-pointer group transition-colors text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1 mr-2">
                      <div className="w-3.5 h-3.5 rounded-full border-[1.5px] border-blue-600 flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                      </div>
                      <p className="text-[11px] sm:text-xs font-medium text-slate-800 group-hover:text-blue-700 transition-colors truncate">
                        {ch.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 shrink-0">
                      <span>Class {ch.classLevel}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 5. Bottom AI Practice Paper Banner (only shown if custom builder allowed) */}
        {activeWs.allowCustomBuilder && (
          <div className="relative bg-[#EEF4FF] border border-[#C7DEFE] rounded-2xl px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 overflow-hidden shadow-xs">
            <div className="flex items-center gap-3.5 z-10">
              <GlassIcon3D icon={Sparkles} variant="blue" size="lg" />
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  Create Your Own Practice Paper
                </p>
                <p className="text-[11px] text-slate-600 mt-0.5 max-w-sm leading-relaxed">
                  Use AI to generate custom {activeWs.examLabel} test papers based on your
                  preferred chapters, difficulty level and question count.
                </p>
              </div>
            </div>

            <svg
              className="hidden md:block absolute right-44 top-1/2 -translate-y-1/2 opacity-35"
              width="75"
              height="24"
              viewBox="0 0 70 22"
              fill="none"
            >
              <path
                d="M2 11C14 2 22 20 35 11C48 2 56 20 68 11"
                stroke="#1D4ED8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <button
              type="button"
              onClick={() => onSelectTab("ai")}
              className="bg-[#0C2456] hover:bg-[#071638] text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors z-10 shrink-0 shadow-sm"
            >
              Generate Now <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* ── RIGHT COLUMN (QUICK ACTIONS, CONTINUE LEARNING, ACTIVITY) */}
      <div className="space-y-6">
        {/* Quick Actions */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-3">Quick Actions</h3>
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden divide-y divide-slate-100 shadow-xs">
            {[
              {
                label: "Start Full Mock",
                sub: "Take a timed mock examination",
                icon: Play,
                v: "orange" as const,
                fn: () =>
                  nextMockItem
                    ? onStartTest(nextMockItem.id)
                    : onSelectTab("mocks"),
              },
              {
                label: "Chapter Practice",
                sub: "Targeted subject & chapter drills",
                icon: Layers,
                v: "blue" as const,
                fn: () => onSelectTab("chapterwise"),
              },
              ...(activeWs.allowCustomBuilder
                ? [
                    {
                      label: "AI Paper Generator",
                      sub: "Build custom NCERT practice papers",
                      icon: Sparkles,
                      v: "purple" as const,
                      fn: () => onSelectTab("ai"),
                    },
                  ]
                : []),
              ...(activeWs.allowPyqs
                ? [
                    {
                      label: "Previous Year Questions",
                      sub: "Attempt included PYQ archives",
                      icon: BookOpen,
                      v: "indigo" as const,
                      fn: () => onSelectTab("pyqs"),
                    },
                  ]
                : []),
              {
                label: "Results & Analysis",
                sub: "Inspect scores & accuracy trends",
                icon: BarChart3,
                v: "emerald" as const,
                fn: () => onSelectTab("perf"),
              },
            ].map(({ label, sub, icon, v, fn }, i) => (
              <button
                key={i}
                type="button"
                onClick={fn}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 cursor-pointer group transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <GlassIcon3D icon={icon} variant={v} size="md" />
                  <div>
                    <p className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {label}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{sub}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* Continue Learning */}
        <div>
          <div className="mb-3">
            <h3 className="text-sm font-bold text-slate-900">
              Continue Learning
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {activeInProgress
                ? "Resume where you left off"
                : "Recommended next test"}
            </p>
          </div>

          {activeInProgress ? (
            <button
              type="button"
              onClick={() => onStartTest(activeInProgress.testId)}
              className="w-full text-left bg-white rounded-2xl border border-slate-200/90 p-4 hover:border-blue-300 hover:shadow-md cursor-pointer group transition-all shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <GlassIcon3D icon={BookOpen} variant="blue" size="md" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 group-hover:text-blue-600 truncate">
                      {activeInProgress.testTitle}
                    </p>
                    <p className="text-[10px] text-amber-600 font-bold mt-0.5">
                      {Object.keys(activeInProgress.responses || {}).length} responses saved
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0" />
              </div>
            </button>
          ) : nextMockItem ? (
            <button
              type="button"
              onClick={() => onStartTest(nextMockItem.id)}
              className="w-full text-left bg-white rounded-2xl border border-slate-200/90 p-4 hover:border-blue-300 hover:shadow-md cursor-pointer group transition-all shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <GlassIcon3D icon={BookOpen} variant="blue" size="md" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 group-hover:text-blue-600 truncate">
                      {nextMockItem.title}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {nextMockItem.totalQuestions} Questions · {nextMockItem.durationMinutes}m
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0" />
              </div>
            </button>
          ) : null}
        </div>

        {/* Real Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
            <button
              type="button"
              onClick={() => onSelectTab("perf")}
              className="text-[11px] font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-0.5 transition-colors"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden divide-y divide-slate-100 shadow-xs">
            {model.attempts.length === 0 ? (
              <div className="p-5 text-center text-xs text-slate-500">
                No completed attempts yet. Submit any mock or practice drill to log activity.
              </div>
            ) : (
              model.attempts.slice(0, 4).map((att) => (
                <div key={att.attemptId} className="flex items-center gap-3 px-4 py-3">
                  <GlassIcon3D
                    icon={att.isCustom ? Sparkles : CheckCircle2}
                    variant={att.isCustom ? "purple" : "emerald"}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {att.testTitle}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Score {att.score}/{att.maxMarks} ({att.accuracy}%) ·{" "}
                      {formatShortDate(att.completedAt)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
