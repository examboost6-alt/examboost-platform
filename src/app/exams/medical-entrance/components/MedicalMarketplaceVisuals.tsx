"use client";

import React, { useState } from "react";
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Clock,
  FlaskConical,
  SlidersHorizontal,
  Stethoscope,
  Target,
} from "lucide-react";

/**
 * Solid-color clinical SVG artwork for each of the 4 NEET subject disciplines.
 * Strictly uses Deep Medical Green (#167B58), Fresh Mint (#DDF4E9), Soft Off-White (#F8FCF9),
 * Dark Charcoal (#172B25), Subtle Lime Border (#A9D9B8), Pure White (#FFFFFF).
 */
export function SubjectScientificArtwork({
  subject,
}: {
  subject: "physics" | "chemistry" | "botany" | "zoology";
}) {
  if (subject === "physics") {
    return (
      <svg
        viewBox="0 0 180 100"
        className="h-24 w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="4"
          width="172"
          height="92"
          rx="12"
          fill="#FFFFFF"
          stroke="#A9D9B8"
          strokeWidth="1.5"
        />
        <path
          d="M20 50C32 22 44 22 56 50C68 78 80 78 92 50C104 22 116 22 128 50"
          stroke="#172B25"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <ellipse
          cx="144"
          cy="50"
          rx="11"
          ry="28"
          fill="#DDF4E9"
          stroke="#167B58"
          strokeWidth="2"
        />
        <path
          d="M126 38L144 50L126 62"
          stroke="#167B58"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (subject === "chemistry") {
    return (
      <svg
        viewBox="0 0 180 100"
        className="h-24 w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="4"
          width="172"
          height="92"
          rx="12"
          fill="#FFFFFF"
          stroke="#A9D9B8"
          strokeWidth="1.5"
        />
        <polygon
          points="72,20 98,35 98,65 72,80 46,65 46,35"
          fill="#DDF4E9"
          stroke="#167B58"
          strokeWidth="2.4"
        />
        <circle
          cx="72"
          cy="50"
          r="13"
          stroke="#172B25"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        <line
          x1="98"
          y1="35"
          x2="128"
          y2="24"
          stroke="#172B25"
          strokeWidth="2.2"
        />
        <line
          x1="98"
          y1="65"
          x2="128"
          y2="76"
          stroke="#172B25"
          strokeWidth="2.2"
        />
        <circle cx="132" cy="24" r="6" fill="#167B58" />
        <circle cx="132" cy="76" r="6" fill="#172B25" />
      </svg>
    );
  }

  if (subject === "botany") {
    return (
      <svg
        viewBox="0 0 180 100"
        className="h-24 w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="4"
          width="172"
          height="92"
          rx="12"
          fill="#FFFFFF"
          stroke="#A9D9B8"
          strokeWidth="1.5"
        />
        <path
          d="M40 74C40 42 70 22 110 24C112 62 92 82 54 80C48 80 40 78 40 74Z"
          fill="#DDF4E9"
          stroke="#167B58"
          strokeWidth="2.4"
        />
        <path
          d="M42 75C64 60 84 44 107 26"
          stroke="#172B25"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="138"
          cy="52"
          r="19"
          fill="#F8FCF9"
          stroke="#172B25"
          strokeWidth="2"
        />
        <ellipse cx="138" cy="52" rx="8" ry="5.5" fill="#167B58" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 100"
      className="h-24 w-full"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="172"
        height="92"
        rx="12"
        fill="#FFFFFF"
        stroke="#A9D9B8"
        strokeWidth="1.5"
      />
      <path
        d="M22 50H44L54 28L66 72L76 40L84 50H104"
        stroke="#167B58"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M118 20C118 38 152 42 152 50C152 58 118 62 118 80"
        stroke="#172B25"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M152 20C152 38 118 42 118 50C118 58 152 62 152 80"
        stroke="#167B58"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Solid-color interactive preview of the ExamBoost On-Demand NCERT Chapter Test Builder.
 */
export function NeetAiTestBuilderMockup() {
  const [subject, setSubject] = useState<"Physics" | "Chemistry" | "Biology">(
    "Biology"
  );
  const [grade, setGrade] = useState<"All" | "11th" | "12th">("All");
  const [difficulty, setDifficulty] = useState<
    "Mixed" | "Easy NCERT" | "Moderate" | "Assertion-Heavy"
  >("Moderate");
  const [questionCount, setQuestionCount] = useState<number>(45);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([
    "Principles of Inheritance (Botany)",
    "Human Reproduction (Zoology)",
  ]);

  const chaptersBySubject: Record<
    "Physics" | "Chemistry" | "Biology",
    string[]
  > = {
    Physics: [
      "Kinematics & Laws of Motion",
      "Thermodynamics & KTG",
      "Current Electricity",
      "Moving Charges & Magnetism",
      "Ray Optics & Optical Instruments",
      "Semiconductor Electronics",
    ],
    Chemistry: [
      "Structure of Atom & Bonding",
      "Chemical & Ionic Equilibrium",
      "Electrochemistry & Kinetics",
      "Coordination Compounds",
      "General Organic Chemistry",
      "Aldehydes, Ketones & Carboxylic Acids",
    ],
    Biology: [
      "Plant Kingdom & Morphology (Botany)",
      "Photosynthesis in Higher Plants (Botany)",
      "Principles of Inheritance (Botany)",
      "Human Reproduction (Zoology)",
      "Body Fluids & Circulation (Zoology)",
      "Biotechnology: Principles & Processes",
    ],
  };

  const handleSubjectSwitch = (next: "Physics" | "Chemistry" | "Biology") => {
    setSubject(next);
    setSelectedChapters(chaptersBySubject[next].slice(0, 2));
  };

  const toggleChapter = (chapter: string) => {
    setSelectedChapters((prev) =>
      prev.includes(chapter)
        ? prev.length > 1
          ? prev.filter((item) => item !== chapter)
          : prev
        : [...prev, chapter]
    );
  };

  return (
    <div className="rounded-3xl border-2 border-[#A9D9B8] bg-[#FFFFFF] p-5 shadow-sm sm:p-7">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDF4E9] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#167B58] text-[#FFFFFF]">
            <SlidersHorizontal className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#167B58]">
              ExamBoost NEET Custom Test UI
            </p>
            <h4 className="text-base font-black text-[#172B25]">
              Medical Stream • NCERT Practice Configuration
            </h4>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#A9D9B8] bg-[#DDF4E9] px-3 py-1.5 text-xs font-extrabold text-[#167B58]">
          <BookOpen className="h-3.5 w-3.5" />
          Source: NCERT 11 &amp; 12
        </span>
      </div>

      {/* Subject + Class controls */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#172B25]/70">
            Step 2 • Choose Subject
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(["Physics", "Chemistry", "Biology"] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => handleSubjectSwitch(sub)}
                className={`rounded-xl border px-2.5 py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  subject === sub
                    ? "border-[#167B58] bg-[#167B58] text-[#FFFFFF]"
                    : "border-[#A9D9B8] bg-[#F8FCF9] text-[#172B25] hover:bg-[#DDF4E9]"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[11px] font-medium text-[#172B25]/70">
            Biology organizes both Botany and Zoology NCERT units.
          </p>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#172B25]/70">
            NCERT Class Filter
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(["All", "11th", "12th"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGrade(g)}
                className={`rounded-xl border px-2.5 py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  grade === g
                    ? "border-[#172B25] bg-[#172B25] text-[#FFFFFF]"
                    : "border-[#A9D9B8] bg-[#F8FCF9] text-[#172B25] hover:bg-[#DDF4E9]"
                }`}
              >
                {g === "All" ? "All (11 & 12)" : `Class ${g}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chapters Selection */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#172B25]/70">
            Step 3 • Select NCERT Chapters ({selectedChapters.length} active)
          </p>
          <span className="text-xs font-bold text-[#167B58]">
            {subject} • {grade === "All" ? "Combined 11 & 12" : `Class ${grade}`}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {chaptersBySubject[subject].map((chap) => {
            const active = selectedChapters.includes(chap);
            return (
              <button
                key={chap}
                type="button"
                onClick={() => toggleChapter(chap)}
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "border-[#167B58] bg-[#DDF4E9] text-[#172B25]"
                    : "border-[#A9D9B8] bg-[#FFFFFF] text-[#172B25]/80 hover:border-[#167B58]"
                }`}
              >
                <span className="truncate pr-2">{chap}</span>
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    active ? "text-[#167B58]" : "text-[#A9D9B8]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Difficulty + Question Count */}
      <div className="mt-5 grid gap-5 border-t border-[#DDF4E9] pt-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#172B25]/70">
            Step 4 • Question Framing Mode
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(
              ["Mixed", "Easy NCERT", "Moderate", "Assertion-Heavy"] as const
            ).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setDifficulty(diff)}
                className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  difficulty === diff
                    ? "border-[#167B58] bg-[#167B58] text-[#FFFFFF]"
                    : "border-[#A9D9B8] bg-[#F8FCF9] text-[#172B25] hover:bg-[#DDF4E9]"
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#A9D9B8] bg-[#F8FCF9] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#172B25]/70">
              Question Count
            </span>
            <span className="rounded-lg bg-[#172B25] px-2.5 py-1 text-xs font-black text-[#FFFFFF]">
              {questionCount} Questions
            </span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {[25, 45, 90, 180].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuestionCount(q)}
                className={`rounded-lg border py-1.5 text-xs font-extrabold transition-colors cursor-pointer ${
                  questionCount === q
                    ? "border-[#167B58] bg-[#167B58] text-[#FFFFFF]"
                    : "border-[#A9D9B8] bg-[#FFFFFF] text-[#172B25] hover:bg-[#DDF4E9]"
                }`}
              >
                {q} Qs
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Solid Footer Summary Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#172B25] px-4 py-3.5 text-[#FFFFFF]">
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
          <span className="flex items-center gap-1.5">
            <FlaskConical className="h-4 w-4 text-[#A9D9B8]" />
            {subject}
          </span>
          <span className="flex items-center gap-1.5">
            <Target className="h-4 w-4 text-[#A9D9B8]" />
            {difficulty}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#A9D9B8]" />
            {questionCount} Questions (+4 / -1)
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#167B58] px-3 py-1.5 text-xs font-bold text-[#FFFFFF]">
          <Activity className="h-3.5 w-3.5" />
          Step 5 • Attempt &amp; Review
        </span>
      </div>
    </div>
  );
}

/**
 * Right-side visual for Section 7 Closing Banner featuring /medical-entrance/white-coat-milestone.jpg.
 */
export function WhiteCoatClosingVisual() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[360px] select-none">
      <div className="overflow-hidden rounded-3xl border-2 border-[#FFFFFF] bg-[#FFFFFF] p-2.5 shadow-sm">
        {!imgError ? (
          <img
            src="/medical-entrance/white-coat-milestone.jpg"
            alt="Medical white coat and stethoscope milestone"
            className="h-[230px] w-full rounded-2xl object-cover sm:h-[260px]"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-[230px] w-full flex-col items-center justify-center rounded-2xl bg-[#DDF4E9] p-6 text-center text-[#172B25] sm:h-[260px]">
            <Stethoscope className="h-12 w-12 text-[#167B58]" />
            <p className="mt-3 text-lg font-black">Your White Coat Awaits</p>
          </div>
        )}
      </div>
    </div>
  );
}
