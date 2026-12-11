"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Cpu,
  Hash,
  Layers,
  SlidersHorizontal,
  Terminal,
} from "lucide-react";

type PcmSubject = "Physics" | "Chemistry" | "Mathematics";

interface SchematicQuestion {
  code: string;
  sectionLabel: string;
  chapter: string;
  questionType: "Single-Correct MCQ" | "Numerical Value";
  markingRule: string;
  stem: string;
  options?: { id: string; text: string }[];
  correctOption?: string;
  numericalSample?: string;
  numericalUnit?: string;
}

const SCHEMATIC_QUESTIONS: Record<
  PcmSubject,
  { mcq: SchematicQuestion; numerical: SchematicQuestion }
> = {
  Physics: {
    mcq: {
      code: "PHY-S1-Q08",
      sectionLabel: "SECTION A • SINGLE-CORRECT MCQ",
      chapter: "Electrostatics & Capacitance (Class 12)",
      questionType: "Single-Correct MCQ",
      markingRule: "+4 Correct / -1 Incorrect / 0 Unattempted",
      stem: "A parallel-plate air capacitor of capacitance C is charged to potential V and disconnected from the source. A dielectric slab of constant K = 3 and thickness d/2 is inserted between the plates. The final electrostatic energy stored is:",
      options: [
        { id: "A", text: "(1/3) C V²" },
        { id: "B", text: "(1/3) · (2 C V²)" },
        { id: "C", text: "(1/3) C V² · (2/1)" },
        { id: "D", text: "(1/3) · (C V² / 2)" },
      ],
      correctOption: "A",
    },
    numerical: {
      code: "PHY-S2-Q23",
      sectionLabel: "SECTION B • NUMERICAL VALUE ENTRY",
      chapter: "Rotational Mechanics (Class 11)",
      questionType: "Numerical Value",
      markingRule: "+4 Correct / -1 Incorrect (Integer Response)",
      stem: "A uniform solid cylinder of mass 4 kg and radius 0.5 m rolls without slipping down a rough incline of angle 30°. Find the magnitude of static friction acting on the cylinder in Newtons (take g = 9.8 m/s², round to nearest integer):",
      numericalSample: "7",
      numericalUnit: "Newtons (Nearest Integer)",
    },
  },
  Chemistry: {
    mcq: {
      code: "CHM-S1-Q14",
      sectionLabel: "SECTION A • SINGLE-CORRECT MCQ",
      chapter: "Coordination Compounds (Class 12)",
      questionType: "Single-Correct MCQ",
      markingRule: "+4 Correct / -1 Incorrect / 0 Unattempted",
      stem: "Which among the following octahedral coordination entities exhibits the highest crystal field stabilization energy (CFSE) magnitude and zero spin-only magnetic moment?",
      options: [
        { id: "A", text: "[Co(CN)₆]³⁻" },
        { id: "B", text: "[CoF₆]³⁻" },
        { id: "C", text: "[Fe(H₂O)₆]²⁺" },
        { id: "D", text: "[MnCl₆]⁴⁻" },
      ],
      correctOption: "A",
    },
    numerical: {
      code: "CHM-S2-Q26",
      sectionLabel: "SECTION B • NUMERICAL VALUE ENTRY",
      chapter: "Chemical Kinetics & Electrochemistry (Class 12)",
      questionType: "Numerical Value",
      markingRule: "+4 Correct / -1 Incorrect (Integer Response)",
      stem: "For a first-order gas-phase decomposition reaction, 75% of the reactant decomposes in 32 minutes at 300 K. Calculate the time (in minutes) required for 87.5% completion under identical isothermal conditions:",
      numericalSample: "48",
      numericalUnit: "Minutes (Exact Integer)",
    },
  },
  Mathematics: {
    mcq: {
      code: "MTH-S1-Q19",
      sectionLabel: "SECTION A • SINGLE-CORRECT MCQ",
      chapter: "Definite Integration & Differential Equations (Class 12)",
      questionType: "Single-Correct MCQ",
      markingRule: "+4 Correct / -1 Incorrect / 0 Unattempted",
      stem: "Let f : R → R be a differentiable function satisfying f(x) + ∫₀ˣ f(t) dt = e⁻ˣ + 2x for all real x. Then the value of f(0) + f'(0) equals:",
      options: [
        { id: "A", text: "1" },
        { id: "B", text: "2" },
        { id: "C", text: "0" },
        { id: "D", text: "-1" },
      ],
      correctOption: "A",
    },
    numerical: {
      code: "MTH-S2-Q29",
      sectionLabel: "SECTION B • NUMERICAL VALUE ENTRY",
      chapter: "Vectors & 3D Analytical Geometry (Class 12)",
      questionType: "Numerical Value",
      markingRule: "+4 Correct / -1 Incorrect (Integer Response)",
      stem: "Let L₁ and L₂ be skew lines in R³ with shortest distance d = 6 units. If the projection of segment AB connecting points on L₁ and L₂ onto the common perpendicular normal has magnitude k, state k:",
      numericalSample: "6",
      numericalUnit: "Units (Exact Integer)",
    },
  },
};

const PALETTE_CELLS = [
  { num: "01", state: "answered" },
  { num: "02", state: "answered" },
  { num: "03", state: "not-answered" },
  { num: "04", state: "answered" },
  { num: "05", state: "review" },
  { num: "06", state: "answered" },
  { num: "07", state: "not-visited" },
  { num: "08", state: "active" },
  { num: "09", state: "not-visited" },
  { num: "10", state: "not-visited" },
] as const;

export function EngineeringCbtSchematicPanel() {
  const [subject, setSubject] = useState<PcmSubject>("Physics");
  const [mode, setMode] = useState<"mcq" | "numerical">("mcq");
  const [selectedOption, setSelectedOption] = useState<string>("A");
  const [numericalInput, setNumericalInput] = useState<string>(
    SCHEMATIC_QUESTIONS.Physics.numerical.numericalSample || "7"
  );

  const activeItem = SCHEMATIC_QUESTIONS[subject][mode];

  const handleSubjectSelect = (next: PcmSubject) => {
    setSubject(next);
    setSelectedOption("A");
    setNumericalInput(SCHEMATIC_QUESTIONS[next].numerical.numericalSample || "");
  };

  return (
    <div className="rounded-none border-2 border-[#0F2544] bg-[#FFFFFF] shadow-sm">
      {/* Top CBT Terminal Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4E1F1] bg-[#0F2544] px-4 py-3 text-[#FFFFFF]">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-[#F3F7FC]" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
            CBT TERMINAL // NTA-SPEC SIMULATOR
          </span>
        </div>
        <span className="border border-[#134E9B] bg-[#134E9B] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FFFFFF]">
          02:14:38 REM
        </span>
      </div>

      {/* Subject Switcher Tabs */}
      <div className="grid grid-cols-3 border-b border-[#D4E1F1] bg-[#F3F7FC]">
        {(["Physics", "Chemistry", "Mathematics"] as const).map((tab) => {
          const isActive = subject === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => handleSubjectSelect(tab)}
              className={`border-r last:border-r-0 border-[#D4E1F1] px-3 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#134E9B] text-[#FFFFFF]"
                  : "bg-[#F3F7FC] text-[#0F2544] hover:bg-[#FFFFFF]"
              }`}
            >
              {tab === "Mathematics" ? "Maths" : tab}
            </button>
          );
        })}
      </div>

      {/* Question Format Sub-Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4E1F1] bg-[#FFFFFF] px-4 py-2.5">
        <span className="font-mono text-[11px] font-bold text-[#134E9B]">
          {activeItem.code} • {activeItem.chapter}
        </span>
        <div className="inline-flex border border-[#D4E1F1] bg-[#F3F7FC]">
          <button
            type="button"
            onClick={() => setMode("mcq")}
            className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              mode === "mcq"
                ? "bg-[#0F2544] text-[#FFFFFF]"
                : "text-[#0F2544] hover:bg-[#FFFFFF]"
            }`}
          >
            Single MCQ
          </button>
          <button
            type="button"
            onClick={() => setMode("numerical")}
            className={`border-l border-[#D4E1F1] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              mode === "numerical"
                ? "bg-[#0F2544] text-[#FFFFFF]"
                : "text-[#0F2544] hover:bg-[#FFFFFF]"
            }`}
          >
            Numerical Value
          </button>
        </div>
      </div>

      {/* Active Question Frame */}
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4E1F1] pb-2.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#0F2544]">
            {activeItem.sectionLabel}
          </span>
          <span className="border border-[#D4E1F1] bg-[#F3F7FC] px-2 py-0.5 font-mono text-[10px] font-bold text-[#134E9B]">
            {activeItem.markingRule}
          </span>
        </div>

        <p className="mt-3.5 text-xs sm:text-[13px] leading-relaxed font-medium text-[#0F2544]">
          {activeItem.stem}
        </p>

        {mode === "mcq" && activeItem.options ? (
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {activeItem.options.map((opt) => {
              const selected = selectedOption === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedOption(opt.id)}
                  className={`flex items-center justify-between border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    selected
                      ? "border-[#134E9B] bg-[#F3F7FC] text-[#0F2544]"
                      : "border-[#D4E1F1] bg-[#FFFFFF] text-[#0F2544] hover:border-[#134E9B]"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center border font-mono text-[10px] font-bold ${
                        selected
                          ? "border-[#134E9B] bg-[#134E9B] text-[#FFFFFF]"
                          : "border-[#D4E1F1] bg-[#F3F7FC] text-[#0F2544]"
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span className="font-mono">{opt.text}</span>
                  </span>
                  {selected && <Check className="h-3.5 w-3.5 text-[#134E9B]" />}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-4 border border-[#D4E1F1] bg-[#F3F7FC] p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="cbt-numerical-entry"
                className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F2544]"
              >
                Virtual Keypad Numerical Entry
              </label>
              <span className="font-mono text-[10px] font-semibold text-[#134E9B]">
                {activeItem.numericalUnit}
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#0F2544] bg-[#0F2544] text-[#FFFFFF]">
                <Hash className="h-4 w-4" />
              </div>
              <input
                id="cbt-numerical-entry"
                type="text"
                inputMode="numeric"
                value={numericalInput}
                onChange={(e) =>
                  setNumericalInput(e.target.value.replace(/[^0-9.-]/g, "").slice(0, 8))
                }
                className="h-9 w-full border border-[#134E9B] bg-[#FFFFFF] px-3 font-mono text-sm font-bold text-[#0F2544] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setNumericalInput("")}
                className="h-9 shrink-0 border border-[#D4E1F1] bg-[#FFFFFF] px-3 font-mono text-[11px] font-bold text-[#0F2544] hover:border-[#0F2544] cursor-pointer"
              >
                CLEAR
              </button>
            </div>
          </div>
        )}
      </div>

      {/* NTA Question Palette Status Legend */}
      <div className="border-t border-[#D4E1F1] bg-[#F3F7FC] px-4 py-3.5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F2544]">
            QUESTION PALETTE MATRIX
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#134E9B]">
            SECTION NAVIGATION ACTIVE
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-10 gap-1.5">
          {PALETTE_CELLS.map((cell) => {
            let cellStyle =
              "border-[#D4E1F1] bg-[#FFFFFF] text-[#0F2544]";
            if (cell.state === "answered") {
              cellStyle = "border-[#134E9B] bg-[#134E9B] text-[#FFFFFF]";
            } else if (cell.state === "active") {
              cellStyle = "border-2 border-[#0F2544] bg-[#FFFFFF] text-[#0F2544]";
            } else if (cell.state === "review") {
              cellStyle = "border-[#0F2544] bg-[#0F2544] text-[#FFFFFF]";
            } else if (cell.state === "not-answered") {
              cellStyle = "border-[#134E9B] bg-[#F3F7FC] text-[#134E9B]";
            }
            return (
              <div
                key={cell.num}
                className={`flex h-7 items-center justify-center border font-mono text-[10px] font-bold ${cellStyle}`}
              >
                {cell.num}
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10px] font-semibold text-[#0F2544]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 bg-[#134E9B]" />
            Answered
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 border border-[#134E9B] bg-[#F3F7FC]" />
            Visited / Unanswered
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 bg-[#0F2544]" />
            Marked for Review
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 border border-[#D4E1F1] bg-[#FFFFFF]" />
            Not Visited
          </span>
        </div>
      </div>
    </div>
  );
}

const CONFIGURATOR_CHAPTERS: Record<PcmSubject, string[]> = {
  Physics: [
    "Kinematics & Laws of Motion",
    "Rotational Dynamics",
    "Electrostatics & Capacitors",
    "Current Electricity & Circuits",
    "Magnetism & EMI",
    "Ray & Wave Optics",
    "Thermodynamics & KTG",
    "Modern Physics & Semiconductors",
  ],
  Chemistry: [
    "Atomic Structure & Periodicity",
    "Chemical Bonding & Molecular Structure",
    "Chemical & Ionic Equilibrium",
    "Electrochemistry & Chemical Kinetics",
    "Coordination Compounds",
    "General Organic Chemistry & Isomerism",
    "Carbonyl Compounds & Carboxylic Acids",
    "d- & f-Block Elements",
  ],
  Mathematics: [
    "Quadratic Equations & Complex Numbers",
    "Matrices & Determinants",
    "Sequences, Series & Binomial",
    "Limits, Continuity & Differentiability",
    "Definite & Indefinite Integration",
    "Differential Equations",
    "Coordinate Geometry (Conics)",
    "Vectors, 3D Geometry & Probability",
  ],
};

export function EngineeringCustomTestConfigurator() {
  const [subject, setSubject] = useState<PcmSubject>("Physics");
  const [difficulty, setDifficulty] = useState<"Easy" | "Moderate" | "Advanced">(
    "Moderate"
  );
  const [questionCount, setQuestionCount] = useState<15 | 30 | 75>(30);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([
    "Rotational Dynamics",
    "Electrostatics & Capacitors",
    "Current Electricity & Circuits",
  ]);

  const handleSubjectSwitch = (next: PcmSubject) => {
    setSubject(next);
    setSelectedChapters(CONFIGURATOR_CHAPTERS[next].slice(0, 3));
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

  const numericalCount = questionCount === 15 ? 3 : questionCount === 30 ? 6 : 15;
  const mcqCount = questionCount - numericalCount;
  const durationMinutes =
    questionCount === 15 ? 35 : questionCount === 30 ? 65 : 180;

  return (
    <div className="border-2 border-[#0F2544] bg-[#FFFFFF] shadow-sm">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4E1F1] bg-[#0F2544] px-5 py-4 text-[#FFFFFF]">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center border border-[#D4E1F1]/30 bg-[#134E9B] text-[#FFFFFF]">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4E1F1]">
              CUSTOM PRACTICE GENERATOR // SPECIFICATION PREVIEW
            </p>
            <h3 className="text-sm sm:text-base font-extrabold text-[#FFFFFF]">
              Configure On-Demand Engineering CBT Drill
            </h3>
          </div>
        </div>
        <span className="border border-[#D4E1F1]/40 bg-[#134E9B] px-3 py-1 font-mono text-[11px] font-bold text-[#FFFFFF]">
          ACTIVE IN STUDENT DASHBOARD
        </span>
      </div>

      <div className="grid gap-0 lg:grid-cols-12">
        {/* Left Controls (8 cols) */}
        <div className="border-b lg:border-b-0 lg:border-r border-[#D4E1F1] p-5 sm:p-6 lg:col-span-8">
          {/* Subject Selector */}
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#134E9B]">
              01 // SELECT DISCIPLINE
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2.5">
              {(["Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => handleSubjectSwitch(sub)}
                  className={`border px-3 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    subject === sub
                      ? "border-[#134E9B] bg-[#134E9B] text-[#FFFFFF]"
                      : "border-[#D4E1F1] bg-[#F3F7FC] text-[#0F2544] hover:border-[#134E9B] hover:bg-[#FFFFFF]"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          {/* Chapter Tag Matrix */}
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#134E9B]">
                02 // TOGGLE CHAPTER CLUSTERS ({selectedChapters.length} ACTIVE)
              </p>
              <span className="font-mono text-[11px] font-semibold text-[#0F2544]">
                CLASS 11 &amp; 12 SYLLABUS
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CONFIGURATOR_CHAPTERS[subject].map((chapter) => {
                const active = selectedChapters.includes(chapter);
                return (
                  <button
                    key={chapter}
                    type="button"
                    onClick={() => toggleChapter(chapter)}
                    className={`flex items-center justify-between border px-3 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? "border-[#0F2544] bg-[#F3F7FC] text-[#0F2544]"
                        : "border-[#D4E1F1] bg-[#FFFFFF] text-[#0F2544]/75 hover:border-[#134E9B]"
                    }`}
                  >
                    <span className="truncate pr-2">{chapter}</span>
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                        active
                          ? "border-[#134E9B] bg-[#134E9B] text-[#FFFFFF]"
                          : "border-[#D4E1F1] bg-[#FFFFFF]"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Difficulty Tier & Question Count */}
          <div className="mt-6 grid gap-5 border-t border-[#D4E1F1] pt-5 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#134E9B]">
                03 // DIFFICULTY TIER
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {(["Easy", "Moderate", "Advanced"] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setDifficulty(tier)}
                    className={`border px-2.5 py-2 font-mono text-xs font-bold transition-colors cursor-pointer ${
                      difficulty === tier
                        ? "border-[#0F2544] bg-[#0F2544] text-[#FFFFFF]"
                        : "border-[#D4E1F1] bg-[#F3F7FC] text-[#0F2544] hover:border-[#0F2544]"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#134E9B]">
                04 // QUESTION COUNT
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {([15, 30, 75] as const).map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setQuestionCount(count)}
                    className={`border px-2.5 py-2 font-mono text-xs font-bold transition-colors cursor-pointer ${
                      questionCount === count
                        ? "border-[#134E9B] bg-[#134E9B] text-[#FFFFFF]"
                        : "border-[#D4E1F1] bg-[#F3F7FC] text-[#0F2544] hover:border-[#134E9B]"
                    }`}
                  >
                    {count} Qs
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Session Blueprint Output (4 cols) */}
        <div className="flex flex-col justify-between bg-[#F3F7FC] p-5 sm:p-6 lg:col-span-4">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#134E9B]">
              COMPILED SESSION BLUEPRINT
            </p>
            <h4 className="mt-1.5 text-lg font-black text-[#0F2544]">
              {subject} • {difficulty} Tier
            </h4>
            <p className="mt-1 text-xs font-medium text-[#0F2544]/80">
              {questionCount === 75
                ? "Full-scale 75-question exam length structure with strict CBT section timer."
                : "Targeted chapter drill compiled from selected syllabus clusters."}
            </p>

            <div className="mt-5 space-y-2.5 border-y border-[#D4E1F1] py-4 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#0F2544]/75">Active Chapters</span>
                <span className="font-bold text-[#0F2544]">
                  {selectedChapters.length} Selected
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#0F2544]/75">Single-Correct MCQs</span>
                <span className="font-bold text-[#0F2544]">{mcqCount} Qs</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#0F2544]/75">Numerical Value Qs</span>
                <span className="font-bold text-[#0F2544]">
                  {numericalCount} Qs
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#0F2544]/75">Recommended Timer</span>
                <span className="inline-flex items-center gap-1 font-bold text-[#134E9B]">
                  <Clock className="h-3.5 w-3.5" />
                  {durationMinutes} Mins
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#0F2544]/75">Marking Scheme</span>
                <span className="font-bold text-[#0F2544]">+4 / -1 NTA Spec</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedChapters.slice(0, 4).map((c) => (
                <span
                  key={c}
                  className="border border-[#D4E1F1] bg-[#FFFFFF] px-2 py-1 font-mono text-[10px] font-semibold text-[#0F2544]"
                >
                  {c}
                </span>
              ))}
              {selectedChapters.length > 4 && (
                <span className="border border-[#D4E1F1] bg-[#FFFFFF] px-2 py-1 font-mono text-[10px] font-bold text-[#134E9B]">
                  +{selectedChapters.length - 4} more
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2">
            <Link
              href="/dashboard"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#134E9B] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#0F2544]"
            >
              <Cpu className="h-4 w-4" />
              Open Generator in Dashboard
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <p className="font-mono text-[10px] text-[#0F2544]/70">
              Custom generator unlocks inside enrolled JEE &amp; Engineering series.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
