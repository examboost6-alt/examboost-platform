"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  FileText,
  GraduationCap,
  Languages,
  Layers,
  Scale,
  SplitSquareVertical,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  formatINR,
  useCategoryCatalogCheckout,
} from "@/app/exams/components/useCategoryCatalogCheckout";

interface TeachingClientProps {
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
      ? `${countCandidate} Practice Papers`
      : null;

  const validityLabel =
    typeof raw.validityLabel === "string" && raw.validityLabel.trim().length > 0
      ? raw.validityLabel.trim()
      : typeof raw.validity === "string" && raw.validity.trim().length > 0
      ? raw.validity.trim()
      : typeof raw.validityDays === "number" && raw.validityDays > 0
      ? `${raw.validityDays} Days Validity`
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

const TEACHING_EXAM_GRID = [
  {
    index: "01",
    title: "CTET Paper-I Primary Stage",
    stageBadge: "Classes I to V Eligibility",
    description:
      "Structured 150-question assessment across five equal 30-mark divisions balancing foundational NCERT concepts with primary-stage classroom pedagogy.",
    tags: [
      "CDP (30 Marks)",
      "Language I & II (60 Marks)",
      "Mathematics (30 Marks)",
      "EVS (30 Marks)",
      "Zero Negative Marking",
    ],
  },
  {
    index: "02",
    title: "CTET Paper-II Elementary Stage",
    stageBadge: "Classes VI to VIII Eligibility",
    description:
      "Stream-specific middle-school eligibility mock papers featuring dedicated 60-question specialization blocks in either Mathematics & Science or Social Studies.",
    tags: [
      "CDP Upper Primary",
      "Language I & II",
      "Maths & Science (60 Qs)",
      "Social Studies (60 Qs)",
      "NCERT VI–VIII Depth",
    ],
  },
  {
    index: "03",
    title: "DSSSB PRT / TGT / PGT",
    stageBadge: "Direct Teacher Recruitment CBT",
    description:
      "High-velocity 200-question, 120-minute CBT simulations enforcing strict 0.25 negative marking and sequential 20-question mini-section lock discipline.",
    tags: [
      "Part-A General (100 Qs)",
      "Part-B Subject/Pedagogy",
      "0.25 Negative Penalty",
      "Sectional Lock Pacing",
    ],
  },
  {
    index: "04",
    title: "KVS & State TET Examinations",
    stageBadge: "Central & State Recruitment / TET",
    description:
      "Covers NEP 2020 Perspectives on Education and Leadership for KVS alongside curriculum-aligned practice structures for UPTET, REET, MPTET, and Bihar TET.",
    tags: [
      "Perspectives on Education",
      "NEP 2020 & NCF-SE",
      "Inclusive Classroom",
      "Bilingual Hindi/English",
    ],
  },
];

const TEACHING_BLUEPRINTS = [
  {
    code: "PED-CTET-DUAL",
    title: "CTET Paper-I & Paper-II Bilingual Series Blueprint",
    stage: "Primary (I–V) + Elementary (VI–VIII)",
    summary:
      "Designed around official 150-minute Paper-I and stream-divided Paper-II architectures with separate NCERT content and subject-pedagogy tagging.",
    highlights: [
      "Full 150-question Paper-I & Paper-II (Maths-Science / Social Science) papers",
      "Assertion-Reason classroom scenario items aligned with NCF & NEP 2020",
      "Bilingual English and Devanagari Hindi view with theory-linked written keys",
    ],
  },
  {
    code: "PED-DSSSB-REC",
    title: "DSSSB PRT & TGT Recruitment Speed Blueprint",
    stage: "Part-A Aptitude + Part-B Methodology / Domain",
    summary:
      "Trains rapid 36-second-per-question decision discipline under 0.25 negative marking and irreversible sub-section submission locks.",
    highlights: [
      "200-question 120-minute composite recruitment CBT simulations",
      "Isolated Part-A speed drills across Reasoning, Arith, Hindi, English & GA",
      "Part-B educational psychology, teaching methodology & subject mastery sets",
    ],
  },
  {
    code: "PED-KVS-STET",
    title: "KVS & State TET Comprehensive Pedagogy Blueprint",
    stage: "Leadership Perspectives + State Curriculum Core",
    summary:
      "Focuses on competency-based learner leadership, school organization, FLN/NIPUN Bharat frameworks, and state-board environmental & language syllabi.",
    highlights: [
      "Understanding the Learner, Teaching-Learning & Creating Conducive Environment",
      "RPwD Act, Inclusive Education, and School Leadership scenario banks",
      "Detailed written psychological theory attributions for every explanation",
    ],
  },
];

type PaperExplorerKey = "paper1" | "paper2_ms" | "paper2_sst" | "prt_tgt";

const PAPER_EXPLORER_DATA: Record<
  PaperExplorerKey,
  {
    badge: string;
    heading: string;
    targetClasses: string;
    scoringRule: string;
    overview: string;
    modules: {
      sectionName: string;
      allocation: string;
      contentShare: string;
      pedagogyShare: string;
      focusTopics: string;
    }[];
  }
> = {
  paper1: {
    badge: "CTET / STATE TET • PAPER-I",
    heading: "Paper-I Foundation — Primary Stage (Classes I–V)",
    targetClasses: "Age Group 6–11 Years • 5 Equal 30-Question Blocks",
    scoringRule: "150 Questions • 150 Minutes • Zero Negative Marking",
    overview:
      "Every 30-question subject block in Paper-I splits almost evenly between primary-level conceptual items and pedagogical issues such as student error diagnosis, concrete-to-abstract TLM usage, and thematic EVS integration.",
    modules: [
      {
        sectionName: "I. Child Development & Pedagogy (CDP)",
        allocation: "30 Qs",
        contentShare: "Developmental Psychology (15 Qs)",
        pedagogyShare: "Inclusive & Learning Pedagogy (15 Qs)",
        focusTopics:
          "Piaget, Vygotsky, Kohlberg, socialization, inclusive needs (5 Qs), and progressive child-centered education.",
      },
      {
        sectionName: "II & III. Language-I & Language-II",
        allocation: "30 + 30 Qs",
        contentShare: "Unseen Prose / Poem Passages (15+15)",
        pedagogyShare: "Language Acquisition & Skills (15+15)",
        focusTopics:
          "Chomsky LAD, multilingualism as a classroom resource, BICS vs CALP, remedial language diagnosis.",
      },
      {
        sectionName: "IV. Primary Mathematics",
        allocation: "30 Qs",
        contentShare: "Numbers, Measurement & Shapes (15 Qs)",
        pedagogyShare: "Van Hiele, ELPS & Error Analysis (15 Qs)",
        focusTopics:
          "Spatial reasoning, fractions/patterns, nature of mathematical thinking, formal vs informal algorithms.",
      },
      {
        sectionName: "V. Environmental Studies (EVS)",
        allocation: "30 Qs",
        contentShare: "6 NCF EVS Themes & NCERT III–V (15 Qs)",
        pedagogyShare: "Integrated Inquiry & Field Observation (15 Qs)",
        focusTopics:
          "Family & Friends, Shelter, Water, Travel, Things We Make & Do, process skills, and anecdotal records.",
      },
    ],
  },
  paper2_ms: {
    badge: "CTET / STATE TET • PAPER-II (SCIENCE STREAM)",
    heading: "Paper-II — Mathematics & Science (Classes VI–VIII)",
    targetClasses: "Age Group 11–14 Years • 60-Question Stem Core",
    scoringRule: "150 Questions • 150 Minutes • Zero Negative Marking",
    overview:
      "Combines upper-primary adolescent CDP and two compulsory language blocks with a rigorous 60-question Mathematics & Science specialization anchored in NCERT Classes VI–VIII textbooks and scientific inquiry pedagogy.",
    modules: [
      {
        sectionName: "I. Upper-Primary CDP",
        allocation: "30 Qs",
        contentShare: "Adolescent Cognition & Identity (15 Qs)",
        pedagogyShare: "Constructivist Assessment & Inclusion (15 Qs)",
        focusTopics:
          "Formal operational transition, alternative conceptions in learners, Intrinsic motivation, NEP 2020 assessment.",
      },
      {
        sectionName: "II & III. Language-I & Language-II",
        allocation: "30 + 30 Qs",
        contentShare: "Literary, Discursive & Poem Comprehension",
        pedagogyShare: "Communicative Pedagogy & Grammar in Context",
        focusTopics:
          "Top-down vs bottom-up reading, portfolio evaluation, and diagnostic feedback across Hindi/English.",
      },
      {
        sectionName: "IV-A. Mathematics (Elementary)",
        allocation: "30 Qs",
        contentShare: "Number System, Algebra, Geometry, Mensuration (20 Qs)",
        pedagogyShare: "Deductive Reasoning & Curriculum Place (10 Qs)",
        focusTopics:
          "Algebraic identities, data handling, properties of triangles/quadrilaterals, community mathematics.",
      },
      {
        sectionName: "IV-B. Science (Elementary)",
        allocation: "30 Qs",
        contentShare: "Food, Materials, Living World, Motion & Natural Phenomena (20 Qs)",
        pedagogyShare: "Scientific Temper, Process Skills & Remedial Inquiry (10 Qs)",
        focusTopics:
          "NCERT experiment observations, cognitive validity of science curriculum, open-ended vs convergent questions.",
      },
    ],
  },
  paper2_sst: {
    badge: "CTET / STATE TET • PAPER-II (HUMANITIES STREAM)",
    heading: "Paper-II — Social Studies / Social Science (Classes VI–VIII)",
    targetClasses: "Age Group 11–14 Years • 60-Question Humanities Core",
    scoringRule: "150 Questions • 150 Minutes • Zero Negative Marking",
    overview:
      "Evaluates line-by-line command over NCERT Our Pasts (I–III), The Earth Our Habitat / Resources, and Social & Political Life alongside critical source-analysis pedagogy.",
    modules: [
      {
        sectionName: "I–III. Common Core (CDP + Lang I + Lang II)",
        allocation: "90 Qs",
        contentShare: "Developmental Theory & Unseen Texts (45 Qs)",
        pedagogyShare: "Classroom Inclusion & Language Pedagogy (45 Qs)",
        focusTopics:
          "Gender-bias deconstruction, socio-cultural scaffolding, and bilingual comprehension precision.",
      },
      {
        sectionName: "IV-A. History & Geography (NCERT VI–VIII)",
        allocation: "28–30 Qs",
        contentShare: "Chronology, Sources, Earth Systems & Resources",
        pedagogyShare: "Primary vs Secondary Historical Evidence",
        focusTopics:
          "Harappan to National Movement sources, latitudes/monsoons, agriculture, and human settlement patterns.",
      },
      {
        sectionName: "IV-B. Social & Political Life (Civics)",
        allocation: "10–12 Qs",
        contentShare: "Constitutional Values, Diversity, Judiciary & Livelihoods",
        pedagogyShare: "Democratic Classroom Dialogue",
        focusTopics:
          "Parliamentary accountability, marginalization, media literacy, and local self-government case studies.",
      },
      {
        sectionName: "IV-C. Pedagogical Issues in Social Science",
        allocation: "20 Qs",
        contentShare: "Epistemology of Social Sciences",
        pedagogyShare: "Project Work, Rubrics & Critical Thinking",
        focusTopics:
          "Distinguishing fact from opinion, map/timeline interpretation skills, and handling sensitive social themes.",
      },
    ],
  },
  prt_tgt: {
    badge: "DSSSB / KVS • RECRUITMENT TIER",
    heading: "PRT & TGT Direct Recruitment — Speed, Negative Penalty & Leadership",
    targetClasses: "Merit-Ranked Selection CBT • Part-A + Part-B Split",
    scoringRule: "DSSSB: 200 Qs / 120 Mins (-0.25) • KVS: 180 Qs / 180 Mins",
    overview:
      "Unlike qualifying TET exams, direct recruitment CBTs rank candidates on strict cutoffs where Part-A general speed and Part-B applied methodology carry equal decisive weight.",
    modules: [
      {
        sectionName: "DSSSB Part-A (5 Mini-Sections × 20 Qs)",
        allocation: "100 Qs",
        contentShare: "Reasoning, Arith/DI, General Awareness",
        pedagogyShare: "General English & General Hindi Comprehension",
        focusTopics:
          "Locked 20-question submission blocks requiring sub-35-second accuracy to preserve 65+ minutes for Part-B.",
      },
      {
        sectionName: "DSSSB Part-B (PRT Pedagogy / TGT Subject)",
        allocation: "100 Qs",
        contentShare: "NIOS / B.Ed. Educational Psychology & Subject Core",
        pedagogyShare: "Teaching Methodology, ICT & Curriculum Policies",
        focusTopics:
          "Learning theories, educational commissions, RTE 2009, NEP 2020, and graduation-aligned TGT subject depth.",
      },
      {
        sectionName: "KVS Perspectives on Education & Leadership",
        allocation: "40–60 Qs",
        contentShare: "Learner Development & School Organization",
        pedagogyShare: "Competency-Based Lesson Design & Mental Health",
        focusTopics:
          "School development plans, teacher as reflective practitioner, FLN, ECCE, and community partnership.",
      },
    ],
  },
};

const SCORE_BALANCE_AXES = [
  {
    category: "Constructivist Pedagogy (Piaget · Vygotsky · Bruner)",
    axisType: "Pedagogical Framework",
    barColor: "#A8482B",
    scorePercent: 84,
    diagnosticNote:
      "Strong distinction between Piagetian cognitive conflict and Vygotskian Zone of Proximal Development (ZPD).",
  },
  {
    category: "NCF / NEP 2020 Classroom Scenario Assertions",
    axisType: "Pedagogical Framework",
    barColor: "#A8482B",
    scorePercent: 68,
    diagnosticNote:
      "Moderate errors on Both (A) and (R) are true items involving formative vs summative rubric interpretation.",
  },
  {
    category: "NCERT Subject Content (Classes III–VIII Fact & Numericals)",
    axisType: "Subject Content",
    barColor: "#261B17",
    scorePercent: 88,
    diagnosticNote:
      "High recall across NCERT textbook boxes, map coordinates, and middle-school algebraic identities.",
  },
  {
    category: "Inclusive Education, RPwD Act & Remedial Diagnosis",
    axisType: "Pedagogical Framework",
    barColor: "#A8482B",
    scorePercent: 79,
    diagnosticNote:
      "Consistent accuracy on dyslexia/dyscalculia accommodations and differentiated learning pathways.",
  },
  {
    category: "Language-I & II Unseen Prose / Poetry Inference",
    axisType: "Subject Content",
    barColor: "#261B17",
    scorePercent: 74,
    diagnosticNote:
      "Time drift observed on dense Hindi literary verses; vocabulary-in-context accuracy remains stable.",
  },
];

const TEACHING_FAQS = [
  {
    q: "Can I toggle individual questions between English and Hindi during a mock test?",
    a: "Yes. Every Child Development & Pedagogy, Mathematics, EVS, Science, Social Studies, and General Awareness item supports instant switching between English and Devanagari Hindi inside the CBT runner, while Language-I and Language-II papers preserve their respective chosen language medium just like the official examination.",
  },
  {
    q: "Are Paper-II Mathematics & Science and Paper-II Social Studies separated properly?",
    a: "Yes. Paper-II test packages maintain distinct 60-question specialization streams so Science/Mathematics candidates and Humanities/Social Studies candidates practice strictly within their official 150-question paper blueprint.",
  },
  {
    q: "How does ExamBoost handle DSSSB negative marking and sectional lock rules?",
    a: "DSSSB mock papers enforce the official +1 / -0.25 marking formula inside a 120-minute countdown timer and simulate sequential block discipline so you build realistic pacing across Part-A General Aptitude and Part-B Subject/Methodology.",
  },
  {
    q: "What format are the CDP and Pedagogy solutions provided in?",
    a: "ExamBoost is a dedicated online test series platform. Every question includes a structured written explanation citing the relevant developmental theorist (such as Piaget, Vygotsky, Kohlberg, Chomsky, or Van Hiele), NCF/NEP 2020 principle, or NCERT textbook chapter reference.",
  },
  {
    q: "Where can I attempt my enrolled Teaching test series after checkout?",
    a: "Once payment is verified, your test series is immediately accessible in your Student Dashboard (/dashboard) with full CBT palette controls and Concept-vs-Pedagogy score breakdowns.",
  },
];

export default function TeachingClient({
  initialProducts,
  initialError = null,
}: TeachingClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "teaching",
    routePath: "/exams/teaching",
    accentColor: "#A8482B",
    initialProducts,
    initialError,
  });

  const [activePaperKey, setActivePaperKey] =
    useState<PaperExplorerKey>("paper1");
  const [specimenLang, setSpecimenLang] = useState<"bilingual" | "en" | "hi">(
    "bilingual"
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const currentPaper = PAPER_EXPLORER_DATA[activePaperKey];

  return (
    <div className="min-h-screen bg-[#FBF7F2] text-[#261B17] pt-20 font-sans antialiased selection:bg-[#A8482B] selection:text-[#FFFFFF]">
      {/* SECTION 1: WARM ACADEMIC EDITORIAL HERO */}
      <section className="bg-[#FBF7F2] border-b border-[#E8DACF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Typography */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#FFFFFF] border border-[#E8DACF] text-[#A8482B] text-xs font-bold tracking-wider uppercase">
                <span className="w-2 h-2 bg-[#A8482B] inline-block" />
                <span>
                  TEACHING ELIGIBILITY &amp; RECRUITMENT • CTET • DSSSB • KVS • STATE TET
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-serif font-bold tracking-tight text-[#261B17] leading-[1.14]">
                Paper-Organized Bilingual Test Series for{" "}
                <span className="text-[#A8482B]">Pedagogy &amp; Subject Mastery.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#5E4B43] leading-relaxed max-w-xl">
                Structured strictly around NCF and NEP 2020 classroom application.
                Practice full-length bilingual (English / हिन्दी) CBT papers across
                CTET Paper-I &amp; Paper-II, high-speed DSSSB PRT/TGT recruitment,
                KVS, and State TET curricula.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#A8482B] hover:bg-[#261B17] text-[#FFFFFF] text-sm font-semibold tracking-wide transition-colors"
                >
                  <span>Explore Teaching Series</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#paper-switcher"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FFFFFF] hover:bg-[#F3EAE0] text-[#261B17] border border-[#E8DACF] text-sm font-semibold tracking-wide transition-colors"
                >
                  <span>Paper I &amp; II Structure</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#E8DACF]">
                <div className="bg-[#FFFFFF] border border-[#E8DACF] p-3">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#7A655C]">
                    Medium Support
                  </div>
                  <div className="text-sm font-bold text-[#261B17] mt-0.5">
                    English / हिन्दी CBT
                  </div>
                </div>
                <div className="bg-[#FFFFFF] border border-[#E8DACF] p-3">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#7A655C]">
                    Pedagogy Scope
                  </div>
                  <div className="text-sm font-bold text-[#261B17] mt-0.5">
                    NEP 2020 &amp; NCF
                  </div>
                </div>
                <div className="bg-[#FFFFFF] border border-[#E8DACF] p-3">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#7A655C]">
                    Score Audit
                  </div>
                  <div className="text-sm font-bold text-[#261B17] mt-0.5">
                    Concept vs CDP
                  </div>
                </div>
              </div>
            </div>

            {/* Right Framed Study Photograph + Paper-I & Paper-II Assessment Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#FFFFFF] border border-[#E8DACF] p-4 sm:p-5 space-y-4 shadow-xs">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                  <div className="sm:col-span-5 bg-[#FBF7F2] border border-[#E8DACF] flex flex-col justify-between overflow-hidden">
                    <div className="aspect-[4/4] sm:aspect-auto sm:h-full w-full overflow-hidden">
                      <img
                        src="/teaching_exam_aspirant.png"
                        alt="Teaching eligibility candidate reviewing Child Development and NCERT pedagogy notes"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="px-3 py-2.5 bg-[#261B17] text-[#FFFFFF] border-t border-[#E8DACF]">
                      <div className="text-[10px] uppercase tracking-widest text-[#E8DACF]">
                        BILINGUAL ASSESSMENT
                      </div>
                      <div className="text-xs font-semibold mt-0.5">
                        CDP &amp; NCERT Domain Papers
                      </div>
                    </div>
                  </div>

                  {/* Paper-I & Paper-II Assessment Card */}
                  <div className="sm:col-span-7 bg-[#FBF7F2] border border-[#E8DACF] p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-[#E8DACF] pb-2.5 mb-3">
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#A8482B]">
                            STAGE ARCHITECTURE CARD
                          </div>
                          <div className="text-sm font-serif font-bold text-[#261B17]">
                            Paper-I &amp; Paper-II Matrix
                          </div>
                        </div>
                        <span className="px-2 py-0.5 bg-[#261B17] text-[#FFFFFF] text-[10px] font-semibold uppercase">
                          150–200 QS
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <div className="p-2.5 bg-[#FFFFFF] border border-[#E8DACF]">
                          <div className="flex items-center justify-between text-xs font-bold text-[#261B17]">
                            <span>Paper-I (Classes I–V)</span>
                            <span className="text-[#A8482B]">150 Marks</span>
                          </div>
                          <div className="text-[11px] text-[#5E4B43] mt-0.5">
                            CDP · Lang I &amp; II · Primary Maths · EVS Themes
                          </div>
                        </div>

                        <div className="p-2.5 bg-[#FFFFFF] border border-[#E8DACF]">
                          <div className="flex items-center justify-between text-xs font-bold text-[#261B17]">
                            <span>Paper-II (Classes VI–VIII)</span>
                            <span className="text-[#A8482B]">60-Q Stream</span>
                          </div>
                          <div className="text-[11px] text-[#5E4B43] mt-0.5">
                            CDP · Lang I &amp; II · Maths &amp; Science OR Social Studies
                          </div>
                        </div>

                        <div className="p-2.5 bg-[#FFFFFF] border border-[#E8DACF]">
                          <div className="flex items-center justify-between text-xs font-bold text-[#261B17]">
                            <span>PRT / TGT Recruitment</span>
                            <span className="text-[#A8482B]">Merit CBT</span>
                          </div>
                          <div className="text-[11px] text-[#5E4B43] mt-0.5">
                            DSSSB (-0.25 Speed Lock) &amp; KVS Leadership Pedagogy
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-[#E8DACF] flex items-center justify-between text-[11px] font-semibold text-[#261B17]">
                      <span className="inline-flex items-center gap-1.5">
                        <Languages className="w-3.5 h-3.5 text-[#A8482B]" />
                        <span>Instant EN / हिं Toggle</span>
                      </span>
                      <span className="text-[#A8482B]">Theory-Cited Keys</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STRUCTURED EXAMINATION & PAPER ORGANIZATION GRID */}
      <section className="bg-[#FFFFFF] border-b border-[#E8DACF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
                EXAMINATION TAXONOMY
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#261B17] mt-1">
                Organized by Teaching Stage &amp; Recruitment Protocol
              </h2>
            </div>
            <Link
              href="/exams"
              className="text-xs font-bold text-[#A8482B] hover:text-[#261B17] underline underline-offset-4 self-start md:self-auto"
            >
              Browse All Exam Directories →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEACHING_EXAM_GRID.map((card) => (
              <div
                key={card.index}
                className="bg-[#FBF7F2] border border-[#E8DACF] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E8DACF]">
                    <span className="text-xs font-mono font-bold text-[#A8482B]">
                      PAPER TRACK {card.index}
                    </span>
                    <span className="px-2.5 py-0.5 bg-[#FFFFFF] border border-[#E8DACF] text-[11px] font-semibold text-[#261B17]">
                      {card.stageBadge}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-[#261B17] mt-4">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#5E4B43] mt-2 leading-relaxed">
                    {card.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-[#FFFFFF] border border-[#E8DACF] text-xs font-medium text-[#261B17]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8DACF] flex items-center justify-between text-xs font-bold">
                  <a
                    href="#paper-switcher"
                    className="text-[#5E4B43] hover:text-[#261B17]"
                  >
                    Inspect Mark Distribution →
                  </a>
                  <a
                    href="#catalog"
                    className="text-[#A8482B] hover:text-[#261B17]"
                  >
                    View Series in Catalog →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE TEACHING TEST SERIES CATALOG */}
      <section id="catalog" className="bg-[#FBF7F2] border-b border-[#E8DACF] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E8DACF]">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
                TEACHING TEST SERIES CATALOG
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#261B17] mt-1">
                Active Teaching Eligibility &amp; Recruitment Packages
              </h2>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FFFFFF] hover:bg-[#F3EAE0] text-[#261B17] border border-[#E8DACF] text-xs font-semibold transition-colors self-start md:self-auto"
            >
              <span>Go to Student Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {checkout.catalogError && (
            <div className="mt-6 p-4 bg-[#FFFFFF] border border-[#E8DACF] text-sm text-[#261B17]">
              <span className="font-bold text-[#A8482B] mr-2">
                CATALOG NOTICE:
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
                    className="bg-[#FFFFFF] border border-[#E8DACF] p-6 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E8DACF]">
                        <span className="px-2.5 py-1 bg-[#FBF7F2] border border-[#E8DACF] text-[11px] font-bold uppercase text-[#A8482B]">
                          {meta.badgeLabel || "BILINGUAL TEACHING SERIES"}
                        </span>
                        {owned && (
                          <span className="px-2.5 py-1 bg-[#261B17] text-[#FFFFFF] text-[11px] font-semibold uppercase">
                            OWNED
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-serif font-bold text-[#261B17] mt-4 leading-snug">
                        {product.title}
                      </h3>

                      {meta.subtitle && (
                        <p className="text-sm text-[#5E4B43] mt-2 leading-relaxed">
                          {meta.subtitle}
                        </p>
                      )}

                      {(meta.totalTestsLabel || meta.validityLabel) && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {meta.totalTestsLabel && (
                            <span className="px-2.5 py-1 bg-[#FBF7F2] border border-[#E8DACF] text-xs font-semibold text-[#261B17]">
                              {meta.totalTestsLabel}
                            </span>
                          )}
                          {meta.validityLabel && (
                            <span className="px-2.5 py-1 bg-[#FBF7F2] border border-[#E8DACF] text-xs text-[#5E4B43]">
                              {meta.validityLabel}
                            </span>
                          )}
                        </div>
                      )}

                      {meta.features.length > 0 && (
                        <ul className="mt-4 pt-4 border-t border-[#E8DACF] space-y-2">
                          {meta.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs text-[#5E4B43]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#A8482B] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E8DACF]">
                      <div className="flex items-baseline justify-between mb-4">
                        <div>
                          <div className="text-[11px] uppercase font-semibold text-[#7A655C]">
                            Enrollment Fee
                          </div>
                          <div className="flex items-baseline gap-2 mt-0.5">
                            <span className="text-2xl font-bold text-[#261B17]">
                              {product.sellingPrice > 0
                                ? formatINR(product.sellingPrice)
                                : "View Package"}
                            </span>
                            {meta.originalPrice && (
                              <span className="text-xs line-through text-[#7A655C]">
                                {formatINR(meta.originalPrice)}
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="text-xs font-bold text-[#A8482B] hover:text-[#261B17] underline underline-offset-4"
                        >
                          Paper Syllabus
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => checkout.setDetailProduct(product)}
                          className="px-3 py-2.5 bg-[#FBF7F2] hover:bg-[#F3EAE0] text-[#261B17] border border-[#E8DACF] text-xs font-semibold transition-colors"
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
                          className="px-3 py-2.5 bg-[#A8482B] hover:bg-[#261B17] text-[#FFFFFF] text-xs font-semibold transition-colors"
                        >
                          {owned ? "Open Dashboard" : "Enroll Series"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              <div className="p-4 bg-[#FFFFFF] border border-[#E8DACF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
                    CATALOG STATUS • STRUCTURED TEACHING SERIES BLUEPRINTS
                  </div>
                  <p className="text-sm text-[#5E4B43] mt-0.5">
                    No active Teaching exam batch is currently listed for live
                    checkout. Explore our structured Paper-I, Paper-II, and
                    PRT/TGT test series blueprints below or browse active packages
                    across ExamBoost.
                  </p>
                </div>
                <Link
                  href="/exams"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#A8482B] hover:bg-[#261B17] text-[#FFFFFF] text-xs font-semibold shrink-0 transition-colors"
                >
                  <span>Explore All Categories</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {TEACHING_BLUEPRINTS.map((bp) => (
                  <div
                    key={bp.code}
                    className="bg-[#FFFFFF] border border-[#E8DACF] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E8DACF]">
                        <span className="font-mono text-xs font-bold text-[#A8482B]">
                          {bp.code}
                        </span>
                        <span className="px-2 py-0.5 bg-[#FBF7F2] border border-[#E8DACF] text-[10px] font-semibold uppercase text-[#5E4B43]">
                          Series Blueprint
                        </span>
                      </div>

                      <h3 className="text-lg font-serif font-bold text-[#261B17] mt-4">
                        {bp.title}
                      </h3>
                      <div className="text-xs font-bold text-[#A8482B] mt-1.5">
                        {bp.stage}
                      </div>
                      <p className="text-sm text-[#5E4B43] mt-3 leading-relaxed">
                        {bp.summary}
                      </p>

                      <ul className="mt-4 pt-4 border-t border-[#E8DACF] space-y-2">
                        {bp.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-[#261B17]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#A8482B] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E8DACF] flex items-center justify-between gap-2">
                      <a
                        href="#paper-switcher"
                        className="text-xs font-bold text-[#A8482B] hover:text-[#261B17]"
                      >
                        Paper Distribution →
                      </a>
                      <Link
                        href="/dashboard"
                        className="px-3 py-2 bg-[#FBF7F2] hover:bg-[#F3EAE0] border border-[#E8DACF] text-xs font-semibold text-[#261B17] transition-colors"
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

      {/* SECTION 4: INTERACTIVE PAPER-I VS PAPER-II & SUBJECT PEDAGOGY EXPLORER */}
      <section id="paper-switcher" className="bg-[#FFFFFF] border-b border-[#E8DACF] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
              INTERACTIVE PAPER &amp; PEDAGOGY EXPLORER
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#261B17] mt-1">
              Content vs Subject-Pedagogy Distribution Across Papers
            </h2>
            <p className="text-sm sm:text-base text-[#5E4B43] mt-2">
              Toggle between primary eligibility, upper-primary streams, and
              recruitment CBTs to inspect how Child Development, Languages, and
              Domain Pedagogy questions are weighted.
            </p>
          </div>

          {/* Paper Switcher Buttons */}
          <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {(
              [
                ["paper1", "Paper-I Foundation"],
                ["paper2_ms", "Paper-II Maths & Science"],
                ["paper2_sst", "Paper-II Social Studies"],
                ["prt_tgt", "PRT/TGT Pedagogy"],
              ] as [PaperExplorerKey, string][]
            ).map(([key, label]) => {
              const selected = activePaperKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePaperKey(key)}
                  className={`text-left px-4 py-3.5 border text-xs sm:text-sm font-bold transition-colors ${
                    selected
                      ? "bg-[#A8482B] text-[#FFFFFF] border-[#A8482B]"
                      : "bg-[#FBF7F2] text-[#261B17] border-[#E8DACF] hover:bg-[#F3EAE0]"
                  }`}
                >
                  <div
                    className={`text-[10px] uppercase tracking-wider mb-0.5 ${
                      selected ? "text-[#FBF7F2]" : "text-[#A8482B]"
                    }`}
                  >
                    {PAPER_EXPLORER_DATA[key].badge}
                  </div>
                  <div>{label}</div>
                </button>
              );
            })}
          </div>

          {/* Active Paper Specification Sheet */}
          <div className="mt-6 bg-[#FBF7F2] border border-[#E8DACF] p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-5 border-b border-[#E8DACF]">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
                  {currentPaper.targetClasses}
                </div>
                <h3 className="text-xl font-serif font-bold text-[#261B17] mt-1">
                  {currentPaper.heading}
                </h3>
              </div>
              <span className="px-3 py-1.5 bg-[#FFFFFF] border border-[#E8DACF] text-xs font-bold text-[#261B17] self-start lg:self-auto">
                {currentPaper.scoringRule}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[#5E4B43] mt-5 leading-relaxed">
              {currentPaper.overview}
            </p>

            <div className="mt-6 bg-[#FFFFFF] border border-[#E8DACF] overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-[#261B17] text-[#FFFFFF] text-xs uppercase tracking-wider">
                    <th className="py-3 px-4 border-r border-[#43322C] w-[24%]">
                      Paper Division
                    </th>
                    <th className="py-3 px-4 border-r border-[#43322C] w-[10%]">
                      Weight
                    </th>
                    <th className="py-3 px-4 border-r border-[#43322C] w-[22%]">
                      Subject Content Axis
                    </th>
                    <th className="py-3 px-4 border-r border-[#43322C] w-[22%]">
                      Pedagogical Issues Axis
                    </th>
                    <th className="py-3 px-4 w-[22%]">
                      Core Syllabus Anchors
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8DACF] text-xs sm:text-sm">
                  {currentPaper.modules.map((mod, idx) => (
                    <tr
                      key={mod.sectionName}
                      className={idx % 2 === 0 ? "bg-[#FFFFFF]" : "bg-[#FBF7F2]"}
                    >
                      <td className="py-3.5 px-4 border-r border-[#E8DACF] font-bold text-[#261B17] align-top">
                        {mod.sectionName}
                      </td>
                      <td className="py-3.5 px-4 border-r border-[#E8DACF] font-mono font-bold text-[#A8482B] align-top">
                        {mod.allocation}
                      </td>
                      <td className="py-3.5 px-4 border-r border-[#E8DACF] text-[#261B17] align-top">
                        {mod.contentShare}
                      </td>
                      <td className="py-3.5 px-4 border-r border-[#E8DACF] text-[#A8482B] font-medium align-top">
                        {mod.pedagogyShare}
                      </td>
                      <td className="py-3.5 px-4 text-[#5E4B43] text-xs leading-relaxed align-top">
                        {mod.focusTopics}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONCEPT VS PEDAGOGY SCORE BALANCE VISUALIZATION */}
      <section className="bg-[#FBF7F2] border-b border-[#E8DACF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 5 Cols: Editorial Explanation */}
            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
                POST-TEST DIAGNOSTIC BALANCE
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#261B17]">
                Separating NCERT Content Recall from Classroom Pedagogy Judgment
              </h2>
              <p className="text-sm text-[#5E4B43] leading-relaxed">
                A raw total out of 150 hides why marks are lost. Many aspirants
                solve NCERT Mathematics or History questions cleanly yet lose
                20+ marks on constructivist classroom scenarios—or vice versa.
                ExamBoost tags every item along dual Concept and Pedagogy axes.
              </p>

              <div className="bg-[#FFFFFF] border border-[#E8DACF] p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#261B17] pb-2 border-b border-[#E8DACF]">
                  Dual-Tag Analytics Legend
                </div>
                <div className="flex items-start gap-3 text-xs">
                  <span className="w-3.5 h-3.5 bg-[#A8482B] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#261B17]">
                      Pedagogical Theory &amp; NCF Application
                    </div>
                    <div className="text-[#5E4B43] mt-0.5">
                      Tracks Piaget, Vygotsky, Kohlberg, NCF-SE, NEP 2020, and
                      diagnostic remedial classroom choices.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-xs">
                  <span className="w-3.5 h-3.5 bg-[#261B17] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#261B17]">
                      NCERT Subject Content &amp; Passage Inference
                    </div>
                    <div className="text-[#5E4B43] mt-0.5">
                      Tracks textbook factual precision, numericals, scientific
                      phenomena, and unseen prose/poetry comprehension.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Solid Clean Data Chart */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8DACF] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E8DACF]">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#A8482B]">
                    SAMPLE DIAGNOSTIC REPORT • CONCEPT VS PEDAGOGY SPLIT
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#261B17] mt-0.5">
                    Domain-Wise Accuracy Decomposition
                  </h3>
                </div>
                <span className="px-2.5 py-1 bg-[#FBF7F2] border border-[#E8DACF] text-[11px] font-semibold text-[#5E4B43]">
                  Sample Analytics View
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {SCORE_BALANCE_AXES.map((item) => (
                  <div
                    key={item.category}
                    className="p-4 bg-[#FBF7F2] border border-[#E8DACF]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#261B17]">
                        {item.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className="px-2 py-0.5 text-[10px] font-semibold uppercase text-[#FFFFFF]"
                          style={{ backgroundColor: item.barColor }}
                        >
                          {item.axisType}
                        </span>
                        <span className="font-mono font-bold text-[#261B17]">
                          {item.scorePercent}% Accuracy
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 w-full h-3 bg-[#FFFFFF] border border-[#E8DACF]">
                      <div
                        className="h-full"
                        style={{
                          width: `${item.scorePercent}%`,
                          backgroundColor: item.barColor,
                        }}
                      />
                    </div>

                    <p className="text-xs text-[#5E4B43] mt-2">
                      {item.diagnosticNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: BILINGUAL HINDI/ENGLISH COMPREHENSION & ASSERTION-PEDAGOGY DESIGN */}
      <section className="bg-[#FFFFFF] border-b border-[#E8DACF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
              BILINGUAL CBT &amp; ITEM ENGINEERING
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#261B17] mt-1">
              Dual-Language Psychological Precision &amp; Assertion-Reason Scenarios
            </h2>
            <p className="text-sm sm:text-base text-[#5E4B43] mt-2">
              Modern teaching exams have moved away from one-line rote definitions
              toward multi-statement classroom assertions where exact Hindi/English
              pedagogical terminology determines the correct option.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 7 Cols: Interactive Bilingual Assertion-Pedagogy Specimen */}
            <div className="lg:col-span-7 bg-[#FBF7F2] border border-[#E8DACF] p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E8DACF]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#A8482B]">
                      CBT QUESTION SPECIMEN • NCF CLASSROOM SCENARIO
                    </div>
                    <div className="text-sm font-bold text-[#261B17] mt-0.5">
                      Interactive Language View Preview
                    </div>
                  </div>
                  <div className="inline-flex border border-[#E8DACF] bg-[#FFFFFF]">
                    {(
                      [
                        ["bilingual", "EN + हिं"],
                        ["en", "English"],
                        ["hi", "हिन्दी"],
                      ] as const
                    ).map(([mode, label]) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setSpecimenLang(mode)}
                        className={`px-3 py-1 text-xs font-bold transition-colors ${
                          specimenLang === mode
                            ? "bg-[#A8482B] text-[#FFFFFF]"
                            : "text-[#261B17] hover:bg-[#FBF7F2]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-3 bg-[#FFFFFF] border border-[#E8DACF] p-4 text-xs sm:text-sm">
                  {(specimenLang === "bilingual" || specimenLang === "en") && (
                    <div className="space-y-2 text-[#261B17]">
                      <p>
                        <span className="font-bold text-[#A8482B]">
                          Assertion (A):
                        </span>{" "}
                        While introducing fractions in Class IV, a teacher uses
                        paper-folding strips and dialogue cues before writing
                        symbolic numerators and denominators.
                      </p>
                      <p>
                        <span className="font-bold text-[#A8482B]">
                          Reason (R):
                        </span>{" "}
                        Temporary graduated support (Scaffolding) within the
                        learner&apos;s Zone of Proximal Development enables active
                        meaning construction from concrete experience.
                      </p>
                    </div>
                  )}

                  {specimenLang === "bilingual" && (
                    <div className="border-t border-[#E8DACF]" />
                  )}

                  {(specimenLang === "bilingual" || specimenLang === "hi") && (
                    <div className="space-y-2 text-[#261B17]">
                      <p>
                        <span className="font-bold text-[#A8482B]">
                          अभिकथन (A):
                        </span>{" "}
                        कक्षा IV में भिन्न (Fractions) का परिचय देते समय शिक्षिका
                        प्रतीकात्मक अंश और हर लिखने से पहले कागज मोड़ने की पट्टियों
                        और संवादात्मक संकेतों का उपयोग करती है।
                      </p>
                      <p>
                        <span className="font-bold text-[#A8482B]">
                          तर्क (R):
                        </span>{" "}
                        शिक्षार्थी के समीपस्थ विकास के क्षेत्र (ZPD) के भीतर क्रमिक
                        अस्थायी सहायता (पाड़ / Scaffolding) मूर्त अनुभव से सक्रिय अर्थ
                        निर्माण को सक्षम बनाती है।
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 p-3.5 bg-[#FFFFFF] border border-[#E8DACF] text-xs text-[#5E4B43]">
                <span className="font-bold text-[#261B17]">
                  Written Key Attribution:
                </span>{" "}
                Both (A) and (R) are true and (R) is the correct explanation of (A)
                — derived from Lev Vygotsky&apos;s socio-constructivist scaffolding
                &amp; NCF ELPS (Experience–Language–Pictures–Symbols) progression.
              </div>
            </div>

            {/* Right 5 Cols: Structural Pedagogical Standards */}
            <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
              <div className="bg-[#FBF7F2] border border-[#E8DACF] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
                  01 • TERMINOLOGY PARITY
                </div>
                <h3 className="text-base font-serif font-bold text-[#261B17] mt-1">
                  Standardized CBSE / NCERT Hindi Glossary
                </h3>
                <p className="text-xs sm:text-sm text-[#5E4B43] mt-2 leading-relaxed">
                  Avoid awkward machine-translated CDP prompts. Questions use
                  authentic NCERT Hindi equivalents (संरचनावाद, पाड़/ढांचा,
                  रचनात्मक मूल्यांकन, समावेशी शिक्षा) paired with instant English
                  verification.
                </p>
              </div>

              <div className="bg-[#FBF7F2] border border-[#E8DACF] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
                  02 • LANGUAGE-I VS LANGUAGE-II DISCIPLINE
                </div>
                <h3 className="text-base font-serif font-bold text-[#261B17] mt-1">
                  Separate Medium Locks for Language Blocks
                </h3>
                <p className="text-xs sm:text-sm text-[#5E4B43] mt-2 leading-relaxed">
                  Prevents the #1 test-center mistake where candidates solve the
                  wrong Language-I / Language-II sequence code on the CBT palette.
                </p>
              </div>

              <div className="bg-[#FBF7F2] border border-[#E8DACF] p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
                  03 • ZERO ROTE BIAS
                </div>
                <h3 className="text-base font-serif font-bold text-[#261B17] mt-1">
                  Child-Centric Elimination Keys
                </h3>
                <p className="text-xs sm:text-sm text-[#5E4B43] mt-2 leading-relaxed">
                  Written explanations explicitly highlight why rigid memorization,
                  ability-grouping segregation, or textbook-only dominance options
                  violate NEP 2020 guidelines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: TEACHING EXAM FAQ ACCORDION + ACADEMIC CLOSING BANNER */}
      <section id="faq" className="bg-[#FBF7F2] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#A8482B]">
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#261B17] mt-1">
              Teaching Eligibility &amp; Recruitment Series Guide
            </h2>
          </div>

          <div className="mt-8 border-t border-[#E8DACF] divide-y divide-[#E8DACF]">
            {TEACHING_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left py-2"
                  >
                    <span className="text-base font-bold text-[#261B17]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#A8482B] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-sm text-[#5E4B43] leading-relaxed pt-2 pb-1 pr-8">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Combined Solid #261B17 / #A8482B Academic Closing Banner */}
          <div className="mt-12 bg-[#261B17] border border-[#261B17] p-7 sm:p-10 text-[#FFFFFF]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-block px-2.5 py-1 bg-[#A8482B] text-[#FFFFFF] text-[11px] font-bold uppercase tracking-wider">
                  BILINGUAL PEDAGOGY &amp; SUBJECT CBT
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight">
                  Practice Paper-I, Paper-II &amp; Recruitment CBTs With Full Bilingual Precision.
                </h3>
                <p className="text-sm text-[#E8DACF] leading-relaxed">
                  Review active Teaching exam packages in the catalog or open your
                  student dashboard to continue practicing timed CTET, DSSSB, KVS,
                  and State TET mock tests.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#A8482B] hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#261B17] text-sm font-bold transition-colors"
                >
                  <span>Explore Teaching Series</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center px-5 py-3.5 bg-[#261B17] hover:bg-[#3A2A24] text-[#FFFFFF] border border-[#E8DACF] text-sm font-semibold transition-colors"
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
