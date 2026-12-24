"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  Bot,
  Calculator,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Flame,
  Grid,
  Layers,
  Lock,
  Plus,
  Printer,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Trophy,
  XCircle,
} from "lucide-react";
import type { ExamData } from "../dashboardData";
import {
  advanceFlashcardInterval,
  buildFlashcardsFromMistakes,
  computeBlueprintHeatmap,
  computeCpaReadinessSummary,
  CPA_JOURNAL_ENTRY_SCENARIOS,
  CPA_TBS_LAB_SCENARIOS,
  CPA_WEEKLY_LEADERBOARD_SEED,
  generateCpaStudyPlanner,
  type CpaDiagnosticResult,
  type CpaDisciplineChoice,
  type FlashcardItem,
} from "@/lib/cpaFeatures";
import { getSupabaseClient } from "@/lib/supabaseClient";
import QuestionDiagram from "@/app/test/[testId]/components/QuestionDiagram";
import {
  CpaSpreadsheetPane,
  CpaTapeCalculatorModal,
} from "@/app/test/[testId]/components/CpaExamTools";

export type CpaSuiteSubTab =
  | "heatmap"
  | "flashcards"
  | "planner"
  | "journal"
  | "tbs"
  | "tutor"
  | "leaderboard"
  | "certificates";

interface CpaPrepSuiteTabProps {
  examData: ExamData;
  student: { name: string; email: string };
  initialSubTab?: CpaSuiteSubTab;
  onDownloadReport: () => void;
  isDownloadingReport: boolean;
}

export default function CpaPrepSuiteTab({
  examData,
  student,
  initialSubTab = "heatmap",
  onDownloadReport,
  isDownloadingReport,
}: CpaPrepSuiteTabProps) {
  const [subTab, setSubTab] = useState<CpaSuiteSubTab>(initialSubTab);
  const [discipline, setDiscipline] = useState<CpaDisciplineChoice>("BAR");
  const [diagnostic, setDiagnostic] = useState<CpaDiagnosticResult | null>(null);

  // Study Planner state
  const [examDate, setExamDate] = useState<string>(() => {
    const d = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    return d.toISOString().slice(0, 10);
  });
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  // Flashcard Spaced Repetition state
  const [flashcards, setFlashcards] = useState<FlashcardItem[]>([]);
  const [activeCardIdx, setActiveCardIdx] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  // Journal Entry Practice Lab state
  const [jeIdx, setJeIdx] = useState<number>(0);
  const [jeLines, setJeLines] = useState<
    { account: string; debit: string; credit: string }[]
  >([
    { account: "", debit: "", credit: "" },
    { account: "", debit: "", credit: "" },
  ]);
  const [jeFeedback, setJeFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  // TBS Practice Lab state
  const [tbsIdx, setTbsIdx] = useState<number>(0);
  const [tbsInputs, setTbsInputs] = useState<Record<string, string>>({});
  const [tbsChecked, setTbsChecked] = useState<boolean>(false);
  const [showTbsCalc, setShowTbsCalc] = useState<boolean>(false);
  const [showTbsSheet, setShowTbsSheet] = useState<boolean>(false);

  // CPA AI Tutor state
  const [tutorSection, setTutorSection] = useState<string>("FAR");
  const [tutorInput, setTutorInput] = useState<string>("");
  const [tutorIncludeExample, setTutorIncludeExample] = useState<boolean>(true);
  const [tutorLoading, setTutorLoading] = useState<boolean>(false);
  const [tutorHistory, setTutorHistory] = useState<
    {
      q: string;
      title: string;
      section: string;
      steps: string[];
      example?: string | null;
      trap?: string | null;
    }[]
  >([]);

  // Leaderboard Privacy & Alias state
  const [leaderboardVisible, setLeaderboardVisible] = useState<boolean>(true);
  const [leaderboardAlias, setLeaderboardAlias] = useState<string>(
    student.name || "CPA_Candidate"
  );
  const [leaderboardSectionFilter, setLeaderboardSectionFilter] =
    useState<string>("ALL");

  // Certificate Selection
  const [certSection, setCertSection] = useState<
    "FAR" | "AUD" | "REG" | CpaDisciplineChoice
  >("FAR");

  // Load persisted CPA state from localStorage + backend
  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    try {
      const savedDisc = localStorage.getItem("examboost_cpa_discipline");
      if (savedDisc === "BAR" || savedDisc === "ISC" || savedDisc === "TCP") {
        setDiscipline(savedDisc);
      }
      const savedDiag = localStorage.getItem("examboost_cpa_diagnostic");
      if (savedDiag) setDiagnostic(JSON.parse(savedDiag));

      const savedDate = localStorage.getItem("examboost_cpa_exam_date");
      if (savedDate) setExamDate(savedDate);

      const savedDays = localStorage.getItem("examboost_cpa_planner_done");
      if (savedDays) setCompletedDays(JSON.parse(savedDays));

      const savedCardsRaw = localStorage.getItem("examboost_cpa_flashcards");
      const parsedCards: FlashcardItem[] = savedCardsRaw
        ? JSON.parse(savedCardsRaw)
        : [];
      const merged = buildFlashcardsFromMistakes(
        examData.mistakes,
        parsedCards
      );
      setFlashcards(merged);

      const savedAlias = localStorage.getItem("examboost_cpa_lb_alias");
      if (savedAlias) setLeaderboardAlias(savedAlias);
      const savedVis = localStorage.getItem("examboost_cpa_lb_visible");
      if (savedVis !== null) setLeaderboardVisible(savedVis === "true");
    } catch {
      setFlashcards(buildFlashcardsFromMistakes(examData.mistakes, []));
    }

    // Sync from backend cpa-state
    (async () => {
      try {
        const sb = getSupabaseClient();
        const session = sb ? (await sb.auth.getSession())?.data?.session : null;
        if (!session?.access_token) return;
        const res = await fetch("/api/student/cpa-state", {
          headers: { Authorization: `Bearer ${session.access_token}` },
        });
        const json = await res.json().catch(() => null);
        if (json?.success && json.cpaState) {
          const st = json.cpaState;
          if (st.selectedDiscipline) setDiscipline(st.selectedDiscipline);
          if (st.examDate) setExamDate(st.examDate);
          if (Array.isArray(st.plannerCompletedDays))
            setCompletedDays(st.plannerCompletedDays);
          if (st.diagnosticResult) setDiagnostic(st.diagnosticResult);
          if (typeof st.leaderboardVisible === "boolean")
            setLeaderboardVisible(st.leaderboardVisible);
          if (st.leaderboardAlias) setLeaderboardAlias(st.leaderboardAlias);
        }
      } catch {}
    })();
  }, [examData.mistakes]);

  const persistCpaPatch = async (patch: Record<string, any>) => {
    try {
      const sb = getSupabaseClient();
      const session = sb ? (await sb.auth.getSession())?.data?.session : null;
      if (!session?.access_token) return;
      await fetch("/api/student/cpa-state", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify(patch),
      });
    } catch {}
  };

  const handleDisciplineChange = (d: CpaDisciplineChoice) => {
    setDiscipline(d);
    try {
      localStorage.setItem("examboost_cpa_discipline", d);
    } catch {}
    persistCpaPatch({ selectedDiscipline: d });
  };

  const readiness = useMemo(
    () => computeCpaReadinessSummary(examData, discipline, diagnostic),
    [examData, discipline, diagnostic]
  );

  const heatmap = useMemo(
    () => computeBlueprintHeatmap(examData, discipline),
    [examData, discipline]
  );

  const isPremiumOrElite = examData.series.some((s) => s.isPremium);

  const plannerDays = useMemo(
    () =>
      generateCpaStudyPlanner({
        examDateIso: examDate,
        discipline,
        totalDaysLimit: isPremiumOrElite ? 30 : 14,
        completedDays,
      }),
    [examDate, discipline, isPremiumOrElite, completedDays]
  );

  const togglePlannerDay = (dayNum: number) => {
    const next = completedDays.includes(dayNum)
      ? completedDays.filter((d) => d !== dayNum)
      : [...completedDays, dayNum];
    setCompletedDays(next);
    try {
      localStorage.setItem("examboost_cpa_planner_done", JSON.stringify(next));
    } catch {}
    persistCpaPatch({ plannerCompletedDays: next });
  };

  // Flashcard handlers
  const activeCard = flashcards[activeCardIdx] || null;
  const handleCardReview = (remembered: boolean) => {
    if (!activeCard) return;
    const updated = advanceFlashcardInterval(activeCard, remembered);
    const nextList = flashcards.map((c) => (c.id === updated.id ? updated : c));
    setFlashcards(nextList);
    setFlipped(false);
    setActiveCardIdx((idx) => (idx + 1) % Math.max(1, nextList.length));
    try {
      localStorage.setItem("examboost_cpa_flashcards", JSON.stringify(nextList));
    } catch {}
    persistCpaPatch({ flashcards: nextList.slice(0, 30) });
  };

  // Journal Entry Lab handlers
  const jeScenario = CPA_JOURNAL_ENTRY_SCENARIOS[jeIdx];
  const totalDebit = jeLines.reduce(
    (sum, l) => sum + (parseFloat(l.debit) || 0),
    0
  );
  const totalCredit = jeLines.reduce(
    (sum, l) => sum + (parseFloat(l.credit) || 0),
    0
  );
  const isJeBalanced = totalDebit > 0 && Math.abs(totalDebit - totalCredit) < 0.01;

  const handleCheckJournalEntry = () => {
    if (!isJeBalanced) {
      setJeFeedback({
        ok: false,
        message: `Debits ($${totalDebit.toLocaleString()}) do NOT equal Credits ($${totalCredit.toLocaleString()}). Balance your entry first!`,
      });
      return;
    }

    const nonEmpty = jeLines.filter(
      (l) => l.account && ((parseFloat(l.debit) || 0) > 0 || (parseFloat(l.credit) || 0) > 0)
    );

    const allExpectedMatched = jeScenario.expectedLines.every((exp) =>
      nonEmpty.some(
        (u) =>
          u.account === exp.account &&
          Math.abs((parseFloat(u.debit) || 0) - exp.debit) < 0.01 &&
          Math.abs((parseFloat(u.credit) || 0) - exp.credit) < 0.01
      )
    );

    if (allExpectedMatched && nonEmpty.length === jeScenario.expectedLines.length) {
      setJeFeedback({
        ok: true,
        message: `Correct Entry! ${jeScenario.explanation}`,
      });
    } else {
      setJeFeedback({
        ok: false,
        message: `Entry is balanced ($${totalDebit.toLocaleString()}), but accounts or amounts don't match ${jeScenario.ruleRef}. ${jeScenario.explanation}`,
      });
    }
  };

  // TBS Lab handlers
  const tbsScenario = CPA_TBS_LAB_SCENARIOS[tbsIdx];

  // AI Tutor handler
  const handleAskTutor = async (customPrompt?: string) => {
    const qText = (customPrompt ?? tutorInput).trim();
    if (!qText || tutorLoading) return;
    setTutorLoading(true);
    try {
      const res = await fetch("/api/cpa/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: qText,
          section: tutorSection,
          askExample: tutorIncludeExample,
        }),
      });
      const json = await res.json();
      if (json?.success && json.answer) {
        setTutorHistory((prev) => [
          { q: qText, ...json.answer },
          ...prev.slice(0, 8),
        ]);
        if (!customPrompt) setTutorInput("");
      }
    } catch {}
    setTutorLoading(false);
  };

  // Leaderboard rows
  const leaderboardRows = useMemo(() => {
    const base = [...CPA_WEEKLY_LEADERBOARD_SEED];
    if (leaderboardVisible) {
      const myScore = examData.stats.currentAvgScore || readiness.projectedScaledScore || 64;
      base.push({
        rank: 0,
        displayName: leaderboardAlias.trim() || "CPA_Candidate",
        section: discipline,
        weeklyScaledAvg: myScore,
        assessmentsCompleted: Math.max(1, examData.stats.testsTaken),
        streakDays: examData.stats.streakDays,
        isCurrentUser: true,
      });
    }
    const filtered =
      leaderboardSectionFilter === "ALL"
        ? base
        : base.filter((r) => r.section === leaderboardSectionFilter);
    return filtered
      .sort((a, b) => b.weeklyScaledAvg - a.weeklyScaledAvg)
      .map((r, idx) => ({ ...r, rank: idx + 1 }));
  }, [
    leaderboardVisible,
    leaderboardAlias,
    discipline,
    examData.stats,
    readiness.projectedScaledScore,
    leaderboardSectionFilter,
  ]);

  const subTabs: { id: CpaSuiteSubTab; label: string; icon: any }[] = [
    { id: "heatmap", label: "Blueprint Heatmap", icon: Grid },
    { id: "flashcards", label: "Smart Flashcards", icon: Layers },
    { id: "planner", label: "Study Planner", icon: Calendar },
    { id: "journal", label: "Journal Entry Lab", icon: ClipboardList },
    { id: "tbs", label: "TBS Practice Lab", icon: FileSpreadsheet },
    { id: "tutor", label: "CPA AI Tutor", icon: Bot },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
    { id: "certificates", label: "Certificates", icon: Award },
  ];

  return (
    <div className="space-y-6">
      {/* Top Discipline + Progress Report Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#142B50] p-5 text-white sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#FF7014]" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-200">
              US CPA Interactive Prep Suite
            </span>
          </div>
          <h2 className="mt-1 text-lg font-extrabold sm:text-xl">
            Readiness, Blueprint Heatmap, Labs &amp; Verified AI Tutor
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1 rounded-xl bg-white/10 p-1">
            {(["BAR", "ISC", "TCP"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => handleDisciplineChange(d)}
                className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-extrabold transition ${
                  discipline === d
                    ? "bg-[#FF7014] text-white"
                    : "text-sky-100 hover:bg-white/10"
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={isDownloadingReport}
            onClick={onDownloadReport}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#142B50] hover:bg-sky-50 disabled:opacity-60"
          >
            <Download className="h-3.5 w-3.5 text-[#FF7014]" />
            <span>{isDownloadingReport ? "Generating PDF..." : "Download Progress PDF"}</span>
          </button>
        </div>
      </div>

      {/* Sub-tab Pill Bar */}
      <div className="flex flex-wrap gap-2">
        {subTabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setSubTab(id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
              subTab === id
                ? "border-[#142B50] bg-[#142B50] text-white shadow-xs"
                : "border-slate-200 bg-white text-[#142B50] hover:border-[#164A83]/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            }`}
          >
            <Icon className={`h-3.5 w-3.5 ${subTab === id ? "text-[#FF7014]" : "text-[#164A83]"}`} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* 1. BLUEPRINT HEATMAP */}
      {subTab === "heatmap" && (
        <div className="space-y-5 rounded-[22px] border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
                AICPA CPA Blueprint Heatmap (FAR, AUD, REG + {discipline})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Green (&ge;75% Exam Ready) • Yellow (55–74% Building) • Red (&lt;55% Priority Repair)
              </p>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-bold">
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-800">Green &ge;75%</span>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-800">Yellow 55–74%</span>
              <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-rose-800">Red &lt;55%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {heatmap.map((item) => {
              const colorCls =
                item.status === "green"
                  ? "border-emerald-300 bg-emerald-50/70 text-emerald-950"
                  : item.status === "yellow"
                    ? "border-amber-300 bg-amber-50/70 text-amber-950"
                    : item.status === "red"
                      ? "border-rose-300 bg-rose-50/75 text-rose-950"
                      : "border-slate-200 bg-slate-50 text-slate-700";
              const pillCls =
                item.status === "green"
                  ? "bg-emerald-600 text-white"
                  : item.status === "yellow"
                    ? "bg-amber-500 text-white"
                    : item.status === "red"
                      ? "bg-rose-600 text-white"
                      : "bg-slate-400 text-white";

              return (
                <div key={item.id} className={`rounded-2xl border p-4 ${colorCls}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-80">
                      {item.section} • {item.areaCode} ({item.weightPct})
                    </span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${pillCls}`}>
                      {item.accuracy !== null ? `${item.accuracy}%` : "Untested"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-extrabold">{item.topic}</p>
                  <p className="mt-1 text-[11px] font-semibold opacity-75">
                    {item.status === "green"
                      ? "Target met — maintain via 7d/14d spaced review"
                      : item.status === "yellow"
                        ? "Close to 75 — run 1 TBS + 10 MCQs"
                        : item.status === "red"
                          ? "High-risk area — prioritize Journal/TBS Lab"
                          : "Attempt mocks or Free Diagnostic to score this area"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. SMART REVISION & FLASHCARDS (1d / 3d / 7d / 14d) */}
      {subTab === "flashcards" && (
        <div className="space-y-5 rounded-[22px] border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
                Smart Revision &amp; Spaced Repetition Flashcards
              </h3>
              <p className="text-xs text-slate-500">
                Auto-built from your wrong answers with 1-day, 3-day, 7-day &amp; 14-day revision reminders.
              </p>
            </div>
            <span className="rounded-full bg-[#EDF7FD] px-3 py-1 text-xs font-extrabold text-[#164A83]">
              {flashcards.length} Active Cards
            </span>
          </div>

          {!activeCard ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F8FBFF] p-8 text-center">
              <Layers className="mx-auto h-10 w-10 text-[#164A83]" />
              <h4 className="mt-2 text-sm font-extrabold text-[#142B50]">
                No Wrong-Answer Flashcards Yet
              </h4>
              <p className="mt-1 text-xs text-slate-500">
                Complete a CPA Mock or Practice Assessment — every missed question automatically turns into a 1d/3d/7d/14d spaced flashcard here.
              </p>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>
                  Card {activeCardIdx + 1} of {flashcards.length} • [{activeCard.section}] {activeCard.topic}
                </span>
                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[#C2410C]">
                  Interval: {activeCard.intervalDays}-Day Reminder • Next:{" "}
                  {new Date(activeCard.nextReviewAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                </span>
              </div>

              <div
                onClick={() => setFlipped((f) => !f)}
                className="min-h-[220px] cursor-pointer rounded-2xl border-2 border-[#164A83]/20 bg-[#F8FBFF] p-6 transition hover:border-[#164A83]"
              >
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#164A83]">
                  {flipped ? "Authoritative Answer & Rule (Click to flip back)" : "Question Prompt (Click to reveal answer)"}
                </p>
                {!flipped ? (
                  <p className="mt-3 text-base font-bold leading-relaxed text-[#142B50]">
                    {activeCard.frontQuestion}
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    <p className="text-base font-extrabold text-emerald-700">
                      Correct Answer: {activeCard.backAnswer}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-700">
                      {activeCard.ruleSummary}
                    </p>
                    <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900">
                      {activeCard.trapNote}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleCardReview(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-extrabold text-rose-700 hover:bg-rose-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Still Shaky (Reset to 1-Day)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCardReview(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Mastered (Advance 1d → 3d → 7d → 14d)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. PERSONALIZED STUDY PLANNER */}
      {subTab === "planner" && (
        <div className="space-y-5 rounded-[22px] border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#C2410C]">
                {isPremiumOrElite ? "30-Day Personalized Study Planner Active" : "14-Day Starter Planner (Upgrade to Premium for 30-Day)"}
              </span>
              <h3 className="mt-2 text-base font-extrabold text-[#142B50] dark:text-white">
                Personalized US CPA Study Schedule &amp; Mock Dates
              </h3>
              <p className="text-xs text-slate-500">
                Enter your target exam date to auto-generate daily chapter targets, TBS labs, mocks &amp; spaced revision sessions.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-slate-600">Exam Date:</label>
              <input
                type="date"
                value={examDate}
                onChange={(e) => {
                  const v = e.target.value;
                  setExamDate(v);
                  try {
                    localStorage.setItem("examboost_cpa_exam_date", v);
                  } catch {}
                  persistCpaPatch({ examDate: v });
                }}
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-[#142B50]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {plannerDays.map((day) => (
              <button
                key={day.day}
                type="button"
                onClick={() => togglePlannerDay(day.day)}
                className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                  day.completed
                    ? "border-emerald-300 bg-emerald-50/70"
                    : "border-slate-200 bg-[#F8FBFF] hover:border-[#164A83]/40"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                      day.completed
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {day.completed && <CheckCircle2 className="h-3.5 w-3.5" />}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold text-[#142B50]">
                        Day {day.day} ({day.dateLabel})
                      </span>
                      <span className="rounded bg-[#142B50] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {day.section}
                      </span>
                      <span className="rounded bg-[#E5F3FC] px-2 py-0.5 text-[10px] font-bold text-[#164A83]">
                        {day.taskType}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-slate-700">
                      {day.focusTopic}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-extrabold text-[#FF7014]">
                  {day.targetMinutes}m
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. JOURNAL ENTRY PRACTICE LAB */}
      {subTab === "journal" && (
        <div className="space-y-5 rounded-[22px] border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
                Journal Entry Practice Lab (Live Dr/Cr Balance Check)
              </h3>
              <p className="text-xs text-slate-500">
                Select accounts, enter Debit/Credit amounts, verify balance, and get authoritative explanations.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CPA_JOURNAL_ENTRY_SCENARIOS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setJeIdx(idx);
                    setJeLines([
                      { account: "", debit: "", credit: "" },
                      { account: "", debit: "", credit: "" },
                    ]);
                    setJeFeedback(null);
                  }}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-extrabold ${
                    jeIdx === idx
                      ? "bg-[#142B50] text-white"
                      : "bg-slate-100 text-[#142B50] hover:bg-slate-200"
                  }`}
                >
                  JE #{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#164A83]/15 bg-[#EDF7FD] p-4">
            <div className="flex items-center justify-between text-xs font-extrabold text-[#164A83]">
              <span>
                {jeScenario.section} • {jeScenario.topic}
              </span>
              <span>{jeScenario.ruleRef}</span>
            </div>
            <p className="mt-2 text-sm font-bold leading-relaxed text-[#142B50]">
              {jeScenario.prompt}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase text-slate-500">
                  <th className="py-2 pr-3">Account Title</th>
                  <th className="w-36 py-2 pr-3">Debit ($)</th>
                  <th className="w-36 py-2 pr-3">Credit ($)</th>
                  <th className="w-12 py-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jeLines.map((row, rIdx) => (
                  <tr key={rIdx}>
                    <td className="py-2 pr-3">
                      <select
                        value={row.account}
                        onChange={(e) =>
                          setJeLines((prev) =>
                            prev.map((l, i) =>
                              i === rIdx ? { ...l, account: e.target.value } : l
                            )
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-[#142B50]"
                      >
                        <option value="">Select Account...</option>
                        {jeScenario.availableAccounts.map((acc) => (
                          <option key={acc} value={acc}>
                            {acc}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 pr-3">
                      <input
                        type="number"
                        value={row.debit}
                        onChange={(e) =>
                          setJeLines((prev) =>
                            prev.map((l, i) =>
                              i === rIdx
                                ? { ...l, debit: e.target.value, credit: e.target.value ? "" : l.credit }
                                : l
                            )
                          )
                        }
                        placeholder="0"
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-xs font-bold text-[#142B50]"
                      />
                    </td>
                    <td className="py-2 pr-3">
                      <input
                        type="number"
                        value={row.credit}
                        onChange={(e) =>
                          setJeLines((prev) =>
                            prev.map((l, i) =>
                              i === rIdx
                                ? { ...l, credit: e.target.value, debit: e.target.value ? "" : l.debit }
                                : l
                            )
                          )
                        }
                        placeholder="0"
                        className="w-full rounded-lg border border-slate-300 px-2.5 py-2 font-mono text-xs font-bold text-[#142B50]"
                      />
                    </td>
                    <td className="py-2 text-right">
                      {jeLines.length > 2 && (
                        <button
                          type="button"
                          onClick={() =>
                            setJeLines((prev) => prev.filter((_, i) => i !== rIdx))
                          }
                          className="cursor-pointer rounded p-1 text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-4 font-bold">
              <span>Total Debit: ${totalDebit.toLocaleString()}</span>
              <span>Total Credit: ${totalCredit.toLocaleString()}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                  isJeBalanced
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {isJeBalanced ? "Balanced (Dr = Cr)" : "Out of Balance"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setJeLines((prev) => [
                    ...prev,
                    { account: "", debit: "", credit: "" },
                  ])
                }
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#142B50]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Row</span>
              </button>
              <button
                type="button"
                onClick={handleCheckJournalEntry}
                className="cursor-pointer rounded-lg bg-[#FF7014] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#E8600A]"
              >
                Validate Entry
              </button>
            </div>
          </div>

          {jeFeedback && (
            <div
              className={`rounded-2xl border p-4 text-xs leading-relaxed ${
                jeFeedback.ok
                  ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                  : "border-rose-300 bg-rose-50 text-rose-950"
              }`}
            >
              <p className="font-extrabold">
                {jeFeedback.ok ? "Entry Verified!" : "Review Required:"}
              </p>
              <p className="mt-1">{jeFeedback.message}</p>
              <p className="mt-2 font-bold text-amber-900">
                Exam Trap: {jeScenario.examTrap}
              </p>
            </div>
          )}
        </div>
      )}

      {/* 5. TBS PRACTICE LAB */}
      {subTab === "tbs" && (
        <div className="space-y-5 rounded-[22px] border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
                Independent Task-Based Simulation (TBS) Lab
              </h3>
              <p className="text-xs text-slate-500">
                Multi-exhibit schedules, authoritative research lookup, Spreadsheet &amp; Tape Calculator.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {CPA_TBS_LAB_SCENARIOS.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setTbsIdx(idx);
                    setTbsInputs({});
                    setTbsChecked(false);
                  }}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-extrabold ${
                    tbsIdx === idx
                      ? "bg-[#142B50] text-white"
                      : "bg-slate-100 text-[#142B50]"
                  }`}
                >
                  {sc.section} TBS #{idx + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowTbsCalc((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold text-[#142B50]"
              >
                <Calculator className="h-3.5 w-3.5 text-[#FF7014]" />
                <span>Tape Calc</span>
              </button>
              <button
                type="button"
                onClick={() => setShowTbsSheet((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-bold text-[#142B50]"
              >
                <FileSpreadsheet className="h-3.5 w-3.5 text-[#164A83]" />
                <span>Spreadsheet</span>
              </button>
            </div>
          </div>

          <div className={`grid grid-cols-1 gap-5 ${showTbsSheet ? "lg:grid-cols-12" : ""}`}>
            <div className={showTbsSheet ? "space-y-4 lg:col-span-6" : "space-y-4"}>
              <div className="rounded-2xl border border-slate-200 bg-[#F8FBFF] p-4">
                <span className="text-[11px] font-extrabold uppercase text-[#164A83]">
                  {tbsScenario.title} • {tbsScenario.exhibitTitle}
                </span>
                <p className="mt-2 text-xs font-bold leading-relaxed text-[#142B50] sm:text-sm">
                  {tbsScenario.scenarioPrompt}
                </p>
                <p className="mt-1.5 text-[11px] font-semibold text-slate-500">
                  Research Task: {tbsScenario.researchPrompt}
                </p>
                <QuestionDiagram diagramId={tbsScenario.diagramId} />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {tbsScenario.tasks.map((task) => {
                  const val = (tbsInputs[task.id] || "").trim();
                  const isOk =
                    tbsChecked &&
                    (task.unit === "USD"
                      ? Math.abs(
                          parseFloat(val.replace(/[$,%\s]/g, "")) -
                            parseFloat(task.expectedAnswer)
                        ) < 0.01
                      : val.toLowerCase().includes(task.expectedAnswer.toLowerCase()));
                  return (
                    <div
                      key={task.id}
                      className="rounded-xl border border-slate-200 bg-white p-3"
                    >
                      <label className="block text-[11px] font-extrabold text-[#142B50]">
                        {task.label}
                      </label>
                      <input
                        type="text"
                        value={tbsInputs[task.id] || ""}
                        onChange={(e) =>
                          setTbsInputs((p) => ({ ...p, [task.id]: e.target.value }))
                        }
                        placeholder={task.placeholder}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs font-bold text-[#142B50]"
                      />
                      {tbsChecked && (
                        <p
                          className={`mt-1 text-[11px] font-extrabold ${
                            isOk ? "text-emerald-700" : "text-rose-700"
                          }`}
                        >
                          {isOk ? "Correct" : `Expected: ${task.expectedAnswer}`}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setTbsChecked(true)}
                className="cursor-pointer rounded-xl bg-[#FF7014] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#E8600A]"
              >
                Grade Simulation
              </button>

              {tbsChecked && (
                <div className="rounded-xl border border-[#164A83]/20 bg-[#EDF7FD] p-4 text-xs leading-relaxed text-[#142B50]">
                  <p className="font-extrabold">
                    Authoritative Walkthrough ({tbsScenario.authoritativeCode}):
                  </p>
                  <p className="mt-1">{tbsScenario.explanation}</p>
                </div>
              )}
            </div>

            {showTbsSheet && (
              <div className="h-[440px] overflow-hidden rounded-2xl border border-slate-300 lg:col-span-6">
                <CpaSpreadsheetPane onClose={() => setShowTbsSheet(false)} />
              </div>
            )}
          </div>

          <CpaTapeCalculatorModal
            open={showTbsCalc}
            onClose={() => setShowTbsCalc(false)}
          />
        </div>
      )}

      {/* 6. CPA AI TUTOR (Verified Course Content Guardrail) */}
      {subTab === "tutor" && (
        <div className="space-y-5 rounded-[22px] border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#142B50] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white">
                  Verified Course Scope Only
                </span>
              </div>
              <h3 className="mt-1.5 text-base font-extrabold text-[#142B50] dark:text-white">
                CPA AI Concept Tutor
              </h3>
              <p className="text-xs text-slate-500">
                Ask any FAR, AUD, REG, BAR, ISC or TCP concept question, request examples, and get step-by-step explanations grounded in verified ExamBoost blueprints.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              "Explain ASC 842 ROU Asset with an example",
              "AU-C 705 Adverse vs Disclaimer opinion",
              "IRC §351 and §357(c) debt relief gain",
              "How does Bond Effective Interest amortization work?",
            ].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => handleAskTutor(sample)}
                className="cursor-pointer rounded-full border border-[#164A83]/20 bg-[#EDF7FD] px-3 py-1.5 text-[11px] font-bold text-[#142B50] hover:bg-[#164A83] hover:text-white"
              >
                {sample}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <select
              value={tutorSection}
              onChange={(e) => setTutorSection(e.target.value)}
              className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-xs font-extrabold text-[#142B50]"
            >
              {["FAR", "AUD", "REG", "BAR", "ISC", "TCP"].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={tutorInput}
              onChange={(e) => setTutorInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAskTutor()}
              placeholder="Ask a CPA rule, codification, or calculation question..."
              className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-[#142B50]"
            />
            <button
              type="button"
              disabled={tutorLoading}
              onClick={() => handleAskTutor()}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#FF7014] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#E8600A] disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{tutorLoading ? "Thinking..." : "Ask Tutor"}</span>
            </button>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-600">
            <input
              type="checkbox"
              checked={tutorIncludeExample}
              onChange={(e) => setTutorIncludeExample(e.target.checked)}
            />
            <span>Include worked numerical / exam scenario example</span>
          </label>

          <div className="space-y-4">
            {tutorHistory.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-[#F8FBFF] p-4 space-y-2.5"
              >
                <p className="text-xs font-bold text-slate-500">You asked: {item.q}</p>
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-extrabold text-[#142B50]">{item.title}</h4>
                  <span className="rounded bg-[#142B50] px-2 py-0.5 text-[10px] font-bold text-white">
                    {item.section}
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700">
                  {item.steps.map((st, sIdx) => (
                    <li key={sIdx} className="rounded-lg bg-white p-2.5 border border-slate-100">
                      {st}
                    </li>
                  ))}
                </ul>
                {item.example && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-xs text-emerald-950">
                    <strong>Worked Example:</strong> {item.example}
                  </div>
                )}
                {item.trap && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-950">
                    <strong>CPA Exam Trap:</strong> {item.trap}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. GLOBAL STUDENT LEADERBOARD */}
      {subTab === "leaderboard" && (
        <div className="space-y-5 rounded-[22px] border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
                Global US CPA Weekly Leaderboard
              </h3>
              <p className="text-xs text-slate-500">
                Section-wise weekly rankings with full privacy control &amp; optional display alias.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = !leaderboardVisible;
                  setLeaderboardVisible(next);
                  try {
                    localStorage.setItem("examboost_cpa_lb_visible", String(next));
                  } catch {}
                  persistCpaPatch({ leaderboardVisible: next });
                }}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold ${
                  leaderboardVisible
                    ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                    : "border-slate-300 bg-slate-100 text-slate-600"
                }`}
              >
                {leaderboardVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                <span>{leaderboardVisible ? "Publicly Ranked" : "Private (Hidden)"}</span>
              </button>

              <input
                type="text"
                value={leaderboardAlias}
                onChange={(e) => setLeaderboardAlias(e.target.value)}
                onBlur={() => {
                  try {
                    localStorage.setItem("examboost_cpa_lb_alias", leaderboardAlias);
                  } catch {}
                  persistCpaPatch({ leaderboardAlias });
                }}
                placeholder="Display Name / Alias"
                className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-[#142B50]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["ALL", "FAR", "AUD", "REG", "BAR", "ISC", "TCP"].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setLeaderboardSectionFilter(sec)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
                  leaderboardSectionFilter === sec
                    ? "bg-[#142B50] text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {sec}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-extrabold uppercase text-slate-400">
                  <th className="py-2.5 pr-3">Rank</th>
                  <th className="py-2.5 pr-3">Candidate</th>
                  <th className="py-2.5 pr-3">Section</th>
                  <th className="py-2.5 pr-3">Weekly Scaled Avg</th>
                  <th className="py-2.5 pr-3">Assessments</th>
                  <th className="py-2.5">Streak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-semibold">
                {leaderboardRows.map((row) => (
                  <tr
                    key={`${row.displayName}-${row.rank}`}
                    className={row.isCurrentUser ? "bg-[#EDF7FD] font-extrabold" : ""}
                  >
                    <td className="py-3 pr-3 font-black text-[#142B50]">#{row.rank}</td>
                    <td className="py-3 pr-3 text-[#142B50]">
                      {row.displayName} {row.isCurrentUser && "(You)"}
                    </td>
                    <td className="py-3 pr-3">
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold">
                        {row.section}
                      </span>
                    </td>
                    <td className="py-3 pr-3 font-black text-emerald-700">
                      {row.weeklyScaledAvg} / 99
                    </td>
                    <td className="py-3 pr-3">{row.assessmentsCompleted}</td>
                    <td className="py-3 inline-flex items-center gap-1 text-[#FF7014]">
                      <Flame className="h-3.5 w-3.5" />
                      {row.streakDays}d
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 8. PERFORMANCE CERTIFICATES */}
      {subTab === "certificates" && (
        <div className="space-y-5 rounded-[22px] border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
                ExamBoost Practice Performance Certificates
              </h3>
              <p className="text-xs text-slate-500">
                Section-wise completion &amp; shareable preparation summary (ExamBoost-issued only, not AICPA/NASBA certification).
              </p>
            </div>
            <div className="flex items-center gap-2">
              {(["FAR", "AUD", "REG", discipline] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setCertSection(sec)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-extrabold ${
                    certSection === sec
                      ? "bg-[#142B50] text-white"
                      : "bg-slate-100 text-[#142B50]"
                  }`}
                >
                  {sec}
                </button>
              ))}
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#FF7014] px-3.5 py-1.5 text-xs font-extrabold text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save</span>
              </button>
            </div>
          </div>

          {(() => {
            const secStats =
              readiness.sections.find((s) => s.section === certSection) ||
              readiness.sections[0];
            return (
              <div className="rounded-[20px] border-4 border-double border-[#142B50] bg-gradient-to-br from-[#F8FBFF] via-white to-[#EDF7FD] p-8 text-center shadow-sm">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#142B50] text-[#FF7014]">
                  <Award className="h-6 w-6" />
                </div>
                <p className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#164A83]">
                  ExamBoost Online Exams • Practice Achievement Summary
                </p>
                <h4 className="font-display mt-2 text-2xl font-black text-[#142B50] sm:text-3xl">
                  Certificate of US CPA ({secStats.section}) Practice Readiness
                </h4>
                <p className="mt-2 text-xs font-semibold text-slate-500">
                  Awarded to
                </p>
                <p className="mt-1 text-xl font-black text-[#FF7014]">
                  {student.name || "CPA Candidate"}
                </p>
                <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-slate-700">
                  For completing{" "}
                  <strong>
                    {secStats.assessmentsDone} / {secStats.targetAssessments}
                  </strong>{" "}
                  assessments in <strong>{secStats.label}</strong> with a
                  projected readiness score of{" "}
                  <strong>{secStats.projectedScaled} / 99</strong> (Target
                  Passing Standard: 75).
                </p>

                <div className="mx-auto mt-6 max-w-xl rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-[11px] font-bold text-amber-950">
                  <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-amber-700" />
                  Disclaimer: This is an ExamBoost-issued practice &amp;
                  preparation performance summary. It is NOT an official AICPA,
                  NASBA, or State Board CPA license or score notice.
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
