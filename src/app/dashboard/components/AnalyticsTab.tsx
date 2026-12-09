"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  Target,
  Award,
  ArrowRight,
  RotateCcw,
  Clock,
  CheckCircle2,
  FileText,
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
  Cell,
} from "recharts";
import { GlassIcon3D } from "./GlassIcon3D";
import type { LiveDashboardModel } from "../liveAdapter";
import { formatDurationCompact, formatShortDate } from "../types";

interface AnalyticsTabProps {
  model: LiveDashboardModel;
  onStartTest: (testId: string) => void;
}

export default function AnalyticsTab({ model, onStartTest }: AnalyticsTabProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scoreData = model.scoreTrend;
  const subjectData = model.subjectPerformance;
  const completedAttempts = model.workspaceAttempts;

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-gradient-to-r from-[#0C2456] via-[#153D8A] to-[#1A5EA1] rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <GlassIcon3D icon={BarChart3} variant="amber" size="lg" />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-extrabold text-white">
                  Results &amp; Performance Analytics
                </h2>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-900">
                  {model.activeWorkspace?.examLabel || "Workspace"}
                </span>
              </div>
              <p className="text-xs text-blue-100 mt-1">
                Verified score history, subject-wise accuracy, and time distribution across
                your submitted attempts.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/15">
            <div>
              <p className="text-[10px] text-blue-200">Best Score</p>
              <p className="text-sm font-black text-amber-300">
                {model.stats.bestScore !== null ? model.stats.bestScore : "—"}
              </p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div>
              <p className="text-[10px] text-blue-200">Accuracy</p>
              <p className="text-sm font-black text-white">
                {model.stats.accuracy !== null ? `${model.stats.accuracy}%` : "—"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Analytics Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={FileText} variant="blue" size="sm" />
            <div>
              <p className="text-[10px] text-slate-500 font-medium">Tests Completed</p>
              <p className="text-lg font-black text-slate-900">
                {model.stats.testsCompleted}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">
            Out of {model.stats.totalMocks} workspace tests
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Award} variant="orange" size="sm" />
            <div>
              <p className="text-[10px] text-slate-500 font-medium">Average Score</p>
              <p className="text-lg font-black text-slate-900">
                {model.stats.avgScore !== null ? model.stats.avgScore : "—"}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">
            Calculated from graded submissions
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Target} variant="emerald" size="sm" />
            <div>
              <p className="text-[10px] text-slate-500 font-medium">Overall Accuracy</p>
              <p className="text-lg font-black text-slate-900">
                {model.stats.accuracy !== null ? `${model.stats.accuracy}%` : "—"}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-emerald-600 font-bold mt-2">
            Correct / total attempted questions
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <GlassIcon3D icon={Clock} variant="purple" size="sm" />
            <div>
              <p className="text-[10px] text-slate-500 font-medium">Practice Time</p>
              <p className="text-lg font-black text-slate-900">
                {formatDurationCompact(model.stats.totalPracticeSeconds)}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">
            Cumulative exam time logged
          </p>
        </div>
      </div>

      {/* Empty State vs Live Charts */}
      {completedAttempts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center shadow-xs">
          <BarChart3 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-sm font-extrabold text-slate-900">
            No Test Submissions Yet in {model.activeWorkspace?.examLabel}
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            Complete your first mock test or chapter drill to view real score trends,
            subject accuracy bars, and solution reviews.
          </p>
          {model.mockPapers[0] && (
            <button
              type="button"
              onClick={() => onStartTest(model.mockPapers[0].id)}
              className="mt-4 px-5 py-2 rounded-xl bg-[#104E9E] hover:bg-[#0D3E80] text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              Start First Mock <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Main Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Score Progression Trend
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Your recent completed test scores over time
                  </p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                  {scoreData.length} Tests
                </span>
              </div>

              <div className="h-64 w-full">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={scoreData}
                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1A5EA1" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#1A5EA1" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="test" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0F172A",
                          borderColor: "#1E293B",
                          borderRadius: "12px",
                          color: "#fff",
                          fontSize: "12px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="score"
                        name="Your Score"
                        stroke="#1A5EA1"
                        strokeWidth={2.5}
                        fillOpacity={1}
                        fill="url(#scoreGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-slate-400">
                    Loading chart...
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Subject-wise Accuracy
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Verified accuracy percentage across subjects
                  </p>
                </div>
              </div>

              <div className="h-64 w-full">
                {mounted && subjectData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={subjectData}
                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="subject" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis
                        stroke="#94a3b8"
                        fontSize={11}
                        tickLine={false}
                        domain={[0, 100]}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0F172A",
                          borderColor: "#1E293B",
                          borderRadius: "12px",
                          color: "#fff",
                          fontSize: "12px",
                        }}
                      />
                      <Bar dataKey="accuracy" name="Accuracy %" radius={[6, 6, 0, 0]} fill="#1A5EA1">
                        {subjectData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={
                              entry.accuracy >= 80
                                ? "#10B981"
                                : entry.accuracy >= 60
                                  ? "#1A5EA1"
                                  : "#F59E0B"
                            }
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-slate-400">
                    Subject comparison appears after multi-subject tests.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Subject Mastery Matrix */}
          {subjectData.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 mb-3">
                Subject Strength Breakdown
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {subjectData.map((s) => {
                  const label =
                    s.accuracy >= 75
                      ? "Strong"
                      : s.accuracy >= 50
                        ? "Moderate"
                        : "Needs Work";
                  return (
                    <div
                      key={s.subject}
                      className={`p-4 rounded-xl border ${
                        label === "Strong"
                          ? "bg-emerald-50/60 border-emerald-200"
                          : label === "Moderate"
                            ? "bg-blue-50/60 border-blue-200"
                            : "bg-amber-50/60 border-amber-200"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900">
                          {s.subject}
                        </span>
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-white text-slate-800 border border-slate-200">
                          {label}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1.5">
                        {s.correct} Correct · {s.wrong} Wrong · Score {s.score}
                      </p>
                      <div className="mt-2 h-1.5 bg-white rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#1A5EA1] rounded-full"
                          style={{ width: `${s.accuracy}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Test Attempt History */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                Completed Test Attempt History ({completedAttempts.length})
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Open detailed solutions or re-attempt any test
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {completedAttempts.map((test) => (
                <div
                  key={test.attemptId}
                  className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <GlassIcon3D icon={CheckCircle2} variant="emerald" size="sm" />
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-bold text-slate-900">
                          {test.testTitle}
                        </p>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                          {test.testType}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        Score:{" "}
                        <strong className="text-slate-700">
                          {test.score} / {test.maxMarks}
                        </strong>{" "}
                        · Accuracy:{" "}
                        <strong className="text-slate-700">{test.accuracy}%</strong> ·{" "}
                        {formatDurationCompact(test.timeTakenSeconds)} ·{" "}
                        {formatShortDate(test.completedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() =>
                        router.push(
                          `/test/${test.testId}/analysis?attemptId=${encodeURIComponent(test.attemptId)}&score=${test.score}&correct=${test.correctCount}&incorrect=${test.incorrectCount}&unattempted=${test.unattemptedCount}&timeTaken=${test.timeTakenSeconds}`
                        )
                      }
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-xl border border-blue-200 hover:bg-blue-50 transition-colors flex items-center gap-1"
                    >
                      Review Solutions <ArrowRight className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartTest(test.testId)}
                      className="text-xs font-bold text-slate-600 hover:text-slate-900 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
                      title="Re-attempt test"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
