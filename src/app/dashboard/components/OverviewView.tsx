"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Flame,
  Layers,
  Play,
  Sparkles,
  Target,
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
} from "recharts";
import type {
  EntitledPackage,
  EntitledWorkspace,
  InProgressTestState,
  SavedBookmarkItem,
  StoredTestAttempt,
} from "@/lib/studentEntitlements";
import {
  type DashboardNavId,
  type StudentProfileData,
  formatDurationCompact,
  formatShortDate,
  getAccentByWorkspace,
} from "../types";

interface OverviewViewProps {
  profile: StudentProfileData;
  activeWorkspace: EntitledWorkspace | null;
  packages: EntitledPackage[];
  attempts: StoredTestAttempt[];
  bookmarks: SavedBookmarkItem[];
  inProgressTests: Record<string, InProgressTestState>;
  onNavigate: (tab: DashboardNavId) => void;
  onStartTest: (testId: string) => void;
}

export default function OverviewView({
  profile,
  activeWorkspace,
  packages,
  attempts,
  bookmarks,
  inProgressTests,
  onNavigate,
  onStartTest,
}: OverviewViewProps) {
  const accent = getAccentByWorkspace(activeWorkspace?.workspaceKey || "jee-main");

  const workspaceAttempts = useMemo(() => {
    if (!activeWorkspace) return attempts;
    const filtered = attempts.filter(
      (a) => a.workspaceKey === activeWorkspace.workspaceKey
    );
    return filtered.length > 0 ? filtered : attempts;
  }, [attempts, activeWorkspace]);

  const inProgressList = useMemo(
    () =>
      Object.values(inProgressTests).filter(
        (item) =>
          !activeWorkspace || item.workspaceKey === activeWorkspace.workspaceKey
      ),
    [inProgressTests, activeWorkspace]
  );

  // Strict real statistics computed ONLY from genuine attempts (no invented stats)
  const testsCompletedCount = workspaceAttempts.length;
  const testsAttemptedCount = testsCompletedCount + inProgressList.length;

  const avgScore = useMemo(() => {
    if (workspaceAttempts.length === 0) return null;
    const sum = workspaceAttempts.reduce((acc, a) => acc + Number(a.score || 0), 0);
    return Math.round(sum / workspaceAttempts.length);
  }, [workspaceAttempts]);

  const overallAccuracy = useMemo(() => {
    if (workspaceAttempts.length === 0) return null;
    let totalCorrect = 0;
    let totalAnswered = 0;
    for (const a of workspaceAttempts) {
      totalCorrect += Number(a.correctCount || 0);
      totalAnswered += Number(a.correctCount || 0) + Number(a.incorrectCount || 0);
    }
    if (totalAnswered === 0) {
      const avgAcc =
        workspaceAttempts.reduce((acc, a) => acc + Number(a.accuracy || 0), 0) /
        workspaceAttempts.length;
      return Math.round(avgAcc);
    }
    return Math.round((totalCorrect / totalAnswered) * 100);
  }, [workspaceAttempts]);

  // Score trend chart data
  const scoreTrendData = useMemo(() => {
    return [...workspaceAttempts]
      .slice(0, 8)
      .reverse()
      .map((a, idx) => ({
        name: `#${idx + 1}`,
        score: a.score,
        accuracy: a.accuracy,
        title: a.testTitle,
      }));
  }, [workspaceAttempts]);

  // Subject performance aggregated across attempts
  const subjectStats = useMemo(() => {
    const map = new Map<string, { correct: number; wrong: number; score: number }>();
    for (const a of workspaceAttempts) {
      for (const s of a.subjectBreakdown || []) {
        const cur = map.get(s.subject) || { correct: 0, wrong: 0, score: 0 };
        cur.correct += s.correct || 0;
        cur.wrong += s.incorrect || 0;
        cur.score += s.score || 0;
        map.set(s.subject, cur);
      }
    }
    return Array.from(map.entries()).map(([subject, val]) => {
      const att = val.correct + val.wrong;
      return {
        subject,
        accuracy: att > 0 ? Math.round((val.correct / att) * 100) : 0,
        correct: val.correct,
        wrong: val.wrong,
      };
    });
  }, [workspaceAttempts]);

  // Real personalized recommendations strictly gated on real attempt data
  const recommendations = useMemo(() => {
    const recs: { title: string; detail: string; actionLabel: string; targetTab: DashboardNavId }[] = [];
    if (!activeWorkspace) return recs;

    if (inProgressList.length > 0) {
      recs.push({
        title: `Resume ${inProgressList[0].testTitle}`,
        detail: `${Object.keys(inProgressList[0].responses || {}).length} responses saved from your last session.`,
        actionLabel: "Resume Test",
        targetTab: "mocks",
      });
    }

    if (subjectStats.length > 0) {
      const weakest = [...subjectStats].sort((a, b) => a.accuracy - b.accuracy)[0];
      if (weakest && weakest.accuracy < 75) {
        recs.push({
          title: `Strengthen ${weakest.subject}`,
          detail: `Current accuracy in ${weakest.subject} is ${weakest.accuracy}% (${weakest.wrong} incorrect responses).`,
          actionLabel: activeWorkspace.allowCustomBuilder ? "Create Practice Test" : "Practice Mock",
          targetTab: activeWorkspace.allowCustomBuilder ? "custom" : "mocks",
        });
      }
    }

    if (bookmarks.length > 0) {
      recs.push({
        title: `Revise ${bookmarks.length} Saved Bookmark${bookmarks.length === 1 ? "" : "s"}`,
        detail: "Review questions you saved for quick concept reinforcement.",
        actionLabel: "Open Bookmarks",
        targetTab: "bookmarks",
      });
    }

    if (workspaceAttempts.length === 0 && activeWorkspace.mockTests.length > 0) {
      recs.push({
        title: `Begin ${activeWorkspace.mockTests[0].title}`,
        detail: "Complete your first timed test to establish a genuine score and accuracy baseline.",
        actionLabel: "Browse Mocks",
        targetTab: "mocks",
      });
    }

    return recs.slice(0, 3);
  }, [activeWorkspace, inProgressList, subjectStats, bookmarks.length, workspaceAttempts.length]);

  const nextAvailableMock = useMemo(() => {
    if (!activeWorkspace) return null;
    const completedIds = new Set(workspaceAttempts.map((a) => a.testId));
    return (
      activeWorkspace.mockTests.find((m) => !completedIds.has(m.id)) ||
      activeWorkspace.mockTests[0] ||
      null
    );
  }, [activeWorkspace, workspaceAttempts]);

  // Active packages empty state
  if (packages.filter((p) => p.isActive).length === 0 || !activeWorkspace) {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-[#CFE2F9] bg-gradient-to-br from-[#102C63] via-[#143980] to-[#1A4B9F] p-7 text-white sm:p-10 shadow-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#EAF4FF]">
            ExamBoost Student Portal
          </span>
          <h1 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
            Welcome, {profile.fullName}!
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#D0E2FA] sm:text-base">
            No active test series package is enrolled on your account yet. Once you
            unlock a test series for JEE, NEET, or government exams, your personalized
            mock tests, analytics, and preparation workspace will appear here automatically.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/exams"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B16] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#EA5A08]"
            >
              Browse Exam Catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => onNavigate("support")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 1. TOP WELCOME BANNER */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${accent.softBg} ${accent.badgeText}`}
              >
                <Compass className="h-3.5 w-3.5" />
                {activeWorkspace.examLabel}
              </span>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                {activeWorkspace.planTier} Plan
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-black tracking-tight text-[#102C63] dark:text-white sm:text-3xl">
              Welcome back, {profile.fullName}!
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Your preparation journey continues. Let&apos;s make today count.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {inProgressList.length > 0 ? (
              <button
                type="button"
                onClick={() => onStartTest(inProgressList[0].testId)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B16] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#EA5A08]"
              >
                <Play className="h-4 w-4 fill-white" />
                Resume Saved Test
              </button>
            ) : nextAvailableMock ? (
              <button
                type="button"
                onClick={() => onStartTest(nextAvailableMock.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B16] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#EA5A08]"
              >
                Continue Preparation
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate("mocks")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B16] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#EA5A08]"
              >
                Continue Preparation
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {activeWorkspace.allowCustomBuilder && (
              <button
                type="button"
                onClick={() => onNavigate("custom")}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F6F8FC] dark:bg-slate-800 px-4 py-3 text-sm font-bold text-[#102C63] dark:text-white hover:bg-[#EAF4FF]"
              >
                <Sparkles className="h-4 w-4 text-[#FF6B16]" />
                Custom Test
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. FOUR REAL QUICK STATISTICS CARDS */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Tests Attempted",
            value: String(testsAttemptedCount),
            sub:
              inProgressList.length > 0
                ? `${inProgressList.length} currently in progress`
                : "Total initiated sessions",
            icon: FileText,
            iconBg: "bg-[#EAF4FF] text-[#102C63]",
          },
          {
            label: "Tests Completed",
            value: String(testsCompletedCount),
            sub: `Across ${activeWorkspace.examLabel}`,
            icon: CheckCircle2,
            iconBg: "bg-[#EAF7F4] text-[#087C72]",
          },
          {
            label: "Average Score",
            value: avgScore !== null ? String(avgScore) : "—",
            sub:
              avgScore !== null
                ? "Mean score on submitted tests"
                : "Complete 1 test to unlock",
            icon: Target,
            iconBg: "bg-[#FFF3EB] text-[#FF6B16]",
          },
          {
            label: "Overall Accuracy",
            value: overallAccuracy !== null ? `${overallAccuracy}%` : "—",
            sub:
              overallAccuracy !== null
                ? "Verified correct / attempted"
                : "No graded attempts yet",
            icon: Activity,
            iconBg: "bg-slate-100 text-[#102C63]",
          },
        ].map(({ label, value, sub, icon: Icon, iconBg }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {label}
              </p>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-black tracking-tight text-[#102C63] dark:text-white">
              {value}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500">{sub}</p>
          </div>
        ))}
      </section>

      {/* 3. PREPARATION OVERVIEW + RECOMMENDATIONS */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Preparation Overview Charts */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-base font-extrabold text-[#102C63] dark:text-white">
                Preparation Overview &amp; Score Trends
              </h2>
              <p className="text-xs text-slate-500">
                Real score trajectory and subject accuracy from your submitted attempts
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("analytics")}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6B16] hover:underline"
            >
              Full Analytics
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {scoreTrendData.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 bg-[#F6F8FC] dark:bg-slate-800/40 px-6 py-12 text-center mt-5">
              <BarChart3 className="h-10 w-10 text-slate-400" />
              <p className="mt-3 text-sm font-extrabold text-[#102C63] dark:text-white">
                No Completed Tests Yet
              </p>
              <p className="mt-1 max-w-md text-xs text-slate-500">
                Attempt a mock test or generate a custom chapter test to track your real
                score progression and subject accuracy here.
              </p>
              <button
                type="button"
                onClick={() => onNavigate("mocks")}
                className="mt-4 rounded-xl bg-[#102C63] px-4 py-2 text-xs font-bold text-white hover:bg-[#193F87]"
              >
                Explore Available Mock Tests
              </button>
            </div>
          ) : (
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div className="h-56">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Recent Score Trend
                </p>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={scoreTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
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

              <div className="h-56">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Subject Accuracy (%)
                </p>
                {subjectStats.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={subjectStats}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="subject" tick={{ fontSize: 11 }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="accuracy" fill="#FF6B16" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center rounded-xl bg-[#F6F8FC] text-xs font-medium text-slate-500">
                    Subject breakdown appears after full mock or multi-subject tests.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Personalized Recommendations */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs lg:col-span-4">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
            <TrendingUp className="h-4 w-4 text-[#FF6B16]" />
            <h2 className="text-base font-extrabold text-[#102C63] dark:text-white">
              Recommended Actions
            </h2>
          </div>

          <div className="mt-4 space-y-3">
            {recommendations.length === 0 ? (
              <p className="rounded-xl bg-[#F6F8FC] p-4 text-xs leading-relaxed text-slate-600">
                Personalized focus recommendations will appear automatically as you complete
                tests in {activeWorkspace.examLabel}.
              </p>
            ) : (
              recommendations.map((rec) => (
                <div
                  key={rec.title}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-700 bg-[#F6F8FC] dark:bg-slate-800/50 p-4"
                >
                  <p className="text-sm font-bold text-[#102C63] dark:text-white">
                    {rec.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {rec.detail}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(rec.targetTab)}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#FF6B16] hover:underline"
                  >
                    {rec.actionLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 4. CONTINUE PRACTICING + RECENT ACTIVITY */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Continue Practicing */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-base font-extrabold text-[#102C63] dark:text-white">
                Continue Practicing ({activeWorkspace.examLabel})
              </h2>
              <p className="text-xs text-slate-500">
                Available tests included in your enrolled package
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("mocks")}
              className="text-xs font-bold text-[#102C63] dark:text-sky-400 hover:underline"
            >
              View All
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {activeWorkspace.mockTests.slice(0, 4).map((test) => {
              const prevAttempt = workspaceAttempts.find((a) => a.testId === test.id);
              const inProgress = Boolean(inProgressTests[test.id]);
              return (
                <div
                  key={test.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#EAF4FF] px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#102C63]">
                        {test.categoryType}
                      </span>
                      {inProgress && (
                        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                          In Progress
                        </span>
                      )}
                      {prevAttempt && !inProgress && (
                        <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          Best: {prevAttempt.score}/{prevAttempt.maxMarks}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 truncate text-sm font-bold text-[#102C63] dark:text-white">
                      {test.title}
                    </h3>
                    <p className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" />
                        {test.totalQuestions} Questions
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {test.durationMinutes} mins
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartTest(test.id)}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#FF6B16] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#EA5A08]"
                  >
                    {inProgress ? "Resume" : prevAttempt ? "Retake" : "Start Test"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
            {activeWorkspace.mockTests.length === 0 && (
              <p className="rounded-xl bg-[#F6F8FC] p-5 text-center text-xs text-slate-500">
                No mock papers are currently linked to this package.
              </p>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xs lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h2 className="text-base font-extrabold text-[#102C63] dark:text-white">
              Recent Activity
            </h2>
            <button
              type="button"
              onClick={() => onNavigate("history")}
              className="text-xs font-bold text-[#FF6B16] hover:underline"
            >
              Test History
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {attempts.length === 0 ? (
              <div className="rounded-xl bg-[#F6F8FC] dark:bg-slate-800/40 p-6 text-center">
                <Flame className="mx-auto h-7 w-7 text-slate-400" />
                <p className="mt-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                  No recent submissions yet
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Your completed mocks and custom tests will log here automatically.
                </p>
              </div>
            ) : (
              attempts.slice(0, 5).map((att) => (
                <div
                  key={att.attemptId}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-[#F6F8FC] dark:bg-slate-800/40 p-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold text-[#102C63] dark:text-white">
                      {att.testTitle}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {att.testType} · {formatShortDate(att.completedAt)} ·{" "}
                      {formatDurationCompact(att.timeTakenSeconds)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-black text-[#102C63] dark:text-white">
                      {att.score}/{att.maxMarks}
                    </p>
                    <p className="text-[11px] font-bold text-[#087C72]">
                      {att.accuracy}% acc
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
