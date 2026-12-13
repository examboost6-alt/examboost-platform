"use client";

import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  Compass,
  LayoutDashboard,
  PlayCircle,
  Sparkles,
  Calculator,
  Atom,
  Stethoscope,
  Globe2,
  BookOpen,
} from "lucide-react";
import {
  EXAM_INTENT_OPTIONS,
  INTENT_GOAL_OPTIONS,
  type IntentGoal,
} from "@/lib/examIntent";

interface ExamIntentPickerProps {
  selectedExam: string;
  onSelectExam: (shortLabel: string) => void;
  intentGoal: IntentGoal;
  onSelectIntentGoal: (goal: IntentGoal) => void;
  allowAutoSaved?: boolean;
  requiredExam?: boolean;
  intentLabel?: string;
}

const FEATURED_SHORT_LABELS = new Set([
  "US CPA",
  "JEE Main & Advanced",
  "NEET UG",
  "US CMA",
  "CIA",
  "EA (IRS SEE)",
]);

function getExamBadgeIcon(shortLabel: string) {
  if (/cpa|cma|cia|ea/i.test(shortLabel)) return Calculator;
  if (/jee/i.test(shortLabel)) return Atom;
  if (/neet/i.test(shortLabel)) return Stethoscope;
  return BookOpen;
}

function getGoalIcon(goal: IntentGoal) {
  if (goal === "free_mock") return PlayCircle;
  if (goal === "dashboard") return LayoutDashboard;
  return Compass;
}

export default function ExamIntentPicker({
  selectedExam,
  onSelectExam,
  intentGoal,
  onSelectIntentGoal,
  allowAutoSaved = false,
  requiredExam = false,
  intentLabel = "Your Intent After Login",
}: ExamIntentPickerProps) {
  const isOtherSelected = Boolean(
    selectedExam && !FEATURED_SHORT_LABELS.has(selectedExam)
  );
  const [showMoreExams, setShowMoreExams] = useState(isOtherSelected);

  const featuredExams = EXAM_INTENT_OPTIONS.filter((o) =>
    FEATURED_SHORT_LABELS.has(o.shortLabel)
  );
  const otherExams = EXAM_INTENT_OPTIONS.filter(
    (o) => !FEATURED_SHORT_LABELS.has(o.shortLabel)
  );

  return (
    <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-3.5 sm:p-4 space-y-4">
      {/* Exam Track Selector */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
            <Globe2 className="w-3.5 h-3.5 text-[#F97316]" />
            <span>
              Target Exam / Track{" "}
              {requiredExam && <span className="text-red-500">*</span>}
            </span>
          </label>

          {allowAutoSaved && (
            <button
              type="button"
              onClick={() => onSelectExam("")}
              className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold border transition-all ${
                selectedExam === ""
                  ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white"
                  : "bg-white dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700 hover:border-slate-400"
              }`}
            >
              {selectedExam === "" ? "✓ Using Saved Exam" : "Use Saved Exam"}
            </button>
          )}
        </div>

        {/* Featured Tracks Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {featuredExams.map((opt) => {
            const active = selectedExam === opt.shortLabel;
            const Icon = getExamBadgeIcon(opt.shortLabel);
            const isFinance = opt.category === "Global Finance & Accounting";
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectExam(active && allowAutoSaved ? "" : opt.shortLabel)}
                className={`group text-left px-3 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                  active
                    ? "bg-white dark:bg-slate-900 border-[#F97316] ring-2 ring-[#F97316]/20 shadow-sm"
                    : "bg-white/80 dark:bg-[#0B1120]/70 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                      active
                        ? "bg-[#F97316] text-white"
                        : isFinance
                          ? "bg-sky-50 text-[#164A83] dark:bg-sky-500/15 dark:text-sky-300"
                          : "bg-orange-50 text-[#F97316] dark:bg-orange-500/15 dark:text-orange-300"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[11px] sm:text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate">
                    {opt.shortLabel}
                  </span>
                </div>
                {active && (
                  <Check className="w-3.5 h-3.5 text-[#F97316] shrink-0 stroke-[3]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Toggle for Other Indian Exams */}
        <div className="pt-0.5">
          <button
            type="button"
            onClick={() => setShowMoreExams((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-[#F97316] dark:text-slate-400 transition-colors"
          >
            <span>
              {showMoreExams
                ? "Hide other entrance exams"
                : "More exams (UPSC, SSC, Banking, Railways, CUET, MBA...)"}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                showMoreExams ? "rotate-180" : ""
              }`}
            />
          </button>

          {showMoreExams && (
            <div className="flex flex-wrap gap-1.5 pt-2">
              {otherExams.map((opt) => {
                const active = selectedExam === opt.shortLabel;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      onSelectExam(active && allowAutoSaved ? "" : opt.shortLabel)
                    }
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all flex items-center gap-1 ${
                      active
                        ? "bg-[#F97316] text-white border-[#F97316] shadow-xs"
                        : "bg-white dark:bg-[#0B1120] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300"
                    }`}
                  >
                    {active && <Check className="w-3 h-3 stroke-[3]" />}
                    <span>{opt.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="h-px bg-slate-200/80 dark:bg-slate-800" />

      {/* Intent / Redirect Action Selector */}
      <div className="space-y-2">
        <label className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
          <span>{intentLabel}</span>
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {INTENT_GOAL_OPTIONS.map((g) => {
            const active = intentGoal === g.id;
            const GoalIcon = getGoalIcon(g.id);
            const shortTitle =
              g.id === "explore_series"
                ? "Explore Series"
                : g.id === "free_mock"
                  ? "Free Mock Test"
                  : "My Dashboard";
            const shortDesc =
              g.id === "explore_series"
                ? "Syllabus & Plans"
                : g.id === "free_mock"
                  ? "Start Diagnostic"
                  : "Tests & Analytics";

            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onSelectIntentGoal(g.id)}
                className={`text-left p-2.5 rounded-xl border transition-all flex items-center gap-2.5 ${
                  active
                    ? "bg-gradient-to-br from-orange-50 to-white dark:from-orange-500/15 dark:to-slate-900 border-[#F97316] ring-2 ring-[#F97316]/20 shadow-xs"
                    : "bg-white/80 dark:bg-[#0B1120]/70 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    active
                      ? "bg-[#F97316] text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300"
                  }`}
                >
                  <GoalIcon className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-extrabold text-slate-900 dark:text-white leading-tight truncate">
                    {shortTitle}
                  </p>
                  <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
