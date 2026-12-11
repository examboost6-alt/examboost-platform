"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Atom,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Gauge,
  Languages,
  ShieldCheck,
  TrainFront,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "../components/useCategoryCatalogCheckout";

interface RailwaysClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError: string | null;
}

const CBT_PIPELINE_STAGES = [
  {
    stageNo: "STAGE 01",
    title: "CBT-1 Screening",
    cadreScope: "NTPC (100 Qs / 90m) • ALP (75 Qs / 60m) • Group-D Single CBT",
    detail:
      "High-volume multi-shift screening stage testing NCERT Class 10 General Science, Arithmetic speed, and General Intelligence under a strict -1/3rd penalty.",
    gateRule: "Shortlists candidates in zone-wise ratio for Stage-02 Merit",
  },
  {
    stageNo: "STAGE 02",
    title: "CBT-2 Merit",
    cadreScope: "NTPC (120 Qs / 90m) • ALP Part-A (100 Qs) + Part-B Trade (75 Qs)",
    detail:
      "Elevated question density (45 seconds per item in NTPC CBT-2) and Basic Science & Engineering calculations plus mandatory qualifying technical trade paper in ALP.",
    gateRule: "Primary written merit determinant for final panel",
  },
  {
    stageNo: "STAGE 03",
    title: "CBAT / Skill Readiness",
    cadreScope: "Station Master & ALP Psycho Battery • Clerical Typing Skill",
    detail:
      "Post-CBT aptitude readiness requiring fast visual scanning, spatial accuracy, and zero-panic decision discipline built through timed objective conditioning.",
    gateRule: "Mandatory qualifying benchmark for safety & clerical posts",
  },
];

const RRB_RECRUITMENT_PANELS = [
  {
    code: "CEN NTPC • STAGE I",
    title: "RRB NTPC CBT-1",
    spec: "100 Questions • 90 Minutes • -1/3 Negative",
    breakdown: "General Awareness (40) • Mathematics (30) • Reasoning (30)",
    summary:
      "Common screening CBT across Graduate and Undergraduate Non-Technical Popular Categories with shift-normalized zone cutoffs.",
    href: "/exams/railways/rrb-ntpc-cbt-1",
  },
  {
    code: "CEN NTPC • STAGE II",
    title: "RRB NTPC CBT-2",
    spec: "120 Questions • 90 Minutes • -1/3 Negative",
    breakdown: "General Awareness (50) • Mathematics (35) • Reasoning (35)",
    summary:
      "High-density 120-question merit stage for Pay Levels 2, 3, 5, and 6 demanding 45-second per-question stamina.",
    href: "/exams/railways/rrb-ntpc-cbt-2",
  },
  {
    code: "CEN 01 • LOCO RUNNING",
    title: "RRB ALP (Assistant Loco Pilot)",
    spec: "CBT-1 (75 Qs / 60m) + CBT-2 Part-A & Part-B",
    breakdown: "Maths, Reasoning, NCERT Science, Basic Science & Engineering",
    summary:
      "Covers CBT-1 screening, CBT-2 Part-A merit modules (Engineering Drawing, Units, Levers, Electricity), and qualifying Part-B trade readiness.",
    href: "/exams/railways/rrb-alp",
  },
  {
    code: "CEN RRC • LEVEL-1",
    title: "RRB Group D (Level-1)",
    spec: "100 Questions • 90 Minutes • -1/3 Negative",
    breakdown: "Gen Science (25) • Maths (25) • Reasoning (30) • GA/CA (20)",
    summary:
      "Dedicated 25-question NCERT Class 10 Physics, Chemistry, and Life Science numerical & conceptual CBT simulations.",
    href: "/exams/railways/rrb-group-d",
  },
];

const FALLBACK_RRB_PACKAGES = [
  {
    tag: "NTPC DUAL-STAGE ARCHITECTURE",
    title: "RRB NTPC CBT-1 (100 Qs) & CBT-2 (120 Qs) Complete Track",
    desc: "Structured 90-minute CBT simulations separately calibrated for CBT-1 zone screening and CBT-2 high-density Pay Level merit papers.",
    spec: "90-Min Timer • +1.00 / -0.33 Marking • EN / हिन्दी",
    primaryHref: "/exams/railways/rrb-ntpc-cbt-1",
    primaryLabel: "NTPC CBT-1 Hub",
    secondaryHref: "/exams/railways/rrb-ntpc-cbt-2",
    secondaryLabel: "NTPC CBT-2 Hub",
  },
  {
    tag: "TECHNICAL & LEVEL-1 ARCHITECTURE",
    title: "RRB ALP Stage I & II + RRC Group D NCERT Science Track",
    desc: "Targeted computer-based test series emphasizing Basic Science & Engineering numericals, NCERT Class 9–10 Science, and 1/3rd penalty control.",
    spec: "ALP 60m/90m + Group-D 90m • Step Text Solutions",
    primaryHref: "/exams/railways/rrb-alp",
    primaryLabel: "RRB ALP Hub",
    secondaryHref: "/exams/railways/rrb-group-d",
    secondaryLabel: "RRB Group D Hub",
  },
];

type CadreTabId = "ntpc" | "alp" | "groupd";

const CADRE_SYLLABUS: Record<
  CadreTabId,
  {
    label: string;
    examFormat: string;
    totalSpec: string;
    modules: Array<{
      subject: string;
      weight: string;
      topics: string;
    }>;
  }
> = {
  ntpc: {
    label: "RRB NTPC",
    examFormat: "CBT-1 (100 Qs / 90m) & CBT-2 (120 Qs / 90m)",
    totalSpec: "Negative Marking: 1/3rd (0.33 Marks) Deducted Per Incorrect Option",
    modules: [
      {
        subject: "Mathematics",
        weight: "CBT-1: 30 Qs | CBT-2: 35 Qs",
        topics:
          "Number System, Decimals & Fractions, LCM/HCF, Ratio & Proportions, Percentage, Mensuration, Time & Work, Simple & Compound Interest, Elementary Algebra, Geometry, Trigonometry, and Elementary Statistics (Mean/Median/Mode).",
      },
      {
        subject: "General Intelligence & Reasoning",
        weight: "CBT-1: 30 Qs | CBT-2: 35 Qs",
        topics:
          "Analogies, Alphabetical & Number Series, Coding-Decoding, Mathematical Operations, Venn Diagrams, Syllogism, Statement-Conclusion & Courses of Action, Data Sufficiency, and Analytical Seating.",
      },
      {
        subject: "General Science (NCERT Class 10 Standard)",
        weight: "Embedded High-Yield Share Inside GA",
        topics:
          "Everyday Physics (Optics, Motion, Current Electricity), Chemistry (Acids/Bases/Salts, Metals & Non-Metals, Periodic Table), and Life Sciences (Human Organ Systems, Nutrition, Plant Classification).",
      },
      {
        subject: "General Awareness & Railway Static GK",
        weight: "CBT-1: 40 Qs | CBT-2: 50 Qs (Including Science)",
        topics:
          "Indian Railways History & Zones, Indian Polity & Constitution, Geography, Monuments, Space & Nuclear Programs of India, UN Organizations, and National Current Events.",
      },
    ],
  },
  alp: {
    label: "RRB ALP",
    examFormat: "CBT-1 (75 Qs / 60m) -> CBT-2 Part-A (100 Qs / 90m) + Part-B (75 Qs / 60m)",
    totalSpec: "CBT-2 Merit Computed From Part-A + Mandatory 35% Qualifying Gate in Part-B Trade",
    modules: [
      {
        subject: "Basic Science & Engineering (CBT-2 Part-A Core)",
        weight: "CBT-2 Part-A Integrated Merit Block",
        topics:
          "Engineering Drawing (Projections, Views, Lines, Geometric Figures), Units & Measurements, Mass Weight & Density, Work Power & Energy, Speed & Velocity, Heat & Temperature, Basic Electricity, Levers & Simple Machines, Occupational Safety, and IT Literacy.",
      },
      {
        subject: "NCERT General Science (CBT-1 Focus)",
        weight: "CBT-1: 20 Questions",
        topics:
          "Class 9 & 10 Physics numericals (Mirror/Lens formula, Ohm's Law, Power-Wattage), Chemical Equations, Carbon Compounds, Heredity, and Biological Processes.",
      },
      {
        subject: "Mathematics",
        weight: "CBT-1: 20 Qs | CBT-2 Part-A: 25 Qs",
        topics:
          "BODMAS, Pipe & Cistern, Time & Distance (Train Crossing & Relative Speed), Age Calculations, Calendar & Clock, Square Root, and Trigonometric Ratios.",
      },
      {
        subject: "General Intelligence & Reasoning",
        weight: "CBT-1: 25 Qs | CBT-2 Part-A: 25 Qs",
        topics:
          "Arguments & Assumptions, Directions, Similarities & Differences, Jumbling, Coded Relationships, and Visual Pattern Series.",
      },
    ],
  },
  groupd: {
    label: "RRB Group D",
    examFormat: "Single-Stage Level-1 CBT (100 Questions / 90 Minutes)",
    totalSpec: "25% of Entire Paper Dedicated Exclusively to NCERT Class 10 General Science",
    modules: [
      {
        subject: "General Science (Standalone 25-Mark Section)",
        weight: "25 Questions • 25 Marks",
        topics:
          "Strict CBSE/NCERT Class 10 syllabus: Force & Laws of Motion, Gravitation, Work & Energy, Sound, Light Reflection/Refraction, Magnetic Effects of Current, Chemical Reactions, Periodic Classification, and Life Processes.",
      },
      {
        subject: "General Intelligence & Reasoning",
        weight: "30 Questions • 30 Marks (Highest Weight)",
        topics:
          "Number/Alphabet Series, Venn Diagrams, Syllogisms, Linear & Circular Seating, Statement-Conclusion, Clock/Calendar, and Non-Verbal Mirror/Figure Counting.",
      },
      {
        subject: "Mathematics",
        weight: "25 Questions • 25 Marks",
        topics:
          "Number System, Fractions, Profit & Loss, Ratio, Mensuration 2D/3D formulas, Time & Work, Speed-Time-Distance, and Mean/Variance basics.",
      },
      {
        subject: "General Awareness & Current Affairs",
        weight: "20 Questions • 20 Marks",
        topics:
          "Science & Technology, Sports, Culture, Personalities, Economics, Politics, and Recent Union Government & Railway Developments.",
      },
    ],
  },
};

const PENALTY_SCENARIOS = [
  {
    id: "precision",
    label: "Scenario A: Disciplined Precision",
    attempted: 82,
    correct: 76,
    wrong: 6,
    penaltyLost: 2.0,
    netScore: 74.0,
    accuracy: "92.7%",
    note: "Skipping 18 uncertain items limits 1/3rd deduction to -2.00 marks and boosts shift-normalized percentile.",
  },
  {
    id: "moderate",
    label: "Scenario B: Unfiltered 50-50 Guessing",
    attempted: 91,
    correct: 76,
    wrong: 15,
    penaltyLost: 5.0,
    netScore: 71.0,
    accuracy: "83.5%",
    note: "9 extra speculative guesses add zero correct answers and wipe out 3.00 net raw marks.",
  },
  {
    id: "overattempt",
    label: "Scenario C: Blind 100-Attempt Sweep",
    attempted: 100,
    correct: 76,
    wrong: 24,
    penaltyLost: 8.0,
    netScore: 68.0,
    accuracy: "76.0%",
    note: "Same 76 correct answers drop 6.00 raw marks below Scenario A purely due to RRB's 0.333 penalty rule.",
  },
];

const RAILWAYS_FAQS = [
  {
    q: "How does RRB's 1/3rd negative marking differ from SSC or Banking exams?",
    a: "Most banking exams deduct 1/4th (0.25) per wrong answer, whereas RRB CBT-1 and CBT-2 deduct a harsher 1/3rd (0.333) of a mark for every wrong response. Three wrong guesses cancel an entire correct mark, making accuracy telemetry essential.",
  },
  {
    q: "Are RRB NTPC CBT-1 and CBT-2 available as separate dedicated tracks?",
    a: "Yes. Because NTPC CBT-1 tests 100 questions in 90 minutes while NTPC CBT-2 increases density to 120 questions in the same 90-minute window, both stages have dedicated sub-routes and distinct mock blueprints.",
  },
  {
    q: "How are General Science and ALP Basic Science & Engineering questions framed?",
    a: "General Science sets follow Class 9 and Class 10 NCERT Physics, Chemistry, and Life Science concepts and numericals, while ALP CBT-2 mocks incorporate Engineering Drawing, Units, Levers, Work-Power-Energy, and Basic Electricity.",
  },
  {
    q: "Can I switch between English and Hindi during RRB mock tests?",
    a: "Yes. Every RRB mock test runs in a bilingual CBT player where you can switch individual questions and options between English and हिन्दी at any point during the 60-minute or 90-minute countdown.",
  },
  {
    q: "What post-test analysis do I receive after submitting a Railways CBT mock?",
    a: "Immediately upon submission, you receive your net raw score after 1/3rd negative deductions, section-wise accuracy percentages, question-level time logs, and detailed written step-by-step text solutions.",
  },
];

function readProductMeta(product: CatalogSeriesProduct) {
  const raw = product as unknown as Record<string, unknown>;
  const mrp =
    typeof raw.mrp === "number"
      ? raw.mrp
      : typeof raw.originalPrice === "number"
        ? raw.originalPrice
        : null;
  const totalTests =
    typeof raw.totalTests === "number"
      ? raw.totalTests
      : typeof raw.testsCount === "number"
        ? raw.testsCount
        : typeof raw.testCount === "number"
          ? raw.testCount
          : null;
  const validity =
    typeof raw.validityLabel === "string"
      ? raw.validityLabel
      : typeof raw.validity === "string"
        ? raw.validity
        : typeof raw.validityDays === "number"
          ? `${raw.validityDays} Days Validity`
          : null;
  const subtitle =
    typeof raw.subtitle === "string"
      ? raw.subtitle
      : typeof raw.description === "string"
        ? raw.description
        : null;
  const features = Array.isArray(raw.features)
    ? raw.features.filter((item): item is string => typeof item === "string")
    : Array.isArray(raw.highlights)
      ? raw.highlights.filter(
          (item): item is string => typeof item === "string"
        )
      : [];

  return { mrp, totalTests, validity, subtitle, features };
}

export default function RailwaysClient({
  initialProducts,
  initialError,
}: RailwaysClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "railways",
    routePath: "/exams/railways",
    accentColor: "#C2491D",
    initialProducts,
    initialError,
  });

  const [activeCadre, setActiveCadre] = useState<CadreTabId>("ntpc");
  const [selectedScenarioId, setSelectedScenarioId] =
    useState<string>("precision");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentCadre = CADRE_SYLLABUS[activeCadre];
  const activeScenario =
    PENALTY_SCENARIOS.find((s) => s.id === selectedScenarioId) ??
    PENALTY_SCENARIOS[0];

  return (
    <div className="min-h-screen bg-[#FFFFFF] pt-20 text-[#1E2229] font-sans antialiased selection:bg-[#C2491D] selection:text-[#FFFFFF]">
      {/* SECTION 1: HERO — FULL-WIDTH INDUSTRIAL EDITORIAL HEADER + HORIZONTAL 3-STAGE CBT PIPELINE BLOCK */}
      <section className="w-full bg-[#F7F5F2] border-b-2 border-[#1E2229]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          {/* Editorial Industrial Header */}
          <div className="border-b border-[#E3DCD4] pb-10 mb-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#1E2229] text-[#FFFFFF] text-xs font-bold uppercase tracking-widest">
                <TrainFront className="w-4 h-4 text-[#C2491D]" />
                <span>Railway Recruitment Boards • CEN Online CBT Series</span>
              </div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E2229]/75 px-3 py-1 bg-[#FFFFFF] border border-[#E3DCD4]">
                Standard Rule: +1.00 Correct | -0.333 (1/3rd) Penalty
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-black text-[#1E2229] uppercase tracking-tight leading-[1.06]">
                  Multi-Stage CBT Simulation for{" "}
                  <span className="text-[#C2491D]">
                    RRB NTPC, ALP &amp; Group-D.
                  </span>
                </h1>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm sm:text-base text-[#1E2229]/80 leading-relaxed mb-6">
                  Engineered for 90-minute Railway examination endurance,
                  NCERT Class 9–10 General Science numerical precision, and
                  strict 1/3rd negative-marking control.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => checkout.scrollToSection("catalog")}
                    className="px-6 py-3.5 bg-[#C2491D] hover:bg-[#1E2229] text-[#FFFFFF] font-extrabold text-xs uppercase tracking-widest border border-[#C2491D] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Explore RRB Test Series</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => checkout.scrollToSection("rrb-exams")}
                    className="px-6 py-3.5 bg-[#1E2229] hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#1E2229] font-extrabold text-xs uppercase tracking-widest border border-[#1E2229] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>View RRB Cadres</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal 3-Stage CBT Pipeline Block */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E2229]">
                RRB Recruitment Examination Pipeline
              </span>
              <span className="text-xs font-bold text-[#C2491D]">
                Stage-Gated CBT Architecture
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 border-2 border-[#1E2229] bg-[#FFFFFF]">
              {CBT_PIPELINE_STAGES.map((stage, idx) => (
                <div
                  key={stage.stageNo}
                  className={`p-6 flex flex-col justify-between ${
                    idx < 2
                      ? "border-b-2 lg:border-b-0 lg:border-r-2 border-[#1E2229]"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 bg-[#C2491D] text-[#FFFFFF] text-xs font-mono font-extrabold tracking-wider">
                        {stage.stageNo}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-[#1E2229]/60">
                        0{idx + 1} / 03
                      </span>
                    </div>

                    <h2 className="text-xl font-black text-[#1E2229] uppercase tracking-tight mb-1.5">
                      {stage.title}
                    </h2>
                    <p className="text-xs font-bold text-[#C2491D] mb-3">
                      {stage.cadreScope}
                    </p>
                    <p className="text-xs text-[#1E2229]/80 leading-relaxed mb-5">
                      {stage.detail}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E3DCD4] text-[11px] font-bold uppercase tracking-wider text-[#1E2229]">
                    Gate: {stage.gateRule}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STRUCTURED RRB RECRUITMENT PANELS */}
      <section
        id="rrb-exams"
        className="w-full bg-[#FFFFFF] border-b border-[#E3DCD4] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C2491D] mb-2">
                Verified Examination Directories
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1E2229] uppercase tracking-tight">
                RRB Cadre &amp; Stage-Specific Test Panels
              </h2>
            </div>
            <p className="text-sm text-[#1E2229]/80 max-w-md">
              Open any RRB stage panel below to inspect dedicated test series,
              question distributions, and CBT timing parameters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RRB_RECRUITMENT_PANELS.map((panel) => (
              <Link
                key={panel.href}
                href={panel.href}
                className="group bg-[#F7F5F2] border-2 border-[#E3DCD4] hover:border-[#1E2229] p-6 sm:p-7 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E3DCD4]">
                    <span className="text-xs font-mono font-extrabold text-[#C2491D] uppercase tracking-wider">
                      {panel.code}
                    </span>
                    <span className="px-2.5 py-1 bg-[#FFFFFF] border border-[#E3DCD4] text-[11px] font-bold text-[#1E2229]">
                      {panel.spec}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-[#1E2229] uppercase tracking-tight mb-2 group-hover:text-[#C2491D] transition-colors">
                    {panel.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#1E2229]/80 leading-relaxed mb-4">
                    {panel.summary}
                  </p>

                  <div className="px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DCD4] text-xs font-bold text-[#1E2229] mb-6">
                    Distribution: {panel.breakdown}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E3DCD4]">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E2229] group-hover:text-[#C2491D]">
                    Enter {panel.title} Hub
                  </span>
                  <span className="w-8 h-8 bg-[#1E2229] group-hover:bg-[#C2491D] text-[#FFFFFF] flex items-center justify-center transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE RAILWAYS TEST SERIES CATALOG */}
      <section
        id="catalog"
        className="w-full bg-[#F7F5F2] border-b border-[#E3DCD4] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#C2491D] mb-2">
                Online CBT Enrollment
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1E2229] uppercase tracking-tight">
                Railways RRB Test Series Catalog
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/exams"
                className="px-3.5 py-2 bg-[#FFFFFF] border border-[#E3DCD4] hover:border-[#1E2229] text-xs font-bold uppercase tracking-wider text-[#1E2229] transition-colors"
              >
                All Exams
              </Link>
              <Link
                href="/dashboard"
                className="px-3.5 py-2 bg-[#FFFFFF] border border-[#E3DCD4] hover:border-[#C2491D] text-xs font-bold uppercase tracking-wider text-[#C2491D] transition-colors"
              >
                Dashboard
              </Link>
            </div>
          </div>

          {checkout.catalogError && (
            <div className="mb-6 p-4 bg-[#FFFFFF] border border-[#E3DCD4] text-xs font-semibold text-[#1E2229]">
              Catalog feed notice: {checkout.catalogError}. Browse verified RRB
              stage directories below.
            </div>
          )}

          {checkout.products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {checkout.products.map((product) => {
                const owned = checkout.isOwned(product.id);
                const meta = readProductMeta(product);

                return (
                  <div
                    key={product.id}
                    className="bg-[#FFFFFF] border-2 border-[#E3DCD4] hover:border-[#1E2229] flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="bg-[#1E2229] text-[#FFFFFF] px-5 py-3 flex items-center justify-between">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-widest">
                          RRB CBT SERIES
                        </span>
                        {owned && (
                          <span className="px-2 py-0.5 bg-[#C2491D] text-[#FFFFFF] text-[10px] font-bold uppercase">
                            Active
                          </span>
                        )}
                      </div>

                      <div className="p-6">
                        <h3 className="text-lg font-extrabold text-[#1E2229] leading-snug mb-2">
                          {product.title}
                        </h3>

                        {meta.subtitle && (
                          <p className="text-xs text-[#1E2229]/80 leading-relaxed mb-4">
                            {meta.subtitle}
                          </p>
                        )}

                        {(meta.totalTests !== null ||
                          meta.validity !== null) && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {meta.totalTests !== null && (
                              <span className="px-2.5 py-1 bg-[#F7F5F2] border border-[#E3DCD4] text-xs font-bold text-[#1E2229]">
                                {meta.totalTests} Tests
                              </span>
                            )}
                            {meta.validity && (
                              <span className="px-2.5 py-1 bg-[#F7F5F2] border border-[#E3DCD4] text-xs font-bold text-[#C2491D]">
                                {meta.validity}
                              </span>
                            )}
                          </div>
                        )}

                        {meta.features.length > 0 && (
                          <ul className="space-y-2 text-xs text-[#1E2229]/90">
                            {meta.features.slice(0, 4).map((feat, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[#C2491D] shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <div className="p-6 pt-4 border-t border-[#E3DCD4] bg-[#F7F5F2]/50">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#1E2229]/70 block">
                            Series Fee
                          </span>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-black text-[#1E2229]">
                              {product.sellingPrice > 0
                                ? formatINR(product.sellingPrice)
                                : "View Details"}
                            </span>
                            {meta.mrp && meta.mrp > product.sellingPrice && (
                              <span className="text-xs line-through text-[#1E2229]/50 font-semibold">
                                {formatINR(meta.mrp)}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="text-xs font-bold text-[#C2491D] hover:text-[#1E2229] underline cursor-pointer"
                        >
                          Series Details
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          owned
                            ? checkout.goToDashboard()
                            : checkout.handleBuyNow(product)
                        }
                        className="w-full py-3 px-4 bg-[#C2491D] hover:bg-[#1E2229] text-[#FFFFFF] text-xs font-extrabold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>
                          {owned ? "Open in Dashboard" : "Enroll in RRB Series"}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="p-5 bg-[#FFFFFF] border-2 border-[#E3DCD4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-extrabold text-[#1E2229] uppercase">
                    Railways Category Direct Billing SKUs Are Updating
                  </p>
                  <p className="text-xs text-[#1E2229]/80 mt-1">
                    No standalone package is currently returned under the
                    railways category feed. Select your specific RRB stage
                    route below or access purchased tests in your dashboard.
                  </p>
                </div>
                <Link
                  href="/dashboard"
                  className="px-4 py-2.5 bg-[#1E2229] hover:bg-[#C2491D] text-[#FFFFFF] text-xs font-extrabold uppercase tracking-widest shrink-0 text-center"
                >
                  Open Dashboard
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {FALLBACK_RRB_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.tag}
                    className="bg-[#FFFFFF] border-2 border-[#E3DCD4] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block px-2.5 py-1 bg-[#F7F5F2] border border-[#E3DCD4] text-[11px] font-mono font-extrabold text-[#C2491D] mb-3">
                        {pkg.tag}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#1E2229] mb-2">
                        {pkg.title}
                      </h3>
                      <p className="text-xs text-[#1E2229]/80 leading-relaxed mb-4">
                        {pkg.desc}
                      </p>
                      <div className="px-3 py-2 bg-[#F7F5F2] border border-[#E3DCD4] text-xs font-bold text-[#1E2229] mb-5">
                        {pkg.spec}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-4 border-t border-[#E3DCD4]">
                      <Link
                        href={pkg.primaryHref}
                        className="px-4 py-2.5 bg-[#C2491D] hover:bg-[#1E2229] text-[#FFFFFF] text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5"
                      >
                        <span>{pkg.primaryLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={pkg.secondaryHref}
                        className="px-4 py-2.5 bg-[#1E2229] hover:bg-[#C2491D] text-[#FFFFFF] text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5"
                      >
                        <span>{pkg.secondaryLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE RRB CADRE SYLLABUS & WEIGHTAGE EXPLORER */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#E3DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#C2491D] mb-2">
                Technical &amp; Non-Technical Blueprints
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1E2229] uppercase tracking-tight">
                Interactive RRB Cadre Syllabus &amp; Weightage Explorer
              </h2>
            </div>

            {/* 3 Cadre Tabs */}
            <div className="inline-flex border-2 border-[#1E2229] bg-[#F7F5F2] self-start">
              {(["ntpc", "alp", "groupd"] as CadreTabId[]).map((tabId, idx) => {
                const active = activeCadre === tabId;
                return (
                  <button
                    key={tabId}
                    type="button"
                    onClick={() => setActiveCadre(tabId)}
                    className={`px-5 py-2.5 text-xs font-extrabold uppercase tracking-widest transition-colors cursor-pointer ${
                      idx > 0 ? "border-l-2 border-[#1E2229]" : ""
                    } ${
                      active
                        ? "bg-[#C2491D] text-[#FFFFFF]"
                        : "bg-[#FFFFFF] text-[#1E2229] hover:bg-[#F7F5F2]"
                    }`}
                  >
                    {CADRE_SYLLABUS[tabId].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#F7F5F2] border-2 border-[#1E2229] p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E3DCD4]">
              <div>
                <span className="text-xs font-mono font-extrabold text-[#C2491D] uppercase">
                  Active Cadre Specification
                </span>
                <h3 className="text-xl font-black text-[#1E2229] uppercase mt-0.5">
                  {currentCadre.label} — {currentCadre.examFormat}
                </h3>
              </div>
              <div className="px-4 py-2 bg-[#1E2229] text-[#FFFFFF] text-xs font-bold">
                {currentCadre.totalSpec}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {currentCadre.modules.map((mod, idx) => (
                <div
                  key={mod.subject}
                  className="bg-[#FFFFFF] border border-[#E3DCD4] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E3DCD4]">
                    <span className="text-xs font-mono font-extrabold text-[#C2491D]">
                      BLOCK 0{idx + 1}
                    </span>
                    <span className="px-2.5 py-0.5 bg-[#F7F5F2] border border-[#E3DCD4] text-[11px] font-bold text-[#1E2229]">
                      {mod.weight}
                    </span>
                  </div>
                  <h4 className="text-base font-extrabold text-[#1E2229] mb-2">
                    {mod.subject}
                  </h4>
                  <p className="text-xs text-[#1E2229]/80 leading-relaxed">
                    {mod.topics}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: 1/3RD NEGATIVE-MARKING & RAW-SCORE ACCURACY VISUALIZATION */}
      <section className="w-full bg-[#F7F5F2] border-b border-[#E3DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Explanation & Scenario Selector (5 cols) */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFFFFF] border border-[#E3DCD4] text-[#C2491D] text-xs font-bold uppercase tracking-widest mb-4">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>0.333 Penalty Impact Model</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#1E2229] uppercase tracking-tight mb-4">
                Why 1/3rd Negative Marking Punishes Guesswork in RRB CBTs
              </h2>

              <p className="text-sm text-[#1E2229]/80 leading-relaxed mb-6">
                Compare three candidates who solve the exact same{" "}
                <strong>76 correct questions</strong> out of 100. Adding
                unverified guesses rapidly erodes raw score under RRB&apos;s
                -1/3rd deduction and lowers equipercentile normalization rank.
              </p>

              <div className="space-y-2.5">
                {PENALTY_SCENARIOS.map((scen) => {
                  const selected = scen.id === activeScenario.id;
                  return (
                    <button
                      key={scen.id}
                      type="button"
                      onClick={() => setSelectedScenarioId(scen.id)}
                      className={`w-full text-left p-4 border-2 transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#1E2229] text-[#FFFFFF] border-[#1E2229]"
                          : "bg-[#FFFFFF] text-[#1E2229] border-[#E3DCD4] hover:border-[#C2491D]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-extrabold uppercase">
                          {scen.label}
                        </span>
                        <span
                          className={`text-sm font-mono font-black ${
                            selected ? "text-[#C2491D]" : "text-[#1E2229]"
                          }`}
                        >
                          Net: {scen.netScore.toFixed(2)}
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-1 ${
                          selected ? "text-[#E3DCD4]" : "text-[#1E2229]/70"
                        }`}
                      >
                        Attempted: {scen.attempted} | Correct: {scen.correct} |
                        Wrong: {scen.wrong} (-{scen.penaltyLost.toFixed(2)})
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Solid Score & Penalty Bar Chart (7 cols) */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border-2 border-[#1E2229] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#E3DCD4]">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase text-[#C2491D]">
                    100-Question CBT Simulation Audit
                  </span>
                  <h3 className="text-lg font-black text-[#1E2229] uppercase">
                    {activeScenario.label}
                  </h3>
                </div>
                <span className="px-3 py-1 bg-[#F7F5F2] border border-[#E3DCD4] text-xs font-mono font-extrabold text-[#1E2229]">
                  Accuracy: {activeScenario.accuracy}
                </span>
              </div>

              {/* 3 Comparative Solid Horizontal Bars */}
              <div className="space-y-5 mb-6">
                {PENALTY_SCENARIOS.map((row) => {
                  const isCurrent = row.id === activeScenario.id;
                  return (
                    <div
                      key={row.id}
                      className={`p-4 border ${
                        isCurrent
                          ? "bg-[#F7F5F2] border-[#C2491D]"
                          : "bg-[#FFFFFF] border-[#E3DCD4]"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between text-xs font-bold mb-2">
                        <span className="text-[#1E2229]">{row.label}</span>
                        <span className="font-mono text-[#1E2229]">
                          +{row.correct}.00 Gross &minus;{" "}
                          <span className="text-[#C2491D]">
                            {row.penaltyLost.toFixed(2)} Penalty
                          </span>{" "}
                          = <strong>{row.netScore.toFixed(2)} Net</strong>
                        </span>
                      </div>

                      <div className="w-full h-4 bg-[#E3DCD4]/50 border border-[#E3DCD4] flex">
                        <div
                          className="h-full bg-[#1E2229]"
                          style={{ width: `${row.netScore}%` }}
                          title="Protected Net Score"
                        />
                        <div
                          className="h-full bg-[#C2491D]"
                          style={{ width: `${row.penaltyLost}%` }}
                          title="Marks Lost to 1/3rd Penalty"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 bg-[#1E2229] text-[#FFFFFF] flex items-start gap-3">
                <BarChart3 className="w-5 h-5 text-[#C2491D] shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed text-[#F7F5F2]">
                  <strong>Diagnostic Takeaway:</strong> {activeScenario.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: REGIONAL BILINGUAL PRACTICE & SHIFT-WISE PYQ SIMULATION STANDARDS */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#E3DCD4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C2491D] mb-2">
              CBT Platform Architecture
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1E2229] uppercase tracking-tight mb-3">
              Bilingual Terminal &amp; Shift-Wise RRB Simulation Standards
            </h2>
            <p className="text-sm text-[#1E2229]/80 leading-relaxed">
              Every Railways series on ExamBoost focuses strictly on realistic
              computer-based test execution and clear written post-test
              solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F7F5F2] border border-[#E3DCD4] p-6">
              <div className="w-10 h-10 bg-[#1E2229] text-[#FFFFFF] flex items-center justify-center mb-5">
                <Languages className="w-5 h-5 text-[#C2491D]" />
              </div>
              <h3 className="text-base font-black text-[#1E2229] uppercase mb-2">
                Bilingual Question Toggle
              </h3>
              <p className="text-xs sm:text-sm text-[#1E2229]/80 leading-relaxed mb-4">
                Switch any question instantaneously between English and हिन्दी
                inside the mock interface — critical for verifying technical
                science terms, levers, and mensuration statements.
              </p>
              <div className="pt-3 border-t border-[#E3DCD4] text-xs font-extrabold uppercase tracking-wider text-[#C2491D]">
                English / हिन्दी CBT Switch
              </div>
            </div>

            <div className="bg-[#F7F5F2] border border-[#E3DCD4] p-6">
              <div className="w-10 h-10 bg-[#1E2229] text-[#FFFFFF] flex items-center justify-center mb-5">
                <Atom className="w-5 h-5 text-[#C2491D]" />
              </div>
              <h3 className="text-base font-black text-[#1E2229] uppercase mb-2">
                General Science Numerical Drills
              </h3>
              <p className="text-xs sm:text-sm text-[#1E2229]/80 leading-relaxed mb-4">
                Dedicated practice on NCERT Class 9–10 Physics &amp; Chemistry
                numericals (lens/mirror magnification, circuit resistance, work
                &amp; power, atomic mass) with step-by-step written solutions.
              </p>
              <div className="pt-3 border-t border-[#E3DCD4] text-xs font-extrabold uppercase tracking-wider text-[#C2491D]">
                NCERT Class 9 &amp; 10 Aligned
              </div>
            </div>

            <div className="bg-[#F7F5F2] border border-[#E3DCD4] p-6">
              <div className="w-10 h-10 bg-[#1E2229] text-[#FFFFFF] flex items-center justify-center mb-5">
                <Gauge className="w-5 h-5 text-[#C2491D]" />
              </div>
              <h3 className="text-base font-black text-[#1E2229] uppercase mb-2">
                Full-Length 90-Minute CBT Stamina
              </h3>
              <p className="text-xs sm:text-sm text-[#1E2229]/80 leading-relaxed mb-4">
                Condition your pacing across 100-question (CBT-1 / Group-D) and
                120-question (NTPC CBT-2) marathons so final-quarter fatigue
                never triggers careless negative marks.
              </p>
              <div className="pt-3 border-t border-[#E3DCD4] text-xs font-extrabold uppercase tracking-wider text-[#C2491D]">
                100 &amp; 120 Question Endurance
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: RAILWAYS EXAMINATION FAQ ACCORDION + SOLID #1E2229 & #C2491D CLOSING STRIP */}
      <section id="faq" className="w-full bg-[#F7F5F2] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl mx-auto mb-14">
            <div className="text-center mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#C2491D] mb-2">
                RRB CBT Clarifications
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1E2229] uppercase tracking-tight">
                Railways Examination Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {RAILWAYS_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[#E3DCD4] bg-[#FFFFFF]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F7F5F2] transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-extrabold text-[#1E2229]">
                        {faq.q}
                      </span>
                      <span
                        className={`w-8 h-8 border flex items-center justify-center shrink-0 transition-transform ${
                          isOpen
                            ? "bg-[#C2491D] text-[#FFFFFF] border-[#C2491D] rotate-180"
                            : "bg-[#F7F5F2] text-[#1E2229] border-[#E3DCD4]"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-3 border-t border-[#E3DCD4] bg-[#F7F5F2]/40 text-xs sm:text-sm text-[#1E2229]/85 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solid #1E2229 & #C2491D Closing Strip combined inside Section 7 */}
          <div className="bg-[#1E2229] border-2 border-[#1E2229] overflow-hidden">
            <div className="h-2 bg-[#C2491D] w-full" />
            <div className="p-8 sm:p-10 text-[#FFFFFF] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C2491D] text-[#FFFFFF] text-[11px] font-extrabold uppercase tracking-widest mb-3">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>90-Minute CBT Readiness</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight mb-2">
                  Select Your RRB Stage &amp; Train With 1/3rd Penalty Precision.
                </h3>
                <p className="text-xs sm:text-sm text-[#E3DCD4] leading-relaxed">
                  Practice RRB NTPC CBT-1, NTPC CBT-2, RRB ALP, and RRB Group D
                  test series with bilingual switching and written NCERT Science
                  solutions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="px-6 py-3.5 bg-[#C2491D] hover:bg-[#FFFFFF] hover:text-[#1E2229] text-[#FFFFFF] font-extrabold text-xs uppercase tracking-widest border border-[#C2491D] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore RRB Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/exams/railways/rrb-ntpc-cbt-1"
                  className="px-6 py-3.5 bg-transparent hover:bg-[#C2491D] text-[#FFFFFF] font-extrabold text-xs uppercase tracking-widest border border-[#E3DCD4] transition-colors flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>NTPC CBT-1 Hub</span>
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
