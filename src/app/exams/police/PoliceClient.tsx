"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Crosshair,
  FileText,
  Languages,
  Layers,
  Monitor,
  Scale,
  Shield,
  ShieldCheck,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "@/app/exams/components/useCategoryCatalogCheckout";

interface PoliceClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError: string | null;
}

const RECRUITMENT_CADRES = [
  {
    code: "CADRE-SI-01",
    title: "Sub-Inspector (SI) Written CBT",
    boardScope: "State Police SI Boards & CPO Tier Written Standards",
    durationSpec: "120 Minutes · Multi-Section Objective Paper",
    sections: [
      "Basic Law, IPC/BNS Transitions & Constitutional Articles",
      "Mental Aptitude, Police System & Rule of Law Reasoning",
      "Numerical & Quantitative Ability",
      "General Hindi / Language & National Current Affairs",
    ],
    markingNote: "Sectional qualifying thresholds & normalized multi-shift CBT scoring",
  },
  {
    code: "CADRE-DP-02",
    title: "Delhi Police Constable & Executive",
    boardScope: "Central CBT Pattern · 100 Questions / 90 Minutes",
    durationSpec: "90 Minutes · 0.25 Negative Marking CBT",
    sections: [
      "General Knowledge & Current Affairs (50 Marks Weightage)",
      "Reasoning & Non-Verbal Analytical Series (25 Marks)",
      "Numerical Ability & Arithmetic Speed (15 Marks)",
      "MS Excel, MS Word, Internet & Computer Fundamentals (10 Marks)",
    ],
    markingNote: "High-speed 54-seconds-per-question computer-based examination",
  },
  {
    code: "CADRE-SPC-03",
    title: "State Police Constable Written Exams",
    boardScope: "UP, Bihar, Rajasthan, MP & State Recruitment Boards",
    durationSpec: "120 Minutes · 150-Question Written / CBT Pattern",
    sections: [
      "State-Specific General Knowledge, History & Geography",
      "General Hindi Grammar (Vyakaran) & Comprehension",
      "Mental Ability, IQ & Situation-Based Logical Deduction",
      "Elementary Arithmetic, Mensuration & Data Tables",
    ],
    markingNote: "Strict negative-marking restraint across high-volume objective papers",
  },
  {
    code: "CADRE-CAPF-04",
    title: "Central Police / CAPF Written Practice",
    boardScope: "GD Constable, ASI & Central Armed Police Written Stages",
    durationSpec: "60 to 120 Minutes · Objective Computer-Based Testing",
    sections: [
      "General Intelligence, Coding-Decoding & Spatial Reasoning",
      "General Awareness, Static Polity, Science & Defence Current Affairs",
      "Elementary Mathematics — Ratio, Percentage, Time & Distance",
      "Bilingual English / Hindi Cloze & Vocabulary Assessment",
    ],
    markingNote: "Calibrated against recent multi-shift CBT difficulty distributions",
  },
];

const POLICE_BLUEPRINT_PACKAGES = [
  {
    id: "BP-POL-01",
    tag: "Officer Cadre Track",
    title: "Police Sub-Inspector (SI) Complete Written CBT Series",
    coverage: "Basic Law & Constitution · Mental Aptitude · Quantitative Speed · Language",
    format: "Topic Drills · Sectional Law & Reasoning Sets · Full-Length 120-Minute SI Mocks",
  },
  {
    id: "BP-POL-02",
    tag: "Executive CBT Track",
    title: "Delhi Police Constable Executive 100-Q CBT Series",
    coverage: "50-Q GK/Current Affairs · 25-Q Reasoning · 15-Q Maths · 10-Q Computer Module",
    format: "MS Office Chapter Tests · Shift-Matched PYQ Sets · 90-Minute Full CBT Simulations",
  },
  {
    id: "BP-POL-03",
    tag: "State Recruitment Track",
    title: "State Police Constable Written Examination Mock Series",
    coverage: "State GK · General Hindi Grammar · Mental Aptitude & IQ · Arithmetic",
    format: "Subject Foundation Sets · Regional GK Drills · 150-Question Timed Written Mocks",
  },
  {
    id: "BP-POL-04",
    tag: "Central Force Track",
    title: "Central Armed Police & GD Written CBT Practice Series",
    coverage: "General Intelligence · Static & Current GK · Elementary Maths · Hindi/English",
    format: "High-Speed 60-Min Sprint Mocks · Previous Shift Benchmarks · Error Analytics",
  },
];

interface SyllabusTrackData {
  id: "si" | "constable";
  label: string;
  examFrame: string;
  pillars: {
    subject: string;
    focusBadge: string;
    topics: string[];
    cbtTrap: string;
  }[];
}

const SYLLABUS_TRACKS: SyllabusTrackData[] = [
  {
    id: "si",
    label: "Sub-Inspector (SI) Track",
    examFrame:
      "Officer-grade written screening demanding statutory awareness, constitutional precision, multi-step arithmetic, and police-aptitude judgement.",
    pillars: [
      {
        subject: "General Knowledge & Current Affairs",
        focusBadge: "National + State Governance",
        topics: [
          "Indian History, Physical Geography, Economy & Scientific Developments",
          "Internal Security Agencies, Police Modernization & State Administration",
          "National/International Current Events, Awards, Summits & Reports",
        ],
        cbtTrap:
          "Confusing closely worded committee recommendations and constitutional amendment years.",
      },
      {
        subject: "Reasoning & Mental Aptitude",
        focusBadge: "Police System & Logic",
        topics: [
          "Public Interest, Communal Harmony, Crime Control & Rule of Law Principles",
          "Syllogisms, Statement-Assumption, Blood Relations & Input-Output Logic",
          "Professional Information, Sensitivity Towards Minorities & Gender Laws",
        ],
        cbtTrap:
          "Selecting emotionally reactive options instead of procedurally lawful administrative choices.",
      },
      {
        subject: "Numerical Ability",
        focusBadge: "Calculation Precision",
        topics: [
          "Number System, HCF/LCM, Compound Interest, Partnership & Profit-Loss",
          "Time-Speed-Distance, Work Efficiency, Mensuration 2D/3D & Permutations",
          "Tabular & Bar-Graph Data Interpretation under tight per-question clocks",
        ],
        cbtTrap:
          "Over-investing 3+ minutes on lengthy arithmetic word problems early in the paper.",
      },
      {
        subject: "Basic Legal / Constitutional Awareness",
        focusBadge: "Core SI Differentiator",
        topics: [
          "Fundamental Rights, Directive Principles, Writ Jurisdiction & Emergency Powers",
          "Criminal Law Foundations (IPC/BNS, CrPC/BNSS, Evidence Basics)",
          "Women/Child Protection Acts, SC/ST Act, Cyber Offences, RTI & Motor Vehicles Act",
        ],
        cbtTrap:
          "Mixing up cognizable vs non-cognizable procedural clauses and statutory section scopes.",
      },
    ],
  },
  {
    id: "constable",
    label: "Constable Executive Track",
    examFrame:
      "High-velocity objective screening prioritizing rapid recall in General Knowledge, clean non-verbal/verbal reasoning, arithmetic accuracy, and computer/language fundamentals.",
    pillars: [
      {
        subject: "General Knowledge & Current Affairs",
        focusBadge: "High-Volume Scoring Core",
        topics: [
          "Static GK: Rivers, Dams, National Parks, Folk Dances, Books & Sports",
          "Indian Polity Basics, Modern Freedom Struggle & General Science Everyday Facts",
          "Last 12 Months Current Affairs, Government Schemes & State-Specific Facts",
        ],
        cbtTrap:
          "Blindly guessing low-certainty static trivia and losing net marks to 0.25/0.50 penalties.",
      },
      {
        subject: "Reasoning & Mental Aptitude",
        focusBadge: "90%+ Target Accuracy Zone",
        topics: [
          "Number/Alphabet Series, Coding-Decoding, Mirror/Paper Folding & Embedded Figures",
          "Venn Diagrams, Seating Arrangement, Dice/Cubes & Direction Sense",
          "Decision-Making, Visual Memory & Basic Law-and-Order Situation Reaction",
        ],
        cbtTrap:
          "Misreading 'NOT embedded' or mirror-axis orientation during final-15-minute rush.",
      },
      {
        subject: "Numerical Ability",
        focusBadge: "Speed Arithmetic",
        topics: [
          "Simplification, Fractions, Decimals, Percentages, Averages & Ratio-Proportion",
          "Simple/Compound Interest, Discount, Time & Work, Trains & Boats",
          "Area, Perimeter & Volume of Standard Geometric Shapes",
        ],
        cbtTrap:
          "Sign and unit-conversion errors (km/hr to m/s) in otherwise straightforward formulas.",
      },
      {
        subject: "Basic Legal, Computer & Language Awareness",
        focusBadge: "Cadre-Specific Module",
        topics: [
          "Constitutional Basics: Parliament, President, Governor, Fundamental Duties & Panchayats",
          "Delhi Police CBT: MS Excel Formulas, MS Word Shortcuts, Web Browsers & Email Protocols",
          "State Constable Papers: General Hindi Grammar (Sandhi, Samas, Vilom, Muhavare)",
        ],
        cbtTrap:
          "Skipping MS Excel shortcut syntax or Hindi grammatical exceptions that yield rapid marks.",
      },
    ],
  },
];

const CBT_PACING_BENCHMARKS = [
  {
    section: "General Knowledge & Current Affairs",
    allocatedTime: "18–22 Mins",
    timeBarPct: 24,
    accuracyTarget: 78,
    benchmarkNote:
      "Rapid single-pass reading: mark certain answers in under 25 seconds and skip ambiguous trivia.",
  },
  {
    section: "Reasoning & Mental Aptitude",
    allocatedTime: "28–32 Mins",
    timeBarPct: 35,
    accuracyTarget: 90,
    benchmarkNote:
      "Highest net-score anchor section when non-verbal patterns and coding rules are practiced systematically.",
  },
  {
    section: "Numerical Ability & Arithmetic",
    allocatedTime: "26–30 Mins",
    timeBarPct: 33,
    accuracyTarget: 84,
    benchmarkNote:
      "Two-wave attempt discipline: clear direct percentages/ratios first; return to multi-step word problems.",
  },
  {
    section: "Basic Law / Computer / Language Module",
    allocatedTime: "12–16 Mins",
    timeBarPct: 18,
    accuracyTarget: 86,
    benchmarkNote:
      "High return per minute on constitutional articles, MS Office shortcuts, or Hindi grammar rules.",
  },
];

const SHIFT_ARCHITECTURE_CARDS = [
  {
    code: "SYS-01",
    icon: Languages,
    title: "Instant Bilingual Hindi / English Toggle",
    detail:
      "Switch any question between Devanagari Hindi and English mid-test so technical terms in Basic Law, Mental Aptitude, or Computer Fundamentals are crystal clear.",
  },
  {
    code: "SYS-02",
    icon: Layers,
    title: "Multi-Shift PYQ Difficulty Calibration",
    detail:
      "Police CBTs run across dozens of shifts with score normalization. Practice tests mirror real easy-moderate-tough shift distributions so nothing catches you off guard.",
  },
  {
    code: "SYS-03",
    icon: Monitor,
    title: "Authentic Question-Palette CBT Controls",
    detail:
      "Train with standard Marked-for-Review, Answered, Not-Visited color states and strict countdown timers matching official examination centre interfaces.",
  },
  {
    code: "SYS-04",
    icon: FileText,
    title: "Step-by-Step Written Solution Keys",
    detail:
      "Every mock unlocks concise written explanations covering statutory article citations, short-cut arithmetic steps, and option-elimination logic.",
  },
];

const FAQS = [
  {
    q: "Does this test series cover written CBT exams for both Sub-Inspector (SI) and Constable ranks?",
    a: "Yes. The Police category is structured across officer-level Sub-Inspector (SI) written papers (including Basic Law, Constitution, and advanced Mental Aptitude) as well as Delhi Police Constable, State Police Constable, and Central Police objective CBT formats.",
  },
  {
    q: "Can I attempt the Police mock tests in Hindi as well as English?",
    a: "Yes. Questions and written post-test solutions support bilingual Hindi and English viewing, allowing you to practice in your preferred examination medium.",
  },
  {
    q: "Are Computer Knowledge and Basic Law (Mool Vidhi / Constitution) questions included?",
    a: "Yes. Delhi Police Constable mocks incorporate dedicated MS Word, MS Excel, and Internet protocol modules, while Sub-Inspector (SI) mocks include Constitutional Polity, criminal law basics, and minor acts.",
  },
  {
    q: "Does ExamBoost offer physical training, live video classes, or recorded lectures?",
    a: "No. ExamBoost is exclusively an online written-exam test series platform providing timed objective CBT mocks, sectional practice sets, shift-level PYQ simulations, written explanations, and score/time analytics.",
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
      : "Structured online CBT test series engineered for Police Sub-Inspector and Constable written examinations.";
  const mrp =
    typeof rec.mrp === "number" && rec.mrp > product.sellingPrice
      ? rec.mrp
      : typeof rec.originalPrice === "number" &&
        rec.originalPrice > product.sellingPrice
      ? rec.originalPrice
      : null;
  const totalTests =
    typeof rec.totalTests === "number" && rec.totalTests > 0
      ? `${rec.totalTests} CBT Tests`
      : typeof rec.testsCount === "number" && rec.testsCount > 0
      ? `${rec.testsCount} CBT Tests`
      : typeof rec.testCount === "number" && rec.testCount > 0
      ? `${rec.testCount} CBT Tests`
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
      : "Live Written CBT Series";

  return { subtitle, mrp, totalTests, validity, features, badge };
}

export default function PoliceClient({
  initialProducts,
  initialError,
}: PoliceClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "police",
    routePath: "/exams/police",
    accentColor: "#234B6E",
    initialProducts,
    initialError,
  });

  const [selectedTrack, setSelectedTrack] = useState<"si" | "constable">("si");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeSyllabus =
    SYLLABUS_TRACKS.find((t) => t.id === selectedTrack) ?? SYLLABUS_TRACKS[0];

  return (
    <div className="min-h-screen bg-[#F3F6F9] text-[#122436] pt-20 font-sans">
      {/* SECTION 1: HIGH-CONTRAST STRUCTURED COMMAND HERO */}
      <section className="bg-[#F3F6F9] border-b border-[#CFDCE8]">
        {/* Top Classification Bar */}
        <div className="bg-[#122436] text-[#FFFFFF] border-b border-[#234B6E]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em]">
            <span className="inline-flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-[#CFDCE8]" />
              <span>POLICE RECRUITMENT WRITTEN EXAMINATIONS • SI & CONSTABLE CBT</span>
            </span>
            <span className="text-[#CFDCE8]">
              ONLINE OBJECTIVE TEST SERIES · HINDI & ENGLISH MEDIUM
            </span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* 56% Left Bold Authoritative Sans Typography */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FFFFFF] border border-[#CFDCE8] text-[#234B6E] text-xs font-extrabold uppercase tracking-[0.14em] mb-6">
                <Crosshair className="w-3.5 h-3.5" />
                <span>Written Merit & Speed Calibration Platform</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.3rem] font-extrabold text-[#122436] leading-[1.08] tracking-tight mb-6">
                Precision CBT Practice for Police SI & Constable Written Exams.
              </h1>

              <p className="text-base sm:text-lg text-[#354C63] leading-relaxed max-w-2xl mb-8">
                Written cutoffs in Police Sub-Inspector, Delhi Police Executive, and State
                Constable recruitments are decided by second-by-second accuracy under negative
                marking. Train with structured bilingual mock tests covering General Knowledge,
                Mental Aptitude, Arithmetic Speed, Computer Fundamentals, and Basic Law.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 mb-10">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="px-7 py-4 bg-[#234B6E] hover:bg-[#193854] text-[#FFFFFF] font-extrabold text-sm sm:text-base uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <span>Explore Police Test Series</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("cadres")}
                  className="px-7 py-4 bg-[#FFFFFF] hover:bg-[#E7EEF5] text-[#122436] border border-[#CFDCE8] font-extrabold text-sm sm:text-base uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <span>Inspect Recruitment Cadres</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 bg-[#FFFFFF] border border-[#CFDCE8]">
                {[
                  {
                    k: "Cadre Coverage",
                    v: "SI & Constable",
                    d: "State + Central Boards",
                  },
                  {
                    k: "Exam Mode",
                    v: "Timed CBT",
                    d: "90 & 120 Min Formats",
                  },
                  {
                    k: "Language",
                    v: "100% Bilingual",
                    d: "Hindi & English Toggle",
                  },
                  {
                    k: "Diagnostics",
                    v: "Shift Accuracy",
                    d: "Penalty & Speed Audit",
                  },
                ].map((spec, idx) => (
                  <div
                    key={spec.k}
                    className={`p-4 ${
                      idx < 3 ? "border-b sm:border-b-0 sm:border-r border-[#CFDCE8]" : ""
                    }`}
                  >
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#234B6E] mb-1">
                      {spec.k}
                    </p>
                    <p className="text-base font-extrabold text-[#122436]">{spec.v}</p>
                    <p className="text-xs text-[#4B637A] mt-0.5">{spec.d}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 44% Right Framed Aspirant inside Solid Steel-Bordered Preparation Brief Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FFFFFF] border-2 border-[#CFDCE8] p-4 sm:p-5 shadow-xs">
                <div className="bg-[#122436] text-[#FFFFFF] px-4 py-3 flex items-center justify-between mb-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.16em]">
                    Preparation Brief · CBT Unit
                  </span>
                  <span className="px-2 py-0.5 bg-[#234B6E] text-[10px] font-extrabold uppercase tracking-wider">
                    Written Stage
                  </span>
                </div>

                <div className="border border-[#CFDCE8] bg-[#F3F6F9] overflow-hidden">
                  <img
                    src="/police_exam_aspirant.png"
                    alt="Police recruitment aspirant practicing written CBT mock examination"
                    className="w-full h-[290px] sm:h-[330px] object-cover object-center block"
                  />
                </div>

                <div className="mt-4 bg-[#F3F6F9] border border-[#CFDCE8] p-4">
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#234B6E] mb-1.5">
                    Core Assessment Domains
                  </p>
                  <p className="text-sm font-extrabold text-[#122436] tracking-tight">
                    Written Exam Readiness: GK · Reasoning · Numerical · Law Basics
                  </p>
                  <div className="mt-3 pt-3 border-t border-[#CFDCE8] grid grid-cols-2 gap-2 text-xs text-[#354C63] font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#234B6E]" />
                      IPC/BNS & Polity Basics
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#234B6E]" />
                      MS Office & State GK
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: POLICE RECRUITMENT EXAMINATION PANELS */}
      <section
        id="cadres"
        className="bg-[#FFFFFF] border-b border-[#CFDCE8] py-16 lg:py-20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#234B6E] mb-2">
                Command Panel 01 · Recruitment Written Tracks
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#122436] tracking-tight">
                Police Recruitment Examination Panels
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#354C63] max-w-xl">
              Review paper duration, subject weightage, and CBT evaluation rules across the four
              major police written recruitment frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RECRUITMENT_CADRES.map((cadre) => (
              <div
                key={cadre.code}
                className="bg-[#F3F6F9] border border-[#CFDCE8] flex flex-col justify-between"
              >
                <div>
                  <div className="bg-[#122436] text-[#FFFFFF] px-5 py-3 flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#CFDCE8]">
                      {cadre.code}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      {cadre.durationSpec}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-extrabold text-[#122436] mb-1">
                      {cadre.title}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#234B6E] mb-5">
                      {cadre.boardScope}
                    </p>

                    <ul className="space-y-2.5 mb-5">
                      {cadre.sections.map((sec) => (
                        <li
                          key={sec}
                          className="flex items-start gap-2.5 text-sm text-[#24384D]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#234B6E] shrink-0 mt-0.5" />
                          <span>{sec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#FFFFFF] border-t border-[#CFDCE8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs text-[#4B637A] font-medium">
                    {cadre.markingNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => checkout.scrollToSection("catalog")}
                    className="px-4 py-2.5 bg-[#234B6E] hover:bg-[#122436] text-[#FFFFFF] text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                  >
                    <span>View Series</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE POLICE TEST SERIES CATALOG */}
      <section
        id="catalog"
        className="bg-[#F3F6F9] border-b border-[#CFDCE8] py-16 lg:py-20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#234B6E] mb-2">
                Command Panel 02 · Live Police Test Series Catalog
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#122436] tracking-tight">
                Police Written CBT Mock Packages
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/exams"
                className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#E4ECF3] border border-[#CFDCE8] text-xs font-extrabold uppercase tracking-wider text-[#122436] transition-colors"
              >
                All Exam Series
              </Link>
              <Link
                href="/dashboard"
                className="px-4 py-2.5 bg-[#122436] hover:bg-[#234B6E] text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF] transition-colors"
              >
                My Dashboard
              </Link>
            </div>
          </div>

          {checkout.catalogError && (
            <div className="mb-6 p-4 bg-[#FFFFFF] border border-[#CFDCE8] text-sm text-[#122436] flex items-center justify-between gap-4">
              <span>
                <strong>Catalog Sync Notice:</strong> {checkout.catalogError}
              </span>
              <Link
                href="/exams"
                className="text-xs font-extrabold uppercase tracking-wider text-[#234B6E] underline shrink-0"
              >
                Open Central Directory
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
                    className="bg-[#FFFFFF] border border-[#CFDCE8] p-6 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-2.5 py-1 bg-[#F3F6F9] border border-[#CFDCE8] text-[11px] font-extrabold uppercase tracking-wider text-[#234B6E]">
                          {meta.badge}
                        </span>
                        {owned && (
                          <span className="px-2.5 py-1 bg-[#122436] text-[#FFFFFF] text-[11px] font-extrabold uppercase tracking-wider">
                            Active Access
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-extrabold text-[#122436] mb-2 leading-snug">
                        {product.title}
                      </h3>
                      <p className="text-sm text-[#354C63] leading-relaxed mb-5">
                        {meta.subtitle}
                      </p>

                      {(meta.totalTests || meta.validity) && (
                        <div className="flex flex-wrap gap-2 mb-5 pb-4 border-b border-[#CFDCE8]">
                          {meta.totalTests && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3F6F9] border border-[#CFDCE8] text-xs font-bold text-[#122436]">
                              <FileText className="w-3.5 h-3.5 text-[#234B6E]" />
                              {meta.totalTests}
                            </span>
                          )}
                          {meta.validity && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3F6F9] border border-[#CFDCE8] text-xs font-bold text-[#122436]">
                              <Clock className="w-3.5 h-3.5 text-[#234B6E]" />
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
                              className="flex items-start gap-2 text-xs text-[#354C63]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#234B6E] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#CFDCE8]">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4B637A] block">
                            Package Fee
                          </span>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-extrabold text-[#122436]">
                              {product.sellingPrice > 0
                                ? formatINR(product.sellingPrice)
                                : "Inspect Plan"}
                            </span>
                            {meta.mrp && (
                              <span className="text-xs text-[#6B8299] line-through">
                                {formatINR(meta.mrp)}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="text-xs font-extrabold uppercase tracking-wider text-[#234B6E] hover:underline cursor-pointer"
                        >
                          View Breakdown
                        </button>
                      </div>

                      {owned ? (
                        <button
                          type="button"
                          onClick={checkout.goToDashboard}
                          className="w-full py-3.5 bg-[#122436] hover:bg-[#234B6E] text-[#FFFFFF] text-sm font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Launch in Dashboard
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => checkout.handleBuyNow(product)}
                          className="w-full py-3.5 bg-[#234B6E] hover:bg-[#193854] text-[#FFFFFF] text-sm font-extrabold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>Enroll Now</span>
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
              <div className="bg-[#FFFFFF] border border-[#CFDCE8] p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#234B6E] mb-1">
                    Catalog Status · Structured Written Track Blueprints
                  </p>
                  <p className="text-sm text-[#354C63]">
                    Police recruitment written test batches are synchronized through the central
                    catalog as recruitment notifications open. Review the track architectures below
                    or browse active passes on the main exams portal.
                  </p>
                </div>
                <Link
                  href="/exams"
                  className="px-5 py-3 bg-[#234B6E] hover:bg-[#122436] text-[#FFFFFF] text-xs font-extrabold uppercase tracking-wider shrink-0 text-center transition-colors"
                >
                  Open Central Catalog
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {POLICE_BLUEPRINT_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bg-[#FFFFFF] border border-[#CFDCE8] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 bg-[#F3F6F9] border border-[#CFDCE8] text-[11px] font-extrabold uppercase tracking-wider text-[#234B6E]">
                          {pkg.tag}
                        </span>
                        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#587087]">
                          {pkg.id}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#122436] mb-2">
                        {pkg.title}
                      </h3>
                      <p className="text-xs font-bold uppercase tracking-wide text-[#234B6E] mb-2.5">
                        {pkg.coverage}
                      </p>
                      <p className="text-sm text-[#354C63] leading-relaxed mb-6">
                        {pkg.format}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#CFDCE8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#587087]">
                        Structured CBT Blueprint
                      </span>
                      <div className="flex items-center gap-2">
                        <Link
                          href="/exams"
                          className="px-4 py-2.5 bg-[#234B6E] hover:bg-[#122436] text-[#FFFFFF] text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>Check All Series</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href="/dashboard"
                          className="px-4 py-2.5 bg-[#F3F6F9] hover:bg-[#E2EBF3] border border-[#CFDCE8] text-[#122436] text-xs font-extrabold uppercase tracking-wider transition-colors"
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

      {/* SECTION 4: INTERACTIVE WRITTEN SYLLABUS MATRIX */}
      <section className="bg-[#FFFFFF] border-b border-[#CFDCE8] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#234B6E] mb-2">
                Command Panel 03 · Interactive Written Syllabus Matrix
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#122436] tracking-tight">
                Sub-Inspector vs Constable Written Blueprint
              </h2>
            </div>

            <div className="inline-flex border border-[#CFDCE8] bg-[#F3F6F9] self-start">
              {SYLLABUS_TRACKS.map((track) => {
                const active = track.id === activeSyllabus.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedTrack(track.id)}
                    className={`px-5 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                      active
                        ? "bg-[#234B6E] text-[#FFFFFF]"
                        : "bg-[#F3F6F9] hover:bg-[#FFFFFF] text-[#122436]"
                    }`}
                  >
                    {track.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#122436] text-[#FFFFFF] px-6 py-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#CFDCE8]">
              Active Matrix: {activeSyllabus.label}
            </span>
            <p className="text-xs sm:text-sm text-[#E4ECF3] max-w-2xl">
              {activeSyllabus.examFrame}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeSyllabus.pillars.map((pillar, i) => (
              <div
                key={pillar.subject}
                className="bg-[#F3F6F9] border border-[#CFDCE8] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#234B6E]">
                      Domain 0{i + 1}
                    </span>
                    <span className="px-2.5 py-1 bg-[#FFFFFF] border border-[#CFDCE8] text-[11px] font-bold uppercase tracking-wider text-[#122436]">
                      {pillar.focusBadge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-[#122436] mb-4">
                    {pillar.subject}
                  </h3>

                  <ul className="space-y-2.5 mb-5">
                    {pillar.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2.5 text-sm text-[#2B4055]"
                      >
                        <BookOpen className="w-4 h-4 text-[#234B6E] shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#CFDCE8] bg-[#FFFFFF] p-3.5">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#234B6E] mb-1">
                    Common CBT Mark-Leakage Trap
                  </p>
                  <p className="text-xs text-[#354C63] leading-relaxed">
                    {pillar.cbtTrap}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: HIGH-SPEED SCORE & SECTION ACCURACY VISUALIZATION */}
      <section className="bg-[#F3F6F9] border-b border-[#CFDCE8] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#234B6E] mb-2">
                Command Panel 04 · Speed & Accuracy Telemetry
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#122436] tracking-tight mb-4">
                90 & 120-Minute CBT Section Pacing Dashboard
              </h2>
              <p className="text-sm sm:text-base text-[#354C63] leading-relaxed mb-6">
                In high-cutoff Police CBTs, getting stuck on two lengthy mensuration or seating
                arrangement problems can starve the General Knowledge and Law/Computer sections of
                crucial final-quarter minutes. Our post-test analytics isolate time-per-section
                against accuracy.
              </p>

              <div className="bg-[#FFFFFF] border border-[#CFDCE8] p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#CFDCE8] pb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#122436]">
                    CBT Clock Allocation Protocol
                  </span>
                  <Scale className="w-4 h-4 text-[#234B6E]" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#F3F6F9] border border-[#CFDCE8] p-3.5">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#234B6E]">
                      90-Min Executive CBT
                    </p>
                    <p className="text-lg font-extrabold text-[#122436] mt-1">
                      54 Sec / Question
                    </p>
                    <p className="text-xs text-[#4B637A] mt-0.5">
                      100 Questions · 0.25 Penalty
                    </p>
                  </div>
                  <div className="bg-[#F3F6F9] border border-[#CFDCE8] p-3.5">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#234B6E]">
                      120-Min State / SI CBT
                    </p>
                    <p className="text-lg font-extrabold text-[#122436] mt-1">
                      48–60 Sec / Question
                    </p>
                    <p className="text-xs text-[#4B637A] mt-0.5">
                      120–160 Questions · Multi-Part
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#CFDCE8] p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#CFDCE8]">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#122436]">
                    Sectional Time Budget & Target Accuracy Bars
                  </h3>
                  <p className="text-xs text-[#4B637A] mt-0.5">
                    Solid benchmark bars tracked across ExamBoost Police CBT scorecards
                  </p>
                </div>
                <BarChart3 className="w-5 h-5 text-[#234B6E]" />
              </div>

              <div className="space-y-5">
                {CBT_PACING_BENCHMARKS.map((item) => (
                  <div
                    key={item.section}
                    className="bg-[#F3F6F9] border border-[#CFDCE8] p-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                      <span className="font-extrabold text-sm sm:text-base text-[#122436]">
                        {item.section}
                      </span>
                      <div className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-wider">
                        <span className="text-[#234B6E]">
                          Clock: {item.allocatedTime}
                        </span>
                        <span className="px-2 py-0.5 bg-[#122436] text-[#FFFFFF]">
                          Accuracy: {item.accuracyTarget}%
                        </span>
                      </div>
                    </div>

                    {/* Dual Solid Bar Readout: Accuracy + Time Share */}
                    <div className="space-y-2 mb-2.5">
                      <div>
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#4B637A] mb-1">
                          <span>Target Precision Threshold</span>
                          <span>{item.accuracyTarget}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-[#FFFFFF] border border-[#CFDCE8]">
                          <div
                            className="h-full bg-[#234B6E]"
                            style={{ width: `${item.accuracyTarget}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#4B637A] mb-1">
                          <span>Share of Total Paper Clock</span>
                          <span>{item.timeBarPct}%</span>
                        </div>
                        <div className="w-full h-2 bg-[#FFFFFF] border border-[#CFDCE8]">
                          <div
                            className="h-full bg-[#122436]"
                            style={{ width: `${item.timeBarPct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-[#354C63] leading-relaxed">
                      {item.benchmarkNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: BILINGUAL HINDI/ENGLISH CBT INTERFACE & PYQ SHIFT PRACTICE ARCHITECTURE */}
      <section className="bg-[#FFFFFF] border-b border-[#CFDCE8] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#234B6E] mb-2">
              Command Panel 05 · Interface & Shift Practice Architecture
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#122436] tracking-tight mb-4">
              Bilingual CBT Simulation & PYQ Shift Benchmarking
            </h2>
            <p className="text-sm sm:text-base text-[#354C63] leading-relaxed">
              Every practice module is built strictly around computer-based written examination
              mechanics — replicating real exam-centre navigation, bilingual text clarity, and
              previous-year shift difficulty patterns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHIFT_ARCHITECTURE_CARDS.map((card) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={card.code}
                  className="bg-[#F3F6F9] border border-[#CFDCE8] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 bg-[#122436] text-[#FFFFFF] flex items-center justify-center">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#234B6E]">
                        {card.code}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#122436] mb-2.5 leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#354C63] leading-relaxed">
                      {card.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: POLICE WRITTEN-EXAM FAQ ACCORDION + SOLID #122436 COMMAND CLOSING STRIP */}
      <section id="faq" className="bg-[#F3F6F9] py-16 lg:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto mb-16">
            <div className="text-center mb-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#234B6E] mb-2">
                Command Panel 06 · Written Examination FAQs
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#122436] tracking-tight">
                Police CBT Test Series Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-[#FFFFFF] border border-[#CFDCE8]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-extrabold text-base sm:text-lg text-[#122436]">
                        {faq.q}
                      </span>
                      <span
                        className={`w-8 h-8 border border-[#CFDCE8] flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#234B6E] text-[#FFFFFF]"
                            : "bg-[#F3F6F9] text-[#122436]"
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
                      <div className="px-6 pb-5 pt-2 border-t border-[#CFDCE8] text-sm text-[#354C63] leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solid #122436 Command Closing Strip inside Section 7 */}
          <div className="bg-[#122436] border-2 border-[#234B6E] p-8 sm:p-12 text-[#FFFFFF]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="inline-block px-3 py-1 bg-[#234B6E] text-[#FFFFFF] text-[11px] font-extrabold uppercase tracking-[0.18em] mb-4">
                  SI & CONSTABLE WRITTEN CBT READINESS
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight mb-3">
                  Train Your Written Speed, Legal Accuracy, and Shift Discipline.
                </h3>
                <p className="text-sm sm:text-base text-[#CFDCE8] max-w-2xl leading-relaxed">
                  Inspect live Police test series packages or compare recruitment cadre patterns
                  to start structured bilingual CBT simulations.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="w-full px-6 py-4 bg-[#234B6E] hover:bg-[#2E5F8A] text-[#FFFFFF] font-extrabold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Explore Police Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/exams"
                  className="w-full px-6 py-3.5 bg-transparent hover:bg-[#1A334C] text-[#FFFFFF] border border-[#CFDCE8] font-extrabold text-xs uppercase tracking-wider text-center transition-colors"
                >
                  Browse All Exam Categories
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
