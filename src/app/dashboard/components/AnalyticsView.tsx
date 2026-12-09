"use client";

import React, { useMemo } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  Clock,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type {
  EntitledWorkspace,
  StoredTestAttempt,
} from "@/lib/studentEntitlements";
import type { DashboardNavId } from "../types";

interface AnalyticsViewProps {
  activeWorkspace: EntitledWorkspace | null;
  attempts: StoredTestAttempt[];
  onNavigate: (tab: DashboardNavId) => void;
}

export default function AnalyticsView({
  activeWorkspace,
  attempts,
  onNavigate,
}: AnalyticsViewProps) {
  const scopedAttempts = useMemo(() => {
    if (!activeWorkspace) return attempts;
    const filtered = attempts.filter(
      (a) => a.workspaceKey === activeWorkspace.workspaceKey
    );
    return filtered;
  }, [attempts, activeWorkspace]);

  const metrics = useMemo(() => {
    if (scopedAttempts.length === 0) {
      return {
        attempted: 0,
        avgScore: null,
        accuracy: null,
        avgTimePerQ: null,
        bestScore: null,
        improvementTrend: null as string | null,
      };
    }

    const totalScore = scopedAttempts.reduce((s, a) => s + a.score, 0);
    const bestScore = Math.max(...scopedAttempts.map((a) => a.score));
    let totalCorrect = 0;
    let totalWrong = 0;
    let totalTime = 0;
    let totalAnswered = 0;

    for (const a of scopedAttempts) {
      totalCorrect += a.correctCount || 0;
      totalWrong += a.incorrectCount || 0;
      totalTime += a.timeTakenSeconds || 0;
      totalAnswered += (a.correctCount || 0) + (a.incorrectCount || 0);
    }

    const accuracy =
      totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
    const avgTimePerQ =
      totalAnswered > 0 ? Math.round(totalTime / totalAnswered) : null;

    let improvementTrend: string | null = null;
    if (scopedAttempts.length >= 2) {
      const latest = scopedAttempts[0].score;
      const prev = scopedAttempts[1].score;
      const diff = latest - prev;
      improvementTrend = `${diff >= 0 ? "+" : ""}${diff} pts vs last test`;
    }

    return {
      attempted: scopedAttempts.length,
      avgScore: Math.round(totalScore / scopedAttempts.length),
      accuracy,
      avgTimePerQ,
      bestScore,
      improvementTrend,
    };
  }, [scopedAttempts]);

  const chronologicalData = useMemo(() => {
    return [...scopedAttempts]
      .reverse()
      .map((a, idx) => ({
        label: `Test ${idx + 1}`,
        score: a.score,
        accuracy: a.accuracy,
        timeMins: Math.round((a.timeTakenSeconds || 0) / 60),
      }));
  }, [scopedAttempts]);

  const subjectAggregate = useMemo(() => {
    const map = new Map<string, { correct: number; wrong: number; score: number }>();
    for (const att of scopedAttempts) {
      for (const s of att.subjectBreakdown || []) {
        const cur = map.get(s.subject) || { correct: 0, wrong: 0, score: 0 };
        cur.correct += s.correct || 0;
        cur.wrong += s.incorrect || 0;
        cur.score += s.score || 0;
        map.set(s.subject, cur);
      }
    }
    return Array.from(map.entries()).map(([subject, val]) => {
      const totalAtt = val.correct + val.wrong;
      return {
        subject,
        accuracy: totalAtt > 0 ? Math.round((val.correct / totalAtt) * 100) : 0,
        score: val.score,
        correct: val.correct,
        wrong: val.wrong,
      };
    });
  }, [scopedAttempts]);

  const strongAreas = subjectAggregate.filter((s) => s.accuracy >= 70);
  const weakAreas = subjectAggregate.filter((s) => s.accuracy < 70);

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-block rounded-full bg-[#EAF4FF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#102C63]">
          {activeWorkspace?.examLabel || "Performance"} Analytics
        </span>
        <h2 className="mt-2 text-2xl font-black text-[#102C63] dark:text-white">
          Understand Your Performance
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Live scoring, subject accuracy, and time management derived exclusively from
          your submitted attempts.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {[
          { label: "Tests Attempted", value: String(metrics.attempted), icon: BarChart3 },
          {
            label: "Average Score",
            value: metrics.avgScore !== null ? String(metrics.avgScore) : "—",
            icon: Target,
          },
          {
            label: "Accuracy",
            value: metrics.accuracy !== null ? `${metrics.accuracy}%` : "—",
            icon: CheckCircle2,
          },
          {
            label: "Avg Time / Question",
            value: metrics.avgTimePerQ !== null ? `${metrics.avgTimePerQ}s` : "—",
            icon: Clock,
          },
          {
            label: "Best Score",
            value: metrics.bestScore !== null ? String(metrics.bestScore) : "—",
            icon: Award,
          },
          {
            label: "Improvement Trend",
            value: metrics.improvementTrend || "Need 2+ tests",
            icon: TrendingUp,
          },
        ].map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-2xs"
          >
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[10px] font-extrabold uppercase tracking-wider">
                {label}
              </span>
              <Icon className="h-4 w-4 text-[#FF6B16]" />
            </div>
            <p className="mt-2 truncate text-lg font-black text-[#102C63] dark:text-white">
              {value}
            </p>
          </div>
        ))}
      </div>

      {scopedAttempts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <BarChart3 className="mx-auto h-12 w-12 text-slate-400" />
          <h3 className="mt-3 text-base font-black text-[#102C63]">
            No Performance Data Recorded Yet
          </h3>
          <p className="mx-auto mt-1 max-w-md text-xs text-slate-500">
            Complete at least one mock test or custom test in{" "}
            {activeWorkspace?.examLabel || "your enrolled workspace"} to generate score
            charts, subject accuracy comparisons, and actionable insights.
          </p>
          <button
            type="button"
            onClick={() => onNavigate("mocks")}
            className="mt-5 rounded-xl bg-[#FF6B16] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#EA5A08]"
          >
            Start a Mock Test
          </button>
        </div>
      ) : (
        <>
          {/* Charts Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-extrabold text-[#102C63]">
                1. Score Progress Chart
              </h3>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chronologicalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#102C63"
                      fill="#EAF4FF"
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-extrabold text-[#102C63]">
                2. Subject Performance Chart (%)
              </h3>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectAggregate}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="subject" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="accuracy" fill="#087C72" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-extrabold text-[#102C63]">
                3. Accuracy Over Time (%)
              </h3>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chronologicalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#FF6B16"
                      strokeWidth={2.5}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h3 className="text-sm font-extrabold text-[#102C63]">
                4. Time Management (Minutes Spent per Test)
              </h3>
              <div className="mt-4 h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chronologicalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="timeMins" fill="#102C63" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Strong Areas & Needs Improvement */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6">
              <h3 className="flex items-center gap-2 text-sm font-black text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Strong Areas (70%+ Accuracy)
              </h3>
              <div className="mt-4 space-y-2.5">
                {strongAreas.length === 0 ? (
                  <p className="text-xs text-slate-600">
                    No subject has crossed 70% accuracy across recorded tests yet.
                  </p>
                ) : (
                  strongAreas.map((s) => (
                    <div
                      key={s.subject}
                      className="flex items-center justify-between rounded-xl bg-white p-3 text-xs border border-emerald-100"
                    >
                      <span className="font-bold text-[#102C63]">{s.subject}</span>
                      <span className="font-extrabold text-emerald-700">
                        {s.accuracy}% ({s.correct} correct)
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-6">
              <h3 className="flex items-center gap-2 text-sm font-black text-amber-950">
                <AlertTriangle className="h-4 w-4 text-[#FF6B16]" />
                Needs Improvement (&lt; 70% Accuracy)
              </h3>
              <div className="mt-4 space-y-2.5">
                {weakAreas.length === 0 ? (
                  <p className="text-xs text-slate-600">
                    All attempted subjects currently maintain 70% or higher accuracy.
                  </p>
                ) : (
                  weakAreas.map((s) => (
                    <div
                      key={s.subject}
                      className="flex items-center justify-between rounded-xl bg-white p-3 text-xs border border-amber-100"
                    >
                      <span className="font-bold text-[#102C63]">{s.subject}</span>
                      <span className="font-extrabold text-[#FF6B16]">
                        {s.accuracy}% ({s.wrong} wrong)
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Action Plan */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <h3 className="text-sm font-black text-[#102C63]">
              Personalized Action Plan
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {activeWorkspace?.allowCustomBuilder && (
                <button
                  type="button"
                  onClick={() => onNavigate("custom")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B16] px-4 py-2.5 text-xs font-bold text-white"
                >
                  Practice Weak Chapters in Custom Builder
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate("history")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F6F8FC] px-4 py-2.5 text-xs font-bold text-[#102C63]"
              >
                Review Incorrect Questions in History
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
