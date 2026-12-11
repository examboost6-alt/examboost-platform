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
}

export default function OverviewTab({
  examData,
  student,
  onStartTest,
  onSelectTab,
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

  const currentChapters = examData.chapters[activeSubject] || [];

  const completedMocksCount =
    examData.mockPapers.filter((m) => m.status === "completed").length ||
    examData.stats.testsTaken ||
    2;

  const totalMockCount =
    examData.stats.totalTests || examData.mockPapers.length || 8;

  const nextMockItem =
    [...examData.mockPapers]
      .filter((m) => m.status !== "completed")
      .sort((a, b) => (a.testNumber || 0) - (b.testNumber || 0))[0] ||
    examData.nextMock;

  const seriesProgressPercent = Math.min(
    100,
    Math.round((completedMocksCount / Math.max(1, totalMockCount)) * 100)
  );

  const totalChaptersCount =
    Object.values(examData.chapters).reduce(
      (acc, arr) => acc + arr.length,
      0
    ) || 24;

  const subjectSummaryLabel =
    examData.subjects.slice(0, 3).join(" · ") || "All Subjects";

  const firstSeries = examData.series[0];
  const primarySeriesId = firstSeries?.id || "mock-eng-1";

  const getSeriesArtwork = (idx: number) => {
    const examLower = student.targetExam.toLowerCase();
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

  const recentActivityItems = [
    {
      dotColor: "bg-[#FF7014] shadow-[0_0_10px_rgba(255,112,20,0.75)]",
      badge: "Ready",
      badgeStyle:
        "bg-[#FF7014]/12 text-[#E8600A] dark:bg-[#FF7014]/25 dark:text-orange-300 border border-[#FF7014]/25",
      title: nextMockItem.title || `${examData.shortName} Mock Test`,
      sub: `Next scheduled paper · ${nextMockItem.duration || "180 Mins"}`,
      fn: () => onStartTest(nextMockItem.id),
    },
    {
      dotColor: "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.7)]",
      badge: `${examData.stats.accuracy}% Accuracy`,
      badgeStyle:
        "bg-emerald-500/12 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-500/25",
      title:
        examData.mockPapers.find((m) => m.status === "completed")?.title ||
        `${examData.shortName} Diagnostic Test`,
      sub: `Completed · ${examData.stats.percentile} percentile`,
      fn: () => onSelectTab("perf"),
    },
    {
      dotColor: "bg-[#2563EB] shadow-[0_0_10px_rgba(37,99,235,0.7)]",
      badge: "Drill",
      badgeStyle:
        "bg-sky-500/12 text-[#164A83] dark:bg-sky-500/20 dark:text-sky-300 border border-sky-500/25",
      title: `${currentChapters[0]?.name || examData.subjects[0] || "Core Topic"}`,
      sub: `Topic practice · ${examData.shortName}`,
      fn: () => onSelectTab("chapterwise"),
    },
  ];

  const seriesIcons = [Flame, Award, Compass];

  return (
    <div className="space-y-8 min-w-0">
      {/* ── 1. CLEAN LUMINOUS HERO STAGE (Real Brand Glow, Zero AI Pastel Haze) ── */}
      <section className="relative rounded-[24px] overflow-hidden border border-slate-200/90 dark:border-sky-500/20 bg-white dark:bg-[#0B172A] px-6 sm:px-9 pt-7 pb-7 md:pb-0 shadow-[0_18px_48px_-20px_rgba(22,74,131,0.18)]">
        {/* Crisp luminous ambient glows (Sapphire + Radiant Orange) */}
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-12 w-72 h-72 rounded-full bg-sky-400/20 dark:bg-sky-500/20 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute right-44 bottom-0 w-56 h-40 rounded-full bg-[#FF7014]/15 dark:bg-[#FF7014]/20 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1.25fr_0.95fr] gap-6 items-center">
          {/* Left Copy + Glowing Primary CTA */}
          <div className="space-y-4 md:pb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F8FD] dark:bg-sky-500/15 border border-sky-500/20 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold tracking-[0.14em] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FF7014] shadow-[0_0_8px_#FF7014]" />
              {student.targetExam} Workspace
            </div>

            <h1 className="text-2xl sm:text-[2.1rem] font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-tight">
              Welcome back,{" "}
              <span className="text-[#FF7014] drop-shadow-[0_2px_10px_rgba(255,112,20,0.22)]">
                {student.name}
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-md">
              Launch your next{" "}
              <strong className="text-[#142B50] dark:text-white">
                {examData.shortName}
              </strong>{" "}
              mock exam or sharpen weak chapters with timed CBT drills.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartTest(nextMockItem.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] bg-gradient-to-r from-[#FF7E29] to-[#FF6200] hover:from-[#FF7014] hover:to-[#E85800] text-white text-xs sm:text-[13px] font-extrabold shadow-[0_10px_28px_-6px_rgba(255,112,20,0.68)] transition-all hover:-translate-y-0.5"
              >
                <Zap className="w-4 h-4 fill-white" />
                Resume: {nextMockItem.title || "Next Mock"}
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onSelectTab("mocks")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[12px] bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#142B50] dark:text-slate-200 text-xs sm:text-[13px] font-bold transition-colors"
              >
                All Mock Papers
              </button>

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

          {/* Right Clean Student Cutout + Luminous Halo Backdrop */}
          <div className="hidden md:flex relative items-end justify-center pt-2 min-h-[225px]">
            <div className="absolute inset-x-8 bottom-0 top-6 rounded-t-[130px] bg-gradient-to-b from-sky-100/70 via-sky-50/40 to-transparent dark:from-sky-500/20 dark:to-transparent border-t border-x border-sky-200/60 dark:border-sky-400/20" />

            <div
              className="absolute right-2 top-3 z-20 bg-white dark:bg-slate-900 border border-amber-300/80 dark:border-amber-400/35 px-3 py-1.5 rounded-full shadow-[0_8px_20px_-6px_rgba(245,158,11,0.35)] pointer-events-none select-none"
              aria-hidden="true"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF7014] shadow-[0_0_8px_#FF7014]" />
                <span className="text-[11px] font-extrabold text-[#142B50] dark:text-white tracking-tight">
                  {examData.stats.percentile}%ile Pace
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
              className="relative z-10 w-[235px] lg:w-[255px] h-auto object-contain drop-shadow-[0_14px_24px_rgba(20,43,80,0.14)]"
            />
          </div>
        </div>
      </section>

      {/* ── 2. FOUR CRISP KPI CARDS WITH LUMINOUS GLOW HALOS & GLOWING ICONS ──── */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Card 1: Up Next — Crisp White + Radiant Orange Corner Glow */}
        <div
          onClick={() => onStartTest(nextMockItem.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onStartTest(nextMockItem.id);
          }}
          className="group relative cursor-pointer bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200/90 dark:border-slate-800 hover:border-[#FF7014]/55 p-5 flex flex-col justify-between gap-4 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_14px_34px_-10px_rgba(255,112,20,0.28)] hover:-translate-y-0.5 transition-all overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-[#FF7014]/15 blur-2xl pointer-events-none group-hover:bg-[#FF7014]/25 transition-colors"
          />
          <div className="flex items-center justify-between gap-2 relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-slate-500 dark:text-slate-400 tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014] shadow-[0_0_8px_#FF7014]" />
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

        {/* Card 2: Series Progress — Crisp White + Electric Blue Glow */}
        <div
          onClick={() => onSelectTab("series")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onSelectTab("series");
          }}
          className="group relative cursor-pointer bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200/90 dark:border-slate-800 hover:border-blue-500/50 p-5 flex flex-col justify-between gap-4 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_14px_34px_-10px_rgba(37,99,235,0.25)] hover:-translate-y-0.5 transition-all overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-blue-500/15 blur-2xl pointer-events-none group-hover:bg-blue-500/25 transition-colors"
          />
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
                className="h-full bg-gradient-to-r from-[#2563EB] to-[#38BDF8] rounded-full shadow-[0_0_10px_rgba(56,189,248,0.6)] transition-all duration-700"
                style={{ width: `${seriesProgressPercent}%` }}
              />
            </div>
            <span className="text-xs font-extrabold text-[#2563EB] dark:text-sky-300">
              {seriesProgressPercent}%
            </span>
          </div>
        </div>

        {/* Card 3: Live Accuracy — Signature Deep Radiant Navy Card */}
        <div
          onClick={() => onSelectTab("perf")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onSelectTab("perf");
          }}
          className="group relative cursor-pointer bg-gradient-to-br from-[#0F2347] via-[#142B50] to-[#1D4ED8] rounded-[18px] border border-sky-400/30 p-5 flex flex-col justify-between gap-4 text-white shadow-[0_16px_36px_-12px_rgba(29,78,216,0.5)] hover:shadow-[0_20px_42px_-10px_rgba(37,99,235,0.62)] hover:-translate-y-0.5 transition-all overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-cyan-400/25 blur-2xl pointer-events-none"
          />
          <div className="flex items-center justify-between gap-2 relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold text-sky-200 tracking-wider uppercase">
              <TrendingUp className="w-3.5 h-3.5 text-[#FF8F42]" />
              Accuracy
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white/15 border border-white/20 text-[10px] font-extrabold text-white shadow-[0_0_12px_rgba(56,189,248,0.4)]">
              Live
            </span>
          </div>

          <div className="relative z-10">
            <p className="text-2xl sm:text-[30px] font-black text-white leading-none">
              {examData.stats.accuracy}%
            </p>
            <p className="text-xs text-sky-200 mt-1.5 font-medium">
              {examData.stats.percentile} percentile rank
            </p>
          </div>

          <span className="relative z-10 inline-flex items-center gap-1 text-xs font-extrabold text-[#FF9B57] group-hover:translate-x-0.5 transition-transform">
            View Analytics <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Card 4: Chapter Drills — Crisp White + Radiant Emerald Glow */}
        <div
          onClick={() => onSelectTab("chapterwise")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onSelectTab("chapterwise");
          }}
          className="group relative cursor-pointer bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/50 p-5 flex flex-col justify-between gap-4 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.12)] hover:shadow-[0_14px_34px_-10px_rgba(16,185,129,0.26)] hover:-translate-y-0.5 transition-all overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-emerald-400/15 blur-2xl pointer-events-none group-hover:bg-emerald-400/25 transition-colors"
          />
          <div className="flex items-center justify-between gap-2 relative z-10">
            <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 tracking-wider uppercase">
              Chapter Drills
            </span>
            <GlassIcon3D icon={BookOpenCheck} variant="emerald" size="sm" />
          </div>

          <div className="relative z-10">
            <p className="text-2xl sm:text-[28px] font-black text-[#142B50] dark:text-white leading-none">
              {totalChaptersCount}
              <span className="text-sm font-bold text-slate-400 dark:text-slate-500 ml-1">
                topics
              </span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-medium truncate">
              {subjectSummaryLabel}
            </p>
          </div>

          <span className="relative z-10 inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
            Open Practice <ChevronRight className="w-3.5 h-3.5" />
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

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {examData.series.slice(0, 3).map((ser, idx) => {
            const PackIcon = seriesIcons[idx % seriesIcons.length];
            return (
              <div
                key={ser.id}
                className="bg-white dark:bg-[#0D1829] rounded-[20px] border border-slate-200/90 dark:border-slate-800 hover:border-blue-500/40 overflow-hidden shadow-[0_8px_24px_-14px_rgba(15,23,42,0.1)] hover:shadow-[0_18px_38px_-14px_rgba(37,99,235,0.22)] transition-all flex flex-col justify-between group"
              >
                <div className="relative h-28 bg-[#142B50] overflow-hidden">
                  <Image
                    src={getSeriesArtwork(idx)}
                    alt={ser.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E3A] via-[#142B50]/50 to-transparent" />

                  <div className="relative z-10 h-full p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 text-white text-[10px] font-extrabold uppercase tracking-wider">
                        <PackIcon className="w-3 h-3 text-[#FF9B57]" />
                        {examData.shortName}
                      </span>
                      <span
                        className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shrink-0 ${
                          ser.isPremium
                            ? "bg-[#FF7014] text-white shadow-[0_0_12px_rgba(255,112,20,0.65)]"
                            : "bg-emerald-400 text-[#0B251C] shadow-[0_0_12px_rgba(52,211,153,0.55)]"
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
                          className="h-full bg-gradient-to-r from-[#FF7014] to-[#FF9B57] rounded-full shadow-[0_0_10px_rgba(255,112,20,0.5)] transition-all duration-500"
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
      </section>

      {/* ── 4. PRACTICE HUB SPLIT (Clean Studio White + Glowing Blue / Orange Headers) ── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Mock Papers */}
        <div className="bg-white dark:bg-[#0D1829] rounded-[20px] border border-slate-200/90 dark:border-slate-800 hover:border-blue-500/35 overflow-hidden shadow-[0_8px_24px_-14px_rgba(15,23,42,0.1)] transition-all flex flex-col">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -left-6 -top-8 w-32 h-24 bg-sky-400/15 blur-2xl pointer-events-none"
            />
            <div className="flex items-center gap-3 min-w-0 relative z-10">
              <div className="relative w-10 h-10 rounded-[12px] overflow-hidden border border-sky-200 dark:border-sky-500/30 shadow-[0_4px_14px_-4px_rgba(37,99,235,0.35)] shrink-0">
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
                  <span className="px-2 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-[#2563EB] dark:text-sky-300 text-[9px] font-extrabold uppercase tracking-wider">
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
              className="relative z-10 text-xs font-extrabold text-[#2563EB] dark:text-sky-300 hover:text-[#FF7014] flex items-center gap-1 shrink-0 transition-colors"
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
                          : "bg-sky-500/10 text-[#2563EB] dark:text-sky-300 border border-sky-500/20"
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
                  className={`text-xs font-extrabold px-3.5 py-2 rounded-[10px] flex items-center gap-1 shrink-0 transition-all ${
                    i === 0
                      ? "bg-[#FF7014] hover:bg-[#E8600A] text-white shadow-[0_6px_18px_-4px_rgba(255,112,20,0.6)]"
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
        <div className="bg-white dark:bg-[#0D1829] rounded-[20px] border border-slate-200/90 dark:border-slate-800 hover:border-[#FF7014]/35 overflow-hidden shadow-[0_8px_24px_-14px_rgba(15,23,42,0.1)] transition-all flex flex-col">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -left-6 -top-8 w-32 h-24 bg-[#FF7014]/15 blur-2xl pointer-events-none"
            />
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
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                    activeSubject === sub
                      ? "bg-[#FF7014] text-white shadow-[0_6px_16px_-4px_rgba(255,112,20,0.55)]"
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

      {/* ── 5. BOTTOM ROW: GLOWING TIMELINE + RADIANT NAVY AI STUDIO ────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Recent Activity Timeline */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0D1829] rounded-[20px] border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.1)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <GlassIcon3D icon={Clock} variant="indigo" size="sm" />
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#142B50] dark:text-white">
                  Recent Activity
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Your latest mock attempts &amp; topic drills
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("perf")}
              className="text-xs font-extrabold text-[#2563EB] dark:text-sky-300 hover:text-[#FF7014] transition-colors shrink-0"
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
                className="relative w-full text-left flex items-center justify-between gap-3 p-3.5 rounded-[14px] bg-slate-50/70 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-700/70 hover:border-blue-500/35 hover:shadow-[0_6px_18px_-8px_rgba(37,99,235,0.2)] transition-all group"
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

        {/* AI Paper Builder — Rich Glowing Royal Navy Card */}
        <div className="lg:col-span-5 relative bg-gradient-to-br from-[#0B1933] via-[#142B50] to-[#1D4ED8] rounded-[20px] border border-sky-400/25 p-6 text-white flex flex-col justify-between gap-5 overflow-hidden shadow-[0_18px_40px_-14px_rgba(29,78,216,0.5)]">
          <div
            aria-hidden="true"
            className="absolute -right-10 -bottom-10 w-52 h-52 rounded-full bg-cyan-400/25 blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -left-10 -top-10 w-40 h-40 rounded-full bg-[#FF7014]/20 blur-3xl pointer-events-none"
          />

          <div className="absolute right-0 top-0 bottom-0 w-44 opacity-25 pointer-events-none">
            <Image
              src="/about_tech_engine.png"
              alt="AI Generator Engine"
              fill
              sizes="200px"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1933] via-[#142B50]/85 to-transparent pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#FF9B57]">
                <Sparkles className="w-3.5 h-3.5" />
                AI Paper Builder
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FF7014] text-white text-[10px] font-extrabold shadow-[0_0_14px_rgba(255,112,20,0.7)]">
                Custom Test
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
              Create Your Own Practice Paper
            </h3>
            <p className="text-xs text-sky-100/90 leading-relaxed max-w-sm">
              Pick exact chapters, difficulty, and question count to practice only the topics you need right now.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              router.push(`/series/${primarySeriesId}/ai-generator`)
            }
            className="relative z-10 w-full bg-gradient-to-r from-[#FF7E29] to-[#FF6200] hover:from-[#FF7014] hover:to-[#E85800] text-white text-xs sm:text-[13px] font-extrabold px-5 py-3 rounded-[12px] flex items-center justify-center gap-1.5 transition-all shadow-[0_10px_28px_-6px_rgba(255,112,20,0.75)]"
          >
            <Sparkles className="w-4 h-4" />
            Generate Custom Paper <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
