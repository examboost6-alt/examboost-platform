"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  FileCheck2,
  Gauge,
  Layers,
  ShieldCheck,
  Target,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "../components/useCategoryCatalogCheckout";
import {
  EngineeringCbtSchematicPanel,
  EngineeringCustomTestConfigurator,
} from "./components/JeeMarketplaceVisuals";

interface EngineeringClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError?: string | null;
}

const SUB_ROUTE_PILLS = [
  { label: "JEE Main", href: "/exams/engineering-entrance/jee" },
  {
    label: "JEE Advanced",
    href: "/exams/engineering-entrance/jee/jee-advanced",
  },
  { label: "BITSAT", href: "/exams/engineering-entrance/bitsat" },
  { label: "VITEEE", href: "/exams/engineering-entrance/viteee" },
  { label: "SRMJEEE", href: "/exams/engineering-entrance/srmjeee" },
  {
    label: "State Engineering CETs",
    href: "/exams/engineering-entrance/state-engineering-exams",
  },
];

const EXAM_MATRIX_ROWS = [
  {
    code: "ENG-01",
    exam: "JEE Main (Paper 1 - B.E./B.Tech)",
    conductingBody: "NTA CBT Mode",
    structure: "Physics, Chemistry, Mathematics • Single-Correct MCQs & Numerical Value",
    marking: "+4 / -1 Standard NTA Rule",
    focus: "Shift-calibrated PYQ drills, NCERT-to-JEE bridge tests & 180-min full mocks",
    href: "/exams/engineering-entrance/jee",
  },
  {
    code: "ENG-02",
    exam: "JEE Advanced (Paper 1 & Paper 2)",
    conductingBody: "IIT JAB CBT Mode",
    structure: "Multi-Correct, Non-Negative Integer, Numerical Stem & Matrix Match",
    marking: "Partial Marking & Dynamic Paper Rules",
    focus: "Multi-concept synthesis, partial-mark risk control & dual-paper endurance",
    href: "/exams/engineering-entrance/jee/jee-advanced",
  },
  {
    code: "ENG-03",
    exam: "BITSAT",
    conductingBody: "BITS Pilani CBT",
    structure: "Physics, Chemistry, Mathematics, English Proficiency & Logical Reasoning",
    marking: "+3 / -1 High-Velocity Format",
    focus: "Speed-accuracy pacing across 130 objective questions with rapid recall",
    href: "/exams/engineering-entrance/bitsat",
  },
  {
    code: "ENG-04",
    exam: "VITEEE",
    conductingBody: "VIT Computer-Based Test",
    structure: "Mathematics, Physics, Chemistry, Aptitude & English Comprehension",
    marking: "Zero Negative Marking Objective Pattern",
    focus: "Complete syllabus coverage and time-per-question optimization",
    href: "/exams/engineering-entrance/viteee",
  },
  {
    code: "ENG-05",
    exam: "SRMJEEE",
    conductingBody: "SRMIST CBT Examination",
    structure: "Physics, Chemistry, Mathematics + Aptitude Section",
    marking: "Objective Single-Choice Pattern",
    focus: "Direct formula application and high-frequency Class 11 & 12 chapter drills",
    href: "/exams/engineering-entrance/srmjeee",
  },
  {
    code: "ENG-06",
    exam: "State Engineering CETs (MHT-CET, WBJEE, KCET)",
    conductingBody: "State CET Cells & Boards",
    structure: "State-Board + NCERT Aligned PCM Objective Papers",
    marking: "Exam-Specific Category & Negative Rules",
    focus: "Dedicated state-pattern mock schedules and high-speed calculation practice",
    href: "/exams/engineering-entrance/state-engineering-exams",
  },
];

const FALLBACK_PACKAGE_BLUEPRINTS = [
  {
    index: "01",
    track: "JEE MAIN TRACK",
    title: "JEE Main CBT Test Series Blueprint",
    positioning:
      "Structured chapter-wise tests, shift-aligned PYQ drills, custom chapter test builder, and full-length 180-minute NTA-pattern mock examinations.",
    capabilities: [
      "Physics, Chemistry & Mathematics Class 11 and Class 12 chapter drills",
      "Section A Single-Correct MCQs & Section B Numerical Value virtual keypad entry",
      "On-demand custom practice test configurator in Student Dashboard",
      "Subject-wise time allocation & negative-marking post-test telemetry",
    ],
    href: "/exams/engineering-entrance/jee",
    ctaLabel: "Inspect JEE Main Hub",
  },
  {
    index: "02",
    track: "JEE ADVANCED TRACK",
    title: "JEE Advanced Multi-Format Simulator Blueprint",
    positioning:
      "Paper 1 & Paper 2 full-day CBT simulations replicating multi-correct partial marking, paragraph stems, matrix match, and integer-value problems.",
    capabilities: [
      "Multi-concept Physics, Chemistry & Mathematics problem sets",
      "Partial-marking discipline (+4/-2, +3/-1, non-negative integer formats)",
      "Detailed written step-by-step analytical solutions after submission",
      "Question-level time-sink & concept-gap error classification",
    ],
    href: "/exams/engineering-entrance/jee/jee-advanced",
    ctaLabel: "Inspect JEE Advanced Hub",
  },
  {
    index: "03",
    track: "SPEED CBT TRACK",
    title: "BITSAT & Private/State Engineering Track",
    positioning:
      "High-speed objective test practice engineered for BITSAT, VITEEE, SRMJEEE, MHT-CET, WBJEE, and KCET examination patterns.",
    capabilities: [
      "PCM + English Proficiency & Logical Reasoning practice blocks",
      "Rapid-solve timer calibration for high-question-volume papers",
      "Exam-specific marking rules and instant scorecards",
      "Unified attempt history inside your ExamBoost Student Dashboard",
    ],
    href: "/exams/engineering-entrance/bitsat",
    ctaLabel: "Inspect BITSAT & CET Tracks",
  },
];

type WorkbenchSubject = "Physics" | "Chemistry" | "Mathematics";

const SYLLABUS_WORKBENCH: Record<
  WorkbenchSubject,
  {
    code: string;
    overview: string;
    class11Clusters: { unit: string; focus: string }[];
    class12Clusters: { unit: string; focus: string }[];
    testFormats: { format: string; spec: string }[];
  }
> = {
  Physics: {
    code: "SPEC // PCM-PHY",
    overview:
      "Balances free-body mechanics, conservation laws, field integration, circuit transient analysis, and modern physics numerical precision.",
    class11Clusters: [
      {
        unit: "Kinematics, NLM & Friction",
        focus: "Constraint motion, relative velocity & pseudo-force frames",
      },
      {
        unit: "Work-Energy, COM & Rotational Dynamics",
        focus: "Moment of inertia, rolling mechanics & angular momentum",
      },
      {
        unit: "Gravitation, Fluids & SHM/Waves",
        focus: "Orbital energy, Bernoulli applications & superposition",
      },
      {
        unit: "Thermodynamics & Kinetic Theory",
        focus: "P-V indicator diagrams, polytropic processes & heat transfer",
      },
    ],
    class12Clusters: [
      {
        unit: "Electrostatics & Current Electricity",
        focus: "Gauss law symmetry, dielectric slabs & Kirchhoff/RC networks",
      },
      {
        unit: "Moving Charges, Magnetism & EMI/AC",
        focus: "Lorentz trajectories, Faraday flux rules & phasor impedance",
      },
      {
        unit: "Ray Optics & Wave Optics",
        focus: "Lens-mirror combinations, prism deviation & YDSE path shifts",
      },
      {
        unit: "Modern Physics & Semiconductors",
        focus: "Photoelectric threshold, Bohr spectra, nuclear Q-value & logic gates",
      },
    ],
    testFormats: [
      {
        format: "Chapter Drills",
        spec: "Focused single-unit sets separating formula fluency from multi-step derivations.",
      },
      {
        format: "PYQ Shifts",
        spec: "Topic-indexed historical JEE shift questions practiced under strict CBT timer rules.",
      },
      {
        format: "Mixed Concept Tests",
        spec: "Cross-chapter problems combining Mechanics + Electrostatics or Optics + SHM.",
      },
    ],
  },
  Chemistry: {
    code: "SPEC // PCM-CHM",
    overview:
      "Combines NCERT line-level inorganic accuracy, stereochemical reaction mechanisms in organic, and integer-focused physical chemistry numericals.",
    class11Clusters: [
      {
        unit: "Mole Concept, Atomic Structure & Periodicity",
        focus: "Stoichiometry, quantum numbers & periodic trend exceptions",
      },
      {
        unit: "Chemical Bonding & Molecular Structure",
        focus: "VSEPR geometry, MOT bond order, hybridization & dipole moment",
      },
      {
        unit: "Chemical Thermodynamics & Equilibrium",
        focus: "Gibbs spontaneity, Kp/Kc shifts, pH buffers & solubility product",
      },
      {
        unit: "General Organic Chemistry & Hydrocarbons",
        focus: "Electronic effects, aromaticity, conformational isomers & alkenes/alkynes",
      },
    ],
    class12Clusters: [
      {
        unit: "Solutions, Electrochemistry & Kinetics",
        focus: "Colligative properties, Nernst cell potentials & integrated rate laws",
      },
      {
        unit: "d- & f-Block and Coordination Compounds",
        focus: "CFT splitting, isomerism in complexes, magnetic moment & lanthanoids",
      },
      {
        unit: "Haloalkanes, Alcohols, Carbonyls & Acids",
        focus: "SN1/SN2/E1/E2 competition, Aldol/Cannizzaro & reagent pathways",
      },
      {
        unit: "Amines, Biomolecules & Practical Analysis",
        focus: "Basicity order, diazonium coupling, carbohydrates & salt identification",
      },
    ],
    testFormats: [
      {
        format: "Chapter Drills",
        spec: "Separate drills for Physical numericals, Inorganic NCERT statements & Organic reagents.",
      },
      {
        format: "PYQ Shifts",
        spec: "Recent shift-pattern statement-I/statement-II and integer-answer physical sets.",
      },
      {
        format: "Mixed Concept Tests",
        spec: "Multi-step organic roadmaps and combined Thermodynamics-Electrochemistry papers.",
      },
    ],
  },
  Mathematics: {
    code: "SPEC // PCM-MTH",
    overview:
      "Trains algebraic manipulation speed, calculus functional analysis, vector-3D visualization, and time-disciplined question selection.",
    class11Clusters: [
      {
        unit: "Quadratic Equations & Complex Numbers",
        focus: "Location of roots, De Moivre theorem & locus on Argand plane",
      },
      {
        unit: "Sequences, Series, Permutations & Binomial",
        focus: "Telescoping sums, combinatorial distribution & binomial coefficients",
      },
      {
        unit: "Straight Lines, Circles & Conic Sections",
        focus: "Chord of contact, orthogonal circles, parabola, ellipse & hyperbola tangents",
      },
      {
        unit: "Trigonometric Functions & Statistics",
        focus: "Conditional identities, range bounds & variance/standard deviation",
      },
    ],
    class12Clusters: [
      {
        unit: "Matrices, Determinants & Linear Systems",
        focus: "Adjoint properties, Cayley-Hamilton shortcuts & Cramer consistency",
      },
      {
        unit: "Functions, Limits, Continuity & AOD",
        focus: "Inverse/periodic mappings, Taylor limits, monotonicity & extrema",
      },
      {
        unit: "Indefinite, Definite Integration & Diff. Eq.",
        focus: "King's property, Leibniz differentiation, area bounds & linear ODEs",
      },
      {
        unit: "Vectors, 3D Geometry & Probability",
        focus: "Scalar/vector triple structures, skew lines, planes & Bayes theorem",
      },
    ],
    testFormats: [
      {
        format: "Chapter Drills",
        spec: "Timed 20-to-30 question drills building calculation stamina on lengthy algebra/calculus.",
      },
      {
        format: "PYQ Shifts",
        spec: "High-difficulty recent shift mathematics blocks calibrated for realistic cutoffs.",
      },
      {
        format: "Mixed Concept Tests",
        spec: "Integrated Calculus + Coordinate Geometry + Algebra selection tests.",
      },
    ],
  },
};

const FAQS = [
  {
    q: "Is ExamBoost an online test series platform or a video coaching course?",
    a: "ExamBoost is strictly an online test series and CBT assessment platform. Every Engineering package focuses exclusively on computer-based mock examinations, chapter-wise practice drills, custom test generation, written analytical solutions, and post-test performance telemetry—with zero video lectures or live classes.",
  },
  {
    q: "Does the CBT test interface match NTA JEE Main and JEE Advanced formats?",
    a: "Yes. Our test engine replicates the official section navigation, timer countdown, single-correct MCQ selectors, virtual numerical value entry, and color-coded question palette states (Answered, Not Answered, Marked for Review, and Not Visited).",
  },
  {
    q: "How are package prices, test counts, and validity determined?",
    a: "All live prices, linked test counts, features, and validity periods are fetched directly from the ExamBoost catalog database. Whenever a package is active in the catalog, its exact verified price and details appear on the card and checkout summary without placeholder numbers.",
  },
  {
    q: "Can I generate custom chapter-wise PCM practice tests?",
    a: "Yes. Enrolled students can launch the Custom Practice Test Generator inside the Student Dashboard to pick Physics, Chemistry, or Mathematics, filter Class 11 or Class 12 chapters, choose difficulty tier, and compile an instant timed CBT session.",
  },
  {
    q: "Which engineering entrance exams are supported under this hub?",
    a: "Our Engineering Entrance hub organizes dedicated online test series tracks for JEE Main, JEE Advanced, BITSAT, VITEEE, SRMJEEE, and major State Engineering CETs (including MHT-CET, WBJEE, and KCET).",
  },
  {
    q: "How does checkout and dashboard activation work?",
    a: "Click Buy Now on any active catalog series. If you are signed out, you are prompted to sign in and returned directly to your selected series. Payments are processed via Razorpay and verified server-side, unlocking immediate access under My Test Series in your Student Dashboard.",
  },
];

export default function EngineeringClient({
  initialProducts,
  initialError = null,
}: EngineeringClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "engineering",
    routePath: "/exams/engineering-entrance",
    accentColor: "#134E9B",
    initialProducts,
    initialError,
  });

  const [activeSubject, setActiveSubject] =
    useState<WorkbenchSubject>("Physics");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const workbenchData = SYLLABUS_WORKBENCH[activeSubject];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F2544]">
      <CategoryCheckoutShell controller={checkout} />

      {/* ================================================================= */}
      {/* SECTION 1 — ASYMMETRIC 58% / 42% TECHNICAL BLUEPRINT HERO         */}
      {/* ================================================================= */}
      <section className="border-b-2 border-[#0F2544] bg-[#F3F7FC] pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left 58% (7 of 12 cols) */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border border-[#134E9B] bg-[#FFFFFF] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#134E9B]">
                ENGINEERING ENTRANCE • JEE MAIN • JEE ADVANCED • BITSAT
              </div>

              <h1 className="mt-5 text-3xl font-black tracking-tight text-[#0F2544] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                Precision CBT Simulation for{" "}
                <span className="text-[#134E9B]">Engineering Entrance</span>{" "}
                Examinations.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed font-medium text-[#0F2544]/80 sm:text-lg">
                Dedicated online test series platform engineered for Physics,
                Chemistry, and Mathematics mastery. Practice NTA-calibrated
                Single-Correct MCQs, Numerical Value problems, chapter-wise
                drills, and full-length mock examinations with post-test error
                telemetry.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#134E9B] bg-[#134E9B] px-6 py-3.5 text-sm font-bold text-[#FFFFFF] transition-colors hover:border-[#0F2544] hover:bg-[#0F2544] cursor-pointer"
                >
                  Explore Engineering Series
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("exam-matrix")}
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#0F2544] bg-[#FFFFFF] px-6 py-3.5 text-sm font-bold text-[#0F2544] transition-colors hover:border-[#134E9B] hover:text-[#134E9B] cursor-pointer"
                >
                  Inspect Exam Matrix
                </button>
              </div>

              {/* Technical Spec Strip */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#D4E1F1] pt-6 sm:grid-cols-3">
                <div className="border border-[#D4E1F1] bg-[#FFFFFF] p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#134E9B]">
                    INTERFACE MODE
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-[#0F2544]">
                    NTA CBT Palette &amp; Virtual Keypad
                  </p>
                </div>
                <div className="border border-[#D4E1F1] bg-[#FFFFFF] p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#134E9B]">
                    SYLLABUS ARCHITECTURE
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-[#0F2544]">
                    Class 11 &amp; 12 PCM Chapter Drills
                  </p>
                </div>
                <div className="border border-[#D4E1F1] bg-[#FFFFFF] p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#134E9B]">
                    TELEMETRY OUTPUT
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-[#0F2544]">
                    Time-Sink &amp; Negative-Mark Control
                  </p>
                </div>
              </div>

              {/* Verified Sub-Route Quick Pills */}
              <div className="mt-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F2544]/70">
                  VERIFIED EXAMINATION TRACKS:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SUB_ROUTE_PILLS.map((pill) => (
                    <Link
                      key={pill.href}
                      href={pill.href}
                      className="inline-flex items-center gap-1.5 border border-[#D4E1F1] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs font-bold text-[#0F2544] transition-colors hover:border-[#134E9B] hover:bg-[#134E9B] hover:text-[#FFFFFF]"
                    >
                      <span>{pill.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 42% (5 of 12 cols) — Interactive CBT Technical Schematic Panel */}
            <div className="lg:col-span-5">
              <EngineeringCbtSchematicPanel />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2 — LIVE ENGINEERING TEST SERIES CATALOG (id="catalog")   */}
      {/* ================================================================= */}
      <section
        id="catalog"
        className="scroll-mt-20 border-b border-[#D4E1F1] bg-[#FFFFFF] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0F2544] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#134E9B]">
                SECTION 02 // LIVE SERIES CATALOG
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0F2544] sm:text-4xl">
                Engineering Entrance Test Series Packages
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm font-medium text-[#0F2544]/75">
              Verified pricing, validity, and linked test schedules synced
              directly from the ExamBoost catalog with server-verified Razorpay
              enrollment.
            </p>
          </div>

          {checkout.catalogError && (
            <div className="mt-6 border border-[#0F2544] bg-[#F3F7FC] px-4 py-3 font-mono text-xs font-semibold text-[#0F2544]">
              Catalog Sync Notice: {checkout.catalogError}
            </div>
          )}

          {checkout.products.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {checkout.products.map((product, idx) => {
                const owned = checkout.isOwned(product.id);
                const indexLabel = String(idx + 1).padStart(2, "0");
                const hasValidPrice =
                  Number.isFinite(product.sellingPrice) &&
                  product.sellingPrice > 0;

                return (
                  <div
                    key={product.id}
                    className="flex h-full flex-col justify-between border-2 border-[#0F2544] bg-[#FFFFFF] p-6 shadow-xs transition-colors hover:border-[#134E9B]"
                  >
                    <div>
                      {/* Top Index & Tier Bar */}
                      <div className="flex items-center justify-between gap-2 border-b border-[#D4E1F1] pb-3.5">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-7 w-8 items-center justify-center bg-[#0F2544] font-mono text-xs font-bold text-[#FFFFFF]">
                            {indexLabel}
                          </span>
                          <span className="border border-[#D4E1F1] bg-[#F3F7FC] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#134E9B]">
                            {product.planTier || product.exam || "ENGINEERING CBT"}
                          </span>
                        </div>

                        {owned && (
                          <span className="inline-flex items-center gap-1 border border-[#134E9B] bg-[#F3F7FC] px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#134E9B]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Enrolled
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 text-xl font-black tracking-tight text-[#0F2544]">
                        {product.title}
                      </h3>

                      {product.description && (
                        <p className="mt-2 text-sm leading-relaxed text-[#0F2544]/75">
                          {product.description}
                        </p>
                      )}

                      {/* Verified Database Price & Meta */}
                      <div className="mt-5 border-y border-[#D4E1F1] bg-[#F3F7FC] p-4">
                        {hasValidPrice ? (
                          <div>
                            <div className="flex flex-wrap items-baseline gap-2.5">
                              <span className="font-mono text-3xl font-black text-[#0F2544]">
                                {formatINR(product.sellingPrice)}
                              </span>
                              {product.originalPrice &&
                                product.originalPrice > product.sellingPrice && (
                                  <span className="font-mono text-sm font-semibold text-[#0F2544]/50 line-through">
                                    {formatINR(product.originalPrice)}
                                  </span>
                                )}
                              {product.discountPercent &&
                                product.discountPercent > 0 && (
                                  <span className="bg-[#134E9B] px-2 py-0.5 font-mono text-[10px] font-bold text-[#FFFFFF]">
                                    {product.discountPercent}% OFF
                                  </span>
                                )}
                            </div>

                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] font-semibold text-[#0F2544]/80">
                              {product.validity && (
                                <span>Validity: {product.validity}</span>
                              )}
                              {product.totalTests > 0 && (
                                <span>Linked Tests: {product.totalTests}</span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <p className="font-mono text-xs font-bold text-[#0F2544]">
                            Pricing sync pending in active catalog
                          </p>
                        )}
                      </div>

                      {/* Feature List */}
                      {product.features && product.features.length > 0 && (
                        <ul className="mt-5 space-y-2.5">
                          {product.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#0F2544]"
                            >
                              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center bg-[#134E9B] text-[#FFFFFF]">
                                <Check className="h-3 w-3" />
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Card Actions */}
                    <div className="mt-6 flex flex-col gap-2.5 pt-2">
                      {owned ? (
                        <Link
                          href="/dashboard?tab=test-series"
                          className="inline-flex w-full items-center justify-center gap-2 bg-[#0F2544] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#134E9B]"
                        >
                          Open in Dashboard
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled={!hasValidPrice}
                          onClick={() => checkout.handleBuyNow(product)}
                          className="inline-flex w-full items-center justify-center gap-2 bg-[#134E9B] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#0F2544] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                        >
                          Buy Now
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => checkout.setDetailProduct(product)}
                        className="inline-flex w-full items-center justify-center border border-[#0F2544] bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F2544] transition-colors hover:bg-[#F3F7FC] cursor-pointer"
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
              <div className="mb-6 border border-[#134E9B] bg-[#F3F7FC] p-4 sm:p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#134E9B]">
                      LIVE CATALOG SYNCHRONIZATION
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0F2544]">
                      Package pricing and release schedules sync directly from
                      the live ExamBoost catalog without placeholder prices.
                      Explore structured Engineering series blueprints below or
                      open an exam track directly.
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Link
                      href="/exams"
                      className="inline-flex items-center gap-1.5 border border-[#0F2544] bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#0F2544] hover:bg-[#0F2544] hover:text-[#FFFFFF]"
                    >
                      Explore All Exams
                    </Link>
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-1.5 bg-[#134E9B] px-4 py-2 text-xs font-bold text-[#FFFFFF] hover:bg-[#0F2544]"
                    >
                      Open Student Dashboard
                    </Link>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {FALLBACK_PACKAGE_BLUEPRINTS.map((bp) => (
                  <div
                    key={bp.index}
                    className="flex h-full flex-col justify-between border-2 border-[#0F2544] bg-[#FFFFFF] p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#D4E1F1] pb-3.5">
                        <span className="inline-flex h-7 w-8 items-center justify-center bg-[#0F2544] font-mono text-xs font-bold text-[#FFFFFF]">
                          {bp.index}
                        </span>
                        <span className="border border-[#D4E1F1] bg-[#F3F7FC] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#134E9B]">
                          {bp.track}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-black text-[#0F2544]">
                        {bp.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#0F2544]/75">
                        {bp.positioning}
                      </p>

                      <div className="mt-5 border-y border-[#D4E1F1] bg-[#F3F7FC] px-3.5 py-3 font-mono text-[11px] font-semibold text-[#0F2544]">
                        Pricing &amp; active schedules sync from live ExamBoost
                        catalog
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {bp.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#0F2544]"
                          >
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center bg-[#134E9B] text-[#FFFFFF]">
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-col gap-2">
                      <Link
                        href={bp.href}
                        className="inline-flex w-full items-center justify-center gap-2 bg-[#134E9B] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#0F2544]"
                      >
                        {bp.ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/dashboard"
                        className="inline-flex w-full items-center justify-center border border-[#0F2544] bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0F2544] transition-colors hover:bg-[#F3F7FC]"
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
      {/* SECTION 3 — ENGINEERING EXAMINATION MATRIX (id="exam-matrix")     */}
      {/* ================================================================= */}
      <section
        id="exam-matrix"
        className="scroll-mt-20 border-b border-[#D4E1F1] bg-[#F3F7FC] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0F2544] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#134E9B]">
                SECTION 03 // EXAMINATION SPECIFICATION MATRIX
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0F2544] sm:text-4xl">
                Structured Engineering Entrance Sub-Route Hub
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm font-medium text-[#0F2544]/75">
              Compare paper modes, marking schemes, and CBT focus across all six
              dedicated engineering examination tracks.
            </p>
          </div>

          {/* Desktop Specification Matrix Table */}
          <div className="mt-8 overflow-x-auto border-2 border-[#0F2544] bg-[#FFFFFF]">
            <table className="w-full min-w-[880px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#0F2544] bg-[#0F2544] font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF]">
                  <th className="px-4 py-3.5">Code</th>
                  <th className="px-4 py-3.5">Examination Track</th>
                  <th className="px-4 py-3.5">Paper Architecture</th>
                  <th className="px-4 py-3.5">Marking Protocol</th>
                  <th className="px-4 py-3.5">Test Series Calibration</th>
                  <th className="px-4 py-3.5 text-right">Sub-Route</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D4E1F1] text-xs sm:text-sm">
                {EXAM_MATRIX_ROWS.map((row) => (
                  <tr
                    key={row.code}
                    className="transition-colors hover:bg-[#F3F7FC]"
                  >
                    <td className="px-4 py-4 font-mono text-xs font-bold text-[#134E9B]">
                      {row.code}
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-extrabold text-[#0F2544]">{row.exam}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#0F2544]/70">
                        {row.conductingBody}
                      </p>
                    </td>
                    <td className="max-w-[240px] px-4 py-4 text-xs font-medium text-[#0F2544]/85">
                      {row.structure}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs font-bold text-[#0F2544]">
                      {row.marking}
                    </td>
                    <td className="max-w-[250px] px-4 py-4 text-xs font-medium text-[#0F2544]/80">
                      {row.focus}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Link
                        href={row.href}
                        className="inline-flex items-center gap-1.5 border border-[#134E9B] bg-[#134E9B] px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:border-[#0F2544] hover:bg-[#0F2544]"
                      >
                        Open Hub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4 — INTERACTIVE PCM SYLLABUS & CHAPTER WORKBENCH          */}
      {/* ================================================================= */}
      <section className="border-b border-[#D4E1F1] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0F2544] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#134E9B]">
                SECTION 04 // PCM SYLLABUS WORKBENCH
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0F2544] sm:text-4xl">
                Class 11 &amp; Class 12 Chapter Cluster Architecture
              </h2>
            </div>

            {/* Discipline Tabs */}
            <div className="inline-grid grid-cols-3 border-2 border-[#0F2544] bg-[#F3F7FC]">
              {(["Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setActiveSubject(sub)}
                  className={`border-r last:border-r-0 border-[#0F2544] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    activeSubject === sub
                      ? "bg-[#134E9B] text-[#FFFFFF]"
                      : "bg-[#F3F7FC] text-[#0F2544] hover:bg-[#FFFFFF]"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          {/* Active Discipline Overview Strip */}
          <div className="mt-8 border border-[#D4E1F1] bg-[#F3F7FC] p-5">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#134E9B]">
                  {workbenchData.code}
                </span>
                <h3 className="mt-1 text-xl font-black text-[#0F2544]">
                  {activeSubject} Syllabus Coverage &amp; Assessment Modes
                </h3>
              </div>
              <p className="max-w-2xl text-xs sm:text-sm font-medium text-[#0F2544]/80">
                {workbenchData.overview}
              </p>
            </div>
          </div>

          {/* Class 11 vs Class 12 Clusters */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border-2 border-[#0F2544] bg-[#FFFFFF] p-6">
              <div className="flex items-center justify-between border-b border-[#D4E1F1] pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#134E9B]">
                  FOUNDATION CORE // CLASS 11 CLUSTERS
                </span>
                <BookOpen className="h-4 w-4 text-[#0F2544]" />
              </div>
              <div className="mt-4 space-y-3">
                {workbenchData.class11Clusters.map((item, idx) => (
                  <div
                    key={item.unit}
                    className="border border-[#D4E1F1] bg-[#F3F7FC] p-3.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-extrabold text-[#0F2544]">
                        {item.unit}
                      </p>
                      <span className="font-mono text-[10px] font-bold text-[#134E9B]">
                        11.{idx + 1}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#0F2544]/75">
                      {item.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-2 border-[#0F2544] bg-[#FFFFFF] p-6">
              <div className="flex items-center justify-between border-b border-[#D4E1F1] pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#134E9B]">
                  ADVANCED CORE // CLASS 12 CLUSTERS
                </span>
                <Layers className="h-4 w-4 text-[#0F2544]" />
              </div>
              <div className="mt-4 space-y-3">
                {workbenchData.class12Clusters.map((item, idx) => (
                  <div
                    key={item.unit}
                    className="border border-[#D4E1F1] bg-[#F3F7FC] p-3.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-extrabold text-[#0F2544]">
                        {item.unit}
                      </p>
                      <span className="font-mono text-[10px] font-bold text-[#134E9B]">
                        12.{idx + 1}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#0F2544]/75">
                      {item.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Test Formats Strip */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {workbenchData.testFormats.map((tf, idx) => (
              <div
                key={tf.format}
                className="border border-[#0F2544] bg-[#0F2544] p-5 text-[#FFFFFF]"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#D4E1F1]">
                  FORMAT 0{idx + 1}
                </p>
                <h4 className="mt-1.5 text-base font-black text-[#FFFFFF]">
                  {tf.format}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#F3F7FC]/85">
                  {tf.spec}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 5 — CUSTOM PRACTICE TEST CONFIGURATOR PREVIEW             */}
      {/* ================================================================= */}
      <section className="border-b border-[#D4E1F1] bg-[#F3F7FC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b-2 border-[#0F2544] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#134E9B]">
                SECTION 05 // ON-DEMAND CBT SESSION BUILDER
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0F2544] sm:text-4xl">
                Custom JEE Practice Test Configurator
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm font-medium text-[#0F2544]/75">
              Preview how ExamBoost structures targeted chapter drills by
              combining specific PCM units, difficulty tiers, and question
              volumes.
            </p>
          </div>

          <EngineeringCustomTestConfigurator />
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 6 — POST-TEST TELEMETRY & NEGATIVE-MARKING CONTROL        */}
      {/* ================================================================= */}
      <section className="border-b border-[#D4E1F1] bg-[#FFFFFF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0F2544] pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#134E9B]">
                SECTION 06 // POST-TEST DIAGNOSTIC TELEMETRY
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0F2544] sm:text-4xl">
                Time Allocation &amp; Negative-Marking Control
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm font-medium text-[#0F2544]/75">
              Every submitted CBT mock breaks down per-subject time expenditure,
              numerical value precision, and negative-mark leakage so you fix
              exact score leaks.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Telemetry Schematic (7 cols) */}
            <div className="border-2 border-[#0F2544] bg-[#F3F7FC] p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4E1F1] pb-4">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#134E9B]">
                    SAMPLE CBT TELEMETRY // 180-MINUTE PACING MODEL
                  </span>
                  <h3 className="mt-1 text-lg font-black text-[#0F2544]">
                    Subject Time Budget vs Attempt Efficiency
                  </h3>
                </div>
                <span className="border border-[#0F2544] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[10px] font-bold text-[#0F2544]">
                  DIAGNOSTIC VIEW
                </span>
              </div>

              {/* Solid Segmented 180-Min Bar */}
              <div className="mt-5">
                <div className="flex items-center justify-between font-mono text-xs font-bold text-[#0F2544]">
                  <span>180-MINUTE FULL-LENGTH WINDOW SPLIT</span>
                  <span>40M CHM • 62M PHY • 78M MTH</span>
                </div>
                <div className="mt-2 flex h-7 w-full border border-[#0F2544] bg-[#FFFFFF]">
                  <div
                    style={{ width: "22%" }}
                    className="flex items-center justify-center bg-[#134E9B] font-mono text-[10px] font-bold text-[#FFFFFF]"
                  >
                    CHM 22%
                  </div>
                  <div
                    style={{ width: "35%" }}
                    className="flex items-center justify-center border-x border-[#FFFFFF] bg-[#0F2544] font-mono text-[10px] font-bold text-[#FFFFFF]"
                  >
                    PHY 35%
                  </div>
                  <div
                    style={{ width: "43%" }}
                    className="flex items-center justify-center bg-[#D4E1F1] font-mono text-[10px] font-bold text-[#0F2544]"
                  >
                    MTH 43%
                  </div>
                </div>
              </div>

              {/* Subject Breakdown Rows */}
              <div className="mt-6 space-y-4">
                {[
                  {
                    subject: "Chemistry (High-Speed Anchor)",
                    targetWindow: "38–45 mins target",
                    barWidth: "84%",
                    metric: "High NCERT recall efficiency",
                  },
                  {
                    subject: "Physics (Derivation & Numericals)",
                    targetWindow: "55–65 mins target",
                    barWidth: "74%",
                    metric: "Balanced Section A & Section B accuracy",
                  },
                  {
                    subject: "Mathematics (Time-Sink Guardrail)",
                    targetWindow: "70–80 mins cap",
                    barWidth: "66%",
                    metric: "Flags >4.5 min unyielding calculus attempts",
                  },
                ].map((row) => (
                  <div
                    key={row.subject}
                    className="border border-[#D4E1F1] bg-[#FFFFFF] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-extrabold text-[#0F2544]">
                        {row.subject}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[#134E9B]">
                        {row.targetWindow}
                      </span>
                    </div>
                    <div className="mt-2.5 h-2.5 w-full border border-[#D4E1F1] bg-[#F3F7FC]">
                      <div
                        style={{ width: row.barWidth }}
                        className="h-full bg-[#134E9B]"
                      />
                    </div>
                    <p className="mt-2 font-mono text-[11px] text-[#0F2544]/75">
                      {row.metric}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Error Taxonomy & Numerical Section Control (5 cols) */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="border-2 border-[#0F2544] bg-[#FFFFFF] p-6">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center bg-[#134E9B] text-[#FFFFFF]">
                    <Gauge className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#134E9B]">
                      NEGATIVE-MARKING AUDIT
                    </p>
                    <h3 className="text-base font-black text-[#0F2544]">
                      Calculation Error vs Concept Gap Tagging
                    </h3>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    {
                      tag: "CALCULATION / SIGN DRIFT",
                      desc: "Identifies rapid attempts where formula choice was right but factor-of-2, unit conversion, or rounding cost -1.",
                      icon: Target,
                    },
                    {
                      tag: "CONCEPTUAL PREREQUISITE GAP",
                      desc: "Maps unattempted or missed problems back to exact Class 11/12 chapters for immediate custom drill regeneration.",
                      icon: FileCheck2,
                    },
                    {
                      tag: "NUMERICAL SECTION PRECISION",
                      desc: "Tracks integer & decimal-entry accuracy separately from 4-option MCQs where elimination cannot be used.",
                      icon: BarChart3,
                    },
                  ].map(({ tag, desc, icon: Icon }) => (
                    <div
                      key={tag}
                      className="border border-[#D4E1F1] bg-[#F3F7FC] p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-[#134E9B]" />
                        <span className="font-mono text-[11px] font-bold text-[#0F2544]">
                          {tag}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#0F2544]/80">
                        {desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-2 border-[#0F2544] bg-[#0F2544] p-5 text-[#FFFFFF]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#D4E1F1]">
                    WRITTEN ANALYTICAL SOLUTIONS
                  </span>
                  <ShieldCheck className="h-4 w-4 text-[#D4E1F1]" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#F3F7FC]/90">
                  Every test includes clean step-by-step written derivations,
                  reaction pathways, and mathematical shortcuts immediately upon
                  submission inside the test review ledger.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 7 — ENGINEERING FAQ ACCORDION + SOLID #0F2544 ACTION STRIP*/}
      {/* ================================================================= */}
      <section className="bg-[#F3F7FC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* FAQ Block */}
          <div className="mx-auto max-w-4xl">
            <div className="border-b-2 border-[#0F2544] pb-5">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#134E9B]">
                SECTION 07 // TECHNICAL SPECIFICATIONS &amp; FAQ
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-[#0F2544] sm:text-4xl">
                Engineering Entrance Test Series FAQs
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="border-2 border-[#0F2544] bg-[#FFFFFF]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-3 text-sm sm:text-base font-extrabold text-[#0F2544]">
                        <span className="font-mono text-xs font-bold text-[#134E9B]">
                          Q{String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{faq.q}</span>
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center border border-[#0F2544] transition-transform ${
                          isOpen
                            ? "rotate-180 bg-[#134E9B] text-[#FFFFFF]"
                            : "bg-[#F3F7FC] text-[#0F2544]"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#D4E1F1] bg-[#F3F7FC] px-5 py-4 text-xs sm:text-sm leading-relaxed font-medium text-[#0F2544]/85">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Solid #0F2544 Final Action Strip (Inside Section 7) */}
          <div className="mt-14 border-2 border-[#0F2544] bg-[#0F2544] p-7 sm:p-10 text-[#FFFFFF]">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#D4E1F1]">
                  READY FOR CBT EXECUTION // EXAMBOOST ENGINEERING
                </p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#FFFFFF] sm:text-3xl">
                  Start Practicing Under Real Engineering CBT Conditions.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F3F7FC]/85">
                  Select an active JEE Main, JEE Advanced, or BITSAT test series
                  package above, or jump straight into your Student Dashboard to
                  launch chapter drills and full-length mock simulators.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => checkout.scrollToSection("catalog")}
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#134E9B] bg-[#134E9B] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0F2544] cursor-pointer"
                >
                  Browse Engineering Packages
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#D4E1F1] bg-transparent px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#0F2544]"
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
