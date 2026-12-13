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
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  FileText,
  History,
  Layers,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from "lucide-react";
import {
  CPA_CBT_PREVIEW_QUESTIONS,
  CPA_EXPLANATION_REVIEW_ITEMS,
  PRACTICE_SYSTEM_CARDS,
} from "./cpaData";
import {
  CpaSpreadsheetPane,
  CpaTapeCalculatorModal,
  CpaToolbarButtons,
} from "@/app/test/[testId]/components/CpaExamTools";

const PRACTICE_ICONS = [
  BookOpen,
  FileSpreadsheet,
  FileText,
  Layers,
  History,
  SlidersHorizontal,
];

type PaletteStatus = "answered" | "not-answered" | "review" | "not-visited";

function ExplanationConceptDiagram({ id }: { id: string }) {
  if (id === "far-lease") {
    return (
      <div className="my-4 rounded-xl border border-[#D8E5F5] bg-white p-3.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-[#164A83]">
          <span>ASC 842 Visual: Initial ROU Asset Bridge</span>
          <span>ROU = $81,354</span>
        </div>
        <svg viewBox="0 0 320 92" className="mt-2 h-24 w-full" aria-hidden="true">
          <rect x="14" y="24" width="94" height="36" rx="6" fill="#E5F3FC" stroke="#164A83" />
          <text x="24" y="40" fontSize="8.5" fontWeight="700" fill="#142B50">PV Lease Liability</text>
          <text x="36" y="53" fontSize="10" fontWeight="800" fill="#164A83">$79,854</text>
          <text x="114" y="46" fontSize="12" fontWeight="800" fill="#142B50">+</text>
          <rect x="128" y="24" width="74" height="36" rx="6" fill="#F8FBFF" stroke="#94A3B8" />
          <text x="135" y="40" fontSize="8.5" fontWeight="700" fill="#475569">Direct Costs</text>
          <text x="146" y="53" fontSize="10" fontWeight="800" fill="#142B50">$3,000</text>
          <text x="208" y="46" fontSize="12" fontWeight="800" fill="#E11D48">−</text>
          <rect x="222" y="24" width="84" height="36" rx="6" fill="#FFF7ED" stroke="#FF7014" />
          <text x="230" y="40" fontSize="8.5" fontWeight="700" fill="#9A3412">Incentive Recd</text>
          <text x="246" y="53" fontSize="10" fontWeight="800" fill="#FF7014">$1,500</text>
          <text x="74" y="79" fontSize="9.5" fontWeight="800" fill="#142B50">
            Initial ROU Asset = $79,854 + $3,000 − $1,500 = $81,354
          </text>
        </svg>
      </div>
    );
  }

  if (id === "aud-opinion") {
    return (
      <div className="my-4 rounded-xl border border-[#D8E5F5] bg-white p-3.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-[#164A83]">
          <span>AU-C 705 Decision Matrix</span>
          <span>Material + Pervasive</span>
        </div>
        <svg viewBox="0 0 320 92" className="mt-2 h-24 w-full" aria-hidden="true">
          <rect x="16" y="14" width="136" height="30" rx="5" fill="#E5F3FC" />
          <text x="26" y="33" fontSize="9.5" fontWeight="700" fill="#142B50">GAAP Departure (Only Mat.) → Qualified</text>
          <rect x="16" y="50" width="136" height="30" rx="5" fill="#FF7014" />
          <text x="24" y="69" fontSize="9.5" fontWeight="800" fill="#FFFFFF">GAAP Departure (Pervasive) → ADVERSE</text>
          <rect x="164" y="14" width="140" height="30" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="172" y="33" fontSize="9.5" fontWeight="700" fill="#475569">Scope Limit (Only Mat.) → Qualified</text>
          <rect x="164" y="50" width="140" height="30" rx="5" fill="#142B50" />
          <text x="172" y="69" fontSize="9.5" fontWeight="700" fill="#FFFFFF">Scope Limit (Pervasive) → Disclaimer</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="my-4 rounded-xl border border-[#D8E5F5] bg-white p-3.5">
      <div className="flex items-center justify-between text-[11px] font-bold text-[#164A83]">
        <span>IRC §351 Boot Gain Rule</span>
        <span>90% Control Met (≥80%)</span>
      </div>
      <svg viewBox="0 0 320 92" className="mt-2 h-24 w-full" aria-hidden="true">
        <rect x="18" y="20" width="128" height="44" rx="6" fill="#E5F3FC" stroke="#164A83" />
        <text x="32" y="39" fontSize="9.5" fontWeight="700" fill="#142B50">Realized Gain</text>
        <text x="32" y="54" fontSize="10" fontWeight="800" fill="#164A83">$100k − $40k = $60k</text>
        <text x="152" y="45" fontSize="9.5" fontWeight="800" fill="#475569">vs</text>
        <rect x="170" y="20" width="132" height="44" rx="6" fill="#FFF7ED" stroke="#FF7014" />
        <text x="184" y="39" fontSize="9.5" fontWeight="700" fill="#9A3412">Boot Received</text>
        <text x="184" y="54" fontSize="10" fontWeight="800" fill="#FF7014">Cash Boot = $15,000</text>
        <text x="58" y="81" fontSize="9.5" fontWeight="800" fill="#142B50">
          Recognized Gain = Lesser of Realized ($60k) or Boot ($15k) = $15,000
        </text>
      </svg>
    </div>
  );
}

/* ========================================================================= */
/* SECTION 4: PROMETRIC MCQ + TBS PRACTICE SYSTEM                            */
/* ========================================================================= */
export function PracticeSystemSection() {
  const [activeCardId, setActiveCardId] = useState<string>("prometric-mocks");
  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({
    1: "A",
    3: "A",
  });
  const [tbsInputValues, setTbsInputValues] = useState<Record<number, string>>({
    2: "72000",
    4: "15000",
  });
  const [reviewMarks, setReviewMarks] = useState<Record<number, boolean>>({
    2: true,
  });
  const [visitedIds, setVisitedIds] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const [showCalc, setShowCalc] = useState<boolean>(false);
  const [showSheet, setShowSheet] = useState<boolean>(false);

  const activeQuestion = CPA_CBT_PREVIEW_QUESTIONS[activeQuestionIdx];

  const selectQuestion = (idx: number) => {
    setActiveQuestionIdx(idx);
    const qId = CPA_CBT_PREVIEW_QUESTIONS[idx].id;
    setVisitedIds((prev) => ({ ...prev, [qId]: true }));
  };

  const handleSelectSection = (sec: "FAR" | "AUD" | "REG") => {
    const foundIdx = CPA_CBT_PREVIEW_QUESTIONS.findIndex(
      (q) => q.section === sec
    );
    if (foundIdx >= 0) selectQuestion(foundIdx);
  };

  const handleSaveNext = () => {
    const nextIdx =
      (activeQuestionIdx + 1) % CPA_CBT_PREVIEW_QUESTIONS.length;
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
    setTbsInputValues((prev) => {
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
    if (answers[qId] || tbsInputValues[qId]) return "answered";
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
              Prometric-Style CPA Engine
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl">
              Master Both <span className="text-[#FF7014]">MCQs &amp; TBS</span>{" "}
              Simulations
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium text-slate-700">
            Switch between FAR, AUD, and REG items below to preview how our
            timed window tests Blueprint MCQs and Task-Based Simulations.
          </p>
        </div>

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
                  const targetIdx = CPA_CBT_PREVIEW_QUESTIONS.findIndex((q) =>
                    card.cbtTargetMode === "tbs"
                      ? q.type === "TBS Exhibit"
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

        {/* Interactive CPA Prometric Preview */}
        <div className="mt-10 overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_14px_34px_-16px_rgba(20,43,80,0.14)]">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#142B50] px-5 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="rounded-md bg-[#FF7014] px-2.5 py-1 text-[11px] font-bold">
                AICPA CPA Sim
              </span>
              <span className="text-xs font-semibold text-sky-100 sm:text-sm">
                Testlet 1–5 Interface • 50% MCQ + 50% TBS
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <CpaToolbarButtons
                showCalc={showCalc}
                onToggleCalc={() => setShowCalc((v) => !v)}
                showSheet={showSheet}
                onToggleSheet={() => setShowSheet((v) => !v)}
              />
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 font-mono text-xs font-bold">
                <Clock className="h-3.5 w-3.5 text-[#FF7014]" />
                03:42:15
              </span>
              <Link
                href="/series/mock-cpa-premium"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF7014] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#E8600A]"
              >
                <span>Open Full Series</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FBFF] px-5 py-2.5">
            <div className="flex flex-wrap gap-2">
              {(["FAR", "AUD", "REG"] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => handleSelectSection(sec)}
                  className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    activeQuestion.section === sec
                      ? "bg-[#164A83] text-white"
                      : "border border-slate-200 bg-white text-[#142B50] hover:border-[#164A83]"
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>
              <span className="text-xs font-semibold text-slate-500">
                Item {activeQuestionIdx + 1} • {activeQuestion.type} (
                {activeQuestion.skillLevel})
              </span>
            </div>

            {showSheet ? (
              <div className="grid grid-cols-1 border-b border-slate-200 lg:grid-cols-12">
                <div className="flex flex-col justify-between p-6 lg:col-span-6 lg:border-r lg:border-slate-200">
                  <div>
                    <p className="text-xs font-bold text-[#164A83]">
                      {activeQuestion.section} • {activeQuestion.blueprintRef}
                    </p>
                    <p className="mt-3 text-base font-medium leading-relaxed text-[#142B50]">
                      {activeQuestion.stem}
                    </p>
                    {activeQuestion.type === "MCQ" && activeQuestion.options ? (
                      <div className="mt-4 grid grid-cols-1 gap-2.5">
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
                              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${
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
                    ) : (
                      <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FBFF] p-3.5">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#164A83]">
                          <Calculator className="h-4 w-4 text-[#FF7014]" />
                          <span>{activeQuestion.exhibitNote}</span>
                        </div>
                        <input
                          type="text"
                          value={tbsInputValues[activeQuestion.id] || ""}
                          onChange={(e) =>
                            setTbsInputValues((prev) => ({
                              ...prev,
                              [activeQuestion.id]: e.target.value,
                            }))
                          }
                          placeholder="Enter USD amount"
                          className="mt-2.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm font-bold text-[#142B50]"
                        />
                      </div>
                    )}
                  </div>
                </div>
                <div className="h-[400px] lg:col-span-6 lg:h-[420px]">
                  <CpaSpreadsheetPane onClose={() => setShowSheet(false)} />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-slate-200 p-6 lg:col-span-8 lg:border-r lg:border-b-0">
              <div>
                <p className="text-xs font-bold text-[#164A83]">
                  {activeQuestion.section} • {activeQuestion.blueprintRef}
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
                ) : (
                  <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FBFF] p-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#164A83]">
                      <Calculator className="h-4 w-4 text-[#FF7014]" />
                      <span>{activeQuestion.exhibitNote}</span>
                    </div>
                    <label className="mt-3 block text-xs font-bold text-slate-600">
                      {activeQuestion.unitHint || "TBS Computational Entry"}
                    </label>
                    <input
                      type="text"
                      value={tbsInputValues[activeQuestion.id] || ""}
                      onChange={(e) =>
                        setTbsInputValues((prev) => ({
                          ...prev,
                          [activeQuestion.id]: e.target.value,
                        }))
                      }
                      placeholder="Enter numeric response..."
                      className="mt-2 w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-mono text-sm font-bold text-[#142B50] focus:border-[#164A83] focus:outline-none"
                    />
                  </div>
                )}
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
                    <span>Flag Item</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSaveNext}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#164A83] px-5 py-2 text-xs font-bold text-white hover:bg-[#142B50]"
                >
                  <span>Next Testlet Item</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-[#F8FBFF] p-6 lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#142B50]">
                Testlet Navigator
              </p>

              <div className="mt-4 grid grid-cols-4 gap-2">
                {CPA_CBT_PREVIEW_QUESTIONS.map((q, idx) => {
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
                      {q.section[0]}
                      {q.id}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-200 pt-4 text-[11px] font-semibold text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-emerald-600" />
                  <span>Completed</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-[#FF7014]" />
                  <span>Flagged</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded border border-slate-300 bg-white" />
                  <span>Unanswered</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="h-3.5 w-3.5 text-[#164A83]" />
                  <span>MCQ + TBS</span>
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      </div>

      <CpaTapeCalculatorModal
        open={showCalc}
        onClose={() => setShowCalc(false)}
      />
    </section>
  );
}

/* ========================================================================= */
/* SECTION 5: AUTHORITATIVE EXPLANATIONS                                     */
/* ========================================================================= */
export function ExplanationsSection() {
  const [activeExpIdx, setActiveExpIdx] = useState<number>(0);
  const activeItem = CPA_EXPLANATION_REVIEW_ITEMS[activeExpIdx];

  return (
    <section
      id="detailed-explanations"
      className="scroll-mt-20 border-b border-slate-200/70 bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#FF7014]">
              FASB ASC, AU-C &amp; IRC Authoritative Keys
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl">
              Master Every Rule Behind{" "}
              <span className="text-[#164A83]">Correct &amp; Incorrect Choices</span>
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-[#EDF7FD] p-1.5">
            {CPA_EXPLANATION_REVIEW_ITEMS.map((item, idx) => (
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
                {item.questionCode}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeItem.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="border-b border-slate-200 bg-[#F8FBFF] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-md bg-[#E5F3FC] px-2.5 py-1 text-[11px] font-bold text-[#164A83]">
                  {activeItem.topic}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {activeItem.timeSpent} • {activeItem.skillLevel}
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
                    Why Option ({activeItem.selectedOption}) Is Incorrect
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-600">
                    {activeItem.whySelectedIncorrect}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs">
                  <p className="flex items-center gap-1.5 font-extrabold text-emerald-800">
                    <Check className="h-3.5 w-3.5" />
                    Why Option ({activeItem.correctOption}) Is Authoritative
                  </p>
                  <p className="mt-1 leading-relaxed text-emerald-950/90">
                    {activeItem.whyCorrectIsRight}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF7014]">
                  Authoritative Codification Walkthrough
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
                      {s.formula}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-[#164A83]/15 bg-[#EDF7FD] p-4 sm:flex-row sm:items-center">
                <div className="text-xs">
                  <p className="font-extrabold text-[#142B50]">
                    {activeItem.authoritativeRef}:{" "}
                    <span className="text-[#164A83]">
                      {activeItem.authoritativeRule}
                    </span>
                  </p>
                  <p className="mt-1 text-slate-600">
                    {activeItem.recommendedAction}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#142B50] px-3 py-2 text-[11px] font-bold text-white">
                  <RefreshCw className="h-3.5 w-3.5 text-[#FF7014]" />
                  Practice Weak Area
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
