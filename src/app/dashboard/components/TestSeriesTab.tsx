"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  FileText,
  ArrowRight,
  RotateCcw,
  Search,
  Clock,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Award,
  CheckCircle2,
  X,
  Layers,
} from "lucide-react";
import { ExamData } from "../dashboardData";
import { useRouter } from "next/navigation";

interface TestSeriesTabProps {
  examData: ExamData;
  onStartTest: (testId?: string) => void;
}

type CpaTrack = "all" | "full" | "mcq" | "tbs" | "released";

function inferCpaPaperMeta(paper: ExamData["mockPapers"][number]): {
  track: Exclude<CpaTrack, "all">;
  trackLabel: string;
  section: string;
  cleanTitle: string;
  formatTag: string;
} {
  const n = paper.testNumber || 1;
  const upperTitle = paper.title.toUpperCase();
  const section =
    ["FAR", "AUD", "REG", "BAR", "ISC", "TCP"].find((s) =>
      upperTitle.includes(s)
    ) || "CPA";

  const cleanTitle = paper.title.replace(/^US CPA (Elite|Premium|Basic)\s*[—-]\s*/i, "");

  if (upperTitle.includes("RELEASED") || n >= 74) {
    return {
      track: "released",
      trackLabel: "AICPA Released",
      section,
      cleanTitle,
      formatTag: "Blueprint Benchmark",
    };
  }
  if (upperTitle.includes("TBS") || (n >= 54 && n <= 73)) {
    return {
      track: "tbs",
      trackLabel: "Exhibit TBS Suite",
      section,
      cleanTitle,
      formatTag: "Spreadsheet + Exhibits",
    };
  }
  if (upperTitle.includes("DRILL") || upperTitle.includes("MCQ") || (n >= 19 && n <= 53)) {
    return {
      track: "mcq",
      trackLabel: "MCQ Sprint Drill",
      section,
      cleanTitle,
      formatTag: "Timed Concept Drill",
    };
  }
  return {
    track: "full",
    trackLabel: "4-Hr Prometric Mock",
    section,
    cleanTitle,
    formatTag: "5 Testlets (50/50)",
  };
}

const SECTION_STYLE: Record<
  string,
  { badgeBg: string; softBg: string; sub: string }
> = {
  FAR: {
    badgeBg: "bg-[#142B50] text-white",
    softBg: "bg-[#E8F2FC] text-[#142B50]",
    sub: "Fin. Accounting",
  },
  AUD: {
    badgeBg: "bg-[#0F4C5C] text-white",
    softBg: "bg-[#E6F6F8] text-[#0F4C5C]",
    sub: "Auditing",
  },
  REG: {
    badgeBg: "bg-[#B45309] text-white",
    softBg: "bg-[#FFF1E6] text-[#9A3412]",
    sub: "Tax & Law",
  },
  BAR: {
    badgeBg: "bg-[#1D4ED8] text-white",
    softBg: "bg-[#EEF2FF] text-[#1E3A8A]",
    sub: "Analysis",
  },
  ISC: {
    badgeBg: "bg-[#047857] text-white",
    softBg: "bg-[#E7F8F0] text-[#065F46]",
    sub: "Info Systems",
  },
  TCP: {
    badgeBg: "bg-[#6D28D9] text-white",
    softBg: "bg-[#F3EEFF] text-[#4C1D95]",
    sub: "Tax Planning",
  },
  CPA: {
    badgeBg: "bg-[#142B50] text-white",
    softBg: "bg-[#E8F2FC] text-[#142B50]",
    sub: "US CPA",
  },
};

function TrackGraphic({
  kind,
  darkCard,
}: {
  kind: Exclude<CpaTrack, "all">;
  darkCard?: boolean;
}) {
  if (kind === "full") {
    return (
      <svg viewBox="0 0 118 38" className="w-24 h-8 shrink-0" aria-hidden="true">
        {[0, 23, 46, 69, 92].map((x, idx) => (
          <g key={x}>
            <rect
              x={x}
              y={5}
              width={18}
              height={26}
              rx={5}
              fill={idx < 2 ? (darkCard ? "#38BDF8" : "#142B50") : "#FF7014"}
            />
            <text
              x={x + 9}
              y={21}
              textAnchor="middle"
              fill={idx < 2 && darkCard ? "#0B1933" : "#FFFFFF"}
              fontSize="8"
              fontWeight="800"
            >
              T{idx + 1}
            </text>
          </g>
        ))}
      </svg>
    );
  }
  if (kind === "mcq") {
    return (
      <svg viewBox="0 0 118 38" className="w-24 h-8 shrink-0" aria-hidden="true">
        <rect x="2" y="4" width="114" height="30" rx="7" fill="#FFFFFF" opacity="0.85" />
        <circle cx="14" cy="14" r="3.5" fill="#164A83" />
        <rect x="22" y="11.5" width="76" height="5" rx="2.5" fill="#164A83" opacity="0.75" />
        <circle cx="14" cy="25" r="3.5" fill="#FF7014" />
        <rect x="22" y="22.5" width="58" height="5" rx="2.5" fill="#FF7014" opacity="0.85" />
      </svg>
    );
  }
  if (kind === "tbs") {
    return (
      <svg viewBox="0 0 118 38" className="w-24 h-8 shrink-0" aria-hidden="true">
        <rect x="2" y="4" width="52" height="30" rx="5" fill="#FFFFFF" opacity="0.9" />
        <rect x="7" y="10" width="40" height="4" rx="2" fill="#9A3412" />
        <rect x="7" y="18" width="28" height="4" rx="2" fill="#94A3B8" />
        <rect x="7" y="25" width="35" height="4" rx="2" fill="#94A3B8" />
        <rect x="59" y="4" width="57" height="30" rx="5" fill="#142B50" />
        <rect x="64" y="10" width="20" height="5" rx="1.5" fill="#38BDF8" />
        <rect x="89" y="10" width="22" height="5" rx="1.5" fill="#FF7014" />
        <rect x="64" y="20" width="47" height="5" rx="1.5" fill="#10B981" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 118 38" className="w-24 h-8 shrink-0" aria-hidden="true">
      <rect x="4" y="4" width="110" height="30" rx="7" fill="#FFFFFF" opacity="0.9" />
      <circle cx="22" cy="19" r="8" fill="#059669" />
      <path d="M18 19l2.6 2.6 5.2-5.2" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <rect x="36" y="12" width="66" height="5" rx="2.5" fill="#065F46" />
      <rect x="36" y="21" width="46" height="4.5" rx="2.25" fill="#6EE7B7" />
    </svg>
  );
}

export default function TestSeriesTab({
  examData,
  onStartTest,
}: TestSeriesTabProps) {
  const router = useRouter();
  const isCpa = examData.id === "us-cpa";

  const [trackFilter, setTrackFilter] = useState<CpaTrack>("all");
  const [sectionFilter, setSectionFilter] = useState<string>("ALL");
  const [filterType, setFilterType] = useState<
    "all" | "completed" | "unattempted"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [chartsMounted, setChartsMounted] = useState(false);

  useEffect(() => {
    setChartsMounted(true);
  }, []);

  const pageSize = 12;

  const primarySeries = examData.series[0];
  const completedCount = examData.mockPapers.filter(
    (p) => p.status === "completed"
  ).length;
  const inProgressCount = examData.mockPapers.filter(
    (p) => p.status === "in_progress"
  ).length;
  const totalCount = examData.mockPapers.length || primarySeries?.totalTests || 0;
  const remainingCount = Math.max(0, totalCount - completedCount - inProgressCount);
  const overallPct =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const progressionChartData = useMemo(() => {
    if (isCpa) {
      const secs = ["FAR", "AUD", "REG", "BAR", "ISC", "TCP"];
      return secs.map((sec) => {
        const items = examData.mockPapers.filter(
          (p) => inferCpaPaperMeta(p).section === sec
        );
        const done = items.filter((p) => p.status === "completed").length;
        const active = items.filter((p) => p.status === "in_progress").length;
        const left = Math.max(0, items.length - done - active);
        return { name: sec, Completed: done, Active: active, Remaining: left };
      });
    }
    const tiers = ["Easy", "Moderate", "Challenging", "Advanced"];
    const built = tiers
      .map((tier) => {
        const items = examData.mockPapers.filter((p) => p.difficulty === tier);
        const done = items.filter((p) => p.status === "completed").length;
        const active = items.filter((p) => p.status === "in_progress").length;
        const left = Math.max(0, items.length - done - active);
        return { name: tier.slice(0, 5), Completed: done, Active: active, Remaining: left };
      })
      .filter((d) => d.Completed + d.Active + d.Remaining > 0);
    return built.length > 0
      ? built
      : [{ name: examData.shortName, Completed: completedCount, Active: inProgressCount, Remaining: remainingCount }];
  }, [examData.mockPapers, examData.shortName, isCpa, completedCount, inProgressCount, remainingCount]);

  const progressDonutData = useMemo(() => {
    const arr = [
      { name: "Completed", value: completedCount, color: "#10B981" },
      { name: "In Progress", value: inProgressCount, color: "#FF7014" },
      { name: "Remaining", value: remainingCount, color: "#CBD5E1" },
    ].filter((d) => d.value > 0);
    return arr.length > 0 ? arr : [{ name: "Remaining", value: 1, color: "#CBD5E1" }];
  }, [completedCount, inProgressCount, remainingCount]);

  const nextTest =
    examData.mockPapers.find((p) => p.status !== "completed") ||
    examData.mockPapers[0];

  const trackCounts = useMemo(() => {
    const counts = { all: examData.mockPapers.length, full: 0, mcq: 0, tbs: 0, released: 0 };
    if (!isCpa) return counts;
    for (const p of examData.mockPapers) {
      counts[inferCpaPaperMeta(p).track]++;
    }
    return counts;
  }, [examData.mockPapers, isCpa]);

  const sectionCounts = useMemo(() => {
    const map: Record<string, number> = {
      ALL: 0,
      FAR: 0,
      AUD: 0,
      REG: 0,
      BAR: 0,
      ISC: 0,
      TCP: 0,
    };
    if (!isCpa) return map;
    for (const p of examData.mockPapers) {
      const info = inferCpaPaperMeta(p);
      if (trackFilter !== "all" && info.track !== trackFilter) continue;
      map.ALL++;
      if (map[info.section] !== undefined) map[info.section]++;
    }
    return map;
  }, [examData.mockPapers, isCpa, trackFilter]);

  const filteredMocks = useMemo(() => {
    return examData.mockPapers.filter((paper) => {
      if (searchQuery.trim()) {
        if (!paper.title.toLowerCase().includes(searchQuery.trim().toLowerCase())) {
          return false;
        }
      }
      if (isCpa) {
        const info = inferCpaPaperMeta(paper);
        if (trackFilter !== "all" && info.track !== trackFilter) return false;
        if (sectionFilter !== "ALL" && info.section !== sectionFilter) return false;
      }
      if (filterType === "completed") return paper.status === "completed";
      if (filterType === "unattempted") return paper.status !== "completed";
      return true;
    });
  }, [examData.mockPapers, searchQuery, isCpa, trackFilter, sectionFilter, filterType]);

  const totalPages = Math.max(1, Math.ceil(filteredMocks.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedMocks = filteredMocks.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const trackLabelMap: Record<CpaTrack, string> = {
    all: "All Assessments",
    full: "Prometric Full Mocks",
    mcq: "High-Yield MCQ Drills",
    tbs: "Exhibit TBS Suites",
    released: "AICPA Released Sets",
  };

  return (
    <div className="space-y-6">
      {/* ── 1. PRECISION TECH HERO WORKSPACE ── */}
      <div className="rounded-2xl bg-[#0B1120] text-white overflow-hidden border border-slate-800 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Content */}
          <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-md bg-slate-800/90 border border-slate-700/80 text-slate-200 text-[10px] font-semibold uppercase tracking-wider font-mono">
                  {examData.shortName} &bull; {examData.badge}
                </span>
                {primarySeries?.statusBadge && (
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold tracking-wide">
                    {primarySeries.statusBadge}
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-[28px] font-bold text-white tracking-tight leading-tight">
                {primarySeries?.title || `${examData.shortName} Test Series`}
              </h2>
              <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed max-w-xl">
                {isCpa
                  ? "Master every AICPA Evolution section in the real 5-Testlet Prometric engine with built-in Excel Spreadsheet, Tape Calculator, and 0–99 scaled scoring."
                  : primarySeries?.subtitle || "Complete mock series with instant performance analytics."}
              </p>
            </div>

            {/* Precision Progress & Weightage Meter */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-300">
                <span className="tabular-nums">
                  Progress: <strong className="text-white font-semibold">{completedCount} / {totalCount} Completed</strong>{" "}
                  <span className="text-slate-400">({overallPct}%)</span>
                </span>
                {isCpa && (
                  <span className="text-sky-300 font-mono text-[11px] font-semibold">
                    TARGET: 75 / 99
                  </span>
                )}
              </div>

              {isCpa ? (
                <div className="h-2.5 rounded-full overflow-hidden flex bg-slate-800 p-0.5 gap-0.5">
                  <div
                    className="h-full bg-sky-400 rounded-l-full"
                    style={{ width: "50%" }}
                    title="50% MCQ (T1–T2)"
                  />
                  <div
                    className="h-full bg-orange-500 rounded-r-full"
                    style={{ width: "50%" }}
                    title="50% TBS Exhibits (T3–T5)"
                  />
                </div>
              ) : (
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all duration-500"
                    style={{ width: `${overallPct}%` }}
                  />
                </div>
              )}

              {isCpa && (
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-xs bg-sky-400" /> 50% MCQ (T1–T2)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-xs bg-orange-500" /> 50% TBS Exhibits (T3–T5)
                  </span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              {nextTest && (
                <button
                  type="button"
                  onClick={() => onStartTest(nextTest.id)}
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  Start Mock #{String(nextTest.testNumber || 1).padStart(2, "0")}{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  router.push(
                    `/series/${primarySeries?.id || (isCpa ? "mock-cpa-elite" : "mock-eng-1")}/ai-generator`
                  )
                }
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-300" /> Custom AI Paper
              </button>
              <button
                type="button"
                onClick={() => router.push("/pricing")}
                className="text-xs font-medium text-slate-300 hover:text-white px-2.5 py-2 transition-colors"
              >
                All Plans &rarr;
              </button>
            </div>
          </div>

          {/* Right Live Progression Chart Panel (Completed vs Remaining Mocks) */}
          <div className="lg:col-span-5 bg-[#F8FAFC] dark:bg-[#0B172B] text-[#142B50] dark:text-white border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-[#1E3A66] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#164A83] dark:text-sky-300">
                  Live Mock Progression
                </p>
                <h3 className="text-sm font-black text-[#142B50] dark:text-white">
                  {completedCount} Done &bull; {remainingCount} Remaining
                </h3>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-extrabold">
                <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-emerald-800">
                  {completedCount} Done
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {remainingCount} Left
                </span>
              </div>
            </div>

            {/* Chart Row: Completion Donut + Section Stacked BarChart */}
            <div className="flex items-center gap-3">
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                {chartsMounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={progressDonutData}
                        dataKey="value"
                        innerRadius={28}
                        outerRadius={42}
                        paddingAngle={2}
                        stroke="none"
                      >
                        {progressDonutData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                ) : null}
                <div className="absolute text-center pointer-events-none">
                  <span className="text-xs font-black text-[#142B50] dark:text-white block leading-none">
                    {overallPct}%
                  </span>
                  <span className="text-[9px] font-bold text-slate-400">
                    Done
                  </span>
                </div>
              </div>

              <div className="flex-1 h-32 min-w-0">
                {chartsMounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={progressionChartData}
                      margin={{ top: 4, right: 4, left: -24, bottom: 0 }}
                    >
                      <XAxis
                        dataKey="name"
                        tick={{ fontSize: 10, fill: "#475569", fontWeight: 700 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 10, fill: "#64748B" }}
                        axisLine={false}
                        tickLine={false}
                        allowDecimals={false}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "10px",
                          border: "1px solid #E2E8F0",
                          fontSize: "11px",
                          fontWeight: 700,
                        }}
                      />
                      <Bar dataKey="Completed" stackId="m" fill="#10B981" />
                      <Bar dataKey="Active" stackId="m" fill="#FF7014" />
                      <Bar dataKey="Remaining" stackId="m" fill="#CBD5E1" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : null}
              </div>
            </div>

            {/* Clean Legend Footer */}
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300 flex-wrap">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" /> Done ({completedCount})
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#FF7014]" /> Active ({inProgressCount})
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-slate-300" /> Left ({remainingCount})
                </span>
              </div>
              {examData.stats.currentAvgScore > 0 && (
                <span className="text-[#142B50] dark:text-white font-extrabold">
                  Avg: {examData.stats.avgScore}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. COHESIVE TECH TRACK CARDS ── */}
      {isCpa && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
          {[
            {
              key: "full" as const,
              count: trackCounts.full,
              title: "Prometric Full Mocks",
              chip: "240m • 57–88 Qs",
              cardClass: "bg-white dark:bg-[#0D1526] text-slate-900 dark:text-white border-slate-200/90 dark:border-slate-800 hover:border-blue-500/60",
              subClass: "text-slate-500 dark:text-slate-400",
              badgeClass: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
              dark: false,
            },
            {
              key: "mcq" as const,
              count: trackCounts.mcq,
              title: "High-Yield MCQ Drills",
              chip: "45m • 30 MCQs",
              cardClass: "bg-white dark:bg-[#0D1526] text-slate-900 dark:text-white border-slate-200/90 dark:border-slate-800 hover:border-sky-500/60",
              subClass: "text-slate-500 dark:text-slate-400",
              badgeClass: "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
              dark: false,
            },
            {
              key: "tbs" as const,
              count: trackCounts.tbs,
              title: "Exhibit TBS Suites",
              chip: "90m • Excel + Calc",
              cardClass: "bg-white dark:bg-[#0D1526] text-slate-900 dark:text-white border-slate-200/90 dark:border-slate-800 hover:border-orange-500/60",
              subClass: "text-slate-500 dark:text-slate-400",
              badgeClass: "bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300",
              dark: false,
            },
            {
              key: "released" as const,
              count: trackCounts.released,
              title: "AICPA Released Sets",
              chip: "50m • 25 Qs",
              cardClass: "bg-white dark:bg-[#0D1526] text-slate-900 dark:text-white border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/60",
              subClass: "text-slate-500 dark:text-slate-400",
              badgeClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
              dark: false,
            },
          ].map((card) => {
            const active = trackFilter === card.key;
            return (
              <button
                key={card.key}
                type="button"
                onClick={() => {
                  setTrackFilter(trackFilter === card.key ? "all" : card.key);
                  setCurrentPage(1);
                }}
                className={`text-left rounded-xl border p-4 transition-all hover:shadow-md flex flex-col justify-between gap-3 ${card.cardClass} ${
                  active ? "ring-2 ring-blue-600 ring-offset-2 ring-offset-[#EEF4FB] dark:ring-offset-[#060D1A]" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <TrackGraphic kind={card.key} darkCard={card.dark} />
                  <span className="text-2xl font-bold tabular-nums tracking-tight">{card.count}</span>
                </div>

                <div className="flex items-center justify-between gap-2 w-full">
                  <div>
                    <p className="text-xs sm:text-[13px] font-semibold">
                      {card.title}
                    </p>
                    <p className={`text-[11px] font-medium mt-0.5 ${card.subClass}`}>
                      {card.chip}
                    </p>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md shrink-0 ${card.badgeClass}`}>
                    {active ? "Active" : "View →"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* ── 3. OPEN CANVAS FILTER STRIP (No Outer White Wrapper!) ── */}
      <div className="space-y-4">
        {isCpa && (
          <div className="flex flex-wrap items-center gap-2">
            {["ALL", "FAR", "AUD", "REG", "BAR", "ISC", "TCP"].map((sec) => {
              const active = sectionFilter === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => {
                    setSectionFilter(sec);
                    setCurrentPage(1);
                  }}
                  className={`px-3.5 py-2 rounded-full text-xs font-extrabold inline-flex items-center gap-2 transition-colors ${
                    active
                      ? "bg-[#142B50] text-white"
                      : "bg-white dark:bg-[#0D1829] text-[#142B50] dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 hover:bg-[#DCEEFF]"
                  }`}
                >
                  <span>{sec === "ALL" ? "All Sections" : sec}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      active
                        ? "bg-[#FF7014] text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {sectionCounts[sec] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <Layers className="w-4 h-4 text-[#FF7014]" />
            <h3 className="text-sm sm:text-base font-extrabold text-[#142B50] dark:text-white">
              {filteredMocks.length} Assessments Ready
            </h3>
            {isCpa && trackFilter !== "all" && (
              <button
                type="button"
                onClick={() => {
                  setTrackFilter("all");
                  setCurrentPage(1);
                }}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FF7014] text-white text-[11px] font-extrabold hover:bg-[#E8600A]"
              >
                {trackLabelMap[trackFilter]} <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative sm:w-56">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search assessments..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-8 pr-3 py-2 text-xs bg-white dark:bg-[#0D1829] border border-slate-200/90 dark:border-slate-700 rounded-[12px] text-[#142B50] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#164A83]"
              />
            </div>

            <div className="flex items-center gap-1 bg-white dark:bg-[#0D1829] p-1 rounded-[12px] border border-slate-200/90 dark:border-slate-700">
              {(["all", "completed", "unattempted"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setFilterType(mode);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1 rounded-[8px] text-[11px] font-bold capitalize transition-colors whitespace-nowrap ${
                    filterType === mode
                      ? "bg-[#142B50] text-white"
                      : "text-slate-600 dark:text-slate-300 hover:text-[#142B50] dark:hover:text-white"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 4. UNIFIED EDITORIAL PAPER CARDS (Flat Surface, Clean Tinted Metadata, Zero Gradients) ── */}
      {paginatedMocks.length === 0 ? (
        <div className="p-10 text-center bg-white dark:bg-[#0D1829] rounded-[18px] border border-slate-200 dark:border-slate-800 space-y-2">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            No tests match these filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setTrackFilter("all");
              setSectionFilter("ALL");
              setFilterType("all");
              setSearchQuery("");
              setCurrentPage(1);
            }}
            className="text-xs font-extrabold text-[#FF7014] hover:underline"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedMocks.map((paper, idx) => {
            const meta = isCpa ? inferCpaPaperMeta(paper) : null;
            const secStyle = SECTION_STYLE[meta?.section || "CPA"] || SECTION_STYLE.CPA;
            const numLabel = String(
              paper.testNumber || (safePage - 1) * pageSize + idx + 1
            ).padStart(2, "0");

            return (
              <div
                key={paper.id}
                className="bg-white dark:bg-[#0D1829] rounded-[16px] overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#142B50]/45 flex flex-col justify-between transition-colors"
              >
                {/* Clean Editorial Top Metadata Bar (Flat Monochrome/Tinted, Zero Gradient) */}
                <div className="bg-[#F8FAFC] dark:bg-slate-800/70 border-b border-slate-200/80 dark:border-slate-800 px-4 py-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[11px] font-black text-slate-400">
                      #{numLabel}
                    </span>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${secStyle.badgeBg}`}>
                      {meta ? meta.section : examData.shortName}
                    </span>
                    <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 truncate">
                      {meta
                        ? meta.track === "full"
                          ? "Full Mock"
                          : meta.track === "mcq"
                            ? "MCQ Drill"
                            : meta.track === "tbs"
                              ? "Exhibit TBS"
                              : "AICPA Set"
                        : "CBT Mock"}
                    </span>
                  </div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shrink-0">
                    {paper.difficulty}
                  </span>
                </div>

                {/* Clean Open Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <h4 className="text-sm font-extrabold text-[#142B50] dark:text-white leading-snug">
                      {meta ? meta.cleanTitle : paper.title}
                    </h4>

                    <div className="flex items-center gap-2.5 flex-wrap text-xs font-semibold text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 text-[#164A83]" />
                        {paper.questions} Qs
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#FF7014]" />
                        {paper.duration}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${secStyle.softBg}`}>
                        {meta ? meta.formatTag : "CBT Mock"}
                      </span>
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                    {paper.status === "completed" ? (
                      <span
                        className={`text-[11px] font-extrabold inline-flex items-center gap-1 ${
                          isCpa && (paper.score || 0) >= 75
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-amber-700 dark:text-amber-300"
                        }`}
                      >
                        <Award className="w-3.5 h-3.5" />
                        {paper.score}/{paper.maxScore}
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        {paper.status === "in_progress" ? "Resume Ready" : "Active"}
                      </span>
                    )}

                    <div className="flex items-center gap-2">
                      {paper.status === "completed" ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              router.push(
                                isCpa
                                  ? `/test/${paper.id}/analysis?score=${paper.score || 0}&isCpa=true`
                                  : `/test/${paper.id}/analysis?score=${paper.score || 180}&correct=45&incorrect=10&unattempted=20`
                              )
                            }
                            className="text-xs font-extrabold text-[#164A83] dark:text-sky-300 px-3 py-1.5 rounded-[9px] bg-[#E8F2FC] hover:bg-[#DCEEFF] transition-colors"
                          >
                            Analysis
                          </button>
                          <button
                            type="button"
                            onClick={() => onStartTest(paper.id)}
                            className="text-xs font-extrabold text-[#142B50] dark:text-slate-200 px-2.5 py-1.5 rounded-[9px] bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 inline-flex items-center gap-1"
                          >
                            <RotateCcw className="w-3 h-3" /> Retry
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onStartTest(paper.id)}
                          className="text-xs font-extrabold bg-[#FF7014] hover:bg-[#E8600A] text-white px-4 py-2 rounded-[10px] inline-flex items-center gap-1.5 transition-colors"
                        >
                          {paper.status === "in_progress" ? "Resume" : "Start Test"}{" "}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Clean Pagination */}
      {totalPages > 1 && (
        <div className="px-4 sm:px-5 py-3.5 rounded-[16px] bg-white dark:bg-[#0D1829] border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Showing {(safePage - 1) * pageSize + 1}–
            {Math.min(safePage * pageSize, filteredMocks.length)} of{" "}
            {filteredMocks.length} assessments
          </p>
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-2.5 py-1.5 rounded-[8px] border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#142B50] dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
              <button
                key={pg}
                type="button"
                onClick={() => setCurrentPage(pg)}
                className={`w-7 h-7 rounded-[8px] text-xs font-extrabold transition-colors ${
                  safePage === pg
                    ? "bg-[#142B50] text-white"
                    : "border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                {pg}
              </button>
            ))}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-2.5 py-1.5 rounded-[8px] border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#142B50] dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
