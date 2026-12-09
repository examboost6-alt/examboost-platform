"use client";

import React, { useState } from "react";
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Clock,
  Dna,
  FlaskConical,
  Microscope,
  SlidersHorizontal,
  Stethoscope,
  Target,
} from "lucide-react";

/**
 * 3D DNA Double Helix SVG accent for hero and biology cards.
 * Restrained scientific aesthetic in Medical Teal (#087C72), Navy (#102C63), and Mint (#EAF7F4).
 */
export function DnaHelixSvg({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dnaStrandA" x1="20" y1="10" x2="100" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#087C72" />
          <stop offset="100%" stopColor="#102C63" />
        </linearGradient>
        <linearGradient id="dnaStrandB" x1="100" y1="10" x2="20" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26A69A" />
          <stop offset="100%" stopColor="#087C72" />
        </linearGradient>
      </defs>
      {/* Rungs */}
      {[24, 42, 60, 78, 96, 114].map((y, idx) => (
        <line
          key={y}
          x1={idx % 2 === 0 ? 34 : 40}
          y1={y}
          x2={idx % 2 === 0 ? 86 : 80}
          y2={y}
          stroke={idx % 2 === 0 ? "#8BD8CE" : "#B5D5F8"}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      <path
        d="M28 14C28 38 92 46 92 70C92 94 28 102 28 126"
        stroke="url(#dnaStrandA)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M92 14C92 38 28 46 28 70C28 94 92 102 92 126"
        stroke="url(#dnaStrandB)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {[14, 70, 126].map((y) => (
        <g key={y}>
          <circle cx="28" cy={y} r="5.5" fill="#FF6B16" />
          <circle cx="92" cy={y} r="5.5" fill="#FFFFFF" stroke="#087C72" strokeWidth="2.5" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Hero right-column layered medical composition featuring the realistic
 * Indian NEET aspirant image + soft mint/light-blue organic layering + scientific DNA & microscope accents.
 */
export function MedicalHeroVisual() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[500px] select-none">
      {/* Soft mint and light-blue organic backdrop */}
      <div
        className="relative overflow-hidden rounded-[2.25rem] border border-[#C6E8E1] bg-gradient-to-br from-[#EAF7F4] via-[#F4FBF9] to-[#EAF4FF] p-5 sm:p-7 shadow-[0_28px_64px_-24px_rgba(8,124,114,0.25)]"
      >
        <svg
          viewBox="0 0 500 480"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-30 340C80 280 185 370 295 318C395 270 465 288 530 245V500H-30V340Z"
            fill="#D4EFE9"
            fillOpacity="0.55"
          />
          <circle cx="415" cy="78" r="74" fill="#DCEEFF" fillOpacity="0.8" />
        </svg>

        {/* Main Image Frame */}
        <div className="relative z-10 overflow-hidden rounded-[1.5rem] border border-[#FFFFFF] bg-[#FFFFFF] shadow-lg">
          {!imgError ? (
            <img
              src="/medical-entrance/neet-aspirant-hero.jpg"
              alt="Indian NEET medical aspirant in a white lab coat with stethoscope and biology textbooks"
              className="h-[340px] w-full object-cover object-top sm:h-[400px]"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex h-[340px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAF7F4] to-[#EAF4FF] p-8 text-center sm:h-[400px]">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#087C72] text-white">
                <Stethoscope className="h-10 w-10" />
              </div>
              <p className="mt-4 text-base font-extrabold text-[#102C63]">
                Medical Entrance Preparation
              </p>
              <p className="mt-1 text-xs font-medium text-[#47607E]">
                Physics · Chemistry · Botany · Zoology
              </p>
            </div>
          )}

          {/* Clean architectural status strip inside frame */}
          <div className="grid grid-cols-3 divide-x divide-[#E3F2EE] border-t border-[#E3F2EE] bg-[#FFFFFF] px-4 py-3 text-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#087C72]">
                Subjects
              </p>
              <p className="text-xs font-extrabold text-[#102C63]">PCB + Bot/Zoo</p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#087C72]">
                Syllabus Base
              </p>
              <p className="text-xs font-extrabold text-[#102C63]">NCERT 11 &amp; 12</p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#087C72]">
                Practice Mode
              </p>
              <p className="text-xs font-extrabold text-[#102C63]">AI + Full Mocks</p>
            </div>
          </div>
        </div>

        {/* Clean Scientific Card Strips below image frame (non-overlapping, calm) */}
        <div className="relative z-10 mt-4 grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-2xl border border-[#C6E8E1] bg-[#FFFFFF]/95 px-3.5 py-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF7F4] text-[#087C72]">
              <Dna className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#102C63]">NCERT Biology</p>
              <p className="text-[11px] font-semibold text-[#546B84]">
                Botany &amp; Zoology
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#C9DCF5] bg-[#102C63] px-3.5 py-2.5 text-white">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#087C72] text-white">
              <Microscope className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-white">Lab-Accurate Drills</p>
              <p className="text-[11px] font-semibold text-[#BCE5DC]">
                Chapter Analytics
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Unique scientific SVG illustration for each of the 4 NEET subject panels.
 */
export function SubjectScientificArtwork({
  subject,
}: {
  subject: "physics" | "chemistry" | "botany" | "zoology";
}) {
  if (subject === "physics") {
    return (
      <svg viewBox="0 0 180 110" className="h-24 w-full" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="164" height="94" rx="16" fill="#FFFFFF" fillOpacity="0.85" stroke="#CFE2F9" />
        {/* Sine electromagnetic wave + optical lens */}
        <path
          d="M22 55C34 25 46 25 58 55C70 85 82 85 94 55C106 25 118 25 130 55"
          stroke="#102C63"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <ellipse cx="144" cy="55" rx="11" ry="30" fill="#EAF4FF" stroke="#087C72" strokeWidth="2.2" />
        <path d="M126 42L144 55L126 68" stroke="#FF6B16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (subject === "chemistry") {
    return (
      <svg viewBox="0 0 180 110" className="h-24 w-full" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="164" height="94" rx="16" fill="#FFFFFF" fillOpacity="0.85" stroke="#C6E8E1" />
        {/* Benzene hexagon + molecular bonds */}
        <polygon
          points="74,24 100,39 100,69 74,84 48,69 48,39"
          fill="#EAF7F4"
          stroke="#087C72"
          strokeWidth="2.6"
        />
        <circle cx="74" cy="54" r="14" stroke="#102C63" strokeWidth="2" strokeDasharray="4 3" />
        <line x1="100" y1="39" x2="128" y2="28" stroke="#102C63" strokeWidth="2.4" />
        <line x1="100" y1="69" x2="128" y2="80" stroke="#102C63" strokeWidth="2.4" />
        <circle cx="132" cy="27" r="7" fill="#FF6B16" />
        <circle cx="132" cy="81" r="7" fill="#087C72" />
      </svg>
    );
  }

  if (subject === "botany") {
    return (
      <svg viewBox="0 0 180 110" className="h-24 w-full" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="164" height="94" rx="16" fill="#FFFFFF" fillOpacity="0.85" stroke="#C1EAE0" />
        {/* Plant cell wall + chloroplast leaf vein */}
        <path
          d="M44 76C44 44 74 24 114 26C116 64 96 86 58 84C52 84 44 80 44 76Z"
          fill="#DDF4EE"
          stroke="#087C72"
          strokeWidth="2.5"
        />
        <path d="M46 78C68 62 88 46 111 28" stroke="#087C72" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="136" cy="56" r="20" fill="#EAF7F4" stroke="#102C63" strokeWidth="2.2" />
        <ellipse cx="136" cy="56" rx="9" ry="6" fill="#087C72" />
      </svg>
    );
  }

  // Zoology: DNA & physiological ECG trace
  return (
    <svg viewBox="0 0 180 110" className="h-24 w-full" fill="none" aria-hidden="true">
      <rect x="8" y="8" width="164" height="94" rx="16" fill="#FFFFFF" fillOpacity="0.85" stroke="#CFE2F9" />
      {/* Double helix wave + cardiac pulse */}
      <path
        d="M24 55H46L56 32L68 78L78 44L86 55H106"
        stroke="#FF6B16"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M118 24C118 42 152 46 152 55C152 64 118 68 118 86"
        stroke="#102C63"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M152 24C152 42 118 46 118 55C118 64 152 68 152 86"
        stroke="#087C72"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Faithful visual preview of the real ExamBoost NEET AI Test Generator
 * matching src/app/series/[id]/ai-generator/page.tsx (SYLLABUS.Medical):
 * - Exam Stream: Medical (NEET)
 * - Subjects in real engine: Physics, Chemistry, Biology (covering Botany & Zoology)
 * - Class filter: All, 11th, 12th
 * - Chapters from actual SYLLABUS.Medical
 * - Difficulty: Mixed, Focus on Easy, Moderate, Advanced Hard
 * - Question Count slider: 10 to 100 (step 5)
 * - Book source: NCERT
 */
export function NeetAiTestBuilderMockup() {
  const [subject, setSubject] = useState<"Physics" | "Chemistry" | "Biology">("Biology");
  const [grade, setGrade] = useState<"All" | "11th" | "12th">("All");
  const [difficulty, setDifficulty] = useState<
    "Mixed" | "Focus on Easy" | "Moderate" | "Advanced Hard"
  >("Moderate");
  const [questionCount, setQuestionCount] = useState<number>(45);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([
    "Plant Kingdom (Botany)",
    "Human Reproduction (Zoology)",
  ]);

  const chaptersBySubject: Record<"Physics" | "Chemistry" | "Biology", string[]> = {
    Physics: [
      "Kinematics",
      "Laws of Motion",
      "Thermodynamics",
      "Current Electricity",
      "Ray Optics & Optical Instruments",
      "Semiconductor Electronics",
    ],
    Chemistry: [
      "Structure of Atom",
      "Chemical Bonding",
      "Equilibrium",
      "Electrochemistry",
      "Coordination Compounds",
      "Aldehydes, Ketones & Carboxylic Acids",
    ],
    Biology: [
      "Plant Kingdom (Botany)",
      "Photosynthesis (Botany)",
      "Principles of Inheritance (Botany)",
      "Human Reproduction (Zoology)",
      "Body Fluids & Circulation (Zoology)",
      "Human Health & Disease (Zoology)",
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
    <div className="rounded-[2rem] border border-[#C6E8E1] bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_26px_60px_-24px_rgba(8,124,114,0.22)]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3F2EE] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#087C72] text-white">
            <SlidersHorizontal className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#087C72]">
              ExamBoost NEET Custom Test UI
            </p>
            <h4 className="text-base font-black text-[#102C63]">
              Medical Stream · Practice Test Configuration
            </h4>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#C6E8E1] bg-[#EAF7F4] px-3 py-1.5 text-xs font-extrabold text-[#087C72]">
          <BookOpen className="h-3.5 w-3.5" />
          Source: NCERT
        </span>
      </div>

      {/* Subject + Class controls */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#546B84]">
            Step 2 · Choose Subject
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(["Physics", "Chemistry", "Biology"] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => handleSubjectSwitch(sub)}
                className={`rounded-xl border px-2.5 py-2.5 text-xs font-extrabold transition-colors ${
                  subject === sub
                    ? "border-[#087C72] bg-[#087C72] text-white"
                    : "border-[#D4ECE6] bg-[#F4FBF9] text-[#102C63] hover:bg-[#EAF7F4]"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[11px] font-medium text-[#546B84]">
            Biology includes both Botany &amp; Zoology NCERT chapters.
          </p>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#546B84]">
            Class Filter (NCERT)
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(["All", "11th", "12th"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGrade(g)}
                className={`rounded-xl border px-2.5 py-2.5 text-xs font-extrabold transition-colors ${
                  grade === g
                    ? "border-[#102C63] bg-[#102C63] text-white"
                    : "border-[#D4ECE6] bg-[#F4FBF9] text-[#102C63] hover:bg-[#EAF7F4]"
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
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#546B84]">
            Step 3 · Select Chapters ({selectedChapters.length} active)
          </p>
          <span className="text-xs font-bold text-[#087C72]">
            {subject} · {grade === "All" ? "Combined 11th & 12th" : `Class ${grade}`}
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
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#087C72] bg-[#EAF7F4] text-[#102C63]"
                    : "border-[#E3F0EC] bg-[#FFFFFF] text-[#435675] hover:border-[#9AD4C9]"
                }`}
              >
                <span className="truncate pr-2">{chap}</span>
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${
                    active ? "text-[#087C72]" : "text-[#CBD5E1]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Difficulty + Question Count */}
      <div className="mt-5 grid gap-5 border-t border-[#E3F2EE] pt-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#546B84]">
            Step 4 · Difficulty Preference
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(["Mixed", "Focus on Easy", "Moderate", "Advanced Hard"] as const).map(
              (diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficulty(diff)}
                  className={`rounded-xl border px-2.5 py-2 text-xs font-bold transition-colors ${
                    difficulty === diff
                      ? "border-[#087C72] bg-[#087C72] text-white"
                      : "border-[#D4ECE6] bg-[#F4FBF9] text-[#102C63] hover:bg-[#EAF7F4]"
                  }`}
                >
                  {diff}
                </button>
              )
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#D4ECE6] bg-[#F4FBF9] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#546B84]">
              Question Count
            </span>
            <span className="rounded-lg bg-[#102C63] px-2.5 py-1 text-xs font-black text-white">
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
            aria-label="NEET Practice Question Count"
            className="mt-3 h-2 w-full cursor-pointer accent-[#087C72]"
          />
          <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-[#546B84]">
            <span>10 Qs</span>
            <span>55 Qs</span>
            <span>100 Qs</span>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#102C63] to-[#087C72] px-4 py-3.5 text-white">
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
          <span className="flex items-center gap-1.5">
            <FlaskConical className="h-4 w-4 text-[#8DE0D3]" />
            {subject}
          </span>
          <span className="flex items-center gap-1.5">
            <Target className="h-4 w-4 text-[#FF6B16]" />
            {difficulty}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#8DE0D3]" />
            {questionCount} Questions
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF6B16] px-3 py-1.5 text-xs font-bold text-white">
          <Activity className="h-3.5 w-3.5" />
          Step 5 · Attempt &amp; Review
        </span>
      </div>
    </div>
  );
}

/**
 * Right-side visual for Section 8 ("One Step Closer to Your White Coat.").
 */
export function WhiteCoatClosingVisual() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[380px] select-none">
      <div className="overflow-hidden rounded-[2rem] border border-[#2C8E85]/45 bg-[#0C254B]/70 p-3 shadow-2xl">
        {!imgError ? (
          <img
            src="/medical-entrance/white-coat-milestone.jpg"
            alt="3D white medical lab coat with stethoscope and graduation cap"
            className="h-[260px] w-full rounded-[1.5rem] object-cover sm:h-[290px]"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-[260px] w-full flex-col items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-[#102C63] to-[#087C72] p-6 text-center text-white sm:h-[290px]">
            <Stethoscope className="h-14 w-14 text-[#8DE0D3]" />
            <p className="mt-4 text-lg font-black">Your White Coat Awaits</p>
          </div>
        )}
      </div>
    </div>
  );
}
