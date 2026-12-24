"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Award,
  Bot,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Download,
  FileSpreadsheet,
  Flame,
  Grid,
  Layers,
  Target,
  TrendingUp,
} from "lucide-react";
import type { ExamData } from "../dashboardData";
import {
  computeCpaReadinessSummary,
  type CpaDiagnosticResult,
  type CpaDisciplineChoice,
} from "@/lib/cpaFeatures";
import type { CpaSuiteSubTab } from "./CpaPrepSuiteTab";
import { getSupabaseClient } from "@/lib/supabaseClient";

interface CpaOverviewWidgetsProps {
  examData: ExamData;
  onOpenCpaSuite: (subTab: CpaSuiteSubTab) => void;
  onDownloadReport: () => void;
  isDownloadingReport: boolean;
}

export default function CpaOverviewWidgets({
  examData,
  onOpenCpaSuite,
  onDownloadReport,
  isDownloadingReport,
}: CpaOverviewWidgetsProps) {
  const [discipline, setDiscipline] = useState<CpaDisciplineChoice>("BAR");
  const [examDate, setExamDate] = useState<string>(() => {
    const d = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000);
    return d.toISOString().slice(0, 10);
  });
  const [diagnostic, setDiagnostic] = useState<CpaDiagnosticResult | null>(null);
  const [weeklyTargetMocks, setWeeklyTargetMocks] = useState<number>(3);
  const [dailyCheckedDates, setDailyCheckedDates] = useState<string[]>([]);

  const todayIso = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    try {
      const d = localStorage.getItem("examboost_cpa_discipline");
      if (d === "BAR" || d === "ISC" || d === "TCP") setDiscipline(d);
      const dt = localStorage.getItem("examboost_cpa_exam_date");
      if (dt) setExamDate(dt);
      const diag = localStorage.getItem("examboost_cpa_diagnostic");
      if (diag) setDiagnostic(JSON.parse(diag));
      const wt = localStorage.getItem("examboost_cpa_weekly_target");
      if (wt) setWeeklyTargetMocks(Math.max(1, Number(wt) || 3));
      const dc = localStorage.getItem("examboost_cpa_daily_checks");
      if (dc) setDailyCheckedDates(JSON.parse(dc));
    } catch {}
  }, []);

  const persistPatch = async (patch: Record<string, any>) => {
    try {
      const sb = getSupabaseClient();
      const s = sb ? (await sb.auth.getSession())?.data?.session : null;
      if (!s?.access_token) return;
      await fetch("/api/student/cpa-state", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${s.access_token}`,
        },
        body: JSON.stringify(patch),
      });
    } catch {}
  };

  const readiness = useMemo(
    () => computeCpaReadinessSummary(examData, discipline, diagnostic),
    [examData, discipline, diagnostic]
  );

  const daysRemaining = useMemo(() => {
    const target = new Date(examDate);
    if (Number.isNaN(target.getTime())) return 45;
    return Math.max(0, Math.ceil((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
  }, [examDate]);

  const totalAssessments = Math.max(1, examData.mockPapers.length || examData.stats.totalTests);
  const completedAssessments = examData.mockPapers.filter(
    (m) => m.status === "completed"
  ).length;
  const remainingAssessments = Math.max(0, totalAssessments - completedAssessments);
  const completionPct = Math.round((completedAssessments / totalAssessments) * 100);
  const revisionDays = Math.max(3, Math.round(daysRemaining * 0.25));

  const checkedToday = dailyCheckedDates.includes(todayIso);
  const weekProgressCount = dailyCheckedDates.slice(-7).length;
  const missedTargetAlert = weekProgressCount < weeklyTargetMocks && daysRemaining > 0;

  const toggleDailyCheckIn = () => {
    const next = checkedToday
      ? dailyCheckedDates.filter((d) => d !== todayIso)
      : [...dailyCheckedDates, todayIso].slice(-30);
    setDailyCheckedDates(next);
    try {
      localStorage.setItem("examboost_cpa_daily_checks", JSON.stringify(next));
    } catch {}
    persistPatch({ studyPartner: { weeklyTargetMocks, dailyCheckedDates: next } });
  };

  return (
    <div className="space-y-6">
      {/* 1. CPA EXAM COUNTDOWN + STUDY PARTNER ACCOUNTABILITY */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Countdown Card */}
        <div className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7 dark:border-slate-800 dark:bg-[#0D1829]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDF7FD] text-[#164A83]">
                <CalendarClock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#142B50] dark:text-white">
                  CPA Exam Countdown &amp; Readiness
                </h3>
                <p className="text-[11px] text-slate-500">
                  Live schedule tracking for FAR, AUD, REG &amp; {discipline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-slate-500">Exam Date:</span>
              <input
                type="date"
                value={examDate}
                onChange={(e) => {
                  const v = e.target.value;
                  setExamDate(v);
                  try {
                    localStorage.setItem("examboost_cpa_exam_date", v);
                  } catch {}
                  persistPatch({ examDate: v });
                }}
                className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-extrabold text-[#142B50]"
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-[#142B50] p-3 text-white">
              <p className="text-[10px] font-bold uppercase text-sky-200">Countdown</p>
              <p className="mt-1 text-2xl font-black text-[#FF7014]">{daysRemaining}d</p>
              <p className="text-[10px] text-slate-300">Days to Exam</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FBFF] p-3">
              <p className="text-[10px] font-bold uppercase text-slate-500">Remaining</p>
              <p className="mt-1 text-2xl font-black text-[#142B50]">{remainingAssessments}</p>
              <p className="text-[10px] text-slate-500">Assessments Left</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FBFF] p-3">
              <p className="text-[10px] font-bold uppercase text-slate-500">Revision Buffer</p>
              <p className="mt-1 text-2xl font-black text-[#164A83]">{revisionDays}d</p>
              <p className="text-[10px] text-slate-500">Spaced Recall Days</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FBFF] p-3">
              <p className="text-[10px] font-bold uppercase text-slate-500">Completion</p>
              <p className="mt-1 text-2xl font-black text-emerald-700">{completionPct}%</p>
              <p className="text-[10px] text-slate-500">{completedAssessments}/{totalAssessments} Done</p>
            </div>
          </div>
        </div>

        {/* Study Partner / Accountability */}
        <div className="flex flex-col justify-between rounded-[20px] border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5 dark:border-slate-800 dark:bg-[#0D1829]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#FF7014]" />
                <h3 className="text-sm font-extrabold text-[#142B50] dark:text-white">
                  CPA Study Partner &amp; Accountability
                </h3>
              </div>
              <select
                value={weeklyTargetMocks}
                onChange={(e) => {
                  const val = Number(e.target.value) || 3;
                  setWeeklyTargetMocks(val);
                  try {
                    localStorage.setItem("examboost_cpa_weekly_target", String(val));
                  } catch {}
                  persistPatch({ studyPartner: { weeklyTargetMocks: val, dailyCheckedDates } });
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-extrabold text-[#142B50]"
              >
                {[2, 3, 4, 5, 6, 7].map((n) => (
                  <option key={n} value={n}>
                    Target: {n} days/wk
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs font-bold text-slate-600">
              <span>Weekly Check-ins: {weekProgressCount} / {weeklyTargetMocks} days</span>
              <span className="text-[#164A83]">
                {Math.min(100, Math.round((weekProgressCount / weeklyTargetMocks) * 100))}%
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#FF7014] transition-all"
                style={{
                  width: `${Math.min(100, Math.round((weekProgressCount / weeklyTargetMocks) * 100))}%`,
                }}
              />
            </div>

            {missedTargetAlert && (
              <p className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-900">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                <span>
                  Reminder: {weeklyTargetMocks - weekProgressCount} more study check-in(s) needed to hit your weekly target.
                </span>
              </p>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleDailyCheckIn}
              className={`flex-1 cursor-pointer rounded-xl px-3.5 py-2.5 text-xs font-extrabold transition ${
                checkedToday
                  ? "bg-emerald-600 text-white"
                  : "bg-[#142B50] text-white hover:bg-[#164A83]"
              }`}
            >
              {checkedToday ? "Today's Study Target Logged" : "Log Today's Study Check-in"}
            </button>
            <button
              type="button"
              onClick={() => onOpenCpaSuite("planner")}
              className="cursor-pointer rounded-xl border border-slate-200 bg-[#F8FBFF] px-3 py-2.5 text-xs font-extrabold text-[#142B50] hover:bg-[#E5F3FC]"
            >
              Study Planner
            </button>
          </div>
        </div>
      </div>

      {/* 2. CPA READINESS SCORE + 4-SECTION COMPLETION TRACKER */}
      <div className="rounded-[20px] border border-slate-200 bg-white p-5 sm:p-6 shadow-xs dark:border-slate-800 dark:bg-[#0D1829]">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-[#FF7014]" />
              <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
                CPA Readiness Score &amp; 4-Section Completion Tracker
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {readiness.passProbabilityLabel} • Target Passing Standard: 75 / 99
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-xl bg-[#EDF7FD] px-3.5 py-2 text-xs font-extrabold text-[#142B50]">
              Overall Readiness:{" "}
              <span className="text-[#FF7014]">{readiness.overallReadiness}%</span>{" "}
              • Projected:{" "}
              <span className="text-[#164A83]">{readiness.projectedScaledScore}/99</span>
            </div>

            <button
              type="button"
              disabled={isDownloadingReport}
              onClick={onDownloadReport}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#142B50] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#164A83] disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5 text-[#FF7014]" />
              <span>{isDownloadingReport ? "PDF..." : "Progress PDF"}</span>
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {readiness.sections.map((sec) => {
            const pctColor =
              sec.projectedScaled >= 75
                ? "bg-emerald-600"
                : sec.projectedScaled >= 55
                  ? "bg-amber-500"
                  : "bg-[#FF7014]";
            return (
              <div
                key={sec.section}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FBFF] p-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-[#142B50] px-2 py-0.5 text-[11px] font-extrabold text-white">
                      {sec.section}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold ${
                        sec.projectedScaled >= 75
                          ? "text-emerald-700"
                          : "text-[#C2410C]"
                      }`}
                    >
                      {sec.status}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-bold text-slate-600">{sec.label}</p>

                  <div className="mt-3 flex items-baseline justify-between">
                    <span className="text-2xl font-black text-[#142B50]">
                      {sec.readinessScore}%
                    </span>
                    <span className="text-xs font-extrabold text-[#164A83]">
                      Proj: {sec.projectedScaled}/99
                    </span>
                  </div>

                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full ${pctColor}`}
                      style={{ width: `${Math.min(100, sec.readinessScore)}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 border-t border-slate-200/80 pt-2.5 text-[11px] font-semibold text-slate-600">
                  <div>
                    Assessments: <strong>{sec.assessmentsDone}/{sec.targetAssessments}</strong>
                  </div>
                  <div className="mt-0.5 truncate">
                    Weak:{" "}
                    {sec.weakTopics.length > 0
                      ? sec.weakTopics.slice(0, 2).join(", ")
                      : "None flagged yet"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Lab Launchers */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          {[
            { id: "heatmap" as const, label: "Blueprint Heatmap", icon: Grid },
            { id: "flashcards" as const, label: "Smart Flashcards (1d–14d)", icon: Layers },
            { id: "journal" as const, label: "Journal Entry Lab", icon: ClipboardList },
            { id: "tbs" as const, label: "TBS Practice Lab", icon: FileSpreadsheet },
            { id: "tutor" as const, label: "CPA AI Tutor", icon: Bot },
            { id: "leaderboard" as const, label: "Leaderboard", icon: TrendingUp },
            { id: "certificates" as const, label: "Certificates", icon: Award },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onOpenCpaSuite(id)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-extrabold text-[#142B50] hover:border-[#164A83] hover:bg-[#EDF7FD]"
            >
              <Icon className="h-3.5 w-3.5 text-[#FF7014]" />
              <span>{label}</span>
            </button>
          ))}

          <Link
            href="/exams/us-cpa/readiness-assessment"
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-800 hover:bg-emerald-100"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Free Readiness Diagnostic</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
