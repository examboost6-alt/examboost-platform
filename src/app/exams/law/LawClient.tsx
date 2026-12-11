"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Gauge,
  Scale,
  ScrollText,
  SplitSquareVertical,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "@/app/exams/components/useCategoryCatalogCheckout";

interface LawClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError: string | null;
}

const LEGAL_BRIEFS = [
  {
    briefNo: "BRIEF 01",
    title: "CLAT UG — Passage Comprehension Pattern",
    authorityNote: "120 Passage-Driven Questions · 120 Minutes · +1 / -0.25 Marking",
    summary:
      "Evaluates sustained 450-word passage comprehension across English, Current Affairs, Legal Reasoning, Logical Reasoning, and Caselet Quantitative Techniques without requiring prior statutory memorization.",
    domains: ["Legal Reasoning", "Logical Argument", "Editorial GK", "Caselet DI"],
  },
  {
    briefNo: "BRIEF 02",
    title: "AILET — Analytical & Logical Depth",
    authorityNote: "150 Objective Questions · 120 Minutes · +1 / -0.25 Marking",
    summary:
      "Combines dense reading comprehension and current affairs with a high-intensity 70-mark Logical & Legal Reasoning block testing syllogisms, critical assumptions, and multi-layered principle application.",
    domains: ["70-Q Logical & Legal", "50-Q English", "30-Q Current Affairs"],
  },
  {
    briefNo: "BRIEF 03",
    title: "MH CET Law (3-Yr & 5-Yr)",
    authorityNote: "120 Objective Questions · 120 Minutes · Zero Negative Marking",
    summary:
      "High-attempt speed format assessing Legal Aptitude, Constitutional Polity, General Knowledge, Logical & Analytical Reasoning, English Vocabulary/Comprehension, and Basic Mathematical Aptitude.",
    domains: ["Legal Maxims & Polity", "Analytical Logic", "Speed Accuracy"],
  },
  {
    briefNo: "BRIEF 04",
    title: "SLAT & University Law Entrances",
    authorityNote: "60 Objective Questions · 60 Minutes · Equal Sectional Split",
    summary:
      "Fast-paced 60-minute computer-based screening across Logical Reasoning, Legal Reasoning, Analytical Reasoning, Reading Comprehension, and General Knowledge requiring disciplined one-minute pacing.",
    domains: ["Legal Aptitude", "Analytical Sets", "60-Min Sprint CBT"],
  },
];

const LAW_BLUEPRINT_PACKAGES = [
  {
    docket: "DOCKET-CLAT-01",
    category: "National Law Universities Track",
    title: "CLAT UG 120-Question Passage Comprehension Mock Series",
    scope:
      "5-Section Consortium Pattern · 450-Word Editorial & Judgment Passages · WPM & Fatigue Telemetry",
    components:
      "Sectional Legal & Logical Caselets · Caselet DI Drills · Full-Length 120-Minute Timed Simulations",
  },
  {
    docket: "DOCKET-AILET-02",
    category: "NLU Delhi Analytical Track",
    title: "AILET UG 150-Question Intensive Logical & Legal Series",
    scope:
      "High-Density Critical Reasoning · Principle-Fact Deduction · 50-Mark English & 30-Mark GK",
    components:
      "Analytical Logic Sets · Syllogism & Assumption Drills · Full-Length 150-Q Timed Papers",
  },
  {
    docket: "DOCKET-MHCET-03",
    category: "State Law CET Track",
    title: "MH CET Law (5-Year & 3-Year LL.B.) Speed CBT Series",
    scope:
      "Legal Aptitude & Constitution · Logical Reasoning · English · GK · Basic Maths (5-Yr)",
    components:
      "Topic-Wise Legal Principle Drills · Full-Attempt Speed Mocks · Detailed Option Explanations",
  },
  {
    docket: "DOCKET-OMET-04",
    category: "Combined Law Entrances Track",
    title: "SLAT & University Law Entrance Multi-Exam Practice Series",
    scope:
      "60-Minute Sprint CBTs · Legal Maxims, Analytical Puzzles, Reading Passages & Static/Current GK",
    components:
      "Timed Sectional Sprints · Full-Length Multi-University Simulations · Post-Test Error Logs",
  },
];

interface PassageSectionTab {
  id: string;
  tabLabel: string;
  weightageNote: string;
  passageLength: string;
  excerptHeading: string;
  excerptText: string;
  sampleQuestionStem: string;
  skillFocus: string[];
}

const PASSAGE_SECTIONS: PassageSectionTab[] = [
  {
    id: "legal",
    tabLabel: "Legal Reasoning",
    weightageNote: "Approx. 28–32 Questions in CLAT (25% Weightage)",
    passageLength: "400–450 Words per Passage · 5–6 Follow-up Questions",
    excerptHeading: "Excerpt — Tortious Liability & Duty of Care in Public Premises",
    excerptText:
      "\"Where an occupier invites members of the public onto commercial premises for mutual economic benefit, the duty of reasonable care extends to foreseeable hazards that a prudent inspection would uncover. However, liability does not attach where the claimant voluntarily crosses a clearly demarcated restricted barrier after receiving explicit written warning of ongoing structural repair...\"",
    sampleQuestionStem:
      "Applying strictly the rule articulated in the passage above, determine whether the Metro Corporation is liable when a commuter slips inside a cordoned maintenance corridor:",
    skillFocus: [
      "Isolating every condition and exception inside the passage rule before reading options",
      "Suppressing outside statutory memory when the author modifies a legal threshold",
      "Eliminating emotionally sympathetic options that violate a stated proviso",
    ],
  },
  {
    id: "logical",
    tabLabel: "Logical Reasoning",
    weightageNote: "Approx. 22–26 Questions in CLAT (20% Weightage) · Heavy in AILET",
    passageLength: "300–450 Words Argumentative Op-Ed Excerpts",
    excerptHeading: "Excerpt — Algorithmic Pricing & Competition Thresholds",
    excerptText:
      "\"Regulators traditionally prosecute cartels by proving explicit communication among competing firms. Yet when independent pricing algorithms trained on public market feeds converge on parallel price hikes without human collusion, legacy evidentiary standards struggle to distinguish tacit efficiency from coordinated consumer harm...\"",
    sampleQuestionStem:
      "Which of the following, if true, most seriously weakens the author's contention regarding legacy evidentiary standards?",
    skillFocus: [
      "Distinguishing unstated necessary assumptions from broad tangential inferences",
      "Identifying structural flaws, circular reasoning, and causal vs correlational leaps",
      "Mapping argument premise-conclusion chains under 90-second passage budgets",
    ],
  },
  {
    id: "english",
    tabLabel: "English Language",
    weightageNote: "Approx. 22–26 Questions in CLAT (20% Weightage)",
    passageLength: "450 Words · Literary, Socio-Economic & Philosophical Prose",
    excerptHeading: "Excerpt — Historiography & Archival Silence",
    excerptText:
      "\"Official chronicles rarely preserve the vernacular petitions of agrarian guilds except at moments of fiscal rebellion; consequently, the historian who equates archival volume with historical agency risks mistaking bureaucratic anxiety for the entirety of social life...\"",
    sampleQuestionStem:
      "In the context of the passage, the phrase 'mistaking bureaucratic anxiety for the entirety of social life' primarily implies that:",
    skillFocus: [
      "Decoding contextual vocabulary, figurative irony, and authorial tone shifts",
      "Separating central thesis statements from illustrative secondary examples",
      "Avoiding extreme universal quantifiers ('always', 'never') in inference traps",
    ],
  },
  {
    id: "gk",
    tabLabel: "Current Affairs & GK Passages",
    weightageNote: "Approx. 28–32 Questions in CLAT (25% Weightage)",
    passageLength: "400 Words · Redacted Journalistic & Constitutional Briefs",
    excerptHeading: "Excerpt — Sovereign Green Bonds & Climate Finance Frameworks",
    excerptText:
      "\"Following the sovereign green framework adopted to fund grid-scale renewable storage and public mass-transit electrification, proceeds raised under Sovereign Green Bonds are ring-fenced inside the Consolidated Fund to exclude fossil-fuel extraction and large hydropower projects exceeding statutory capacity limits...\"",
    sampleQuestionStem:
      "Which nodal committee oversees the allocation and annual impact reporting of the ring-fenced proceeds referenced in the redacted passage?",
    skillFocus: [
      "Connecting passage context clues to surrounding constitutional, treaty, and policy facts",
      "Covering Supreme Court landmark verdicts, bills, summits, and macroeconomic indices",
      "Practicing multi-statement elimination on contemporary national and global affairs",
    ],
  },
  {
    id: "quant",
    tabLabel: "Quantitative Techniques [Caselet DI]",
    weightageNote: "Approx. 10–14 Questions in CLAT (10% Weightage)",
    passageLength: "Paragraph-Based Numerical Caselets · 4–6 Linked Questions",
    excerptHeading: "Caselet — Appellate Tribunal Filing & Disposal Ratios (FY22–FY24)",
    excerptText:
      "\"Across three regional benches of an Appellate Tribunal, total pending petitions in FY23 stood at 4,800, divided among Bench A, Bench B, and Bench C in the ratio 5 : 4 : 3. During FY24, fresh filings rose by 15% at Bench A and 20% at Bench C, while Bench B disposed of 37.5% of its combined workload...\"",
    sampleQuestionStem:
      "If Bench A disposed of 60% of its total caseload in FY24, what is the ratio of remaining pending petitions at Bench A to those at Bench B?",
    skillFocus: [
      "Converting dense prose paragraphs into clean structured tables in the first 60 seconds",
      "Mastering fraction-percentage equivalents, weighted averages, and ratio shifts",
      "Securing high-accuracy marks without unforced transcription errors",
    ],
  },
];

const STAMINA_QUARTILES = [
  {
    window: "00–30 Minutes",
    phase: "Quartile I · Opening Calibration",
    readingPct: 58,
    solvingPct: 42,
    note: "Establish steady 240–270 WPM comprehension rhythm across English or Current Affairs without rushing initial stems.",
  },
  {
    window: "31–60 Minutes",
    phase: "Quartile II · Heavy Legal Reasoning Block",
    readingPct: 62,
    solvingPct: 38,
    note: "Peak cognitive load: dense principle-fact passages demand disciplined clause underlining before option scan.",
  },
  {
    window: "61–90 Minutes",
    phase: "Quartile III · Logical Deduction Transition",
    readingPct: 55,
    solvingPct: 45,
    note: "Guard against mid-paper reading drift where closely worded assumption options trigger 0.25 negative slips.",
  },
  {
    window: "91–120 Minutes",
    phase: "Quartile IV · Caselet DI & Fatigue Control",
    readingPct: 40,
    solvingPct: 60,
    note: "Final-quarter stamina test: clean tabular extraction in Quantitative Caselets protects net percentile rank.",
  },
];

const RATIONALE_PILLARS = [
  {
    code: "RATIONALE 01",
    title: "Ratio Decidendi & Operative Rule Extraction",
    body:
      "Every Legal Reasoning explanation isolates the exact operative condition, exception, and burden of proof embedded inside the passage — showing you which sentence governs the fact situation and which sentences are merely background narrative.",
  },
  {
    code: "RATIONALE 02",
    title: "Close-Option Elimination Protocol",
    body:
      "In CLAT and AILET, two options frequently reach the right verdict ('Liable' or 'Not Liable') for subtly different reasons. Written keys dissect why Option B distorts causation while Option C mirrors the passage rule faithfully.",
  },
  {
    code: "RATIONALE 03",
    title: "Extraneous Knowledge Guardrail",
    body:
      "Post-test diagnostics flag questions where aspirants apply external IPC/BNS or contract-law memory that contradicts a hypothetical or modified rule explicitly provided inside the comprehension prompt.",
  },
];

const FAQS = [
  {
    q: "Are the CLAT mock tests aligned with the 120-question passage-based format?",
    a: "Yes. Every CLAT UG mock strictly follows the 120-question, 120-minute passage comprehension blueprint across English Language, Current Affairs including General Knowledge, Legal Reasoning, Logical Reasoning, and Caselet Quantitative Techniques with +1 and -0.25 marking.",
  },
  {
    q: "How do the AILET and MH CET Law tests differ from CLAT mocks on the platform?",
    a: "AILET mocks simulate NLU Delhi's 150-question, 120-minute structure with deep analytical/logical deduction sets, whereas MH CET Law mocks follow the 120-question zero-negative-marking speed pattern covering standalone legal aptitude, polity, reasoning, English, and basic mathematics.",
  },
  {
    q: "How are Quantitative Techniques questions structured in the Law test series?",
    a: "Rather than isolated textbook algebra, CLAT Quantitative Techniques mocks use paragraph-based numerical caselets and data passages testing ratios, percentages, averages, and proportional comparisons.",
  },
  {
    q: "Does ExamBoost include live classes, recorded lectures, or video solutions?",
    a: "No. ExamBoost is strictly an online mock test series platform. All packages deliver timed CBT simulations, sectional passage drills, detailed written principle-fact explanations, and reading-stamina analytics.",
  },
];

function readProductMeta(product: CatalogSeriesProduct) {
  const rec = product as unknown as Record<string, unknown>;
  const subtitle =
    typeof rec.subtitle === "string" && rec.subtitle.trim()
      ? rec.subtitle
      : typeof rec.shortDescription === "string" && rec.shortDescription.trim()
      ? rec.shortDescription
      : typeof rec.description === "string" && rec.description.trim()
      ? rec.description
      : "Online passage-based mock examination series engineered for CLAT, AILET, and Law Entrance tests.";
  const mrp =
    typeof rec.mrp === "number" && rec.mrp > product.sellingPrice
      ? rec.mrp
      : typeof rec.originalPrice === "number" &&
        rec.originalPrice > product.sellingPrice
      ? rec.originalPrice
      : null;
  const totalTests =
    typeof rec.totalTests === "number" && rec.totalTests > 0
      ? `${rec.totalTests} Mock Papers`
      : typeof rec.testsCount === "number" && rec.testsCount > 0
      ? `${rec.testsCount} Mock Papers`
      : typeof rec.testCount === "number" && rec.testCount > 0
      ? `${rec.testCount} Mock Papers`
      : typeof rec.testsLabel === "string" && rec.testsLabel.trim()
      ? rec.testsLabel
      : null;
  const validity =
    typeof rec.validity === "string" && rec.validity.trim()
      ? rec.validity
      : typeof rec.validityLabel === "string" && rec.validityLabel.trim()
      ? rec.validityLabel
      : typeof rec.validityDays === "number" && rec.validityDays > 0
      ? `${rec.validityDays} Days Validity`
      : null;
  const features = Array.isArray(rec.features)
    ? rec.features.filter(
        (x): x is string => typeof x === "string" && x.trim().length > 0
      )
    : Array.isArray(rec.highlights)
    ? rec.highlights.filter(
        (x): x is string => typeof x === "string" && x.trim().length > 0
      )
    : [];
  const badge =
    typeof rec.badge === "string" && rec.badge.trim()
      ? rec.badge
      : typeof rec.tag === "string" && rec.tag.trim()
      ? rec.tag
      : "Live Legal Dossier";

  return { subtitle, mrp, totalTests, validity, features, badge };
}

export default function LawClient({
  initialProducts,
  initialError,
}: LawClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "law",
    routePath: "/exams/law",
    accentColor: "#4A256D",
    initialProducts,
    initialError,
  });

  const [activePassageTab, setActivePassageTab] = useState<string>("legal");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedPassage =
    PASSAGE_SECTIONS.find((s) => s.id === activePassageTab) ??
    PASSAGE_SECTIONS[0];

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1D1428] pt-20 font-sans">
      {/* SECTION 1: LEGAL EDITORIAL SPLIT HERO */}
      <section className="bg-[#FBF9F5] border-b border-[#DFD6EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          {/* Journal Masthead Rule */}
          <div className="border-y border-[#DFD6EA] py-2.5 mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#4A256D]">
            <span className="inline-flex items-center gap-2">
              <Scale className="w-3.5 h-3.5" />
              <span>LAW ENTRANCE EXAMINATIONS • CLAT • AILET • STATE LAW CETs</span>
            </span>
            <span className="text-[#5A4B6C]">
              CASELET & PASSAGE COMPREHENSION TEST SERIES
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial Typography */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A256D] mb-4">
                Judicial Reasoning & Reading Stamina Platform
              </p>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#1D1428] leading-[1.1] tracking-tight mb-6">
                Master Dense Passages, Principle-Fact Logic, and 120-Minute Endurance.
              </h1>

              <p className="text-base sm:text-lg text-[#483B59] leading-relaxed max-w-2xl mb-8">
                Modern law entrances reward disciplined reading speed and clinical option
                elimination over rote legal memorization. Practice full-length passage-based mocks
                and sectional caselets built specifically for CLAT UG, AILET, MH CET Law, and
                university law entrances.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 mb-10">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="px-7 py-4 bg-[#4A256D] hover:bg-[#381B54] text-[#FFFFFF] font-bold text-sm sm:text-base tracking-wide transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <span>Explore Law Test Series</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("passage-simulator")}
                  className="px-7 py-4 bg-[#FFFFFF] hover:bg-[#F3EEF8] text-[#1D1428] border border-[#DFD6EA] font-bold text-sm sm:text-base tracking-wide transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <BookMarked className="w-4 h-4 text-[#4A256D]" />
                  <span>Try Passage Framework</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 bg-[#FFFFFF] border border-[#DFD6EA]">
                {[
                  {
                    label: "CLAT Format",
                    val: "120 Passages/Qs",
                    note: "120 Mins · +1 / -0.25",
                  },
                  {
                    label: "AILET Format",
                    val: "150 Questions",
                    note: "Analytical Logic Core",
                  },
                  {
                    label: "Quant Style",
                    val: "Caselet DI",
                    note: "Prose-to-Table Sets",
                  },
                  {
                    label: "Rationales",
                    val: "Ratio Analysis",
                    note: "Close-Option Keys",
                  },
                ].map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`p-4 ${
                      idx < 3 ? "border-b sm:border-b-0 sm:border-r border-[#DFD6EA]" : ""
                    }`}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#4A256D] mb-1">
                      {stat.label}
                    </p>
                    <p className="font-serif font-bold text-base text-[#1D1428]">
                      {stat.val}
                    </p>
                    <p className="text-xs text-[#5E5070] mt-0.5">{stat.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Layered Legal Dossier featuring /law_exam_aspirant.png + Legal Principle Excerpt */}
            <div className="lg:col-span-5">
              <div className="bg-[#FFFFFF] border border-[#DFD6EA] p-4 sm:p-5 shadow-xs">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#DFD6EA]">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A256D]">
                    Caselet Dossier · Specimen I
                  </span>
                  <span className="px-2.5 py-0.5 bg-[#1D1428] text-[#FFFFFF] text-[10px] font-bold uppercase tracking-widest">
                    CLAT / AILET Standard
                  </span>
                </div>

                <div className="border border-[#DFD6EA] bg-[#FBF9F5] overflow-hidden mb-4">
                  <img
                    src="/law_exam_aspirant.png"
                    alt="Law entrance aspirant reading caselet comprehension passages"
                    className="w-full h-[230px] sm:h-[250px] object-cover object-center block"
                  />
                </div>

                {/* Authentic Legal Principle & Fact-Situation Passage Excerpt Card */}
                <div className="bg-[#FBF9F5] border border-[#DFD6EA] p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A256D]">
                      Legal Principle & Fact-Situation Excerpt
                    </span>
                    <ScrollText className="w-3.5 h-3.5 text-[#4A256D]" />
                  </div>
                  <p className="font-serif text-xs sm:text-[13px] text-[#1D1428] leading-relaxed mb-2.5">
                    <strong>Principle:</strong> An acceptance must be absolute and unqualified; any
                    purported acceptance that introduces a material modification operates as a
                    counter-offer and extinguishes the original proposal.
                  </p>
                  <p className="text-xs text-[#483B59] leading-relaxed border-t border-[#DFD6EA] pt-2">
                    <strong>Fact Situation:</strong> R offers to sell 400 archival law volumes to S
                    for INR 80,000 payable upon delivery. S replies agreeing to purchase at INR
                    80,000 payable in two 60-day instalments...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: LAW ENTRANCE EXAMINATION DOSSIERS (BRIEF 01..04) */}
      <section className="bg-[#FFFFFF] border-b border-[#DFD6EA] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A256D] mb-2">
                Journal Index · Examination Dossiers
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1D1428] tracking-tight">
                Numbered Law Entrance Examination Briefs
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#483B59] max-w-xl">
              Each national and state law entrance enforces a distinct trade-off between dense
              editorial comprehension, analytical reasoning depth, and attempt velocity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEGAL_BRIEFS.map((brief) => (
              <div
                key={brief.briefNo}
                className="bg-[#FBF9F5] border border-[#DFD6EA] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#DFD6EA]">
                    <span className="px-3 py-1 bg-[#4A256D] text-[#FFFFFF] text-[11px] font-bold uppercase tracking-[0.18em]">
                      {brief.briefNo}
                    </span>
                    <span className="text-xs font-bold text-[#4A256D]">
                      {brief.authorityNote}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1D1428] mb-3">
                    {brief.title}
                  </h3>
                  <p className="text-sm text-[#483B59] leading-relaxed mb-5">
                    {brief.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {brief.domains.map((dom) => (
                      <span
                        key={dom}
                        className="px-2.5 py-1 bg-[#FFFFFF] border border-[#DFD6EA] text-[11px] font-bold uppercase tracking-wider text-[#1D1428]"
                      >
                        {dom}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#DFD6EA] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => checkout.scrollToSection("catalog")}
                    className="text-xs font-bold uppercase tracking-wider text-[#4A256D] hover:text-[#1D1428] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Inspect Matching Series</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    href="/exams"
                    className="text-xs font-semibold text-[#5E5070] hover:text-[#1D1428] underline"
                  >
                    All Categories
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE LAW TEST SERIES CATALOG */}
      <section
        id="catalog"
        className="bg-[#FBF9F5] border-b border-[#DFD6EA] py-16 lg:py-20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A256D] mb-2">
                Live Catalog · Law Entrance Mock Dossiers
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1D1428] tracking-tight">
                Law Entrance Online Test Series
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/exams"
                className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#F2ECF8] border border-[#DFD6EA] text-xs font-bold uppercase tracking-wider text-[#1D1428] transition-colors"
              >
                Central Exam Catalog
              </Link>
              <Link
                href="/dashboard"
                className="px-4 py-2.5 bg-[#1D1428] hover:bg-[#4A256D] text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors"
              >
                Student Dashboard
              </Link>
            </div>
          </div>

          {checkout.catalogError && (
            <div className="mb-6 p-4 bg-[#FFFFFF] border border-[#DFD6EA] text-sm text-[#1D1428] flex items-center justify-between gap-4">
              <span>
                <strong>Catalog Sync Notice:</strong> {checkout.catalogError}
              </span>
              <Link
                href="/exams"
                className="text-xs font-bold uppercase tracking-wider text-[#4A256D] underline shrink-0"
              >
                Open Main Directory
              </Link>
            </div>
          )}

          {checkout.products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {checkout.products.map((product) => {
                const meta = readProductMeta(product);
                const owned = checkout.isOwned(product.id);
                return (
                  <div
                    key={product.id}
                    className="bg-[#FFFFFF] border border-[#DFD6EA] p-6 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-2.5 py-1 bg-[#FBF9F5] border border-[#DFD6EA] text-[11px] font-bold uppercase tracking-wider text-[#4A256D]">
                          {meta.badge}
                        </span>
                        {owned && (
                          <span className="px-2.5 py-1 bg-[#4A256D] text-[#FFFFFF] text-[11px] font-bold uppercase tracking-wider">
                            Enrolled
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-xl font-bold text-[#1D1428] mb-2 leading-snug">
                        {product.title}
                      </h3>
                      <p className="text-sm text-[#483B59] leading-relaxed mb-5">
                        {meta.subtitle}
                      </p>

                      {(meta.totalTests || meta.validity) && (
                        <div className="flex flex-wrap gap-2 mb-5 pb-4 border-b border-[#DFD6EA]">
                          {meta.totalTests && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FBF9F5] border border-[#DFD6EA] text-xs font-semibold text-[#1D1428]">
                              <FileText className="w-3.5 h-3.5 text-[#4A256D]" />
                              {meta.totalTests}
                            </span>
                          )}
                          {meta.validity && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FBF9F5] border border-[#DFD6EA] text-xs font-semibold text-[#1D1428]">
                              <Clock className="w-3.5 h-3.5 text-[#4A256D]" />
                              {meta.validity}
                            </span>
                          )}
                        </div>
                      )}

                      {meta.features.length > 0 && (
                        <ul className="space-y-2 mb-6">
                          {meta.features.slice(0, 4).map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs text-[#483B59]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#4A256D] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#DFD6EA]">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E5070] block">
                            Enrollment Fee
                          </span>
                          <div className="flex items-baseline gap-2">
                            <span className="font-serif text-2xl font-bold text-[#1D1428]">
                              {product.sellingPrice > 0
                                ? formatINR(product.sellingPrice)
                                : "Inspect Dossier"}
                            </span>
                            {meta.mrp && (
                              <span className="text-xs text-[#756688] line-through">
                                {formatINR(meta.mrp)}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="text-xs font-bold uppercase tracking-wider text-[#4A256D] hover:underline cursor-pointer"
                        >
                          Package Details
                        </button>
                      </div>

                      {owned ? (
                        <button
                          type="button"
                          onClick={checkout.goToDashboard}
                          className="w-full py-3.5 bg-[#1D1428] hover:bg-[#4A256D] text-[#FFFFFF] text-sm font-bold transition-colors cursor-pointer"
                        >
                          Access in Dashboard
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => checkout.handleBuyNow(product)}
                          className="w-full py-3.5 bg-[#4A256D] hover:bg-[#381B54] text-[#FFFFFF] text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>Enroll in Series</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div>
              <div className="bg-[#FFFFFF] border border-[#DFD6EA] p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4A256D] mb-1">
                    Catalog Status · Law Entrance Series Architecture
                  </p>
                  <p className="text-sm text-[#483B59]">
                    Live CLAT, AILET, and State Law CET enrollment batches synchronize directly from
                    the central test catalog. Inspect our four structured legal examination tracks
                    below or view active series in the main catalog.
                  </p>
                </div>
                <Link
                  href="/exams"
                  className="px-5 py-3 bg-[#4A256D] hover:bg-[#381B54] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider shrink-0 text-center transition-colors"
                >
                  Browse Central Catalog
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {LAW_BLUEPRINT_PACKAGES.map((item) => (
                  <div
                    key={item.docket}
                    className="bg-[#FFFFFF] border border-[#DFD6EA] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 bg-[#FBF9F5] border border-[#DFD6EA] text-[11px] font-bold uppercase tracking-wider text-[#4A256D]">
                          {item.category}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#5E5070]">
                          {item.docket}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#1D1428] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs font-bold uppercase tracking-wide text-[#4A256D] mb-2.5">
                        {item.scope}
                      </p>
                      <p className="text-sm text-[#483B59] leading-relaxed mb-6">
                        {item.components}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#DFD6EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#5E5070]">
                        Structured Dossier Blueprint
                      </span>
                      <div className="flex items-center gap-2">
                        <Link
                          href="/exams"
                          className="px-4 py-2.5 bg-[#4A256D] hover:bg-[#381B54] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>View All Series</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href="/dashboard"
                          className="px-4 py-2.5 bg-[#FBF9F5] hover:bg-[#EFE9F6] border border-[#DFD6EA] text-[#1D1428] text-xs font-bold uppercase tracking-wider transition-colors"
                        >
                          Dashboard
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE 5-SECTION CLAT/AILET PASSAGE EXPLORER */}
      <section
        id="passage-simulator"
        className="bg-[#FFFFFF] border-b border-[#DFD6EA] py-16 lg:py-20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A256D] mb-2">
              Caselet Simulator · 5-Section Passage Architecture
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1D1428] tracking-tight mb-3">
              Interactive CLAT & AILET Passage Framework Explorer
            </h2>
            <p className="text-sm sm:text-base text-[#483B59] leading-relaxed">
              Toggle across all five comprehension sections to inspect passage prose density,
              representative question stems, and targeted deductive skills trained inside our mocks.
            </p>
          </div>

          {/* 5 Section Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#DFD6EA] bg-[#FBF9F5] mb-8">
            {PASSAGE_SECTIONS.map((sec, idx) => {
              const active = sec.id === selectedPassage.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActivePassageTab(sec.id)}
                  className={`px-4 py-3.5 text-left transition-colors cursor-pointer ${
                    idx < 4 ? "border-b lg:border-b-0 lg:border-r border-[#DFD6EA]" : ""
                  } ${
                    active
                      ? "bg-[#4A256D] text-[#FFFFFF]"
                      : "bg-[#FBF9F5] hover:bg-[#FFFFFF] text-[#1D1428]"
                  }`}
                >
                  <span
                    className={`block text-[10px] font-bold uppercase tracking-widest mb-1 ${
                      active ? "text-[#DFD6EA]" : "text-[#4A256D]"
                    }`}
                  >
                    Section 0{idx + 1}
                  </span>
                  <span className="font-serif font-bold text-sm block leading-snug">
                    {sec.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Passage Dossier View */}
          <div className="border border-[#DFD6EA] bg-[#FBF9F5] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-[#DFD6EA]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#4A256D] block">
                  {selectedPassage.weightageNote}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1D1428] mt-0.5">
                  {selectedPassage.tabLabel}
                </h3>
              </div>
              <span className="px-3 py-1.5 bg-[#FFFFFF] border border-[#DFD6EA] text-xs font-bold text-[#1D1428]">
                {selectedPassage.passageLength}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DFD6EA] p-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#4A256D] mb-3">
                  <BookOpen className="w-4 h-4" />
                  <span>{selectedPassage.excerptHeading}</span>
                </div>
                <p className="font-serif text-sm sm:text-base text-[#1D1428] leading-relaxed border-l-2 border-[#4A256D] pl-4 py-1 mb-5">
                  {selectedPassage.excerptText}
                </p>
                <div className="bg-[#FBF9F5] border border-[#DFD6EA] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#4A256D] mb-1.5">
                    Representative Question Stem
                  </p>
                  <p className="text-sm font-semibold text-[#1D1428] leading-relaxed">
                    {selectedPassage.sampleQuestionStem}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#DFD6EA] p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#4A256D] mb-3">
                  Targeted Analytical Skills
                </p>
                <ul className="space-y-3.5 mb-6">
                  {selectedPassage.skillFocus.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-sm text-[#483B59] leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#4A256D] shrink-0 mt-0.5" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-[#DFD6EA]">
                  <button
                    type="button"
                    onClick={() => checkout.scrollToSection("catalog")}
                    className="w-full py-3 bg-[#4A256D] hover:bg-[#381B54] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Practice Full Passages in Series</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: READING SPEED (WPM) & 120-MINUTE STAMINA ANALYTICS VISUALIZATION */}
      <section className="bg-[#FBF9F5] border-b border-[#DFD6EA] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A256D] mb-2">
                Endurance Diagnostics · WPM & Pacing
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1D1428] tracking-tight mb-4">
                Passage-Reading Time vs Question-Solving Time
              </h2>
              <p className="text-sm sm:text-base text-[#483B59] leading-relaxed mb-6">
                A 120-minute CLAT or AILET paper demands sustained comprehension across roughly
                18,000 to 22,000 words of dense editorial, legal, and numerical prose. Most rank
                slippage occurs in the final 30 minutes when reading fatigue triggers hasty option
                selection and -0.25 negative marks.
              </p>

              <div className="bg-[#FFFFFF] border border-[#DFD6EA] p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#DFD6EA] pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1D1428]">
                    Target Stamina Benchmarks
                  </span>
                  <Gauge className="w-4 h-4 text-[#4A256D]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#FBF9F5] border border-[#DFD6EA] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#4A256D]">
                      Optimal Reading Rate
                    </p>
                    <p className="font-serif text-xl font-bold text-[#1D1428] mt-1">
                      230–280 WPM
                    </p>
                    <p className="text-xs text-[#5E5070] mt-0.5">
                      Comprehension without re-reading
                    </p>
                  </div>
                  <div className="bg-[#FBF9F5] border border-[#DFD6EA] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#4A256D]">
                      5-Q Passage Budget
                    </p>
                    <p className="font-serif text-xl font-bold text-[#1D1428] mt-1">
                      4.5–5.0 Mins
                    </p>
                    <p className="text-xs text-[#5E5070] mt-0.5">
                      ~2.5m read + ~2.5m stems
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DFD6EA] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-[#DFD6EA]">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1D1428]">
                    120-Minute Paper Quartile Allocation Chart
                  </h3>
                  <p className="text-xs text-[#5E5070] mt-0.5">
                    Solid split between Passage-Reading share and Question-Solving share across 4×30m blocks
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 text-[#4A256D]">
                    <span className="w-3 h-3 bg-[#4A256D] inline-block" />
                    Reading
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#1D1428]">
                    <span className="w-3 h-3 bg-[#1D1428] inline-block" />
                    Solving
                  </span>
                </div>
              </div>

              <div className="space-y-5">
                {STAMINA_QUARTILES.map((q) => (
                  <div
                    key={q.window}
                    className="bg-[#FBF9F5] border border-[#DFD6EA] p-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5">
                      <span className="font-serif font-bold text-base text-[#1D1428]">
                        {q.phase}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#4A256D]">
                        {q.window}
                      </span>
                    </div>

                    {/* Segmented Solid Bar (Zero Gradients) */}
                    <div className="w-full h-4 border border-[#DFD6EA] bg-[#FFFFFF] flex mb-2">
                      <div
                        className="h-full bg-[#4A256D]"
                        style={{ width: `${q.readingPct}%` }}
                        title={`Passage Reading: ${q.readingPct}%`}
                      />
                      <div
                        className="h-full bg-[#1D1428]"
                        style={{ width: `${q.solvingPct}%` }}
                        title={`Question Solving: ${q.solvingPct}%`}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#5E5070] mb-2">
                      <span>Passage Reading: {q.readingPct}%</span>
                      <span>Question Stems: {q.solvingPct}%</span>
                    </div>

                    <p className="text-xs text-[#483B59] leading-relaxed">
                      {q.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: PRINCIPLE-FACT APPLICATION & DETAILED LEGAL RATIONALE ARCHITECTURE */}
      <section className="bg-[#FFFFFF] border-b border-[#DFD6EA] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A256D] mb-2">
                Post-Test Review · Legal Rationale Architecture
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1D1428] tracking-tight">
                How Post-Test Explanations Dissect Ratio & Inference
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#483B59] max-w-xl">
              Taking a mock only improves scores when post-test review exposes why a tempting
              second-best option failed the passage’s exact threshold.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {RATIONALE_PILLARS.map((item) => (
              <div
                key={item.code}
                className="bg-[#FBF9F5] border border-[#DFD6EA] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#DFD6EA]">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A256D]">
                      {item.code}
                    </span>
                    <SplitSquareVertical className="w-4 h-4 text-[#4A256D]" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1D1428] mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#483B59] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: LAW ENTRANCE FAQ ACCORDION + SOLID #1D1428 / #4A256D CLOSING BRIEF */}
      <section id="faq" className="bg-[#FBF9F5] py-16 lg:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto mb-16">
            <div className="text-center mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A256D] mb-2">
                Editorial Clarifications · Law Entrance FAQs
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1D1428] tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-[#FFFFFF] border border-[#DFD6EA]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-serif font-bold text-base sm:text-lg text-[#1D1428]">
                        {faq.q}
                      </span>
                      <span
                        className={`w-8 h-8 border border-[#DFD6EA] flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#4A256D] text-[#FFFFFF]"
                            : "bg-[#FBF9F5] text-[#1D1428]"
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-2 border-t border-[#DFD6EA] text-sm text-[#483B59] leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solid #1D1428 / #4A256D Closing Brief inside Section 7 */}
          <div className="bg-[#1D1428] border border-[#4A256D] p-8 sm:p-12 text-[#FFFFFF]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="inline-block px-3 py-1 bg-[#4A256D] text-[#FFFFFF] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
                  CLAT · AILET · MH CET LAW · SLAT TEST SERIES
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-3">
                  Build Unshakeable Passage Comprehension Before Exam Day.
                </h3>
                <p className="text-sm sm:text-base text-[#DFD6EA] max-w-2xl leading-relaxed">
                  Explore live Law Entrance mock packages or test your principle-fact discipline
                  across all five passage frameworks.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="w-full px-6 py-4 bg-[#4A256D] hover:bg-[#5E308A] text-[#FFFFFF] font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Explore Law Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/exams"
                  className="w-full px-6 py-3.5 bg-transparent hover:bg-[#2A1D3A] text-[#FFFFFF] border border-[#4A256D] font-bold text-xs uppercase tracking-wider text-center transition-colors"
                >
                  Browse All Exam Series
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
