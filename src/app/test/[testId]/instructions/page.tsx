"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  HelpCircle,
  Laptop,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import { getCpaPaperConfig } from "../cpaBlueprintConfig";

export default function TestInstructions({
  params,
}: {
  params: { testId: string };
}) {
  const router = useRouter();
  const [language, setLanguage] = useState<"english" | "hindi">("english");
  const [agree, setAgree] = useState(false);

  const testId = params?.testId || "mock-eng-1-test-1";
  const isCpa = testId.includes("cpa");
  const isNeet = !isCpa && testId.includes("med");
  const isAdvanced = !isCpa && (testId.includes("eng-2") || testId.includes("eng-adv"));
  const seriesId = isCpa
    ? testId.replace(/-(far|aud|reg|bar|disc)-test-\d+$/, "").replace(/-test-\d+$/, "") || "mock-cpa-1"
    : testId.replace(/-test-\d+$/, "") || "mock-eng-1";

  const isAiMock = testId.includes("ai-mock");
  const isDaily = testId.includes("daily-challenge");
  const cpaCfg = isCpa ? getCpaPaperConfig(testId) : null;

  let duration = cpaCfg ? cpaCfg.durationMinutes : 180;
  let totalQuestions = cpaCfg ? cpaCfg.totalQuestions : isNeet ? 180 : 75;
  let totalMarks = cpaCfg ? cpaCfg.maxScaledScore : isNeet ? 720 : 300;
  let examFormat = cpaCfg
    ? cpaCfg.sectionFullTitle
    : isNeet
      ? "NEET UG 2027"
      : isAdvanced
        ? "JEE Advanced 2027"
        : "JEE Main 2027";

  const testNumMatch = testId.match(/test-(\d+)/);
  const testNumber = testNumMatch ? testNumMatch[1].padStart(2, "0") : "01";
  let testTitle = cpaCfg
    ? cpaCfg.paperTitle
    : `${isNeet ? "Medical" : isAdvanced ? "JEE Advanced" : "JEE Main"} Full Mock Test ${testNumber}`;

  if (isCpa && cpaCfg) {
    // Preserve computed real AICPA section/testlet metadata
  } else if (testId.startsWith("mock-eng-basic") || testId.startsWith("mock-eng-main-basic")) {
    examFormat = "JEE Main Basic";
    testTitle = `JEE Main Basic — Full Mock Paper ${testNumber}`;
  } else if (testId.startsWith("mock-eng-premium") || testId.startsWith("mock-eng-main-premium")) {
    examFormat = "JEE Main Premium";
    testTitle = `JEE Main Premium — Full Mock Paper ${testNumber}`;
  } else if (testId.startsWith("mock-eng-elite") || testId.startsWith("mock-eng-main-elite")) {
    examFormat = "JEE Main Elite";
    testTitle = `JEE Main Elite — Full Mock Paper ${testNumber}`;
  } else if (testId.startsWith("mock-eng-adv")) {
    examFormat = "JEE Advanced (Paper 1 + Paper 2 Session)";
    testTitle = `JEE Advanced Mock Paper ${testNumber}`;
  }

  if (isDaily) {
    duration = 20;
    totalQuestions = 18;
    totalMarks = 72;
    examFormat = "JEE Daily Sprint";
    testTitle = "Today's JEE Daily Challenge (18 Qs)";
  } else if (isAiMock && isCpa) {
    duration = 60;
    totalQuestions = 20;
    totalMarks = 99;
    examFormat = "US CPA AI Custom Simulation";
    testTitle = "US CPA AI Custom Practice (MCQ + TBS)";
  } else if (isAiMock) {
    duration = 45;
    totalQuestions = 30;
    totalMarks = 120;
    examFormat = "Adaptive AI Mock";
    testTitle = "AI Custom Practice Drill";
  }

  const subjectBreakdown = isCpa && isAiMock
    ? [
        { name: "T1: MCQ", qs: 16, marks: 50, isTbs: false },
        { name: "T2: TBS", qs: 4, marks: 50, isTbs: true },
      ]
    : cpaCfg
    ? cpaCfg.testlets.map((t) => ({
        name: t.label,
        qs: t.count,
        marks: t.weightPct,
        isTbs: t.itemType === "Numerical",
      }))
    : isNeet
      ? [
          { name: "Physics", qs: 45, marks: 180, isTbs: false },
          { name: "Chemistry", qs: 45, marks: 180, isTbs: false },
          { name: "Botany", qs: 45, marks: 180, isTbs: false },
          { name: "Zoology", qs: 45, marks: 180, isTbs: false },
        ]
    : isDaily || isAiMock
      ? [
          {
            name: "Physics",
            qs: Math.round(totalQuestions / 3),
            marks: Math.round(totalMarks / 3),
          },
          {
            name: "Chemistry",
            qs: Math.round(totalQuestions / 3),
            marks: Math.round(totalMarks / 3),
          },
          {
            name: "Mathematics",
            qs: totalQuestions - 2 * Math.round(totalQuestions / 3),
            marks: totalMarks - 2 * Math.round(totalMarks / 3),
          },
        ]
      : [
          { name: "Physics", qs: 25, marks: 100 },
          { name: "Chemistry", qs: 25, marks: 100 },
          { name: "Mathematics", qs: 25, marks: 100 },
        ];

  const handleProceed = () => {
    if (!agree) {
      alert(
        "Please check the declaration checkbox to proceed to the examination."
      );
      return;
    }
    router.push(`/test/${testId}/engine?lang=${isCpa ? "english" : language}`);
  };

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-white pt-0 pb-16 text-[#142B50] [font-family:var(--font-inter-inst),sans-serif] [&_.font-display]:[font-family:var(--font-jakarta-inst),sans-serif]"
    >
      {/* ================================================================= */}
      {/* TOP BRIEFING HEADER (Matches ExamBoost Sky + Navy Aesthetic)      */}
      {/* ================================================================= */}
      <section className="border-b border-slate-200 bg-[#EDF7FD] py-7 sm:py-10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="group inline-flex items-center gap-2 text-xs font-bold text-[#164A83] transition-colors hover:text-[#FF7014] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              <span>Back</span>
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#164A83]/15 bg-white px-3 py-1 text-xs font-bold text-[#142B50]">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>CBT Exam Mode Ready</span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#142B50] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {examFormat} Official Pattern
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800">
                  Real CBT Simulation
                </span>
              </div>

              <h1 className="font-display mt-3 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#142B50] sm:text-3xl lg:text-[2.1rem]">
                {testTitle}
              </h1>
              <p className="mt-1.5 text-sm font-medium text-slate-600">
                Read the exam instructions and marking rules carefully before
                starting the live countdown timer.
              </p>
            </div>

            {/* Clean 2x2 Metric Grid */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {[
                { icon: Clock, label: "Duration", val: `${duration} Mins` },
                {
                  icon: FileText,
                  label: "Questions",
                  val: `${totalQuestions} Qs`,
                },
                {
                  icon: Award,
                  label: isCpa ? "Pass Scale" : "Max Marks",
                  val: isCpa ? "75 / 99 Scale" : `${totalMarks} Marks`,
                },
                { icon: Laptop, label: "Mode", val: isCpa ? "Prometric CBT" : "Online CBT" },
              ].map(({ icon: Icon, label, val }) => (
                <div
                  key={label}
                  className="rounded-xl border border-[#164A83]/15 bg-white px-4 py-3 shadow-xs"
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    <Icon className="h-3.5 w-3.5 text-[#164A83]" />
                    <span>{label}</span>
                  </div>
                  <p className="font-display mt-1 text-sm font-extrabold text-[#142B50] sm:text-base">
                    {val}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* MAIN TWO-COLUMN WORKSPACE: RULES (7/12) + LAUNCH CARD (5/12)      */}
      {/* ================================================================= */}
      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT COLUMN (7/12): Paper Structure, General Rules, NTA Legend */}
          <div className="space-y-8 lg:col-span-7">
            {/* 1. Subject & Paper Structure */}
            <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#142B50]">
                  1. {isCpa ? "AICPA Testlet & Weightage Breakdown" : "Subject & Section Breakdown"}
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                  {isCpa && isAiMock
                    ? `16 MCQs (50% weight) + 4 TBS Simulations (50% weight) = ${totalQuestions} Total Questions across ${duration} minutes.`
                    : isCpa
                    ? `${cpaCfg?.mcqCount} MCQs (${cpaCfg?.mcqWeightPct}% weight) + ${cpaCfg?.tbsCount} TBS Simulations (${cpaCfg?.tbsWeightPct}% weight) = ${totalQuestions} Total Questions across ${duration} minutes.`
                    : `You can switch freely between subjects at any time during the ${duration}-minute test.`}
                </p>
              </div>
            </div>

              {isCpa && subjectBreakdown.length === 5 ? (
                <div className="mt-4 space-y-4">
                  {/* Part A: MCQ Testlets (2 balanced cards) */}
                  <div className="rounded-2xl border border-slate-200 bg-[#F8FBFF] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#164A83]">
                        Part A — Multiple-Choice Testlets
                      </span>
                      <span className="rounded-full bg-[#142B50] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                        {cpaCfg?.mcqWeightPct || 50}% Score Weight
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {subjectBreakdown.slice(0, 2).map((sec: { name: string; qs: number; marks: number; isTbs?: boolean }, i: number) => (
                        <div
                          key={sec.name}
                          className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs"
                        >
                          <div className="min-w-0">
                            <span className="inline-block rounded-md bg-[#E5F3FC] px-2 py-0.5 text-[10px] font-extrabold text-[#164A83]">
                              T{i + 1} • MCQ
                            </span>
                            <p className="font-display mt-1.5 truncate text-sm font-extrabold text-[#142B50]">
                              {sec.name.replace(/^Testlet \d+\s*[—-]\s*/, "")}
                            </p>
                            <p className="text-xs font-bold text-slate-600">
                              {sec.qs} MCQs
                            </p>
                          </div>
                          <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-[#142B50]">
                            {sec.marks}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Part B: TBS Testlets (3 balanced cards) */}
                  <div className="rounded-2xl border border-slate-200 bg-[#FFFBF7] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C2410C]">
                        Part B — Task-Based Simulations (TBS)
                      </span>
                      <span className="rounded-full bg-[#FF7014] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                        {cpaCfg?.tbsWeightPct || 50}% Score Weight
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {subjectBreakdown.slice(2, 5).map((sec: { name: string; qs: number; marks: number; isTbs?: boolean }, i: number) => (
                        <div
                          key={sec.name}
                          className="flex flex-col justify-between rounded-xl border border-orange-200/80 bg-white p-3.5 shadow-2xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md bg-orange-50 px-2 py-0.5 text-[10px] font-extrabold text-[#C2410C]">
                              T{i + 3} • TBS
                            </span>
                            <span className="text-[11px] font-extrabold text-[#142B50]">
                              {sec.marks}%
                            </span>
                          </div>
                          <p className="font-display mt-2 text-xs font-extrabold text-[#142B50] sm:text-sm">
                            {sec.name.replace(/^Testlet \d+\s*[—-]\s*/, "")}
                          </p>
                          <p className="mt-1 text-xs font-bold text-[#164A83]">
                            {sec.qs} TBS {sec.qs === 1 ? "Sim" : "Sims"}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className={`mt-4 grid grid-cols-1 gap-3 ${
                    subjectBreakdown.length >= 4
                      ? "sm:grid-cols-2 lg:grid-cols-4"
                      : subjectBreakdown.length === 2
                        ? "sm:grid-cols-2"
                        : "sm:grid-cols-3"
                  }`}
                >
                  {subjectBreakdown.map((sec: { name: string; qs: number; marks: number; isTbs?: boolean }) => (
                    <div
                      key={sec.name}
                      className="rounded-xl border border-slate-200 bg-[#F8FBFF] p-4"
                    >
                      <p className="font-display text-sm font-extrabold text-[#142B50]">
                        {sec.name}
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#164A83]">
                        {sec.qs}{" "}
                        {isCpa
                          ? sec.isTbs
                            ? "TBS Simulations"
                            : "MCQs"
                          : "Questions"}
                      </p>
                      <p className="text-[11px] font-medium text-slate-500">
                        {isCpa ? `${sec.marks}% Weight` : `${sec.marks} Marks`}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 2. General Examination Rules */}
            <div className="border-t border-slate-200 pt-7">
              <h2 className="font-display text-lg font-extrabold text-[#142B50]">
                2. General Examination Rules
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(isCpa
                  ? [
                      `The Prometric-style countdown timer tracks remaining time out of ${duration} minutes across all CPA sections.`,
                      "Zero negative marking applies—answer every MCQ and Task-Based Numerical Simulation carefully.",
                      "Open the built-in Excel Spreadsheet (=SUM, =AVERAGE, =PV, =FV) and floating Tape Calculator anytime from the top bar.",
                      "When the timer expires, your saved answers auto-submit into your Scaled Score (0–99, Pass ≥ 75) report.",
                    ]
                  : [
                      `The countdown timer at the top of the screen shows remaining time out of ${duration} minutes.`,
                      "When the timer reaches 00:00, your test is automatically submitted—you will not lose saved answers.",
                      "You can jump directly to any question using the numbered Question Palette on the right panel.",
                      "Question language (English / Hindi) can also be toggled individually inside the live exam screen.",
                    ]
                ).map((rule, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-[#F4F8FD] p-3.5"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#164A83] text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <p className="text-xs leading-relaxed font-medium text-[#142B50]">
                      {rule}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Official NTA Question Palette Status Legend */}
            <div className="border-t border-slate-200 pt-7">
              <h2 className="font-display text-lg font-extrabold text-[#142B50]">
                3. Question Palette Status Symbols
              </h2>
              <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                {isCpa
                  ? "Each item number inside the Question Navigator tracks Prometric Testlet status indicators:"
                  : "Each number in the right-hand Question Palette uses official NTA status indicators:"}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-slate-400 bg-slate-200 text-sm font-bold text-slate-800">
                    1
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-[#142B50]">Not Visited</p>
                    <p className="text-slate-500">
                      You have not opened this question yet.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-3.5">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#ed7e71] text-sm font-bold text-white shadow-xs"
                    style={{
                      clipPath:
                        "polygon(0% 0%, 100% 0%, 100% 75%, 50% 100%, 0% 75%)",
                    }}
                  >
                    2
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-[#142B50]">Not Answered</p>
                    <p className="text-slate-500">
                      Visited, but no answer saved yet.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-3.5">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#5eb662] text-sm font-bold text-white shadow-xs"
                    style={{
                      clipPath:
                        "polygon(50% 0%, 100% 25%, 100% 100%, 0% 100%, 0% 25%)",
                    }}
                  >
                    3
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-[#142B50]">
                      Answered (Evaluated)
                    </p>
                    <p className="text-slate-500">
                      Answer saved and will be scored.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#714c9e] text-sm font-bold text-white shadow-xs">
                    4
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-[#142B50]">
                      Marked for Review
                    </p>
                    <p className="text-slate-500">
                      Flagged for later; not scored if unanswered.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-3.5 sm:col-span-2">
                  <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#714c9e] text-sm font-bold text-white shadow-xs">
                    5
                    <span className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#5eb662]" />
                  </div>
                  <div className="text-xs">
                    <p className="font-bold text-[#142B50]">
                      Answered &amp; Marked for Review (Evaluated)
                    </p>
                    <p className="text-slate-500">
                      Answer saved AND marked for review.{" "}
                      <strong className="text-emerald-700">
                        This WILL be evaluated for scoring.
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5/12): Sticky Exam Setup & Launch Card */}
          <div className="lg:sticky lg:top-6 lg:col-span-5">
            <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_14px_34px_-16px_rgba(20,43,80,0.14)]">
              {/* Top Navy Card Header */}
              <div className="bg-[#142B50] px-6 py-4 text-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
                  Pre-Exam Setup
                </p>
                <h2 className="font-display mt-0.5 text-lg font-extrabold">
                  {isCpa ? "Review Prometric Setup & Rules" : "Choose Language & Confirm Rules"}
                </h2>
              </div>

              <div className="space-y-5 p-6">
                {/* Language Selection */}
                {!isCpa ? (
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <Globe className="h-3.5 w-3.5 text-[#164A83]" />
                      <span>Default Test Language</span>
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setLanguage("english")}
                        className={`cursor-pointer rounded-xl border py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                          language === "english"
                            ? "border-[#164A83] bg-[#E5F3FC] text-[#142B50]"
                            : "border-slate-200 bg-[#F8FBFF] text-slate-600 hover:border-[#164A83]/50"
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        onClick={() => setLanguage("hindi")}
                        className={`cursor-pointer rounded-xl border py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                          language === "hindi"
                            ? "border-[#164A83] bg-[#E5F3FC] text-[#142B50]"
                            : "border-slate-200 bg-[#F8FBFF] text-slate-600 hover:border-[#164A83]/50"
                        }`}
                      >
                        हिंदी (Hindi)
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#164A83]/15 bg-[#EDF7FD] p-3.5">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#164A83]">
                      AICPA Prometric Exam Tools Included
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#142B50]">
                      Interactive <span className="font-bold">Excel Spreadsheet</span> (=SUM, =PV, =FV, =ROUND) &amp; floating <span className="font-bold">Tape Calculator</span> (MC/MR/M+/Audit Roll) launch directly inside the exam bar.
                    </p>
                  </div>
                )}

                {/* Marking Scheme Summary */}
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Marking Scheme
                  </p>
                  {isCpa ? (
                    <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5">
                        <p className="font-display text-lg font-extrabold text-emerald-700">
                          0–99
                        </p>
                        <p className="text-[11px] font-bold text-emerald-900">
                          Scaled Score
                        </p>
                      </div>
                      <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-2.5">
                        <p className="font-display text-lg font-extrabold text-[#164A83]">
                          75
                        </p>
                        <p className="text-[11px] font-bold text-[#142B50]">
                          Passing Score
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-[#F8FBFF] p-2.5">
                        <p className="font-display text-lg font-extrabold text-slate-700">
                          0
                        </p>
                        <p className="text-[11px] font-bold text-slate-600">
                          Negative Mark
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5">
                        <p className="font-display text-lg font-extrabold text-emerald-700">
                          +4
                        </p>
                        <p className="text-[11px] font-bold text-emerald-900">
                          Correct
                        </p>
                      </div>
                      <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-2.5">
                        <p className="font-display text-lg font-extrabold text-rose-700">
                          -1
                        </p>
                        <p className="text-[11px] font-bold text-rose-900">
                          Incorrect
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-200 bg-[#F8FBFF] p-2.5">
                        <p className="font-display text-lg font-extrabold text-slate-600">
                          0
                        </p>
                        <p className="text-[11px] font-bold text-slate-600">
                          Skipped
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Declaration Checkbox */}
                <div className="border-t border-slate-100 pt-4">
                  <label
                    className={`block cursor-pointer rounded-xl border-2 p-4 transition-all ${
                      agree
                        ? "border-[#164A83] bg-[#EDF7FD]"
                        : "border-slate-200 bg-[#F8FBFF] hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={agree}
                        onChange={(e) => setAgree(e.target.checked)}
                        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-[#FF7014]"
                      />
                      <div className="text-xs leading-relaxed text-slate-700">
                        <strong className="mb-0.5 block text-[#142B50]">
                          Candidate Declaration:
                        </strong>
                        I have read and understood the examination rules and
                        marking scheme. My device and browser are ready to begin.
                      </div>
                    </div>
                  </label>
                  {!agree && (
                    <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                      <HelpCircle className="h-3.5 w-3.5 text-[#FF7014]" />
                      <span>
                        Check the declaration box above to enable the start
                        button.
                      </span>
                    </p>
                  )}
                </div>

                {/* Primary Launch Button */}
                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleProceed}
                    className={`flex w-full items-center justify-center gap-2 rounded-[12px] px-6 py-3.5 text-sm font-extrabold transition-all ${
                      agree
                        ? "cursor-pointer bg-[#FF7014] text-white shadow-[0_10px_24px_-10px_rgba(255,112,20,0.6)] hover:bg-[#E8600A]"
                        : "cursor-not-allowed bg-slate-200 text-slate-400"
                    }`}
                  >
                    <PlayCircle className="h-4 w-4" />
                    <span>I AM READY TO BEGIN</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <Link
                    href={`/series/${seriesId}`}
                    className="flex w-full items-center justify-center rounded-[12px] border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-600 transition-colors hover:border-[#142B50] hover:text-[#142B50]"
                  >
                    Cancel &amp; Return to Series
                  </Link>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#164A83]" />
                    Auto-save enabled
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    Instant solutions after submit
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
