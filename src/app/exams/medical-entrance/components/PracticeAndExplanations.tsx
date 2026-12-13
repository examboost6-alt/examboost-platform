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
  Dna,
  FileText,
  History,
  Layers,
  Microscope,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  Timer,
  XCircle,
} from "lucide-react";
import {
  MEDICAL_CBT_PREVIEW_QUESTIONS,
  MEDICAL_EXPLANATION_REVIEW_ITEMS,
  PRACTICE_SYSTEM_CARDS,
} from "./medicalData";

const PRACTICE_ICONS = [
  BookOpen,
  Layers,
  FileText,
  Dna,
  History,
  SlidersHorizontal,
];

type PaletteStatus = "answered" | "not-answered" | "review" | "not-visited";

function ExplanationConceptDiagram({ id }: { id: string }) {
  if (id === "bot-lac") {
    return (
      <div className="my-4 rounded-xl border border-[#D8E5F5] bg-white p-3.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-[#164A83]">
          <span>NCERT Visual: Lac Operon Regulation (Class 12 Ch. 6)</span>
          <span>Inducer = Lactose</span>
        </div>
        <svg viewBox="0 0 320 96" className="mt-2 h-24 w-full" aria-hidden="true">
          <rect x="18" y="34" width="46" height="24" rx="4" fill="#142B50" />
          <text x="34" y="50" fontSize="10" fontWeight="700" fill="#FFFFFF">p / i</text>
          <rect x="74" y="34" width="38" height="24" rx="4" fill="#E5F3FC" stroke="#164A83" />
          <text x="89" y="50" fontSize="10" fontWeight="700" fill="#142B50">p</text>
          <rect x="120" y="34" width="36" height="24" rx="4" fill="#FF7014" />
          <text x="134" y="50" fontSize="10" fontWeight="700" fill="#FFFFFF">o</text>
          <rect x="164" y="34" width="42" height="24" rx="4" fill="#DBEAFE" stroke="#164A83" />
          <text x="181" y="50" fontSize="10" fontWeight="700" fill="#142B50">z</text>
          <rect x="212" y="34" width="42" height="24" rx="4" fill="#DBEAFE" stroke="#164A83" />
          <text x="229" y="50" fontSize="10" fontWeight="700" fill="#142B50">y</text>
          <rect x="260" y="34" width="42" height="24" rx="4" fill="#DBEAFE" stroke="#164A83" />
          <text x="277" y="50" fontSize="10" fontWeight="700" fill="#142B50">a</text>
          <text x="20" y="78" fontSize="9" fontWeight="700" fill="#475569">
            i-gene forms Repressor continuously → Inactive when Lactose binds → z, y, a ON
          </text>
        </svg>
      </div>
    );
  }

  if (id === "zoo-ecg") {
    return (
      <div className="my-4 rounded-xl border border-[#D8E5F5] bg-white p-3.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-[#164A83]">
          <span>NCERT Visual: Standard Clinical ECG Wave</span>
          <span>P → QRS → T</span>
        </div>
        <svg viewBox="0 0 320 96" className="mt-2 h-24 w-full" aria-hidden="true">
          <path
            d="M 20 56 H 54 Q 68 38 82 56 H 110 L 122 68 L 136 14 L 150 74 L 164 56 H 206 Q 226 32 246 56 H 300"
            fill="none"
            stroke="#164A83"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="68" cy="46" r="3.5" fill="#142B50" />
          <circle cx="136" cy="14" r="4" fill="#FF7014" />
          <circle cx="226" cy="44" r="3.5" fill="#164A83" />
          <text x="58" y="88" fontSize="9.5" fontWeight="700" fill="#475569">P (Atria)</text>
          <text x="112" y="88" fontSize="9.5" fontWeight="800" fill="#FF7014">QRS (Ventr. Systole)</text>
          <text x="216" y="88" fontSize="9.5" fontWeight="700" fill="#164A83">T (Repol.)</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="my-4 rounded-xl border border-[#D8E5F5] bg-white p-3.5">
      <div className="flex items-center justify-between text-[11px] font-bold text-[#164A83]">
        <span>Concept Visual: Lyman Transition (n = 3 → 1)</span>
        <span>λ = 9 / (8R)</span>
      </div>
      <svg viewBox="0 0 320 96" className="mt-2 h-24 w-full" aria-hidden="true">
        <line x1="36" y1="20" x2="220" y2="20" stroke="#94A3B8" strokeWidth="2" />
        <text x="228" y="23" fontSize="9.5" fontWeight="700" fill="#475569">n = 3 (−1.51 eV)</text>
        <line x1="36" y1="44" x2="220" y2="44" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="228" y="47" fontSize="9.5" fontWeight="600" fill="#64748B">n = 2 (−3.4 eV)</text>
        <line x1="36" y1="76" x2="220" y2="76" stroke="#142B50" strokeWidth="2.5" />
        <text x="228" y="79" fontSize="9.5" fontWeight="700" fill="#142B50">n = 1 (−13.6 eV)</text>
        <line x1="120" y1="22" x2="120" y2="72" stroke="#FF7014" strokeWidth="2.5" />
        <polygon points="115,68 125,68 120,76" fill="#FF7014" />
        <text x="130" y="54" fontSize="9.5" fontWeight="800" fill="#FF7014">ΔE = 12.09 eV</text>
      </svg>
    </div>
  );
}

/* ========================================================================= */
/* SECTION 4: COMPLETE NEET PRACTICE SYSTEM                                  */
/* ========================================================================= */
export function PracticeSystemSection() {
  const [activeCardId, setActiveCardId] = useState<string>("full-syllabus");
  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({
    1: "A",
    2: "A",
  });
  const [reviewMarks, setReviewMarks] = useState<Record<number, boolean>>({
    3: true,
  });
  const [visitedIds, setVisitedIds] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const activeQuestion = MEDICAL_CBT_PREVIEW_QUESTIONS[activeQuestionIdx];

  const selectQuestion = (idx: number) => {
    setActiveQuestionIdx(idx);
    const qId = MEDICAL_CBT_PREVIEW_QUESTIONS[idx].id;
    setVisitedIds((prev) => ({ ...prev, [qId]: true }));
  };

  const handleSelectSubject = (
    sub: "Botany" | "Zoology" | "Physics" | "Chemistry"
  ) => {
    const foundIdx = MEDICAL_CBT_PREVIEW_QUESTIONS.findIndex(
      (q) => q.subject === sub
    );
    if (foundIdx >= 0) selectQuestion(foundIdx);
  };

  const handleSaveNext = () => {
    const nextIdx =
      (activeQuestionIdx + 1) % MEDICAL_CBT_PREVIEW_QUESTIONS.length;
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
              Complete NEET Practice System
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl">
              Six Structured Ways to{" "}
              <span className="text-[#FF7014]">Practice</span> &amp; Score 650+
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium text-slate-700">
            Click any practice mode below to preview how our timed NEET engine
            handles NCERT Statements, MCQs, and 4-subject switching.
          </p>
        </div>

        {/* Clean 6-Mode Grid */}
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
                  const targetIdx = MEDICAL_CBT_PREVIEW_QUESTIONS.findIndex((q) =>
                    card.cbtTargetMode === "statement"
                      ? q.type === "Statement I & II"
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

        {/* Interactive NEET Mock Exam Preview Window */}
        <div className="mt-10 overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_14px_34px_-16px_rgba(20,43,80,0.14)]">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#142B50] px-5 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-[#FF7014] px-2.5 py-1 text-[11px] font-bold">
                NEET UG Mock
              </span>
              <span className="text-xs font-semibold text-sky-100 sm:text-sm">
                180 Questions • 720 Marks • +4 / −1 Interface Preview
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-mono text-xs font-bold">
                <Clock className="h-3.5 w-3.5 text-[#FF7014]" />
                02:51:40
              </span>
              <Link
                href="/test/mock-med-1-test-1/instructions"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF7014] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#E8600A]"
              >
                <span>Take Free Mock</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FBFF] px-5 py-2.5">
            <div className="flex flex-wrap gap-2">
              {(["Botany", "Zoology", "Chemistry", "Physics"] as const).map(
                (sub) => (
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
                )
              )}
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

                <div className="mt-5 grid grid-cols-1 gap-3">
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
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                          selected
                            ? "border-[#164A83] bg-[#EDF7FD] font-bold text-[#142B50]"
                            : "border-slate-200 bg-white text-slate-700 hover:border-[#164A83]/50"
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                            selected
                              ? "bg-[#164A83] text-white"
                              : "bg-[#F4F8FD] text-[#142B50]"
                          }`}
                        >
                          {opt.id}
                        </span>
                        <span>{opt.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Clear</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleMarkReview}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100"
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    <span>Mark for Review</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSaveNext}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#164A83] px-5 py-2 text-xs font-bold text-white hover:bg-[#142B50]"
                >
                  <span>Save &amp; Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Question Palette */}
            <div className="bg-[#F8FBFF] p-6 lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#142B50]">
                NEET Question Palette
              </p>

              <div className="mt-4 grid grid-cols-4 gap-2">
                {MEDICAL_CBT_PREVIEW_QUESTIONS.map((q, idx) => {
                  const status = getPaletteStatus(q.id);
                  const isCurrent = idx === activeQuestionIdx;
                  const statusClass =
                    status === "answered"
                      ? "bg-emerald-600 text-white"
                      : status === "review"
                        ? "bg-[#FF7014] text-white"
                        : "border border-slate-300 bg-white text-[#142B50]";
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => selectQuestion(idx)}
                      className={`h-10 cursor-pointer rounded-lg text-xs font-extrabold transition ${statusClass} ${
                        isCurrent ? "ring-2 ring-[#142B50] ring-offset-2" : ""
                      }`}
                    >
                      Q{q.id}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-200 pt-4 text-[11px] font-semibold text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-emerald-600" />
                  <span>Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-[#FF7014]" />
                  <span>Marked Review</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded border border-slate-300 bg-white" />
                  <span>Not Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <Microscope className="h-3.5 w-3.5 text-[#164A83]" />
                  <span>PCB Balanced</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================= */
/* SECTION 5: DETAILED NCERT EXPLANATIONS & MISTAKE NOTEBOOK                 */
/* ========================================================================= */
export function ExplanationsSection() {
  const [activeExpIdx, setActiveExpIdx] = useState<number>(0);
  const activeItem = MEDICAL_EXPLANATION_REVIEW_ITEMS[activeExpIdx];

  return (
    <section
      id="detailed-explanations"
      className="scroll-mt-20 border-b border-slate-200/70 bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#FF7014]">
              Step-by-Step NCERT Keys &amp; Mistake Notebook
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl">
              Eliminate Silly Negative Marks with{" "}
              <span className="text-[#164A83]">Exact NCERT Citations</span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-[#EDF7FD] p-1.5">
            {MEDICAL_EXPLANATION_REVIEW_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveExpIdx(idx)}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                  activeExpIdx === idx
                    ? "bg-[#142B50] text-white"
                    : "text-[#142B50] hover:bg-white/80"
                }`}
              >
                {item.subject} ({item.questionCode})
              </button>
            ))}
          </div>
        </div>

        {/* Split Solution Review Card */}
        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 5 cols: Student Attempt & Distractor Diagnosis */}
            <div className="border-b border-slate-200 bg-[#F8FBFF] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-[#E5F3FC] px-2.5 py-1 text-[11px] font-bold text-[#164A83]">
                  {activeItem.chapter}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {activeItem.timeSpent} • {activeItem.difficulty}
                </span>
              </div>

              <p className="mt-4 text-sm font-bold leading-relaxed text-[#142B50] sm:text-base">
                {activeItem.questionStem}
              </p>

              <div className="mt-4 space-y-2">
                {activeItem.options.map((opt) => {
                  const isCorrect = opt.id === activeItem.correctOption;
                  const isWrongPick = opt.id === activeItem.selectedOption;
                  return (
                    <div
                      key={opt.id}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                        isCorrect
                          ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                          : isWrongPick
                            ? "border-rose-300 bg-rose-50 text-rose-900"
                            : "border-slate-200 bg-white text-slate-600"
                      }`}
                    >
                      <span>
                        <strong className="mr-2">{opt.id}.</strong>
                        {opt.text}
                      </span>
                      {isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {isWrongPick && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-rose-200 bg-white p-3.5 text-xs">
                  <p className="flex items-center gap-1.5 font-extrabold text-rose-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Why Option ({activeItem.selectedOption}) Trapped You
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-600">
                    {activeItem.whySelectedIncorrect}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs">
                  <p className="flex items-center gap-1.5 font-extrabold text-emerald-800">
                    <Check className="h-3.5 w-3.5" />
                    Why Option ({activeItem.correctOption}) Is Right
                  </p>
                  <p className="mt-1 leading-relaxed text-emerald-950/90">
                    {activeItem.whyCorrectIsRight}
                  </p>
                </div>
              </div>
            </div>

            {/* Right 7 cols: Step-by-Step Solution + Concept Visual + Bookmark */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF7014]">
                  Step-by-Step Resolution
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF7FD] px-3 py-1 text-[11px] font-bold text-[#164A83]">
                  <BookMarked className="h-3.5 w-3.5" />
                  Saved in Mistake Notebook
                </span>
              </div>

              <ExplanationConceptDiagram id={activeItem.id} />

              <div className="space-y-3">
                {activeItem.steps.map((s, idx) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-slate-100 bg-[#F8FBFF] p-3.5"
                  >
                    <p className="text-xs font-extrabold text-[#142B50]">
                      Step {idx + 1}: {s.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {s.explanation}
                    </p>
                    <p className="mt-1.5 rounded-lg bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-[#164A83]">
                      {s.equation}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-[#164A83]/15 bg-[#EDF7FD] p-4 sm:flex-row sm:items-center">
                <div className="text-xs">
                  <p className="font-extrabold text-[#142B50]">
                    {activeItem.formulaTitle}:{" "}
                    <span className="text-[#164A83]">
                      {activeItem.formulaExpression}
                    </span>
                  </p>
                  <p className="mt-1 text-slate-600">
                    {activeItem.similarQuestionPrompt}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#142B50] px-3 py-2 text-[11px] font-bold text-white">
                  <RefreshCw className="h-3.5 w-3.5 text-[#FF7014]" />
                  Reattempt Weak Drill
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
