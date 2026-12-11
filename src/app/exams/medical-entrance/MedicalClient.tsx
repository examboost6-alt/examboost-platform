"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Dna,
  FileCheck2,
  FlaskConical,
  Leaf,
  Microscope,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "../components/useCategoryCatalogCheckout";
import MedicalHeroSection from "./components/MedicalHeroSection";
import {
  NeetAiTestBuilderMockup,
  SubjectScientificArtwork,
  WhiteCoatClosingVisual,
} from "./components/MedicalMarketplaceVisuals";

interface MedicalClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError?: string | null;
}

const MEDICAL_SUB_ROUTES = [
  {
    name: "NEET UG",
    badge: "PRIMARY NATIONAL TRACK",
    desc: "NCERT Class 11 & 12 Physics, Chemistry, Botany & Zoology chapter drills and 200-minute full-length mock tests.",
    href: "/exams/medical-entrance/neet-ug",
  },
  {
    name: "AIIMS B.Sc. Nursing & Paramedical",
    badge: "AIIMS CBT TRACK",
    desc: "Computer-based objective practice covering PCB + General Knowledge calibrated to AIIMS entrance standards.",
    href: "/exams/medical-entrance/aiims-nursing",
  },
  {
    name: "JIPMER Allied Medical",
    badge: "CLINICAL ENTRANCE",
    desc: "High-speed NCERT statement accuracy and conceptual PCB practice tailored to JIPMER allied medical tracks.",
    href: "/exams/medical-entrance/jipmer",
  },
  {
    name: "AFMC Medical Screening",
    badge: "ARMED FORCES MEDICAL",
    desc: "NEET core readiness combined with logical comprehension and rapid precision tests for AFMC aspirants.",
    href: "/exams/medical-entrance/afmc",
  },
];

type DisciplineId = "botany" | "zoology" | "chemistry" | "physics";

interface DisciplineConfig {
  id: DisciplineId;
  badge: string;
  name: string;
  summary: string;
  class11Units: string[];
  class12Units: string[];
  questionTypes: string[];
}

const DISCIPLINE_MATRIX: DisciplineConfig[] = [
  {
    id: "botany",
    badge: "BIOLOGY • PART I (BOTANY)",
    name: "Botany",
    summary:
      "Line-by-line NCERT plant sciences practice emphasizing life-cycle diagrams, physiological pathways, and inheritance ratios.",
    class11Units: [
      "Biological Classification & Plant Kingdom",
      "Morphology & Anatomy of Flowering Plants",
      "Cell: The Unit of Life & Cell Cycle Division",
      "Photosynthesis, Respiration & Plant Growth Regulators",
    ],
    class12Units: [
      "Sexual Reproduction in Flowering Plants",
      "Principles of Inheritance & Variation",
      "Molecular Basis of Inheritance",
      "Organisms, Populations, Ecosystems & Biodiversity",
    ],
    questionTypes: [
      "Statement-I & Statement-II NCERT Exactness MCQs",
      "Assertion-Reason Conceptual Causality Items",
      "Match-the-Column Scientist, Enzyme & Example Matrices",
      "NCERT Textbook Diagram & Floral Formula Identification",
    ],
  },
  {
    id: "zoology",
    badge: "BIOLOGY • PART II (ZOOLOGY)",
    name: "Zoology",
    summary:
      "Clinical focus on human physiology, reproductive cycles, immunology, biotechnology protocols, and animal kingdom taxonomy.",
    class11Units: [
      "Animal Kingdom Phyla & Structural Organisation",
      "Biomolecules & Enzyme Kinetics",
      "Breathing, Body Fluids, Excretion & Locomotion",
      "Neural Control & Chemical Coordination",
    ],
    class12Units: [
      "Human Reproduction & Reproductive Health",
      "Evolutionary Mechanisms & Hardy-Weinberg Principle",
      "Human Health, Immunity & Common Pathogens",
      "Biotechnology: Principles, PCR, Vectors & Applications",
    ],
    questionTypes: [
      "Multi-Statement Correct/Incorrect Counting Drills",
      "Hormonal & Physiological Pathway Sequence MCQs",
      "NCERT Diagram Labeling (ECG, Nephron, Antibody, Vector)",
      "Assertion-Reason Clinical Physiology Traps",
    ],
  },
  {
    id: "chemistry",
    badge: "NCERT CHEMISTRY • PHYSICAL / ORGANIC / INORGANIC",
    name: "Chemistry",
    summary:
      "Balances NCERT inorganic periodic tables and coordination exceptions, named organic reactions, and rapid physical calculations.",
    class11Units: [
      "Some Basic Concepts, Atomic Structure & Periodicity",
      "Chemical Bonding & Molecular Structure",
      "Chemical Thermodynamics & Ionic Equilibrium",
      "General Organic Chemistry & Hydrocarbons",
    ],
    class12Units: [
      "Solutions, Electrochemistry & Chemical Kinetics",
      "d- & f-Block Elements and Coordination Compounds",
      "Haloalkanes, Alcohols, Phenols, Aldehydes & Acids",
      "Organic Nitrogen Compounds & Biomolecules",
    ],
    questionTypes: [
      "Inorganic NCERT Table & Exception Statement Verification",
      "Named Reaction Reagent-to-Product Roadmaps",
      "Formula-Direct Physical Chemistry Speed Numericals",
      "Acidic/Basic Strength & Bond-Order Trend Comparisons",
    ],
  },
  {
    id: "physics",
    badge: "NEET PHYSICS • SPEED & ACCURACY",
    name: "Physics",
    summary:
      "Trains rapid 60-second numerical execution, dimensional shortcuts, circuit symmetry, optics sign conventions, and modern physics.",
    class11Units: [
      "Units, Kinematics, Laws of Motion & Work-Energy",
      "System of Particles, Rotational Motion & Gravitation",
      "Mechanical Properties of Solids/Fluids & Thermodynamics",
      "Oscillations & Waves",
    ],
    class12Units: [
      "Electrostatics, Potential & Capacitance",
      "Current Electricity, Magnetism & Electromagnetic Induction",
      "Alternating Current, EM Waves & Ray/Wave Optics",
      "Dual Nature, Atoms, Nuclei & Semiconductor Logic Gates",
    ],
    questionTypes: [
      "Single-Step & Two-Step NCERT Exemplar Numericals",
      "Graph-to-Equation Conversion (v-t, P-V, Photoelectric)",
      "Logic Gate Truth Table & Modern Physics Ratio MCQs",
      "Assertion-Reason Electromagnetic & Optics Principles",
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: "STEP 01",
    title: "Select Medical / NEET Stream",
    desc: "Open your enrolled Medical test series inside the ExamBoost Student Dashboard.",
  },
  {
    step: "STEP 02",
    title: "Pick Physics, Chemistry or Biology",
    desc: "Target individual subjects—with Biology organizing both Botany and Zoology NCERT chapters.",
  },
  {
    step: "STEP 03",
    title: "Choose Class 11 & 12 NCERT Units",
    desc: "Select single chapters for daily revision or combine multiple units for cumulative testing.",
  },
  {
    step: "STEP 04",
    title: "Set Question Volume & Framing",
    desc: "Configure question count and difficulty from direct NCERT recall to Assertion-Reason drills.",
  },
  {
    step: "STEP 05",
    title: "Attempt & Review NCERT Analytics",
    desc: "Submit your timed practice paper to inspect written explanations, accuracy, and chapter gaps.",
  },
];

const FAQS = [
  {
    q: "Does ExamBoost Medical Entrance include video classes or only online test series?",
    a: "ExamBoost is dedicated exclusively to online test series, custom NCERT chapter practice, and full-length mock examinations. There are no live classes, recorded lectures, or video distractions—every feature is built around active question solving and post-test accuracy review.",
  },
  {
    q: "Are Biology tests divided cleanly across Botany and Zoology NCERT chapters?",
    a: "Yes. Full-length NEET mock papers follow the exact 4-subject structure (Physics, Chemistry, Botany, and Zoology), and our on-demand Custom Test Builder lets you pick specific Botany and Zoology NCERT Class 11 and Class 12 chapters.",
  },
  {
    q: "Do the questions include Assertion-Reason and multi-statement NCERT formats?",
    a: "Yes. Our NEET question bank emphasizes Statement-I / Statement-II verification, Assertion-Reason pairs, Match-the-Column matrices, and NCERT diagram-based MCQs that determine high Biology and Inorganic Chemistry scores.",
  },
  {
    q: "What is the difference between NEET Premium and NEET Elite?",
    a: "Both tiers provide structured chapter-wise tests, full-length mock exams, and online practice across Physics, Chemistry, and Biology. NEET Elite unlocks advanced multi-chapter custom test creation, difficulty customization, and deeper diagnostic analytics.",
  },
  {
    q: "How are prices, validity, and test counts displayed on this page?",
    a: "All prices, linked test counts, and validity periods come strictly from active products configured in the live ExamBoost database catalog. We never display placeholder prices or fabricated mock counts.",
  },
  {
    q: "How do I access my tests after completing Razorpay checkout?",
    a: "Once your payment is verified server-side through Razorpay, your package activates immediately under My Purchases and My Test Series in your Student Dashboard (/dashboard).",
  },
];

export default function MedicalClient({
  initialProducts,
  initialError = null,
}: MedicalClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "medical",
    routePath: "/exams/medical-entrance",
    accentColor: "#167B58",
    initialProducts,
    initialError,
  });

  const [selectedDiscipline, setSelectedDiscipline] =
    useState<DisciplineId>("botany");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const neetPremium = useMemo(
    () =>
      checkout.products.find((p) => /\bneet\b.*\bpremium\b/i.test(p.title)) ||
      checkout.products.find((p) => /\bpremium\b/i.test(p.planTier || "")) ||
      null,
    [checkout.products]
  );

  const neetElite = useMemo(
    () =>
      checkout.products.find((p) => /\bneet\b.*\belite\b/i.test(p.title)) ||
      checkout.products.find((p) => /\belite\b/i.test(p.planTier || "")) ||
      null,
    [checkout.products]
  );

  const activeDiscipline =
    DISCIPLINE_MATRIX.find((d) => d.id === selectedDiscipline) ||
    DISCIPLINE_MATRIX[0];

  const comparisonRows = [
    {
      feature: "NCERT Class 11 & 12 Chapter-wise Tests",
      premium: true,
      elite: true,
    },
    {
      feature: "Full-Length 200-Min NEET Mock Simulations",
      premium: true,
      elite: true,
    },
    {
      feature: "Physics, Chemistry, Botany & Zoology Coverage",
      premium: true,
      elite: true,
    },
    {
      feature: "Assertion-Reason & Multi-Statement NCERT Drills",
      premium: true,
      elite: true,
    },
    {
      feature: "Custom Chapter Selection Mode",
      premium: "Standard Chapter Sets",
      elite: "Flexible Multi-Chapter Combination",
    },
    {
      feature: "Difficulty & Framing Customization",
      premium: "Standard Level Presets",
      elite: "Full Difficulty & Framing Control",
    },
    {
      feature: "Post-Test Diagnostic Analytics",
      premium: "Score & Subject Accuracy Summary",
      elite: "Granular Time, Negative-Mark & Chapter Telemetry",
    },
    {
      feature: "Written Step-by-Step Solutions",
      premium: "Included in Test Review",
      elite: "Included in Test Review",
    },
    {
      feature: "Catalog Price & Validity",
      premium: neetPremium
        ? `${formatINR(neetPremium.sellingPrice)} (${neetPremium.validity || "Active in Dashboard"})`
        : "Synced from Live Catalog",
      elite: neetElite
        ? `${formatINR(neetElite.sellingPrice)} (${neetElite.validity || "Active in Dashboard"})`
        : "Synced from Live Catalog",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#172B25]">
      <CategoryCheckoutShell controller={checkout} />

      {/* ================================================================= */}
      {/* SECTION 1 — HERO (Rendered inside MedicalHeroSection)             */}
      {/* ================================================================= */}
      <MedicalHeroSection
        onExploreSeries={() => checkout.scrollToSection("neet-test-series")}
        onExploreBuilder={() => checkout.scrollToSection("custom-test-builder")}
      />

      {/* ================================================================= */}
      {/* SECTION 2 — LIVE NEET UG & MEDICAL TEST SERIES PACKAGES           */}
      {/* ================================================================= */}
      <section
        id="neet-test-series"
        className="scroll-mt-20 border-b border-[#A9D9B8] bg-[#FFFFFF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#A9D9B8] pb-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A9D9B8] bg-[#DDF4E9] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
                <Stethoscope className="h-3.5 w-3.5" />
                Live Medical Test Series Catalog
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-[#172B25] sm:text-4xl">
                NEET UG &amp; Medical Entrance Packages
              </h2>
            </div>
            <p className="max-w-md text-xs font-medium text-[#172B25]/75 sm:text-sm">
              Transparent database-synced pricing, instant dashboard activation,
              and dedicated sub-exam tracks for medical aspirants.
            </p>
          </div>

          {checkout.catalogError && (
            <div className="mt-6 rounded-2xl border border-[#A9D9B8] bg-[#F8FCF9] px-4 py-3 text-xs font-bold text-[#172B25]">
              Catalog Sync Notice: {checkout.catalogError}
            </div>
          )}

          {checkout.products.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {checkout.products.map((product) => {
                const owned = checkout.isOwned(product.id);
                const isElite = /\belite\b/i.test(
                  `${product.title} ${product.planTier || ""}`
                );
                const hasPrice =
                  Number.isFinite(product.sellingPrice) &&
                  product.sellingPrice > 0;

                return (
                  <div
                    key={product.id}
                    className={`flex h-full flex-col justify-between rounded-3xl border-2 p-6 shadow-xs transition-colors sm:p-7 ${
                      isElite
                        ? "border-[#172B25] bg-[#172B25] text-[#FFFFFF]"
                        : "border-[#A9D9B8] bg-[#F8FCF9] text-[#172B25] hover:border-[#167B58]"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${
                            isElite
                              ? "bg-[#167B58] text-[#FFFFFF]"
                              : "border border-[#A9D9B8] bg-[#DDF4E9] text-[#167B58]"
                          }`}
                        >
                          <Dna className="h-3.5 w-3.5" />
                          {product.planTier || product.exam || "NEET UG Series"}
                        </span>

                        {owned && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#DDF4E9] px-3 py-1 text-xs font-extrabold text-[#167B58]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Enrolled
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-4 text-2xl font-black tracking-tight ${
                          isElite ? "text-[#FFFFFF]" : "text-[#172B25]"
                        }`}
                      >
                        {product.title}
                      </h3>

                      {product.description && (
                        <p
                          className={`mt-2 text-sm leading-relaxed ${
                            isElite ? "text-[#DDF4E9]" : "text-[#172B25]/75"
                          }`}
                        >
                          {product.description}
                        </p>
                      )}

                      {/* Price & Validity Block */}
                      <div
                        className={`mt-5 rounded-2xl border p-4 ${
                          isElite
                            ? "border-[#167B58] bg-[#167B58]/25"
                            : "border-[#A9D9B8] bg-[#FFFFFF]"
                        }`}
                      >
                        {hasPrice ? (
                          <div>
                            <div className="flex flex-wrap items-baseline gap-2.5">
                              <span
                                className={`text-3xl font-black tracking-tight ${
                                  isElite ? "text-[#FFFFFF]" : "text-[#172B25]"
                                }`}
                              >
                                {formatINR(product.sellingPrice)}
                              </span>
                              {product.originalPrice &&
                                product.originalPrice > product.sellingPrice && (
                                  <span
                                    className={`text-sm font-semibold line-through ${
                                      isElite
                                        ? "text-[#A9D9B8]"
                                        : "text-[#172B25]/50"
                                    }`}
                                  >
                                    {formatINR(product.originalPrice)}
                                  </span>
                                )}
                              {product.discountPercent &&
                                product.discountPercent > 0 && (
                                  <span className="rounded-full bg-[#167B58] px-2.5 py-0.5 text-xs font-extrabold text-[#FFFFFF]">
                                    {product.discountPercent}% OFF
                                  </span>
                                )}
                            </div>
                            <div
                              className={`mt-2 flex flex-wrap items-center gap-3 text-xs font-bold ${
                                isElite ? "text-[#DDF4E9]" : "text-[#167B58]"
                              }`}
                            >
                              {product.validity && (
                                <span>Validity: {product.validity}</span>
                              )}
                              {product.totalTests > 0 && (
                                <span>• {product.totalTests} Linked Tests</span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-xs font-bold">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            <span>Pricing sync pending in live catalog</span>
                          </div>
                        )}
                      </div>

                      {product.features && product.features.length > 0 && (
                        <ul className="mt-5 space-y-2.5">
                          {product.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-xs font-medium sm:text-sm"
                            >
                              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#167B58] text-[#FFFFFF]">
                                <Check className="h-3 w-3" />
                              </span>
                              <span
                                className={
                                  isElite ? "text-[#F8FCF9]" : "text-[#172B25]"
                                }
                              >
                                {feat}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 flex flex-col gap-2.5">
                      {owned ? (
                        <Link
                          href="/dashboard?tab=test-series"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#167B58] px-5 py-3.5 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#172B25]"
                        >
                          Open in Dashboard
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled={!hasPrice}
                          onClick={() => checkout.handleBuyNow(product)}
                          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer ${
                            isElite
                              ? "bg-[#167B58] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#172B25]"
                              : "bg-[#167B58] text-[#FFFFFF] hover:bg-[#172B25]"
                          }`}
                        >
                          Buy Now
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => checkout.setDetailProduct(product)}
                        className={`inline-flex w-full items-center justify-center rounded-xl border px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                          isElite
                            ? "border-[#A9D9B8] bg-transparent text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#172B25]"
                            : "border-[#A9D9B8] bg-[#FFFFFF] text-[#172B25] hover:bg-[#DDF4E9]"
                        }`}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {[
                {
                  tier: "NEET PREMIUM BLUEPRINT",
                  title: "NEET UG Core NCERT Test Series",
                  desc: "Structured chapter-wise NCERT Class 11 & 12 practice across Physics, Chemistry, Botany, and Zoology alongside full-length 200-minute mock simulations.",
                  points: [
                    "Chapter-wise NCERT line-by-line practice drills",
                    "Full-length 4-section NEET UG mock examinations (+4 / -1)",
                    "Standard on-demand chapter practice generator",
                    "Written explanations & subject-wise accuracy summary",
                  ],
                  dark: false,
                },
                {
                  tier: "NEET ELITE BLUEPRINT",
                  title: "NEET UG Advanced Custom & Diagnostic Series",
                  desc: "Complete NEET Premium test architecture expanded with multi-chapter custom test building, Assertion-Reason framing filters, and deep OMR-pacing analytics.",
                  points: [
                    "Everything in NEET Premium chapter & full-length mocks",
                    "Multi-chapter Class 11 + Class 12 custom test builder",
                    "Difficulty & Assertion-Reason / Statement-I & II customization",
                    "Detailed negative-mark & 200-minute subject time telemetry",
                  ],
                  dark: true,
                },
              ].map((bp) => (
                <div
                  key={bp.tier}
                  className={`flex h-full flex-col justify-between rounded-3xl border-2 p-7 ${
                    bp.dark
                      ? "border-[#172B25] bg-[#172B25] text-[#FFFFFF]"
                      : "border-[#A9D9B8] bg-[#F8FCF9] text-[#172B25]"
                  }`}
                >
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${
                        bp.dark
                          ? "bg-[#167B58] text-[#FFFFFF]"
                          : "border border-[#A9D9B8] bg-[#DDF4E9] text-[#167B58]"
                      }`}
                    >
                      <Dna className="h-3.5 w-3.5" />
                      {bp.tier}
                    </span>
                    <h3 className="mt-4 text-2xl font-black">{bp.title}</h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        bp.dark ? "text-[#DDF4E9]" : "text-[#172B25]/75"
                      }`}
                    >
                      {bp.desc}
                    </p>

                    <div
                      className={`mt-5 rounded-2xl border px-4 py-3 text-xs font-bold ${
                        bp.dark
                          ? "border-[#167B58] bg-[#167B58]/25 text-[#DDF4E9]"
                          : "border-[#A9D9B8] bg-[#FFFFFF] text-[#167B58]"
                      }`}
                    >
                      Pricing &amp; active mock schedules sync directly from the
                      live ExamBoost catalog
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {bp.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm font-medium"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#167B58] text-[#FFFFFF]">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Link
                      href="/exams/medical-entrance/neet-ug"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#167B58] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#172B25] border border-[#167B58]"
                    >
                      Open NEET UG Hub
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/dashboard"
                      className={`inline-flex items-center justify-center rounded-xl border px-4 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
                        bp.dark
                          ? "border-[#A9D9B8] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#172B25]"
                          : "border-[#A9D9B8] bg-[#FFFFFF] text-[#172B25] hover:bg-[#DDF4E9]"
                      }`}
                    >
                      Open Student Dashboard
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Dedicated Medical Sub-Route Directory */}
          <div className="mt-12 rounded-3xl border border-[#A9D9B8] bg-[#F8FCF9] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
                  DEDICATED MEDICAL ENTRANCE TRACKS
                </p>
                <h3 className="mt-1 text-xl font-black text-[#172B25]">
                  Explore Specific Medical &amp; Allied Entrance Hubs
                </h3>
              </div>
              <Link
                href="/exams"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#167B58] hover:underline"
              >
                Explore All Exams
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MEDICAL_SUB_ROUTES.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className="group flex flex-col justify-between rounded-2xl border border-[#A9D9B8] bg-[#FFFFFF] p-5 transition-colors hover:border-[#167B58] hover:bg-[#DDF4E9]/50"
                >
                  <div>
                    <span className="inline-block rounded-md bg-[#DDF4E9] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#167B58]">
                      {route.badge}
                    </span>
                    <h4 className="mt-3 text-base font-black text-[#172B25] group-hover:text-[#167B58]">
                      {route.name}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#172B25]/75">
                      {route.desc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#167B58]">
                    Inspect Track
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3 — INTERACTIVE 4-DISCIPLINE NCERT COVERAGE MATRIX        */}
      {/* ================================================================= */}
      <section
        id="subjects"
        className="scroll-mt-20 border-b border-[#A9D9B8] bg-[#F8FCF9] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#A9D9B8] pb-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A9D9B8] bg-[#FFFFFF] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
                <Microscope className="h-3.5 w-3.5" />
                4-Discipline Clinical Syllabus Matrix
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-[#172B25] sm:text-4xl">
                NCERT Class 11 &amp; 12 Discipline Coverage
              </h2>
            </div>

            {/* 4 Selectable Discipline Pills */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { id: "botany" as const, label: "Botany", icon: Leaf },
                { id: "zoology" as const, label: "Zoology", icon: Dna },
                {
                  id: "chemistry" as const,
                  label: "Chemistry",
                  icon: FlaskConical,
                },
                { id: "physics" as const, label: "Physics", icon: Atom },
              ].map(({ id, label, icon: Icon }) => {
                const active = selectedDiscipline === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedDiscipline(id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      active
                        ? "border-[#167B58] bg-[#167B58] text-[#FFFFFF]"
                        : "border-[#A9D9B8] bg-[#FFFFFF] text-[#172B25] hover:bg-[#DDF4E9]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Clinical Discipline Panel */}
          <div className="mt-8 rounded-3xl border-2 border-[#A9D9B8] bg-[#FFFFFF] p-6 shadow-xs sm:p-8">
            <div className="grid items-center gap-6 border-b border-[#DDF4E9] pb-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-block rounded-full bg-[#DDF4E9] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#167B58]">
                  {activeDiscipline.badge}
                </span>
                <h3 className="mt-2.5 text-2xl font-black text-[#172B25]">
                  {activeDiscipline.name} — NCERT Line-Level Assessment
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#172B25]/80">
                  {activeDiscipline.summary}
                </p>
              </div>
              <div className="lg:col-span-4">
                <SubjectScientificArtwork subject={activeDiscipline.id} />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Class 11 */}
              <div className="rounded-2xl border border-[#A9D9B8] bg-[#F8FCF9] p-5">
                <div className="flex items-center justify-between border-b border-[#A9D9B8] pb-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
                    NCERT Class 11 Units
                  </span>
                  <BookOpen className="h-4 w-4 text-[#167B58]" />
                </div>
                <ul className="mt-3.5 space-y-2.5">
                  {activeDiscipline.class11Units.map((unit) => (
                    <li
                      key={unit}
                      className="flex items-start gap-2 text-xs font-bold leading-relaxed text-[#172B25]"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#167B58]" />
                      <span>{unit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Class 12 */}
              <div className="rounded-2xl border border-[#A9D9B8] bg-[#F8FCF9] p-5">
                <div className="flex items-center justify-between border-b border-[#A9D9B8] pb-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
                    NCERT Class 12 Units
                  </span>
                  <BookOpen className="h-4 w-4 text-[#167B58]" />
                </div>
                <ul className="mt-3.5 space-y-2.5">
                  {activeDiscipline.class12Units.map((unit) => (
                    <li
                      key={unit}
                      className="flex items-start gap-2 text-xs font-bold leading-relaxed text-[#172B25]"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#167B58]" />
                      <span>{unit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* MCQ & Statement Framing Types */}
              <div className="rounded-2xl border border-[#172B25] bg-[#172B25] p-5 text-[#FFFFFF]">
                <div className="flex items-center justify-between border-b border-[#167B58] pb-2.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#DDF4E9]">
                    Diagram &amp; Statement MCQ Formats
                  </span>
                  <FileCheck2 className="h-4 w-4 text-[#A9D9B8]" />
                </div>
                <ul className="mt-3.5 space-y-2.5">
                  {activeDiscipline.questionTypes.map((qt) => (
                    <li
                      key={qt}
                      className="flex items-start gap-2 text-xs font-medium leading-relaxed text-[#F8FCF9]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A9D9B8]" />
                      <span>{qt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4 — STRUCTURED CLINICAL PLAN COMPARISON LEDGER            */}
      {/* ================================================================= */}
      <section
        id="plan-comparison"
        className="scroll-mt-20 border-b border-[#A9D9B8] bg-[#FFFFFF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#A9D9B8] bg-[#DDF4E9] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
              Plan Capability Ledger
            </span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-[#172B25] sm:text-4xl">
              NEET Premium vs NEET Elite Comparison
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-xs font-medium text-[#172B25]/75 sm:text-sm">
              Compare core NCERT practice capabilities and custom test controls
              across our two clinical preparation tiers.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-3xl border-2 border-[#A9D9B8] bg-[#FFFFFF] shadow-xs">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#A9D9B8] bg-[#F8FCF9]">
                  <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-[#172B25]">
                    Test Series Capability
                  </th>
                  <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
                    NEET Premium
                  </th>
                  <th className="bg-[#172B25] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF]">
                    NEET Elite
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DDF4E9] text-xs sm:text-sm">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F8FCF9]">
                    <td className="px-6 py-4 font-bold text-[#172B25]">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 font-semibold text-[#172B25]/85">
                      {typeof row.premium === "boolean" ? (
                        <span className="inline-flex items-center gap-1.5 text-[#167B58]">
                          <CheckCircle2 className="h-4 w-4" />
                          Included
                        </span>
                      ) : (
                        row.premium
                      )}
                    </td>
                    <td className="bg-[#F8FCF9] px-6 py-4 font-bold text-[#172B25]">
                      {typeof row.elite === "boolean" ? (
                        <span className="inline-flex items-center gap-1.5 text-[#167B58]">
                          <CheckCircle2 className="h-4 w-4" />
                          Included
                        </span>
                      ) : (
                        row.elite
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 5 — ON-DEMAND NCERT CHAPTER TEST BUILDER WALKTHROUGH      */}
      {/* ================================================================= */}
      <section
        id="custom-test-builder"
        className="scroll-mt-20 border-b border-[#A9D9B8] bg-[#F8FCF9] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left 5-Step Workflow (5 cols) */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A9D9B8] bg-[#FFFFFF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
                On-Demand NCERT Chapter Generator
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-[#172B25] sm:text-4xl">
                Build Targeted NEET Chapter Drills Anytime.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#172B25]/80">
                Do not wait for fixed weekly coaching schedules to revise a weak
                NCERT chapter. Compile an instant timed practice test from our
                verified medical question bank in five structured steps.
              </p>

              <div className="mt-6 space-y-3">
                {WORKFLOW_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-2xl border border-[#A9D9B8] bg-[#FFFFFF] p-4 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#167B58]">
                        {s.step}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#167B58]" />
                    </div>
                    <h3 className="mt-1 text-sm font-black text-[#172B25]">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#172B25]/75">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Solid Builder UI Preview (7 cols) */}
            <div className="lg:col-span-7">
              <NeetAiTestBuilderMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 6 — NEET OMR-SPEED & BIOLOGY STATEMENT-ACCURACY           */}
      {/* ================================================================= */}
      <section className="border-b border-[#A9D9B8] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#A9D9B8] pb-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A9D9B8] bg-[#DDF4E9] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
                <Activity className="h-3.5 w-3.5" />
                200-Minute Pacing &amp; Statement Precision
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-[#172B25] sm:text-4xl">
                OMR-Speed Budgeting &amp; Assertion-Reason Diagnostics
              </h2>
            </div>
            <p className="max-w-md text-xs font-medium text-[#172B25]/75 sm:text-sm">
              Completing Biology swiftly creates the buffer required for Physics
              calculations. Our post-test report measures your exact time split
              and statement-trap resilience.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left 200-Minute Solid Pacing Breakdown (7 cols) */}
            <div className="rounded-3xl border-2 border-[#A9D9B8] bg-[#F8FCF9] p-6 sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A9D9B8] pb-4">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#167B58]">
                    IDEAL 200-MINUTE NEET MOCK TIME BUDGET
                  </p>
                  <h3 className="mt-1 text-lg font-black text-[#172B25]">
                    4-Discipline Time Allocation Blueprint
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#A9D9B8] bg-[#FFFFFF] px-3 py-1 text-xs font-extrabold text-[#172B25]">
                  <Clock className="h-3.5 w-3.5 text-[#167B58]" />
                  200 Mins Total
                </span>
              </div>

              {/* Solid Segmented Time Strip */}
              <div className="mt-5 overflow-hidden rounded-xl border border-[#172B25] bg-[#FFFFFF]">
                <div className="flex h-8 w-full text-[10px] font-extrabold">
                  <div
                    style={{ width: "22%" }}
                    className="flex items-center justify-center bg-[#167B58] text-[#FFFFFF]"
                  >
                    BOT 45m
                  </div>
                  <div
                    style={{ width: "23%" }}
                    className="flex items-center justify-center border-l border-[#FFFFFF] bg-[#172B25] text-[#FFFFFF]"
                  >
                    ZOO 45m
                  </div>
                  <div
                    style={{ width: "25%" }}
                    className="flex items-center justify-center border-l border-[#172B25] bg-[#DDF4E9] text-[#172B25]"
                  >
                    CHM 50m
                  </div>
                  <div
                    style={{ width: "30%" }}
                    className="flex items-center justify-center border-l border-[#172B25] bg-[#FFFFFF] text-[#172B25]"
                  >
                    PHY 60m
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3.5">
                {[
                  {
                    discipline: "Botany & Zoology (90 Mins Target)",
                    detail:
                      "Rapid NCERT recall target (<50 sec/question) to secure maximum 360-mark Biology foundation without rushing statements.",
                    width: "88%",
                  },
                  {
                    discipline: "Chemistry (50 Mins Target)",
                    detail:
                      "Fast Inorganic/Organic sweeps paired with clean stoichiometry and electrochemistry calculations.",
                    width: "76%",
                  },
                  {
                    discipline: "Physics (60 Mins Target)",
                    detail:
                      "Protected 60-minute calculation window preventing end-of-paper panic and -1 sign errors.",
                    width: "68%",
                  },
                ].map((item) => (
                  <div
                    key={item.discipline}
                    className="rounded-2xl border border-[#A9D9B8] bg-[#FFFFFF] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-[#172B25] sm:text-sm">
                        {item.discipline}
                      </span>
                      <span className="text-[11px] font-extrabold text-[#167B58]">
                        Tracked in Dashboard
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#DDF4E9]">
                      <div
                        style={{ width: item.width }}
                        className="h-full bg-[#167B58]"
                      />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#172B25]/75">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Biology Statement & Assertion-Reason Accuracy Cards (5 cols) */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="rounded-3xl border-2 border-[#A9D9B8] bg-[#FFFFFF] p-6">
                <span className="inline-block rounded-full bg-[#DDF4E9] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#167B58]">
                  STATEMENT ACCURACY AUDIT
                </span>
                <h3 className="mt-3 text-lg font-black text-[#172B25]">
                  Eliminating NCERT Word-Swap &amp; Assertion Traps
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#172B25]/75">
                  Modern NEET papers test subtle qualifiers (&ldquo;only&rdquo;,
                  &ldquo;always&rdquo;, &ldquo;except&rdquo;, &ldquo;non-essential&rdquo;).
                  ExamBoost classifies your errors across three clinical buckets:
                </p>

                <div className="mt-4 space-y-3">
                  {[
                    {
                      title: "Assertion-Reason Link Breakdown",
                      desc: "Separates cases where both statements are true vs when Reason actually explains Assertion.",
                    },
                    {
                      title: "Statement-I / Statement-II Polarity",
                      desc: "Highlights single-word NCERT reversals in Genetics, Plant Physiology, and Biomolecules.",
                    },
                    {
                      title: "Negative-Mark Leakage (-1 Guard)",
                      desc: "Tracks blind 50-50 guesses that erode net score below 650+ target thresholds.",
                    },
                  ].map((card) => (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-[#A9D9B8] bg-[#F8FCF9] p-3.5"
                    >
                      <p className="text-xs font-extrabold text-[#172B25]">
                        {card.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#172B25]/75">
                        {card.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border-2 border-[#172B25] bg-[#172B25] p-5 text-[#FFFFFF]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#A9D9B8]">
                    NCERT Reference Tagging
                  </span>
                  <ShieldCheck className="h-4 w-4 text-[#A9D9B8]" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#F8FCF9]/90">
                  Written solutions highlight the underlying NCERT chapter
                  concept and exact factual distinction immediately after test
                  submission.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 7 — MEDICAL FAQ + SOLID #167B58 CLOSING BANNER            */}
      {/* ================================================================= */}
      <section
        id="faq"
        className="scroll-mt-20 bg-[#F8FCF9] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* FAQ Accordion */}
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A9D9B8] bg-[#FFFFFF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
                Frequently Asked Questions
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-[#172B25] sm:text-4xl">
                NEET UG &amp; Medical Entrance Test Series FAQs
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-[#A9D9B8] bg-[#FFFFFF] shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="text-sm font-extrabold text-[#172B25] sm:text-base">
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-transform ${
                          isOpen
                            ? "rotate-180 border-[#167B58] bg-[#167B58] text-[#FFFFFF]"
                            : "border-[#A9D9B8] bg-[#F8FCF9] text-[#172B25]"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#DDF4E9] bg-[#F8FCF9] px-5 py-4 text-xs font-medium leading-relaxed text-[#172B25]/85 sm:text-sm">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solid #167B58 & #FFFFFF Closing Banner featuring /medical-entrance/white-coat-milestone.jpg */}
          <div className="mt-14 overflow-hidden rounded-3xl border-2 border-[#167B58] bg-[#167B58] p-7 text-[#FFFFFF] sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-[#FFFFFF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#167B58]">
                  YOUR MEDICAL MILESTONE
                </span>
                <h3 className="mt-4 text-2xl font-black tracking-tight text-[#FFFFFF] sm:text-4xl">
                  One Step Closer to Your White Coat.
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F8FCF9]/90 sm:text-base">
                  Build consistent NCERT recall, master 200-minute mock
                  discipline, and track every chapter across Physics, Chemistry,
                  Botany, and Zoology inside ExamBoost.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => checkout.scrollToSection("neet-test-series")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#FFFFFF] bg-[#FFFFFF] px-6 py-3.5 text-sm font-bold text-[#167B58] transition-colors hover:bg-[#172B25] hover:border-[#172B25] hover:text-[#FFFFFF] cursor-pointer"
                  >
                    Explore NEET Test Series
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <Link
                    href="/dashboard"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#DDF4E9] bg-transparent px-6 py-3.5 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#167B58]"
                  >
                    Open Student Dashboard
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <WhiteCoatClosingVisual />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
