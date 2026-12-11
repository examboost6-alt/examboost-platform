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
  FileSpreadsheet,
  Languages,
  Layers,
  LayoutGrid,
  ShieldCheck,
  SlidersHorizontal,
  Table2,
  Target,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "../components/useCategoryCatalogCheckout";

interface SscClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError: string | null;
}

type CbeSectionKey = "reasoning" | "ga" | "quant" | "english";

const CBE_PREVIEW_SECTIONS: Record<
  CbeSectionKey,
  {
    tabLabel: string;
    qNumber: number;
    topicTag: string;
    questionEn: string;
    questionHi: string;
    optionsEn: string[];
    optionsHi: string[];
    selectedIdx: number;
    palette: Array<"answered" | "review" | "unanswered" | "unvisited">;
  }
> = {
  reasoning: {
    tabLabel: "Reasoning",
    qNumber: 14,
    topicTag: "Number Set Analogy",
    questionEn:
      "Select the set in which the numbers are related in the same way as are the numbers of the given sets: (12, 156, 13) and (15, 255, 17).",
    questionHi:
      "उस समुच्चय का चयन करें जिसमें संख्याएँ उसी प्रकार संबंधित हैं जिस प्रकार दिए गए समुच्चयों की संख्याएँ हैं: (12, 156, 13) और (15, 255, 17)।",
    optionsEn: [
      "(14, 224, 16)",
      "(16, 270, 18)",
      "(11, 142, 13)",
      "(18, 320, 19)",
    ],
    optionsHi: [
      "(14, 224, 16)",
      "(16, 270, 18)",
      "(11, 142, 13)",
      "(18, 320, 19)",
    ],
    selectedIdx: 0,
    palette: [
      "answered",
      "answered",
      "answered",
      "review",
      "answered",
      "unanswered",
      "answered",
      "answered",
      "review",
      "answered",
      "answered",
      "unvisited",
    ],
  },
  ga: {
    tabLabel: "General Awareness",
    qNumber: 38,
    topicTag: "Constitutional Polity",
    questionEn:
      "Which Article of the Constitution of India deals with the presentation of the Annual Financial Statement before both Houses of Parliament?",
    questionHi:
      "भारत के संविधान का कौन-सा अनुच्छेद संसद के दोनों सदनों के समक्ष वार्षिक वित्तीय विवरण प्रस्तुत करने से संबंधित है?",
    optionsEn: ["Article 110", "Article 112", "Article 117", "Article 266"],
    optionsHi: ["अनुच्छेद 110", "अनुच्छेद 112", "अनुच्छेद 117", "अनुच्छेद 266"],
    selectedIdx: 1,
    palette: [
      "answered",
      "unanswered",
      "answered",
      "answered",
      "unanswered",
      "answered",
      "review",
      "answered",
      "unvisited",
      "unvisited",
      "answered",
      "unvisited",
    ],
  },
  quant: {
    tabLabel: "Quant",
    qNumber: 63,
    topicTag: "Geometry & Secants",
    questionEn:
      "Chords AB and CD of a circle intersect externally at P. If AB = 7 cm, BP = 5 cm and DP = 4 cm, find the length of chord CD.",
    questionHi:
      "किसी वृत्त की जीवाएँ AB और CD बाह्य रूप से बिंदु P पर प्रतिच्छेद करती हैं। यदि AB = 7 सेमी, BP = 5 सेमी और DP = 4 सेमी है, तो जीवा CD की लंबाई ज्ञात कीजिए।",
    optionsEn: ["11 cm", "12 cm", "9.5 cm", "10 cm"],
    optionsHi: ["11 सेमी", "12 सेमी", "9.5 सेमी", "10 सेमी"],
    selectedIdx: 0,
    palette: [
      "answered",
      "review",
      "answered",
      "answered",
      "review",
      "unanswered",
      "answered",
      "unvisited",
      "unvisited",
      "answered",
      "review",
      "unvisited",
    ],
  },
  english: {
    tabLabel: "English",
    qNumber: 89,
    topicTag: "Voice Transformation",
    questionEn:
      "Select the option that expresses the given sentence in Passive Voice: 'The commission published the revised Tier-II answer key yesterday.'",
    questionHi:
      "Select the option that expresses the given sentence in Passive Voice: 'The commission published the revised Tier-II answer key yesterday.' (English Section Only)",
    optionsEn: [
      "The revised Tier-II answer key was published by the commission yesterday.",
      "The revised Tier-II answer key had been published yesterday by the commission.",
      "The revised Tier-II answer key is published by the commission yesterday.",
      "The commission had published the revised Tier-II answer key yesterday.",
    ],
    optionsHi: [
      "The revised Tier-II answer key was published by the commission yesterday.",
      "The revised Tier-II answer key had been published yesterday by the commission.",
      "The revised Tier-II answer key is published by the commission yesterday.",
      "The commission had published the revised Tier-II answer key yesterday.",
    ],
    selectedIdx: 0,
    palette: [
      "answered",
      "answered",
      "answered",
      "answered",
      "answered",
      "answered",
      "review",
      "answered",
      "answered",
      "answered",
      "unanswered",
      "unvisited",
    ],
  },
};

const SSC_EXAM_MATRIX = [
  {
    code: "SSC CGL",
    title: "Combined Graduate Level",
    classification: "Group B & Group C Ministerial / Inspector Posts",
    tiers: "Tier-I (Qualifying) + Tier-II (Session I Merit + Computer & DEST)",
    mode: "CBE (Objective + Data Entry Speed Test)",
    marking: "Tier-I: +2 / -0.50 | Tier-II: +3 / -1.00",
    subjects: "Quant, Reasoning, English, General Awareness, Computer",
    href: "/exams/ssc-exams/ssc-cgl",
  },
  {
    code: "SSC CHSL",
    title: "Combined Higher Secondary Level",
    classification: "10+2 Clerical Cadre (LDC, JSA, DEO)",
    tiers: "Tier-I (Qualifying) + Tier-II (Modules I, II, III + Skill/Typing)",
    mode: "CBE (Objective + Typing Module)",
    marking: "Tier-I: +2 / -0.50 | Tier-II: +3 / -1.00",
    subjects: "Quant, Reasoning, English, General Awareness, Computer",
    href: "/exams/ssc-exams/ssc-chsl",
  },
  {
    code: "SSC CPO",
    title: "Sub-Inspector in Delhi Police & CAPFs",
    classification: "Group B & C Uniformed Law Enforcement",
    tiers: "Paper-I (200 Qs CBE) + PST/PET + Paper-II (200 Qs English CBE)",
    mode: "CBE (Two Written Objective Stages)",
    marking: "Paper-I & II: +1.00 / -0.25 per question",
    subjects: "Reasoning, GA, Quant, Intensive English Comprehension",
    href: "/exams/ssc-exams/ssc-cpo",
  },
  {
    code: "SSC MTS",
    title: "Multi-Tasking (Non-Technical) & Havaldar",
    classification: "Group C Central Government Support Cadre",
    tiers: "Single CBE Split into Session-I (No Negative) + Session-II (Merit)",
    mode: "CBE (Two Continuous 45-Min Sessions)",
    marking: "Session-I: +3 / 0 | Session-II: +3 / -1.00",
    subjects: "Numerical & Maths, Reasoning, General Awareness, English",
    href: "/exams/ssc-exams/ssc-mts",
  },
];

const FALLBACK_SSC_TRACKS = [
  {
    code: "CGL TIER-I & II TRACK",
    title: "SSC CGL Complete CBE Architecture",
    scope:
      "60-minute Tier-I speed simulations paired with Tier-II Section-I (Maths + Reasoning), Section-II (English + GA), and Section-III Computer Knowledge drills.",
    patternSpec: "Tier-I (100 Qs / 60m) • Tier-II (150 Qs / 135m)",
    href: "/exams/ssc-exams/ssc-cgl",
  },
  {
    code: "CHSL 10+2 CBE TRACK",
    title: "SSC CHSL Tier-I & Tier-II Modular Mocks",
    scope:
      "Shift-calibrated 10+2 level quantitative, reasoning, general awareness, and English comprehension test sets structured around recent CBE difficulty.",
    patternSpec: "Tier-I (100 Qs / 60m) • Tier-II Session-Based",
    href: "/exams/ssc-exams/ssc-chsl",
  },
  {
    code: "CPO PAPER-I & II TRACK",
    title: "SSC CPO 2-Hour Endurance & English Mastery",
    scope:
      "200-question Paper-I full stamina tests across 4 equal 50-question sections plus dedicated 200-question Paper-II English comprehension papers.",
    patternSpec: "Paper-I (200 Qs / 120m) • Paper-II (200 Qs / 120m)",
    href: "/exams/ssc-exams/ssc-cpo",
  },
  {
    code: "MTS DUAL-SESSION TRACK",
    title: "SSC MTS Session-I & Session-II Merit Mocks",
    scope:
      "Penalty-free Session-I qualifying practice followed immediately by high-accuracy Session-II General Awareness and English merit simulations.",
    patternSpec: "Session-I (40 Qs / 45m) • Session-II (50 Qs / 45m)",
    href: "/exams/ssc-exams/ssc-mts",
  },
];

const SUBJECT_DRILLS = [
  {
    id: "quant",
    label: "Quantitative Aptitude",
    tier1Spec: "25 Questions • 50 Marks (+2 / -0.50)",
    tier2Spec: "30 Questions • 90 Marks (+3 / -1.00) in Section-I",
    summary:
      "Balances rapid ratio/percentage arithmetic with theorem-driven Advance Maths geometry, trigonometry, and algebraic identities.",
    drills: [
      {
        topic: "Geometry, Circle Chords & Similarity",
        focus: "Direct theorem application, tangent-secant relations, cyclic quadrilaterals, and triangle centers.",
      },
      {
        topic: "Percentage, Profit-Loss & CI/SI",
        focus: "Successive fraction equivalents, effective rate shortcuts, and installment calculation accuracy.",
      },
      {
        topic: "Trigonometry, Algebra & Mensuration 3D",
        focus: "Value substitution checks, degree-symmetry identities, and prism/pyramid/frustum volume ratios.",
      },
      {
        topic: "Tabular & Pie-Chart Data Interpretation",
        focus: "Multi-dataset ratio comparisons and approximation under strict 40-second per-question budgets.",
      },
    ],
  },
  {
    id: "reasoning",
    label: "General Intelligence & Reasoning",
    tier1Spec: "25 Questions • 50 Marks (+2 / -0.50)",
    tier2Spec: "30 Questions • 90 Marks (+3 / -1.00) in Section-I",
    summary:
      "Separates sub-20-second visual/verbal deductions from multi-operation number set analogies and Tier-II critical reasoning.",
    drills: [
      {
        topic: "Number Series, Missing Matrix & Set Analogy",
        focus: "Prime-gap patterns, square/cube offsets, and algebraic triplet rule recognition from recent SSC shifts.",
      },
      {
        topic: "Coding-Decoding & Mathematical Operations",
        focus: "Opposite-letter positional shifts, sign-interchange BODMAS scanning, and consonant/vowel rules.",
      },
      {
        topic: "Syllogism, Blood Relations & Seating",
        focus: "Venn-diagram certainty vs possibility checks and coded family-tree expression decoding.",
      },
      {
        topic: "Non-Verbal Paper Folding, Mirror & Embedded Figures",
        focus: "Instant quadrant elimination to bank time for Quantitative Aptitude.",
      },
    ],
  },
  {
    id: "english",
    label: "English Comprehension",
    tier1Spec: "25 Questions • 50 Marks (+2 / -0.50)",
    tier2Spec: "45 Questions • 135 Marks (+3 / -1.00) — Highest Tier-II Weight",
    summary:
      "Carries the single largest mark share in CGL/CHSL Tier-II and CPO Paper-II, testing grammar precision, vocabulary, and long-passage inference.",
    drills: [
      {
        topic: "Cloze Test & Para-Jumble (PQRS) Sequencing",
        focus: "Pronoun-antecedent linking, chronological transition markers, and collocation precision.",
      },
      {
        topic: "Active-Passive Voice & Direct-Indirect Narration",
        focus: "Tense-matrix elimination rules enabling sub-12-second error-free selection.",
      },
      {
        topic: "Editorial & Factual Reading Passages",
        focus: "Tone identification, contextual vocabulary, and 3-passage Tier-II scrolling endurance.",
      },
      {
        topic: "High-Frequency PYQ Idioms, OWS & Error Spotting",
        focus: "Subject-verb agreement, preposition pairing, and recurring SSC lexical archives.",
      },
    ],
  },
  {
    id: "ga",
    label: "General Awareness",
    tier1Spec: "25 Questions • 50 Marks (+2 / -0.50)",
    tier2Spec: "25 Questions • 75 Marks (+3 / -1.00) in Section-II",
    summary:
      "Decisive merit differentiator in Tier-II and MTS Session-II where zero calculation time meets high negative-marking exposure.",
    drills: [
      {
        topic: "General Science (Physics, Chemistry, Biology)",
        focus: "SI units, periodic properties, plant/animal taxonomy, vitamins, and everyday chemical compounds.",
      },
      {
        topic: "Indian Polity, History & Geography",
        focus: "Constitutional Articles & Amendments, Medieval/Modern chronology, river systems, and census facts.",
      },
      {
        topic: "Static GK: Classical Dances, Festivals & Awards",
        focus: "Shift-wise high-recurrence cultural personalities, musical instruments, and sports terminology.",
      },
      {
        topic: "Economic Schemes & Union Budget Indicators",
        focus: "Five-Year Plan legacy questions, RBI monetary tools, and central government flagship initiatives.",
      },
    ],
  },
  {
    id: "computer",
    label: "Computer Proficiency",
    tier1Spec: "Not Tested Separately in Tier-I",
    tier2Spec: "20 Questions • 60 Marks (+3 / -1.00) — Mandatory Qualifying Gate",
    summary:
      "Failing the Tier-II Computer Knowledge qualifying cutoff disqualifies even high Section-I & II scorers, especially for CPT-designated posts.",
    drills: [
      {
        topic: "CPU Architecture, Memory Hierarchy & I/O Ports",
        focus: "Cache levels, RAM/ROM variants, instruction cycle registers, and peripheral bus standards.",
      },
      {
        topic: "MS Word, MS Excel Formulas & PowerPoint Shortcuts",
        focus: "Keyboard shortcut combinations, cell referencing ($A$1), and ribbon menu command locations.",
      },
      {
        topic: "Networking Protocols, OSI Layers & IP Addressing",
        focus: "TCP/UDP port numbers, HTTP/HTTPS/FTP/SMTP roles, and router/switch/gateway distinctions.",
      },
      {
        topic: "Cyber Security, Malware Types & Browser Threats",
        focus: "Trojan vs worm vs ransomware behavior, firewalls, cookies, and encryption fundamentals.",
      },
    ],
  },
];

const SPEED_BENCHMARKS = [
  {
    domain: "General Awareness",
    questions: "25 Qs",
    targetSec: 14,
    maxScale: 60,
    windowLabel: "5m 50s Total Block",
    strategy: "Direct recall only — zero blind guessing against -0.50 / -1.00 penalty.",
  },
  {
    domain: "English Comprehension",
    questions: "25 Qs",
    targetSec: 20,
    maxScale: 60,
    windowLabel: "8m 20s Total Block",
    strategy: "Grammar/Voice elimination first; Cloze passage read as a complete frame.",
  },
  {
    domain: "General Intelligence & Reasoning",
    questions: "25 Qs",
    targetSec: 34,
    maxScale: 60,
    windowLabel: "14m 10s Total Block",
    strategy: "Mark stubborn Number Set / Matrix items for review if unsolved at 45s.",
  },
  {
    domain: "Arithmetic Quantitative",
    questions: "13 Qs",
    targetSec: 45,
    maxScale: 60,
    windowLabel: "9m 45s Total Block",
    strategy: "Ratio & fraction conversion without writing multi-line linear equations.",
  },
  {
    domain: "Advance Maths (Geo / Trig / Alg)",
    questions: "12 Qs",
    targetSec: 52,
    maxScale: 60,
    windowLabel: "10m 25s Total Block",
    strategy: "Diagram property recall & value-putting checks; 11m+ saved for final review.",
  },
];

const SSC_FAQS = [
  {
    q: "Does the test player match the actual SSC TCS-iON CBE screen layout?",
    a: "Yes. The test engine reproduces the exact right-hand question status palette (Answered, Not Answered, Marked for Review, Answered & Marked for Review), section tabs, countdown timer position, and scrolling comprehension frame used at SSC examination centers.",
  },
  {
    q: "Can I switch individual questions between English and Hindi during a mock test?",
    a: "Yes. Apart from the English Comprehension section, every Quantitative Aptitude, General Intelligence & Reasoning, General Awareness, and Computer Knowledge question supports instant per-question English / हिन्दी toggling without resetting your timer.",
  },
  {
    q: "How are Tier-II sectional sessions and the Computer Knowledge module simulated?",
    a: "Tier-II mocks enforce SSC's session-locked structure: Section-I (Mathematical Abilities + Reasoning, 60 minutes), Section-II (English + General Awareness, 60 minutes), and Section-III Module-I (Computer Knowledge, 15 minutes) with separate qualifying evaluation.",
  },
  {
    q: "What type of solutions are provided after submitting an SSC mock test?",
    a: "ExamBoost is a dedicated online test series platform. Every test submission unlocks detailed written step-by-step text solutions covering both standard mathematical derivation and rapid exam-hall elimination methods, alongside question-by-question time telemetry.",
  },
  {
    q: "How does shift-wise PYQ practice help with SSC score normalization?",
    a: "Attempting full shift papers under strict 60-minute timers trains you to recognize tough-shift traps early and protect high accuracy rather than forcing risky guesses that trigger -0.50 (Tier-I) or -1.00 (Tier-II) deductions.",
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

export default function SscClient({
  initialProducts,
  initialError,
}: SscClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "ssc",
    routePath: "/exams/ssc-exams",
    accentColor: "#2B4C7E",
    initialProducts,
    initialError,
  });

  const [previewSection, setPreviewSection] =
    useState<CbeSectionKey>("reasoning");
  const [previewLang, setPreviewLang] = useState<"EN" | "HI">("EN");
  const [activeSubjectId, setActiveSubjectId] = useState<string>("quant");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentPreview = CBE_PREVIEW_SECTIONS[previewSection];
  const activeSubject =
    SUBJECT_DRILLS.find((s) => s.id === activeSubjectId) ?? SUBJECT_DRILLS[0];

  return (
    <div className="min-h-screen bg-[#FFFFFF] pt-20 text-[#182A46] font-sans antialiased selection:bg-[#2B4C7E] selection:text-[#FFFFFF]">
      {/* SECTION 1: HERO — CENTERED-LEFT COMMAND HEADER + RIGHT LIVE TCS-iON REPLICA CARD */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#D3DCE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Command Header (5 cols) */}
            <div className="lg:col-span-5 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#F2F5F9] border border-[#D3DCE8] text-[#2B4C7E] text-xs font-bold uppercase tracking-widest mb-6">
                <ShieldCheck className="w-4 h-4 text-[#2B4C7E]" />
                <span>SSC CBE Online Test Series</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#182A46] tracking-tight leading-[1.12] mb-5">
                Structured TCS-iON Simulation for SSC Tier-I &amp; Tier-II.
              </h1>

              <p className="text-base sm:text-lg text-[#182A46]/80 leading-relaxed mb-8">
                Practice SSC CGL, CHSL, CPO, and MTS computer-based mocks in an
                authentic exam terminal with per-question bilingual switching,
                strict session timers, and seconds-per-question telemetry.
              </p>

              <div className="grid grid-cols-3 gap-3 mb-8">
                <div className="p-3 bg-[#F2F5F9] border border-[#D3DCE8]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#2B4C7E]">
                    Interface
                  </p>
                  <p className="text-sm font-extrabold text-[#182A46] mt-0.5">
                    1:1 CBE UI
                  </p>
                </div>
                <div className="p-3 bg-[#F2F5F9] border border-[#D3DCE8]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#2B4C7E]">
                    Language
                  </p>
                  <p className="text-sm font-extrabold text-[#182A46] mt-0.5">
                    EN / हिन्दी
                  </p>
                </div>
                <div className="p-3 bg-[#F2F5F9] border border-[#D3DCE8]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#2B4C7E]">
                    Solutions
                  </p>
                  <p className="text-sm font-extrabold text-[#182A46] mt-0.5">
                    Step Text
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="px-6 py-3.5 bg-[#2B4C7E] hover:bg-[#182A46] text-[#FFFFFF] font-bold text-sm uppercase tracking-wider border border-[#2B4C7E] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore SSC Test Series</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("exam-table")}
                  className="px-6 py-3.5 bg-[#F2F5F9] hover:bg-[#FFFFFF] text-[#182A46] font-bold text-sm uppercase tracking-wider border border-[#D3DCE8] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Table2 className="w-4 h-4 text-[#2B4C7E]" />
                  <span>Compare SSC Exams</span>
                </button>
              </div>
            </div>

            {/* Right Live TCS-iON Replica Interface Card (7 cols) */}
            <div className="lg:col-span-7">
              <div className="bg-[#FFFFFF] border-2 border-[#182A46] shadow-sm overflow-hidden">
                {/* Terminal Top Header */}
                <div className="bg-[#182A46] text-[#FFFFFF] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2 py-0.5 bg-[#2B4C7E] text-[#FFFFFF] text-[11px] font-bold uppercase tracking-wider border border-[#D3DCE8]/30">
                      CBE Terminal
                    </span>
                    <span className="text-xs sm:text-sm font-bold tracking-wide">
                      SSC Tier-I Combined Examination Simulator
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 bg-[#2B4C7E] px-3 py-1 border border-[#D3DCE8]/30">
                      <Clock className="w-3.5 h-3.5 text-[#FFFFFF]" />
                      <span className="text-xs font-mono font-bold">
                        Time Left: 54:18 / 60:00
                      </span>
                    </div>
                  </div>
                </div>

                {/* Section Tabs + Bilingual Toggle Row */}
                <div className="bg-[#F2F5F9] border-b border-[#D3DCE8] px-3 py-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      Object.keys(CBE_PREVIEW_SECTIONS) as CbeSectionKey[]
                    ).map((key) => {
                      const active = previewSection === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setPreviewSection(key)}
                          className={`px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                            active
                              ? "bg-[#2B4C7E] text-[#FFFFFF] border-[#2B4C7E]"
                              : "bg-[#FFFFFF] text-[#182A46] border-[#D3DCE8] hover:border-[#2B4C7E]"
                          }`}
                        >
                          {CBE_PREVIEW_SECTIONS[key].tabLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Interactive Bilingual Toggle */}
                  <div className="inline-flex items-center border border-[#D3DCE8] bg-[#FFFFFF]">
                    <span className="px-2 py-1 text-[11px] font-bold text-[#182A46]/70 border-r border-[#D3DCE8] flex items-center gap-1">
                      <Languages className="w-3.5 h-3.5 text-[#2B4C7E]" />
                      View In:
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewLang("EN")}
                      className={`px-2.5 py-1 text-xs font-bold cursor-pointer ${
                        previewLang === "EN"
                          ? "bg-[#2B4C7E] text-[#FFFFFF]"
                          : "bg-[#FFFFFF] text-[#182A46]"
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewLang("HI")}
                      className={`px-2.5 py-1 text-xs font-bold border-l border-[#D3DCE8] cursor-pointer ${
                        previewLang === "HI"
                          ? "bg-[#2B4C7E] text-[#FFFFFF]"
                          : "bg-[#FFFFFF] text-[#182A46]"
                      }`}
                    >
                      हिन्दी
                    </button>
                  </div>
                </div>

                {/* Main Split: Question Frame + Status Palette */}
                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Question Frame */}
                  <div className="md:col-span-8 p-4 sm:p-5 border-b md:border-b-0 md:border-r border-[#D3DCE8]">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D3DCE8]">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#182A46]">
                          Question No. {currentPreview.qNumber}
                        </span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 bg-[#F2F5F9] border border-[#D3DCE8] text-[#2B4C7E]">
                          {currentPreview.topicTag}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-[#182A46]">
                        Marks: +2.00 | -0.50
                      </span>
                    </div>

                    <p className="text-sm text-[#182A46] font-medium leading-relaxed mb-4 min-h-[64px]">
                      {previewLang === "EN"
                        ? currentPreview.questionEn
                        : currentPreview.questionHi}
                    </p>

                    <div className="space-y-2">
                      {(previewLang === "EN"
                        ? currentPreview.optionsEn
                        : currentPreview.optionsHi
                      ).map((opt, idx) => {
                        const isSelected = idx === currentPreview.selectedIdx;
                        return (
                          <div
                            key={idx}
                            className={`px-3 py-2 border text-xs sm:text-sm font-medium flex items-center gap-2.5 ${
                              isSelected
                                ? "bg-[#F2F5F9] border-[#2B4C7E] text-[#182A46] font-bold"
                                : "bg-[#FFFFFF] border-[#D3DCE8] text-[#182A46]/90"
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] shrink-0 ${
                                isSelected
                                  ? "border-[#2B4C7E] bg-[#2B4C7E] text-[#FFFFFF]"
                                  : "border-[#D3DCE8] bg-[#FFFFFF]"
                              }`}
                            >
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Status Palette */}
                  <div className="md:col-span-4 bg-[#F2F5F9] p-4 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#182A46] mb-3 pb-2 border-b border-[#D3DCE8]">
                        {currentPreview.tabLabel} Palette
                      </p>

                      <div className="grid grid-cols-4 gap-1.5 mb-4">
                        {currentPreview.palette.map((status, idx) => {
                          const num = idx + 1;
                          let style =
                            "bg-[#FFFFFF] text-[#182A46] border-[#D3DCE8]";
                          if (status === "answered") {
                            style =
                              "bg-[#2B4C7E] text-[#FFFFFF] border-[#2B4C7E]";
                          } else if (status === "review") {
                            style =
                              "bg-[#182A46] text-[#FFFFFF] border-[#182A46]";
                          } else if (status === "unanswered") {
                            style =
                              "bg-[#FFFFFF] text-[#2B4C7E] border-2 border-[#2B4C7E]";
                          }
                          return (
                            <div
                              key={num}
                              className={`h-8 border text-xs font-bold flex items-center justify-center ${style}`}
                            >
                              {num}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Legend */}
                    <div className="space-y-1.5 pt-3 border-t border-[#D3DCE8] text-[11px] font-semibold text-[#182A46]">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <span className="w-3 h-3 bg-[#2B4C7E] inline-block" />
                          Answered
                        </span>
                        <span className="font-bold">18</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <span className="w-3 h-3 bg-[#182A46] inline-block" />
                          Marked for Review
                        </span>
                        <span className="font-bold">03</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <span className="w-3 h-3 bg-[#FFFFFF] border-2 border-[#2B4C7E] inline-block" />
                          Visited / Skipped
                        </span>
                        <span className="font-bold">02</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Terminal Action Bar */}
                <div className="bg-[#F2F5F9] border-t border-[#D3DCE8] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1.5 bg-[#FFFFFF] border border-[#D3DCE8] text-[#182A46]">
                      Mark for Review &amp; Next
                    </span>
                    <span className="px-3 py-1.5 bg-[#FFFFFF] border border-[#D3DCE8] text-[#182A46]">
                      Clear Response
                    </span>
                  </div>
                  <span className="px-4 py-1.5 bg-[#2B4C7E] text-[#FFFFFF]">
                    Save &amp; Next
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STRUCTURED SSC EXAMINATION COMPARISON TABLE & SUB-ROUTE DIRECTORY */}
      <section
        id="exam-table"
        className="w-full bg-[#F2F5F9] border-b border-[#D3DCE8] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#2B4C7E] mb-2">
                Commission Examination Matrix
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182A46] tracking-tight">
                SSC Examination Comparison &amp; Dedicated Test Directories
              </h2>
            </div>
            <p className="text-sm text-[#182A46]/80 max-w-md">
              Select a recruitment cadre below to inspect exam-specific test
              series, tier patterns, and stage-wise mock architecture.
            </p>
          </div>

          {/* Structured Comparison Table */}
          <div className="bg-[#FFFFFF] border border-[#D3DCE8] shadow-xs overflow-x-auto mb-8">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#182A46] text-[#FFFFFF] text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-bold border-r border-[#2B4C7E]">
                    Examination
                  </th>
                  <th className="py-3.5 px-4 font-bold border-r border-[#2B4C7E]">
                    Tier / Stage Architecture
                  </th>
                  <th className="py-3.5 px-4 font-bold border-r border-[#2B4C7E]">
                    Mode &amp; Marking
                  </th>
                  <th className="py-3.5 px-4 font-bold border-r border-[#2B4C7E]">
                    Tested Domains
                  </th>
                  <th className="py-3.5 px-4 font-bold text-right">
                    Dedicated Route
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D3DCE8] text-sm">
                {SSC_EXAM_MATRIX.map((exam) => (
                  <tr
                    key={exam.code}
                    className="hover:bg-[#F2F5F9] transition-colors"
                  >
                    <td className="py-4 px-4 align-top border-r border-[#D3DCE8]">
                      <div className="font-extrabold text-[#182A46]">
                        {exam.code}
                      </div>
                      <div className="text-xs text-[#182A46]/75 mt-0.5">
                        {exam.title}
                      </div>
                      <div className="text-[11px] font-semibold text-[#2B4C7E] mt-1">
                        {exam.classification}
                      </div>
                    </td>
                    <td className="py-4 px-4 align-top text-xs sm:text-sm text-[#182A46] border-r border-[#D3DCE8]">
                      {exam.tiers}
                    </td>
                    <td className="py-4 px-4 align-top border-r border-[#D3DCE8]">
                      <div className="text-xs font-bold text-[#182A46]">
                        {exam.mode}
                      </div>
                      <div className="text-xs text-[#2B4C7E] font-semibold mt-1">
                        {exam.marking}
                      </div>
                    </td>
                    <td className="py-4 px-4 align-top text-xs text-[#182A46]/85 border-r border-[#D3DCE8]">
                      {exam.subjects}
                    </td>
                    <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                      <Link
                        href={exam.href}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#2B4C7E] hover:bg-[#182A46] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        <span>Open {exam.code}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 4 Sub-Route Directory Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SSC_EXAM_MATRIX.map((exam) => (
              <Link
                key={exam.href}
                href={exam.href}
                className="group bg-[#FFFFFF] border border-[#D3DCE8] hover:border-[#2B4C7E] p-5 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 bg-[#F2F5F9] border border-[#D3DCE8] text-xs font-extrabold text-[#2B4C7E]">
                      {exam.code}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#182A46]/60">
                      CBE Hub
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#182A46] mb-1.5 group-hover:text-[#2B4C7E] transition-colors">
                    {exam.title}
                  </h3>
                  <p className="text-xs text-[#182A46]/75 leading-relaxed mb-4">
                    {exam.tiers}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#D3DCE8] flex items-center justify-between text-xs font-bold text-[#2B4C7E]">
                  <span>Explore {exam.code} Hub</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE SSC TEST SERIES CATALOG */}
      <section
        id="catalog"
        className="w-full bg-[#FFFFFF] border-b border-[#D3DCE8] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#2B4C7E] mb-2">
                Online Mock Test Packages
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182A46] tracking-tight">
                SSC Test Series Catalog
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/exams"
                className="px-3.5 py-2 bg-[#F2F5F9] border border-[#D3DCE8] hover:border-[#2B4C7E] text-xs font-bold text-[#182A46] transition-colors"
              >
                All Exam Categories
              </Link>
              <Link
                href="/dashboard"
                className="px-3.5 py-2 bg-[#F2F5F9] border border-[#D3DCE8] hover:border-[#2B4C7E] text-xs font-bold text-[#2B4C7E] transition-colors"
              >
                Student Dashboard
              </Link>
            </div>
          </div>

          {checkout.catalogError && (
            <div className="mb-6 p-4 bg-[#F2F5F9] border border-[#D3DCE8] text-xs font-semibold text-[#182A46] flex items-center justify-between gap-4">
              <span>
                Live catalog feed notice: {checkout.catalogError}. Showing
                verified SSC examination tracks below.
              </span>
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
                    className="bg-[#FFFFFF] border border-[#D3DCE8] hover:border-[#2B4C7E] shadow-xs flex flex-col justify-between p-6 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#D3DCE8]">
                        <span className="px-2.5 py-1 bg-[#F2F5F9] border border-[#D3DCE8] text-[11px] font-bold uppercase tracking-wider text-[#2B4C7E]">
                          SSC Test Series
                        </span>
                        {owned && (
                          <span className="px-2.5 py-1 bg-[#182A46] text-[#FFFFFF] text-[11px] font-bold uppercase tracking-wider">
                            Enrolled
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-extrabold text-[#182A46] leading-snug mb-2">
                        {product.title}
                      </h3>

                      {meta.subtitle && (
                        <p className="text-xs text-[#182A46]/80 leading-relaxed mb-4">
                          {meta.subtitle}
                        </p>
                      )}

                      {(meta.totalTests !== null || meta.validity !== null) && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {meta.totalTests !== null && (
                            <span className="px-2.5 py-1 bg-[#F2F5F9] border border-[#D3DCE8] text-xs font-bold text-[#182A46]">
                              {meta.totalTests} Tests
                            </span>
                          )}
                          {meta.validity && (
                            <span className="px-2.5 py-1 bg-[#F2F5F9] border border-[#D3DCE8] text-xs font-bold text-[#182A46]">
                              {meta.validity}
                            </span>
                          )}
                        </div>
                      )}

                      {meta.features.length > 0 && (
                        <ul className="space-y-2 mb-6 text-xs text-[#182A46]/90">
                          {meta.features.slice(0, 4).map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#2B4C7E] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#D3DCE8]">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <span className="text-xs font-semibold text-[#182A46]/70 block">
                            Package Fee
                          </span>
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-extrabold text-[#182A46]">
                              {product.sellingPrice > 0
                                ? formatINR(product.sellingPrice)
                                : "Check Details"}
                            </span>
                            {meta.mrp && meta.mrp > product.sellingPrice && (
                              <span className="text-xs line-through text-[#182A46]/50 font-semibold">
                                {formatINR(meta.mrp)}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="text-xs font-bold text-[#2B4C7E] hover:text-[#182A46] underline cursor-pointer"
                        >
                          Package Details
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          owned
                            ? checkout.goToDashboard()
                            : checkout.handleBuyNow(product)
                        }
                        className="w-full py-3 px-4 bg-[#2B4C7E] hover:bg-[#182A46] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>
                          {owned ? "Open in Dashboard" : "Enroll in Test Series"}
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
              <div className="p-5 bg-[#F2F5F9] border border-[#D3DCE8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-extrabold text-[#182A46]">
                    SSC Direct Catalog Packages Are Currently Updating
                  </p>
                  <p className="text-xs text-[#182A46]/80 mt-1">
                    No active standalone billing SKU is published under the SSC
                    category slug right now. Explore exam-specific test series
                    tracks below or check your enrolled packages in the
                    dashboard.
                  </p>
                </div>
                <Link
                  href="/dashboard"
                  className="px-4 py-2.5 bg-[#2B4C7E] hover:bg-[#182A46] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider shrink-0 text-center"
                >
                  Open Dashboard
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {FALLBACK_SSC_TRACKS.map((track) => (
                  <div
                    key={track.code}
                    className="bg-[#FFFFFF] border border-[#D3DCE8] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 bg-[#F2F5F9] border border-[#D3DCE8] text-[11px] font-bold uppercase tracking-wider text-[#2B4C7E]">
                          {track.code}
                        </span>
                        <span className="text-[11px] font-semibold text-[#182A46]/70">
                          Dedicated Sub-Route
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#182A46] mb-2">
                        {track.title}
                      </h3>
                      <p className="text-xs text-[#182A46]/80 leading-relaxed mb-4">
                        {track.scope}
                      </p>
                      <div className="px-3 py-2 bg-[#F2F5F9] border border-[#D3DCE8] text-xs font-bold text-[#182A46] mb-5">
                        Official Format: {track.patternSpec}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#D3DCE8]">
                      <Link
                        href={track.href}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#2B4C7E] hover:bg-[#182A46] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        <span>View Exam Track</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="/exams"
                        className="text-xs font-bold text-[#2B4C7E] hover:text-[#182A46]"
                      >
                        Full Catalog
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE TIER-I VS TIER-II SUBJECT & TOPIC DRILL EXPLORER */}
      <section className="w-full bg-[#F2F5F9] border-b border-[#D3DCE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2B4C7E] mb-2">
              Tier-I &amp; Tier-II Syllabus Architecture
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182A46] tracking-tight mb-3">
              Interactive Subject &amp; High-Frequency Topic Drill Explorer
            </h2>
            <p className="text-sm text-[#182A46]/80 leading-relaxed">
              Inspect how mock question sets transition from Tier-I 60-minute
              qualifying sprints to Tier-II high-penalty (+3 / -1) merit
              sections.
            </p>
          </div>

          {/* 5 Subject Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {SUBJECT_DRILLS.map((subject) => {
              const isActive = subject.id === activeSubject.id;
              return (
                <button
                  key={subject.id}
                  type="button"
                  onClick={() => setActiveSubjectId(subject.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#182A46] text-[#FFFFFF] border-[#182A46]"
                      : "bg-[#FFFFFF] text-[#182A46] border-[#D3DCE8] hover:border-[#2B4C7E]"
                  }`}
                >
                  {subject.label}
                </button>
              );
            })}
          </div>

          {/* Active Subject Matrix Card */}
          <div className="bg-[#FFFFFF] border border-[#D3DCE8] shadow-xs p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6 mb-6 border-b border-[#D3DCE8]">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2B4C7E] mb-2">
                  <Layers className="w-4 h-4" />
                  <span>Domain Focus</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#182A46] mb-2">
                  {activeSubject.label}
                </h3>
                <p className="text-sm text-[#182A46]/80 leading-relaxed">
                  {activeSubject.summary}
                </p>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#F2F5F9] border border-[#D3DCE8]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#2B4C7E] mb-1">
                    Tier-I Screening Weight
                  </p>
                  <p className="text-sm font-extrabold text-[#182A46]">
                    {activeSubject.tier1Spec}
                  </p>
                </div>
                <div className="p-4 bg-[#F2F5F9] border border-[#D3DCE8]">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#182A46] mb-1">
                    Tier-II Merit Weight
                  </p>
                  <p className="text-sm font-extrabold text-[#2B4C7E]">
                    {activeSubject.tier2Spec}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeSubject.drills.map((drill, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#F2F5F9] border border-[#D3DCE8] flex items-start gap-3.5"
                >
                  <div className="w-7 h-7 bg-[#2B4C7E] text-[#FFFFFF] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#182A46] mb-1">
                      {drill.topic}
                    </h4>
                    <p className="text-xs text-[#182A46]/80 leading-relaxed">
                      {drill.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: QUESTION-SPEED & SHIFT NORMALIZATION DASHBOARD VISUALIZATION */}
      <section className="w-full bg-[#FFFFFF] border-b border-[#D3DCE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Visualization Panel (7 cols) */}
            <div className="lg:col-span-7 bg-[#F2F5F9] border border-[#D3DCE8] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#D3DCE8]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#2B4C7E]">
                    60-Minute / 100-Question Pacing Benchmark
                  </p>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#182A46]">
                    Target Seconds-Per-Question Allocation
                  </h3>
                </div>
                <span className="px-3 py-1 bg-[#182A46] text-[#FFFFFF] text-xs font-mono font-bold">
                  Avg Ceiling: 36s / Q
                </span>
              </div>

              <div className="space-y-5">
                {SPEED_BENCHMARKS.map((row) => {
                  const widthPct = Math.round(
                    (row.targetSec / row.maxScale) * 100
                  );
                  return (
                    <div
                      key={row.domain}
                      className="bg-[#FFFFFF] border border-[#D3DCE8] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-[#182A46]">
                            {row.domain}
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 bg-[#F2F5F9] border border-[#D3DCE8] text-[#2B4C7E]">
                            {row.questions}
                          </span>
                        </div>
                        <div className="text-xs font-mono font-extrabold text-[#182A46]">
                          {row.targetSec}s / Q •{" "}
                          <span className="text-[#2B4C7E]">
                            {row.windowLabel}
                          </span>
                        </div>
                      </div>

                      {/* Crisp Solid Bar */}
                      <div className="w-full h-3 bg-[#F2F5F9] border border-[#D3DCE8] mb-2">
                        <div
                          className="h-full bg-[#2B4C7E]"
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>

                      <p className="text-xs text-[#182A46]/75">
                        {row.strategy}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Shift Normalization & Telemetry Explanation (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#2B4C7E] mb-2">
                  Time &amp; Accuracy Telemetry
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182A46] tracking-tight mb-4">
                  Engineered Around SSC Speed Budgets &amp; Shift Normalization
                </h2>
                <p className="text-sm text-[#182A46]/80 leading-relaxed">
                  In a 60-minute Tier-I CBE paper, spending 110 seconds on one
                  unfamiliar geometry chord problem silently costs four direct
                  General Awareness and English attempts. Post-test analytics
                  classify every response by speed vs outcome.
                </p>
              </div>

              <div className="space-y-4">
                <div className="p-5 bg-[#F2F5F9] border border-[#D3DCE8]">
                  <div className="flex items-center gap-2.5 mb-2">
                    <BarChart3 className="w-4 h-4 text-[#2B4C7E]" />
                    <h4 className="text-sm font-extrabold text-[#182A46]">
                      Overtime Trap Detection (&gt;60s Attempts)
                    </h4>
                  </div>
                  <p className="text-xs text-[#182A46]/80 leading-relaxed">
                    Flags questions where your solve duration exceeded domain
                    benchmarks, separating productive multi-step solves from
                    unrecovered time sinks.
                  </p>
                </div>

                <div className="p-5 bg-[#F2F5F9] border border-[#D3DCE8]">
                  <div className="flex items-center gap-2.5 mb-2">
                    <SlidersHorizontal className="w-4 h-4 text-[#2B4C7E]" />
                    <h4 className="text-sm font-extrabold text-[#182A46]">
                      Multi-Shift Normalization Discipline
                    </h4>
                  </div>
                  <p className="text-xs text-[#182A46]/80 leading-relaxed">
                    Tougher shifts reward disciplined skipping and clean
                    accuracy ratios. Avoiding speculative guesses prevents
                    -0.50 (Tier-I) and -1.00 (Tier-II) raw score erosion before
                    equipercentile scaling.
                  </p>
                </div>

                <div className="p-5 bg-[#182A46] text-[#FFFFFF] border border-[#182A46]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D3DCE8] mb-1">
                    11-Minute Buffer Rule
                  </p>
                  <p className="text-xs leading-relaxed text-[#FFFFFF]/90">
                    Completing GA + English inside 15 minutes leaves 45 full
                    minutes for 50 Maths &amp; Reasoning items plus a dedicated
                    second pass on Marked-for-Review questions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SHIFT-WISE PYQ & BILINGUAL SIMULATION ARCHITECTURE */}
      <section className="w-full bg-[#F2F5F9] border-b border-[#D3DCE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2B4C7E] mb-2">
              Simulation Standards
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182A46] tracking-tight mb-3">
              Shift-Wise Previous Year Paper &amp; Bilingual CBE Architecture
            </h2>
            <p className="text-sm text-[#182A46]/80 leading-relaxed">
              Every test module is built strictly as an online examination
              simulator — prioritizing screen familiarity, dual-language
              verification, and concise written step breakdowns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FFFFFF] border border-[#D3DCE8] p-6">
              <div className="w-10 h-10 bg-[#F2F5F9] border border-[#D3DCE8] flex items-center justify-center text-[#2B4C7E] mb-5">
                <LayoutGrid className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-[#182A46] mb-2">
                Exact CBE Screen Familiarity
              </h3>
              <p className="text-xs sm:text-sm text-[#182A46]/80 leading-relaxed mb-4">
                Replicates the fixed right-rail question number grid, scrollable
                comprehension passages, and color-coded Marked-for-Review states
                so navigation becomes automatic before exam day.
              </p>
              <div className="pt-3 border-t border-[#D3DCE8] text-xs font-bold text-[#2B4C7E]">
                Zero UI Friction on Exam Day
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#D3DCE8] p-6">
              <div className="w-10 h-10 bg-[#F2F5F9] border border-[#D3DCE8] flex items-center justify-center text-[#2B4C7E] mb-5">
                <Languages className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-[#182A46] mb-2">
                Instant English / हिन्दी Question Toggle
              </h3>
              <p className="text-xs sm:text-sm text-[#182A46]/80 leading-relaxed mb-4">
                Cross-check geometry terminology, polity constitutional terms,
                or syllogism quantifiers between English and Hindi mid-question
                with a single dropdown click.
              </p>
              <div className="pt-3 border-t border-[#D3DCE8] text-xs font-bold text-[#2B4C7E]">
                Dual-Language Stem &amp; Options
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#D3DCE8] p-6">
              <div className="w-10 h-10 bg-[#F2F5F9] border border-[#D3DCE8] flex items-center justify-center text-[#2B4C7E] mb-5">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-[#182A46] mb-2">
                Written Step-by-Step Solution Clarity
              </h3>
              <p className="text-xs sm:text-sm text-[#182A46]/80 leading-relaxed mb-4">
                Review structured written solutions immediately after submission
                — detailing exact theorem steps, option-elimination logic, and
                static GK factual context for rapid revision.
              </p>
              <div className="pt-3 border-t border-[#D3DCE8] text-xs font-bold text-[#2B4C7E]">
                Fast Post-Mock Error Audit
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: SSC EXAMINATION FAQ ACCORDION + SOLID #182A46 FINAL ACTION BAR */}
      <section id="faq" className="w-full bg-[#FFFFFF] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-3xl mx-auto mb-14">
            <div className="text-center mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2B4C7E] mb-2">
                Platform &amp; Pattern Clarifications
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#182A46] tracking-tight">
                SSC Test Series Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {SSC_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-[#D3DCE8] bg-[#FFFFFF]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F2F5F9] transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-extrabold text-[#182A46]">
                        {faq.q}
                      </span>
                      <span
                        className={`w-8 h-8 border flex items-center justify-center shrink-0 transition-transform ${
                          isOpen
                            ? "bg-[#2B4C7E] text-[#FFFFFF] border-[#2B4C7E] rotate-180"
                            : "bg-[#F2F5F9] text-[#182A46] border-[#D3DCE8]"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-3 border-t border-[#D3DCE8] bg-[#F2F5F9]/50 text-xs sm:text-sm text-[#182A46]/85 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solid #182A46 Final Action Bar inside Section 7 */}
          <div className="bg-[#182A46] border border-[#182A46] p-8 sm:p-10 text-[#FFFFFF] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2B4C7E] text-[#FFFFFF] text-[11px] font-bold uppercase tracking-widest mb-3">
                <Target className="w-3.5 h-3.5" />
                <span>Start Timed CBE Practice</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2">
                Select Your SSC Cadre &amp; Benchmark Your 60-Minute Speed.
              </h3>
              <p className="text-xs sm:text-sm text-[#D3DCE8] leading-relaxed">
                Access SSC CGL, CHSL, CPO, and MTS computer-based mock series
                with instant bilingual question switching and post-test
                accuracy diagnostics.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => checkout.scrollToSection("catalog")}
                className="px-6 py-3.5 bg-[#2B4C7E] hover:bg-[#FFFFFF] hover:text-[#182A46] text-[#FFFFFF] font-bold text-xs uppercase tracking-wider border border-[#D3DCE8]/30 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>View SSC Packages</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/exams/ssc-exams/ssc-cgl"
                className="px-6 py-3.5 bg-transparent hover:bg-[#2B4C7E] text-[#FFFFFF] font-bold text-xs uppercase tracking-wider border border-[#D3DCE8] transition-colors flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>SSC CGL Hub</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CategoryCheckoutShell controller={checkout} />
    </div>
  );
}
