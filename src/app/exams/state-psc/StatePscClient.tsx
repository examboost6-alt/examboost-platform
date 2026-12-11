"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  FileText,
  Globe,
  Landmark,
  Layers,
  MapPin,
  Scale,
  ScrollText,
  SlidersHorizontal,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "@/app/exams/components/useCategoryCatalogCheckout";

interface StatePscClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError: string | null;
}

interface CommissionProfile {
  id: string;
  code: string;
  tabLabel: string;
  commissionTitle: string;
  stateName: string;
  href: string;
  paperOneSpec: string;
  paperTwoSpec: string;
  negativeMarking: string;
  medium: string;
  stateGkPillars: {
    area: string;
    detail: string;
  }[];
}

const COMMISSION_PROFILES: CommissionProfile[] = [
  {
    id: "uppsc",
    code: "UPPSC PCS",
    tabLabel: "UPPSC PCS (Uttar Pradesh)",
    commissionTitle: "Uttar Pradesh Combined State / Upper Subordinate Services",
    stateName: "Uttar Pradesh",
    href: "/exams/state-psc/uppsc-pcs",
    paperOneSpec:
      "Paper-I General Studies: 150 Objective Questions · 200 Marks · 120 Minutes (Merit Ranking)",
    paperTwoSpec:
      "Paper-II CSAT: 100 Objective Questions · 200 Marks · 120 Minutes (33% Qualifying Threshold)",
    negativeMarking: "1/3rd (0.33) deduction per incorrect objective response",
    medium: "Bilingual — Devanagari Hindi & English",
    stateGkPillars: [
      {
        area: "Regional History & Culture",
        detail:
          "Awadh & Rohilkhand polity, 1857 revolt centres in UP, architectural heritage, and folk traditions.",
      },
      {
        area: "Physical & Economic Geography",
        detail:
          "Gangetic plains, Bundelkhand plateau, Terai belt, river basins, mineral belts, and ODOP districts.",
      },
      {
        area: "State Budget & Welfare Schemes",
        detail:
          "Annual UP fiscal budget allocations, expressway corridors, agro-industrial policies, and social schemes.",
      },
      {
        area: "State Polity & Census Metrics",
        detail:
          "UP Panchayati Raj institutions, bicameral legislature facts, district administration, and demographic data.",
      },
    ],
  },
  {
    id: "bpsc",
    code: "BPSC CCE",
    tabLabel: "BPSC CCE (Bihar)",
    commissionTitle: "Bihar Integrated Combined Competitive Examination (Prelims)",
    stateName: "Bihar",
    href: "/exams/state-psc/bpsc",
    paperOneSpec:
      "Single Prelims General Studies Paper: 150 Objective Questions · 150 Marks · 120 Minutes",
    paperTwoSpec:
      "Integrated Mental Ability: 10 Quantitative & Logical Aptitude questions embedded inside the GS paper",
    negativeMarking: "1/3rd mark deducted per wrong response under revised 4-option format",
    medium: "Bilingual — Devanagari Hindi & English",
    stateGkPillars: [
      {
        area: "Bihar Ancient & Modern History",
        detail:
          "Magadha empires, Buddhism & Jainism sites, Champaran Satyagraha, peasant movements, and 1942 struggle.",
      },
      {
        area: "River Systems & Agro-Zones",
        detail:
          "North vs South Bihar river tributaries, flood-plain soils, agro-climatic zones, and mineral distribution.",
      },
      {
        area: "Bihar Economic Survey & Budget",
        detail:
          "Saat Nishchay programmes, fiscal deficit ratios, sector growth tables, and rural livelihood initiatives.",
      },
      {
        area: "Governance & Demographic Profile",
        detail:
          "State administrative divisions, urbanization trends, literacy differentials, and local self-government.",
      },
    ],
  },
  {
    id: "rpsc",
    code: "RPSC RAS",
    tabLabel: "RPSC RAS (Rajasthan)",
    commissionTitle: "Rajasthan State & Subordinate Services Combined Competitive Exam",
    stateName: "Rajasthan",
    href: "/exams/state-psc/rpsc-ras",
    paperOneSpec:
      "Prelims Screening Paper (GS & General Science): 150 Questions · 200 Marks · 180 Minutes",
    paperTwoSpec:
      "Integrated Reasoning & Basic Numeracy: Mental ability, logical deduction, and data analysis within the single paper",
    negativeMarking:
      "1/3rd deduction for wrong answers; mandatory 5th option rule to prevent unattempted blank omissions",
    medium: "Bilingual — Devanagari Hindi & English",
    stateGkPillars: [
      {
        area: "Rajasthan History, Art & Heritage",
        detail:
          "Major Rajput dynasties, Prajamandal movements, state integration stages, forts, paintings, and saint traditions.",
      },
      {
        area: "Arid & Aravalli Geography",
        detail:
          "Thar desert ecology, Aravalli physiography, Indira Gandhi Canal command, livestock, and metallic/non-metallic minerals.",
      },
      {
        area: "Economic Review & Flagship Schemes",
        detail:
          "Rajasthan Macro-Economic Review indicators, renewable solar/wind corridors, and social security programmes.",
      },
      {
        area: "State Polity & Commissions",
        detail:
          "Governor-Chief Minister conventions, State Election & Information Commissions, and Nagaur Panchayati Raj lineage.",
      },
    ],
  },
  {
    id: "mpsc",
    code: "MPSC Rajyaseva",
    tabLabel: "MPSC Rajyaseva (Maharashtra)",
    commissionTitle: "Maharashtra State Services Preliminary Examination",
    stateName: "Maharashtra",
    href: "/exams/state-psc/mpsc",
    paperOneSpec:
      "Paper-I General Studies: 100 Objective Questions · 200 Marks · 120 Minutes (Merit Screening)",
    paperTwoSpec:
      "Paper-II CSAT: 80 Objective Questions · 200 Marks · 120 Minutes (33% Qualifying Standard)",
    negativeMarking: "1/4th (25%) mark deduction per incorrect objective response",
    medium: "English & Regional Bilingual Format Support",
    stateGkPillars: [
      {
        area: "Social Reformers & Modern Maharashtra",
        detail:
          "Phule-Shahu-Ambedkar reform movements, Prarthana Samaj, Samyukta Maharashtra movement, and peasant uprisings.",
      },
      {
        area: "Sahyadri, Konkan & Deccan Geography",
        detail:
          "Western Ghats passes, Godavari-Krishna-Tapi basins, black cotton regur soil belts, and industrial corridors.",
      },
      {
        area: "Economic Survey of Maharashtra",
        detail:
          "GSDP sectoral shares, irrigation coverage, cooperative sector frameworks, and regional development boards.",
      },
      {
        area: "State Administration & Local Bodies",
        detail:
          "Zilla Parishad three-tier model, urban municipal corporations, and statutory commissions in Maharashtra.",
      },
    ],
  },
];

const BLUEPRINT_PACKAGES = [
  {
    code: "ATLAS-UP-01",
    commission: "UPPSC PCS",
    title: "UPPSC PCS Prelims Paper-I GS & Paper-II CSAT Series",
    focus: "National General Studies + UP Special GK, Budget & Qualifying CSAT",
    structure: "Sectional Subject Drills · UP Special Modules · Full-Length 150-Q GS & 100-Q CSAT Simulations",
    href: "/exams/state-psc/uppsc-pcs",
  },
  {
    code: "ATLAS-BR-02",
    commission: "BPSC CCE",
    title: "BPSC Integrated Prelims 150-Question Mock Series",
    focus: "Modern History, General Science, Bihar Special GK & Economic Survey",
    structure: "Chapter Tests · Bihar Special Drills · Full-Length 120-Minute Revised 1/3rd Negative Marking Mocks",
    href: "/exams/state-psc/bpsc",
  },
  {
    code: "ATLAS-RJ-03",
    commission: "RPSC RAS",
    title: "RPSC RAS Prelims 180-Minute Screening Test Series",
    focus: "Rajasthan Art, Culture, Geography, Economic Review & Integrated Aptitude",
    structure: "Rajasthan GK Topic Sets · Science & Polity Drills · Full-Length 150-Question Screening Papers",
    href: "/exams/state-psc/rpsc-ras",
  },
  {
    code: "ATLAS-MH-04",
    commission: "MPSC Rajyaseva",
    title: "MPSC Rajyaseva Prelims GS Paper-I & CSAT Series",
    focus: "Maharashtra Reform History, Deccan Geography, Polity & CSAT Comprehension",
    structure: "Subject-Wise Objective Sets · Maharashtra Special Drills · Full-Length 200-Mark Paper-I & II Mocks",
    href: "/exams/state-psc/mpsc",
  },
];

const DUAL_CORE_MODULES = [
  {
    domain: "History & Cultural Heritage",
    nationalCore:
      "Indus to Post-Gupta chronology, Medieval administrative systems, and 1857–1947 Indian National Movement.",
    regionalCore:
      "Regional dynasties, statehood movements, local peasant/tribal revolts, folk arts, and archaeological sites.",
  },
  {
    domain: "Physical & Economic Geography",
    nationalCore:
      "Indian monsoon dynamics, Himalayan & Peninsular drainage, national mineral belts, and global climate zones.",
    regionalCore:
      "District-wise physiography, state river tributaries, irrigation projects, local soils, and agro-industrial clusters.",
  },
  {
    domain: "Polity & Public Administration",
    nationalCore:
      "Constitutional articles, Fundamental Rights, Parliament, Supreme Court, and Union-State legislative relations.",
    regionalCore:
      "State Legislature conventions, High Court jurisdiction, 73rd/74th Amendment state acts, and district governance.",
  },
  {
    domain: "Economy, Budget & Schemes",
    nationalCore:
      "RBI monetary tools, Union Budget fiscal ratios, NITI Aayog indices, poverty metrics, and external trade.",
    regionalCore:
      "Annual State Budget outlays, State Economic Survey tables, flagship state welfare schemes, and regional census data.",
  },
];

const ACCURACY_DISCIPLINE_ROWS = [
  {
    category: "Direct Factual & Chronological Recall",
    shareLabel: "High Frequency in State Prelims",
    targetAccuracy: 88,
    riskNote: "Dates, treaties, constitutional articles, and census ranks demand crisp elimination without second-guessing.",
  },
  {
    category: "Multi-Statement Analytical GS (1 & 2 Only)",
    shareLabel: "Increasing Weightage in UPPSC & MPSC",
    targetAccuracy: 76,
    riskNote: "Tests conceptual clarity across Polity, Ecology, and Economy where one subtle clause flips the valid option.",
  },
  {
    category: "List-I & List-II Matching Matrices",
    shareLabel: "Signature Commission Question Type",
    targetAccuracy: 84,
    riskNote: "Pairing minerals-districts, sanctuaries-rivers, or acts-years rewards partial anchor verification.",
  },
  {
    category: "State Budget, Survey & Current Schemes",
    shareLabel: "Cutoff-Deciding Regional Edge",
    targetAccuracy: 80,
    riskNote: "Exact fiscal percentages, beneficiary criteria, and nodal departments separate qualifying scores from borderline misses.",
  },
];

const PROGRESSION_STAGES = [
  {
    step: "STAGE 01",
    title: "Chapter & Subject Foundation Drills",
    cadence: "40–50 Questions · Focused Topic Isolation",
    summary:
      "Isolate individual NCERT and standard reference pillars across Polity, Modern History, Geography, Science, and Economy before mixing subjects.",
    checkpoints: [
      "Pinpoint factual gaps in constitutional articles and historical chronology",
      "Review option-by-option written rationales immediately after submission",
    ],
  },
  {
    step: "STAGE 02",
    title: "State-Specific GK & Annual Budget Sectionals",
    cadence: "50–75 Questions · Regional Depth Calibration",
    summary:
      "Dedicated regional modules covering state history, district geography, mineral/river maps, state census figures, and annual fiscal budget announcements.",
    checkpoints: [
      "Prevent mark leakage on high-yield regional questions often ignored in national prep",
      "Cross-check bilingual Hindi and English administrative terminology side by side",
    ],
  },
  {
    step: "STAGE 03",
    title: "Full-Length Paper-I GS & Paper-II CSAT Simulations",
    cadence: "120 / 180 Minutes · Strict Negative-Marking Conditions",
    summary:
      "Simulate full commission paper density under timed CBT rules to calibrate attempt volume, negative-mark restraint, and Paper-II CSAT 33% clearance.",
    checkpoints: [
      "Measure net positive score after 1/3rd or 1/4th penalty deductions",
      "Audit blind guesses versus 50:50 calculated eliminations in post-test analytics",
    ],
  },
];

const FAQS = [
  {
    q: "How does the State PSC test series balance National GS with State-Specific GK?",
    a: "Each commission track mirrors its actual Prelims blueprint: core national General Studies pillars (Polity, History, Geography, Economy, General Science) are paired with dedicated state-specific modules covering regional history, district geography, state census metrics, and the latest State Budget and Economic Survey.",
  },
  {
    q: "Are the mock tests available in both Hindi and English?",
    a: "Yes. Objective questions and detailed written explanations support bilingual Hindi (Devanagari) and English viewing so aspirants can verify technical polity, geography, and economic terms in either medium during practice and post-test review.",
  },
  {
    q: "Does the platform include Paper-II CSAT qualifying practice?",
    a: "Yes. Commissions such as UPPSC and MPSC require a minimum 33% qualifying score in Paper-II CSAT, while BPSC and RPSC embed mental ability and numeracy inside the Prelims paper. Dedicated aptitude, comprehension, and logical reasoning practice is structured accordingly.",
  },
  {
    q: "How is negative marking calculated in the online test interface?",
    a: "Every mock applies the exact penalty rule of the target commission — such as 1/3rd deduction in UPPSC, BPSC, and RPSC or 1/4th deduction in MPSC — and breaks down gross correct marks, negative mark penalties, and unattempted questions in your post-test report.",
  },
  {
    q: "Is this an online test series or a video lecture course?",
    a: "ExamBoost is strictly an online test series and mock examination platform. All packages focus exclusively on timed objective mock tests, sectional drills, previous-year pattern simulations, written option-by-option explanations, and performance analytics.",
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
      : "Structured online objective mock test series aligned with State Public Service Commission Prelims standards.";
  const mrp =
    typeof rec.mrp === "number" && rec.mrp > product.sellingPrice
      ? rec.mrp
      : typeof rec.originalPrice === "number" &&
        rec.originalPrice > product.sellingPrice
      ? rec.originalPrice
      : null;
  const totalTests =
    typeof rec.totalTests === "number" && rec.totalTests > 0
      ? `${rec.totalTests} Mock Tests`
      : typeof rec.testsCount === "number" && rec.testsCount > 0
      ? `${rec.testsCount} Mock Tests`
      : typeof rec.testCount === "number" && rec.testCount > 0
      ? `${rec.testCount} Mock Tests`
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
      : "Live Commission Series";

  return { subtitle, mrp, totalTests, validity, features, badge };
}

export default function StatePscClient({
  initialProducts,
  initialError,
}: StatePscClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "state-psc",
    routePath: "/exams/state-psc",
    accentColor: "#4A6338",
    initialProducts,
    initialError,
  });

  const [activeCommissionId, setActiveCommissionId] = useState<string>("uppsc");
  const [sampleLang, setSampleLang] = useState<"en" | "hi">("en");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeCommission =
    COMMISSION_PROFILES.find((c) => c.id === activeCommissionId) ??
    COMMISSION_PROFILES[0];

  return (
    <div className="min-h-screen bg-[#FAF8F2] text-[#1F281A] pt-20 font-sans">
      {/* SECTION 1: EDITORIAL ASYMMETRIC SPLIT HERO */}
      <section className="bg-[#FAF8F2] border-b border-[#D8E0CF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* 55% Left Editorial Typography */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#FFFFFF] border border-[#D8E0CF] text-[#4A6338] text-xs font-bold uppercase tracking-[0.16em] mb-6">
                <Landmark className="w-3.5 h-3.5 text-[#4A6338]" />
                <span>Regional Civil Services Atlas · Online Prelims Test Series</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.35rem] font-bold text-[#1F281A] leading-[1.12] tracking-tight mb-6">
                Command Your State’s Prelims Syllabus With Regional Precision.
              </h1>

              <p className="text-base sm:text-lg text-[#4A5543] leading-relaxed max-w-2xl mb-8">
                Generic national mock tests leave critical marks on the table in State Public
                Service Commission exams. Practice structured objective test series integrating
                Core General Studies, State-Specific GK, Annual State Budgets, and qualifying
                CSAT papers under commission-accurate negative marking.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 mb-10">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="px-7 py-4 bg-[#4A6338] hover:bg-[#3B502C] text-[#FFFFFF] font-bold text-sm sm:text-base tracking-wide transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <span>Explore State PSC Series</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("state-selector")}
                  className="px-7 py-4 bg-[#FFFFFF] hover:bg-[#F1EFE6] text-[#1F281A] border border-[#D8E0CF] font-bold text-sm sm:text-base tracking-wide transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-[#4A6338]" />
                  <span>Select Your State</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#D8E0CF] bg-[#FFFFFF]">
                {[
                  {
                    label: "Commissions",
                    value: "4 Dedicated Tracks",
                    sub: "UPPSC · BPSC · RPSC · MPSC",
                  },
                  {
                    label: "Syllabus Split",
                    value: "GS + State GK",
                    sub: "Dual-core paper design",
                  },
                  {
                    label: "Medium",
                    value: "Hindi & English",
                    sub: "Bilingual CBT interface",
                  },
                  {
                    label: "Evaluation",
                    value: "Exact Penalty",
                    sub: "1/3rd & 1/4th calibration",
                  },
                ].map((item, idx) => (
                  <div
                    key={item.label}
                    className={`p-4 ${
                      idx < 3 ? "border-b sm:border-b-0 sm:border-r border-[#D8E0CF]" : ""
                    }`}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#4A6338] mb-1">
                      {item.label}
                    </p>
                    <p className="font-serif font-bold text-base text-[#1F281A]">
                      {item.value}
                    </p>
                    <p className="text-xs text-[#5A6652] mt-0.5">{item.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 45% Right Framed Library Study Photograph + Solid Regional Dispatch Badge */}
            <div className="lg:col-span-5">
              <div className="bg-[#FFFFFF] border border-[#D8E0CF] p-4 sm:p-5 shadow-xs">
                {/* Dispatch Header Bar */}
                <div className="bg-[#4A6338] text-[#FFFFFF] px-4 py-3 flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                    Regional Commission Dispatch
                  </span>
                  <span className="text-xs font-bold tracking-wider">
                    UPPSC • BPSC • RPSC • MPSC
                  </span>
                </div>

                <div className="border border-[#D8E0CF] overflow-hidden bg-[#FAF8F2]">
                  <img
                    src="/state_psc_aspirant.png"
                    alt="State PSC aspirant preparing for regional civil services preliminary examination"
                    className="w-full h-[300px] sm:h-[340px] object-cover object-center block"
                  />
                </div>

                {/* Editorial Caption & Direct Route Strip */}
                <div className="mt-4 pt-4 border-t border-[#D8E0CF]">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#4A6338] mb-2">
                    <span>Verified State Portals</span>
                    <span>Prelims Objective CBT</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {COMMISSION_PROFILES.map((comm) => (
                      <Link
                        key={comm.id}
                        href={comm.href}
                        className="px-2.5 py-2 bg-[#FAF8F2] hover:bg-[#4A6338] text-[#1F281A] hover:text-[#FFFFFF] border border-[#D8E0CF] text-xs font-bold text-center transition-colors"
                      >
                        {comm.code}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE REGIONAL COMMISSION EXPLORER */}
      <section
        id="state-selector"
        className="bg-[#FFFFFF] border-b border-[#D8E0CF] py-16 lg:py-20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A6338] mb-2">
                Section 01 · Regional Commission Atlas
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1F281A] tracking-tight">
                Interactive State Commission Explorer
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4A5543] max-w-xl">
              Inspect the official Prelims paper structure, negative-marking rule, and four
              mandatory State-GK pillars for your target commission before entering its dedicated
              portal.
            </p>
          </div>

          {/* Commission Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D8E0CF] bg-[#FAF8F2] mb-8">
            {COMMISSION_PROFILES.map((comm, idx) => {
              const isSelected = comm.id === activeCommission.id;
              return (
                <button
                  key={comm.id}
                  type="button"
                  onClick={() => setActiveCommissionId(comm.id)}
                  className={`px-5 py-4 text-left transition-colors cursor-pointer ${
                    idx < 3 ? "border-b lg:border-b-0 lg:border-r border-[#D8E0CF]" : ""
                  } ${
                    isSelected
                      ? "bg-[#4A6338] text-[#FFFFFF]"
                      : "bg-[#FAF8F2] hover:bg-[#FFFFFF] text-[#1F281A]"
                  }`}
                >
                  <span
                    className={`block text-[11px] font-bold uppercase tracking-widest mb-1 ${
                      isSelected ? "text-[#D8E0CF]" : "text-[#4A6338]"
                    }`}
                  >
                    {comm.stateName}
                  </span>
                  <span className="font-serif font-bold text-base block">
                    {comm.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Commission Panel */}
          <div className="border border-[#D8E0CF] bg-[#FAF8F2] p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#D8E0CF] p-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FAF8F2] border border-[#D8E0CF] text-[#4A6338] text-xs font-bold uppercase tracking-wider mb-4">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{activeCommission.code} Prelims Structure</span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1F281A] mb-5 leading-snug">
                  {activeCommission.commissionTitle}
                </h3>

                <div className="space-y-4 text-sm border-t border-[#D8E0CF] pt-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A6338] mb-1">
                      Merit Screening Paper
                    </p>
                    <p className="text-[#1F281A] font-medium leading-relaxed">
                      {activeCommission.paperOneSpec}
                    </p>
                  </div>
                  <div className="border-t border-[#D8E0CF] pt-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A6338] mb-1">
                      Aptitude / CSAT Component
                    </p>
                    <p className="text-[#1F281A] font-medium leading-relaxed">
                      {activeCommission.paperTwoSpec}
                    </p>
                  </div>
                  <div className="border-t border-[#D8E0CF] pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A6338] mb-1">
                        Penalty Rule
                      </p>
                      <p className="text-xs text-[#4A5543] leading-relaxed">
                        {activeCommission.negativeMarking}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A6338] mb-1">
                        Test Language
                      </p>
                      <p className="text-xs text-[#4A5543] leading-relaxed">
                        {activeCommission.medium}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#D8E0CF] flex flex-col sm:flex-row gap-3">
                  <Link
                    href={activeCommission.href}
                    className="flex-1 px-5 py-3.5 bg-[#4A6338] hover:bg-[#3B502C] text-[#FFFFFF] text-sm font-bold text-center inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Open {activeCommission.code} Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => checkout.scrollToSection("catalog")}
                    className="px-5 py-3.5 bg-[#FAF8F2] hover:bg-[#EAE6DA] text-[#1F281A] border border-[#D8E0CF] text-sm font-bold text-center transition-colors cursor-pointer"
                  >
                    View Packages
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-[#1F281A]">
                    {activeCommission.stateName}-Specific General Knowledge Focus Areas
                  </h4>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4A6338]">
                    4 Regional Pillars
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeCommission.stateGkPillars.map((pillar, i) => (
                    <div
                      key={pillar.area}
                      className="bg-[#FFFFFF] border border-[#D8E0CF] p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="text-[11px] font-bold uppercase tracking-widest text-[#4A6338]">
                            Module 0{i + 1}
                          </span>
                          <ScrollText className="w-4 h-4 text-[#4A6338]" />
                        </div>
                        <h5 className="font-serif font-bold text-base text-[#1F281A] mb-2">
                          {pillar.area}
                        </h5>
                        <p className="text-sm text-[#4A5543] leading-relaxed">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE STATE PSC TEST SERIES CATALOG */}
      <section
        id="catalog"
        className="bg-[#FAF8F2] border-b border-[#D8E0CF] py-16 lg:py-20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A6338] mb-2">
                Section 02 · Live Commission Test Series Catalog
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1F281A] tracking-tight">
                State PSC Online Test Series Packages
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/exams"
                className="px-4 py-2.5 bg-[#FFFFFF] hover:bg-[#F1EFE6] border border-[#D8E0CF] text-xs font-bold uppercase tracking-wider text-[#1F281A] transition-colors"
              >
                All Exam Categories
              </Link>
              <Link
                href="/dashboard"
                className="px-4 py-2.5 bg-[#1F281A] hover:bg-[#4A6338] text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors"
              >
                Student Dashboard
              </Link>
            </div>
          </div>

          {checkout.catalogError && (
            <div className="mb-6 p-4 bg-[#FFFFFF] border border-[#D8E0CF] text-sm text-[#1F281A] flex items-center justify-between gap-4">
              <span>
                <strong>Catalog Notice:</strong> {checkout.catalogError}
              </span>
              <Link
                href="/exams"
                className="text-xs font-bold uppercase tracking-wider text-[#4A6338] underline shrink-0"
              >
                Browse Central Catalog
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
                    className="bg-[#FFFFFF] border border-[#D8E0CF] p-6 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-2.5 py-1 bg-[#FAF8F2] border border-[#D8E0CF] text-[11px] font-bold uppercase tracking-wider text-[#4A6338]">
                          {meta.badge}
                        </span>
                        {owned && (
                          <span className="px-2.5 py-1 bg-[#4A6338] text-[#FFFFFF] text-[11px] font-bold uppercase tracking-wider">
                            Enrolled
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-xl font-bold text-[#1F281A] mb-2 leading-snug">
                        {product.title}
                      </h3>
                      <p className="text-sm text-[#4A5543] leading-relaxed mb-5">
                        {meta.subtitle}
                      </p>

                      {(meta.totalTests || meta.validity) && (
                        <div className="flex flex-wrap gap-2 mb-5 pb-4 border-b border-[#D8E0CF]">
                          {meta.totalTests && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF8F2] border border-[#D8E0CF] text-xs font-semibold text-[#1F281A]">
                              <FileText className="w-3.5 h-3.5 text-[#4A6338]" />
                              {meta.totalTests}
                            </span>
                          )}
                          {meta.validity && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF8F2] border border-[#D8E0CF] text-xs font-semibold text-[#1F281A]">
                              <Clock className="w-3.5 h-3.5 text-[#4A6338]" />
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
                              className="flex items-start gap-2 text-xs text-[#4A5543]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#4A6338] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#D8E0CF]">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A6652] block">
                            Series Fee
                          </span>
                          <div className="flex items-baseline gap-2">
                            <span className="font-serif text-2xl font-bold text-[#1F281A]">
                              {product.sellingPrice > 0
                                ? formatINR(product.sellingPrice)
                                : "Check Details"}
                            </span>
                            {meta.mrp && (
                              <span className="text-xs text-[#6B7663] line-through">
                                {formatINR(meta.mrp)}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="text-xs font-bold uppercase tracking-wider text-[#4A6338] hover:underline cursor-pointer"
                        >
                          Syllabus & Details
                        </button>
                      </div>

                      {owned ? (
                        <button
                          type="button"
                          onClick={checkout.goToDashboard}
                          className="w-full py-3.5 bg-[#1F281A] hover:bg-[#4A6338] text-[#FFFFFF] text-sm font-bold transition-colors cursor-pointer"
                        >
                          Open in Dashboard
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => checkout.handleBuyNow(product)}
                          className="w-full py-3.5 bg-[#4A6338] hover:bg-[#3B502C] text-[#FFFFFF] text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>Enroll in Test Series</span>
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
              <div className="bg-[#FFFFFF] border border-[#D8E0CF] p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4A6338] mb-1">
                    Catalog Status · Commission Blueprint Directory
                  </p>
                  <p className="text-sm text-[#4A5543]">
                    Direct regional enrollment batches are syncing with the central test series
                    schedule. Select your target State PSC portal below or check active bundles in
                    the main catalog.
                  </p>
                </div>
                <Link
                  href="/exams"
                  className="px-5 py-3 bg-[#4A6338] hover:bg-[#3B502C] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider shrink-0 text-center transition-colors"
                >
                  Check Central Catalog
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {BLUEPRINT_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.code}
                    className="bg-[#FFFFFF] border border-[#D8E0CF] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 bg-[#FAF8F2] border border-[#D8E0CF] text-[11px] font-bold uppercase tracking-wider text-[#4A6338]">
                          {pkg.commission}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#5A6652]">
                          {pkg.code}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#1F281A] mb-2">
                        {pkg.title}
                      </h3>
                      <p className="text-sm font-semibold text-[#4A6338] mb-2">
                        {pkg.focus}
                      </p>
                      <p className="text-sm text-[#4A5543] leading-relaxed mb-6">
                        {pkg.structure}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#D8E0CF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#5A6652]">
                        Dedicated Regional Track
                      </span>
                      <Link
                        href={pkg.href}
                        className="px-5 py-2.5 bg-[#4A6338] hover:bg-[#3B502C] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>Visit {pkg.commission} Page</span>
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

      {/* SECTION 4: DUAL-CORE SYLLABUS ARCHITECTURE */}
      <section className="bg-[#FFFFFF] border-b border-[#D8E0CF] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A6338] mb-2">
              Section 03 · Dual-Core Syllabus Architecture
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1F281A] tracking-tight mb-4">
              National General Studies Paired With State-Specific GK
            </h2>
            <p className="text-sm sm:text-base text-[#4A5543] leading-relaxed">
              Clearing a State PSC Prelims cutoff requires simultaneous mastery over two distinct
              layers: static Union-level General Studies pillars and granular regional facts
              drawn from state gazetteers, economic surveys, and annual budgets.
            </p>
          </div>

          <div className="border border-[#D8E0CF] bg-[#FAF8F2]">
            {/* Table Header */}
            <div className="hidden md:grid md:grid-cols-12 bg-[#1F281A] text-[#FFFFFF] text-xs font-bold uppercase tracking-widest">
              <div className="col-span-3 p-4 border-r border-[#36442E]">
                Syllabus Domain
              </div>
              <div className="col-span-4 p-4 border-r border-[#36442E] flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#D8E0CF]" />
                <span>Core National GS Pillars</span>
              </div>
              <div className="col-span-5 p-4 bg-[#4A6338] flex items-center gap-2">
                <Landmark className="w-4 h-4 text-[#FFFFFF]" />
                <span>State-Specific GK & Regional Current Affairs</span>
              </div>
            </div>

            {DUAL_CORE_MODULES.map((row, idx) => (
              <div
                key={row.domain}
                className={`grid grid-cols-1 md:grid-cols-12 ${
                  idx < DUAL_CORE_MODULES.length - 1 ? "border-b border-[#D8E0CF]" : ""
                }`}
              >
                <div className="md:col-span-3 p-5 bg-[#FAF8F2] md:border-r border-[#D8E0CF]">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#4A6338] block mb-1">
                    Pillar 0{idx + 1}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-[#1F281A]">
                    {row.domain}
                  </h3>
                </div>
                <div className="md:col-span-4 p-5 bg-[#FFFFFF] md:border-r border-[#D8E0CF]">
                  <p className="md:hidden text-[11px] font-bold uppercase tracking-wider text-[#5A6652] mb-1">
                    Core National GS Pillars
                  </p>
                  <p className="text-sm text-[#4A5543] leading-relaxed">
                    {row.nationalCore}
                  </p>
                </div>
                <div className="md:col-span-5 p-5 bg-[#FAF8F2]">
                  <p className="md:hidden text-[11px] font-bold uppercase tracking-wider text-[#4A6338] mb-1">
                    State-Specific GK & Regional Current Affairs
                  </p>
                  <p className="text-sm text-[#1F281A] font-medium leading-relaxed">
                    {row.regionalCore}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: PRELIMS CUTOFF & NEGATIVE-MARKING DISCIPLINE CHART */}
      <section className="bg-[#FAF8F2] border-b border-[#D8E0CF] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A6338] mb-2">
                Section 04 · Negative-Marking Discipline
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1F281A] tracking-tight mb-4">
                Factual Recall vs Statement-Based GS Calibration
              </h2>
              <p className="text-sm sm:text-base text-[#4A5543] leading-relaxed mb-6">
                Modern State PSC Prelims papers mix crisp one-line factual recall with dense
                two-statement and four-pair list-matching questions. Under 1/3rd negative
                marking, uncalibrated guessing erodes safe Prelims buffers rapidly.
              </p>

              <div className="bg-[#FFFFFF] border border-[#D8E0CF] p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#4A6338]">
                  <Scale className="w-4 h-4" />
                  <span>Attempt-Risk Diagnostic Protocol</span>
                </div>
                <div className="border-t border-[#D8E0CF] pt-4 grid grid-cols-2 gap-4">
                  <div className="bg-[#FAF8F2] border border-[#D8E0CF] p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#5A6652]">
                      1/3rd Penalty Rule
                    </p>
                    <p className="font-serif text-xl font-bold text-[#1F281A] mt-1">
                      UPPSC · BPSC · RPSC
                    </p>
                    <p className="text-xs text-[#4A5543] mt-1">
                      3 wrong responses cancel 1 full correct question’s marks.
                    </p>
                  </div>
                  <div className="bg-[#FAF8F2] border border-[#D8E0CF] p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#5A6652]">
                      1/4th Penalty Rule
                    </p>
                    <p className="font-serif text-xl font-bold text-[#1F281A] mt-1">
                      MPSC Rajyaseva
                    </p>
                    <p className="text-xs text-[#4A5543] mt-1">
                      4 wrong responses cancel 1 full correct question’s marks.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#D8E0CF] p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#D8E0CF]">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1F281A]">
                    Target Precision Benchmarks by Question Archetype
                  </h3>
                  <p className="text-xs text-[#5A6652] mt-0.5">
                    Recommended accuracy thresholds tracked inside ExamBoost post-test reports
                  </p>
                </div>
                <SlidersHorizontal className="w-5 h-5 text-[#4A6338]" />
              </div>

              <div className="space-y-6">
                {ACCURACY_DISCIPLINE_ROWS.map((row) => (
                  <div key={row.category} className="border border-[#D8E0CF] p-4 bg-[#FAF8F2]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <span className="font-serif font-bold text-base text-[#1F281A]">
                        {row.category}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#4A6338]">
                        Target Accuracy: {row.targetAccuracy}%
                      </span>
                    </div>
                    <div className="w-full h-3 bg-[#FFFFFF] border border-[#D8E0CF] mb-2.5">
                      <div
                        className="h-full bg-[#4A6338]"
                        style={{ width: `${row.targetAccuracy}%` }}
                      />
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4A5543]">
                      <span className="font-bold text-[#1F281A]">{row.shareLabel}</span>
                      <span>{row.riskNote}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: BILINGUAL HINDI/ENGLISH PRACTICE & 3-STAGE PROGRESSION */}
      <section className="bg-[#FFFFFF] border-b border-[#D8E0CF] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A6338] mb-2">
                Section 05 · Bilingual Interface & Study Progression
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1F281A] tracking-tight">
                Chapter-to-Full-Mock Editorial Roadmap
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4A5543] max-w-xl">
              Progress systematically from isolated NCERT/reference subject drills to regional
              budget sectionals and full-length bilingual Prelims simulations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {PROGRESSION_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="bg-[#FAF8F2] border border-[#D8E0CF] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-[#4A6338] text-[#FFFFFF] text-xs font-bold uppercase tracking-widest">
                      {stage.step}
                    </span>
                    <Layers className="w-4 h-4 text-[#4A6338]" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1F281A] mb-1.5">
                    {stage.title}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4A6338] mb-4">
                    {stage.cadence}
                  </p>
                  <p className="text-sm text-[#4A5543] leading-relaxed mb-5">
                    {stage.summary}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-[#D8E0CF]">
                  {stage.checkpoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs text-[#1F281A] font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#4A6338] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Interactive Bilingual Prompt Preview */}
          <div className="border border-[#D8E0CF] bg-[#FAF8F2] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#D8E0CF]">
              <div className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-[#4A6338]" />
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#1F281A]">
                    Bilingual Question Prompt & Option Rationale Preview
                  </h3>
                  <p className="text-xs text-[#5A6652]">
                    Switch language medium instantly during active mock attempts and post-test review
                  </p>
                </div>
              </div>
              <div className="inline-flex border border-[#D8E0CF] bg-[#FFFFFF]">
                <button
                  type="button"
                  onClick={() => setSampleLang("en")}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                    sampleLang === "en"
                      ? "bg-[#4A6338] text-[#FFFFFF]"
                      : "text-[#1F281A] hover:bg-[#FAF8F2]"
                  }`}
                >
                  English Medium
                </button>
                <button
                  type="button"
                  onClick={() => setSampleLang("hi")}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-l border-[#D8E0CF] cursor-pointer transition-colors ${
                    sampleLang === "hi"
                      ? "bg-[#4A6338] text-[#FFFFFF]"
                      : "text-[#1F281A] hover:bg-[#FAF8F2]"
                  }`}
                >
                  हिन्दी माध्यम
                </button>
              </div>
            </div>

            {sampleLang === "en" ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#D8E0CF] p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A6338] mb-2">
                    Sample Polity & State Legislature Statement Item
                  </p>
                  <p className="text-sm font-semibold text-[#1F281A] leading-relaxed mb-3">
                    Consider the following statements regarding the State Legislative Council
                    (Vidhan Parishad) under the Constitution of India:
                  </p>
                  <ol className="list-decimal list-inside text-sm text-[#4A5543] space-y-1.5 mb-4">
                    <li>
                      Parliament can abolish or create a Legislative Council if the concerned State
                      Legislative Assembly passes a resolution by a special majority.
                    </li>
                    <li>
                      The total strength of the Legislative Council cannot exceed one-third of the
                      total membership of the Legislative Assembly.
                    </li>
                  </ol>
                  <p className="text-xs font-bold text-[#1F281A]">
                    Options: (A) 1 only · (B) 2 only · (C) Both 1 and 2 · (D) Neither 1 nor 2
                  </p>
                </div>
                <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#D8E0CF] p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A6338] mb-2">
                    Post-Test Written Solution Key
                  </p>
                  <p className="text-sm text-[#1F281A] font-bold mb-2">
                    Correct Option: (C) Both 1 and 2
                  </p>
                  <p className="text-xs text-[#4A5543] leading-relaxed">
                    Article 169 empowers Parliament to create or abolish a Legislative Council by a
                    simple parliamentary majority following a special-majority resolution of the
                    State Assembly. Under Article 171(1), maximum strength is capped at one-third of
                    the Assembly and minimum at 40 members.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#D8E0CF] p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A6338] mb-2">
                    भारतीय राजव्यवस्था एवं राज्य विधानमंडल अभ्यास प्रश्न
                  </p>
                  <p className="text-sm font-semibold text-[#1F281A] leading-relaxed mb-3">
                    भारतीय संविधान के अंतर्गत राज्य विधान परिषद (Vidhan Parishad) के संदर्भ में
                    निम्नलिखित कथनों पर विचार कीजिए:
                  </p>
                  <ol className="list-decimal list-inside text-sm text-[#4A5543] space-y-1.5 mb-4">
                    <li>
                      यदि संबंधित राज्य की विधानसभा विशेष बहुमत से संकल्प पारित करे, तो संसद विधान
                      परिषद का सृजन या उत्सादन कर सकती है।
                    </li>
                    <li>
                      विधान परिषद की कुल सदस्य संख्या राज्य विधानसभा की कुल सदस्य संख्या के
                      एक-तिहाई से अधिक नहीं हो सकती।
                    </li>
                  </ol>
                  <p className="text-xs font-bold text-[#1F281A]">
                    विकल्प: (A) केवल 1 · (B) केवल 2 · (C) 1 और 2 दोनों · (D) न तो 1, न ही 2
                  </p>
                </div>
                <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#D8E0CF] p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A6338] mb-2">
                    विस्तृत लिखित व्याख्या (Post-Test Key)
                  </p>
                  <p className="text-sm text-[#1F281A] font-bold mb-2">
                    सही उत्तर: (C) 1 और 2 दोनों
                  </p>
                  <p className="text-xs text-[#4A5543] leading-relaxed">
                    अनुच्छेद 169 के तहत राज्य विधानसभा के विशेष बहुमत प्रस्ताव के पश्चात संसद साधारण
                    बहुमत से विधान परिषद का गठन या समाप्ति कर सकती है। अनुच्छेद 171(1) के अनुसार
                    अधिकतम सदस्य संख्या विधानसभा के एक-तिहाई तथा न्यूनतम 40 निर्धारित है।
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 7: STATE PSC FAQ ACCORDION + SOLID CLOSING BANNER */}
      <section id="faq" className="bg-[#FAF8F2] py-16 lg:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto mb-16">
            <div className="text-center mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#4A6338] mb-2">
                Section 06 · Frequently Asked Questions
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1F281A] tracking-tight">
                State PSC Test Series Clarifications
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-[#FFFFFF] border border-[#D8E0CF]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-serif font-bold text-base sm:text-lg text-[#1F281A]">
                        {faq.q}
                      </span>
                      <span
                        className={`w-8 h-8 border border-[#D8E0CF] flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? "bg-[#4A6338] text-[#FFFFFF]"
                            : "bg-[#FAF8F2] text-[#1F281A]"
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
                      <div className="px-6 pb-5 pt-1 border-t border-[#D8E0CF] text-sm text-[#4A5543] leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solid Olive Charcoal / Heritage Olive Closing Banner inside Section 7 */}
          <div className="bg-[#1F281A] border border-[#4A6338] p-8 sm:p-12 text-[#FFFFFF]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="inline-block px-3 py-1 bg-[#4A6338] text-[#FFFFFF] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
                  UPPSC · BPSC · RPSC · MPSC Prelims Readiness
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-3">
                  Begin Your Regional Civil Services Prelims Simulation.
                </h3>
                <p className="text-sm sm:text-base text-[#D8E0CF] max-w-2xl leading-relaxed">
                  Select your state commission portal or enroll in a live State PSC test series
                  package to benchmark your General Studies, State GK, and CSAT accuracy.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="w-full px-6 py-4 bg-[#4A6338] hover:bg-[#5A7844] text-[#FFFFFF] font-bold text-sm uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Explore State PSC Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("state-selector")}
                  className="w-full px-6 py-3.5 bg-transparent hover:bg-[#2B3724] text-[#FFFFFF] border border-[#4A6338] font-bold text-xs uppercase tracking-wider text-center transition-colors cursor-pointer"
                >
                  Choose State Portal
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CategoryCheckoutShell controller={checkout} />
    </div>
  );
}
