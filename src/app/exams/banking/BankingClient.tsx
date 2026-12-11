"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  Languages,
  Landmark,
  Lock,
  PieChart,
  ShieldCheck,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "../components/useCategoryCatalogCheckout";

interface BankingClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError: string | null;
}

const DI_CHART_QUARTERS = [
  { branch: "Zone-A", retail: 68, msme: 84 },
  { branch: "Zone-B", retail: 92, msme: 74 },
  { branch: "Zone-C", retail: 56, msme: 96 },
  { branch: "Zone-D", retail: 80, msme: 62 },
];

const BANKING_TRACKS = [
  {
    code: "IBPS PO",
    subtitle: "Probationary Officer / Management Trainee",
    stages: "Prelims (100M / 60m) + Mains (200M Objective + 25M Letter/Essay)",
    lockSpec: "Strict 20m x 3 Prelims Lock • Sectional + Overall Cutoffs",
    description:
      "Full-length Prelims speed drills and Mains multi-variable Seating, Arithmetic-DI Caselets, and Banking Economy mocks.",
    href: "/exams/banking/ibps-po",
    isAnchor: false,
  },
  {
    code: "SBI PO",
    subtitle: "State Bank of India Probationary Officer",
    stages: "Prelims (100 Qs / 60m) + Mains (Data Analysis & High-Logic Puzzle)",
    lockSpec: "20m Prelims Sectional Timer • High-Complexity Mains Sets",
    description:
      "Calibrated for SBI's higher reasoning variable density and Data Analysis & Interpretation endurance papers.",
    href: "/exams/banking/sbi-po",
    isAnchor: false,
  },
  {
    code: "IBPS Clerk",
    subtitle: "Customer Service Associate / Clerical Cadre",
    stages: "Prelims (100 Qs / 60m) + Mains (190 Qs / 160m State Merit)",
    lockSpec: "20m Prelims Windows • High-Speed Simplification & Series",
    description:
      "Built for state-wise high-cutoff accuracy across Number Series, Simplification, Syllogisms, and Clerical Mains GA.",
    href: "/exams/banking/ibps-clerk",
    isAnchor: false,
  },
  {
    code: "SBI Clerk",
    subtitle: "Junior Associates (Customer Support & Sales)",
    stages: "Prelims (100 Qs / 60m) + Mains (190 Qs / 160m)",
    lockSpec: "20m Prelims Windows • 1/4th Negative Marking Precision",
    description:
      "Targets sub-25-second arithmetic and seating arrangement execution required to clear Junior Associate state cutoffs.",
    href: "/exams/banking/sbi-clerk",
    isAnchor: false,
  },
  {
    code: "RBI & Insurance Officer",
    subtitle: "RBI Phase-I / Assistant & LIC / NIACL AO Prelims & Mains",
    stages: "Regulatory Phase-I Objective + Insurance Officer Prelims & Mains",
    lockSpec: "Sectional Time Gates • Financial & Economic Awareness",
    description:
      "Covers regulatory quantitative reasoning, RBI circulars, financial stability reports, and insurance officer CBT formats.",
    href: "#catalog",
    isAnchor: true,
  },
];

const FALLBACK_BANKING_LEDGER = [
  {
    tag: "OFFICER CADRE TRACK",
    title: "IBPS PO & SBI PO Prelims + Mains Simulation Architecture",
    summary:
      "Combines 60-minute sectional-locked Prelims speed papers with 3-hour Mains Data Analysis, Logical Reasoning, and Financial Awareness tests.",
    spec: "Prelims: 20m x 3 Locked | Mains: Variable DI & Puzzles",
    primaryHref: "/exams/banking/ibps-po",
    secondaryHref: "/exams/banking/sbi-po",
    primaryLabel: "IBPS PO Hub",
    secondaryLabel: "SBI PO Hub",
  },
  {
    tag: "CLERICAL SPEED TRACK",
    title: "IBPS Clerk & SBI Junior Associates High-Cutoff Series",
    summary:
      "Focused on 85+ attempt velocity in Prelims Simplification, Quadratic Equations, Alphanumeric Series, and 160-minute Mains endurance.",
    spec: "Prelims: 100 Qs / 60m | Mains: 190 Qs / 160m",
    primaryHref: "/exams/banking/ibps-clerk",
    secondaryHref: "/exams/banking/sbi-clerk",
    primaryLabel: "IBPS Clerk Hub",
    secondaryLabel: "SBI Clerk Hub",
  },
];

const SIMULATOR_MODES = {
  prelims: {
    badge: "PRELIMS 60-MIN SPEED MODE",
    headline: "3 Non-Negotiable 20-Minute Sectional Lockouts (100 Questions)",
    overview:
      "In Prelims, unused minutes from English cannot carry over to Quant or Reasoning. Success depends on rapid set-selection and sub-30-second execution.",
    metrics: [
      { label: "Total Duration", value: "60 Mins (20m + 20m + 20m)" },
      { label: "Penalty Rule", value: "-0.25 Marks Per Wrong Answer" },
      { label: "Primary Bottleneck", value: "Picking 3 Solvable Puzzles in 20m" },
    ],
    domains: [
      {
        title: "Data Analysis & Quantitative Speed",
        allocation: "35 Questions • 20 Minutes Locked",
        detail:
          "10–15 speed items (Simplification, Approximation, Wrong/Missing Number Series, Quadratic Equations) paired with 2 Tabular/Bar DI sets and core Arithmetic.",
      },
      {
        title: "Seating Arrangements & Rapid Reasoning",
        allocation: "35 Questions • 20 Minutes Locked",
        detail:
          "3 to 4 single-variable sets (Linear, Circular, Floor/Box, Month-Date) balanced with Inequalities, Syllogisms, and Blood Relation boosters.",
      },
      {
        title: "Reading Comprehension & Verbal Accuracy",
        allocation: "30 Questions • 20 Minutes Locked",
        detail:
          "1 Economy/Social Reading Passage (8–10 Qs), Cloze Fillers, Error Detection, Word Swap, and Sentence Rearrangement.",
      },
      {
        title: "Sectional Transition Discipline",
        allocation: "Auto-Submit Every 1,200 Seconds",
        detail:
          "Trains immediate mental reset when the 20:00 clock expires and locks the current section automatically.",
      },
    ],
  },
  mains: {
    badge: "MAINS HIGH-VARIABLE PUZZLE & DI MODE",
    headline: "Endurance Caselets, Multi-Variable Logic & Financial Awareness",
    overview:
      "Mains shifts priority from raw speed to set-selection survival: identifying 2 doable DI caselets and avoiding 18-minute unsolvable trap puzzles.",
    metrics: [
      { label: "Endurance Span", value: "160 to 180 Minutes Objective" },
      { label: "Question Weight", value: "1 Mark & 2 Mark Differential Items" },
      { label: "Primary Bottleneck", value: "Multi-Variable Set Selection ROI" },
    ],
    domains: [
      {
        title: "Arithmetic-Linked DI & Caselets",
        allocation: "35–45 Questions • 45–60 Minutes",
        detail:
          "Missing-value tables, Radar/Funnel/Scatter charts, Time- & Work-based Caselets, Data Sufficiency (2/3 statements), and Quantity I vs II comparisons.",
      },
      {
        title: "3-Variable Seating & Critical Reasoning",
        allocation: "40–45 Questions • 50–60 Minutes",
        detail:
          "Concentric/Parallel seating combined with Blood Relations or Age calculations, Coded Input-Output, Coded Direction Sense, and Statement-Assumption logic.",
      },
      {
        title: "Editorial Inference & Multi-Paragraph RC",
        allocation: "35–40 Questions • 35–40 Minutes",
        detail:
          "Dense macroeconomic and financial prose testing tone, implicit assumptions, connector synthesis, and contextual phrase replacement.",
      },
      {
        title: "Banking, Economy & RBI Circular Awareness",
        allocation: "35–50 Questions • Dedicated Sectional Window",
        detail:
          "Monetary Policy Committee updates, Basel norms, Priority Sector Lending targets, Union Budget allocations, and recent banking compliance circulars.",
      },
    ],
  },
};

const SET_ROI_BARS = [
  {
    setType: "Quadratic / Number Series / Approximation",
    yieldScore: 92,
    avgWindow: "3.5 Mins for 5 Qs",
    verdict: "Priority-1 Attempt",
  },
  {
    setType: "Tabular / Ratio Bar Data Interpretation",
    yieldScore: 84,
    avgWindow: "4.5 Mins for 5 Qs",
    verdict: "High Net Yield",
  },
  {
    setType: "Syllogism, Inequality & Coded Direction",
    yieldScore: 88,
    avgWindow: "3.0 Mins for 5 Qs",
    verdict: "Cutoff Anchor",
  },
  {
    setType: "2-Variable Bounded Floor / Box Puzzle",
    yieldScore: 68,
    avgWindow: "5.5 Mins for 5 Qs",
    verdict: "Attempt in Pass-2",
  },
  {
    setType: "Unbounded 3-Variable Uncertain-Count Puzzle",
    yieldScore: 26,
    avgWindow: "11+ Mins Risk",
    verdict: "Skip Trap Alert",
  },
];

const SECTIONAL_CUTOFF_TRACKER = [
  { section: "English Language", minThresholdPct: 38, targetBufferPct: 74 },
  { section: "Quantitative Aptitude", minThresholdPct: 34, targetBufferPct: 70 },
  { section: "Reasoning Ability", minThresholdPct: 40, targetBufferPct: 78 },
  { section: "Banking & Financial GA (Mains)", minThresholdPct: 32, targetBufferPct: 68 },
];

const BANKING_FAQS = [
  {
    q: "Do Prelims mock tests enforce strict 20-minute non-skippable sectional timers?",
    a: "Yes. Just like official IBPS and SBI Prelims exams, each 20-minute section (English, Quantitative Aptitude, and Reasoning Ability) runs on an independent countdown and auto-submits when the timer reaches 00:00, preventing backward or forward jumping.",
  },
  {
    q: "How are Mains Data Interpretation and Puzzle sets calibrated?",
    a: "Mains test series include variable-linked arithmetic DI caselets, missing-data tables, Quantity I/II comparisons, and multi-parameter seating puzzles modeled directly on recent IBPS PO and SBI PO Mains papers.",
  },
  {
    q: "Can I view Data Interpretation charts and questions in both English and Hindi?",
    a: "Yes. Excluding the English Language section, Quantitative Aptitude, Reasoning Ability, and General/Financial Awareness questions offer instant per-question English / हिन्दी toggling inside the split-pane test interface.",
  },
  {
    q: "How do post-test solutions explain complex Seating Puzzles and DI calculations?",
    a: "Every submitted test unlocks step-by-step written text solutions: puzzles are broken down case-by-case showing exact thread eliminations, while DI sets include clean ratio/fraction calculation steps and time-spent benchmarks.",
  },
  {
    q: "Does the analytics report show both sectional cutoff safety and overall score?",
    a: "Yes. Because banking exams require clearing each individual section cutoff as well as the aggregate merit threshold, the post-test ledger tracks sectional accuracy, net marks after 0.25 negative deductions, and minutes lost on skipped questions.",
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

export default function BankingClient({
  initialProducts,
  initialError,
}: BankingClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "banking",
    routePath: "/exams/banking",
    accentColor: "#0D6E6E",
    initialProducts,
    initialError,
  });

  const [simMode, setSimMode] = useState<"prelims" | "mains">("prelims");
  const [heroLang, setHeroLang] = useState<"EN" | "HI">("EN");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeSim = SIMULATOR_MODES[simMode];

  return (
    <div className="min-h-screen bg-[#FFFFFF] pt-20 text-[#0F233C] font-sans antialiased selection:bg-[#0D6E6E] selection:text-[#FFFFFF]">
      {/* SECTION 1: HERO — ASYMMETRIC 45% LEFT FINANCIAL TYPOGRAPHY + 55% RIGHT ANALYTICAL BANKING PREVIEW */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#CBE0E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-[45fr_55fr] gap-10 lg:gap-12 items-center">
            {/* 45% Left Column */}
            <div className="text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#F2F7F7] border border-[#CBE0E0] text-[#0D6E6E] text-xs font-bold uppercase tracking-widest mb-6">
                <Landmark className="w-4 h-4 text-[#0D6E6E]" />
                <span>IBPS • SBI • RBI Online Test Series</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0F233C] tracking-tight leading-[1.12] mb-5">
                Command the 20-Minute Sectional Lockout &amp; Mains DI Matrix.
              </h1>

              <p className="text-base text-[#0F233C]/80 leading-relaxed mb-8">
                Train under authentic IBPS and SBI sectional auto-submit timers,
                split-pane Data Interpretation caselets, and high-variable
                seating arrangement analytics built to protect both sectional
                and aggregate cutoffs.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="p-3.5 bg-[#F2F7F7] border border-[#CBE0E0]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D6E6E]">
                    Prelims Enforcement
                  </p>
                  <p className="text-sm font-extrabold text-[#0F233C] mt-0.5">
                    20m x 3 Auto-Lock
                  </p>
                </div>
                <div className="p-3.5 bg-[#F2F7F7] border border-[#CBE0E0]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#0D6E6E]">
                    Mains Calibration
                  </p>
                  <p className="text-sm font-extrabold text-[#0F233C] mt-0.5">
                    Caselet DI &amp; Puzzles
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="px-6 py-3.5 bg-[#0D6E6E] hover:bg-[#0F233C] text-[#FFFFFF] font-bold text-sm uppercase tracking-wider border border-[#0D6E6E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore Banking Series</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("banking-cadres")}
                  className="px-6 py-3.5 bg-[#F2F7F7] hover:bg-[#FFFFFF] text-[#0F233C] font-bold text-sm uppercase tracking-wider border border-[#CBE0E0] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Prelims vs Mains Matrix</span>
                </button>
              </div>
            </div>

            {/* 55% Right Analytical Banking Test Interface Preview */}
            <div>
              <div className="bg-[#FFFFFF] border-2 border-[#0F233C] shadow-sm overflow-hidden">
                {/* Strict 20:00 Sectional Timer Lock Status Bar */}
                <div className="bg-[#0F233C] text-[#FFFFFF] px-4 py-3 border-b border-[#0F233C]">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#CBE0E0]">
                      IBPS / SBI Sectional Lockout Controller
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#0D6E6E] text-[#FFFFFF] text-xs font-mono font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      Section Clock: 12:44 / 20:00
                    </span>
                  </div>

                  {/* 3 Sectional Lock Blocks */}
                  <div className="grid grid-cols-3 gap-2 text-[11px] font-bold">
                    <div className="px-2.5 py-1.5 bg-[#0F233C] border border-[#CBE0E0]/30 text-[#CBE0E0]/80 flex items-center justify-between">
                      <span>1. English (20m)</span>
                      <Lock className="w-3 h-3 shrink-0" />
                    </div>
                    <div className="px-2.5 py-1.5 bg-[#0D6E6E] border border-[#CBE0E0] text-[#FFFFFF] flex items-center justify-between">
                      <span>2. Quant (20m)</span>
                      <span className="text-[10px] uppercase">Active</span>
                    </div>
                    <div className="px-2.5 py-1.5 bg-[#0F233C] border border-[#CBE0E0]/30 text-[#CBE0E0]/80 flex items-center justify-between">
                      <span>3. Reasoning (20m)</span>
                      <Lock className="w-3 h-3 shrink-0" />
                    </div>
                  </div>
                </div>

                {/* Sub-header with Question Meta + Bilingual Toggle */}
                <div className="bg-[#F2F7F7] border-b border-[#CBE0E0] px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="font-extrabold text-[#0F233C]">
                    Set Q.41–45 • Data Interpretation Caselet (₹ Crore Credit
                    Ledger)
                  </div>
                  <div className="inline-flex items-center border border-[#CBE0E0] bg-[#FFFFFF]">
                    <button
                      type="button"
                      onClick={() => setHeroLang("EN")}
                      className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                        heroLang === "EN"
                          ? "bg-[#0D6E6E] text-[#FFFFFF]"
                          : "text-[#0F233C]"
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroLang("HI")}
                      className={`px-2.5 py-1 text-[11px] font-bold border-l border-[#CBE0E0] cursor-pointer ${
                        heroLang === "HI"
                          ? "bg-[#0D6E6E] text-[#FFFFFF]"
                          : "text-[#0F233C]"
                      }`}
                    >
                      हिन्दी
                    </button>
                  </div>
                </div>

                {/* Dual-Pane IBPS DI Caselet Bar-Chart + MCQ View */}
                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Left Pane: Crisp Solid Bar-Chart Widget */}
                  <div className="md:col-span-7 p-4 sm:p-5 border-b md:border-b-0 md:border-r border-[#CBE0E0] bg-[#FFFFFF]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-extrabold text-[#0F233C] uppercase tracking-wider">
                        FY Q3 Disbursal (in ₹100 Cr)
                      </span>
                      <div className="flex items-center gap-3 text-[11px] font-bold">
                        <span className="flex items-center gap-1 text-[#0F233C]">
                          <span className="w-2.5 h-2.5 bg-[#0F233C] inline-block" />
                          Retail
                        </span>
                        <span className="flex items-center gap-1 text-[#0D6E6E]">
                          <span className="w-2.5 h-2.5 bg-[#0D6E6E] inline-block" />
                          MSME
                        </span>
                      </div>
                    </div>

                    {/* Solid Bar Chart Frame */}
                    <div className="bg-[#F2F7F7] border border-[#CBE0E0] p-4">
                      <div className="grid grid-cols-4 gap-4 items-end h-36 pt-4 border-b border-[#CBE0E0]">
                        {DI_CHART_QUARTERS.map((item) => (
                          <div
                            key={item.branch}
                            className="flex flex-col items-center h-full justify-end"
                          >
                            <div className="flex items-end gap-1.5 w-full justify-center h-full">
                              <div className="flex flex-col items-center justify-end h-full">
                                <span className="text-[10px] font-mono font-bold text-[#0F233C] mb-1">
                                  {item.retail}
                                </span>
                                <div
                                  className="w-4 sm:w-5 bg-[#0F233C]"
                                  style={{ height: `${item.retail}%` }}
                                />
                              </div>
                              <div className="flex flex-col items-center justify-end h-full">
                                <span className="text-[10px] font-mono font-bold text-[#0D6E6E] mb-1">
                                  {item.msme}
                                </span>
                                <div
                                  className="w-4 sm:w-5 bg-[#0D6E6E]"
                                  style={{ height: `${item.msme}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-4 gap-4 pt-2 text-center">
                        {DI_CHART_QUARTERS.map((item) => (
                          <span
                            key={item.branch}
                            className="text-[11px] font-bold text-[#0F233C]"
                          >
                            {item.branch}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-[11px] text-[#0F233C]/75 font-medium mt-3 leading-snug">
                      Note: Non-performing asset provision equals 5% of Retail
                      and 7.5% of MSME credit in Zone-C.
                    </p>
                  </div>

                  {/* Right Pane: Quantitative MCQ */}
                  <div className="md:col-span-5 p-4 sm:p-5 bg-[#F2F7F7] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold text-[#0D6E6E] mb-2">
                        <span>Question 43 of 100</span>
                        <span>+1.00 / -0.25</span>
                      </div>

                      <p className="text-xs sm:text-sm font-semibold text-[#0F233C] leading-relaxed mb-4">
                        {heroLang === "EN"
                          ? "Total MSME credit in Zone-A & Zone-C together is approximately what percent more than Retail credit in Zone-B & Zone-C together?"
                          : "ज़ोन-A और ज़ोन-C में कुल MSME ऋण, ज़ोन-B और ज़ोन-C में कुल रिटेल ऋण से लगभग कितने प्रतिशत अधिक है?"}
                      </p>

                      <div className="space-y-1.5 text-xs font-semibold">
                        {[
                          "18.45%",
                          "21.62%",
                          "24.15%",
                          "16.80%",
                          "27.50%",
                        ].map((choice, idx) => (
                          <div
                            key={choice}
                            className={`px-3 py-1.5 border flex items-center gap-2 ${
                              idx === 1
                                ? "bg-[#FFFFFF] border-[#0D6E6E] text-[#0F233C] font-extrabold"
                                : "bg-[#FFFFFF] border-[#CBE0E0] text-[#0F233C]/85"
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center border ${
                                idx === 1
                                  ? "bg-[#0D6E6E] border-[#0D6E6E] text-[#FFFFFF]"
                                  : "border-[#CBE0E0]"
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span>{choice}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#CBE0E0] flex items-center justify-between text-[11px] font-bold">
                      <span className="text-[#0F233C]/70">5-Option IBPS Format</span>
                      <span className="px-3 py-1 bg-[#0D6E6E] text-[#FFFFFF]">
                        Save &amp; Next
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BANKING RECRUITMENT TRACKS */}
      <section
        id="banking-cadres"
        className="w-full bg-[#F2F7F7] border-b border-[#CBE0E0] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D6E6E] mb-2">
                Public Sector &amp; Regulatory Cadres
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F233C] tracking-tight">
                Banking Recruitment Tracks &amp; Exam Hubs
              </h2>
            </div>
            <p className="text-sm text-[#0F233C]/80 max-w-md">
              Navigate directly to your target Probationary Officer or Clerical
              cadre to view stage-wise Prelims and Mains mock structure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BANKING_TRACKS.map((track) => (
              <div
                key={track.code}
                className="bg-[#FFFFFF] border border-[#CBE0E0] hover:border-[#0D6E6E] p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#CBE0E0]">
                    <span className="px-2.5 py-1 bg-[#F2F7F7] border border-[#CBE0E0] text-xs font-extrabold text-[#0D6E6E]">
                      {track.code}
                    </span>
                    <Building2 className="w-4 h-4 text-[#0F233C]/60" />
                  </div>

                  <h3 className="text-base font-extrabold text-[#0F233C] mb-1">
                    {track.subtitle}
                  </h3>
                  <p className="text-xs font-bold text-[#0D6E6E] mb-3">
                    {track.stages}
                  </p>
                  <p className="text-xs text-[#0F233C]/80 leading-relaxed mb-4">
                    {track.description}
                  </p>

                  <div className="px-3 py-2 bg-[#F2F7F7] border border-[#CBE0E0] text-[11px] font-bold text-[#0F233C] mb-5">
                    {track.lockSpec}
                  </div>
                </div>

                {track.isAnchor ? (
                  <button
                    type="button"
                    onClick={() => checkout.scrollToSection("catalog")}
                    className="w-full py-2.5 px-4 bg-[#0F233C] hover:bg-[#0D6E6E] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>View Banking Catalog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    href={track.href}
                    className="w-full py-2.5 px-4 bg-[#0D6E6E] hover:bg-[#0F233C] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Open {track.code} Series</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE BANKING TEST SERIES CATALOG */}
      <section
        id="catalog"
        className="w-full bg-[#FFFFFF] border-b border-[#CBE0E0] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D6E6E] mb-2">
                Financial Ledger Catalog
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F233C] tracking-tight">
                Banking Online Test Series Packages
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/exams"
                className="px-3.5 py-2 bg-[#F2F7F7] border border-[#CBE0E0] hover:border-[#0D6E6E] text-xs font-bold text-[#0F233C] transition-colors"
              >
                All Categories
              </Link>
              <Link
                href="/dashboard"
                className="px-3.5 py-2 bg-[#F2F7F7] border border-[#CBE0E0] hover:border-[#0D6E6E] text-xs font-bold text-[#0D6E6E] transition-colors"
              >
                My Dashboard
              </Link>
            </div>
          </div>

          {checkout.catalogError && (
            <div className="mb-6 p-4 bg-[#F2F7F7] border border-[#CBE0E0] text-xs font-semibold text-[#0F233C]">
              Live catalog status: {checkout.catalogError}. Displaying verified
              PO &amp; Clerical sub-route directories below.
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
                    className="bg-[#FFFFFF] border border-[#CBE0E0] hover:border-[#0D6E6E] shadow-xs flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="bg-[#0F233C] text-[#FFFFFF] px-5 py-3 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#CBE0E0]">
                          Banking CBT Ledger
                        </span>
                        {owned && (
                          <span className="px-2 py-0.5 bg-[#0D6E6E] text-[#FFFFFF] text-[10px] font-bold uppercase">
                            Purchased
                          </span>
                        )}
                      </div>

                      <div className="p-6">
                        <h3 className="text-lg font-extrabold text-[#0F233C] leading-snug mb-2">
                          {product.title}
                        </h3>

                        {meta.subtitle && (
                          <p className="text-xs text-[#0F233C]/80 leading-relaxed mb-4">
                            {meta.subtitle}
                          </p>
                        )}

                        {(meta.totalTests !== null ||
                          meta.validity !== null) && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {meta.totalTests !== null && (
                              <span className="px-2.5 py-1 bg-[#F2F7F7] border border-[#CBE0E0] text-xs font-bold text-[#0F233C]">
                                {meta.totalTests} Tests
                              </span>
                            )}
                            {meta.validity && (
                              <span className="px-2.5 py-1 bg-[#F2F7F7] border border-[#CBE0E0] text-xs font-bold text-[#0D6E6E]">
                                {meta.validity}
                              </span>
                            )}
                          </div>
                        )}

                        {meta.features.length > 0 && (
                          <ul className="space-y-2 text-xs text-[#0F233C]/90">
                            {meta.features.slice(0, 4).map((feat, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-[#0D6E6E] shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-[#CBE0E0] bg-[#F2F7F7]/60">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F233C]/70 block">
                            Enrollment Fee
                          </span>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-extrabold text-[#0F233C]">
                              {product.sellingPrice > 0
                                ? formatINR(product.sellingPrice)
                                : "View Fee"}
                            </span>
                            {meta.mrp && meta.mrp > product.sellingPrice && (
                              <span className="text-xs line-through text-[#0F233C]/50 font-semibold">
                                {formatINR(meta.mrp)}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="text-xs font-bold text-[#0D6E6E] hover:text-[#0F233C] underline cursor-pointer"
                        >
                          Inspect Syllabus
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          owned
                            ? checkout.goToDashboard()
                            : checkout.handleBuyNow(product)
                        }
                        className="w-full py-3 px-4 bg-[#0D6E6E] hover:bg-[#0F233C] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>
                          {owned ? "Launch in Dashboard" : "Enroll Now"}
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
              <div className="p-5 bg-[#F2F7F7] border border-[#CBE0E0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-extrabold text-[#0F233C]">
                    Banking Category Live SKUs Are Currently Syncing
                  </p>
                  <p className="text-xs text-[#0F233C]/80 mt-1">
                    No direct category package is currently listed in the live
                    billing feed. Access verified Probationary Officer and
                    Clerical test hubs below or open your dashboard.
                  </p>
                </div>
                <Link
                  href="/dashboard"
                  className="px-4 py-2.5 bg-[#0D6E6E] hover:bg-[#0F233C] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider shrink-0 text-center"
                >
                  Student Dashboard
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {FALLBACK_BANKING_LEDGER.map((item) => (
                  <div
                    key={item.tag}
                    className="bg-[#FFFFFF] border border-[#CBE0E0] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block px-2.5 py-1 bg-[#F2F7F7] border border-[#CBE0E0] text-[11px] font-bold uppercase tracking-wider text-[#0D6E6E] mb-3">
                        {item.tag}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#0F233C] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#0F233C]/80 leading-relaxed mb-4">
                        {item.summary}
                      </p>
                      <div className="px-3 py-2 bg-[#F2F7F7] border border-[#CBE0E0] text-xs font-bold text-[#0F233C] mb-5">
                        {item.spec}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-4 border-t border-[#CBE0E0]">
                      <Link
                        href={item.primaryHref}
                        className="px-4 py-2.5 bg-[#0D6E6E] hover:bg-[#0F233C] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                      >
                        <span>{item.primaryLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href={item.secondaryHref}
                        className="px-4 py-2.5 bg-[#F2F7F7] hover:bg-[#CBE0E0]/40 border border-[#CBE0E0] text-[#0F233C] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                      >
                        <span>{item.secondaryLabel}</span>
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

      {/* SECTION 4: INTERACTIVE PRELIMS SPEED VS MAINS PUZZLE/DI SIMULATOR SWITCHER */}
      <section className="w-full bg-[#F2F7F7] border-b border-[#CBE0E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D6E6E] mb-2">
                Dual-Phase Simulation Engine
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F233C] tracking-tight">
                Prelims Speed vs. Mains Puzzle &amp; DI Architecture
              </h2>
            </div>

            {/* Mode Switcher */}
            <div className="inline-flex border-2 border-[#0F233C] bg-[#FFFFFF] self-start">
              <button
                type="button"
                onClick={() => setSimMode("prelims")}
                className={`px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                  simMode === "prelims"
                    ? "bg-[#0D6E6E] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] text-[#0F233C]"
                }`}
              >
                Prelims 60-Min Speed Mode
              </button>
              <button
                type="button"
                onClick={() => setSimMode("mains")}
                className={`px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider border-l-2 border-[#0F233C] transition-colors cursor-pointer ${
                  simMode === "mains"
                    ? "bg-[#0F233C] text-[#FFFFFF]"
                    : "bg-[#FFFFFF] text-[#0F233C]"
                }`}
              >
                Mains High-Variable Puzzle &amp; DI Mode
              </button>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#CBE0E0] p-6 sm:p-8 shadow-xs">
            <div className="pb-6 mb-6 border-b border-[#CBE0E0] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <span className="inline-block px-2.5 py-1 bg-[#F2F7F7] border border-[#CBE0E0] text-[11px] font-extrabold text-[#0D6E6E] uppercase tracking-wider mb-2">
                  {activeSim.badge}
                </span>
                <h3 className="text-xl font-extrabold text-[#0F233C] mb-2">
                  {activeSim.headline}
                </h3>
                <p className="text-sm text-[#0F233C]/80 leading-relaxed">
                  {activeSim.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 shrink-0 lg:min-w-[270px]">
                {activeSim.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="px-3.5 py-2 bg-[#F2F7F7] border border-[#CBE0E0] flex items-center justify-between gap-4"
                  >
                    <span className="text-[11px] font-bold text-[#0F233C]/70 uppercase">
                      {m.label}
                    </span>
                    <span className="text-xs font-extrabold text-[#0F233C]">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {activeSim.domains.map((dom, idx) => (
                <div
                  key={dom.title}
                  className="p-5 bg-[#F2F7F7] border border-[#CBE0E0]"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-extrabold text-[#0D6E6E]">
                      MODULE 0{idx + 1}
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 bg-[#FFFFFF] border border-[#CBE0E0] text-[#0F233C]">
                      {dom.allocation}
                    </span>
                  </div>
                  <h4 className="text-base font-extrabold text-[#0F233C] mb-2">
                    {dom.title}
                  </h4>
                  <p className="text-xs text-[#0F233C]/80 leading-relaxed">
                    {dom.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: QUANTITATIVE ACCURACY & PUZZLE TIME-SINK VISUALIZATION */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#CBE0E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D6E6E] mb-2">
              Quantitative Decision Telemetry
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F233C] tracking-tight mb-3">
              Set-Selection ROI, Puzzle Time-Sinks &amp; Sectional Cutoff Tracking
            </h2>
            <p className="text-sm text-[#0F233C]/80 leading-relaxed">
              Clearing IBPS and SBI exams is a capital-allocation problem where
              minutes are currency. Post-mock analytics isolate time wasted on
              unsolved puzzles versus net marks banked per minute.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Set-Selection ROI Multi-Bar Ledger (7 cols) */}
            <div className="lg:col-span-7 bg-[#F2F7F7] border border-[#CBE0E0] p-6">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#CBE0E0]">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-[#0D6E6E]" />
                  <h3 className="text-base font-extrabold text-[#0F233C]">
                    Set-Selection Net Marks-Per-Minute ROI Index
                  </h3>
                </div>
                <span className="text-[11px] font-bold text-[#0D6E6E] uppercase">
                  20-Min Window
                </span>
              </div>

              <div className="space-y-4">
                {SET_ROI_BARS.map((bar) => (
                  <div
                    key={bar.setType}
                    className="bg-[#FFFFFF] border border-[#CBE0E0] p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs sm:text-sm font-extrabold text-[#0F233C]">
                        {bar.setType}
                      </span>
                      <span className="text-[11px] font-bold text-[#0D6E6E]">
                        {bar.avgWindow} • {bar.verdict}
                      </span>
                    </div>
                    <div className="w-full h-3 bg-[#F2F7F7] border border-[#CBE0E0]">
                      <div
                        className={`h-full ${
                          bar.yieldScore < 40 ? "bg-[#0F233C]" : "bg-[#0D6E6E]"
                        }`}
                        style={{ width: `${bar.yieldScore}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skipped Puzzle Time-Sink + Sectional Cutoff Clearance (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {/* Time Spent on Skipped Puzzles vs Solved Sets */}
              <div className="bg-[#0F233C] text-[#FFFFFF] p-6 border border-[#0F233C]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#CBE0E0]">
                    Puzzle Exit Discipline Audit
                  </span>
                  <PieChart className="w-4 h-4 text-[#CBE0E0]" />
                </div>
                <h4 className="text-base font-extrabold mb-3">
                  Time Spent on Skipped Puzzles vs. Solved Sets
                </h4>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-bold mb-1">
                      <span>Productive Solved Sets (15m 30s)</span>
                      <span className="text-[#CBE0E0]">77.5% Time ROI</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#FFFFFF]/15">
                      <div
                        className="h-full bg-[#0D6E6E]"
                        style={{ width: "78%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-bold mb-1">
                      <span>Early 75s Bailout on Trap Puzzle (1m 15s)</span>
                      <span className="text-[#CBE0E0]">Controlled Exit</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#FFFFFF]/15">
                      <div
                        className="h-full bg-[#CBE0E0]"
                        style={{ width: "12%" }}
                      />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#CBE0E0] mt-4 leading-relaxed">
                  Aborting an unyielding multi-variable puzzle before the
                  90-second mark preserves 4+ minutes to secure an entire 5-mark
                  Tabular DI block.
                </p>
              </div>

              {/* Sectional Cutoff Clearance Tracker */}
              <div className="bg-[#F2F7F7] border border-[#CBE0E0] p-6">
                <h4 className="text-sm font-extrabold text-[#0F233C] uppercase tracking-wider mb-4 pb-2 border-b border-[#CBE0E0]">
                  Sectional Cutoff Clearance Buffer Tracker
                </h4>
                <div className="space-y-3.5">
                  {SECTIONAL_CUTOFF_TRACKER.map((sec) => (
                    <div key={sec.section}>
                      <div className="flex justify-between text-xs font-bold text-[#0F233C] mb-1">
                        <span>{sec.section}</span>
                        <span className="text-[#0D6E6E]">
                          Clears Gate + Merit Buffer
                        </span>
                      </div>
                      <div className="relative w-full h-3 bg-[#FFFFFF] border border-[#CBE0E0]">
                        <div
                          className="h-full bg-[#0D6E6E]"
                          style={{ width: `${sec.targetBufferPct}%` }}
                        />
                        <div
                          className="absolute top-0 bottom-0 w-0.5 bg-[#0F233C]"
                          style={{ left: `${sec.minThresholdPct}%` }}
                          title="Minimum Sectional Gate"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] font-semibold text-[#0F233C]/75 mt-3">
                  Vertical navy marker denotes minimum sectional qualifying
                  gate; solid teal bar tracks aggregate merit safety margin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: BILINGUAL IBPS/SBI INTERFACE FIDELITY & POST-TEST SOLUTION BREAKDOWN */}
      <section className="w-full bg-[#F2F7F7] border-b border-[#CBE0E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0D6E6E] mb-2">
              Exam Terminal Fidelity
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F233C] tracking-tight mb-3">
              Bilingual IBPS/SBI Split-Screen &amp; Step-Wise Written Breakdowns
            </h2>
            <p className="text-sm text-[#0F233C]/80 leading-relaxed">
              Built exclusively as an online mock examination platform so every
              session reinforces authentic banking CBT mechanics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FFFFFF] border border-[#CBE0E0] p-6">
              <div className="w-10 h-10 bg-[#F2F7F7] border border-[#CBE0E0] flex items-center justify-center text-[#0D6E6E] mb-5">
                <Languages className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-[#0F233C] mb-2">
                Dual-Language IBPS Split-Pane Display
              </h3>
              <p className="text-xs sm:text-sm text-[#0F233C]/80 leading-relaxed mb-4">
                Keep Data Interpretation tables or seating conditions anchored
                on the left pane while toggling individual questions between
                English and Hindi on the right pane.
              </p>
              <div className="pt-3 border-t border-[#CBE0E0] text-xs font-bold text-[#0D6E6E]">
                5-Option Radio Selection Standard
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#CBE0E0] p-6">
              <div className="w-10 h-10 bg-[#F2F7F7] border border-[#CBE0E0] flex items-center justify-center text-[#0D6E6E] mb-5">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-[#0F233C] mb-2">
                Strict Auto-Submit Sectional Transitions
              </h3>
              <p className="text-xs sm:text-sm text-[#0F233C]/80 leading-relaxed mb-4">
                Eliminates artificial comfort by enforcing non-negotiable
                sectional clock handovers, training you to finalize answers
                cleanly before the 00:00 lockout.
              </p>
              <div className="pt-3 border-t border-[#CBE0E0] text-xs font-bold text-[#0D6E6E]">
                True-to-Exam Timer Enforcement
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#CBE0E0] p-6">
              <div className="w-10 h-10 bg-[#F2F7F7] border border-[#CBE0E0] flex items-center justify-center text-[#0D6E6E] mb-5">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-[#0F233C] mb-2">
                Step-Wise Calculation &amp; Case Tables
              </h3>
              <p className="text-xs sm:text-sm text-[#0F233C]/80 leading-relaxed mb-4">
                Post-test written solutions lay out fraction-to-percentage DI
                conversions and clean Case-1 / Case-2 seating elimination tables
                for rapid self-review.
              </p>
              <div className="pt-3 border-t border-[#CBE0E0] text-xs font-bold text-[#0D6E6E]">
                Structured Text Solution Ledger
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: BANKING TEST SERIES FAQ ACCORDION + SOLID #0F233C / #0D6E6E CLOSING ACTION PANEL */}
      <section id="faq" className="w-full bg-[#FFFFFF] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl mx-auto mb-14">
            <div className="text-center mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0D6E6E] mb-2">
                Frequently Asked Questions
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F233C] tracking-tight">
                Banking Test Series &amp; Sectional Timer FAQs
              </h2>
            </div>

            <div className="space-y-3">
              {BANKING_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[#CBE0E0] bg-[#FFFFFF]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F2F7F7] transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-extrabold text-[#0F233C]">
                        {faq.q}
                      </span>
                      <span
                        className={`w-8 h-8 border flex items-center justify-center shrink-0 transition-transform ${
                          isOpen
                            ? "bg-[#0D6E6E] text-[#FFFFFF] border-[#0D6E6E] rotate-180"
                            : "bg-[#F2F7F7] text-[#0F233C] border-[#CBE0E0]"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-3 border-t border-[#CBE0E0] bg-[#F2F7F7]/60 text-xs sm:text-sm text-[#0F233C]/85 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solid #0F233C / #0D6E6E Closing Action Panel combined inside Section 7 */}
          <div className="bg-[#0F233C] border-2 border-[#0F233C] p-8 sm:p-10 text-[#FFFFFF] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0D6E6E] text-[#FFFFFF] text-[11px] font-bold uppercase tracking-widest mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>20-Minute Sectional Readiness</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2">
                Benchmark Your Prelims Speed &amp; Mains DI Accuracy Today.
              </h3>
              <p className="text-xs sm:text-sm text-[#CBE0E0] leading-relaxed">
                Practice IBPS PO, SBI PO, IBPS Clerk, and SBI Clerk online test
                series engineered for strict sectional cutoffs and disciplined
                puzzle selection.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => checkout.scrollToSection("catalog")}
                className="px-6 py-3.5 bg-[#0D6E6E] hover:bg-[#FFFFFF] hover:text-[#0F233C] text-[#FFFFFF] font-bold text-xs uppercase tracking-wider border border-[#0D6E6E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore Banking Series</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/exams/banking/ibps-po"
                className="px-6 py-3.5 bg-transparent hover:bg-[#0D6E6E] text-[#FFFFFF] font-bold text-xs uppercase tracking-wider border border-[#CBE0E0] transition-colors flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>IBPS PO Hub</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CategoryCheckoutShell controller={checkout} />
    </div>
  );
}
