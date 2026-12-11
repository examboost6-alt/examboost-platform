"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  FileSpreadsheet,
  Keyboard,
  Layers,
  Lock,
  ShieldCheck,
  Sliders,
  Target,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "@/app/exams/components/useCategoryCatalogCheckout";

interface MbaClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError?: string | null;
}

interface ExtractedProductMeta {
  subtitle: string | null;
  originalPrice: number | null;
  totalTestsLabel: string | null;
  validityLabel: string | null;
  badgeLabel: string | null;
  features: string[];
}

function extractProductMeta(product: CatalogSeriesProduct): ExtractedProductMeta {
  const raw = product as unknown as Record<string, unknown>;

  const subtitle =
    typeof raw.subtitle === "string" && raw.subtitle.trim().length > 0
      ? raw.subtitle.trim()
      : typeof raw.description === "string" && raw.description.trim().length > 0
      ? raw.description.trim()
      : null;

  const origCandidate =
    typeof raw.originalPrice === "number"
      ? raw.originalPrice
      : typeof raw.mrp === "number"
      ? raw.mrp
      : null;
  const originalPrice =
    origCandidate !== null &&
    Number.isFinite(origCandidate) &&
    origCandidate > product.sellingPrice
      ? origCandidate
      : null;

  const countCandidate =
    typeof raw.totalTests === "number"
      ? raw.totalTests
      : typeof raw.testCount === "number"
      ? raw.testCount
      : typeof raw.testsCount === "number"
      ? raw.testsCount
      : null;
  const totalTestsLabel =
    countCandidate !== null && countCandidate > 0
      ? `${countCandidate} Structured Tests`
      : null;

  const validityLabel =
    typeof raw.validityLabel === "string" && raw.validityLabel.trim().length > 0
      ? raw.validityLabel.trim()
      : typeof raw.validity === "string" && raw.validity.trim().length > 0
      ? raw.validity.trim()
      : typeof raw.validityDays === "number" && raw.validityDays > 0
      ? `${raw.validityDays} Days Access`
      : null;

  const badgeLabel =
    typeof raw.badge === "string" && raw.badge.trim().length > 0
      ? raw.badge.trim()
      : typeof raw.examTag === "string" && raw.examTag.trim().length > 0
      ? raw.examTag.trim()
      : null;

  const rawFeatures = Array.isArray(raw.features)
    ? raw.features
    : Array.isArray(raw.highlights)
    ? raw.highlights
    : [];
  const features = rawFeatures
    .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    .slice(0, 4);

  return {
    subtitle,
    originalPrice,
    totalTestsLabel,
    validityLabel,
    badgeLabel,
    features,
  };
}

const EXAM_COMPARISON_ROWS = [
  {
    exam: "CAT",
    fullTitle: "Common Admission Test",
    sectionalLock: "Hard 40-min non-reversible lock across VARC, DILR, and QA",
    titaPresence: "Yes — TITA virtual numeric keypad items carry zero negative penalty",
    specialModule: "Pure 3-pillar aptitude (No GK or Decision Making section)",
    selectionStrategy:
      "Identify 2–3 solvable DILR sets early; isolate zero-penalty TITA attempts from -1 MCQ guesses",
  },
  {
    exam: "XAT",
    fullTitle: "Xavier Aptitude Test",
    sectionalLock: "Part-I unified aptitude window + separate timed GK/Essay segment",
    titaPresence: "5-option MCQs with minor penalty beyond unattempted threshold",
    specialModule: "Dedicated Decision Making (Ethical & Managerial Caselets) + GK",
    selectionStrategy:
      "Eliminate stakeholder-biased options in DM; balance VALR poetry/critical reasoning with QADI depth",
  },
  {
    exam: "NMAT",
    fullTitle: "NMAT by GMAC",
    sectionalLock: "Candidate-selected section order with strict individual section timers",
    titaPresence: "No negative marking; computer-adaptive difficulty progression",
    specialModule: "Language Skills, Quantitative Skills, and Logical Reasoning",
    selectionStrategy:
      "Protect early-item accuracy to sustain higher difficulty weightage; never leave questions unattempted",
  },
  {
    exam: "SNAP",
    fullTitle: "Symbiosis National Aptitude Test",
    sectionalLock: "60-minute composite clock with unrestricted section switching",
    titaPresence: "4-option speed MCQs with 25% negative deduction per error",
    specialModule: "General English, Analytical & Logical Reasoning, QA-DI-DS",
    selectionStrategy:
      "Execute sub-55-second rapid classification; bypass calculation-dense traps immediately",
  },
  {
    exam: "CMAT",
    fullTitle: "Common Management Admission Test",
    sectionalLock: "180-minute composite CBT across five equal-weightage domains",
    titaPresence: "4-option MCQs (+4 / -1 standard NTA scoring rule)",
    specialModule: "Innovation & Entrepreneurship + General Awareness alongside core aptitude",
    selectionStrategy:
      "Bank high-accuracy scores in Innovation & GK quickly to fund deep verification in Quant & DI",
  },
];

const MBA_BLUEPRINTS = [
  {
    code: "BP-CAT-CORE",
    title: "CAT Full-Length & Sectional Lock Blueprint",
    focus: "VARC · DILR · QA (40-Min Hard Sectional Timers)",
    summary:
      "Engineered around strict 40-minute auto-submitting sections, mouse-only TITA numeric keypads, and non-scientific on-screen calculator constraints.",
    pillars: [
      "Full-length 3-section CBT simulations with slot-level difficulty variance",
      "Isolated 40-minute DILR caselet & QA round-selection sectional drills",
      "Written step-by-step logical & quantitative derivation keys",
    ],
  },
  {
    code: "BP-XAT-DM",
    title: "XAT Decision Making, VALR & QADI Blueprint",
    focus: "5-Option MCQs · Ethical Caselets · Unattempted Threshold Rules",
    summary:
      "Replicates XLRI examination mechanics including multi-stakeholder Decision Making dilemmas, philosophical RC passages, and unattempted-question penalty tracking.",
    pillars: [
      "Dedicated Decision Making caselet banks with option-elimination matrices",
      "5-option VALR critical reasoning, poem comprehension, and QADI sets",
      "Penalty audit tracking unattempted count beyond allowed buffer",
    ],
  },
  {
    code: "BP-OMET-SUITE",
    title: "OMET Speed & Multi-Pattern Suite (NMAT · SNAP · CMAT)",
    focus: "60-Min Speed Sprints · Zero-Penalty Pacing · Innovation & GK",
    summary:
      "Covers distinct non-CAT pacing protocols from SNAP 60-minute composite sprints to CMAT Innovation & Entrepreneurship modules.",
    pillars: [
      "High-tempo SNAP 60-minute composite speed & accuracy simulations",
      "NMAT strict sectional-timer modules across Language, Quant & Logic",
      "CMAT 5-section CBT simulations including Innovation & General Awareness",
    ],
  },
];

type SectionalLabKey = "varc" | "dilr" | "qa" | "xat_dm";

const SECTIONAL_LAB_DATA: Record<
  SectionalLabKey,
  {
    code: string;
    label: string;
    fullHeading: string;
    formatTag: string;
    overview: string;
    questionMix: { label: string; detail: string }[];
    calibrationTiers: { tier: string; spec: string }[];
    telemetryMetrics: { metric: string; purpose: string }[];
  }
> = {
  varc: {
    code: "SEC-01",
    label: "VARC",
    fullHeading: "VARC — Reading Comprehension & Verbal Ability",
    formatTag: "40-Min Lock · Dense Multi-Genre Passages + TITA Verbal",
    overview:
      "Tests sustained comprehension across dense academic prose (philosophy, political economy, evolutionary biology, sociology) paired with zero-negative TITA Para-Jumbles, Odd-Sentence, and MCQ Para-Summary items.",
    questionMix: [
      {
        label: "Reading Comprehension Passages",
        detail: "4 multi-paragraph passages testing author tone, strengthen/weaken inference, and main-idea synthesis.",
      },
      {
        label: "Verbal Ability (TITA & MCQ)",
        detail: "4-sentence & 5-sentence Para-Jumbles, Odd-One-Out via TITA keypad, and Para-Summary / Sentence Placement MCQs.",
      },
    ],
    calibrationTiers: [
      {
        tier: "Lexical & Structural Baseline",
        spec: "Argument mapping and transition tracking under 7-minute passage budgets.",
      },
      {
        tier: "CAT Slot-Parity Ambiguity",
        spec: "Two-close-option elimination requiring strict textual scope discipline over outside assumptions.",
      },
      {
        tier: "Fatigue Stress Simulation",
        spec: "Abstract humanities prose placed late in the 40-minute window to test concentration retention.",
      },
    ],
    telemetryMetrics: [
      {
        metric: "Passage Reading vs Question Dwell Split",
        purpose: "Separates upfront reading time from option oscillation time on each RC cluster.",
      },
      {
        metric: "Close-Option Elimination Failure Tag",
        purpose: "Flags recurring confusion between extreme modifiers, out-of-scope traps, and reversal statements.",
      },
      {
        metric: "VA TITA Conversion Efficiency",
        purpose: "Measures exact-sequence accuracy on zero-penalty Para-Jumbles attempted in final minutes.",
      },
    ],
  },
  dilr: {
    code: "SEC-02",
    label: "DILR",
    fullHeading: "DILR — Data Interpretation & Logical Reasoning Caselets",
    formatTag: "40-Min Lock · Multi-Constraint Caselets · Set Selection Critical",
    overview:
      "Simulates modern integrated DI-LR puzzles where raw calculation is secondary to constraint ordering, case branching, and disciplined 4-minute set feasibility scanning.",
    questionMix: [
      {
        label: "Quantitative Reasoning & Games/Tournaments",
        detail: "Incomplete tables, maxima-minima optimization, seeded knockout brackets, and weighted averages.",
      },
      {
        label: "Constraint Scheduling & Spatial/Network Logic",
        detail: "Multi-variable matrix arrangements, route-flow networks, truth-teller grids, and Venn set optimization.",
      },
    ],
    calibrationTiers: [
      {
        tier: "Anchor Set Identification",
        spec: "Direct entry-point sets solvable within 11–13 minutes when variables are tabulated cleanly.",
      },
      {
        tier: "Conditional Branching Standard",
        spec: "Two-case split puzzles requiring mid-set contradiction elimination and TITA numeric entries.",
      },
      {
        tier: "Decoy Time-Trap Construction",
        spec: "Deceptively short problem prompts masking 5+ open cases to train disciplined early abandonment.",
      },
    ],
    telemetryMetrics: [
      {
        metric: "Initial Scan-to-Commit Latency",
        purpose: "Tracks minutes spent previewing the paper before locking into the first full set.",
      },
      {
        metric: "Abandoned-Set Sunk Time Index",
        purpose: "Quantifies unrecovered minutes spent on caselets yielding zero answered sub-questions.",
      },
      {
        metric: "Partial vs Full-Set Yield Ratio",
        purpose: "Evaluates whether independent TITA sub-questions were captured when full grid resolution stalled.",
      },
    ],
  },
  qa: {
    code: "SEC-03",
    label: "QA",
    fullHeading: "QA — Quantitative Ability (Arithmetic, Algebra, Geometry & Modern Math)",
    formatTag: "40-Min Lock · Round-Based Scanning · On-Screen Calculator + TITA",
    overview:
      "Emphasizes conceptual formulation and multi-round scanning across Arithmetic, Algebra, Geometry/Mensuration, Number Systems, and Modern Mathematics without formula-memorization shortcuts.",
    questionMix: [
      {
        label: "Arithmetic & Algebraic Functions",
        detail: "Ratios, mixtures, TSD/work, quadratic & modulus inequalities, progressions, and functional equations.",
      },
      {
        label: "Geometry, Numbers & Combinatorics",
        detail: "Coordinate & Euclidean geometry, integer solutions, remainder theorems, and P&C counting constraints.",
      },
    ],
    calibrationTiers: [
      {
        tier: "Round-1 Sitter Identification",
        spec: "Under-90-second single-concept items scattered across question numbers 1 to 22.",
      },
      {
        tier: "Multi-Concept Synthesis",
        spec: "Algebra-Geometry hybrids and integer-constraint TITA problems requiring clean case bounding.",
      },
      {
        tier: "Terminal-Clock Pressure Drills",
        spec: "Final-40-minute cognitive load simulations immediately following VARC and DILR exhaustion.",
      },
    ],
    telemetryMetrics: [
      {
        metric: "Unvisited Sitter Opportunity Loss",
        purpose: "Highlights moderate-difficulty items near the end of the palette never viewed due to mid-paper stalls.",
      },
      {
        metric: "Over-Budget Question Flag (>180s)",
        purpose: "Pinpoints ego-trap problems consuming 3+ minutes that cost multiple solvable attempts.",
      },
      {
        metric: "On-Screen Calculator Dependency Check",
        purpose: "Identifies topics where slow mouse-calculator arithmetic replaced faster ratio reduction.",
      },
    ],
  },
  xat_dm: {
    code: "SEC-04",
    label: "XAT Decision Making",
    fullHeading: "XAT Decision Making — Ethical & Managerial Caselets",
    formatTag: "5-Option Caselets · Organizational Ethics · Multi-Stakeholder Trade-offs",
    overview:
      "Dedicated XLRI-pattern caselet simulation testing impartial managerial judgment across HR conflicts, public policy trade-offs, supply-chain crises, and whistleblower ethics.",
    questionMix: [
      {
        label: "Ethical vs Operational Dilemma Sets",
        detail: "3-question sequential narratives balancing institutional integrity, legal compliance, and stakeholder welfare.",
      },
      {
        label: "Quantitative & Analytical Business Decisions",
        detail: "Break-even, resource-allocation, and policy-ranking matrices with five closely worded action choices.",
      },
    ],
    calibrationTiers: [
      {
        tier: "Extreme-Action Elimination",
        spec: "Filtering out punitive knee-jerk dismissals, cover-ups, or abdication of managerial duty.",
      },
      {
        tier: "Stakeholder Neutrality Parity",
        spec: "Selecting sustainable institutional remedies over short-term profit bias or emotional favoritism.",
      },
      {
        tier: "Sequential Case Escalation",
        spec: "Handling multi-stage narratives where Question 2 and 3 introduce new constraints to the base scenario.",
      },
    ],
    telemetryMetrics: [
      {
        metric: "Ethical vs Pragmatic Drift Profile",
        purpose: "Reveals systematic bias toward overly rigid rule-enforcement or expedient rule-bending options.",
      },
      {
        metric: "5-Option Runner-Up Confusion Rate",
        purpose: "Tracks frequency of selecting the second-best plausible action over the balanced holistic choice.",
      },
      {
        metric: "Unattempted Buffer Utilization",
        purpose: "Monitors strategic skips relative to XAT's unattempted-question penalty threshold.",
      },
    ],
  },
};

const DILR_ANALYTICS_ROWS = [
  {
    setLabel: "Set A · Tournament Seeding Matrix (4 Qs)",
    classification: "High-Yield Solved",
    timeSpentMin: 11.5,
    widthPercent: 48,
    barColor: "#15437A",
    attempted: "4 / 4",
    netOutcome: "+12 Marks",
    auditNote: "Scanned in 1m 40s; single table resolved all 4 items cleanly.",
  },
  {
    setLabel: "Set B · Multi-Warehouse Route Flow (5 Qs)",
    classification: "Time-Sink Abandoned",
    timeSpentMin: 13.0,
    widthPercent: 54,
    barColor: "#111C2D",
    attempted: "1 / 5 (TITA)",
    netOutcome: "0 Marks",
    auditNote: "Exceeded 6-min abort threshold without resolving primary constraint.",
  },
  {
    setLabel: "Set C · Revenue & Weighted Index DI (4 Qs)",
    classification: "High-Yield Solved",
    timeSpentMin: 10.5,
    widthPercent: 44,
    barColor: "#15437A",
    attempted: "4 / 4",
    netOutcome: "+11 Marks",
    auditNote: "Converted 3 MCQs + 1 TITA accurately using ratio approximation.",
  },
  {
    setLabel: "Set D · Conditional Scheduling Grid (5 Qs)",
    classification: "Selective TITA Extraction",
    timeSpentMin: 5.0,
    widthPercent: 21,
    barColor: "#5C7899",
    attempted: "2 / 5",
    netOutcome: "+6 Marks",
    auditNote: "Extracted 2 direct boundary sub-questions before 40:00 auto-lock.",
  },
];

const MBA_FAQS = [
  {
    q: "Does the CAT test interface enforce the non-reversible 40-minute sectional time lock?",
    a: "Yes. Each CAT full-length mock enforces an automatic 40-minute lock per section in strict sequence (VARC, followed by DILR, followed by QA). You cannot carry unused time forward or revisit an earlier section once the timer reaches 00:00.",
  },
  {
    q: "How are TITA (Type In The Answer) questions and the on-screen calculator simulated?",
    a: "Non-MCQ TITA items disable physical keyboard typing and provide an on-screen mouse-operated virtual numeric keypad identical to the official CBT interface. A non-scientific on-screen calculator is available in the top corner so you can practice balancing mental estimation against mouse-click arithmetic.",
  },
  {
    q: "How are DILR and XAT Decision Making explanations provided on ExamBoost?",
    a: "ExamBoost is strictly an online test series and analytics platform. Every DILR caselet, QA problem, VARC passage, and XAT Decision Making scenario includes a structured written step-by-step logical derivation, constraint-ordering table, and option-elimination rationale inside your post-test review screen.",
  },
  {
    q: "Do the MBA packages distinguish between CAT and OMET patterns like XAT, SNAP, NMAT, and CMAT?",
    a: "Yes. Each management entrance exam follows its dedicated rule architecture: XAT simulations incorporate 5-option MCQs, Decision Making caselets, and unattempted-question penalty thresholds; SNAP mocks run on a 60-minute composite clock; and CMAT tests cover all five sections including Innovation & Entrepreneurship.",
  },
  {
    q: "Where do I access purchased MBA test series and post-mock sectional analytics?",
    a: "Immediately after payment verification, your enrolled test series unlocks inside your Student Dashboard (/dashboard), where you can launch timed CBT papers and inspect set-selection, time-trap, and TITA-vs-MCQ accuracy telemetry.",
  },
];

export default function MbaClient({
  initialProducts,
  initialError = null,
}: MbaClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "mba",
    routePath: "/exams/mba",
    accentColor: "#15437A",
    initialProducts,
    initialError,
  });

  const [activeLabTab, setActiveLabTab] = useState<SectionalLabKey>("dilr");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const currentLab = SECTIONAL_LAB_DATA[activeLabTab];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111C2D] pt-20 font-sans antialiased selection:bg-[#15437A] selection:text-[#FFFFFF]">
      {/* SECTION 1: ASYMMETRIC EXECUTIVE SPLIT HERO */}
      <section className="bg-[#FFFFFF] border-b border-[#D3DFEC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 50%: Corporate Analytical Briefing Typography */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#F4F7FA] border border-[#D3DFEC] text-[#15437A] text-xs font-mono font-semibold tracking-wider uppercase">
                <span className="w-2 h-2 bg-[#15437A] inline-block" />
                <span>MANAGEMENT ENTRANCE • CAT • XAT • NMAT • SNAP • CMAT</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111C2D] leading-[1.12]">
                Precision CBT Simulation for{" "}
                <span className="text-[#15437A]">40-Minute Sectional Locks</span>{" "}
                &amp; Caselet Selection.
              </h1>

              <p className="text-base sm:text-lg text-[#42546E] leading-relaxed max-w-xl">
                Built exclusively as a high-fidelity online test series for management
                entrances. Master DILR set feasibility scanning, zero-penalty TITA
                keypad execution, XAT Decision Making dilemmas, and high-tempo OMET
                sprints.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#15437A] hover:bg-[#111C2D] text-[#FFFFFF] text-sm font-semibold tracking-wide transition-colors"
                >
                  <span>Explore MBA Test Series</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#sectional-lab"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FFFFFF] hover:bg-[#F4F7FA] text-[#111C2D] border border-[#D3DFEC] text-sm font-semibold tracking-wide transition-colors"
                >
                  <span>Inspect Sectional Lab</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#D3DFEC]">
                <div className="bg-[#F4F7FA] border border-[#D3DFEC] p-3">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#5C6F89]">
                    Timer Architecture
                  </div>
                  <div className="text-sm font-bold text-[#111C2D] mt-0.5">
                    40-Min Hard Lock
                  </div>
                </div>
                <div className="bg-[#F4F7FA] border border-[#D3DFEC] p-3">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#5C6F89]">
                    Input Simulation
                  </div>
                  <div className="text-sm font-bold text-[#111C2D] mt-0.5">
                    MCQ + TITA Keypad
                  </div>
                </div>
                <div className="bg-[#F4F7FA] border border-[#D3DFEC] p-3">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#5C6F89]">
                    Post-Mock Audit
                  </div>
                  <div className="text-sm font-bold text-[#111C2D] mt-0.5">
                    Set-Yield Telemetry
                  </div>
                </div>
              </div>
            </div>

            {/* Right 50%: Framed Aspirant Visual + 40-Min Sectional Allocation Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#F4F7FA] border border-[#D3DFEC] p-4 sm:p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                  {/* Framed Executive Aspirant Photograph */}
                  <div className="sm:col-span-5 bg-[#FFFFFF] border border-[#D3DFEC] flex flex-col justify-between overflow-hidden">
                    <div className="aspect-[4/4] sm:aspect-auto sm:h-full w-full bg-[#F4F7FA] overflow-hidden">
                      <img
                        src="/mba_exam_aspirant.png"
                        alt="Management entrance test aspirant practicing timed sectional CBT simulation"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="px-3 py-2.5 bg-[#111C2D] text-[#FFFFFF] border-t border-[#D3DFEC]">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#D3DFEC]">
                        CBT ENVIRONMENT
                      </div>
                      <div className="text-xs font-semibold mt-0.5">
                        Timed Caselet &amp; TITA Console
                      </div>
                    </div>
                  </div>

                  {/* Analytical 40-Min Sectional Allocation Card */}
                  <div className="sm:col-span-7 bg-[#FFFFFF] border border-[#D3DFEC] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#D3DFEC] pb-2.5 mb-3">
                        <div>
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#15437A]">
                            SECTIONAL ALLOCATION BRIEF
                          </div>
                          <div className="text-sm font-bold text-[#111C2D]">
                            120-Min Three-Block Lock
                          </div>
                        </div>
                        <span className="px-2 py-0.5 bg-[#111C2D] text-[#FFFFFF] text-[10px] font-mono uppercase">
                          NON-SWITCHABLE
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <div className="p-2.5 bg-[#F4F7FA] border border-[#D3DFEC]">
                          <div className="flex items-center justify-between text-xs font-bold text-[#111C2D]">
                            <span>01 · VARC</span>
                            <span className="font-mono text-[#15437A]">00:00 – 40:00</span>
                          </div>
                          <div className="text-[11px] text-[#42546E] mt-0.5">
                            RC Inference Clusters + Para-Summary &amp; TITA Jumbles
                          </div>
                        </div>

                        <div className="p-2.5 bg-[#F4F7FA] border border-[#D3DFEC]">
                          <div className="flex items-center justify-between text-xs font-bold text-[#111C2D]">
                            <span>02 · DILR</span>
                            <span className="font-mono text-[#15437A]">40:00 – 80:00</span>
                          </div>
                          <div className="text-[11px] text-[#42546E] mt-0.5">
                            4-Min Feasibility Scan + High-Yield Caselet Execution
                          </div>
                        </div>

                        <div className="p-2.5 bg-[#F4F7FA] border border-[#D3DFEC]">
                          <div className="flex items-center justify-between text-xs font-bold text-[#111C2D]">
                            <span>03 · QA</span>
                            <span className="font-mono text-[#15437A]">80:00 – 120:00</span>
                          </div>
                          <div className="text-[11px] text-[#42546E] mt-0.5">
                            Two-Round Sitter Sweep + Non-Negative TITA Entries
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-[#D3DFEC] flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#111C2D]">
                        <Keyboard className="w-3.5 h-3.5 text-[#15437A]" />
                        <span>MCQ (-1) · TITA (0 Penalty)</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[#15437A] font-semibold">
                        <Calculator className="w-3.5 h-3.5" />
                        <span>CBT Calc</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] border border-[#D3DFEC] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#42546E]">
                  <span className="font-mono font-semibold text-[#111C2D]">
                    MULTI-EXAM ENGINE:
                  </span>
                  <span>
                    CAT 3-Block Lock · XAT 5-Option + DM · NMAT Sectional Timers · SNAP 60-Min Sprint · CMAT 5-Domain CBT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MANAGEMENT ENTRANCE COMPARISON MATRIX TABLE */}
      <section id="exam-comparison" className="bg-[#F4F7FA] border-b border-[#D3DFEC] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#15437A]">
                EXAM ARCHITECTURE MATRIX
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111C2D] mt-1">
                Structural Differences Across CAT &amp; OMETs
              </h2>
            </div>
            <p className="text-sm text-[#42546E] max-w-md">
              A single generic mock template cannot prepare you for five divergent
              scoring protocols. Every ExamBoost series enforces exam-specific timers
              and penalty rules.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#D3DFEC] overflow-x-auto shadow-xs">
            <table className="w-full text-left border-collapse min-w-[860px]">
              <thead>
                <tr className="bg-[#111C2D] text-[#FFFFFF] text-xs font-mono uppercase tracking-wider">
                  <th className="py-3.5 px-4 border-r border-[#273852] w-[15%]">
                    Examination
                  </th>
                  <th className="py-3.5 px-4 border-r border-[#273852] w-[22%]">
                    Sectional Time Lock
                  </th>
                  <th className="py-3.5 px-4 border-r border-[#273852] w-[20%]">
                    TITA / Non-MCQ Rules
                  </th>
                  <th className="py-3.5 px-4 border-r border-[#273852] w-[20%]">
                    Decision Making / GK
                  </th>
                  <th className="py-3.5 px-4 w-[23%]">
                    Question Selection Strategy
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D3DFEC] text-sm">
                {EXAM_COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.exam}
                    className={idx % 2 === 0 ? "bg-[#FFFFFF]" : "bg-[#F4F7FA]"}
                  >
                    <td className="py-4 px-4 border-r border-[#D3DFEC] align-top">
                      <div className="font-mono font-extrabold text-[#15437A] text-base">
                        {row.exam}
                      </div>
                      <div className="text-xs text-[#5C6F89] mt-0.5">
                        {row.fullTitle}
                      </div>
                    </td>
                    <td className="py-4 px-4 border-r border-[#D3DFEC] text-[#111C2D] align-top leading-snug">
                      {row.sectionalLock}
                    </td>
                    <td className="py-4 px-4 border-r border-[#D3DFEC] text-[#42546E] align-top leading-snug">
                      {row.titaPresence}
                    </td>
                    <td className="py-4 px-4 border-r border-[#D3DFEC] text-[#42546E] align-top leading-snug">
                      {row.specialModule}
                    </td>
                    <td className="py-4 px-4 text-[#111C2D] font-medium align-top leading-snug">
                      {row.selectionStrategy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#42546E]">
            <span>
              All simulations operate inside a browser-based CBT runner with question
              palette state tracking.
            </span>
            <div className="flex items-center gap-4 font-semibold text-[#15437A]">
              <a href="#catalog" className="hover:underline">
                Jump to MBA Test Packages →
              </a>
              <Link href="/exams" className="hover:underline">
                View All Exam Categories →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE MBA TEST SERIES CATALOG */}
      <section id="catalog" className="bg-[#FFFFFF] border-b border-[#D3DFEC] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#D3DFEC]">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#15437A]">
                ONLINE TEST SERIES CATALOG
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111C2D] mt-1">
                MBA &amp; Management Entrance Test Packages
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F4F7FA] hover:bg-[#D3DFEC] text-[#111C2D] border border-[#D3DFEC] text-xs font-semibold transition-colors"
              >
                <span>Purchased Series Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {checkout.catalogError && (
            <div className="mt-6 p-4 bg-[#F4F7FA] border border-[#D3DFEC] text-sm text-[#111C2D]">
              <span className="font-mono font-bold text-[#15437A] mr-2">
                CATALOG SYNC NOTICE:
              </span>
              <span>{checkout.catalogError}</span>
            </div>
          )}

          {checkout.products.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {checkout.products.map((product) => {
                const meta = extractProductMeta(product);
                const owned = checkout.isOwned(product.id);

                return (
                  <div
                    key={product.id}
                    className="bg-[#FFFFFF] border border-[#D3DFEC] flex flex-col justify-between p-6 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D3DFEC]">
                        <span className="px-2.5 py-1 bg-[#F4F7FA] border border-[#D3DFEC] text-[11px] font-mono font-bold uppercase text-[#15437A]">
                          {meta.badgeLabel || "MBA CBT SERIES"}
                        </span>
                        {owned && (
                          <span className="px-2.5 py-1 bg-[#111C2D] text-[#FFFFFF] text-[11px] font-mono uppercase">
                            ENROLLED
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-extrabold text-[#111C2D] mt-4 leading-snug">
                        {product.title}
                      </h3>

                      {meta.subtitle && (
                        <p className="text-sm text-[#42546E] mt-2 leading-relaxed">
                          {meta.subtitle}
                        </p>
                      )}

                      {(meta.totalTestsLabel || meta.validityLabel) && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {meta.totalTestsLabel && (
                            <span className="px-2.5 py-1 bg-[#F4F7FA] border border-[#D3DFEC] text-xs font-mono font-semibold text-[#111C2D]">
                              {meta.totalTestsLabel}
                            </span>
                          )}
                          {meta.validityLabel && (
                            <span className="px-2.5 py-1 bg-[#F4F7FA] border border-[#D3DFEC] text-xs font-mono text-[#42546E]">
                              {meta.validityLabel}
                            </span>
                          )}
                        </div>
                      )}

                      {meta.features.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-[#D3DFEC] pt-4">
                          {meta.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs text-[#42546E]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#15437A] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#D3DFEC]">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <div className="text-[11px] font-mono uppercase text-[#5C6F89]">
                            Series Fee
                          </div>
                          <div className="flex items-baseline gap-2 mt-0.5">
                            <span className="text-2xl font-extrabold text-[#111C2D]">
                              {product.sellingPrice > 0
                                ? formatINR(product.sellingPrice)
                                : "Check Details"}
                            </span>
                            {meta.originalPrice && (
                              <span className="text-xs font-mono line-through text-[#5C6F89]">
                                {formatINR(meta.originalPrice)}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="text-xs font-semibold text-[#15437A] hover:text-[#111C2D] underline underline-offset-4"
                        >
                          Package Details
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="px-3 py-2.5 bg-[#F4F7FA] hover:bg-[#D3DFEC] text-[#111C2D] border border-[#D3DFEC] text-xs font-semibold transition-colors"
                        >
                          Inspect Syllabus
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            owned
                              ? checkout.goToDashboard()
                              : checkout.handleBuyNow(product)
                          }
                          className="px-3 py-2.5 bg-[#15437A] hover:bg-[#111C2D] text-[#FFFFFF] text-xs font-semibold transition-colors"
                        >
                          {owned ? "Open Dashboard" : "Enroll Now"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              <div className="p-4 bg-[#F4F7FA] border border-[#D3DFEC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono font-bold uppercase text-[#15437A]">
                    LIVE CATALOG STATUS • SERIES ARCHITECTURE BLUEPRINTS
                  </div>
                  <p className="text-sm text-[#42546E] mt-0.5">
                    No active MBA cycle SKU is currently published for instant
                    checkout. Review our structured management test series
                    blueprints below or check active packages across all categories.
                  </p>
                </div>
                <Link
                  href="/exams"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#15437A] hover:bg-[#111C2D] text-[#FFFFFF] text-xs font-semibold shrink-0 transition-colors"
                >
                  <span>Browse Active Catalogs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {MBA_BLUEPRINTS.map((bp) => (
                  <div
                    key={bp.code}
                    className="bg-[#FFFFFF] border border-[#D3DFEC] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D3DFEC]">
                        <span className="font-mono text-xs font-bold text-[#15437A]">
                          {bp.code}
                        </span>
                        <span className="px-2 py-0.5 bg-[#F4F7FA] border border-[#D3DFEC] text-[10px] font-mono uppercase text-[#42546E]">
                          Catalog Blueprint
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#111C2D] mt-4">
                        {bp.title}
                      </h3>
                      <div className="text-xs font-mono font-semibold text-[#15437A] mt-1.5">
                        {bp.focus}
                      </div>
                      <p className="text-sm text-[#42546E] mt-3 leading-relaxed">
                        {bp.summary}
                      </p>
                      <ul className="mt-4 pt-4 border-t border-[#D3DFEC] space-y-2">
                        {bp.pillars.map((pillar) => (
                          <li
                            key={pillar}
                            className="flex items-start gap-2 text-xs text-[#111C2D]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#15437A] shrink-0 mt-0.5" />
                            <span>{pillar}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#D3DFEC] flex items-center justify-between gap-2">
                      <a
                        href="#sectional-lab"
                        className="text-xs font-semibold text-[#15437A] hover:text-[#111C2D]"
                      >
                        Inspect Test Format →
                      </a>
                      <Link
                        href="/dashboard"
                        className="px-3 py-2 bg-[#F4F7FA] hover:bg-[#D3DFEC] border border-[#D3DFEC] text-xs font-semibold text-[#111C2D] transition-colors"
                      >
                        Student Dashboard
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE SECTIONAL ANALYSIS LAB */}
      <section id="sectional-lab" className="bg-[#F4F7FA] border-b border-[#D3DFEC] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#15437A]">
              INTERACTIVE SECTIONAL ANALYSIS LAB
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111C2D] mt-1">
              Test Construction &amp; Difficulty Calibration by Domain
            </h2>
            <p className="text-sm sm:text-base text-[#42546E] mt-2">
              Switch across core MBA evaluation pillars to inspect how questions are
              calibrated and which diagnostic indicators are computed after test
              submission.
            </p>
          </div>

          {/* Domain Switcher Tabs */}
          <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {(
              [
                ["varc", "VARC (RC & Para-Summary)"],
                ["dilr", "DILR (DI & Logical Caselets)"],
                ["qa", "QA (Arith · Alg · Geom · Mod)"],
                ["xat_dm", "XAT Decision Making"],
              ] as [SectionalLabKey, string][]
            ).map(([key, tabTitle]) => {
              const isSelected = activeLabTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveLabTab(key)}
                  className={`text-left px-4 py-3.5 border text-xs sm:text-sm font-bold transition-colors ${
                    isSelected
                      ? "bg-[#15437A] text-[#FFFFFF] border-[#15437A]"
                      : "bg-[#FFFFFF] text-[#111C2D] border-[#D3DFEC] hover:bg-[#EBF1F7]"
                  }`}
                >
                  <div
                    className={`text-[10px] font-mono uppercase mb-0.5 ${
                      isSelected ? "text-[#D3DFEC]" : "text-[#15437A]"
                    }`}
                  >
                    {SECTIONAL_LAB_DATA[key].code}
                  </div>
                  <div>{tabTitle}</div>
                </button>
              );
            })}
          </div>

          {/* Active Briefing Panel */}
          <div className="mt-6 bg-[#FFFFFF] border border-[#D3DFEC] p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 border-b border-[#D3DFEC]">
              <div>
                <div className="text-xs font-mono font-bold text-[#15437A]">
                  {currentLab.code} • SPECIFICATION BRIEF
                </div>
                <h3 className="text-xl font-extrabold text-[#111C2D] mt-1">
                  {currentLab.fullHeading}
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F4F7FA] border border-[#D3DFEC] text-xs font-mono font-semibold text-[#111C2D] self-start lg:self-auto">
                <Sliders className="w-3.5 h-3.5 text-[#15437A]" />
                <span>{currentLab.formatTag}</span>
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#42546E] mt-5 leading-relaxed">
              {currentLab.overview}
            </p>

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Question Composition + Difficulty Calibration */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#111C2D] mb-3">
                    Question Composition &amp; Typology
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {currentLab.questionMix.map((item) => (
                      <div
                        key={item.label}
                        className="p-4 bg-[#F4F7FA] border border-[#D3DFEC]"
                      >
                        <div className="text-sm font-bold text-[#111C2D]">
                          {item.label}
                        </div>
                        <p className="text-xs text-[#42546E] mt-1.5 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#111C2D] mb-3">
                    3-Stage Difficulty Calibration
                  </h4>
                  <div className="space-y-2.5">
                    {currentLab.calibrationTiers.map((cal, idx) => (
                      <div
                        key={cal.tier}
                        className="p-3.5 bg-[#FFFFFF] border border-[#D3DFEC] flex items-start gap-3"
                      >
                        <span className="px-2 py-0.5 bg-[#111C2D] text-[#FFFFFF] text-[11px] font-mono font-bold shrink-0">
                          L{idx + 1}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-[#111C2D]">
                            {cal.tier}
                          </div>
                          <div className="text-xs text-[#42546E] mt-0.5">
                            {cal.spec}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Post-Test Telemetry Indicators */}
              <div className="lg:col-span-5 bg-[#F4F7FA] border border-[#D3DFEC] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#15437A] pb-3 border-b border-[#D3DFEC]">
                    <BarChart2 className="w-4 h-4" />
                    <span>Post-Test Diagnostic Telemetry</span>
                  </div>
                  <div className="mt-4 space-y-4">
                    {currentLab.telemetryMetrics.map((tm) => (
                      <div
                        key={tm.metric}
                        className="bg-[#FFFFFF] border border-[#D3DFEC] p-3.5"
                      >
                        <div className="text-xs font-bold text-[#111C2D]">
                          {tm.metric}
                        </div>
                        <p className="text-xs text-[#42546E] mt-1 leading-relaxed">
                          {tm.purpose}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#D3DFEC] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#5C6F89]">
                    Written Logical Keys Included
                  </span>
                  <a
                    href="#catalog"
                    className="text-xs font-bold text-[#15437A] hover:text-[#111C2D]"
                  >
                    Select Series →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: DILR SET-SELECTION & TIME-TRAP ANALYTICS VISUALIZATION */}
      <section className="bg-[#FFFFFF] border-b border-[#D3DFEC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Cols: Solid Bar/Matrix Visualization */}
            <div className="lg:col-span-7 bg-[#F4F7FA] border border-[#D3DFEC] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D3DFEC]">
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#15437A]">
                    SAMPLE POST-MOCK DIAGNOSTIC VIEW • 40.0 MIN BUDGET
                  </div>
                  <h3 className="text-lg font-extrabold text-[#111C2D] mt-0.5">
                    DILR Set-Selection &amp; Sunk-Time Decomposition
                  </h3>
                </div>
                <span className="px-2.5 py-1 bg-[#FFFFFF] border border-[#D3DFEC] text-[11px] font-mono font-semibold text-[#111C2D]">
                  Illustrative Telemetry Model
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {DILR_ANALYTICS_ROWS.map((row) => (
                  <div
                    key={row.setLabel}
                    className="bg-[#FFFFFF] border border-[#D3DFEC] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#111C2D]">
                        {row.setLabel}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className="px-2 py-0.5 text-[10px] font-mono uppercase text-[#FFFFFF]"
                          style={{ backgroundColor: row.barColor }}
                        >
                          {row.classification}
                        </span>
                        <span className="font-mono font-bold text-[#111C2D]">
                          {row.netOutcome}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#5C6F89] mb-1">
                        <span>Dwell Time: {row.timeSpentMin.toFixed(1)} mins</span>
                        <span>Attempted: {row.attempted}</span>
                      </div>
                      <div className="w-full h-3 bg-[#F4F7FA] border border-[#D3DFEC]">
                        <div
                          className="h-full"
                          style={{
                            width: `${row.widthPercent}%`,
                            backgroundColor: row.barColor,
                          }}
                        />
                      </div>
                    </div>

                    <p className="text-xs text-[#42546E] mt-2.5">
                      {row.auditNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Executive Narrative + TITA vs MCQ Accuracy Matrix */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#15437A]">
                  SET-SELECTION &amp; PENALTY DISCIPLINE
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111C2D] mt-1">
                  Why Set Abandonment Timing Decides Management Percentiles
                </h2>
                <p className="text-sm text-[#42546E] mt-3 leading-relaxed">
                  In sectional-locked management exams, losing 13 minutes on an
                  unsolvable multi-case DILR puzzle destroys two solvable sets
                  waiting later in the palette. ExamBoost logs timestamped set
                  transitions and splits MCQ penalties from risk-free TITA entries.
                </p>
              </div>

              <div className="bg-[#FFFFFF] border border-[#D3DFEC]">
                <div className="px-4 py-3 bg-[#111C2D] text-[#FFFFFF] text-xs font-mono font-bold uppercase tracking-wider">
                  TITA vs MCQ Penalty Separation Audit
                </div>
                <div className="divide-y divide-[#D3DFEC] text-xs">
                  <div className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#111C2D]">
                        MCQ Attempt Discipline (-1 / -0.25 Penalty)
                      </div>
                      <div className="text-[#42546E] mt-1">
                        Flags speculative two-option guesses that erode hard-earned
                        solved caselet marks.
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-[#F4F7FA] border border-[#D3DFEC] font-mono font-bold text-[#111C2D] shrink-0">
                      STRICT
                    </span>
                  </div>
                  <div className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#111C2D]">
                        TITA Numeric Keypad Audit (0 Negative)
                      </div>
                      <div className="text-[#42546E] mt-1">
                        Tracks unattempted TITA items left blank despite carrying
                        zero negative marking risk.
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-[#F4F7FA] border border-[#D3DFEC] font-mono font-bold text-[#15437A] shrink-0">
                      ZERO RISK
                    </span>
                  </div>
                  <div className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#111C2D]">
                        6-Minute Abort Threshold Alert
                      </div>
                      <div className="text-[#42546E] mt-1">
                        Identifies any caselet or QA problem where dwell exceeded 6
                        minutes without locking an answer.
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-[#F4F7FA] border border-[#D3DFEC] font-mono font-bold text-[#15437A] shrink-0">
                      FLAGGED
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: ON-SCREEN CBT CALCULATOR, TITA VIRTUAL KEYPAD & SECTIONAL LOCK FIDELITY */}
      <section className="bg-[#F4F7FA] border-b border-[#D3DFEC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#15437A]">
              EXAM INTERFACE FIDELITY
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111C2D] mt-1">
              Authentic CBT Hardware &amp; Lock Constraints
            </h2>
            <p className="text-sm sm:text-base text-[#42546E] mt-2">
              Practicing on mobile-style quiz cards creates false speed habits. Our
              desktop-grade CBT workspace enforces the exact mechanical friction of
              management test centers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Panel 1: On-Screen CBT Calculator */}
            <div className="bg-[#FFFFFF] border border-[#D3DFEC] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#D3DFEC]">
                  <span className="text-xs font-mono font-bold text-[#15437A]">
                    MODULE 01
                  </span>
                  <Calculator className="w-4 h-4 text-[#15437A]" />
                </div>
                <h3 className="text-lg font-extrabold text-[#111C2D] mt-4">
                  On-Screen Non-Scientific Calculator
                </h3>
                <p className="text-sm text-[#42546E] mt-2 leading-relaxed">
                  Replicates the restricted mouse-click arithmetic utility provided
                  in CAT without trigonometric, logarithmic, or keyboard-shortcut
                  cheats—training you to reserve clicks only for awkward DI ratios.
                </p>
              </div>

              <div className="mt-6 bg-[#F4F7FA] border border-[#D3DFEC] p-3.5">
                <div className="bg-[#FFFFFF] border border-[#D3DFEC] px-3 py-1.5 text-right font-mono text-sm font-bold text-[#111C2D] mb-2.5">
                  14820 / 38 = 390
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-xs font-bold">
                  {["MC", "MR", "MS", "M+", "7", "8", "9", "/", "4", "5", "6", "*"].map(
                    (btn) => (
                      <div
                        key={btn}
                        className="py-1.5 bg-[#FFFFFF] border border-[#D3DFEC] text-[#111C2D]"
                      >
                        {btn}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Panel 2: TITA Virtual Numeric Keypad */}
            <div className="bg-[#FFFFFF] border border-[#D3DFEC] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#D3DFEC]">
                  <span className="text-xs font-mono font-bold text-[#15437A]">
                    MODULE 02
                  </span>
                  <Keyboard className="w-4 h-4 text-[#15437A]" />
                </div>
                <h3 className="text-lg font-extrabold text-[#111C2D] mt-4">
                  Mouse-Only TITA Virtual Keypad
                </h3>
                <p className="text-sm text-[#42546E] mt-2 leading-relaxed">
                  Physical keyboard entry is disabled on Type-In-The-Answer items.
                  Practice entering 4-digit Para-Jumble sequences, negative
                  integers, and decimal QA values under final-minute clock pressure.
                </p>
              </div>

              <div className="mt-6 bg-[#F4F7FA] border border-[#D3DFEC] p-3.5">
                <div className="bg-[#FFFFFF] border border-[#D3DFEC] px-3 py-1.5 font-mono text-sm font-bold text-[#15437A] mb-2.5 flex items-center justify-between">
                  <span>INPUT: 3142</span>
                  <span className="text-[10px] text-[#5C6F89]">KEYPAD ONLY</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-xs font-bold">
                  {["1", "2", "3", "4", "5", "6", "Backspace", "Clear All", "- / ."].map(
                    (key) => (
                      <div
                        key={key}
                        className="py-1.5 bg-[#FFFFFF] border border-[#D3DFEC] text-[#111C2D]"
                      >
                        {key}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Panel 3: Sectional Lock & Palette Fidelity */}
            <div className="bg-[#FFFFFF] border border-[#D3DFEC] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#D3DFEC]">
                  <span className="text-xs font-mono font-bold text-[#15437A]">
                    MODULE 03
                  </span>
                  <Lock className="w-4 h-4 text-[#15437A]" />
                </div>
                <h3 className="text-lg font-extrabold text-[#111C2D] mt-4">
                  Sectional Auto-Lock &amp; Palette States
                </h3>
                <p className="text-sm text-[#42546E] mt-2 leading-relaxed">
                  Enforces strict sectional transition boundaries, Question Paper
                  full-list view for upfront DILR/QA scanning, and authentic
                  Answered &amp; Marked-for-Review evaluation logic.
                </p>
              </div>

              <div className="mt-6 bg-[#F4F7FA] border border-[#D3DFEC] p-3.5 space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between bg-[#FFFFFF] border border-[#D3DFEC] px-3 py-2">
                  <span className="font-bold text-[#111C2D]">VARC [LOCKED]</span>
                  <span className="text-[#5C6F89]">Submitted 40:00</span>
                </div>
                <div className="flex items-center justify-between bg-[#15437A] text-[#FFFFFF] px-3 py-2">
                  <span className="font-bold">DILR [ACTIVE]</span>
                  <span>18:42 Remaining</span>
                </div>
                <div className="flex items-center justify-between bg-[#FFFFFF] border border-[#D3DFEC] px-3 py-2">
                  <span className="font-bold text-[#5C6F89]">QA [QUEUED]</span>
                  <span className="text-[#5C6F89]">40:00 Locked</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: MBA ENTRANCE FAQ ACCORDION + EXECUTIVE CLOSING STRIP */}
      <section id="faq" className="bg-[#FFFFFF] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#15437A]">
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111C2D] mt-1">
              MBA Online Test Series Specifications
            </h2>
          </div>

          <div className="mt-8 border-t border-[#D3DFEC] divide-y divide-[#D3DFEC]">
            {MBA_FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left py-2"
                  >
                    <span className="text-base font-bold text-[#111C2D]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#15437A] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-sm text-[#42546E] leading-relaxed pt-2 pb-1 pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Combined Solid #111C2D / #15437A Executive Closing Strip */}
          <div className="mt-12 bg-[#111C2D] border border-[#111C2D] p-7 sm:p-10 text-[#FFFFFF]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-block px-2.5 py-1 bg-[#15437A] text-[#FFFFFF] text-[11px] font-mono font-bold uppercase tracking-wider">
                  MANAGEMENT ENTRANCE CBT SUITE
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Train Under Real 40-Minute Sectional Locks Before Exam Day.
                </h3>
                <p className="text-sm text-[#D3DFEC] leading-relaxed">
                  Select an active MBA test series package or log into your student
                  dashboard to launch timed CAT, XAT, NMAT, SNAP, and CMAT mock
                  examinations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#15437A] hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#111C2D] text-sm font-bold transition-colors"
                >
                  <span>View MBA Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center px-5 py-3.5 bg-[#111C2D] hover:bg-[#1B2A42] text-[#FFFFFF] border border-[#D3DFEC] text-sm font-semibold transition-colors"
                >
                  Student Dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CategoryCheckoutShell controller={checkout} />
    </div>
  );
}
