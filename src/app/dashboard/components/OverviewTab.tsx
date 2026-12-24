"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Zap,
  Trophy,
  TrendingUp,
  BookOpenCheck,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Flame,
  Clock,
  Compass,
  Award,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";
import CpaOverviewWidgets from "./CpaOverviewWidgets";
import type { CpaSuiteSubTab } from "./CpaPrepSuiteTab";

interface OverviewTabProps {
  examData: ExamData;
  student: {
    name: string;
    email: string;
    targetExam: string;
  };
  onStartTest: (testId?: string) => void;
  onSelectTab: (tabId: string) => void;
  onOpenExamDropdown: () => void;
  examDropOpen: boolean;
  onSelectExam: (examName: string) => void;
  availableExams: string[];
  onOpenCpaSuite?: (subTab: CpaSuiteSubTab) => void;
  onDownloadCpaReport?: () => void;
  isDownloadingCpaReport?: boolean;
}

export default function OverviewTab({
  examData,
  student,
  onStartTest,
  onSelectTab,
  onOpenCpaSuite,
  onDownloadCpaReport,
  isDownloadingCpaReport = false,
}: OverviewTabProps) {
  const router = useRouter();
  const [activeSubject, setActiveSubject] = useState<string>(
    examData.subjects[0] || "Physics"
  );

  React.useEffect(() => {
    if (
      examData.subjects.length > 0 &&
      !examData.subjects.includes(activeSubject)
    ) {
      setActiveSubject(examData.subjects[0]);
    }
  }, [examData, activeSubject]);

  const hasUnlockedSeries = examData.series.length > 0;
  const isCpa = examData.id === "us-cpa";

  const currentChapters = examData.chapters[activeSubject] || [];

  const completedMocksCount =
    examData.mockPapers.filter((m) => m.status === "completed").length ||
    examData.stats.testsTaken ||
    0;

  const totalMockCount =
    examData.stats.totalTests || examData.mockPapers.length || 0;

  const nextMockItem =
    [...examData.mockPapers]
      .filter((m) => m.status !== "completed")
      .sort((a, b) => (a.testNumber || 0) - (b.testNumber || 0))[0] ||
    examData.nextMock;

  const seriesProgressPercent =
    totalMockCount > 0
      ? Math.min(100, Math.round((completedMocksCount / totalMockCount) * 100))
      : 0;

  const totalChaptersCount = Object.values(examData.chapters).reduce(
    (acc, arr) => acc + arr.length,
    0
  );

  const subjectSummaryLabel =
    examData.subjects.slice(0, 3).join(" · ") || "All Subjects";

  const firstSeries = examData.series[0];
  const primarySeriesId = firstSeries?.id || "";

  const getSeriesArtwork = (idx: number) => {
    const examLower = student.targetExam.toLowerCase();
    if (examLower.includes("cpa")) {
      return idx === 0
        ? "/cpa-series-hero.jpg"
        : idx === 1
        ? "/about_analytics.png"
        : "/about_cbt_engine.png";
    }
    if (examLower.includes("neet")) {
      return idx === 0
        ? "/hero-student.jpg"
        : idx === 1
        ? "/about_cbt_engine.png"
        : "/free_mock_diagnostic.png";
    }
    return idx === 0
      ? "/hero-student.jpg"
      : idx === 1
      ? "/studentdashboardbanner.png"
      : "/free_mock_diagnostic.png";
  };

  const recentActivityItems = hasUnlockedSeries
    ? [
        {
          dotColor: "bg-[#FF7014]",
          badge: "Ready",
          badgeStyle:
            "bg-[#FF7014]/10 text-[#E8600A] dark:bg-[#FF7014]/20 dark:text-orange-300 border border-[#FF7014]/25",
          title: nextMockItem.title || `${examData.shortName} Mock Test`,
          sub: `Next scheduled paper · ${nextMockItem.duration || "180 Mins"}`,
          fn: () => onStartTest(nextMockItem.id),
        },
        {
          dotColor: "bg-emerald-600",
          badge: `${examData.stats.accuracy}% Accuracy`,
          badgeStyle:
            "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-500/25",
          title:
            examData.mockPapers.find((m) => m.status === "completed")?.title ||
            `${examData.shortName} Diagnostic Test`,
          sub: isCpa
            ? `${examData.stats.testsTaken} attempts · ${examData.stats.estimatedAir}`
            : `${examData.stats.testsTaken} attempts · ${examData.stats.percentile} percentile`,
          fn: () => onSelectTab("perf"),
        },
        {
          dotColor: "bg-[#164A83]",
          badge: isCpa ? "AI Builder" : "Drill",
          badgeStyle:
            "bg-sky-500/10 text-[#164A83] dark:bg-sky-500/20 dark:text-sky-300 border border-sky-500/25",
          title: isCpa
            ? "US CPA Custom Blueprint Simulation"
            : `${currentChapters[0]?.name || examData.subjects[0] || "Core Topic"}`,
          sub: isCpa
            ? "Custom MCQ + TBS practice · AICPA Blueprints"
            : `Topic practice · ${examData.shortName}`,
          fn: () =>
            isCpa && primarySeriesId
              ? router.push(`/series/${primarySeriesId}/ai-generator`)
              : onSelectTab("chapterwise"),
        },
      ]
    : [
        {
          dotColor: "bg-[#FF7014]",
          badge: "Locked",
          badgeStyle:
            "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700",
          title: "Explore Live Test Series Plans",
          sub: "Unlock JEE Main, JEE Advanced, NEET UG, or US CPA series",
          fn: () => router.push("/pricing"),
        },
        {
          dotColor: "bg-emerald-600",
          badge: "Free Sample",
          badgeStyle:
            "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-500/25",
          title: "Try Free Diagnostic Mock",
          sub: "Experience our real CBT / Prometric exam engine",
          fn: () => router.push("/free-mock-tests"),
        },
      ];

  const seriesIcons = [Flame, Award, Compass];

  return (
    <div className="space-y-8 min-w-0">
      {/* ── 1. CLEAN STUDIO HERO STAGE ── */}
      <section className="relative rounded-[20px] overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1829] px-6 sm:px-9 pt-7 pb-7 md:pb-0 shadow-xs">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.25fr_0.95fr] gap-6 items-center">
          {/* Left Copy + Primary CTA */}
          <div className="space-y-4 md:pb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F8FD] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold tracking-[0.14em] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FF7014]" />
              {student.targetExam} Workspace
            </div>

            <h1 className="text-2xl sm:text-[2.1rem] font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-tight">
              Welcome back,{" "}
              <span className="text-[#FF7014]">
                {student.name}
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-md">
              Launch your next{" "}
              <strong className="text-[#142B50] dark:text-white">
                {examData.shortName}
              </strong>{" "}
              {isCpa
                ? "Prometric simulation or review sectional analytics inside My Test Series."
                : "mock exam or sharpen weak chapters with timed CBT drills."}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              {hasUnlockedSeries ? (
                <>
                  <button
                    type="button"
                    onClick={() => onStartTest(nextMockItem.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs sm:text-[13px] font-extrabold shadow-xs transition-colors"
                  >
                    <Zap className="w-4 h-4 fill-white" />
                    Resume: {nextMockItem.title || "Next Mock"}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectTab(isCpa ? "series" : "mocks")}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#142B50] dark:text-slate-200 text-xs sm:text-[13px] font-bold transition-colors"
                  >
                    {isCpa ? "My Test Series" : "All Mock Papers"}
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      router.push(
                        /cpa/i.test(student.targetExam)
                          ? "/exams/us-cpa"
                          : /neet/i.test(student.targetExam)
                            ? "/exams/medical-entrance"
                            : "/exams/engineering-entrance"
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs sm:text-[13px] font-extrabold shadow-xs transition-colors"
                  >
                    <Zap className="w-4 h-4 fill-white" />
                    Explore &amp; Unlock Test Series
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push("/free-mock-tests")}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#142B50] dark:text-slate-200 text-xs sm:text-[13px] font-bold transition-colors"
                  >
                    Try Free Diagnostic Mock
                  </button>
                </>
              )}

              {/* Sleek hand-drawn pointer accent matching ExamBoost Hero */}
              <svg
                className="hidden sm:block w-12 h-9 text-[#FF7014] pointer-events-none select-none shrink-0"
                viewBox="0 0 80 65"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 68 10 C 52 8, 36 16, 40 30 C 44 42, 62 34, 54 22 C 46 12, 22 24, 10 46"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 8 36 L 9 48 L 21 44"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Right Clean Student Cutout */}
          <div className="hidden md:flex relative items-end justify-center pt-2 min-h-[225px]">
            <div className="absolute inset-x-8 bottom-0 top-6 rounded-t-[130px] bg-slate-100/90 dark:bg-slate-800/40 border-t border-x border-slate-200/80 dark:border-slate-700" />

            <div
              className="absolute right-2 top-3 z-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-full shadow-xs pointer-events-none select-none"
              aria-hidden="true"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF7014]" />
                <span className="text-[11px] font-extrabold text-[#142B50] dark:text-white tracking-tight">
                  {examData.id === "us-cpa"
                    ? `${examData.stats.estimatedAir}`
                    : `${examData.stats.percentile}%ile Pace`}
                </span>
              </div>
            </div>

            <Image
              src="/hero-student-cutout.png"
              alt="ExamBoost Student Studying"
              width={460}
              height={420}
              priority
              sizes="360px"
              className="relative z-10 w-[235px] lg:w-[255px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* ── 2. FOUR CRISP KPI CARDS ──── */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Card 1: Up Next */}
        <div
          onClick={() => onStartTest(nextMockItem.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onStartTest(nextMockItem.id);
          }}
          className="group relative cursor-pointer bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200 dark:border-slate-800 hover:border-[#FF7014]/60 p-5 flex flex-col justify-between gap-4 shadow-xs transition-colors overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2 relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-slate-500 dark:text-slate-400 tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
              Up Next
            </span>
            <GlassIcon3D icon={Zap} variant="orange" size="sm" />
          </div>

          <div className="relative z-10">
            <p className="text-sm sm:text-[15px] font-extrabold text-[#142B50] dark:text-white leading-snug line-clamp-2">
              {nextMockItem.title || `${examData.shortName} Full Mock`}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
              {nextMockItem.duration || "180 Mins"} &bull;{" "}
              {typeof nextMockItem.questions === "number"
                ? `${nextMockItem.questions} Qs`
                : nextMockItem.questions || "75 Qs"}
            </p>
          </div>

          <span className="relative z-10 inline-flex items-center gap-1 text-xs font-extrabold text-[#FF7014] group-hover:translate-x-0.5 transition-transform">
            Start Mock <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Card 2: Series Progress */}
        <div
          onClick={() => onSelectTab("series")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onSelectTab("series");
          }}
          className="group relative cursor-pointer bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200 dark:border-slate-800 hover:border-[#164A83]/50 p-5 flex flex-col justify-between gap-4 shadow-xs transition-colors overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2 relative z-10">
            <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 tracking-wider uppercase">
              Series Progress
            </span>
            <GlassIcon3D icon={Trophy} variant="blue" size="sm" />
          </div>

          <div className="relative z-10">
            <p className="text-2xl sm:text-[28px] font-black text-[#142B50] dark:text-white leading-none">
              {completedMocksCount}
              <span className="text-sm font-bold text-slate-400 dark:text-slate-500 ml-1">
                / {totalMockCount} tests
              </span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-medium truncate">
              {student.targetExam}
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-2.5">
            <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#164A83] dark:bg-sky-400 rounded-full transition-all duration-700"
                style={{ width: `${seriesProgressPercent}%` }}
              />
            </div>
            <span className="text-xs font-extrabold text-[#164A83] dark:text-sky-300">
              {seriesProgressPercent}%
            </span>
          </div>
        </div>

        {/* Card 3: Live Accuracy — Clean Deep Navy Card */}
        <div
          onClick={() => onSelectTab("perf")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onSelectTab("perf");
          }}
          className="group relative cursor-pointer bg-[#142B50] rounded-[18px] border border-slate-700/50 p-5 flex flex-col justify-between gap-4 text-white shadow-xs transition-colors overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2 relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-sky-200 tracking-wider uppercase">
              <TrendingUp className="w-3.5 h-3.5 text-[#FF7014]" />
              Accuracy
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-extrabold text-white">
              Live
            </span>
          </div>

          <div className="relative z-10">
            <p className="text-2xl sm:text-[30px] font-black text-white leading-none">
              {examData.stats.accuracy}%
            </p>
            <p className="text-xs text-sky-200 mt-1.5 font-medium">
              {isCpa
                ? `${examData.stats.estimatedAir}`
                : `${examData.stats.percentile} percentile rank`}
            </p>
          </div>

          <span className="relative z-10 inline-flex items-center gap-1 text-xs font-extrabold text-[#FF9B57] group-hover:translate-x-0.5 transition-transform">
            View Analytics <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Card 4: AI Practice (CPA) or Chapter Drills */}
        <div
          onClick={() => {
            if (!hasUnlockedSeries || !primarySeriesId) {
              router.push("/pricing");
              return;
            }
            if (isCpa) router.push(`/series/${primarySeriesId}/ai-generator`);
            else onSelectTab("chapterwise");
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              if (!hasUnlockedSeries || !primarySeriesId) router.push("/pricing");
              else if (isCpa) router.push(`/series/${primarySeriesId}/ai-generator`);
              else onSelectTab("chapterwise");
            }
          }}
          className="group relative cursor-pointer bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200 dark:border-slate-800 hover:border-emerald-600/50 p-5 flex flex-col justify-between gap-4 shadow-xs transition-colors overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2 relative z-10">
            <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 tracking-wider uppercase">
              {isCpa ? "AI Paper Builder" : "Chapter Drills"}
            </span>
            <GlassIcon3D
              icon={isCpa ? Sparkles : BookOpenCheck}
              variant="emerald"
              size="sm"
            />
          </div>

          <div className="relative z-10">
            <p className="text-2xl sm:text-[28px] font-black text-[#142B50] dark:text-white leading-none">
              {hasUnlockedSeries ? (isCpa ? "20" : totalChaptersCount) : "0"}
              <span className="text-sm font-bold text-slate-400 dark:text-slate-500 ml-1">
                {isCpa ? "AI credits" : "topics"}
              </span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-medium truncate">
              {hasUnlockedSeries ? subjectSummaryLabel : "Requires active package"}
            </p>
          </div>

          <span className="relative z-10 inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
            {!hasUnlockedSeries
              ? "View Eligible Plans"
              : isCpa
                ? "Build Custom Test"
                : "Open Practice"}{" "}
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </section>

      {/* ── 3. MY TEST SERIES (Crisp Illustrated Pack Cards + Glowing Progress) ── */}
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base sm:text-lg font-extrabold text-[#142B50] dark:text-white tracking-tight">
              My Test Series
            </h2>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-sky-500/10 dark:bg-sky-500/20 border border-sky-500/20 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold">
              {examData.shortName} Packs
            </span>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab("series")}
            className="text-xs font-extrabold text-[#164A83] dark:text-sky-300 hover:text-[#FF7014] flex items-center gap-1 shrink-0 transition-colors"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {examData.series.length === 0 ? (
          <div className="rounded-[18px] border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1829] p-7 text-center space-y-3">
            <p className="text-sm font-extrabold text-[#142B50] dark:text-white">
              No Test Series Enrolled on This Account
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
              Once you purchase a plan or receive a ₹0 admin access grant for your email ({student.email}), your full test papers, solutions, and analytics will appear here automatically.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => router.push("/exams/us-cpa")}
                className="px-4 py-2 rounded-xl bg-[#142B50] text-white text-xs font-extrabold hover:bg-[#164A83]"
              >
                US CPA Series
              </button>
              <button
                type="button"
                onClick={() => router.push("/exams/engineering-entrance")}
                className="px-4 py-2 rounded-xl bg-[#FF7014] text-white text-xs font-extrabold hover:bg-[#E8600A]"
              >
                JEE Main &amp; Advanced
              </button>
              <button
                type="button"
                onClick={() => router.push("/exams/medical-entrance")}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700"
              >
                NEET UG
              </button>
            </div>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {examData.series.slice(0, 3).map((ser, idx) => {
            const PackIcon = seriesIcons[idx % seriesIcons.length];
            return (
              <div
                key={ser.id}
                className="bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200 dark:border-slate-800 hover:border-[#164A83]/45 overflow-hidden shadow-xs transition-colors flex flex-col justify-between group"
              >
                <div className="relative h-28 bg-[#142B50] overflow-hidden">
                  <Image
                    src={getSeriesArtwork(idx)}
                    alt={ser.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover opacity-45 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E3A] via-[#142B50]/55 to-transparent" />

                  <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-white text-[10px] font-extrabold uppercase tracking-wider">
                        <PackIcon className="w-3 h-3 text-[#FF9B57]" />
                        {examData.shortName}
                      </span>
                      <span
                        className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shrink-0 ${
                          ser.isPremium
                            ? "bg-[#FF7014] text-white"
                            : "bg-emerald-600 text-white"
                        }`}
                      >
                        {ser.statusBadge || (ser.isPremium ? "Pro" : "Enrolled")}
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-white line-clamp-1">
                      {ser.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 flex flex-col justify-between gap-4 flex-1">
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {ser.subtitle}
                  </p>

                  <div className="space-y-3.5">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-slate-500 dark:text-slate-400 font-medium">
                          {ser.completedTests} / {ser.totalTests} completed
                        </span>
                        <span className="font-extrabold text-[#142B50] dark:text-white">
                          {ser.progress}%
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#FF7014] rounded-full transition-all duration-500"
                          style={{ width: `${ser.progress}%` }}
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectTab("series")}
                      className="w-full py-2.5 rounded-[12px] bg-[#F4F8FD] dark:bg-slate-800 hover:bg-[#142B50] text-[#142B50] dark:text-sky-200 hover:text-white text-xs font-extrabold transition-colors flex items-center justify-center gap-1.5"
                    >
                      {ser.completedTests > 0 ? "Continue Series" : "Open Series"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </section>

      {/* ── 4. PRACTICE HUB SPLIT (Non-CPA Exams Only) ── */}
      {isCpa && hasUnlockedSeries && (
        <CpaOverviewWidgets
          examData={examData}
          onOpenCpaSuite={(sub) => onOpenCpaSuite?.(sub)}
          onDownloadReport={() => onDownloadCpaReport?.()}
          isDownloadingReport={isDownloadingCpaReport}
        />
      )}

      {!isCpa && hasUnlockedSeries && (
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Mock Papers */}
        <div className="bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs transition-colors flex flex-col">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 relative overflow-hidden">
            <div className="flex items-center gap-3 min-w-0 relative z-10">
              <div className="relative w-10 h-10 rounded-[12px] overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0">
                <Image
                  src="/about_cbt_engine.png"
                  alt="CBT Mock Paper"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#142B50] dark:text-white truncate">
                    Mock Papers
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#164A83] dark:text-sky-300 text-[9px] font-extrabold uppercase tracking-wider">
                    CBT Mode
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Timed full-syllabus exam simulation
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("mocks")}
              className="relative z-10 text-xs font-extrabold text-[#164A83] dark:text-sky-300 hover:text-[#FF7014] flex items-center gap-1 shrink-0 transition-colors"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 flex-1">
            {examData.mockPapers.slice(0, 3).map((paper, i) => (
              <div
                key={paper.id}
                className="flex items-center justify-between gap-3 px-5 py-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-xs sm:text-[13px] font-extrabold text-[#142B50] dark:text-white truncate">
                      {paper.title}
                    </p>
                    <span
                      className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                        paper.badge === "Premium"
                          ? "bg-[#FF7014]/12 text-[#FF7014] border border-[#FF7014]/25"
                          : "bg-slate-100 text-[#164A83] dark:bg-slate-800 dark:text-sky-300 border border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      {paper.badge || "Standard"}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    {paper.questions} Questions &bull; {paper.duration}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartTest(paper.id)}
                  className={`text-xs font-extrabold px-3.5 py-2 rounded-[10px] flex items-center gap-1 shrink-0 transition-colors ${
                    i === 0
                      ? "bg-[#FF7014] hover:bg-[#E8600A] text-white"
                      : "bg-[#F4F8FD] dark:bg-slate-800 text-[#142B50] dark:text-white hover:bg-[#142B50] hover:text-white"
                  }`}
                >
                  Start <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Chapter Practice */}
        <div className="bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs transition-colors flex flex-col">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 mb-3.5 relative z-10">
              <div className="flex items-center gap-3">
                <GlassIcon3D icon={BookOpenCheck} variant="orange" size="sm" />
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#142B50] dark:text-white">
                    Chapter Practice
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Pick a subject &amp; strengthen weak topics
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectTab("chapterwise")}
                className="text-xs font-extrabold text-[#FF7014] hover:underline flex items-center gap-1 shrink-0"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div
              className="relative z-10 flex items-center gap-2 overflow-x-auto flex-nowrap"
              style={{ scrollbarWidth: "none" }}
            >
              {examData.subjects.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setActiveSubject(sub)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    activeSubject === sub
                      ? "bg-[#FF7014] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-[#142B50] dark:text-slate-300 hover:bg-slate-200/70"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 flex-1">
            {currentChapters.slice(0, 4).map((ch, i) => (
              <button
                key={i}
                type="button"
                onClick={() =>
                  router.push(`/series/${primarySeriesId}/ai-generator`)
                }
                className="w-full text-left flex items-center justify-between px-5 py-3.5 hover:bg-slate-50/80 dark:hover:bg-slate-800/60 group transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1 mr-2">
                  <span className="w-6 h-6 rounded-[8px] bg-[#142B50] dark:bg-sky-500/20 text-white dark:text-sky-300 text-[10px] font-extrabold flex items-center justify-center shrink-0 group-hover:bg-[#FF7014] transition-colors">
                    {i + 1}
                  </span>
                  <p className="text-xs sm:text-[13px] font-bold text-[#142B50] dark:text-slate-200 group-hover:text-[#FF7014] truncate transition-colors">
                    {ch.name}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold">
                    {ch.questionsCount} Qs
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF7014] group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ── 5. BOTTOM ROW: TIMELINE + AI STUDIO ────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Recent Activity Timeline */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <GlassIcon3D icon={Clock} variant="indigo" size="sm" />
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#142B50] dark:text-white">
                  Recent Activity
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Your latest mock attempts &amp; practice activity
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("perf")}
              className="text-xs font-extrabold text-[#164A83] dark:text-sky-300 hover:text-[#FF7014] transition-colors shrink-0"
            >
              View Results →
            </button>
          </div>

          <div className="relative pl-5 space-y-3.5 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-200 dark:before:bg-slate-800">
            {recentActivityItems.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={item.fn}
                className="relative w-full text-left flex items-center justify-between gap-3 p-3.5 rounded-[14px] bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-700/70 hover:border-[#164A83]/40 transition-colors group"
              >
                <span
                  className={`absolute -left-[21px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${item.dotColor} ring-4 ring-white dark:ring-[#0D1829]`}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-xs sm:text-[13px] font-extrabold text-[#142B50] dark:text-white truncate">
                      {item.title}
                    </p>
                    <span
                      className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${item.badgeStyle}`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {item.sub}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF7014] shrink-0 transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* AI Paper Builder — Clean Navy Card */}
        <div className="lg:col-span-5 relative bg-[#142B50] rounded-[18px] border border-slate-700/40 p-6 text-white flex flex-col justify-between gap-5 overflow-hidden shadow-xs">
          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#FF9B57]">
                <Sparkles className="w-3.5 h-3.5" />
                AI Paper Builder
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FF7014] text-white text-[10px] font-extrabold">
                Custom Test
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
              Create Your Own Practice Paper
            </h3>
            <p className="text-xs text-sky-100/85 leading-relaxed max-w-sm">
              Pick exact {isCpa ? "AICPA blueprint units" : "chapters"}, difficulty, and question count to focus only on the topics you need.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (!hasUnlockedSeries || !primarySeriesId) {
                router.push("/pricing");
              } else {
                router.push(`/series/${primarySeriesId}/ai-generator`);
              }
            }}
            className="relative z-10 w-full bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs sm:text-[13px] font-extrabold px-5 py-3 rounded-[12px] flex items-center justify-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            {hasUnlockedSeries ? "Generate Custom Paper" : "Unlock Elite for AI Builder"}{" "}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
