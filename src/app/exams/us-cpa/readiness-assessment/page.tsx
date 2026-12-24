"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Lock,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  CPA_DIAGNOSTIC_QUESTIONS,
  evaluateCpaDiagnostic,
  type CpaDiagnosticResult,
  type CpaDisciplineChoice,
} from "@/lib/cpaFeatures";
import { getSupabaseClient } from "@/lib/supabaseClient";

export default function CpaReadinessAssessmentPage() {
  const [stage, setStage] = useState<"intro" | "quiz" | "result">("intro");
  const [discipline, setDiscipline] = useState<CpaDisciplineChoice>("BAR");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(20 * 60);
  const [result, setResult] = useState<CpaDiagnosticResult | null>(null);

  useEffect(() => {
    try {
      const savedDisc = window.localStorage.getItem("examboost_cpa_discipline");
      if (savedDisc === "BAR" || savedDisc === "ISC" || savedDisc === "TCP") {
        setDiscipline(savedDisc);
      }
      const savedRes = window.localStorage.getItem("examboost_cpa_diagnostic");
      if (savedRes) {
        const parsed = JSON.parse(savedRes) as CpaDiagnosticResult;
        if (parsed && parsed.sectionScores) {
          setResult(parsed);
        }
      }
    } catch {}
  }, []);

  const activeQuestions = useMemo(
    () =>
      CPA_DIAGNOSTIC_QUESTIONS.filter(
        (q) =>
          q.section === "FAR" ||
          q.section === "AUD" ||
          q.section === "REG" ||
          q.section === discipline
      ),
    [discipline]
  );

  useEffect(() => {
    if (stage !== "quiz") return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitAssessment();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  });

  const handleStart = () => {
    try {
      window.localStorage.setItem("examboost_cpa_discipline", discipline);
    } catch {}
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(20 * 60);
    setStage("quiz");
  };

  const handleSubmitAssessment = async () => {
    const evaluated = evaluateCpaDiagnostic(answers, discipline);
    setResult(evaluated);
    setStage("result");

    try {
      window.localStorage.setItem("examboost_cpa_discipline", discipline);
      window.localStorage.setItem(
        "examboost_cpa_diagnostic",
        JSON.stringify(evaluated)
      );
      const sb = getSupabaseClient();
      const session = sb ? (await sb.auth.getSession())?.data?.session : null;
      if (session?.access_token) {
        await fetch("/api/student/cpa-state", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            selectedDiscipline: discipline,
            diagnosticResult: evaluated,
          }),
        });
      }
    } catch {}
  };

  const currentQ = activeQuestions[currentIdx];
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="min-h-screen w-full bg-[#F4F8FD] pt-24 pb-16 text-[#142B50]">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/exams/us-cpa"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#164A83] hover:text-[#FF7014]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to US CPA Overview</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-extrabold text-emerald-800">
            <Sparkles className="h-3.5 w-3.5" />
            100% Free • No Payment Required
          </span>
        </div>

        {stage === "intro" && (
          <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">
            <div className="bg-[#142B50] p-7 text-white sm:p-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-sky-300">
                Free Diagnostic Baseline • AICPA Evolution
              </p>
              <h1 className="font-display mt-2 text-2xl font-extrabold sm:text-4xl">
                CPA Exam Readiness Assessment{" "}
                <span className="text-[#FF7014]">(Free)</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                Discover your exact readiness score across FAR, AUD, REG &amp;
                your chosen Discipline before investing a single rupee. Get your
                Weakest 10 Topics, Recommended Study Hours, and a Personalized
                CPA Preparation Roadmap.
              </p>
            </div>

            <div className="space-y-6 p-7 sm:p-10">
              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Step 1: Select Your CPA Discipline Section
                </label>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(
                    [
                      {
                        id: "BAR" as const,
                        title: "BAR",
                        sub: "Business Analysis & Reporting",
                      },
                      {
                        id: "ISC" as const,
                        title: "ISC",
                        sub: "Information Systems & Controls",
                      },
                      {
                        id: "TCP" as const,
                        title: "TCP",
                        sub: "Tax Compliance & Planning",
                      },
                    ] as const
                  ).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDiscipline(d.id)}
                      className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                        discipline === d.id
                          ? "border-[#164A83] bg-[#EDF7FD] ring-2 ring-[#164A83]/20"
                          : "border-slate-200 bg-white hover:border-[#164A83]/40"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-lg font-extrabold text-[#142B50]">
                          {d.title}
                        </span>
                        {discipline === d.id && (
                          <CheckCircle2 className="h-5 w-5 text-[#FF7014]" />
                        )}
                      </div>
                      <p className="mt-1 text-xs font-semibold text-slate-600">
                        {d.sub}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-[#F8FBFF] p-5 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    Questions
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-[#142B50]">
                    {activeQuestions.length} Blueprint Items
                  </p>
                  <p className="text-xs text-slate-500">
                    FAR • AUD • REG • {discipline}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    Time Limit
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-[#142B50]">
                    20 Minutes
                  </p>
                  <p className="text-xs text-slate-500">
                    Instant diagnostic report
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-400">
                    Output Report
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-[#142B50]">
                    Weakest 10 + Roadmap
                  </p>
                  <p className="text-xs text-slate-500">
                    Hours needed per section
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleStart}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-[12px] bg-[#FF7014] px-7 py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#E8600A]"
                >
                  <span>Start Free Readiness Assessment</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                {result && (
                  <button
                    type="button"
                    onClick={() => setStage("result")}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-[12px] border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-[#142B50] hover:bg-slate-50"
                  >
                    <span>View My Last Diagnostic ({result.overallScore}/100)</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {stage === "quiz" && currentQ && (
          <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#142B50] px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-[#FF7014] px-2.5 py-1 text-xs font-extrabold">
                  {currentQ.section}
                </span>
                <span className="text-xs font-bold text-sky-100">
                  Question {currentIdx + 1} of {activeQuestions.length} •{" "}
                  {currentQ.topic}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1 font-mono text-xs font-bold">
                <Clock className="h-3.5 w-3.5 text-[#FF7014]" />
                {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-base font-bold leading-relaxed text-[#142B50] sm:text-lg">
                {currentQ.stem}
              </p>

              <div className="mt-6 space-y-3">
                {currentQ.options.map((opt, oIdx) => {
                  const picked = answers[currentQ.id] === oIdx;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [currentQ.id]: oIdx }))
                      }
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition ${
                        picked
                          ? "border-[#164A83] bg-[#EDF7FD] font-bold text-[#142B50]"
                          : "border-slate-200 bg-white text-slate-700 hover:border-[#164A83]/40"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                          picked
                            ? "bg-[#164A83] text-white"
                            : "bg-slate-100 text-[#142B50]"
                        }`}
                      >
                        {["A", "B", "C", "D"][oIdx]}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-[#142B50] disabled:opacity-40"
                >
                  Previous
                </button>

                <div className="flex items-center gap-2">
                  {currentIdx < activeQuestions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentIdx((i) =>
                          Math.min(activeQuestions.length - 1, i + 1)
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#142B50] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#164A83]"
                    >
                      <span>Save &amp; Next</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmitAssessment}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FF7014] px-6 py-2.5 text-xs font-extrabold text-white hover:bg-[#E8600A]"
                    >
                      <span>Generate My CPA Readiness Report</span>
                      <CheckCircle2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {stage === "result" && result && (
          <div className="space-y-6">
            {/* Score Summary Card */}
            <div className="rounded-[24px] bg-[#142B50] p-7 text-white sm:p-9">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-200">
                    <Target className="h-3.5 w-3.5 text-[#FF7014]" />
                    Diagnostic Readiness Breakdown
                  </span>
                  <h2 className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
                    Overall CPA Readiness:{" "}
                    <span className="text-[#FF7014]">
                      {result.overallScore}/100
                    </span>
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-slate-300">
                    AICPA Passing Standard is 75 Scaled. Review your section-wise
                    diagnostic scores, weakest 10 topics, and recommended study
                    hours below.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { k: "FAR", v: result.sectionScores.FAR },
                    { k: "AUD", v: result.sectionScores.AUD },
                    { k: "REG", v: result.sectionScores.REG },
                    { k: result.discipline, v: result.sectionScores.DISCIPLINE },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-center"
                    >
                      <p className="text-[11px] font-bold text-sky-200">
                        {item.k}
                      </p>
                      <p
                        className={`font-display mt-1 text-xl font-black ${
                          item.v >= 75
                            ? "text-emerald-300"
                            : item.v >= 55
                              ? "text-amber-300"
                              : "text-rose-300"
                        }`}
                      >
                        {item.v}/100
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Weakest 10 Topics + Recommended Study Hours */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-[22px] border border-slate-200 bg-white p-6 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-extrabold text-[#142B50]">
                    Weakest 10 Blueprint Topics
                  </h3>
                  <span className="text-xs font-bold text-rose-600">
                    Priority Repair List
                  </span>
                </div>
                <div className="mt-4 space-y-2.5">
                  {result.weakestTopics.map((wt, i) => (
                    <div
                      key={`${wt.section}-${wt.topic}-${i}`}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#F8FBFF] px-3.5 py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="rounded bg-[#142B50] px-2 py-0.5 text-[10px] font-extrabold text-white">
                          {wt.section}
                        </span>
                        <span className="font-bold text-[#142B50]">
                          {wt.topic}
                        </span>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-extrabold ${
                          wt.score >= 75
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {wt.score}/100
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-[22px] border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#FF7014]" />
                    <h3 className="font-display text-lg font-extrabold text-[#142B50]">
                      Recommended Study Hours
                    </h3>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {result.recommendedHours.map((rh) => (
                      <div
                        key={rh.section}
                        className="rounded-xl border border-slate-100 bg-[#EDF7FD] p-3.5"
                      >
                        <p className="text-xs font-bold text-[#164A83]">
                          {rh.section}
                        </p>
                        <p className="font-display mt-1 text-2xl font-black text-[#142B50]">
                          {rh.hours} hrs
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[22px] border border-slate-200 bg-white p-6">
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-[#164A83]" />
                    <h3 className="font-display text-lg font-extrabold text-[#142B50]">
                      Personalized Preparation Roadmap
                    </h3>
                  </div>
                  <ul className="mt-3 space-y-2.5 text-xs font-medium leading-relaxed text-slate-700">
                    {result.roadmap.map((step) => (
                      <li
                        key={step}
                        className="rounded-xl border border-slate-100 bg-[#F8FBFF] p-3"
                      >
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Conversion Banner */}
            <div className="rounded-[24px] border-2 border-[#FF7014] bg-white p-7 shadow-md sm:p-9">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-extrabold text-[#C2410C]">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>Next Recommended Step</span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-extrabold text-[#142B50] sm:text-2xl">
                    Your preparation needs improvement. Unlock your personalized
                    CPA practice workspace.
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Get access to 25–80 Prometric mocks, Blueprint Heatmap,
                    Journal Entry &amp; TBS Labs, Smart Revision Flashcards, and
                    Downloadable Progress Reports starting at ₹399 (Section
                    Pack) or ₹999 (All 4 Sections).
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
                  <Link
                    href="/exams/us-cpa#pricing-plans"
                    className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#FF7014] px-6 py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#E8600A]"
                  >
                    <Lock className="h-4 w-4" />
                    <span>Unlock My CPA Preparation Plan</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setStage("intro")}
                    className="cursor-pointer rounded-[12px] border border-slate-300 bg-white px-4 py-3.5 text-xs font-bold text-[#142B50] hover:bg-slate-50"
                  >
                    Retake Diagnostic
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
