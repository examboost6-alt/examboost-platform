"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  History,
  Layers,
  RefreshCw,
  RotateCcw,
  Sigma,
  SlidersHorizontal,
  Timer,
  XCircle,
} from "lucide-react";
import {
  CBT_PREVIEW_QUESTIONS,
  EXPLANATION_REVIEW_ITEMS,
  PRACTICE_SYSTEM_CARDS,
} from "./engineeringData";

const PRACTICE_ICONS = [
  BookOpen,
  Layers,
  FileText,
  Timer,
  History,
  SlidersHorizontal,
];

type PaletteStatus = "answered" | "not-answered" | "review" | "not-visited";

function ExplanationConceptDiagram({ id }: { id: string }) {
  if (id === "phy-cap") {
    return (
      <div className="my-4 rounded-xl border border-[#D8E5F5] bg-white p-3.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-[#164A83]">
          <span>Concept Visual: Isolated Capacitor (Q = constant)</span>
          <span>d/2 Air + d/2 Dielectric</span>
        </div>
        <svg viewBox="0 0 320 96" className="mt-2 h-24 w-full" aria-hidden="true">
          <rect x="44" y="12" width="232" height="8" rx="2" fill="#142B50" />
          <text x="150" y="9" fontSize="9" fontWeight="700" fill="#142B50">
            +Q
          </text>
          <rect
            x="44"
            y="20"
            width="232"
            height="28"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeDasharray="3 3"
          />
          <text x="122" y="38" fontSize="10" fontWeight="600" fill="#475569">
            Air Gap (d/2) • C₁ = 2C
          </text>
          <rect
            x="44"
            y="48"
            width="232"
            height="28"
            fill="#DBEAFE"
            stroke="#164A83"
          />
          <text x="108" y="66" fontSize="10" fontWeight="700" fill="#142B50">
            Dielectric K = 3 (d/2) • C₂ = 6C
          </text>
          <rect x="44" y="76" width="232" height="8" rx="2" fill="#142B50" />
          <text x="150" y="94" fontSize="9" fontWeight="700" fill="#142B50">
            −Q
          </text>
        </svg>
      </div>
    );
  }

  if (id === "chm-kin") {
    return (
      <div className="my-4 rounded-xl border border-[#D8E5F5] bg-white p-3.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-[#164A83]">
          <span>Concept Visual: 1st-Order Half-Life Decay</span>
          <span>t½ = 16 min</span>
        </div>
        <svg viewBox="0 0 320 96" className="mt-2 h-24 w-full" aria-hidden="true">
          <line x1="32" y1="78" x2="296" y2="78" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="32" y1="12" x2="32" y2="82" stroke="#94A3B8" strokeWidth="1.5" />
          <path
            d="M 32 16 Q 90 54, 152 64 T 272 74"
            fill="none"
            stroke="#164A83"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="112" cy="48" r="3.5" fill="#164A83" />
          <circle cx="192" cy="64" r="4" fill="#FF7014" />
          <circle cx="256" cy="72" r="4" fill="#142B50" />
          <text x="96" y="90" fontSize="9" fontWeight="700" fill="#475569">
            16m (50%)
          </text>
          <text x="172" y="90" fontSize="9" fontWeight="700" fill="#FF7014">
            32m (75%)
          </text>
          <text x="236" y="90" fontSize="9" fontWeight="700" fill="#142B50">
            48m (87.5%)
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="my-4 rounded-xl border border-[#D8E5F5] bg-white p-3.5">
      <div className="flex items-center justify-between text-[11px] font-bold text-[#164A83]">
        <span>Concept Visual: Newton-Leibniz Derivative at x = 0</span>
        <span>f(0) = 1</span>
      </div>
      <svg viewBox="0 0 320 96" className="mt-2 h-24 w-full" aria-hidden="true">
        <line x1="24" y1="74" x2="296" y2="74" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="76" y1="12" x2="76" y2="86" stroke="#94A3B8" strokeWidth="1.5" />
        <path
          d="M 76 42 C 130 42, 180 24, 274 16"
          fill="none"
          stroke="#164A83"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="42"
          y1="42"
          x2="156"
          y2="42"
          stroke="#FF7014"
          strokeDasharray="4 3"
          strokeWidth="1.8"
        />
        <circle cx="76" cy="42" r="4.5" fill="#FF7014" />
        <text x="84" y="34" fontSize="9.5" fontWeight="700" fill="#142B50">
          (0, 1) • f&apos;(0) = 0
        </text>
        <text x="180" y="64" fontSize="9.5" fontWeight="600" fill="#164A83">
          f(0) + f&apos;(0) = 1
        </text>
      </svg>
    </div>
  );
}

/* ========================================================================= */
/* SECTION 4: COMPLETE TEST PRACTICE SYSTEM (Sky Band + Numbered Grid + CBT) */
/* ========================================================================= */
export function PracticeSystemSection() {
  const [activeCardId, setActiveCardId] = useState<string>("full-syllabus");
  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({
    1: "A",
    3: "A",
  });
  const [reviewMarks, setReviewMarks] = useState<Record<number, boolean>>({
    5: true,
  });
  const [visitedIds, setVisitedIds] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
  });

  const activeQuestion = CBT_PREVIEW_QUESTIONS[activeQuestionIdx];

  const selectQuestion = (idx: number) => {
    setActiveQuestionIdx(idx);
    const qId = CBT_PREVIEW_QUESTIONS[idx].id;
    setVisitedIds((prev) => ({ ...prev, [qId]: true }));
  };

  const handleSelectSubject = (sub: "Physics" | "Chemistry" | "Mathematics") => {
    const foundIdx = CBT_PREVIEW_QUESTIONS.findIndex((q) => q.subject === sub);
    if (foundIdx >= 0) selectQuestion(foundIdx);
  };

  const handleSaveNext = () => {
    const nextIdx = (activeQuestionIdx + 1) % CBT_PREVIEW_QUESTIONS.length;
    selectQuestion(nextIdx);
  };

  const handleMarkReview = () => {
    setReviewMarks((prev) => ({
      ...prev,
      [activeQuestion.id]: !prev[activeQuestion.id],
    }));
    handleSaveNext();
  };

  const handleClear = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[activeQuestion.id];
      return next;
    });
    setReviewMarks((prev) => {
      const next = { ...prev };
      delete next[activeQuestion.id];
      return next;
    });
  };

  const getPaletteStatus = (qId: number): PaletteStatus => {
    if (reviewMarks[qId]) return "review";
    if (answers[qId]) return "answered";
    if (visitedIds[qId]) return "not-answered";
    return "not-visited";
  };

  return (
    <section
      id="practice-system"
      className="scroll-mt-20 border-b border-[#164A83]/15 bg-[#EDF7FD] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#164A83]">
              Complete Test Practice System
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl">
              Six Structured Ways to{" "}
              <span className="text-[#FF7014]">Practice</span> &amp; Master CBT
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium text-slate-700">
            Click any practice mode below to preview how our real exam engine
            handles MCQs, numericals, and timed navigation.
          </p>
        </div>

        {/* Clean 6-Mode Borderless Index (NO 6 repetitive boxed cards!) */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-y border-[#164A83]/15 py-7 sm:grid-cols-2 lg:grid-cols-3">
          {PRACTICE_SYSTEM_CARDS.map((card, idx) => {
            const Icon = PRACTICE_ICONS[idx % PRACTICE_ICONS.length];
            const isSelected = activeCardId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  setActiveCardId(card.id);
                  const targetIdx = CBT_PREVIEW_QUESTIONS.findIndex((q) =>
                    card.cbtTargetMode === "numerical"
                      ? q.type === "Numerical"
                      : q.type === "MCQ"
                  );
                  if (targetIdx >= 0) selectQuestion(targetIdx);
                }}
                className={`flex cursor-pointer items-start gap-3.5 rounded-xl p-2 text-left transition-colors ${
                  isSelected ? "bg-white/90 shadow-xs" : "hover:bg-white/50"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isSelected
                      ? "bg-[#FF7014] text-white"
                      : "bg-white text-[#164A83]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-[#142B50]">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Realistic CBT Exam Window */}
        <div className="mt-10 overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_14px_34px_-16px_rgba(20,43,80,0.14)]">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#142B50] px-5 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-[#FF7014] px-2.5 py-1 text-[11px] font-bold">
                JEE Mock Exam
              </span>
              <span className="text-xs font-semibold text-sky-100 sm:text-sm">
                Interactive CBT Exam Window Preview
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-mono text-xs font-bold">
                <Clock className="h-3.5 w-3.5 text-[#FF7014]" />
                02:41:18
              </span>
              <Link
                href="/test/mock-eng-1-test-1/instructions"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF7014] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#E8600A]"
              >
                <span>Take Free Mock</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FBFF] px-5 py-2.5">
            <div className="flex flex-wrap gap-2">
              {(["Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => handleSelectSubject(sub)}
                  className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    activeQuestion.subject === sub
                      ? "bg-[#164A83] text-white"
                      : "border border-slate-200 bg-white text-[#142B50] hover:border-[#164A83]"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
            <span className="text-xs font-semibold text-slate-500">
              Question {activeQuestionIdx + 1} • {activeQuestion.type} (
              {activeQuestion.marks})
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-slate-200 p-6 lg:col-span-8 lg:border-r lg:border-b-0">
              <div>
                <p className="text-xs font-bold text-[#164A83]">
                  Question {activeQuestion.id} — {activeQuestion.chapter}
                </p>
                <p className="mt-3 text-base font-medium leading-relaxed text-[#142B50]">
                  {activeQuestion.stem}
                </p>

                {activeQuestion.type === "MCQ" && activeQuestion.options ? (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeQuestion.options.map((opt) => {
                      const selected = answers[activeQuestion.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [activeQuestion.id]: opt.id,
                            }))
                          }
                          className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                            selected
                              ? "border-[#164A83] bg-[#E5F3FC] text-[#142B50]"
                              : "border-slate-200 bg-white text-[#142B50] hover:border-[#164A83]/50"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                                selected
                                  ? "bg-[#164A83] text-white"
                                  : "border border-slate-200 bg-[#F8FBFF] text-[#142B50]"
                              }`}
                            >
                              {opt.id}
                            </span>
                            <span>{opt.text}</span>
                          </span>
                          {selected && (
                            <Check className="h-4 w-4 text-[#164A83]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FBFF] p-4">
                    <label
                      htmlFor="cbt-sim-numerical"
                      className="text-xs font-bold text-[#142B50]"
                    >
                      Enter Numerical Answer ({activeQuestion.unitHint})
                    </label>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <input
                        id="cbt-sim-numerical"
                        type="text"
                        inputMode="numeric"
                        placeholder="Type integer..."
                        value={answers[activeQuestion.id] || ""}
                        onChange={(e) =>
                          setAnswers((prev) => ({
                            ...prev,
                            [activeQuestion.id]: e.target.value
                              .replace(/[^0-9.-]/g, "")
                              .slice(0, 8),
                          }))
                        }
                        className="h-10 w-40 rounded-lg border border-[#164A83] bg-white px-3 font-mono text-sm font-bold text-[#142B50] focus:outline-none"
                      />
                      {["1", "2", "4", "6", "7", "8", "0"].map((digit) => (
                        <button
                          key={digit}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [activeQuestion.id]: (
                                (prev[activeQuestion.id] || "") + digit
                              ).slice(0, 8),
                            }))
                          }
                          className="h-10 w-10 cursor-pointer rounded-lg border border-slate-200 bg-white font-mono text-sm font-bold text-[#142B50] hover:border-[#164A83]"
                        >
                          {digit}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleMarkReview}
                    className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#142B50] hover:border-[#164A83]"
                  >
                    Mark for Review &amp; Next
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 hover:border-[#142B50]"
                  >
                    Clear
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSaveNext}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#164A83] px-4 py-2 text-xs font-bold text-white hover:bg-[#142B50]"
                >
                  <span>Save &amp; Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-[#F8FBFF] p-5 lg:col-span-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#142B50]">
                Question Palette
              </p>

              <div className="mt-4 grid grid-cols-6 gap-2">
                {CBT_PREVIEW_QUESTIONS.map((q, idx) => {
                  const status = getPaletteStatus(q.id);
                  const isCurrent = idx === activeQuestionIdx;
                  let style = "border-slate-300 bg-white text-slate-600";
                  if (status === "answered") {
                    style = "border-[#164A83] bg-[#164A83] text-white";
                  } else if (status === "review") {
                    style = "border-[#142B50] bg-[#142B50] text-white";
                  } else if (status === "not-answered") {
                    style = "border-[#FF7014] bg-orange-50 text-[#C2410C]";
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => selectQuestion(idx)}
                      className={`flex h-9 cursor-pointer items-center justify-center rounded-lg border text-xs font-bold ${style} ${
                        isCurrent ? "ring-2 ring-[#FF7014] ring-offset-1" : ""
                      }`}
                    >
                      {String(q.id).padStart(2, "0")}
                    </button>
                  );
                })}

                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i + 7}
                    className="flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-400"
                  >
                    {String(i + 7).padStart(2, "0")}
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-200 pt-4 text-[11px] font-semibold text-slate-600">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-[#164A83]" />
                  Answered
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded border border-[#FF7014] bg-orange-50" />
                  Not Answered
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-[#142B50]" />
                  Marked Review
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded border border-slate-300 bg-white" />
                  Not Visited
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================= */
/* SECTION 5: DETAILED QUESTION EXPLANATIONS (Crisp White Canvas + Soft Split)*/
/* ========================================================================= */
export function ExplanationsSection() {
  const [activeReviewIdx, setActiveReviewIdx] = useState<number>(0);
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({
    "phy-cap": true,
  });
  const [mistakeSavedIds, setMistakeSavedIds] = useState<
    Record<string, boolean>
  >({
    "phy-cap": true,
    "chm-kin": true,
    "mth-int": true,
  });

  const activeReview = EXPLANATION_REVIEW_ITEMS[activeReviewIdx];

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleMistakeSave = (id: string) => {
    setMistakeSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="question-explanations"
      className="scroll-mt-20 border-b border-slate-200/70 bg-white py-18 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#FF7014]">
              Detailed Question Explanations
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl lg:text-[2.65rem]">
              Don&apos;t Just Know the Answer.{" "}
              <span className="text-[#164A83]">Understand Why.</span>
            </h2>
            <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              Pick a subject below to see how ExamBoost breaks down your
              attempt—showing why your choice missed, how the right solution
              works, and what to revise next.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-[#F4F7FB] p-1.5">
            {EXPLANATION_REVIEW_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveReviewIdx(idx)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                  activeReviewIdx === idx
                    ? "bg-[#142B50] text-white"
                    : "text-[#142B50] hover:bg-white"
                }`}
              >
                {item.subject}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Column Visual Story: Left Soft Tinted Paper vs Right Crisp Solution */}
        <motion.div
          key={activeReview.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
        >
          {/* LEFT COLUMN (5 cols): Soft Slate Paper - Question, Diagram, Mistake */}
          <div className="flex flex-col justify-between rounded-[22px] bg-[#F4F8FD] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#164A83]/15 pb-3.5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#164A83]">
                    1. Question &amp; Your Attempt
                  </span>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {activeReview.chapter} • {activeReview.difficulty}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleBookmark(activeReview.id)}
                    title="Bookmark Question"
                    className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                      bookmarkedIds[activeReview.id]
                        ? "bg-[#164A83] text-white"
                        : "bg-white text-slate-500 hover:text-[#164A83]"
                    }`}
                  >
                    <Bookmark className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleMistakeSave(activeReview.id)}
                    title="Save to Mistake Notebook"
                    className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                      mistakeSavedIds[activeReview.id]
                        ? "bg-[#FF7014] text-white"
                        : "bg-white text-slate-500"
                    }`}
                  >
                    <BookMarked className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-4 text-sm font-bold leading-relaxed text-[#142B50] sm:text-[15px]">
                {activeReview.questionStem}
              </p>

              <ExplanationConceptDiagram id={activeReview.id} />

              <div className="space-y-2">
                {activeReview.options.map((opt) => {
                  const isSelectedWrong =
                    opt.id === activeReview.selectedOption;
                  const isCorrect = opt.id === activeReview.correctOption;

                  return (
                    <div
                      key={opt.id}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-bold sm:text-sm ${
                        isCorrect
                          ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                          : isSelectedWrong
                            ? "border-rose-400 bg-rose-50 text-rose-950"
                            : "border-transparent bg-white text-slate-600"
                      }`}
                    >
                      <span>
                        {opt.id}. {opt.text}
                      </span>
                      {isCorrect && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          <CheckCircle2 className="h-3 w-3" />
                          Correct
                        </span>
                      )}
                      {isSelectedWrong && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          <XCircle className="h-3 w-3" />
                          Your Answer
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 border-l-4 border-rose-500 bg-white p-4 rounded-r-xl">
              <p className="flex items-center gap-2 text-xs font-extrabold text-rose-800">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Why Your Answer ({activeReview.selectedOption}) Was Wrong
              </p>
              <p className="mt-1.5 text-xs leading-relaxed font-medium text-slate-700 sm:text-[13px]">
                {activeReview.whySelectedIncorrect}
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): Crisp Open Solution Timeline (No inner box clutter!) */}
          <div className="flex flex-col justify-between rounded-[22px] border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#164A83]">
                  2. Complete Solution &amp; Concept Clarity
                </span>
                <span className="rounded-full bg-[#E5F3FC] px-2.5 py-0.5 text-[11px] font-bold text-[#142B50]">
                  Solved in {activeReview.timeSpent}
                </span>
              </div>

              <div className="mt-4 border-l-4 border-emerald-500 bg-emerald-50/50 p-4 rounded-r-xl">
                <p className="flex items-center gap-2 text-xs font-extrabold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Why Option {activeReview.correctOption} Is Correct
                </p>
                <p className="mt-1.5 text-xs leading-relaxed font-medium text-slate-700 sm:text-[13px]">
                  {activeReview.whyCorrectIsRight}
                </p>
              </div>

              {/* Clean Open Timeline Steps */}
              <div className="mt-6">
                <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Step-by-Step Mathematical Solution
                </h3>

                <div className="mt-3 space-y-4 border-l-2 border-[#E5F3FC] pl-4">
                  {activeReview.steps.map((step, sIdx) => (
                    <div key={step.label} className="relative">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#164A83] text-[11px] font-bold text-white">
                          {sIdx + 1}
                        </span>
                        <p className="text-xs font-extrabold text-[#142B50] sm:text-sm">
                          {step.label}
                        </p>
                      </div>
                      <p className="mt-1 pl-7 text-xs leading-relaxed text-slate-600">
                        {step.explanation}
                      </p>
                      <p className="mt-1.5 ml-7 inline-block rounded-lg bg-[#F4F8FD] px-3 py-1 font-mono text-xs font-bold text-[#142B50]">
                        {step.equation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-12">
              <div className="rounded-xl bg-[#EDF7FD] p-4 sm:col-span-7">
                <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#164A83]">
                  <Sigma className="h-4 w-4 text-[#FF7014]" />
                  {activeReview.formulaTitle}
                </p>
                <p className="mt-2 font-mono text-xs font-bold text-[#142B50] sm:text-[13px]">
                  {activeReview.formulaExpression}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed font-medium text-slate-600">
                  {activeReview.formulaNote}
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-xl bg-[#142B50] p-4 text-white sm:col-span-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-sky-200">
                    Recommended Revision Chapter
                  </p>
                  <p className="mt-1 text-xs font-extrabold leading-snug sm:text-sm">
                    {activeReview.recommendedChapter}
                  </p>
                </div>
                <Link
                  href="/dashboard?tab=chapter-practice"
                  className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#FF7014] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#E8600A]"
                >
                  <span>Revise Chapter</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Clean 4-Pillar Underline Strip (NO extra boxed cards!) */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Mistake Notebook",
              desc: "Auto-collects wrong attempts with error tags so you never repeat them.",
              icon: BookMarked,
              href: "/dashboard?tab=mistakes",
            },
            {
              title: "Reattempt Incorrect Questions",
              desc: "Practice only missed or skipped problems under a fresh timer.",
              icon: RotateCcw,
              href: "/dashboard?tab=mistakes",
            },
            {
              title: "Bookmark Questions",
              desc: "Save tough numericals and PYQs for quick revision before exams.",
              icon: Bookmark,
              href: "/dashboard?tab=mistakes",
            },
            {
              title: "Similar Question Practice",
              desc: "Solve pattern-matched follow-ups on concepts you got wrong.",
              icon: RefreshCw,
              href: "/series/mock-eng-1/ai-generator",
            },
          ].map(({ title, desc, icon: Icon, href }) => (
            <Link key={title} href={href} className="group flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E5F3FC] text-[#164A83] transition-colors group-hover:bg-[#FF7014] group-hover:text-white">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-sm font-extrabold text-[#142B50] group-hover:text-[#164A83]">
                  {title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
