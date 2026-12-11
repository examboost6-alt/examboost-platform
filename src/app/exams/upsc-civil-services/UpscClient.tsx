"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileText,
  Landmark,
  Layers,
  Scale,
  ShieldCheck,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "../components/useCategoryCatalogCheckout";

interface UpscClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError?: string | null;
}

const DOSSIER_STATEMENT_OPTIONS = [
  { id: "a", label: "Only one" },
  { id: "b", label: "Only two" },
  { id: "c", label: "All three" },
  { id: "d", label: "None" },
] as const;

const EXAM_DOSSIERS = [
  {
    folio: "DOSSIER I",
    title: "UPSC CSE Prelims",
    subtitle: "GS Paper-I & CSAT (Paper-II)",
    marking: "GS: +2.0 / -0.66 • CSAT: +2.5 / -0.83",
    description:
      "Multi-statement pair-counting MCQs, Statement-I/Statement-II causality papers, NCERT block tests, and qualifying 33% CSAT comprehension & numeracy simulators.",
    tags: ["Polity", "Economy", "Environment", "CSAT"],
    href: "/exams/upsc-civil-services/upsc-cse-prelims",
  },
  {
    folio: "DOSSIER II",
    title: "UPSC CSE Mains",
    subtitle: "GS Papers I–IV Thematic Architecture",
    marking: "Structured Syllabus & Practice Frameworks",
    description:
      "Topic-mapped GS-I, GS-II, GS-III, and GS-IV Ethics syllabus modules aligned with integrated static-plus-contemporary revision blocks.",
    tags: ["GS I–IV", "Governance", "Economy", "Ethics"],
    href: "/exams/upsc-civil-services/upsc-cse-mains",
  },
  {
    folio: "DOSSIER III",
    title: "UPSC CDS",
    subtitle: "Combined Defence Services Examination",
    marking: "1/3rd Negative Marking Objective Papers",
    description:
      "Dedicated online test series covering General Knowledge, English Usage & Comprehension, and Elementary Mathematics under strict UPSC time constraints.",
    tags: ["General Knowledge", "English", "Elementary Maths"],
    href: "/exams/upsc-civil-services/upsc-cds",
  },
  {
    folio: "DOSSIER IV",
    title: "UPSC CAPF (AC)",
    subtitle: "Central Armed Police Forces",
    marking: "Paper-I Objective General Ability & Intelligence",
    description:
      "Rigorous objective tests integrating Indian Polity, Internal Security geography, General Science, Quantitative Aptitude, and Current Events.",
    tags: ["General Ability", "Science", "Polity & History"],
    href: "/exams/upsc-civil-services/upsc-capf",
  },
];

const FALLBACK_CATALOG_DOSSIERS = [
  {
    folio: "SERIES ARCHIVE 01",
    category: "CSE PRELIMS • GS PAPER-I",
    title: "UPSC CSE Prelims General Studies Series Blueprint",
    summary:
      "Progressive online test series spanning foundational NCERT block drills, standard-reference sectional tests, and full-length 100-question GS Paper-I mocks.",
    points: [
      "Updated 'How many statements/pairs are correct' non-eliminable framing",
      "Static core integrated with constitutional, economic & ecological updates",
      "1/3rd negative-marking risk & attempt-tier telemetry after submission",
      "Comprehensive written revision notes attached to every question",
    ],
    href: "/exams/upsc-civil-services/upsc-cse-prelims",
    cta: "Open Prelims Dossier",
  },
  {
    folio: "SERIES ARCHIVE 02",
    category: "CSE PRELIMS • PAPER-II (CSAT)",
    title: "CSAT Comprehension, Reasoning & Numeracy Blueprint",
    summary:
      "Calibrated 80-question, 120-minute objective simulators built to secure a comfortable margin above the 66-mark qualifying threshold.",
    points: [
      "Single-corollary & inference-driven UPSC reading comprehension passages",
      "Number systems, permutations, data interpretation & logical deduction",
      "Passage-vs-quant time allocation audit inside the test review ledger",
      "Step-by-step written logical & mathematical solution keys",
    ],
    href: "/exams/upsc-civil-services/upsc-cse-prelims",
    cta: "Inspect CSAT Track",
  },
  {
    folio: "SERIES ARCHIVE 03",
    category: "DEFENCE & UNIFORMED SERVICES",
    title: "UPSC CDS & CAPF (AC) Objective Simulator Blueprint",
    summary:
      "Targeted objective practice tracks aligned with UPSC's distinct question depth across CDS and CAPF Assistant Commandant examinations.",
    points: [
      "NCERT Science, Modern History, Geography & Defence current affairs",
      "Dedicated English grammar/comprehension & quantitative speed papers",
      "Strict 1/3rd negative-marking score computation",
      "Unified attempt archive in your ExamBoost Student Dashboard",
    ],
    href: "/exams/upsc-civil-services/upsc-cds",
    cta: "Explore CDS & CAPF",
  },
];

type PillarKey =
  | "polity"
  | "economy"
  | "history"
  | "environment"
  | "science"
  | "csat";

interface PillarSpec {
  key: PillarKey;
  tabLabel: string;
  folio: string;
  headline: string;
  editorialNote: string;
  ncertFoundation: string;
  standardProgression: string;
  framingStyles: { title: string; detail: string }[];
  coreThemes: string[];
}

const PILLAR_INDEX: PillarSpec[] = [
  {
    key: "polity",
    tabLabel: "Polity & Governance",
    folio: "PILLAR 01 // CONSTITUTIONAL & PARLIAMENTARY ARCHITECTURE",
    headline: "Indian Polity, Constitutional Law & Institutional Governance",
    editorialNote:
      "Moves beyond rote article numbers to test constitutional philosophy, parliamentary procedure nuances, federal asymmetry, and judicial doctrines.",
    ncertFoundation:
      "Class 9–12 Political Theory, Indian Constitution at Work & Democratic Politics",
    standardProgression:
      "Constitutional Bare Provisions, Parliamentary Committee Procedures, Statutory vs Constitutional Bodies & Landmark Doctrines",
    framingStyles: [
      {
        title: "Constitutional Phrase Verification",
        detail:
          "Tests whether specific terms are explicitly defined in the Constitution, Rules of Procedure, or judicial convention.",
      },
      {
        title: "Statement-I & Statement-II Causality",
        detail:
          "Evaluates institutional checks (e.g., Money Bills, President's assent, Ninth Schedule review, Anti-Defection).",
      },
    ],
    coreThemes: [
      "Fundamental Rights, DPSP & Basic Structure",
      "Union & State Executive / Parliamentary Devices",
      "Supreme Court, High Courts & Tribunals",
      "Panchayati Raj, Fifth/Sixth Schedules & Elections",
    ],
  },
  {
    key: "economy",
    tabLabel: "Indian Economy",
    folio: "PILLAR 02 // MACROECONOMICS, FISCAL & MONETARY POLICY",
    headline: "Macroeconomic Mechanics, Banking, External Sector & Markets",
    editorialNote:
      "Prioritizes cause-and-effect transmission mechanisms—how bond yields, repo operations, exchange-rate shifts, and fiscal deficits interact in practice.",
    ncertFoundation:
      "Class 11 Indian Economic Development & Class 12 Introductory Macroeconomics",
    standardProgression:
      "RBI Monetary Transmission, Balance of Payments Accounting, Capital Market Instruments, Public Finance & Union Budget Frameworks",
    framingStyles: [
      {
        title: "Policy Transmission Scenarios",
        detail:
          "If RBI conducts an open-market purchase or rupee depreciates, which macro variables expand or contract?",
      },
      {
        title: "Instrument Classification Pairs",
        detail:
          "Distinguishing money-market vs capital-market instruments, revenue vs capital receipts, and sterilisation tools.",
      },
    ],
    coreThemes: [
      "National Income, Inflation Indices & Fiscal Deficit",
      "RBI Tools, Banking Regulation & Digital Payments",
      "BoP, Forex Reserves, Trade Agreements & IMF/WTO",
      "Agriculture Pricing, Infrastructure & Inclusive Growth",
    ],
  },
  {
    key: "history",
    tabLabel: "History & Culture",
    folio: "PILLAR 03 // ANCIENT, MEDIEVAL, MODERN & HERITAGE",
    headline: "Civilizational Chronology, Cultural Texts & Freedom Struggle",
    editorialNote:
      "Combines epigraphic/literary terminology and temple/rock-cut architecture with agrarian, constitutional, and mass-movement phases of Modern India.",
    ncertFoundation:
      "Themes in Indian History (Parts I, II & III) & Introduction to Indian Art",
    standardProgression:
      "Administrative/Revenue Terms, Buddhist-Jaina Philosophical Schools, Regional Dynasties & 1857–1947 Legislative/Movement Chronology",
    framingStyles: [
      {
        title: "Historical Term & Site Pair-Matching",
        detail:
          "Matching ancient ports, inscriptions, administrative officers, and literary works with dynasties or regions.",
      },
      {
        title: "Chronological & Charter Precision",
        detail:
          "Differentiating provisions across 1813, 1833, 1909, 1919, and 1935 Acts alongside freedom struggle milestones.",
      },
    ],
    coreThemes: [
      "IVC, Vedic, Mauryan, Gupta & Sangam Polity/Economy",
      "Bhakti-Sufi Traditions, Vijayanagara & Mughal Administration",
      "Sculpture, Architecture, Classical Dance & Literature",
      "Peasant/Tribal Uprisings, Press, Reforms & National Movement",
    ],
  },
  {
    key: "environment",
    tabLabel: "Environment & Geography",
    folio: "PILLAR 04 // PHYSICAL GEOGRAPHY, ECOLOGY & CONVENTIONS",
    headline: "Climatology, Geomorphology, Biodiversity & Climate Treaties",
    editorialNote:
      "Integrates drainage basins, monsoon dynamics, and critical mineral mapping with protected habitats, species ethology, and environmental statutes.",
    ncertFoundation:
      "Class 11 Fundamentals of Physical Geography, India: Physical Environment & Class 12 Biology Ecology Units",
    standardProgression:
      "Wildlife Protection Act Schedules, Wetland/Biosphere Networks, UNFCCC/CBD Mechanisms & Global Resource Geopolitics",
    framingStyles: [
      {
        title: "Drainage, Relief & Location Triangulation",
        detail:
          "River tributaries, mountain passes, ocean currents, and border-state/country spatial reasoning.",
      },
      {
        title: "Species Behaviour & Statutory Scope",
        detail:
          "Non-eliminable three-statement items on endemic fauna, carbon markets, and pollution control frameworks.",
      },
    ],
    coreThemes: [
      "Atmospheric Circulation, Ocean Currents & Indian Monsoon",
      "Himalayan & Peninsular Drainage, Soils & Mineral Belts",
      "National Parks, Ramsar Wetlands & Species Adaptations",
      "EIA, EPA 1986, Biodiversity Act & Global Climate Funds",
    ],
  },
  {
    key: "science",
    tabLabel: "Science & Current Affairs",
    folio: "PILLAR 05 // EMERGING TECH, DEFENCE, SPACE & IR",
    headline: "Applied Frontier Technologies & International Institutions",
    editorialNote:
      "Tests functional scientific principles behind biotechnology, space orbits, semiconductors, telecom standards, and multilateral treaty mandates.",
    ncertFoundation:
      "Class 9–10 General Science Core & Class 12 Biotechnology Principles",
    standardProgression:
      "mRNA/CRISPR Genomics, LEO/GTO Space Missions, Quantum/AI Hardware, Nuclear Fuel Cycles & Global Conflict/Treaty Geography",
    framingStyles: [
      {
        title: "Application Feasibility Statements",
        detail:
          "Evaluating real-world capabilities vs physical limitations of emerging technologies under current scientific law.",
      },
      {
        title: "International Grouping & Corridor Pairs",
        detail:
          "Matching maritime choke points, regional blocs, and conflict zones with member states and treaty obligations.",
      },
    ],
    coreThemes: [
      "CRISPR, Gene Therapy, Vaccines & Antimicrobial Resistance",
      "ISRO Launch Vehicles, Orbits, Observatories & Defence Systems",
      "Semiconductors, Blockchain, Telecom & Clean Hydrogen",
      "UN Agencies, Multilateral Summits & Strategic Corridors",
    ],
  },
  {
    key: "csat",
    tabLabel: "CSAT Comprehension & Numeracy",
    folio: "PILLAR 06 // GS PAPER-II QUALIFYING ENGINE (33% THRESHOLD)",
    headline: "Logical Reading Passages, Number Theory & Data Sufficiency",
    editorialNote:
      "Built for the modern high-difficulty CSAT standard where number-system rigor and strict authorial-assumption discipline prevent unexpected elimination.",
    ncertFoundation:
      "Class 8–10 Number Systems, Ratios, Mensuration & Set Foundations",
    standardProgression:
      "Remainders/Divisibility, Combinatorics, Statement-Sufficiency (S1/S2) & Abstract Philosophical/Economic Passage Inference",
    framingStyles: [
      {
        title: "Authorial Assumption & Logical Corollary",
        detail:
          "Distinguishing strictly implied passage assumptions from outside GS knowledge or extreme extrapolations.",
      },
      {
        title: "Data Sufficiency & Number Constraint MCQs",
        detail:
          "Determining whether Statement-1 and Statement-2 alone or together uniquely resolve an integer/logical query.",
      },
    ],
    coreThemes: [
      "Single-Passage Inference, Crux & Assumption Identification",
      "Number Theory, Remainders, HCF/LCM & Digit Properties",
      "Permutations, Combinations, Probability & Puzzles",
      "Percentages, Time-Work, Syllogisms & Statement Sufficiency",
    ],
  },
];

const RISK_CALIBRATION_ZONES = [
  {
    zone: "ZONE I // DIRECT RECALL & VERIFIED CERTAINTY",
    label: "100% Certainty Tier",
    rule: "Zero Elimination Needed • Exact Statutory / Conceptual Recall",
    expectedYield: "High Positive Net Yield (+2.00 per correct)",
    barPercent: "92%",
    barColor: "bg-[#162944]",
    guidance:
      "Forms your foundational safety cushion (typically 32–42 items). Post-test analytics flags any careless reading error in this tier as a critical priority.",
  },
  {
    zone: "ZONE II // TWO-OPTION (50 : 50) INFORMED ELIMINATION",
    label: "2-Option Contention Tier",
    rule: "Two Distractors Ruled Out • Mathematical Expectation Strongly Positive",
    expectedYield: "Positive Expected Value (+0.67 EV per attempt)",
    barPercent: "68%",
    barColor: "bg-[#7C5C3E]",
    guidance:
      "At +2.0 for correct and -0.66 for incorrect, even 50% hit accuracy yields net positive marks over 20–25 attempts. Analytics tracks your personal 50-50 conversion rate.",
  },
  {
    zone: "ZONE III // THREE-OPTION PARTIAL ELIMINATION",
    label: "1-Option Ruled Out Tier",
    rule: "Only One Statement Eliminated • Break-Even Requires >25% Hit Rate",
    expectedYield: "Marginal / Selective Zone (+0.22 EV at 1/3 hit rate)",
    barPercent: "38%",
    barColor: "bg-[#162944]",
    guidance:
      "Requires disciplined restraint—especially on 'Only one / Only two / All three' counting questions where single-statement elimination no longer collapses options.",
  },
  {
    zone: "ZONE IV // UNANCHORED BLIND SPECULATION",
    label: "Zero-Anchor Hazard Tier",
    rule: "Unfamiliar Terminology or Pair Matrix • High Negative-Penalty Erosion",
    expectedYield: "Negative Drift Guardrail (-0.66 penalty per miss)",
    barPercent: "16%",
    barColor: "bg-[#7C5C3E]",
    guidance:
      "ExamBoost attempt audits highlight over-attempts beyond your optimal 82–88 attempt band where 1/3rd negative deductions pull net score below cutoff.",
  },
];

const REVISION_BLOCKS = [
  {
    stage: "BLOCK I",
    title: "Foundation NCERT Block Tests",
    cadence: "CONCEPTUAL BASELINE",
    description:
      "Isolates Class 6–12 NCERT Polity, Economy, Geography, History, and Science chapters into focused objective drills so foundational definitions and chronology are airtight.",
    deliverables: [
      "Subject-isolated NCERT chapter verification papers",
      "Line-level conceptual trap identification",
      "Baseline accuracy & reading-speed calibration",
    ],
  },
  {
    stage: "BLOCK II",
    title: "Subject Sectional Simulators",
    cadence: "STANDARD REFERENCE DEPTH",
    description:
      "Graduates to full 100-question single-subject sectional papers combining standard reference concepts with multi-statement pair-counting and assertion-reason structures.",
    deliverables: [
      "100-question Polity, Economy, History & Environment sectionals",
      "Dedicated 80-question CSAT comprehension & numeracy papers",
      "Micro-topic weakness mapping across static sub-units",
    ],
  },
  {
    stage: "BLOCK III",
    title: "Current-Affairs Integrated Full-Length Mocks",
    cadence: "EXAMINATION HALL SIMULATION",
    description:
      "Culminates in full-syllabus GS Paper-I and Paper-II simulators weaving contemporary statutory, economic, scientific, and ecological developments into core static stems.",
    deliverables: [
      "120-minute full-syllabus GS Paper-I & CSAT simulators",
      "1/3rd negative-marking & risk-appetite attempt audit",
      "Self-contained written analytical revision keys",
    ],
  },
];

const FAQS = [
  {
    q: "Is ExamBoost UPSC a video coaching program or a dedicated online test series platform?",
    a: "ExamBoost is strictly an online test series and objective assessment platform. We do not bundle live lectures, recorded video classes, or classroom programs—every Civil Services package is engineered purely around rigorous mock testing, written analytical keys, and post-test risk telemetry.",
  },
  {
    q: "Do the Prelims mock papers incorporate the latest 'How many statements/pairs are correct' pattern?",
    a: "Yes. Our GS Paper-I question bank explicitly mirrors recent UPSC CSE framing, including 'Only one / Only two / All three / None' counting items, Statement-I & Statement-II explanation checks, and non-eliminable pair matrices.",
  },
  {
    q: "Are CSAT (GS Paper-II), CDS, and CAPF tracks supported alongside CSE Prelims?",
    a: "Yes. Under the Civil Services hub, you can access dedicated dossiers and online test tracks for UPSC CSE Prelims (GS Paper-I and qualifying CSAT Paper-II), UPSC CSE Mains syllabus modules, UPSC CDS, and UPSC CAPF (Assistant Commandant).",
  },
  {
    q: "How are prices, validity, and mock counts shown on this page?",
    a: "Every price, validity duration, and linked test count displayed on product cards is fetched directly from the live ExamBoost database catalog. We never invent placeholder prices or unverified test counts.",
  },
  {
    q: "How does post-test negative-marking analysis help improve Prelims scores?",
    a: "With UPSC's 1/3rd negative penalty (-0.66 in GS Paper-I and -0.83 in CSAT), net marks depend heavily on attempt discipline. After submission, your scorecard breaks down accuracy, unattempted gaps, and negative deductions so you can calibrate your optimal attempt range.",
  },
  {
    q: "How does enrollment and Student Dashboard activation work?",
    a: "Select Buy Now on any active UPSC series card. After signing in and completing Razorpay checkout, payment is verified server-side and your series unlocks immediately inside your Student Dashboard (/dashboard).",
  },
];

export default function UpscClient({
  initialProducts,
  initialError = null,
}: UpscClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "upsc",
    routePath: "/exams/upsc-civil-services",
    accentColor: "#162944",
    initialProducts,
    initialError,
  });

  const [selectedDossierOption, setSelectedDossierOption] =
    useState<string>("b");
  const [showDossierKey, setShowDossierKey] = useState<boolean>(true);
  const [activePillar, setActivePillar] = useState<PillarKey>("polity");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const currentPillar =
    PILLAR_INDEX.find((p) => p.key === activePillar) || PILLAR_INDEX[0];

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#1A1F26]">
      <CategoryCheckoutShell controller={checkout} />

      {/* ================================================================= */}
      {/* SECTION 1 — NEWSPAPER BROADSHEET EDITORIAL HERO                   */}
      {/* ================================================================= */}
      <section className="border-b-2 border-[#162944] bg-[#FAF7F0] pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Double-Rule Broadsheet Masthead */}
          <div className="border-t-2 border-b border-[#162944] py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD7C8] pb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#162944]">
              <span>
                CIVIL SERVICES EXAMINATION • GS PRELIMS • CSAT • CDS • CAPF
              </span>
              <span className="text-[#7C5C3E]">
                EXAMBOOST GAZETTE // ONLINE TEST SERIES DOSSIER
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#1A1F26]/75">
              <span>
                EDITION: OBJECTIVE SIMULATORS &amp; SYLLABUS REVISION BLOCKS
              </span>
              <span>
                MARKING STANDARD: 1/3RD PENALTY CALIBRATED • WRITTEN SOLUTION
                KEYS
              </span>
            </div>
          </div>

          {/* 3-Column Desktop Editorial Grid */}
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-3 lg:gap-10">
            {/* Left Column (2-Col Span): Authoritative Serif Headline, Lead & Solid CTAs */}
            <div className="lg:col-span-2 lg:border-r lg:border-[#DFD7C8] lg:pr-10">
              <div className="inline-flex items-center gap-2 border border-[#7C5C3E] bg-[#FFFFFF] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#7C5C3E]">
                <Landmark className="h-3.5 w-3.5 text-[#162944]" />
                Archival Precision • Zero Coaching Clutter
              </div>

              <h1 className="mt-5 font-serif text-3xl font-black leading-[1.08] tracking-tight text-[#162944] sm:text-5xl lg:text-[3.35rem]">
                Master the Unforgiving Logic of{" "}
                <span className="text-[#7C5C3E]">Civil Services</span> Objective
                Papers.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed font-medium text-[#1A1F26]/85 sm:text-lg">
                An authoritative online test series engineered for modern UPSC
                trends—where old shortcut elimination fails and multi-statement
                conceptual command decides the cutoff. Practice GS Paper-I,
                qualifying CSAT, CDS, and CAPF simulators with written archival
                explanations and 1/3rd penalty calibration.
              </p>

              {/* Solid #162944 & #7C5C3E CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#162944] bg-[#162944] px-6 py-3.5 text-sm font-bold text-[#FFFFFF] transition-colors hover:border-[#7C5C3E] hover:bg-[#7C5C3E] cursor-pointer"
                >
                  Explore UPSC Test Series
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("exam-tracks")}
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#7C5C3E] bg-[#FFFFFF] px-6 py-3.5 text-sm font-bold text-[#7C5C3E] transition-colors hover:bg-[#7C5C3E] hover:text-[#FFFFFF] cursor-pointer"
                >
                  Inspect Examination Dossiers
                </button>
              </div>

              {/* Editorial Ledger Strip */}
              <div className="mt-10 grid grid-cols-1 gap-4 border-t-2 border-[#DFD7C8] pt-6 sm:grid-cols-3">
                <div className="border border-[#DFD7C8] bg-[#FFFFFF] p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7C5C3E]">
                    FRAMING STANDARD
                  </p>
                  <p className="mt-1 font-serif text-sm font-bold text-[#162944]">
                    Pair-Counting &amp; Statement-I/II Causality
                  </p>
                </div>
                <div className="border border-[#DFD7C8] bg-[#FFFFFF] p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7C5C3E]">
                    SYLLABUS PROGRESSION
                  </p>
                  <p className="mt-1 font-serif text-sm font-bold text-[#162944]">
                    NCERT Blocks to Integrated Full Mocks
                  </p>
                </div>
                <div className="border border-[#DFD7C8] bg-[#FFFFFF] p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7C5C3E]">
                    DIAGNOSTIC LEDGER
                  </p>
                  <p className="mt-1 font-serif text-sm font-bold text-[#162944]">
                    1/3rd Negative-Penalty Risk Audit
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column (1-Col Span): Authentic UPSC Prelims Multi-Statement Question Dossier */}
            <div className="border-2 border-[#162944] bg-[#FFFFFF] shadow-xs">
              <div className="border-b border-[#DFD7C8] bg-[#162944] px-4 py-3 text-[#FFFFFF]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#FAF7F0]">
                    PRELIMS QUESTION DOSSIER
                  </span>
                  <span className="border border-[#FAF7F0]/30 bg-[#7C5C3E] px-2 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                    GS PAPER-I • +2.0 / -0.66
                  </span>
                </div>
                <p className="mt-1 font-serif text-xs font-semibold text-[#DFD7C8]">
                  Non-Eliminable Multi-Statement Counting Trend
                </p>
              </div>

              <div className="p-4 sm:p-5">
                <p className="font-serif text-xs font-bold text-[#162944]">
                  With reference to Financial Committees and Money Bills in the
                  Parliament of India, consider the following statements:
                </p>

                <ol className="mt-3 space-y-2 border-y border-[#DFD7C8] py-3 text-xs leading-relaxed text-[#1A1F26]">
                  <li>
                    <strong className="text-[#162944]">1.</strong> A Minister
                    cannot be elected as a member of the Estimates Committee or
                    the Public Accounts Committee.
                  </li>
                  <li>
                    <strong className="text-[#162944]">2.</strong> The
                    Constitution of India explicitly provides for a Joint
                    Sitting of both Houses to resolve deadlocks over a Money
                    Bill.
                  </li>
                  <li>
                    <strong className="text-[#162944]">3.</strong> The Speaker&apos;s
                    certification of a Bill as a Money Bill under Article 110 is
                    constitutionally immune from all forms of judicial review.
                  </li>
                </ol>

                <p className="mt-3 font-serif text-xs font-bold text-[#1A1F26]">
                  How many of the above statements are correct?
                </p>

                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {DOSSIER_STATEMENT_OPTIONS.map((opt) => {
                    const active = selectedDossierOption === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSelectedDossierOption(opt.id);
                          setShowDossierKey(true);
                        }}
                        className={`flex items-center justify-between border px-3 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? "border-[#162944] bg-[#162944] text-[#FFFFFF]"
                            : "border-[#DFD7C8] bg-[#FAF7F0] text-[#1A1F26] hover:border-[#7C5C3E]"
                        }`}
                      >
                        <span>
                          ({opt.id}) {opt.label}
                        </span>
                        {active && <Check className="h-3.5 w-3.5" />}
                      </button>
                    );
                  })}
                </div>

                {/* Dossier Analytical Key Toggle */}
                <div className="mt-4 border border-[#DFD7C8] bg-[#FAF7F0] p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#7C5C3E]">
                      ARCHIVAL KEY // CORRECT: (a) ONLY ONE
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowDossierKey((v) => !v)}
                      className="text-[10px] font-bold uppercase underline text-[#162944] cursor-pointer"
                    >
                      {showDossierKey ? "Hide Note" : "Inspect Note"}
                    </button>
                  </div>
                  {showDossierKey && (
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#1A1F26]/85">
                      Only <strong>Statement 1</strong> is correct. Joint
                      sittings under Art. 108 do not apply to Money Bills (St. 2
                      incorrect), and Supreme Court rulings clarify Speaker
                      decisions are not wholly beyond judicial scrutiny for
                      procedural illegality (St. 3 incorrect). Notice how
                      eliminating St. 2 alone no longer solves the item.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2 — CIVIL SERVICES EXAMINATION DOSSIERS (id="exam-tracks")*/}
      {/* ================================================================= */}
      <section
        id="exam-tracks"
        className="scroll-mt-20 border-b border-[#DFD7C8] bg-[#FFFFFF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#162944] pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7C5C3E]">
                SECTION II // VERIFIED EXAMINATION DOSSIERS
              </p>
              <h2 className="mt-2 font-serif text-2xl font-black tracking-tight text-[#162944] sm:text-4xl">
                Civil Services &amp; Commission Sub-Route Index
              </h2>
            </div>
            <p className="max-w-md text-xs font-medium text-[#1A1F26]/75 sm:text-sm">
              Navigate directly to specialized examination tracks conducted by
              the Union Public Service Commission.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {EXAM_DOSSIERS.map((dossier) => (
              <Link
                key={dossier.href}
                href={dossier.href}
                className="group flex h-full flex-col justify-between border-2 border-[#DFD7C8] bg-[#FAF7F0] p-6 transition-colors hover:border-[#162944] hover:bg-[#FFFFFF]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#DFD7C8] pb-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#7C5C3E]">
                      {dossier.folio}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#162944]" />
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-black text-[#162944] group-hover:text-[#7C5C3E]">
                    {dossier.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-bold text-[#7C5C3E]">
                    {dossier.subtitle}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#1A1F26]/80">
                    {dossier.description}
                  </p>

                  <div className="mt-4 border-t border-[#DFD7C8] pt-3">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#162944]">
                      {dossier.marking}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {dossier.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#DFD7C8] bg-[#FFFFFF] px-2 py-0.5 text-[10px] font-bold text-[#1A1F26]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#162944] group-hover:text-[#7C5C3E]">
                  Open Dossier
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3 — LIVE UPSC TEST SERIES CATALOG (id="catalog")          */}
      {/* ================================================================= */}
      <section
        id="catalog"
        className="scroll-mt-20 border-b border-[#DFD7C8] bg-[#FAF7F0] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#162944] pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7C5C3E]">
                SECTION III // ARCHIVAL SERIES REGISTRY
              </p>
              <h2 className="mt-2 font-serif text-2xl font-black tracking-tight text-[#162944] sm:text-4xl">
                UPSC &amp; Civil Services Test Series Catalog
              </h2>
            </div>
            <p className="max-w-md text-xs font-medium text-[#1A1F26]/75 sm:text-sm">
              Authoritative pricing, active validity, and test counts pulled
              strictly from the ExamBoost catalog database.
            </p>
          </div>

          {checkout.catalogError && (
            <div className="mt-6 border border-[#7C5C3E] bg-[#FFFFFF] px-4 py-3 text-xs font-bold text-[#1A1F26]">
              Catalog Registry Notice: {checkout.catalogError}
            </div>
          )}

          {checkout.products.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {checkout.products.map((product, idx) => {
                const owned = checkout.isOwned(product.id);
                const hasValidPrice =
                  Number.isFinite(product.sellingPrice) &&
                  product.sellingPrice > 0;

                return (
                  <div
                    key={product.id}
                    className="flex h-full flex-col justify-between border-2 border-[#162944] bg-[#FFFFFF] p-6 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-[#DFD7C8] pb-3">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#7C5C3E]">
                          DOSSIER NO. {String(idx + 1).padStart(2, "0")} •{" "}
                          {product.planTier || product.exam || "UPSC SERIES"}
                        </span>

                        {owned && (
                          <span className="inline-flex items-center gap-1 border border-[#162944] bg-[#FAF7F0] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#162944]">
                            <CheckCircle2 className="h-3 w-3" />
                            Enrolled
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-serif text-xl font-black text-[#162944]">
                        {product.title}
                      </h3>

                      {product.description && (
                        <p className="mt-2 text-sm leading-relaxed text-[#1A1F26]/80">
                          {product.description}
                        </p>
                      )}

                      <div className="mt-5 border-y border-[#DFD7C8] bg-[#FAF7F0] p-4">
                        {hasValidPrice ? (
                          <div>
                            <div className="flex flex-wrap items-baseline gap-2.5">
                              <span className="font-serif text-3xl font-black text-[#162944]">
                                {formatINR(product.sellingPrice)}
                              </span>
                              {product.originalPrice &&
                                product.originalPrice > product.sellingPrice && (
                                  <span className="text-sm font-semibold text-[#1A1F26]/50 line-through">
                                    {formatINR(product.originalPrice)}
                                  </span>
                                )}
                              {product.discountPercent &&
                                product.discountPercent > 0 && (
                                  <span className="bg-[#7C5C3E] px-2 py-0.5 text-[10px] font-extrabold text-[#FFFFFF]">
                                    {product.discountPercent}% OFF
                                  </span>
                                )}
                            </div>

                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold text-[#7C5C3E]">
                              {product.validity && (
                                <span>Validity: {product.validity}</span>
                              )}
                              {product.totalTests > 0 && (
                                <span>Linked Papers: {product.totalTests}</span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <p className="text-xs font-bold text-[#7C5C3E]">
                            Pricing sync pending in live catalog
                          </p>
                        )}
                      </div>

                      {product.features && product.features.length > 0 && (
                        <ul className="mt-5 space-y-2.5">
                          {product.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-xs font-medium text-[#1A1F26] sm:text-sm"
                            >
                              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center bg-[#162944] text-[#FFFFFF]">
                                <Check className="h-3 w-3" />
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5">
                      {owned ? (
                        <Link
                          href="/dashboard?tab=test-series"
                          className="inline-flex w-full items-center justify-center gap-2 bg-[#162944] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#7C5C3E]"
                        >
                          Open in Dashboard
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled={!hasValidPrice}
                          onClick={() => checkout.handleBuyNow(product)}
                          className="inline-flex w-full items-center justify-center gap-2 bg-[#162944] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#7C5C3E] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                        >
                          Buy Now
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => checkout.setDetailProduct(product)}
                        className="inline-flex w-full items-center justify-center border border-[#162944] bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#162944] transition-colors hover:bg-[#FAF7F0] cursor-pointer"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-10">
              <div className="mb-6 border-2 border-[#DFD7C8] bg-[#FFFFFF] p-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#7C5C3E]">
                      LIVE CATALOG SYNCHRONIZATION NOTICE
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1A1F26]/85">
                      Pricing, validity, and paper counts sync directly from the
                      live ExamBoost database catalog without placeholder
                      figures. Review our structured Civil Services blueprints
                      below or open an exam dossier directly.
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2.5">
                    <Link
                      href="/exams"
                      className="inline-flex items-center gap-1.5 border border-[#162944] bg-[#FAF7F0] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#162944] hover:bg-[#162944] hover:text-[#FFFFFF]"
                    >
                      Explore All Exams
                    </Link>
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-1.5 bg-[#162944] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#7C5C3E]"
                    >
                      Open Student Dashboard
                    </Link>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {FALLBACK_CATALOG_DOSSIERS.map((card) => (
                  <div
                    key={card.folio}
                    className="flex h-full flex-col justify-between border-2 border-[#162944] bg-[#FFFFFF] p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#DFD7C8] pb-3">
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#7C5C3E]">
                          {card.folio}
                        </span>
                        <span className="border border-[#DFD7C8] bg-[#FAF7F0] px-2 py-0.5 text-[10px] font-bold text-[#162944]">
                          {card.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-serif text-xl font-black text-[#162944]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#1A1F26]/80 sm:text-sm">
                        {card.summary}
                      </p>

                      <div className="mt-4 border-y border-[#DFD7C8] bg-[#FAF7F0] px-3.5 py-2.5 text-xs font-bold text-[#7C5C3E]">
                        Pricing &amp; release schedules sync from live ExamBoost
                        catalog
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {card.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 text-xs font-medium text-[#1A1F26]"
                          >
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center bg-[#162944] text-[#FFFFFF]">
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-col gap-2">
                      <Link
                        href={card.href}
                        className="inline-flex w-full items-center justify-center gap-2 bg-[#162944] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#7C5C3E]"
                      >
                        {card.cta}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/dashboard"
                        className="inline-flex w-full items-center justify-center border border-[#162944] bg-[#FAF7F0] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#162944] transition-colors hover:bg-[#162944] hover:text-[#FFFFFF]"
                      >
                        Open Student Dashboard
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4 — INTERACTIVE GS PAPER-I & PAPER-II (CSAT) PILLAR INDEX */}
      {/* ================================================================= */}
      <section className="border-b border-[#DFD7C8] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b-2 border-[#162944] pb-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7C5C3E]">
              SECTION IV // SYLLABUS &amp; QUESTION-FRAMING INDEX
            </p>
            <h2 className="mt-2 font-serif text-2xl font-black tracking-tight text-[#162944] sm:text-4xl">
              GS Paper-I &amp; Paper-II (CSAT) Six-Pillar Dossier
            </h2>
          </div>

          {/* 6 Pillar Selector Tabs */}
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {PILLAR_INDEX.map((pillar) => {
              const active = pillar.key === activePillar;
              return (
                <button
                  key={pillar.key}
                  type="button"
                  onClick={() => setActivePillar(pillar.key)}
                  className={`border px-3 py-3 text-left text-xs font-extrabold transition-colors cursor-pointer ${
                    active
                      ? "border-[#162944] bg-[#162944] text-[#FFFFFF]"
                      : "border-[#DFD7C8] bg-[#FAF7F0] text-[#1A1F26] hover:border-[#7C5C3E]"
                  }`}
                >
                  {pillar.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Active Pillar Broadsheet Spread */}
          <div className="mt-6 border-2 border-[#162944] bg-[#FAF7F0] p-6 sm:p-8">
            <div className="border-b border-[#DFD7C8] pb-5">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#7C5C3E]">
                {currentPillar.folio}
              </span>
              <h3 className="mt-1.5 font-serif text-2xl font-black text-[#162944]">
                {currentPillar.headline}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#1A1F26]/85">
                {currentPillar.editorialNote}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* NCERT-to-Standard Progression (5 cols) */}
              <div className="space-y-4 lg:col-span-5">
                <div className="border border-[#DFD7C8] bg-[#FFFFFF] p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#7C5C3E]">
                    <BookOpen className="h-4 w-4 text-[#162944]" />
                    Stage A • NCERT Baseline
                  </div>
                  <p className="mt-2 text-xs leading-relaxed font-semibold text-[#1A1F26]">
                    {currentPillar.ncertFoundation}
                  </p>
                </div>

                <div className="border border-[#162944] bg-[#162944] p-4 text-[#FFFFFF]">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#DFD7C8]">
                    <Compass className="h-4 w-4 text-[#FAF7F0]" />
                    Stage B • Standard &amp; Dynamic Depth
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#FAF7F0]">
                    {currentPillar.standardProgression}
                  </p>
                </div>
              </div>

              {/* Question-Framing Styles & Core Themes (7 cols) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="border border-[#DFD7C8] bg-[#FFFFFF] p-5">
                  <p className="border-b border-[#DFD7C8] pb-2 text-xs font-extrabold uppercase tracking-wider text-[#162944]">
                    Question-Framing Styles
                  </p>
                  <div className="mt-3 space-y-3">
                    {currentPillar.framingStyles.map((fs) => (
                      <div key={fs.title}>
                        <p className="font-serif text-xs font-bold text-[#7C5C3E]">
                          {fs.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#1A1F26]/80">
                          {fs.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-[#DFD7C8] bg-[#FFFFFF] p-5">
                  <p className="border-b border-[#DFD7C8] pb-2 text-xs font-extrabold uppercase tracking-wider text-[#162944]">
                    High-Focus Assessment Themes
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {currentPillar.coreThemes.map((theme) => (
                      <li
                        key={theme}
                        className="flex items-start gap-2 text-xs font-semibold leading-snug text-[#1A1F26]"
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[#7C5C3E]" />
                        <span>{theme}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 5 — RISK-APPETITE & 1/3RD NEGATIVE-MARKING CALIBRATION    */}
      {/* ================================================================= */}
      <section className="border-b border-[#DFD7C8] bg-[#FAF7F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#162944] pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7C5C3E]">
                SECTION V // STATISTICAL PENALTY CALIBRATION
              </p>
              <h2 className="mt-2 font-serif text-2xl font-black tracking-tight text-[#162944] sm:text-4xl">
                Risk-Appetite &amp; 1/3rd Negative-Marking Chart
              </h2>
            </div>
            <p className="max-w-md text-xs font-medium text-[#1A1F26]/75 sm:text-sm">
              Clearing UPSC Prelims requires balancing attempt volume against
              the -0.66 GS penalty (-0.83 in CSAT). Here is how post-test
              analytics models your four attempt zones.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Solid Editorial Calibration Chart (8 cols) */}
            <div className="border-2 border-[#162944] bg-[#FFFFFF] p-6 sm:p-7 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD7C8] pb-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#7C5C3E]">
                    GS PAPER-I MATHEMATICAL EXPECTATION MODEL
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-black text-[#162944]">
                    Net Yield Across Sure-Shot, 50-50 Elimination &amp; Guess
                    Tiers
                  </h3>
                </div>
                <span className="border border-[#162944] bg-[#FAF7F0] px-3 py-1 text-[11px] font-extrabold text-[#162944]">
                  PENALTY RATIO: 1 : 3
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {RISK_CALIBRATION_ZONES.map((z) => (
                  <div
                    key={z.zone}
                    className="border border-[#DFD7C8] bg-[#FAF7F0] p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#7C5C3E]">
                          {z.zone}
                        </p>
                        <h4 className="mt-0.5 font-serif text-sm font-black text-[#162944] sm:text-base">
                          {z.label}
                        </h4>
                      </div>
                      <span className="border border-[#DFD7C8] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-bold text-[#162944]">
                        {z.expectedYield}
                      </span>
                    </div>

                    <div className="mt-3 h-3 w-full border border-[#DFD7C8] bg-[#FFFFFF]">
                      <div
                        style={{ width: z.barPercent }}
                        className={`h-full ${z.barColor}`}
                      />
                    </div>

                    <p className="mt-2 text-[11px] font-bold text-[#7C5C3E]">
                      {z.rule}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#1A1F26]/80">
                      {z.guidance}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Editorial Penalty Ledger (4 cols) */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-4">
              <div className="border-2 border-[#DFD7C8] bg-[#FFFFFF] p-6">
                <div className="flex items-center gap-2.5 border-b border-[#DFD7C8] pb-3.5">
                  <Scale className="h-5 w-5 text-[#7C5C3E]" />
                  <h3 className="font-serif text-lg font-black text-[#162944]">
                    UPSC Penalty Arithmetic
                  </h3>
                </div>

                <div className="mt-4 space-y-3.5 text-xs">
                  <div className="border border-[#DFD7C8] bg-[#FAF7F0] p-3.5">
                    <p className="font-extrabold uppercase tracking-wider text-[#162944]">
                      GS Paper-I (100 Questions • 200 Marks)
                    </p>
                    <p className="mt-1 leading-relaxed text-[#1A1F26]/80">
                      Correct: <strong>+2.00</strong> • Incorrect:{" "}
                      <strong>-0.66</strong>. Every 3 wrong guesses completely
                      erase 1 sure-shot correct answer (-2.00 net swing of 4.00
                      marks from potential).
                    </p>
                  </div>

                  <div className="border border-[#DFD7C8] bg-[#FAF7F0] p-3.5">
                    <p className="font-extrabold uppercase tracking-wider text-[#162944]">
                      CSAT Paper-II (80 Questions • 200 Marks)
                    </p>
                    <p className="mt-1 leading-relaxed text-[#1A1F26]/80">
                      Correct: <strong>+2.50</strong> • Incorrect:{" "}
                      <strong>-0.83</strong>. Qualifying threshold stands fixed
                      at 33% (66.67 marks), making passage accuracy critical.
                    </p>
                  </div>

                  <div className="border border-[#DFD7C8] bg-[#FAF7F0] p-3.5">
                    <p className="font-extrabold uppercase tracking-wider text-[#7C5C3E]">
                      Break-Even Threshold
                    </p>
                    <p className="mt-1 leading-relaxed text-[#1A1F26]/80">
                      Mathematically, any elimination tier where your empirical
                      hit rate exceeds <strong>25%</strong> produces positive
                      marks over a full mock cycle.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-2 border-[#162944] bg-[#162944] p-6 text-[#FFFFFF]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#DFD7C8]">
                    SELF-CONTAINED REVISION NOTES
                  </span>
                  <FileText className="h-4 w-4 text-[#DFD7C8]" />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#FAF7F0]/90">
                  Every submitted paper generates statement-by-statement written
                  explanations citing the underlying constitutional article,
                  economic principle, or historical source.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 6 — STRUCTURED REVISION BLOCK ARCHITECTURE                */}
      {/* ================================================================= */}
      <section className="border-b border-[#DFD7C8] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#162944] pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7C5C3E]">
                SECTION VI // THREE-STAGE SYLLABUS CONSOLIDATION
              </p>
              <h2 className="mt-2 font-serif text-2xl font-black tracking-tight text-[#162944] sm:text-4xl">
                Structured Revision Block Architecture
              </h2>
            </div>
            <p className="max-w-md text-xs font-medium text-[#1A1F26]/75 sm:text-sm">
              Progress systematically from NCERT conceptual blocks to
              single-subject deep sectionals and exam-hall full simulators.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {REVISION_BLOCKS.map((block) => (
              <div
                key={block.stage}
                className="flex h-full flex-col justify-between border-2 border-[#162944] bg-[#FAF7F0] p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#DFD7C8] pb-3">
                    <span className="bg-[#162944] px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#FFFFFF]">
                      {block.stage}
                    </span>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#7C5C3E]">
                      {block.cadence}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-black text-[#162944]">
                    {block.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#1A1F26]/85 sm:text-sm">
                    {block.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#DFD7C8] pt-4">
                    {block.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-2.5 text-xs font-semibold text-[#1A1F26]"
                      >
                        <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C5C3E]" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#DFD7C8] pt-3 text-[11px] font-extrabold uppercase tracking-wider text-[#162944]">
                  Tracked inside Student Dashboard
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 7 — CIVIL SERVICES FAQ + EDITORIAL CLOSING DISPATCH       */}
      {/* ================================================================= */}
      <section id="faq" className="scroll-mt-20 bg-[#FAF7F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* FAQ Accordion */}
          <div className="mx-auto max-w-4xl">
            <div className="border-b-2 border-[#162944] pb-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7C5C3E]">
                SECTION VII // CLARIFICATIONS &amp; PROTOCOL
              </p>
              <h2 className="mt-2 font-serif text-2xl font-black tracking-tight text-[#162944] sm:text-4xl">
                Civil Services Test Series FAQs
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="border-2 border-[#DFD7C8] bg-[#FFFFFF]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-sm font-black text-[#162944] sm:text-base">
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center border transition-transform ${
                          isOpen
                            ? "rotate-180 border-[#162944] bg-[#162944] text-[#FFFFFF]"
                            : "border-[#DFD7C8] bg-[#FAF7F0] text-[#162944]"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#DFD7C8] bg-[#FAF7F0] px-5 py-4 text-xs font-medium leading-relaxed text-[#1A1F26]/85 sm:text-sm">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solid #162944 / #FAF7F0 Editorial Closing Dispatch (Inside Section 7) */}
          <div className="mt-14 border-2 border-[#162944] bg-[#162944] p-7 text-[#FAF7F0] sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 border border-[#DFD7C8]/40 bg-[#7C5C3E] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FFFFFF]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  CLOSING EDITORIAL DISPATCH
                </div>
                <h3 className="mt-3 font-serif text-2xl font-black tracking-tight text-[#FAF7F0] sm:text-4xl">
                  Replace Passive Reading With Disciplined Objective Testing.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#DFD7C8]">
                  Enroll in an active UPSC test series from the catalog above or
                  open your Student Dashboard to benchmark your static and
                  dynamic readiness under real 1/3rd negative-marking rules.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#FAF7F0] bg-[#FAF7F0] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#162944] transition-colors hover:border-[#7C5C3E] hover:bg-[#7C5C3E] hover:text-[#FFFFFF] cursor-pointer"
                >
                  View UPSC Series Catalog
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#DFD7C8] bg-transparent px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#FAF7F0] transition-colors hover:bg-[#FAF7F0] hover:text-[#162944]"
                >
                  Open Student Dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
