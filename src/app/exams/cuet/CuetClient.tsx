"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  FileCheck2,
  Grid,
  Layers,
  ListChecks,
  SlidersHorizontal,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "@/app/exams/components/useCategoryCatalogCheckout";

interface CuetClientProps {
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
      ? `${countCandidate} CBT Mocks`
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

type DomainStreamKey =
  | "science"
  | "commerce"
  | "humanities"
  | "languages"
  | "general_test";

const DOMAIN_NAVIGATOR_DATA: Record<
  DomainStreamKey,
  {
    sectionCode: string;
    tabTitle: string;
    heading: string;
    cbtRuleBadge: string;
    syllabusAnchor: string;
    subjects: {
      name: string;
      ncertScope: string;
      questionFocus: string;
    }[];
  }
> = {
  science: {
    sectionCode: "SECTION II • STEM DOMAINS",
    tabTitle: "Science Domains",
    heading: "Science Stream Domains — NCERT Class 12 Precision & Numerical Pacing",
    cbtRuleBadge: "+5 Correct · -1 Incorrect · Strict Timed Domain CBT",
    syllabusAnchor:
      "Framed strictly within NCERT Class 12 chapters—balancing sub-60-second numericals with textbook-diagram, assertion-reason, and match-list items.",
    subjects: [
      {
        name: "Physics",
        ncertScope: "Electrostatics, Current, Magnetism, Optics, Dual Nature, Atoms/Nuclei & Semiconductors",
        questionFocus: "Formula-ratio shortcuts, graph slopes, and NCERT Blue-Box conceptual assertions.",
      },
      {
        name: "Chemistry",
        ncertScope: "Solutions, Electrochemistry, Kinetics, d/f-Block, Coordination, Organic Named Reactions & Biomolecules",
        questionFocus: "Reagent sequence matching, periodic exceptions, and NCERT Intext numerical drills.",
      },
      {
        name: "Mathematics / Applied Math",
        ncertScope: "Relations/Matrices, Calculus, Differential Equations, Vectors/3D, LPP & Probability",
        questionFocus: "Two-pass time management separating rapid matrix/vector items from integration steps.",
      },
      {
        name: "Biology",
        ncertScope: "Reproduction, Genetics & Molecular Basis, Evolution, Human Welfare, Biotech & Ecology",
        questionFocus: "Exact NCERT line-by-line statement pairs, scientist attributions, and process chronology.",
      },
    ],
  },
  commerce: {
    sectionCode: "SECTION II • COMMERCE DOMAINS",
    tabTitle: "Commerce Domains",
    heading: "Commerce Stream Domains — Zero-Slip Accuracy for High-Cutoff Programs",
    cbtRuleBadge: "+5 Correct · -1 Incorrect · Case-Passage & Ledger Logic",
    syllabusAnchor:
      "Targets B.Com (Hons), Economics (Hons), and BMS/BBA university mappings where avoiding single -1 careless slips determines top normalized percentiles.",
    subjects: [
      {
        name: "Accountancy",
        ncertScope: "Partnership Firms, Reconstitution/Dissolution, Share & Debenture Capital, Financial Statement Ratios & Cash Flow",
        questionFocus: "Goodwill/forfeiture micro-calculations, Schedule III classification, and sequence of accounting steps.",
      },
      {
        name: "Business Studies",
        ncertScope: "Principles & Functions of Management, Business Environment, Financial Markets, Marketing & Consumer Protection",
        questionFocus: "5-question management case-study passages and process-order chronology.",
      },
      {
        name: "Economics / Business Eco",
        ncertScope: "Introductory Microeconomics, National Income, Money/Banking, Budget, BoP & Indian Economic Development",
        questionFocus: "Policy timeline matching, multiplier numericals, and post-1991 reform comparative statements.",
      },
      {
        name: "Entrepreneurship",
        ncertScope: "Entrepreneurial Opportunity, Planning, Marketing, Mergers, Franchising & Resource Mobilization",
        questionFocus: "Case identification of growth strategies, ROI/break-even metrics, and NCERT glossary definitions.",
      },
    ],
  },
  humanities: {
    sectionCode: "SECTION II • HUMANITIES DOMAINS",
    tabTitle: "Humanities Domains",
    heading: "Humanities & Social Sciences — Source Boxes, Maps & Chronology Mastery",
    cbtRuleBadge: "+5 Correct · -1 Incorrect · NCERT Source & Timeline Matrix",
    syllabusAnchor:
      "Extracts granular questions directly from NCERT Themes, Contemporary World/Indian Politics, and Human Geography sidebars, timelines, and primary excerpts.",
    subjects: [
      {
        name: "History",
        ncertScope: "Themes in Indian History Parts I, II & III (Harappan Archaeology through Framing of the Constitution)",
        questionFocus: "Traveler/chronicler excerpts, dynastic & nationalist event sequencing, and List-I/List-II site matching.",
      },
      {
        name: "Political Science",
        ncertScope: "Contemporary World Politics & Politics in India Since Independence",
        questionFocus: "Treaty/summit chronology, coalition & constitutional milestone assertions, and regional organization pairs.",
      },
      {
        name: "Geography",
        ncertScope: "Fundamentals of Human Geography & India: People and Economy",
        questionFocus: "Demographic transition data, transport corridors, mineral/crop distribution, and spatial case passages.",
      },
      {
        name: "Sociology & Psychology",
        ncertScope: "Indian Society & Social Change; Psychological Attributes, Self, Disorders, Therapy & Social Cognition",
        questionFocus: "Thinker-concept pairing, clinical/social scenario classification, and NCERT box terminology.",
      },
    ],
  },
  languages: {
    sectionCode: "SECTION IA / IB • LANGUAGES",
    tabTitle: "Section IA/IB Languages",
    heading: "Section I Languages — Reading Speed, Contextual Vocabulary & Syntax",
    cbtRuleBadge: "+5 Correct · -1 Incorrect · 3 Passage Genres + Verbal Ability",
    syllabusAnchor:
      "Compulsory across nearly all Central University eligibility combinations; rewards sub-6-minute multi-passage comprehension and zero-guess idiom accuracy.",
    subjects: [
      {
        name: "Reading Comprehension (3 Genres)",
        ncertScope: "Factual Passages, Narrative Passages, and Literary / Poetic Extracts",
        questionFocus: "Inference under time pressure, figure-of-speech recognition, and central theme extraction.",
      },
      {
        name: "Verbal Ability & Rearrangement",
        ncertScope: "P-Q-R-S Clause Ordering, Active/Passive, Narration & Transformation",
        questionFocus: "Connector-pronoun pairing to eliminate three distractors in under 30 seconds.",
      },
      {
        name: "Contextual Lexicon & Usage",
        ncertScope: "Synonyms/Antonyms in Context, Phrasal Verbs, Idioms, One-Word Substitutes & Spelling/Analogy",
        questionFocus: "High-frequency academic vocabulary tested inside sentence context rather than isolated word lists.",
      },
    ],
  },
  general_test: {
    sectionCode: "SECTION III • GENERAL TEST",
    tabTitle: "Section III General Test",
    heading: "Section III General Test — Quantitative, Logical & General Awareness Sprint",
    cbtRuleBadge: "+5 Correct · -1 Incorrect · High-Tempo Multi-Skill CBT",
    syllabusAnchor:
      "Essential for BMS/BBA, Integrated Law, Journalism, B.Voc, and cross-stream university switches; demands rapid triage across three distinct cognitive modes.",
    subjects: [
      {
        name: "Quantitative & Numerical Reasoning",
        ncertScope: "Grade-8/10 Applied Arithmetic, Percentages, Ratios, Time-Work, Mensuration, Geometry & Basic Statistics",
        questionFocus: "Fast mental calculation and unit-digit/ratio verification under strict per-minute budgets.",
      },
      {
        name: "Logical & Analytical Reasoning",
        ncertScope: "Series, Coding-Decoding, Blood Relations, Clocks/Calendars, Syllogisms, Seating & Non-Verbal Patterns",
        questionFocus: "Instant pattern recognition and skipping time-consuming multi-variable puzzles on Pass 1.",
      },
      {
        name: "General Knowledge & Current Affairs",
        ncertScope: "Indian Polity/History/Science Basics, Books/Awards, National Schemes & International Organizations",
        questionFocus: "Strict anti-guessing discipline to protect +5 aptitude gains from -1 GK speculation.",
      },
    ],
  },
};

const CUET_BLUEPRINTS = [
  {
    code: "CUET-SCI-COMB",
    title: "CUET Science Stream Combination Blueprint",
    scope: "Physics · Chemistry · Maths / Biology + English & General Test",
    summary:
      "Structured for B.Sc. (Hons), B.Tech (CIC/Central Univs), and STEM combinations requiring rapid switching between NCERT numericals and line-by-line theory assertions.",
    bullets: [
      "Domain-wise full CBT papers calibrated strictly to Class 12 NCERT scope",
      "Case-study, Assertion-Reason, and Match-the-List stem distributions",
      "Written chapter-cited answer keys with step-by-step numerical derivations",
    ],
  },
  {
    code: "CUET-COM-COMB",
    title: "CUET Commerce & Management Admission Blueprint",
    scope: "Accountancy · Business Studies · Economics + Language & GT",
    summary:
      "Built for high-cutoff Commerce and Management combinations where protecting 100% raw accuracy against -1 negative leaks is decisive.",
    bullets: [
      "Accountancy financial/partnership speed mocks & BST caselet simulations",
      "Economics NCERT micro + Indian Economic Development timeline tests",
      "Section I English & Section III General Test timed combo practice",
    ],
  },
  {
    code: "CUET-HUM-COMB",
    title: "CUET Humanities & Social Sciences Blueprint",
    scope: "History · Pol. Science · Geography · Sociology + Language & GT",
    summary:
      "Targets BA (Hons) admissions with deep coverage of NCERT source excerpts, constitutional chronology, map corridors, and multi-statement traps.",
    bullets: [
      "Chronological ordering and 4-pair List-I/List-II matrix practice papers",
      "NCERT sidebar, box-item, and primary-source passage mock sets",
      "Error-type audit separating factual slips from modifier-word traps",
    ],
  },
];

const QUESTION_TYPOLOGIES = [
  {
    code: "TYPE 01",
    title: "Case-Study & Source Passages",
    tag: "5-Question Linked Stem",
    detail:
      "Extracts an NCERT experiment, financial balance sheet, management scenario, or historical chronicle followed by five linked conceptual MCQs requiring rapid anchor-line scanning.",
  },
  {
    code: "TYPE 02",
    title: "Statement & Assertion–Reason",
    tag: "Modifier-Word Precision",
    detail:
      "Pairs two verbatim or subtly altered NCERT Class 12 lines ('only', 'always', 'inversely') to test whether Reason (R) genuinely explains Assertion (A).",
  },
  {
    code: "TYPE 03",
    title: "Chronology & Match-the-List",
    tag: "List-I vs List-II Matrix",
    detail:
      "Tests 4-way mapping of reagents, constitutional events, authors, or economic policies—training rapid two-pair anchor elimination in under 25 seconds.",
  },
  {
    code: "TYPE 04",
    title: "Quantitative & Logical General Test",
    tag: "Section III Speed Triage",
    detail:
      "Combines applied arithmetic, data tables, spatial/verbal logic, and static GK to build high-tempo accuracy within strict Section III countdown timers.",
  },
];

const SPEED_ANALYTICS_BARS = [
  {
    bucket: "Pass 1 · Direct NCERT Recall & Match-List Anchors",
    avgSec: "26 sec / Q",
    barPercent: 86,
    barColor: "#5B3796",
    outcomeTag: "+5 High-Confidence Bank",
    note: "Rapid List-I/List-II elimination builds time surplus for numericals and passages.",
  },
  {
    bucket: "Pass 2 · Case-Study Passages & Multi-Step Numericals",
    avgSec: "64 sec / Q",
    barPercent: 68,
    barColor: "#1E1630",
    outcomeTag: "Time-Budgeted Execution",
    note: "Attempted using banked minutes from Pass 1 without rushing last-step arithmetic.",
  },
  {
    bucket: "Pass 3 · Ambiguous Two-Option Guesses (-1 Risk Zone)",
    avgSec: "78 sec / Q",
    barPercent: 28,
    barColor: "#7F65B0",
    outcomeTag: "Negative-Leakage Alert",
    note: "Analytics flags over-dwell guesses where -1 deductions erode top-percentile raw scores.",
  },
];

const PRACTICE_WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Map Your University Subject Combination",
    detail:
      "Align your Section I Language, Class 12 Domain subjects, and Section III General Test requirements according to target Central University program criteria.",
  },
  {
    step: "02",
    title: "Isolate Individual Weak Domains First",
    detail:
      "Run standalone timed CBT mocks in calculation-heavy or chronology-dense domains (such as Physics, Accountancy, or History) to eliminate -1 modifier traps.",
  },
  {
    step: "03",
    title: "Simulate Multi-Slot Back-to-Back Stamina",
    detail:
      "Attempt consecutive domain and language papers in a single sitting to condition concentration for multi-paper examination shifts.",
  },
  {
    step: "04",
    title: "Audit NCERT Chapter Gaps in Dashboard",
    detail:
      "Inspect written chapter-referenced solutions, per-question dwell time, and Assertion-Reason vs Match-List accuracy inside your Student Dashboard.",
  },
];

const CUET_FAQS = [
  {
    q: "Are the CUET UG domain test series strictly limited to the NCERT Class 12 syllabus?",
    a: "Yes. Domain subject papers are authored strictly within the rationalized Class 12 NCERT curriculum prescribed for CUET UG. Out-of-scope engineering or medical entrance derivations are excluded so your preparation stays calibrated to actual NTA question framing.",
  },
  {
    q: "Does the mock test runner replicate the NTA CBT palette and +5 / -1 marking scheme?",
    a: "Yes. Every test runs inside a desktop-authentic CBT interface featuring official question status indicators (Not Visited, Not Answered, Answered, Marked for Review, Answered & Marked for Review), countdown timers, and automatic +5 / -1 raw score computation.",
  },
  {
    q: "How are solutions presented after submitting a CUET mock test?",
    a: "ExamBoost operates strictly as an online test series and diagnostic analytics platform. Every question comes with a clear written explanation referencing the corresponding NCERT Class 12 unit, calculation steps, or elimination rule.",
  },
  {
    q: "Can I practice both Domain Subjects and Section I Languages / Section III General Test?",
    a: "Yes. Depending on the package you enroll in from the live catalog, you can practice Section IA/IB Language comprehension papers, Science/Commerce/Humanities Class 12 Domain mocks, and Section III General Test aptitude simulations.",
  },
  {
    q: "Where do my enrolled CUET packages appear after purchase?",
    a: "Immediately upon payment verification, your enrolled test series unlocks in your Student Dashboard (/dashboard), ready for timed CBT attempts and post-test accuracy review.",
  },
];

export default function CuetClient({
  initialProducts,
  initialError = null,
}: CuetClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "cuet",
    routePath: "/exams/cuet",
    accentColor: "#5B3796",
    initialProducts,
    initialError,
  });

  const [activeStream, setActiveStream] = useState<DomainStreamKey>("science");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const currentStream = DOMAIN_NAVIGATOR_DATA[activeStream];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1E1630] pt-20 font-sans antialiased selection:bg-[#5B3796] selection:text-[#FFFFFF]">
      {/* SECTION 1: MODERN UNIVERSITY ADMISSION SPLIT HERO */}
      <section className="bg-[#FFFFFF] border-b border-[#DCD2F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Admission Typography + 3-Pill Architecture */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#F3EFFB] border border-[#DCD2F0] text-[#5B3796] text-xs font-bold tracking-wider uppercase">
                <span className="w-2 h-2 bg-[#5B3796] inline-block" />
                <span>COMMON UNIVERSITY ENTRANCE TEST • CUET UG</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#1E1630] leading-[1.12]">
                NCERT Line-by-Line CBT Mocks for{" "}
                <span className="text-[#5B3796]">Central University Admissions.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#51456B] leading-relaxed max-w-xl">
                Practice high-accuracy online test series engineered around NTA&apos;s
                +5 / -1 scoring matrix. Master Case-Study passages, Assertion-Reason
                traps, and Match-the-List speed across Languages, Class 12 Domains,
                and the General Test.
              </p>

              {/* 3-Pill Architecture Indicator */}
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-[#F3EFFB] border border-[#DCD2F0] text-xs font-bold text-[#1E1630]">
                  Section I: Languages
                </span>
                <span className="px-3 py-1.5 bg-[#F3EFFB] border border-[#DCD2F0] text-xs font-bold text-[#5B3796]">
                  Section II: Domain Subjects
                </span>
                <span className="px-3 py-1.5 bg-[#F3EFFB] border border-[#DCD2F0] text-xs font-bold text-[#1E1630]">
                  Section III: General Test
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#5B3796] hover:bg-[#1E1630] text-[#FFFFFF] text-sm font-semibold tracking-wide transition-colors"
                >
                  <span>Explore CUET Test Series</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#domain-navigator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FFFFFF] hover:bg-[#F3EFFB] text-[#1E1630] border border-[#DCD2F0] text-sm font-semibold tracking-wide transition-colors"
                >
                  <span>Map Domain Subjects</span>
                </a>
              </div>
            </div>

            {/* Right Asymmetric Campus Archway Visual + NTA Domain Combination Preview */}
            <div className="lg:col-span-6">
              <div className="bg-[#F3EFFB] border border-[#DCD2F0] p-4 sm:p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                  {/* Campus Archway Photograph */}
                  <div className="sm:col-span-5 bg-[#FFFFFF] border border-[#DCD2F0] flex flex-col justify-between overflow-hidden">
                    <div className="aspect-[4/4] sm:aspect-auto sm:h-full w-full overflow-hidden">
                      <img
                        src="/cuet_exam_campus.png"
                        alt="Central university campus archway representing CUET UG admissions"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="px-3 py-2.5 bg-[#1E1630] text-[#FFFFFF] border-t border-[#DCD2F0]">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#DCD2F0]">
                        CENTRAL UNIVERSITIES
                      </div>
                      <div className="text-xs font-semibold mt-0.5">
                        Multi-Domain Merit CBT
                      </div>
                    </div>
                  </div>

                  {/* NTA Domain Combination Preview Card */}
                  <div className="sm:col-span-7 bg-[#FFFFFF] border border-[#DCD2F0] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#DCD2F0] pb-2.5 mb-3">
                        <div>
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#5B3796]">
                            NTA COMBINATION PREVIEW
                          </div>
                          <div className="text-sm font-extrabold text-[#1E1630]">
                            Multi-Paper Admission Matrix
                          </div>
                        </div>
                        <span className="px-2 py-0.5 bg-[#5B3796] text-[#FFFFFF] text-[10px] font-mono font-bold">
                          +5 / -1
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <div className="p-2.5 bg-[#F3EFFB] border border-[#DCD2F0]">
                          <div className="flex items-center justify-between text-xs font-bold text-[#1E1630]">
                            <span>Slot A · Language (Sec I)</span>
                            <span className="font-mono text-[#5B3796]">RC + Lexicon</span>
                          </div>
                          <div className="text-[11px] text-[#51456B] mt-0.5">
                            Factual, Narrative &amp; Literary Comprehension
                          </div>
                        </div>

                        <div className="p-2.5 bg-[#F3EFFB] border border-[#DCD2F0]">
                          <div className="flex items-center justify-between text-xs font-bold text-[#1E1630]">
                            <span>Slot B · 3 Class-12 Domains</span>
                            <span className="font-mono text-[#5B3796]">NCERT Core</span>
                          </div>
                          <div className="text-[11px] text-[#51456B] mt-0.5">
                            Science / Commerce / Humanities Domain Papers
                          </div>
                        </div>

                        <div className="p-2.5 bg-[#F3EFFB] border border-[#DCD2F0]">
                          <div className="flex items-center justify-between text-xs font-bold text-[#1E1630]">
                            <span>Slot C · General Test (Sec III)</span>
                            <span className="font-mono text-[#5B3796]">Quant · LR · GK</span>
                          </div>
                          <div className="text-[11px] text-[#51456B] mt-0.5">
                            Applied Aptitude &amp; Current Awareness Sprint
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-[#DCD2F0] flex items-center justify-between text-[11px] font-semibold text-[#1E1630]">
                      <span>Class 12 NCERT Strictly Aligned</span>
                      <span className="font-mono text-[#5B3796]">NTA Palette UI</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE CUET SUBJECT & STREAM NAVIGATOR */}
      <section id="domain-navigator" className="bg-[#F3EFFB] border-b border-[#DCD2F0] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5B3796]">
              SUBJECT &amp; STREAM NAVIGATOR
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1630] mt-1">
              Explore NCERT Class 12 Alignment Across All Three Sections
            </h2>
            <p className="text-sm sm:text-base text-[#51456B] mt-2">
              Filter by stream or compulsory section to inspect chapter coverage and
              CBT question construction inside ExamBoost mock papers.
            </p>
          </div>

          {/* 5 Filter Tabs */}
          <div className="mt-7 flex flex-wrap gap-2">
            {(
              [
                ["science", "Science Domains"],
                ["commerce", "Commerce Domains"],
                ["humanities", "Humanities Domains"],
                ["languages", "Section IA/IB Languages"],
                ["general_test", "Section III General Test"],
              ] as [DomainStreamKey, string][]
            ).map(([key, label]) => {
              const active = activeStream === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveStream(key)}
                  className={`px-4 py-2.5 border text-xs sm:text-sm font-bold transition-colors ${
                    active
                      ? "bg-[#5B3796] text-[#FFFFFF] border-[#5B3796]"
                      : "bg-[#FFFFFF] text-[#1E1630] border-[#DCD2F0] hover:bg-[#E7DFF7]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Active Stream Matrix Card */}
          <div className="mt-6 bg-[#FFFFFF] border border-[#DCD2F0] p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 border-b border-[#DCD2F0]">
              <div>
                <div className="text-xs font-mono font-bold text-[#5B3796]">
                  {currentStream.sectionCode}
                </div>
                <h3 className="text-xl font-extrabold text-[#1E1630] mt-1">
                  {currentStream.heading}
                </h3>
              </div>
              <span className="px-3 py-1.5 bg-[#F3EFFB] border border-[#DCD2F0] text-xs font-mono font-bold text-[#1E1630] self-start lg:self-auto">
                {currentStream.cbtRuleBadge}
              </span>
            </div>

            <p className="text-sm text-[#51456B] mt-4 leading-relaxed">
              {currentStream.syllabusAnchor}
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentStream.subjects.map((sub) => (
                <div
                  key={sub.name}
                  className="p-5 bg-[#F3EFFB] border border-[#DCD2F0] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#DCD2F0]">
                      <h4 className="text-base font-extrabold text-[#1E1630]">
                        {sub.name}
                      </h4>
                      <span className="px-2 py-0.5 bg-[#FFFFFF] border border-[#DCD2F0] text-[10px] font-mono font-bold uppercase text-[#5B3796]">
                        CBT READY
                      </span>
                    </div>
                    <div className="mt-3 text-xs text-[#51456B]">
                      <span className="font-bold text-[#1E1630]">
                        Syllabus Scope:{" "}
                      </span>
                      {sub.ncertScope}
                    </div>
                    <div className="mt-2 text-xs text-[#51456B]">
                      <span className="font-bold text-[#5B3796]">
                        Mock Emphasis:{" "}
                      </span>
                      {sub.questionFocus}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#DCD2F0] flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-[#51456B]">
                Every domain paper includes written NCERT unit-referenced answer
                explanations.
              </span>
              <a
                href="#catalog"
                className="font-bold text-[#5B3796] hover:text-[#1E1630]"
              >
                Check Available CUET Packages →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE CUET TEST SERIES CATALOG */}
      <section id="catalog" className="bg-[#FFFFFF] border-b border-[#DCD2F0] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCD2F0]">
            <div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5B3796]">
                CUET UG ONLINE TEST CATALOG
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1630] mt-1">
                Domain, Language &amp; Full-Stream Test Packages
              </h2>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#F3EFFB] hover:bg-[#DCD2F0] text-[#1E1630] border border-[#DCD2F0] text-xs font-semibold transition-colors self-start md:self-auto"
            >
              <span>My Enrolled Series</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {checkout.catalogError && (
            <div className="mt-6 p-4 bg-[#F3EFFB] border border-[#DCD2F0] text-sm text-[#1E1630]">
              <span className="font-mono font-bold text-[#5B3796] mr-2">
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
                    className="bg-[#FFFFFF] border border-[#DCD2F0] p-6 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCD2F0]">
                        <span className="px-2.5 py-1 bg-[#F3EFFB] border border-[#DCD2F0] text-[11px] font-mono font-bold uppercase text-[#5B3796]">
                          {meta.badgeLabel || "CUET UG CBT"}
                        </span>
                        {owned && (
                          <span className="px-2.5 py-1 bg-[#1E1630] text-[#FFFFFF] text-[11px] font-mono uppercase">
                            ENROLLED
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-extrabold text-[#1E1630] mt-4 leading-snug">
                        {product.title}
                      </h3>

                      {meta.subtitle && (
                        <p className="text-sm text-[#51456B] mt-2 leading-relaxed">
                          {meta.subtitle}
                        </p>
                      )}

                      {(meta.totalTestsLabel || meta.validityLabel) && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {meta.totalTestsLabel && (
                            <span className="px-2.5 py-1 bg-[#F3EFFB] border border-[#DCD2F0] text-xs font-mono font-bold text-[#1E1630]">
                              {meta.totalTestsLabel}
                            </span>
                          )}
                          {meta.validityLabel && (
                            <span className="px-2.5 py-1 bg-[#F3EFFB] border border-[#DCD2F0] text-xs font-mono text-[#51456B]">
                              {meta.validityLabel}
                            </span>
                          )}
                        </div>
                      )}

                      {meta.features.length > 0 && (
                        <ul className="mt-4 pt-4 border-t border-[#DCD2F0] space-y-2">
                          {meta.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs text-[#51456B]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#5B3796] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#DCD2F0]">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <div className="text-[11px] font-mono uppercase text-[#6C5F87]">
                            Package Price
                          </div>
                          <div className="flex items-baseline gap-2 mt-0.5">
                            <span className="text-2xl font-extrabold text-[#1E1630]">
                              {product.sellingPrice > 0
                                ? formatINR(product.sellingPrice)
                                : "See Details"}
                            </span>
                            {meta.originalPrice && (
                              <span className="text-xs font-mono line-through text-[#6C5F87]">
                                {formatINR(meta.originalPrice)}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="text-xs font-bold text-[#5B3796] hover:text-[#1E1630] underline underline-offset-4"
                        >
                          Domain Coverage
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="px-3 py-2.5 bg-[#F3EFFB] hover:bg-[#DCD2F0] text-[#1E1630] border border-[#DCD2F0] text-xs font-semibold transition-colors"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            owned
                              ? checkout.goToDashboard()
                              : checkout.handleBuyNow(product)
                          }
                          className="px-3 py-2.5 bg-[#5B3796] hover:bg-[#1E1630] text-[#FFFFFF] text-xs font-semibold transition-colors"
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
              <div className="p-4 bg-[#F3EFFB] border border-[#DCD2F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono font-bold uppercase text-[#5B3796]">
                    LIVE CATALOG STATUS • STREAM &amp; DOMAIN PACKAGE BLUEPRINTS
                  </div>
                  <p className="text-sm text-[#51456B] mt-0.5">
                    No active CUET UG session package is currently enabled for
                    direct purchase. Review our stream-wise test series
                    architectures below or view active test series across ExamBoost.
                  </p>
                </div>
                <Link
                  href="/exams"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#5B3796] hover:bg-[#1E1630] text-[#FFFFFF] text-xs font-semibold shrink-0 transition-colors"
                >
                  <span>Browse All Exam Series</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {CUET_BLUEPRINTS.map((bp) => (
                  <div
                    key={bp.code}
                    className="bg-[#FFFFFF] border border-[#DCD2F0] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCD2F0]">
                        <span className="font-mono text-xs font-bold text-[#5B3796]">
                          {bp.code}
                        </span>
                        <span className="px-2 py-0.5 bg-[#F3EFFB] border border-[#DCD2F0] text-[10px] font-mono uppercase text-[#51456B]">
                          Stream Blueprint
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-[#1E1630] mt-4">
                        {bp.title}
                      </h3>
                      <div className="text-xs font-semibold text-[#5B3796] mt-1.5">
                        {bp.scope}
                      </div>
                      <p className="text-sm text-[#51456B] mt-3 leading-relaxed">
                        {bp.summary}
                      </p>

                      <ul className="mt-4 pt-4 border-t border-[#DCD2F0] space-y-2">
                        {bp.bullets.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-[#1E1630]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#5B3796] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#DCD2F0] flex items-center justify-between gap-2">
                      <a
                        href="#domain-navigator"
                        className="text-xs font-bold text-[#5B3796] hover:text-[#1E1630]"
                      >
                        Domain Syllabus →
                      </a>
                      <Link
                        href="/dashboard"
                        className="px-3 py-2 bg-[#F3EFFB] hover:bg-[#DCD2F0] border border-[#DCD2F0] text-xs font-semibold text-[#1E1630] transition-colors"
                      >
                        Dashboard
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: NCERT LINE-BY-LINE QUESTION TYPOLOGY SHOWCASE */}
      <section className="bg-[#F3EFFB] border-b border-[#DCD2F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left 4 Cols: Editorial Student CBT Practice Frame */}
            <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#DCD2F0] p-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="aspect-[4/3] w-full bg-[#F3EFFB] border border-[#DCD2F0] overflow-hidden">
                  <img
                    src="/cuet_exam_student.png"
                    alt="CUET UG student solving NCERT Class 12 CBT mock examination"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5B3796]">
                    NCERT LINE-BY-LINE ENGINEERING
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1630] mt-1">
                    Beyond One-Word Fact Recall
                  </h2>
                  <p className="text-sm text-[#51456B] mt-2 leading-relaxed">
                    NTA papers test textbook depth through multi-statement traps,
                    chronological matrices, and passage-linked items where
                    superficial chapter summaries fail.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#DCD2F0] flex items-center justify-between text-xs font-mono">
                <span className="text-[#51456B]">SOURCE FIDELITY</span>
                <span className="font-bold text-[#5B3796]">
                  100% Class 12 NCERT
                </span>
              </div>
            </div>

            {/* Right 8 Cols: 4 Distinct Solid Question Typology Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {QUESTION_TYPOLOGIES.map((typ) => (
                <div
                  key={typ.code}
                  className="bg-[#FFFFFF] border border-[#DCD2F0] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCD2F0]">
                      <span className="text-xs font-mono font-bold text-[#5B3796]">
                        {typ.code}
                      </span>
                      <span className="px-2.5 py-0.5 bg-[#F3EFFB] border border-[#DCD2F0] text-[11px] font-semibold text-[#1E1630]">
                        {typ.tag}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#1E1630] mt-4">
                      {typ.title}
                    </h3>
                    <p className="text-sm text-[#51456B] mt-2.5 leading-relaxed">
                      {typ.detail}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#DCD2F0] text-xs font-semibold text-[#5B3796]">
                    Tagged Separately in Post-Test Error Report
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: MULTI-SUBJECT ATTEMPT STRATEGY & SPEED ANALYTICS VISUALIZATION */}
      <section className="bg-[#FFFFFF] border-b border-[#DCD2F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Cols: Solid Bar Visualization */}
            <div className="lg:col-span-7 bg-[#F3EFFB] border border-[#DCD2F0] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#DCD2F0]">
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5B3796]">
                    SAMPLE SPEED &amp; ACCURACY TELEMETRY • 45 / 60-MIN TIMERS
                  </div>
                  <h3 className="text-lg font-extrabold text-[#1E1630] mt-0.5">
                    Three-Pass Pacing &amp; Negative-Leakage Control
                  </h3>
                </div>
                <span className="px-2.5 py-1 bg-[#FFFFFF] border border-[#DCD2F0] text-[11px] font-mono font-semibold text-[#1E1630]">
                  Sample Analytics Model
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {SPEED_ANALYTICS_BARS.map((bar) => (
                  <div
                    key={bar.bucket}
                    className="bg-[#FFFFFF] border border-[#DCD2F0] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#1E1630]">
                        {bar.bucket}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className="px-2 py-0.5 text-[10px] font-mono uppercase text-[#FFFFFF]"
                          style={{ backgroundColor: bar.barColor }}
                        >
                          {bar.outcomeTag}
                        </span>
                        <span className="font-mono font-bold text-[#1E1630]">
                          {bar.avgSec}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 w-full h-3 bg-[#F3EFFB] border border-[#DCD2F0]">
                      <div
                        className="h-full"
                        style={{
                          width: `${bar.barPercent}%`,
                          backgroundColor: bar.barColor,
                        }}
                      />
                    </div>

                    <p className="text-xs text-[#51456B] mt-2.5">{bar.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Domain Timer Contrast & Choice Optimization */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5B3796]">
                  CHOICE &amp; TIMER OPTIMIZATION
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1630] mt-1">
                  Eliminating -1 Erosion Across High-Cutoff Domain Papers
                </h2>
                <p className="text-sm text-[#51456B] mt-3 leading-relaxed">
                  In competitive Central University courses, a single unverified
                  guess costs 6 effective points relative to a correct attempt (+5
                  forfeited plus -1 deducted). ExamBoost tracks per-question time
                  drift across both rapid theory domains and calculation-heavy
                  papers.
                </p>
              </div>

              <div className="bg-[#FFFFFF] border border-[#DCD2F0]">
                <div className="px-4 py-3 bg-[#1E1630] text-[#FFFFFF] text-xs font-mono font-bold uppercase tracking-wider">
                  Domain Pacing Calibration Matrix
                </div>
                <div className="divide-y divide-[#DCD2F0] text-xs">
                  <div className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#1E1630]">
                        Calculation Domains (Maths · Physics · Accounts)
                      </div>
                      <div className="text-[#51456B] mt-1">
                        Prioritizes quick Match-List and graph items first so
                        multi-step calculations never face final-minute panic.
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-[#F3EFFB] border border-[#DCD2F0] font-mono font-bold text-[#5B3796] shrink-0">
                      60-MIN PACE
                    </span>
                  </div>
                  <div className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="font-bold text-[#1E1630]">
                        Text &amp; Assertion Domains (Bio · BST · Humanities)
                      </div>
                      <div className="text-[#51456B] mt-1">
                        Enforces double-verification of &apos;NOT&apos; /
                        &apos;INCORRECT&apos; stems where hasty reading triggers
                        avoidable -1 deductions.
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-[#F3EFFB] border border-[#DCD2F0] font-mono font-bold text-[#1E1630] shrink-0">
                      45-MIN PACE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: CUSTOM SUBJECT-COMBINATION PRACTICE WORKFLOW */}
      <section className="bg-[#F3EFFB] border-b border-[#DCD2F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5B3796]">
                STRUCTURED PRACTICE WORKFLOW
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1630] mt-1">
                How Candidates Practice Weak Domains &amp; Full Combinations
              </h2>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B3796] hover:text-[#1E1630] underline underline-offset-4"
            >
              <span>Launch Practice from Student Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRACTICE_WORKFLOW_STEPS.map((wf) => (
              <div
                key={wf.step}
                className="bg-[#FFFFFF] border border-[#DCD2F0] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#DCD2F0]">
                    <span className="px-2.5 py-1 bg-[#5B3796] text-[#FFFFFF] text-xs font-mono font-bold">
                      STEP {wf.step}
                    </span>
                    <span className="text-[11px] font-mono text-[#6C5F87]">
                      CBT CYCLE
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#1E1630] mt-4">
                    {wf.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#51456B] mt-2 leading-relaxed">
                    {wf.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CUET UG FAQ ACCORDION + UNIVERSITY ADMISSION CLOSING BANNER */}
      <section id="faq" className="bg-[#FFFFFF] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#5B3796]">
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1630] mt-1">
              CUET UG Online Test Series Specifications
            </h2>
          </div>

          <div className="mt-8 border-t border-[#DCD2F0] divide-y divide-[#DCD2F0]">
            {CUET_FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left py-2"
                  >
                    <span className="text-base font-bold text-[#1E1630]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#5B3796] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-sm text-[#51456B] leading-relaxed pt-2 pb-1 pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Combined Solid #1E1630 / #5B3796 University Admission Closing Banner */}
          <div className="mt-12 bg-[#1E1630] border border-[#1E1630] p-7 sm:p-10 text-[#FFFFFF]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-block px-2.5 py-1 bg-[#5B3796] text-[#FFFFFF] text-[11px] font-mono font-bold uppercase tracking-wider">
                  CUET UG MULTI-DOMAIN CBT
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Benchmark Your NCERT Class 12 Accuracy Under Official NTA Timers.
                </h3>
                <p className="text-sm text-[#DCD2F0] leading-relaxed">
                  Choose an active CUET UG test series package from the catalog or
                  head to your student dashboard to practice Languages, Domain
                  Subjects, and the General Test.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#5B3796] hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#1E1630] text-sm font-bold transition-colors"
                >
                  <span>Explore CUET Test Series</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center px-5 py-3.5 bg-[#1E1630] hover:bg-[#2E2249] text-[#FFFFFF] border border-[#DCD2F0] text-sm font-semibold transition-colors"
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
