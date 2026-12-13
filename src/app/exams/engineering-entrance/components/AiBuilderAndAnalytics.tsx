"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Crown,
  Sliders,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AI_BUILDER_CHAPTERS,
  ANALYTICS_SNAPSHOTS,
  CHAPTER_ACCURACY_SAMPLE,
} from "./engineeringData";

type SubjectKey = "Physics" | "Chemistry" | "Mathematics";
type DifficultyOption = "Easy" | "Medium" | "Hard" | "Mixed";
type PatternOption = "JEE Main" | "JEE Advanced";
type QuestionTypeOption = "MCQ" | "Numerical" | "MCQ + Numerical";

interface AiBuilderSectionProps {
  onScrollToPlans: () => void;
}

/* ========================================================================= */
/* SECTION 6: AI CUSTOM TEST BUILDER — ELITE (Soft Blueprint Slate Band)    */
/* ========================================================================= */
export function AiBuilderSection({ onScrollToPlans }: AiBuilderSectionProps) {
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectKey[]>([
    "Physics",
    "Mathematics",
  ]);
  const [activeTabSubject, setActiveTabSubject] =
    useState<SubjectKey>("Physics");
  const [selectedChapters, setSelectedChapters] = useState<string[]>([
    "Rotational Dynamics",
    "Electrostatics & Capacitance",
    "Definite Integration & Area",
  ]);
  const [questionCount, setQuestionCount] = useState<number>(30);
  const [difficulty, setDifficulty] = useState<DifficultyOption>("Mixed");
  const [pattern, setPattern] = useState<PatternOption>("JEE Main");
  const [questionTypes, setQuestionTypes] =
    useState<QuestionTypeOption>("MCQ + Numerical");
  const [durationMins, setDurationMins] = useState<number>(60);
  const [sourcePreset, setSourcePreset] = useState<
    "custom" | "weak" | "incorrect"
  >("custom");
  const [creditsRemaining, setCreditsRemaining] = useState<number>(12);
  const totalCycleCredits = 20;
  const [generatedPreview, setGeneratedPreview] = useState<boolean>(false);

  const toggleSubject = (sub: SubjectKey) => {
    setGeneratedPreview(false);
    setSelectedSubjects((prev) => {
      if (prev.includes(sub)) {
        if (prev.length === 1) return prev;
        const next = prev.filter((s) => s !== sub);
        if (activeTabSubject === sub) setActiveTabSubject(next[0]);
        return next;
      }
      setActiveTabSubject(sub);
      return [...prev, sub];
    });
  };

  const toggleChapter = (chapterName: string) => {
    setGeneratedPreview(false);
    setSourcePreset("custom");
    setSelectedChapters((prev) =>
      prev.includes(chapterName)
        ? prev.length > 1
          ? prev.filter((c) => c !== chapterName)
          : prev
        : [...prev, chapterName]
    );
  };

  const applyPreset = (preset: "weak" | "incorrect") => {
    setGeneratedPreview(false);
    setSourcePreset(preset);
    const matches: string[] = [];
    selectedSubjects.forEach((sub) => {
      AI_BUILDER_CHAPTERS[sub].forEach((ch) => {
        if (ch.tag === preset) matches.push(ch.name);
      });
    });
    if (matches.length > 0) setSelectedChapters(matches);
  };

  const handleGenerateTest = () => {
    setGeneratedPreview(true);
    setCreditsRemaining((prev) => (prev > 1 ? prev - 1 : totalCycleCredits));
  };

  return (
    <section
      id="ai-test-builder"
      className="scroll-mt-20 border-b border-slate-200 bg-[#F4F7FB] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#142B50] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              <Crown className="h-3.5 w-3.5 text-[#FF7014]" />
              <span>Elite Exclusive Feature</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl">
              Your Practice. Your Rules.{" "}
              <span className="text-[#FF7014]">Powered by AI.</span>
            </h2>
            <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              Build custom JEE Main or JEE Advanced practice papers from weak
              chapters and previously incorrect questions.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#142B50] shadow-xs">
            <Cpu className="h-4 w-4 text-[#FF7014]" />
            <span>
              {creditsRemaining} / {totalCycleCredits} AI Custom Test Credits • 1 Credit = 1 Custom Paper
            </span>
          </div>
        </div>

        {/* Custom Paper Builder Container */}
        <div className="mt-10 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 8 Cols: Controls */}
            <div className="space-y-6 border-b border-slate-200 p-6 sm:p-8 lg:col-span-8 lg:border-r lg:border-b-0">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Exam Pattern
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(["JEE Main", "JEE Advanced"] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          setPattern(p);
                          setGeneratedPreview(false);
                        }}
                        className={`cursor-pointer rounded-xl border py-2.5 text-xs font-bold transition-colors ${
                          pattern === p
                            ? "border-[#164A83] bg-[#164A83] text-white"
                            : "border-slate-200 bg-[#F8FBFF] text-[#142B50] hover:border-[#164A83]"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Question Types
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(["MCQ", "Numerical", "MCQ + Numerical"] as const).map(
                      (qt) => (
                        <button
                          key={qt}
                          type="button"
                          onClick={() => {
                            setQuestionTypes(qt);
                            setGeneratedPreview(false);
                          }}
                          className={`cursor-pointer rounded-xl border px-2 py-2.5 text-[11px] font-bold transition-colors ${
                            questionTypes === qt
                              ? "border-[#142B50] bg-[#142B50] text-white"
                              : "border-slate-200 bg-[#F8FBFF] text-[#142B50]"
                          }`}
                        >
                          {qt}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Select Subjects &amp; Chapters
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => applyPreset("weak")}
                      className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                        sourcePreset === "weak"
                          ? "bg-orange-100 text-[#C2410C]"
                          : "bg-[#F8FBFF] text-slate-600 hover:bg-orange-50"
                      }`}
                    >
                      Weak Chapters
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset("incorrect")}
                      className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-bold transition-colors ${
                        sourcePreset === "incorrect"
                          ? "bg-[#E5F3FC] text-[#164A83]"
                          : "bg-[#F8FBFF] text-slate-600 hover:bg-[#E5F3FC]"
                      }`}
                    >
                      Incorrect Questions
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {(["Physics", "Chemistry", "Mathematics"] as const).map(
                    (sub) => {
                      const active = selectedSubjects.includes(sub);
                      return (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => toggleSubject(sub)}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-colors ${
                            active
                              ? "border-[#164A83] bg-[#E5F3FC] text-[#142B50]"
                              : "border-slate-200 bg-white text-slate-500"
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded border ${
                              active
                                ? "border-[#164A83] bg-[#164A83] text-white"
                                : "border-slate-300"
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                          {sub}
                        </button>
                      );
                    }
                  )}
                </div>

                <div className="mt-4 rounded-xl bg-[#F8FBFF] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
                    <div className="flex flex-wrap gap-1.5">
                      {selectedSubjects.map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => setActiveTabSubject(sub)}
                          className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-bold ${
                            activeTabSubject === sub
                              ? "bg-[#142B50] text-white"
                              : "bg-white text-slate-600"
                          }`}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-[#164A83]">
                      {selectedChapters.length} chapters chosen
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {AI_BUILDER_CHAPTERS[activeTabSubject].map((chapter) => {
                      const checked = selectedChapters.includes(chapter.name);
                      return (
                        <button
                          key={chapter.name}
                          type="button"
                          onClick={() => toggleChapter(chapter.name)}
                          className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                            checked
                              ? "border-[#164A83] bg-white text-[#142B50]"
                              : "border-transparent bg-white/70 text-slate-600"
                          }`}
                        >
                          <span className="truncate pr-2">{chapter.name}</span>
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                              checked
                                ? "border-[#164A83] bg-[#164A83] text-white"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 border-t border-slate-100 pt-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Difficulty
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {(["Easy", "Medium", "Hard", "Mixed"] as const).map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => {
                          setDifficulty(d);
                          setGeneratedPreview(false);
                        }}
                        className={`cursor-pointer rounded-lg border py-2 text-xs font-bold ${
                          difficulty === d
                            ? "border-[#164A83] bg-[#164A83] text-white"
                            : "border-slate-200 bg-[#F8FBFF] text-[#142B50]"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Questions
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {[15, 30, 45, 60, 75].map((cnt) => (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => {
                          setQuestionCount(cnt);
                          setGeneratedPreview(false);
                        }}
                        className={`cursor-pointer rounded-lg border py-2 text-xs font-bold ${
                          questionCount === cnt
                            ? "border-[#142B50] bg-[#142B50] text-white"
                            : "border-slate-200 bg-[#F8FBFF] text-[#142B50]"
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Duration (Mins)
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {[30, 45, 60, 90, 180].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => {
                          setDurationMins(mins);
                          setGeneratedPreview(false);
                        }}
                        className={`cursor-pointer rounded-lg border py-2 text-xs font-bold ${
                          durationMins === mins
                            ? "border-[#164A83] bg-[#164A83] text-white"
                            : "border-slate-200 bg-[#F8FBFF] text-[#142B50]"
                        }`}
                      >
                        {mins}m
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Deep Navy Summary Panel */}
            <div className="flex flex-col justify-between bg-[#142B50] p-6 text-white sm:p-8 lg:col-span-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-200">
                  <Sliders className="h-4 w-4 text-[#FF7014]" />
                  <span>Your Custom Paper</span>
                </div>

                <h3 className="font-display mt-2 text-xl font-extrabold">
                  {pattern} Practice Test
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {sourcePreset === "weak"
                    ? "Built from your weak accuracy chapters."
                    : sourcePreset === "incorrect"
                      ? "Built from previously missed questions."
                      : "Tailored to your selected chapters and difficulty."}
                </p>

                <div className="mt-5 space-y-3 border-y border-white/15 py-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Subjects</span>
                    <span className="font-bold text-white">
                      {selectedSubjects.join(", ")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Chapters</span>
                    <span className="font-bold text-white">
                      {selectedChapters.length} Selected
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Difficulty</span>
                    <span className="font-bold text-[#FF7014]">
                      {difficulty}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Question Types</span>
                    <span className="font-bold text-white">
                      {questionTypes}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Length &amp; Time</span>
                    <span className="font-bold text-white">
                      {questionCount} Qs • {durationMins} Mins
                    </span>
                  </div>
                </div>

                {generatedPreview && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 rounded-xl bg-emerald-500/15 border border-emerald-400/30 p-3.5 text-xs"
                  >
                    <p className="flex items-center gap-1.5 font-bold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      Test Ready ({questionCount} Qs • {durationMins} Mins)
                    </p>
                    <Link
                      href={
                        pattern === "JEE Advanced"
                          ? "/series/mock-eng-adv-elite/ai-generator"
                          : "/series/mock-eng-main-elite/ai-generator"
                      }
                      className="mt-2 inline-flex items-center gap-1 font-bold text-white hover:text-[#FF7014] hover:underline"
                    >
                      <span>Open in Test Generator</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </motion.div>
                )}
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={handleGenerateTest}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#FF7014] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#E8600A]"
                >
                  <Cpu className="h-4 w-4" />
                  <span>Generate My Test</span>
                </button>

                <button
                  type="button"
                  onClick={onScrollToPlans}
                  className="inline-flex w-full cursor-pointer items-center justify-center rounded-[12px] border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-bold text-white hover:bg-white hover:text-[#142B50]"
                >
                  See Elite Plan Benefits
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================= */
/* SECTION 7: PERFORMANCE ANALYTICS (Clean White Open Data Canvas)           */
/* ========================================================================= */
export function AnalyticsSection() {
  const [mounted, setMounted] = useState(false);
  const [selectedTestIdx, setSelectedTestIdx] = useState<number>(
    ANALYTICS_SNAPSHOTS.length - 1
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentSnapshot = ANALYTICS_SNAPSHOTS[selectedTestIdx];
  const prevSnapshot =
    selectedTestIdx > 0
      ? ANALYTICS_SNAPSHOTS[selectedTestIdx - 1]
      : ANALYTICS_SNAPSHOTS[0];

  const scoreDelta = currentSnapshot.score - prevSnapshot.score;
  const accDelta = +(currentSnapshot.accuracy - prevSnapshot.accuracy).toFixed(
    1
  );

  const subjectChartData = [
    {
      subject: "Physics",
      Current: currentSnapshot.physicsAcc,
      Previous: prevSnapshot.physicsAcc,
    },
    {
      subject: "Chemistry",
      Current: currentSnapshot.chemistryAcc,
      Previous: prevSnapshot.chemistryAcc,
    },
    {
      subject: "Maths",
      Current: currentSnapshot.mathsAcc,
      Previous: prevSnapshot.mathsAcc,
    },
  ];

  const totalAttemptItems =
    currentSnapshot.correct +
    currentSnapshot.incorrect +
    currentSnapshot.skipped;

  return (
    <section
      id="performance-analytics"
      className="scroll-mt-20 bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#FF7014]">
              Student Performance Analytics
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl">
              Every Attempt Tells You Where to Improve.
            </h2>
            <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              Track overall accuracy, Physics-Chemistry-Maths scores, time per
              question, and personalized revision recommendations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F4F7FB] p-1.5">
            {ANALYTICS_SNAPSHOTS.map((snap, idx) => (
              <button
                key={snap.id}
                type="button"
                onClick={() => setSelectedTestIdx(idx)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  selectedTestIdx === idx
                    ? "bg-[#142B50] text-white"
                    : "text-[#142B50] hover:bg-white"
                }`}
              >
                {snap.label}
              </button>
            ))}
          </div>
        </div>

        {/* Open Top-Accent KPI Strip (NO closed box borders!) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-t-2 border-[#164A83] pt-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Overall Accuracy</span>
              <Target className="h-4 w-4 text-[#164A83]" />
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[#142B50]">
                {currentSnapshot.accuracy}%
              </span>
              <span
                className={`inline-flex items-center gap-0.5 text-xs font-bold ${
                  accDelta >= 0 ? "text-emerald-700" : "text-rose-600"
                }`}
              >
                {accDelta >= 0 ? (
                  <ArrowUpRight className="h-3.5 w-3.5" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5" />
                )}
                {accDelta >= 0 ? `+${accDelta}%` : `${accDelta}%`}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">Sample report preview</p>
          </div>

          <div className="border-t-2 border-[#FF7014] pt-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>{currentSnapshot.label} Score</span>
              <TrendingUp className="h-4 w-4 text-[#FF7014]" />
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[#142B50]">
                {currentSnapshot.score}
                <span className="text-base font-semibold text-slate-400">
                  /{currentSnapshot.maxScore}
                </span>
              </span>
              <span className="text-xs font-bold text-[#164A83]">
                {scoreDelta >= 0 ? `+${scoreDelta}` : scoreDelta} vs{" "}
                {prevSnapshot.label}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Test-to-test comparison
            </p>
          </div>

          <div className="border-t-2 border-[#142B50] pt-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Avg Time / Question</span>
              <Clock className="h-4 w-4 text-[#142B50]" />
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-3xl font-extrabold text-[#142B50]">
                {currentSnapshot.avgTimeSec}s
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Target ≤125s
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Chem 78s • Phy 118s • Maths 146s
            </p>
          </div>

          <div className="border-t-2 border-emerald-600 pt-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500">
              <span>Question Split (75 Qs)</span>
              <Activity className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                style={{
                  width: `${(currentSnapshot.correct / totalAttemptItems) * 100}%`,
                }}
                className="bg-emerald-600"
              />
              <div
                style={{
                  width: `${(currentSnapshot.incorrect / totalAttemptItems) * 100}%`,
                }}
                className="bg-rose-500"
              />
              <div
                style={{
                  width: `${(currentSnapshot.skipped / totalAttemptItems) * 100}%`,
                }}
                className="bg-slate-300"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] font-bold">
              <span className="text-emerald-700">
                {currentSnapshot.correct} Correct
              </span>
              <span className="text-rose-600">
                {currentSnapshot.incorrect} Wrong
              </span>
              <span className="text-slate-500">
                {currentSnapshot.skipped} Skipped
              </span>
            </div>
          </div>
        </div>

        {/* Charts Row on Soft Tinted Canvas */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[20px] bg-[#F5F9FF] p-6 lg:col-span-7">
            <h3 className="font-display text-lg font-extrabold text-[#142B50]">
              Score Progression
            </h3>
            <p className="text-xs text-slate-500">
              Mock test score growth across recent attempts (out of 300)
            </p>
            <div className="mt-4 h-60 w-full min-w-0">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <AreaChart
                    data={ANALYTICS_SNAPSHOTS}
                    margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#CBD5E1"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="label"
                      tick={{ fill: "#475569", fontSize: 11, fontWeight: 600 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[100, 260]}
                      tick={{ fill: "#475569", fontSize: 11, fontWeight: 600 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#CBD5E1",
                        borderRadius: "10px",
                        fontSize: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      stroke="#164A83"
                      strokeWidth={2.5}
                      fill="#DBEAFE"
                      fillOpacity={0.85}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full rounded-xl bg-white" />
              )}
            </div>
          </div>

          <div className="rounded-[20px] bg-[#F5F9FF] p-6 lg:col-span-5">
            <h3 className="font-display text-lg font-extrabold text-[#142B50]">
              Subject Performance (%)
            </h3>
            <p className="text-xs text-slate-500">
              {currentSnapshot.label} compared with {prevSnapshot.label}
            </p>
            <div className="mt-4 h-60 w-full min-w-0">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart
                    data={subjectChartData}
                    margin={{ top: 10, right: 16, left: -16, bottom: 0 }}
                    barGap={6}
                    barCategoryGap="28%"
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#CBD5E1"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="subject"
                      tick={{ fill: "#142B50", fontSize: 12, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tick={{ fill: "#475569", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        borderColor: "#CBD5E1",
                        borderRadius: "10px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      dataKey="Previous"
                      fill="#94A3B8"
                      barSize={24}
                      radius={[6, 6, 0, 0]}
                    />
                    <Bar
                      dataKey="Current"
                      fill="#FF7014"
                      barSize={24}
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full rounded-xl bg-white" />
              )}
            </div>
          </div>
        </div>

        {/* Bottom Diagnostic Summary */}
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-200 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-base font-extrabold text-[#142B50]">
              Chapter-wise Accuracy
            </h3>
            <div className="mt-4 space-y-3">
              {CHAPTER_ACCURACY_SAMPLE.map((item) => (
                <div key={item.chapter}>
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-[#142B50]">
                      {item.chapter}
                    </span>
                    <span
                      className={`font-extrabold ${
                        item.accuracy >= 75
                          ? "text-[#164A83]"
                          : "text-[#FF7014]"
                      }`}
                    >
                      {item.accuracy}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      style={{ width: `${item.accuracy}%` }}
                      className={`h-full rounded-full ${
                        item.accuracy >= 75
                          ? "bg-[#164A83]"
                          : "bg-[#FF7014]"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-extrabold text-[#142B50]">
              Strong &amp; Weak Topics
            </h3>
            <div className="mt-4 space-y-4">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Strong Topics
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["Coordination Compounds", "Electrostatics", "Matrices"].map(
                    (t) => (
                      <span
                        key={t}
                        className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800"
                      >
                        {t}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <p className="flex items-center gap-1.5 text-xs font-bold text-rose-700">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Needs Practice
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    "Ionic Equilibrium",
                    "Rotational Dynamics",
                    "Definite Integration",
                  ].map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[20px] bg-[#142B50] p-6 text-white lg:col-span-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-200">
                Next Practice Plan
              </p>
              <h3 className="font-display mt-1.5 text-lg font-extrabold">
                Recommended Next Steps
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-slate-200">
                <li>
                  • Reattempt 6 missed Ionic Equilibrium &amp; Rotational
                  questions
                </li>
                <li>• Take a 30-min Definite Integration speed test</li>
                <li>• Review bookmarked Electrostatics formulas</li>
              </ul>
            </div>

            <Link
              href="/dashboard?tab=analytics"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF7014] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#E8600A]"
            >
              <span>View Full Analytics</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
