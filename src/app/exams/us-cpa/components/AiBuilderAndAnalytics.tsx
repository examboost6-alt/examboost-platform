"use client";

import React, { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Crown,
  Sliders,
  Target,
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
  CPA_AI_BUILDER_CHAPTERS,
  CPA_ANALYTICS_SNAPSHOTS,
  CPA_BLUEPRINT_ACCURACY_SAMPLE,
} from "./cpaData";

type SectionKey = "FAR" | "AUD" | "REG" | "Disciplines";
type DifficultyOption = "Remembering" | "Application" | "Analysis" | "Mixed";
type FormatMixOption = "MCQ + TBS Mix" | "TBS Exhibits Only" | "Blueprint MCQs";

interface AiBuilderSectionProps {
  onScrollToPlans: () => void;
}

/* ========================================================================= */
/* SECTION 6: AI CUSTOM CPA TEST BUILDER — ELITE (#F4F7FB)                   */
/* ========================================================================= */
export function AiBuilderSection({ onScrollToPlans }: AiBuilderSectionProps) {
  const [selectedSections, setSelectedSections] = useState<SectionKey[]>([
    "FAR",
    "AUD",
  ]);
  const [activeTabSection, setActiveTabSection] =
    useState<SectionKey>("FAR");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "ASC 842 Leases & ROU Assets",
    "ASC 606 Revenue Recognition",
    "AU-C 705 Modified Opinions & Reports",
  ]);
  const [questionCount, setQuestionCount] = useState<number>(30);
  const [difficulty, setDifficulty] = useState<DifficultyOption>("Mixed");
  const [formatMix, setFormatMix] =
    useState<FormatMixOption>("MCQ + TBS Mix");
  const [durationMins, setDurationMins] = useState<number>(60);
  const [sourcePreset, setSourcePreset] = useState<
    "custom" | "weak" | "incorrect"
  >("custom");
  const [creditsRemaining, setCreditsRemaining] = useState<number>(15);
  const totalCycleCredits = 20;
  const [generatedPreview, setGeneratedPreview] = useState<boolean>(false);

  const toggleSection = (sec: SectionKey) => {
    setGeneratedPreview(false);
    setSelectedSections((prev) => {
      if (prev.includes(sec)) {
        if (prev.length === 1) return prev;
        const next = prev.filter((s) => s !== sec);
        if (activeTabSection === sec) setActiveTabSection(next[0]);
        return next;
      }
      setActiveTabSection(sec);
      return [...prev, sec];
    });
  };

  const toggleTopic = (topicName: string) => {
    setGeneratedPreview(false);
    setSourcePreset("custom");
    setSelectedTopics((prev) =>
      prev.includes(topicName)
        ? prev.length > 1
          ? prev.filter((t) => t !== topicName)
          : prev
        : [...prev, topicName]
    );
  };

  const applyPreset = (preset: "weak" | "incorrect") => {
    setGeneratedPreview(false);
    setSourcePreset(preset);
    const matches: string[] = [];
    selectedSections.forEach((sec) => {
      CPA_AI_BUILDER_CHAPTERS[sec].forEach((ch) => {
        if (ch.tag === preset) matches.push(ch.name);
      });
    });
    if (matches.length > 0) setSelectedTopics(matches);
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
              <span>US CPA Elite Exclusive Feature</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl">
              Targeted Blueprint Drills.{" "}
              <span className="text-[#FF7014]">Powered by AI.</span>
            </h2>
            <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              Assemble custom AICPA Blueprint practice tests across FAR, AUD, REG
              &amp; Disciplines (BAR/ISC/TCP) combining MCQs &amp; TBS exhibits.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#142B50] shadow-xs">
            <Cpu className="h-4 w-4 text-[#FF7014]" />
            <span>
              {creditsRemaining} / {totalCycleCredits} AI Custom Test Credits • 1 Credit = 1 Custom Paper
            </span>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 8 Cols */}
            <div className="space-y-6 border-b border-slate-200 p-6 sm:p-8 lg:col-span-8 lg:border-r lg:border-b-0">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Examination Framework
                  </p>
                  <div className="mt-2 rounded-xl border border-[#164A83] bg-[#EDF7FD] px-4 py-2.5 text-xs font-extrabold text-[#142B50]">
                    AICPA CPA Evolution • 0–99 Scaled Standard
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Question Format
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {(
                      [
                        "MCQ + TBS Mix",
                        "TBS Exhibits Only",
                        "Blueprint MCQs",
                      ] as const
                    ).map((fm) => (
                      <button
                        key={fm}
                        type="button"
                        onClick={() => {
                          setFormatMix(fm);
                          setGeneratedPreview(false);
                        }}
                        className={`cursor-pointer rounded-xl border px-2 py-2.5 text-[11px] font-bold transition-colors ${
                          formatMix === fm
                            ? "border-[#142B50] bg-[#142B50] text-white"
                            : "border-slate-200 bg-[#F8FBFF] text-[#142B50]"
                        }`}
                      >
                        {fm}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Select CPA Sections &amp; Blueprint Areas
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
                      Weak Blueprints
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
                      Missed Simulations
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {(["FAR", "AUD", "REG", "Disciplines"] as const).map((sec) => {
                    const active = selectedSections.includes(sec);
                    return (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => toggleSection(sec)}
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
                        {sec}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-xl bg-[#F8FBFF] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
                    <div className="flex flex-wrap gap-1.5">
                      {selectedSections.map((sec) => (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => setActiveTabSection(sec)}
                          className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-bold ${
                            activeTabSection === sec
                              ? "bg-[#142B50] text-white"
                              : "bg-white text-slate-600"
                          }`}
                        >
                          {sec}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-[#164A83]">
                      {selectedTopics.length} areas chosen
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {CPA_AI_BUILDER_CHAPTERS[activeTabSection].map((topic) => {
                      const checked = selectedTopics.includes(topic.name);
                      return (
                        <button
                          key={topic.name}
                          type="button"
                          onClick={() => toggleTopic(topic.name)}
                          className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                            checked
                              ? "border-[#164A83] bg-white text-[#142B50]"
                              : "border-transparent bg-white/70 text-slate-600"
                          }`}
                        >
                          <span className="truncate pr-2">{topic.name}</span>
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
                    AICPA Skill Level
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {(
                      [
                        "Remembering",
                        "Application",
                        "Analysis",
                        "Mixed",
                      ] as const
                    ).map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => {
                          setDifficulty(d);
                          setGeneratedPreview(false);
                        }}
                        className={`cursor-pointer rounded-lg border px-1.5 py-2 text-[11px] font-bold ${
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
                    Items / Questions
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {[15, 30, 50, 72, 82].map((cnt) => (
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
                    {[30, 60, 90, 120, 240].map((mins) => (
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

            {/* Right 4 Cols: Navy Summary */}
            <div className="flex flex-col justify-between bg-[#142B50] p-6 text-white sm:p-8 lg:col-span-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-200">
                  <Sliders className="h-4 w-4 text-[#FF7014]" />
                  <span>Custom CPA Assessment</span>
                </div>

                <h3 className="font-display mt-2 text-xl font-extrabold">
                  US CPA Blueprint Session
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {sourcePreset === "weak"
                    ? "Focused on your lowest-scoring ASC/IRC areas."
                    : sourcePreset === "incorrect"
                      ? "Targets previously missed MCQ & TBS items."
                      : "Tailored to your chosen CPA sections and skill weights."}
                </p>

                <div className="mt-5 space-y-3 border-y border-white/15 py-4 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-300">Sections</span>
                    <span className="font-bold text-right">
                      {selectedSections.join(", ")}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-300">Blueprint Topics</span>
                    <span className="font-bold">
                      {selectedTopics.length} areas
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-300">Mix &amp; Skill</span>
                    <span className="font-bold text-right">
                      {formatMix} • {difficulty}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-300">Length</span>
                    <span className="font-bold">
                      {questionCount} Items • {durationMins}m
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-300">Generation Cost</span>
                    <span className="font-bold text-[#FF7014]">1 AI Credit</span>
                  </div>
                </div>

                {generatedPreview && (
                  <div className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-3.5 text-xs">
                    <div className="flex items-center gap-2 font-bold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Custom CPA Testlet Ready</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-emerald-50/90">
                      {questionCount} items generated across{" "}
                      {selectedTopics.slice(0, 2).join(", ")}
                      {selectedTopics.length > 2
                        ? ` +${selectedTopics.length - 2} more`
                        : ""}
                      .
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={handleGenerateTest}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#FF7014] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#E8600A]"
                >
                  <Cpu className="h-4 w-4" />
                  <span>Preview Custom Generation</span>
                </button>

                <button
                  type="button"
                  onClick={onScrollToPlans}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-white/25 bg-white/5 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[#142B50]"
                >
                  <span>Unlock in US CPA Elite (₹2,999)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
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
/* SECTION 7: PERFORMANCE ANALYTICS (0–99 Scaled Score Progression)          */
/* ========================================================================= */
export function AnalyticsSection() {
  const [selectedIdx, setSelectedIdx] = useState<number>(5);
  const currentSnap = CPA_ANALYTICS_SNAPSHOTS[selectedIdx];
  const prevSnap = CPA_ANALYTICS_SNAPSHOTS[Math.max(0, selectedIdx - 1)];
  const delta = currentSnap.scaledScore - prevSnap.scaledScore;

  return (
    <section
      id="performance-analytics"
      className="scroll-mt-20 bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#164A83]">
              Prometric Testlet Analytics
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl">
              Climb Past the{" "}
              <span className="text-[#FF7014]">75 Passing Score</span> Threshold
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#EDF7FD] p-1.5">
            {CPA_ANALYTICS_SNAPSHOTS.map((snap, idx) => (
              <button
                key={snap.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  selectedIdx === idx
                    ? "bg-[#142B50] text-white"
                    : "text-[#142B50] hover:bg-white"
                }`}
              >
                {snap.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FBFF] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                Projected CPA Score
              </span>
              <Target className="h-4 w-4 text-[#FF7014]" />
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-[#142B50]">
              {currentSnap.scaledScore}
              <span className="text-base font-bold text-slate-400">/99</span>
            </p>
            <p className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
              {delta >= 0 ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {delta >= 0 ? `+${delta}` : delta} vs prior •{" "}
              {currentSnap.scaledScore >= 75 ? "Pass Zone" : "Building"}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FBFF] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                MCQ Testlet Accuracy
              </span>
              <Activity className="h-4 w-4 text-[#164A83]" />
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-[#142B50]">
              {currentSnap.mcqAcc}%
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              50% Section Score Weight
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FBFF] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                TBS Exhibit Accuracy
              </span>
              <Award className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-[#142B50]">
              {currentSnap.tbsAcc}%
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              50% Section Score Weight
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FBFF] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                Avg Time / TBS Exhibit
              </span>
              <Clock className="h-4 w-4 text-[#FF7014]" />
            </div>
            <p className="font-display mt-2 text-3xl font-extrabold text-[#142B50]">
              {currentSnap.avgMinPerTbs}m
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              MCQ pace: {currentSnap.avgSecPerMcq}s / item
            </p>
          </div>
        </div>

        {/* 2 Recharts Panels */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-extrabold text-[#142B50]">
                  Simulated CPA Score Growth (0–99 Scale)
                </h3>
                <p className="text-xs text-slate-500">
                  Target passing score is 75 across FAR, AUD, REG &amp; Discipline
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                88 Scaled Readiness
              </span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CPA_ANALYTICS_SNAPSHOTS}>
                  <defs>
                    <linearGradient id="cpaScoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#164A83" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#164A83" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: "#475569", fontWeight: 600 }}
                  />
                  <YAxis
                    domain={[50, 99]}
                    tick={{ fontSize: 11, fill: "#475569", fontWeight: 600 }}
                  />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="scaledScore"
                    stroke="#164A83"
                    strokeWidth={3}
                    fill="url(#cpaScoreGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-extrabold text-[#142B50]">
                  Blueprint Area Proficiency
                </h3>
                <p className="text-xs text-slate-500">
                  Identify GASB &amp; Lease topics pulling scaled score below 75
                </p>
              </div>
              <AlertTriangle className="h-4 w-4 text-[#FF7014]" />
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CPA_BLUEPRINT_ACCURACY_SAMPLE} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: "#475569" }}
                  />
                  <YAxis
                    dataKey="area"
                    type="category"
                    width={145}
                    tick={{ fontSize: 10, fill: "#142B50", fontWeight: 600 }}
                  />
                  <Tooltip />
                  <Bar
                    dataKey="accuracy"
                    fill="#FF7014"
                    radius={[0, 6, 6, 0]}
                    barSize={16}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
