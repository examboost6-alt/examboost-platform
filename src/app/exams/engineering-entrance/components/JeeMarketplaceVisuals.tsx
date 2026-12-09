"use client";

import React, { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  SlidersHorizontal,
  Layers,
  Target,
  Sparkles,
  Clock,
  BarChart3,
} from "lucide-react";

/**
 * Clean 3D educational book stack and graduation cap SVG scene
 * in ExamBoost Navy (#102C63), Light Blue (#EAF4FF), Orange (#FF6B16), and White.
 * Restrained composition with no emojis, stickers, or doodles.
 */
export function JeeHeroBooksCapScene() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] select-none">
      <div className="rounded-3xl border border-[#D4E6FA] bg-gradient-to-br from-[#FFFFFF] via-[#F5FAFF] to-[#EAF4FF] p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(16,44,99,0.16)]">
        <svg
          viewBox="0 0 460 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
          role="img"
          aria-label="3D JEE Engineering preparation books and graduation cap illustration"
        >
          <defs>
            <linearGradient id="jeeBgWave" x1="0" y1="220" x2="460" y2="360" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DCEBFF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#EAF4FF" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="bookNavyTop" x1="100" y1="240" x2="350" y2="290" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1B428C" />
              <stop offset="100%" stopColor="#102C63" />
            </linearGradient>
            <linearGradient id="bookBlueTop" x1="115" y1="190" x2="340" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B7CE0" />
              <stop offset="100%" stopColor="#1D4EA6" />
            </linearGradient>
            <linearGradient id="bookOrangeTop" x1="130" y1="145" x2="330" y2="195" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF863E" />
              <stop offset="100%" stopColor="#FF6B16" />
            </linearGradient>
            <linearGradient id="capTop" x1="150" y1="45" x2="315" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E4694" />
              <stop offset="100%" stopColor="#0C214B" />
            </linearGradient>
          </defs>

          {/* Subtle architectural background disc and wave */}
          <circle cx="235" cy="175" r="142" fill="#EAF4FF" />
          <path
            d="M16 290C96 254 166 266 238 286C312 306 376 284 444 252V338C444 346 438 352 430 352H30C22 352 16 346 16 338V290Z"
            fill="url(#jeeBgWave)"
          />

          {/* Soft floor shadow under stack */}
          <ellipse cx="230" cy="306" rx="146" ry="20" fill="#102C63" fillOpacity="0.12" />

          {/* Bottom Book: JEE Mathematics (Navy) */}
          <g>
            {/* Spine & body */}
            <path d="M92 260L232 296L374 260V288L232 324L92 288V260Z" fill="#0B1F47" />
            {/* Pages front-right */}
            <path d="M232 296L370 261V285L232 320V296Z" fill="#F8FBFF" />
            <path d="M242 299L362 269" stroke="#CBDDF5" strokeWidth="1.5" />
            <path d="M242 307L362 277" stroke="#CBDDF5" strokeWidth="1.5" />
            {/* Top cover */}
            <path d="M92 260L232 224L374 260L232 296L92 260Z" fill="url(#bookNavyTop)" />
            {/* Spine accent line */}
            <path d="M99 266L228 299" stroke="#3B7CE0" strokeWidth="2.5" strokeLinecap="round" />
            <text
              x="160"
              y="265"
              fill="#FFFFFF"
              fontSize="11"
              fontWeight="700"
              letterSpacing="1.2"
              transform="rotate(11 160 265)"
            >
              MATHEMATICS
            </text>
          </g>

          {/* Middle Book: JEE Chemistry (Royal Blue) */}
          <g>
            <path d="M108 212L232 246L358 212V240L232 274L108 240V212Z" fill="#143A82" />
            <path d="M232 246L354 213V237L232 270V246Z" fill="#FFFFFF" />
            <path d="M242 249L346 221" stroke="#D7E6FA" strokeWidth="1.5" />
            <path d="M242 257L346 229" stroke="#D7E6FA" strokeWidth="1.5" />
            <path d="M108 212L232 178L358 212L232 246L108 212Z" fill="url(#bookBlueTop)" />
            <text
              x="170"
              y="216"
              fill="#EAF4FF"
              fontSize="11"
              fontWeight="700"
              letterSpacing="1.2"
              transform="rotate(10 170 216)"
            >
              CHEMISTRY
            </text>
          </g>

          {/* Top Book: JEE Physics (ExamBoost Orange) */}
          <g>
            <path d="M124 164L232 195L342 164V192L232 223L124 192V164Z" fill="#C94E08" />
            <path d="M232 195L338 165V189L232 219V195Z" fill="#FFFDFB" />
            <path d="M241 198L330 173" stroke="#FADDC9" strokeWidth="1.5" />
            <path d="M241 206L330 181" stroke="#FADDC9" strokeWidth="1.5" />
            <path d="M124 164L232 133L342 164L232 195L124 164Z" fill="url(#bookOrangeTop)" />
            <text
              x="182"
              y="168"
              fill="#FFFFFF"
              fontSize="11.5"
              fontWeight="800"
              letterSpacing="1.4"
              transform="rotate(10 182 168)"
            >
              PHYSICS
            </text>
          </g>

          {/* 3D Graduation Cap resting on top */}
          <g>
            {/* Cap base crown */}
            <path
              d="M174 102V132C174 143 200 151 232 151C264 151 290 143 290 132V102H174Z"
              fill="#102C63"
            />
            <ellipse cx="232" cy="132" rx="58" ry="12" fill="#0B1F47" fillOpacity="0.45" />
            {/* Mortarboard diamond */}
            <path
              d="M132 90L232 54L332 90L232 126L132 90Z"
              fill="url(#capTop)"
              stroke="#3B7CE0"
              strokeWidth="1.5"
            />
            {/* Button at center */}
            <ellipse cx="232" cy="90" rx="7" ry="4" fill="#FF6B16" />
            {/* Tassel cord and drop */}
            <path
              d="M232 90C266 96 296 105 304 126"
              stroke="#FF6B16"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <rect x="299" y="126" width="10" height="22" rx="4" fill="#FF6B16" />
            <path d="M301 146V156M304 146V158M307 146V156" stroke="#FF6B16" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Clean architectural status badges on card */}
          <g>
            <rect x="26" y="42" width="136" height="44" rx="12" fill="#FFFFFF" stroke="#D4E6FA" strokeWidth="1.2" />
            <circle cx="48" cy="64" r="10" fill="#EAF4FF" />
            <path d="M44 64L47 67L53 61" stroke="#102C63" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="66" y="60" fill="#102C63" fontSize="11" fontWeight="700">JEE Main &amp; Adv</text>
            <text x="66" y="74" fill="#5B6E8C" fontSize="9.5" fontWeight="600">PCM Syllabus</text>
          </g>

          <g>
            <rect x="308" y="196" width="126" height="44" rx="12" fill="#102C63" />
            <circle cx="330" cy="218" r="10" fill="#FF6B16" />
            <path d="M326 218L329 221L335 215" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="348" y="214" fill="#FFFFFF" fontSize="11" fontWeight="700">AI Custom Tests</text>
            <text x="348" y="228" fill="#B8D2F5" fontSize="9.5" fontWeight="600">Chapter Selection</text>
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Clean JEE Main practice dashboard preview card for Section 2 left column.
 */
export function JeeMainPreviewCard() {
  return (
    <div className="mt-7 rounded-2xl border border-[#D4E6FA] bg-[#FFFFFF] p-5 shadow-[0_14px_34px_-16px_rgba(16,44,99,0.14)]">
      <div className="flex items-center justify-between border-b border-[#EAF4FF] pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#102C63]">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B6E8C]">
              JEE Main Workspace
            </p>
            <p className="text-sm font-bold text-[#102C63]">
              Physics · Chemistry · Mathematics
            </p>
          </div>
        </div>
        <span className="rounded-full bg-[#EAF4FF] px-3 py-1 text-xs font-bold text-[#102C63]">
          CBT Interface
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { label: "Physics", tag: "Class 11 & 12" },
          { label: "Chemistry", tag: "NCERT Aligned" },
          { label: "Mathematics", tag: "Topic Drills" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-[#E4EEF9] bg-[#F8FBFF] p-3"
          >
            <p className="text-xs font-bold text-[#102C63]">{item.label}</p>
            <p className="mt-0.5 text-[11px] font-medium text-[#5B6E8C]">
              {item.tag}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#102C63] px-4 py-3 text-xs text-white">
        <span className="flex items-center gap-2 font-semibold">
          <Sparkles className="h-3.5 w-3.5 text-[#FF6B16]" />
          Custom chapter selection &amp; difficulty control
        </span>
        <span className="font-bold text-[#FFB084]">Live in Dashboard</span>
      </div>
    </div>
  );
}

/**
 * Interactive 5-step AI Test Generator UI mockup for Section 5.
 * Strictly mirrors real controls implemented in src/app/series/[id]/ai-generator/page.tsx:
 * - Subjects: Physics, Chemistry, Mathematics
 * - Class filter: All, 11th, 12th (+ Mixed Grade Mode toggle)
 * - Chapter selection chips
 * - Difficulty: Mixed, Focus on Easy, Moderate, Advanced Hard
 * - Question count slider: 10 to 100 (step 5)
 * - Source book: NCERT
 */
export function AiTestBuilderMockup() {
  const [subject, setSubject] = useState<"Physics" | "Chemistry" | "Mathematics">("Physics");
  const [grade, setGrade] = useState<"All" | "11th" | "12th">("All");
  const [difficulty, setDifficulty] = useState<
    "Mixed" | "Focus on Easy" | "Moderate" | "Advanced Hard"
  >("Moderate");
  const [questionCount, setQuestionCount] = useState<number>(30);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([
    "Electrostatics",
    "Current Electricity",
  ]);

  const chaptersBySubject: Record<"Physics" | "Chemistry" | "Mathematics", string[]> = {
    Physics: [
      "Kinematics & Laws of Motion",
      "Work, Energy & Power",
      "Rotational Motion",
      "Electrostatics",
      "Current Electricity",
      "Optics & Modern Physics",
    ],
    Chemistry: [
      "Atomic Structure",
      "Chemical Bonding",
      "Thermodynamics & Equilibrium",
      "Coordination Compounds",
      "General Organic Chemistry",
      "Aldehydes, Ketones & Acids",
    ],
    Mathematics: [
      "Quadratic Equations & Complex Numbers",
      "Matrices & Determinants",
      "Differential Calculus",
      "Integral Calculus",
      "Vectors & 3D Geometry",
      "Probability & Conics",
    ],
  };

  const handleSubjectChange = (next: "Physics" | "Chemistry" | "Mathematics") => {
    setSubject(next);
    setSelectedChapters(chaptersBySubject[next].slice(0, 2));
  };

  const toggleChapter = (chapter: string) => {
    setSelectedChapters((prev) =>
      prev.includes(chapter)
        ? prev.length > 1
          ? prev.filter((c) => c !== chapter)
          : prev
        : [...prev, chapter]
    );
  };

  return (
    <div className="rounded-3xl border border-[#D4E6FA] bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_20px_50px_-20px_rgba(16,44,99,0.16)]">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAF4FF] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102C63] text-white">
            <SlidersHorizontal className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B16]">
              Interactive Test Builder Preview
            </p>
            <h4 className="text-base font-bold text-[#102C63]">
              Engineering (JEE) Custom Test Setup
            </h4>
          </div>
        </div>
        <span className="rounded-lg border border-[#D4E6FA] bg-[#EAF4FF] px-3 py-1 text-xs font-bold text-[#102C63]">
          Source: NCERT Question Bank
        </span>
      </div>

      {/* Step 1 & 2 Controls */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#5B6E8C]">
            Subject Selection
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(["Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => handleSubjectChange(sub)}
                className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition-colors ${
                  subject === sub
                    ? "border-[#102C63] bg-[#102C63] text-white"
                    : "border-[#D4E6FA] bg-[#F8FBFF] text-[#102C63] hover:bg-[#EAF4FF]"
                }`}
              >
                {sub === "Mathematics" ? "Maths" : sub}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#5B6E8C]">
            Class Filter &amp; Grade Mode
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(["All", "11th", "12th"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGrade(g)}
                className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition-colors ${
                  grade === g
                    ? "border-[#FF6B16] bg-[#FFF2EA] text-[#C94E08]"
                    : "border-[#D4E6FA] bg-[#F8FBFF] text-[#102C63] hover:bg-[#EAF4FF]"
                }`}
              >
                {g === "All" ? "All (Mixed)" : `Class ${g}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chapters Selection */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-[#5B6E8C]">
            Select Chapters ({selectedChapters.length} chosen)
          </p>
          <span className="text-xs font-semibold text-[#102C63]">
            {subject} · {grade === "All" ? "Class 11 & 12" : `Class ${grade}`}
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {chaptersBySubject[subject].map((chapter) => {
            const active = selectedChapters.includes(chapter);
            return (
              <button
                key={chapter}
                type="button"
                onClick={() => toggleChapter(chapter)}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#102C63] bg-[#EAF4FF] text-[#102C63]"
                    : "border-[#E4EEF9] bg-[#FFFFFF] text-[#475569] hover:border-[#B6D2F5]"
                }`}
              >
                <span className="truncate pr-2">{chapter}</span>
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    active ? "text-[#FF6B16]" : "text-[#CBD5E1]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Difficulty & Question Count */}
      <div className="mt-5 grid gap-5 border-t border-[#EAF4FF] pt-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#5B6E8C]">
            Difficulty Level
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(["Mixed", "Focus on Easy", "Moderate", "Advanced Hard"] as const).map(
              (diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficulty(diff)}
                  className={`rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors ${
                    difficulty === diff
                      ? "border-[#102C63] bg-[#102C63] text-white"
                      : "border-[#D4E6FA] bg-[#F8FBFF] text-[#102C63] hover:bg-[#EAF4FF]"
                  }`}
                >
                  {diff}
                </button>
              )
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#E4EEF9] bg-[#F8FBFF] p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5B6E8C]">
              Question Count
            </span>
            <span className="rounded-lg bg-[#102C63] px-2.5 py-1 text-xs font-extrabold text-white">
              {questionCount} Questions
            </span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            step={5}
            value={questionCount}
            onChange={(e) => setQuestionCount(Number(e.target.value))}
            aria-label="Question Count"
            className="mt-3 h-2 w-full cursor-pointer accent-[#FF6B16]"
          />
          <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-[#5B6E8C]">
            <span>10 Qs</span>
            <span>55 Qs</span>
            <span>100 Qs</span>
          </div>
        </div>
      </div>

      {/* Generated Test Preview Summary Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#102C63] px-4 py-3.5 text-white">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 font-semibold text-[#EAF4FF]">
            <BookOpen className="h-4 w-4 text-[#FF6B16]" />
            {selectedChapters.length} Chapters
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-[#EAF4FF]">
            <Target className="h-4 w-4 text-[#FF6B16]" />
            {difficulty}
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-[#EAF4FF]">
            <Clock className="h-4 w-4 text-[#FF6B16]" />
            {questionCount} Questions
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF6B16] px-3 py-1.5 text-xs font-bold text-white">
          <BarChart3 className="h-3.5 w-3.5" />
          CBT Exam &amp; Analytics
        </span>
      </div>
    </div>
  );
}

/**
 * Restrained geometric educational illustration for Section 8 Final CTA banner.
 */
export function JeeClosingIllustration() {
  return (
    <div className="mx-auto w-full max-w-[340px] select-none">
      <svg
        viewBox="0 0 340 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        role="img"
        aria-label="JEE ExamBoost preparation milestone illustration"
      >
        <rect x="24" y="24" width="292" height="212" rx="24" fill="#16397A" stroke="#2D57A5" strokeWidth="1.5" />
        {/* Clean grid lines */}
        <path d="M56 72H284M56 116H284M56 160H284" stroke="#234C96" strokeWidth="1" />
        {/* Growth performance bars */}
        <rect x="64" y="138" width="28" height="58" rx="6" fill="#2A58A8" />
        <rect x="108" y="114" width="28" height="82" rx="6" fill="#3B7CE0" />
        <rect x="152" y="92" width="28" height="104" rx="6" fill="#6AA8FF" />
        <rect x="196" y="64" width="28" height="132" rx="6" fill="#FF6B16" />

        {/* Rank milestone card */}
        <rect x="236" y="54" width="66" height="64" rx="14" fill="#FFFFFF" />
        <text x="269" y="82" textAnchor="middle" fill="#102C63" fontSize="16" fontWeight="800">
          JEE
        </text>
        <text x="269" y="100" textAnchor="middle" fill="#FF6B16" fontSize="10" fontWeight="700">
          READY
        </text>

        {/* Bottom status strip */}
        <rect x="64" y="206" width="212" height="12" rx="6" fill="#0D2350" />
        <rect x="64" y="206" width="146" height="12" rx="6" fill="#FF6B16" />
      </svg>
    </div>
  );
}
