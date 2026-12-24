"use client";

import React, { useState, useEffect } from "react";
import {
  BarChart3,
  Target,
  Zap,
  Award,
  ArrowRight,
  RotateCcw,
  Clock,
  CheckCircle2,
  Download,
  TrendingUp,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from "recharts";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";
import { useRouter } from "next/navigation";
import type { StoredTestAttempt } from "@/lib/studentEntitlements";
import { buildMockComparison } from "@/lib/cpaFeatures";

interface AnalyticsTabProps {
  examData: ExamData;
  student: {
    name: string;
    email: string;
    targetExam: string;
  };
  onStartTest: (testId?: string) => void;
  attempts?: StoredTestAttempt[];
  onDownloadCpaReport?: () => void;
  isDownloadingCpaReport?: boolean;
}

export default function AnalyticsTab({
  examData,
  onStartTest,
  attempts = [],
  onDownloadCpaReport,
  isDownloadingCpaReport = false,
}: AnalyticsTabProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scoreData = examData.scoreTrend;
  const subjectData = examData.subjectPerformance;

  return (
    <div className="space-y-6">
      {/* Top Header Banner matching Homepage #142B50 -> #164A83 + #FF7014 */}
      <div className="bg-[#142B50] rounded-[20px] p-5 sm:p-7 text-white border border-slate-700/40 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <GlassIcon3D icon={BarChart3} variant="orange" size="lg" styleMode="clay" />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  Performance &amp; Forensic Analytics
                </h2>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#FF7014] text-white">
                  {examData.id === "us-cpa"
                    ? `${examData.stats.percentile}% Readiness`
                    : `${examData.stats.percentile} Percentile`}
                </span>
              </div>
              <p className="text-xs text-sky-100/85 mt-1 max-w-xl">
                {examData.id === "us-cpa"
                  ? `Track weighted MCQ + TBS accuracy, weak blueprint chapters, and AICPA 75 passing readiness for ${examData.shortName}.`
                  : `Track your accuracy, time management, and predicted All India Rank for ${examData.shortName}.`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-[14px] border border-white/15 w-full md:w-auto justify-between md:justify-start">
            <div>
              <p className="text-[10px] text-sky-200 uppercase font-bold">
                {examData.id === "us-cpa" ? "AICPA Standard" : "Predicted Rank"}
              </p>
              <p className="text-sm font-black text-[#FF9A52]">
                {examData.stats.estimatedAir}
              </p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div>
              <p className="text-[10px] text-sky-200 uppercase font-bold">
                Accuracy
              </p>
              <p className="text-sm font-black text-white">
                {examData.stats.accuracy}%
              </p>
            </div>
            {examData.id === "us-cpa" && onDownloadCpaReport && (
              <>
                <div className="w-px h-8 bg-white/20" />
                <button
                  type="button"
                  disabled={isDownloadingCpaReport}
                  onClick={onDownloadCpaReport}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FF7014] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#E8600A] disabled:opacity-60"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{isDownloadingCpaReport ? "PDF..." : "Progress PDF"}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mock vs Mock Comparison (Mock 1 vs Mock 2 vs Mock 3) */}
      {examData.id === "us-cpa" && (() => {
        const rows = buildMockComparison(attempts);
        return (
          <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#FF7014]" />
                <div>
                  <h3 className="text-sm font-extrabold text-[#142B50] dark:text-white">
                    Mock vs Mock Comparison (Score, Accuracy, Time &amp; Skipped)
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Side-by-side progression from Mock 1 → Mock 2 → Mock 3+
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#E5F3FC] px-2.5 py-0.5 text-[10px] font-extrabold text-[#164A83]">
                {rows.length} Attempt(s) Logged
              </span>
            </div>

            {rows.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                Attempt at least 1 CPA Mock to see Mock 1 vs Mock 2 vs Mock 3 progression metrics here.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase text-slate-400">
                      <th className="py-2 pr-3">Mock</th>
                      <th className="py-2 pr-3">Scaled Score</th>
                      <th className="py-2 pr-3">Improvement</th>
                      <th className="py-2 pr-3">Accuracy</th>
                      <th className="py-2 pr-3">Time Spent</th>
                      <th className="py-2">Unanswered</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-semibold">
                    {rows.map((r, i) => (
                      <tr key={r.attemptId}>
                        <td className="py-2.5 pr-3 font-extrabold text-[#142B50] dark:text-white">
                          Mock #{i + 1}: {r.testTitle}
                        </td>
                        <td className="py-2.5 pr-3 font-black text-[#164A83]">
                          {r.score} / 99
                        </td>
                        <td className="py-2.5 pr-3">
                          {r.deltaFromPrev === null ? (
                            <span className="text-slate-400">Baseline</span>
                          ) : r.deltaFromPrev >= 0 ? (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                              +{r.deltaFromPrev} pts
                            </span>
                          ) : (
                            <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-extrabold text-rose-800">
                              {r.deltaFromPrev} pts
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 pr-3">{r.accuracy}%</td>
                        <td className="py-2.5 pr-3">{r.timeTakenMinutes} mins</td>
                        <td className="py-2.5">{r.unattempted} Qs</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })()}

      {/* 4 Analytics Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-slate-900/95 rounded-[18px] border border-slate-200/90 dark:border-slate-800 p-4 shadow-[0_6px_22px_-12px_rgba(20,43,80,0.08)]">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Award} variant="blue" size="sm" />
            <div className="min-w-0">
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider truncate">
                Average Score
              </p>
              <p className="text-lg font-black text-[#142B50] dark:text-white">
                {examData.stats.avgScore}
              </p>
            </div>
          </div>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-2">
            +18% from first diagnostic
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900/95 rounded-[18px] border border-slate-200/90 dark:border-slate-800 p-4 shadow-[0_6px_22px_-12px_rgba(20,43,80,0.08)]">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Target} variant="emerald" size="sm" />
            <div className="min-w-0">
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider truncate">
                Accuracy
              </p>
              <p className="text-lg font-black text-[#142B50] dark:text-white">
                {examData.stats.accuracy}%
              </p>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
            Top 5% benchmark: 82%
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900/95 rounded-[18px] border border-slate-200/90 dark:border-slate-800 p-4 shadow-[0_6px_22px_-12px_rgba(20,43,80,0.08)]">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Zap} variant="orange" size="sm" />
            <div className="min-w-0">
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider truncate">
                Study Streak
              </p>
              <p className="text-lg font-black text-[#142B50] dark:text-white">
                {examData.stats.streakDays} Days
              </p>
            </div>
          </div>
          <p className="text-[11px] text-[#FF7014] font-bold mt-2">
            Consistency active
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900/95 rounded-[18px] border border-slate-200/90 dark:border-slate-800 p-4 shadow-[0_6px_22px_-12px_rgba(20,43,80,0.08)]">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Clock} variant="blue" size="sm" />
            <div className="min-w-0">
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider truncate">
                Study Hours
              </p>
              <p className="text-lg font-black text-[#142B50] dark:text-white">
                {examData.stats.studyHoursThisWeek} hrs
              </p>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
            This week&apos;s practice
          </p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Score Trend Chart */}
        <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)]">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-extrabold text-[#142B50] dark:text-white">
                Score Progression Trend
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Your scores vs. average and top scorers
              </p>
            </div>
            <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 shrink-0">
              Last {scoreData.length} Mocks
            </span>
          </div>

          <div className="h-60 sm:h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={scoreData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#164A83" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#164A83" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.4} />
                  <XAxis
                    dataKey="test"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    interval="preserveStartEnd"
                  />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#142B50",
                      borderColor: "#164A83",
                      borderRadius: "12px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }} />
                  <Area
                    type="monotone"
                    dataKey="score"
                    name="Your Score"
                    stroke="#164A83"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#scoreGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="avgScore"
                    name="Avg Aspirant"
                    stroke="#94a3b8"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    fill="transparent"
                  />
                  <Area
                    type="monotone"
                    dataKey="topperScore"
                    name="Top 1% Score"
                    stroke="#FF7014"
                    strokeWidth={2}
                    fill="transparent"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                Loading analytics...
              </div>
            )}
          </div>
        </div>

        {/* Subject Accuracy Bar Chart */}
        <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-extrabold text-[#142B50] dark:text-white">
                Subject-wise Accuracy
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Accuracy percentage achieved per subject
              </p>
            </div>
          </div>

          <div className="h-60 sm:h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={subjectData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.4} />
                  <XAxis
                    dataKey="subject"
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    interval={0}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    tickLine={false}
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#142B50",
                      borderColor: "#164A83",
                      borderRadius: "12px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                  />
                  <Bar
                    dataKey="accuracy"
                    name="Accuracy %"
                    radius={[8, 8, 0, 0]}
                    fill="#164A83"
                  >
                    {subjectData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={
                          entry.accuracy >= 85
                            ? "#10B981"
                            : entry.accuracy >= 75
                            ? "#164A83"
                            : "#FF7014"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">
                Loading accuracy data...
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Strengths and Weaknesses Matrix */}
      <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)]">
        <div className="mb-4">
          <h3 className="text-sm font-extrabold text-[#142B50] dark:text-white">
            Topic Mastery Matrix
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Identify where you score easily and topics that need revision
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {examData.topicStrengths.map((t, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-[16px] border flex flex-col justify-between ${
                t.status === "Strong"
                  ? "bg-emerald-50/60 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/25"
                  : t.status === "Average"
                  ? "bg-[#E5F3FC]/65 dark:bg-[#164A83]/20 border-[#164A83]/18 dark:border-sky-400/20"
                  : "bg-[#FFF1E6]/75 dark:bg-[#FF7014]/15 border-[#FF7014]/25"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t.subject}
                </span>
                <span
                  className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                    t.status === "Strong"
                      ? "bg-emerald-200 dark:bg-emerald-500/30 text-emerald-900 dark:text-emerald-200"
                      : t.status === "Average"
                      ? "bg-[#CFE8FA] dark:bg-[#164A83]/40 text-[#142B50] dark:text-sky-200"
                      : "bg-[#FFD8BD] dark:bg-[#FF7014]/30 text-[#A13D00] dark:text-orange-200"
                  }`}
                >
                  {t.status}
                </span>
              </div>
              <p className="text-xs font-extrabold text-[#142B50] dark:text-white mt-2 mb-3">
                {t.topic}
              </p>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-bold text-slate-600 dark:text-slate-300">
                  <span>Mastery Level</span>
                  <span>{t.mastery}%</span>
                </div>
                <div className="h-1.5 bg-white dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      t.status === "Strong"
                        ? "bg-emerald-500"
                        : t.status === "Average"
                        ? "bg-[#164A83] dark:bg-sky-400"
                        : "bg-[#FF7014]"
                    }`}
                    style={{ width: `${t.mastery}%` }}
                  />
                </div>
                {t.status === "Weak" && (
                  <button
                    type="button"
                    onClick={() =>
                      router.push(
                        `/series/${examData.series[0]?.id || "mock-cpa-elite"}/ai-generator?topic=${encodeURIComponent(
                          t.topic
                        )}&section=${encodeURIComponent(t.subject)}`
                      )
                    }
                    className="mt-2.5 w-full py-1.5 rounded-[10px] bg-[#FF7014] hover:bg-[#E8600A] text-white text-[11px] font-extrabold transition-colors flex items-center justify-center gap-1"
                  >
                    Practice Weak Topic <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Advanced Improvement & Weak Topics Intelligence */}
      {(() => {
        const sortedSubjects = [...subjectData].sort((a, b) => a.accuracy - b.accuracy);
        const weakTopics = sortedSubjects.filter((s) => s.accuracy < 75);
        const strongTopics = [...sortedSubjects].reverse().filter((s) => s.accuracy >= 75);
        const latestScore = scoreData.length > 0 ? scoreData[scoreData.length - 1]?.score ?? 0 : 0;
        const prevScore = scoreData.length > 1 ? scoreData[scoreData.length - 2]?.score ?? latestScore : latestScore;
        const scoreDelta = latestScore - prevScore;
        const targetBenchmark = examData.id === "us-cpa" ? 75 : 80;

        return (
          <div className="bg-white dark:bg-[#0D1526] rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-mono font-semibold uppercase tracking-wider">
                    Improvement Engine
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Weak Topics &amp; Score Improvement Roadmap
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Actionable breakdown of priority weak areas, score velocity, and target readiness gap
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-lg tabular-nums ${
                    scoreDelta >= 0
                      ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300"
                      : "bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300"
                  }`}
                >
                  {scoreDelta >= 0 ? `+${scoreDelta}` : scoreDelta} pts vs last mock
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Priority Weak Topics */}
              <div className="lg:col-span-7 rounded-xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                    Priority Weak Topics ({weakTopics.length})
                  </p>
                  <span className="text-[11px] font-mono text-slate-500">
                    Target: {targetBenchmark}%+
                  </span>
                </div>

                {weakTopics.length === 0 ? (
                  <div className="py-4 text-xs text-emerald-700 dark:text-emerald-300 font-medium">
                    All tracked sections are currently above {targetBenchmark}% accuracy. Keep maintaining consistency!
                  </div>
                ) : (
                  <div className="space-y-3">
                    {weakTopics.slice(0, 4).map((topic) => {
                      const gap = Math.max(0, targetBenchmark - topic.accuracy);
                      return (
                        <div key={topic.subject} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              {topic.subject}
                            </span>
                            <div className="flex items-center gap-2 tabular-nums">
                              <span className="text-[11px] text-rose-600 dark:text-rose-400 font-semibold">
                                -{gap}% to target
                              </span>
                              <span className="font-bold text-slate-900 dark:text-white">
                                {topic.accuracy}%
                              </span>
                            </div>
                          </div>
                          <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-orange-500 transition-all duration-500"
                              style={{ width: `${Math.min(100, topic.accuracy)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Strengths & Quick Action */}
              <div className="lg:col-span-5 rounded-xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                    Strongest Sections ({strongTopics.length})
                  </p>
                  {strongTopics.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Complete more topic drills to unlock your top-performing sections.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {strongTopics.slice(0, 4).map((s) => (
                        <span
                          key={s.subject}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold tabular-nums"
                        >
                          {s.subject} <span className="font-bold">{s.accuracy}%</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onStartTest()}
                  className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  Practice Weakest Topic Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Test Attempt History */}
      {(() => {
        const attemptedMocks = examData.mockPapers.filter(
          (p) =>
            p.status === "completed" ||
            p.status === "in_progress" ||
            typeof p.score === "number"
        );
        return (
          <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)]">
            <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 flex-wrap">
              <div>
                <h3 className="text-sm font-extrabold text-[#142B50] dark:text-white">
                  Mock Test Attempt History ({attemptedMocks.length})
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  All attempted &amp; completed mock papers with your scores, accuracy, and detailed solutions
                </p>
              </div>
              {attemptedMocks.length > 0 && (
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 tabular-nums">
                  {attemptedMocks.filter((m) => m.status === "completed").length} Completed
                </span>
              )}
            </div>

            {attemptedMocks.length === 0 ? (
              <div className="p-8 text-center space-y-3">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  No mock papers attempted yet.
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Start your first mock test to see your score, accuracy, and full result history here.
                </p>
                <button
                  type="button"
                  onClick={() => onStartTest()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                >
                  Start Mock Test <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {attemptedMocks.map((test) => {
                  const isCompleted = test.status === "completed";
                  const accuracy =
                    test.maxScore > 0
                      ? Math.round(((test.score || 0) / test.maxScore) * 100)
                      : 0;
                  return (
                    <div
                      key={test.id}
                      className="p-4 sm:px-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 hover:bg-[#F4F9FE]/70 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <GlassIcon3D
                          icon={isCompleted ? CheckCircle2 : Clock}
                          variant={isCompleted ? "emerald" : "orange"}
                          size="sm"
                        />
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="text-xs font-extrabold text-[#142B50] dark:text-white">
                              {test.title}
                            </p>
                            <span
                              className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                                isCompleted
                                  ? "bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                  : "bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300"
                              }`}
                            >
                              {isCompleted ? test.badge || "Completed" : "In Progress"}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                            {isCompleted || typeof test.score === "number" ? (
                              <>
                                Result:{" "}
                                <strong className="text-[#142B50] dark:text-white">
                                  {test.score ?? 0} / {test.maxScore}
                                </strong>{" "}
                                &bull; Accuracy:{" "}
                                <strong className="text-[#142B50] dark:text-white">
                                  {accuracy}%
                                </strong>{" "}
                                &bull;{" "}
                              </>
                            ) : (
                              <>Resume pending attempt &bull; </>
                            )}
                            {test.duration}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        {isCompleted || typeof test.score === "number" ? (
                          <button
                            type="button"
                            onClick={() =>
                              router.push(
                                examData.id === "us-cpa"
                                  ? `/test/${test.id}/analysis?score=${test.score || 0}&isCpa=true`
                                  : `/test/${test.id}/analysis?score=${test.score || 180}&correct=45&incorrect=10&unattempted=20`
                              )
                            }
                            className="flex-1 sm:flex-none text-xs font-extrabold text-white bg-[#142B50] hover:bg-[#164A83] px-3.5 py-2 rounded-[10px] transition-colors flex items-center justify-center gap-1.5"
                          >
                            View Result <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onStartTest(test.id)}
                            className="flex-1 sm:flex-none text-xs font-extrabold text-white bg-blue-600 hover:bg-blue-500 px-3.5 py-2 rounded-[10px] transition-colors flex items-center justify-center gap-1.5"
                          >
                            Resume Test <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onStartTest(test.id)}
                          className="text-xs font-bold text-[#142B50] dark:text-slate-200 p-2 rounded-[10px] border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Re-attempt test"
                          aria-label="Re-attempt test"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}
