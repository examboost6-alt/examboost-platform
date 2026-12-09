"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  FileText,
  Layers,
  Sparkles,
  BarChart3,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Atom,
  FlaskConical,
  BookOpen,
  Play,
  CheckCircle2,
  CheckSquare,
  GraduationCap,
  ShoppingBag,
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
  onOpenExamDropdown,
  examDropOpen,
  onSelectExam,
  availableExams,
}: OverviewTabProps) {
  const router = useRouter();
  const [activeSubject, setActiveSubject] = useState<string>(
    examData.subjects[0] || "Physics"
  );

  React.useEffect(() => {
    if (examData.subjects.length > 0 && !examData.subjects.includes(activeSubject)) {
      setActiveSubject(examData.subjects[0]);
    }
  }, [examData, activeSubject]);

  const currentChapters = examData.chapters[activeSubject] || [];

  // Metrics for the 4 dashboard stat boxes
  const completedMocksCount =
    examData.mockPapers.filter((m) => m.status === "completed").length ||
    examData.stats.testsTaken ||
    3;

  const totalMockCount = examData.stats.totalTests || 8;
  const nextMockIndex = completedMocksCount + 1;
  const nextMockItem =
    [...examData.mockPapers]
      .filter((m) => m.status !== "completed")
      .sort((a, b) => (a.testNumber || 0) - (b.testNumber || 0))[0] ||
    examData.nextMock;

  const seriesProgressPercent = Math.min(
    100,
    Math.round((completedMocksCount / totalMockCount) * 100)
  );

  const totalChaptersCount =
    Object.values(examData.chapters).reduce(
      (acc, arr) => acc + arr.length,
      0
    ) || 48;

  const totalQuestionsCount =
    Object.values(examData.chapters).reduce(
      (acc, arr) => acc + arr.reduce((sum, ch) => sum + ch.questionsCount, 0),
      0
    ) || 120;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_310px] 2xl:grid-cols-[1fr_330px] gap-6 items-start">
      {/* ── LEFT / MAIN CONTENT ─────────────────────────────────── */}
      <div className="space-y-6">
        {/* 1. Hero Banner matching exact uploaded reference */}
        <div className="relative rounded-2xl overflow-hidden border border-blue-100/80 bg-[#E8F2FF] min-h-[195px] sm:min-h-[220px] h-auto flex items-center px-5 sm:px-8 py-5 shadow-xs">
          {/* Background image & gradient overlay */}
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src="/studentdashboardbanner.png"
              alt="Student preparing for exam"
              fill
              priority
              className="object-cover object-bottom"
            />
            {/* Smooth left-to-right fade gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#EBF3FF] via-[#EBF3FF]/90 via-38% to-transparent" />
          </div>

          {/* Banner text content */}
          <div className="relative z-10 max-w-sm sm:max-w-md space-y-2">
            <p className="text-xs sm:text-[13px] font-semibold text-[#2563EB] tracking-wide">
              Welcome back,
            </p>
            <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
              {student.name}
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-normal">
              Your preparation for{" "}
              <strong className="text-slate-900 font-bold">
                {student.targetExam}
              </strong>{" "}
              is on track. Keep going!
            </p>

            {/* Target Exam selector dropdown pill */}
            <div className="relative pt-1">
              <button
                onClick={onOpenExamDropdown}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 hover:border-blue-300 transition-all shadow-2xs"
              >
                <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                <span>{student.targetExam}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {examDropOpen && (
                <div className="absolute top-10 left-0 z-30 bg-white rounded-xl shadow-xl border border-slate-200/90 p-1.5 w-56 space-y-0.5 animate-in fade-in duration-150">
                  <p className="text-[10px] uppercase font-bold text-slate-400 px-3 py-1.5 tracking-wider">
                    Select Target Exam
                  </p>
                  {availableExams.map((ex) => (
                    <button
                      key={ex}
                      onClick={() => onSelectExam(ex)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center justify-between ${student.targetExam === ex
                        ? "bg-blue-50 text-blue-600 font-bold"
                        : "text-slate-700 hover:bg-slate-50"
                        }`}
                    >
                      <span>{ex}</span>
                      {student.targetExam === ex && (
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Decorative script clearly in sky above student */}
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

        {/* 2. Four Student Action / Status Cards */}
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-3.5">

          {/* ── Card 1: Next Mock Paper ────────────────────────── */}
          <div className="relative bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-2 min-h-[164px] h-auto shadow-xs hover:shadow-sm hover:border-slate-300 transition-all group">
            {/* Top: icon + label */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-[#2563EB]" strokeWidth={2} />
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wide uppercase">Next Mock</span>
            </div>

            {/* Middle: main metric */}
            <div className="flex-1 flex flex-col justify-center">
              <p className="text-[13px] font-bold text-slate-900 leading-snug line-clamp-1">
                {nextMockItem.title || "JEE Main Full Mock 04"}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
                {nextMockItem.duration || "180 Mins"} · {typeof nextMockItem.questions === "number" ? `${nextMockItem.questions} Qs` : "75 Qs"}
              </p>
            </div>

            {/* Bottom: CTA */}
            <button
              onClick={() => onStartTest(nextMockItem.id || "mock-eng-1-test-4")}
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[11px] font-bold py-2 rounded-xl flex items-center justify-center gap-1.5 transition-all"
            >
              Start Now <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
            </button>
          </div>

          {/* ── Card 2: My Test Series ─────────────────────────── */}
          <div className="relative bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-2 min-h-[164px] h-auto shadow-xs hover:shadow-sm hover:border-slate-300 transition-all">
            {/* Top: icon + label */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] flex items-center justify-center shrink-0">
                <CheckSquare className="w-4 h-4 text-[#4F46E5]" strokeWidth={2} />
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wide uppercase">Test Series</span>
            </div>

            {/* Middle: main metric */}
            <div className="flex-1 flex flex-col justify-center">
              <p className="text-[13px] font-bold text-slate-900 leading-snug line-clamp-1">{student.targetExam}</p>
              <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{completedMocksCount} of {totalMockCount} completed</p>
            </div>

            {/* Bottom: progress bar */}
            <div className="flex items-center gap-2.5">
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#4F46E5] rounded-full transition-all duration-700"
                  style={{ width: `${seriesProgressPercent}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-slate-700 w-7 text-right">{seriesProgressPercent}%</span>
            </div>
          </div>

          {/* ── Card 3: Mock Papers Attended ───────────────────── */}
          <div className="relative bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-2 min-h-[164px] h-auto shadow-xs hover:shadow-sm hover:border-slate-300 transition-all">
            {/* Top: icon + label */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#FFF7ED] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-[#EA580C]" strokeWidth={2} />
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wide uppercase">Mock Papers</span>
            </div>

            {/* Middle: big number */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-baseline gap-1">
                <span className="text-[32px] font-black text-slate-900 leading-none">{completedMocksCount}</span>
                <span className="text-[12px] font-semibold text-slate-400">/ {totalMockCount}</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5 font-medium">attended</p>
            </div>

            {/* Bottom: progress bar */}
            <div className="flex items-center gap-2.5">
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#EA580C] rounded-full transition-all duration-700"
                  style={{ width: `${seriesProgressPercent}%` }}
                />
              </div>
              <span className="text-[11px] font-bold text-slate-700 w-7 text-right">{seriesProgressPercent}%</span>
            </div>
          </div>

          {/* ── Card 4: Chapter Practice ───────────────────────── */}
          <div className="relative bg-white rounded-2xl border border-slate-200 p-4 flex flex-col gap-2 min-h-[164px] h-auto shadow-xs hover:shadow-sm hover:border-slate-300 transition-all">
            {/* Top: icon + label */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#ECFDF5] flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4 text-[#059669]" strokeWidth={2} />
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wide uppercase">Chapter Practice</span>
            </div>

            {/* Middle: big number */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-baseline gap-1">
                <span className="text-[32px] font-black text-slate-900 leading-none">48</span>
                <span className="text-[12px] font-semibold text-slate-400">papers</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5 font-medium">Physics · Chem · Math</p>
            </div>

            {/* Bottom: status */}
            <div className="flex items-center gap-2.5">
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#059669] rounded-full w-full" />
              </div>
              <span className="text-[11px] font-bold text-[#059669] whitespace-nowrap">100%</span>
            </div>
          </div>

        </div>

        {/* 3. My Test Series Carousel / Grid */}
        <div>
          <div className="flex items-baseline justify-between mb-3.5">
            <div>
              <h3 className="text-sm font-bold text-slate-900">My Test Series</h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Access your purchased test series and track your progress
              </p>
            </div>
            <button
              onClick={() => onSelectTab("series")}
              className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-0.5 shrink-0 ml-4 transition-colors"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="relative">
            {/* Left carousel navigation button */}
            <button
              onClick={() => onSelectTab("series")}
              className="hidden xl:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white border border-slate-200 shadow-sm items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-300 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3 gap-4">
              {/* Card 1: Main Series */}
              <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden hover:shadow-md transition-all flex flex-col group shadow-xs">
                <div className="bg-gradient-to-r from-[#0C2456] to-[#1A4594] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm">
                      <Atom className="w-4 h-4 text-white" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-white leading-none">
                        JEE
                      </p>
                      <p className="text-[10px] text-blue-200 mt-0.5">
                        Main 2027
                      </p>
                    </div>
                  </div>
                  <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-slate-900">
                    Premium
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-3 flex-1">
                  <div>
                    <p className="text-xs font-bold text-slate-900">JEE Main 2027</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      8 Mock Tests · 8 Chapterwise Tests
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className="text-slate-500">2 / 8 completed</span>
                      <span className="font-bold text-slate-700">25%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-1/4 h-full bg-blue-600 rounded-full" />
                    </div>
                  </div>
                  <button
                    onClick={() => onStartTest(examData.mockPapers[0]?.id)}
                    className="mt-auto w-full py-2 border border-blue-600 text-blue-600 rounded-xl text-xs font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-1"
                  >
                    Continue <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Card 2: Advanced Series */}
              <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden hover:shadow-md transition-all flex flex-col group shadow-xs">
                <div className="bg-gradient-to-r from-[#16184A] to-[#232572] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm">
                      <Atom className="w-4 h-4 text-white" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-white leading-none">
                        JEE
                      </p>
                      <p className="text-[10px] text-indigo-300 mt-0.5">
                        Advanced 2027
                      </p>
                    </div>
                  </div>
                  <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-slate-700/80 text-slate-300 border border-slate-600">
                    Not Started
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-3 flex-1">
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      JEE Advanced 2027
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      20 Mock Tests · 8 Chapterwise Tests
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className="text-slate-500">0 / 20 completed</span>
                      <span className="font-bold text-slate-700">0%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-0 h-full bg-indigo-600 rounded-full" />
                    </div>
                  </div>
                  <button
                    onClick={() => onStartTest(examData.mockPapers[0]?.id)}
                    className="mt-auto w-full py-2 border border-slate-300 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors flex items-center justify-center gap-1"
                  >
                    Start Now <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Card 3: Subject Chapter Practice */}
              <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden hover:shadow-md transition-all flex flex-col group shadow-xs">
                <div className="bg-gradient-to-r from-[#084A36] to-[#116A50] p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm">
                      <FlaskConical className="w-4 h-4 text-white" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-white leading-none">
                        Chemistry
                      </p>
                      <p className="text-[10px] text-emerald-200 mt-0.5">
                        Chapter-wise Practice
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-4 flex flex-col gap-3 flex-1">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Chemistry</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      12 Chapters · 120 Questions
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-[10px] mb-1">
                      <span className="text-slate-500">8 / 12 completed</span>
                      <span className="font-bold text-slate-700">67%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="w-2/3 h-full bg-emerald-500 rounded-full" />
                    </div>
                  </div>
                  <button
                    onClick={() => onSelectTab("chapterwise")}
                    className="mt-auto w-full py-2 border border-slate-300 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors flex items-center justify-center gap-1"
                  >
                    Continue <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right carousel navigation button */}
            <button
              onClick={() => onSelectTab("series")}
              className="hidden xl:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white border border-slate-200 shadow-sm items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-300 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4. Mock Papers + Chapter Practice split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Mock Papers Column */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-start gap-2">
                <GlassIcon3D icon={FileText} variant="blue" size="sm" />
                <div>
                  <p className="text-xs font-bold text-slate-900">Mock Papers</p>
                  <p className="text-[10px] text-slate-500">
                    Full length mock tests to boost your score
                  </p>
                </div>
              </div>
              <button
                onClick={() => onSelectTab("mocks")}
                className="text-[11px] font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-0.5 shrink-0 ml-3 transition-colors"
              >
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden divide-y divide-slate-100 shadow-xs">
              {[
                {
                  label: "JEE Main Full Mock 05",
                  badge: "Premium",
                  badgeColor: "bg-amber-100 text-amber-700",
                  testId: "mock-eng-1-test-5",
                },
                {
                  label: "JEE Main Full Mock 04",
                  badge: "Standard",
                  badgeColor: "bg-blue-50 text-blue-700",
                  testId: "mock-eng-1-test-4",
                },
                {
                  label: "JEE Main Full Mock 03",
                  badge: "Standard",
                  badgeColor: "bg-blue-50 text-blue-700",
                  testId: "mock-eng-1-test-3",
                },
              ].map(({ label, badge, badgeColor, testId }, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-4 py-3 hover:bg-slate-50/80 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1 mr-3">
                    <GlassIcon3D
                      icon={FileText}
                      variant="blue"
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {label}
                        </p>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${badgeColor} shrink-0`}
                        >
                          {badge}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        180 Questions · 180 Minutes
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onStartTest(testId)}
                    className={`text-[11px] font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 shrink-0 transition-colors ${i === 0
                      ? "bg-[#104E9E] hover:bg-[#0C3F82] text-white shadow-xs"
                      : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                  >
                    Start Test <ArrowRight className="w-3 h-3" />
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
                    Choose subject and chapter to start practicing
                  </p>
                </div>
              </div>
              <button
                onClick={() => onSelectTab("chapterwise")}
                className="text-[11px] font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-0.5 shrink-0 ml-3 transition-colors"
              >
                View All <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs">
              {/* Subject pill tabs */}
              <div className="flex items-center gap-2 px-4 pt-3 pb-2.5 border-b border-slate-100 overflow-x-auto flex-nowrap no-scrollbar">
                {["Physics", "Chemistry", "Mathematics"].map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setActiveSubject(sub)}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${activeSubject === sub
                      ? "bg-[#104E9E] text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {/* Chapter rows */}
              <div className="divide-y divide-slate-100">
                {currentChapters.slice(0, 4).map((ch, i) => (
                  <div
                    key={i}
                    onClick={() =>
                      router.push(
                        `/series/${examData.series[0]?.id || "mock-eng-1"}/ai-generator`
                      )
                    }
                    className="flex items-center justify-between px-4 py-2.5 hover:bg-blue-50/50 cursor-pointer group transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0 flex-1 mr-2">
                      <div className="w-3.5 h-3.5 rounded-full border-[1.5px] border-blue-600 flex items-center justify-center shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                      </div>
                      <p className="text-[11px] sm:text-xs font-medium text-slate-800 group-hover:text-blue-700 transition-colors">
                        {ch.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 shrink-0">
                      <span>{ch.questionsCount} Questions</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 5. Bottom AI Practice Paper Banner */}
        <div className="relative bg-[#EEF4FF] border border-[#C7DEFE] rounded-2xl px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 overflow-hidden shadow-xs">
          <div className="flex items-center gap-3.5 z-10">
            <GlassIcon3D icon={FileText} variant="blue" size="lg" />
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                Create Your Own Practice Paper
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5 max-w-sm leading-relaxed">
                Use AI to generate custom test papers based on your preferred
                topics, difficulty level and number of questions.
              </p>
            </div>
          </div>

          {/* Decorative blue squiggle wave from screenshot */}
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
            onClick={() =>
              router.push(
                `/series/${examData.series[0]?.id || "mock-eng-1"}/ai-generator`
              )
            }
            className="bg-[#0C2456] hover:bg-[#071638] text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors z-10 shrink-0 shadow-sm"
          >
            Generate Now <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ── RIGHT COLUMN (STUDENT ACTIONS & ACTIVITY) ─────────────── */}
      <div className="space-y-6">
        {/* Quick Actions */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-3">Quick Actions</h3>
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden divide-y divide-slate-100 shadow-xs">
            {[
              {
                label: "Start Full Mock",
                sub: "Take a complete mock test",
                icon: ShoppingBag,
                v: "orange" as const,
                fn: () => onStartTest(examData.nextMock.id),
              },
              {
                label: "Chapter Practice",
                sub: "Subject & chapter wise practice",
                icon: Layers,
                v: "blue" as const,
                fn: () => onSelectTab("chapterwise"),
              },
              {
                label: "AI Paper Generator",
                sub: "Create custom papers",
                icon: Sparkles,
                v: "purple" as const,
                fn: () =>
                  router.push(
                    `/series/${examData.series[0]?.id || "mock-eng-1"}/ai-generator`
                  ),
              },
              {
                label: "View Results",
                sub: "Check your performance",
                icon: BarChart3,
                v: "emerald" as const,
                fn: () => onSelectTab("perf"),
              },
            ].map(({ label, sub, icon, v, fn }, i) => (
              <div
                key={i}
                onClick={fn}
                className="flex items-center justify-between px-4 py-3 hover:bg-slate-50 cursor-pointer group transition-colors"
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
              </div>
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
              Pick up from where you left off
            </p>
          </div>

          <div
            onClick={() => onStartTest("mock-eng-1-test-4")}
            className="bg-white rounded-2xl border border-slate-200/90 p-4 hover:border-blue-300 hover:shadow-md cursor-pointer group transition-all shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <GlassIcon3D icon={BookOpen} variant="blue" size="md" />
                <div>
                  <p className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    JEE Main Full Mock 04
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Physics · Section 1
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
            </div>
            <div className="mt-3.5 space-y-1">
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-[30%] h-full bg-blue-600 rounded-full" />
              </div>
              <p className="text-[10px] text-slate-400">6 / 20 Questions</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
            <button
              onClick={() => onSelectTab("perf")}
              className="text-[11px] font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-0.5 transition-colors"
            >
              View All <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden divide-y divide-slate-100 shadow-xs">
            {[
              {
                icon: FileText,
                v: "blue" as const,
                title: "JEE Main Full Mock 04",
                sub: "Started · 08 Apr 2025 · Physics",
              },
              {
                icon: CheckCircle2,
                v: "emerald" as const,
                title: "Chapter Practice - Kinematics",
                sub: "Completed · 08 Apr 2025",
              },
              {
                icon: FileText,
                v: "orange" as const,
                title: "JEE Main Full Mock 03",
                sub: "Completed · 05 Apr 2025",
              },
              {
                icon: Sparkles,
                v: "purple" as const,
                title: "AI Paper Generated",
                sub: "Created · 03 Apr 2025",
              },
            ].map(({ icon, v, title, sub }, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3">
                <GlassIcon3D icon={icon} variant={v} size="sm" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {title}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
