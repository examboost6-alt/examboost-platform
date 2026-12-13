export type EngineeringExamTrack = "jee-main" | "jee-advanced";

export interface ExamCategoryItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  subjects: string;
  testAvailabilityLabel: string;
  patternNote: string;
  href: string;
  featured?: boolean;
}

export const EXAM_CATEGORIES: ExamCategoryItem[] = [
  {
    id: "jee-main",
    code: "NTA • Paper 1",
    name: "JEE Main",
    subtitle: "Full-syllabus mocks, part-syllabus, chapter tests & actual shift PYQs for B.E. / B.Tech",
    subjects: "Physics, Chemistry, Mathematics",
    testAvailabilityLabel: "20 / 40 / 60 Papers • ₹499 Onwards",
    patternNote: "Single-Choice MCQs & Numerical Entry (+4 / -1)",
    href: "/exams/engineering-entrance#pricing-plans",
    featured: true,
  },
  {
    id: "jee-advanced",
    code: "IIT JAB • Paper 1 & 2",
    name: "JEE Advanced",
    subtitle: "Paired Paper 1 + Paper 2 mock sessions with multi-correct, integer & paragraph formats",
    subjects: "Physics, Chemistry, Mathematics",
    testAvailabilityLabel: "20 / 40 / 60 Papers • Paper 1 & 2",
    patternNote: "Multi-Correct, Integer, Paragraph & Matrix Match",
    href: "/exams/engineering-entrance?track=jee-advanced#pricing-plans",
    featured: true,
  },
  {
    id: "bitsat",
    code: "BITS Pilani",
    name: "BITSAT",
    subtitle: "High-speed objective practice with English & Logical Reasoning",
    subjects: "Physics, Chemistry, Maths, English & Logic",
    testAvailabilityLabel: "Speed CBT Practice",
    patternNote: "130 Questions • +3 / -1 Pattern",
    href: "/exams/engineering-entrance/bitsat",
  },
  {
    id: "viteee",
    code: "VIT Entrance",
    name: "VITEEE",
    subtitle: "Balanced syllabus mocks for speed and question selection",
    subjects: "Maths, Physics, Chemistry, Aptitude & English",
    testAvailabilityLabel: "Chapter & Full Mock Track",
    patternNote: "Objective Pattern • No Negative Marks",
    href: "/exams/engineering-entrance/viteee",
  },
  {
    id: "other-engineering",
    code: "State & Univ. CETs",
    name: "Other Engineering Exams",
    subtitle: "Dedicated practice tracks for SRMJEEE, MHT-CET, WBJEE & KCET",
    subjects: "Physics, Chemistry & Mathematics",
    testAvailabilityLabel: "SRMJEEE & State CET Hubs",
    patternNote: "State & University Exam Patterns",
    href: "/exams/engineering-entrance/state-engineering-exams",
  },
];

export interface PracticeSystemCard {
  id: string;
  title: string;
  description: string;
  meta: string;
  cbtTargetMode: "mcq" | "numerical";
}

export const PRACTICE_SYSTEM_CARDS: PracticeSystemCard[] = [
  {
    id: "chapter-wise",
    title: "Chapter-wise Tests",
    description:
      "Isolate single Class 11 and Class 12 PCM chapters to strengthen core concepts before attempting mixed-syllabus papers.",
    meta: "Focused Topic Drills",
    cbtTargetMode: "mcq",
  },
  {
    id: "subject-wise",
    title: "Subject-wise Tests",
    description:
      "Dedicated Physics, Chemistry, and Mathematics section tests designed to optimize subject switching and time budgeting.",
    meta: "PCM Section Calibration",
    cbtTargetMode: "mcq",
  },
  {
    id: "full-syllabus",
    title: "Full Syllabus Mock Tests",
    description:
      "Complete 180-minute JEE Main and dual-paper JEE Advanced mock simulations mirroring actual examination interface controls.",
    meta: "Full 3-Hour Simulation",
    cbtTargetMode: "mcq",
  },
  {
    id: "timed-mocks",
    title: "Timed Mock Tests",
    description:
      "Strict countdown timers with per-question time tracking to eliminate slow calculation traps and build exam stamina.",
    meta: "Real-Time Clock Discipline",
    cbtTargetMode: "numerical",
  },
  {
    id: "pyqs",
    title: "Previous Year Questions",
    description:
      "Practice authentic historical JEE shift questions inside the CBT test engine with written step-by-step solutions.",
    meta: "Official Shift Archives",
    cbtTargetMode: "mcq",
  },
  {
    id: "difficulty-wise",
    title: "Difficulty-wise Practice",
    description:
      "Step cleanly through Easy conceptual checks, Medium JEE Main drills, and Hard JEE Advanced multi-concept problems.",
    meta: "Easy • Medium • Hard",
    cbtTargetMode: "numerical",
  },
];

export interface CbtQuestionItem {
  id: number;
  subject: "Physics" | "Chemistry" | "Mathematics";
  type: "MCQ" | "Numerical";
  chapter: string;
  marks: string;
  stem: string;
  options?: { id: string; text: string }[];
  unitHint?: string;
}

export const CBT_PREVIEW_QUESTIONS: CbtQuestionItem[] = [
  {
    id: 1,
    subject: "Physics",
    type: "MCQ",
    chapter: "Electrostatics & Capacitance",
    marks: "+4 / -1",
    stem: "A parallel-plate air capacitor of capacitance C is charged to potential V and disconnected from the battery. A dielectric slab of constant K = 3 and thickness d/2 is inserted between the plates. What is the final electrostatic energy stored in the capacitor?",
    options: [
      { id: "A", text: "(1/3) C V²" },
      { id: "B", text: "(2/3) C V²" },
      { id: "C", text: "(1/6) C V²" },
      { id: "D", text: "(3/4) C V²" },
    ],
  },
  {
    id: 2,
    subject: "Physics",
    type: "Numerical",
    chapter: "Rotational Dynamics",
    marks: "+4 / -1",
    stem: "A uniform solid cylinder of mass 4 kg and radius 0.5 m rolls without slipping down a rough inclined plane of inclination 30°. Calculate the magnitude of static friction acting on the cylinder in Newtons (take g = 9.8 m/s², round to nearest integer).",
    unitHint: "Enter integer value (Newtons)",
  },
  {
    id: 3,
    subject: "Chemistry",
    type: "MCQ",
    chapter: "Coordination Compounds",
    marks: "+4 / -1",
    stem: "Which among the following octahedral coordination complexes exhibits the highest magnitude of crystal field stabilization energy (CFSE) along with zero spin-only magnetic moment?",
    options: [
      { id: "A", text: "[Co(CN)₆]³⁻" },
      { id: "B", text: "[CoF₆]³⁻" },
      { id: "C", text: "[Fe(H₂O)₆]²⁺" },
      { id: "D", text: "[MnCl₆]⁴⁻" },
    ],
  },
  {
    id: 4,
    subject: "Chemistry",
    type: "Numerical",
    chapter: "Chemical Kinetics",
    marks: "+4 / -1",
    stem: "For a first-order gas-phase decomposition reaction, 75% of the reactant decomposes in 32 minutes at 300 K. Find the time (in minutes) required for 87.5% completion under the same isothermal conditions.",
    unitHint: "Enter integer value (Minutes)",
  },
  {
    id: 5,
    subject: "Mathematics",
    type: "MCQ",
    chapter: "Definite Integration & ODEs",
    marks: "+4 / -1",
    stem: "Let f : R → R be a differentiable function satisfying f(x) + ∫₀ˣ f(t) dt = e⁻ˣ + 2x for all real x. Then the value of f(0) + f'(0) equals:",
    options: [
      { id: "A", text: "1" },
      { id: "B", text: "2" },
      { id: "C", text: "0" },
      { id: "D", text: "-1" },
    ],
  },
  {
    id: 6,
    subject: "Mathematics",
    type: "Numerical",
    chapter: "Vectors & 3D Geometry",
    marks: "+4 / -1",
    stem: "Let L₁ and L₂ be two skew lines in R³ with shortest distance d = 6 units. If points A on L₁ and B on L₂ form segment AB, what is the magnitude of projection of vector AB onto the common perpendicular normal?",
    unitHint: "Enter integer value (Units)",
  },
];

export interface ExplanationStep {
  label: string;
  explanation: string;
  equation: string;
}

export interface ExplanationReviewItem {
  id: string;
  subject: "Physics" | "Chemistry" | "Mathematics";
  questionCode: string;
  chapter: string;
  difficulty: "Medium" | "Hard";
  timeSpent: string;
  questionStem: string;
  options: { id: string; text: string }[];
  selectedOption: string;
  correctOption: string;
  whySelectedIncorrect: string;
  whyCorrectIsRight: string;
  steps: ExplanationStep[];
  formulaTitle: string;
  formulaExpression: string;
  formulaNote: string;
  recommendedChapter: string;
  similarQuestionPrompt: string;
}

export const EXPLANATION_REVIEW_ITEMS: ExplanationReviewItem[] = [
  {
    id: "phy-cap",
    subject: "Physics",
    questionCode: "PHY • Q14",
    chapter: "Electrostatics & Capacitance",
    difficulty: "Medium",
    timeSpent: "1m 42s",
    questionStem:
      "An isolated parallel-plate air capacitor of capacitance C is charged to potential V and disconnected from the battery. A dielectric slab (K = 3, thickness d/2) is inserted between the plates. Find the final stored electrostatic energy.",
    options: [
      { id: "A", text: "(1/3) C V²" },
      { id: "B", text: "(2/3) C V²" },
      { id: "C", text: "(3/4) C V²" },
      { id: "D", text: "(1/6) C V²" },
    ],
    selectedOption: "B",
    correctOption: "A",
    whySelectedIncorrect:
      "Choosing (2/3) CV² assumes the battery stays connected (constant voltage V). Here the battery is disconnected first, so charge Q remains constant while voltage drops.",
    whyCorrectIsRight:
      "With the battery disconnected, charge Q = CV is conserved. Modeling the air half and dielectric half as two series capacitors gives C' = 3C/2, reducing stored energy to Q²/(2C') = (1/3) CV².",
    steps: [
      {
        label: "Identify the Conserved Quantity",
        explanation:
          "Since the capacitor is isolated after charging, total charge stays constant.",
        equation: "Q = C · V = constant",
      },
      {
        label: "Find Capacitances of Air & Dielectric Halves",
        explanation:
          "Each region has thickness d/2, doubling geometric capacitance; the dielectric multiplies its half by K = 3.",
        equation: "C₁ = 2C (air),   C₂ = 2KC = 6C (dielectric)",
      },
      {
        label: "Combine in Series",
        explanation:
          "The two halves lie in series between the two plates.",
        equation: "1/C' = 1/(2C) + 1/(6C) = 4/(6C)  ⇒  C' = (3/2) C",
      },
      {
        label: "Compute Final Electrostatic Energy",
        explanation:
          "Use the constant-charge energy formula with the new capacitance C'.",
        equation: "U = Q² / (2C') = (C²V²) / (3C) = (1/3) C V²",
      },
    ],
    formulaTitle: "Energy & Partial Dielectric Formula",
    formulaExpression: "U = Q² / (2C')    |    C' = ε₀A / (d − t + t/K)",
    formulaNote:
      "Rule of thumb: Battery disconnected ⇒ use Q²/(2C). Battery connected ⇒ use ½CV².",
    recommendedChapter: "Electrostatic Potential & Capacitance (Class 12)",
    similarQuestionPrompt:
      "Practice 4 similar problems on dielectric insertion with isolated vs connected plates.",
  },
  {
    id: "chm-kin",
    subject: "Chemistry",
    questionCode: "CHM • Q22",
    chapter: "Chemical Kinetics",
    difficulty: "Medium",
    timeSpent: "1m 15s",
    questionStem:
      "For a first-order reaction, 75% completion takes 32 minutes at 300 K. How long does it take for 87.5% completion at the same temperature?",
    options: [
      { id: "A", text: "48 minutes" },
      { id: "B", text: "40 minutes" },
      { id: "C", text: "64 minutes" },
      { id: "D", text: "37.3 minutes" },
    ],
    selectedOption: "D",
    correctOption: "A",
    whySelectedIncorrect:
      "37.3 minutes comes from taking a linear ratio (87.5 / 75) × 32, which mistakenly treats exponential first-order decay as a zero-order reaction.",
    whyCorrectIsRight:
      "First-order half-life (t½) is constant regardless of concentration. 75% completion takes 2 half-lives (32 min ⇒ t½ = 16 min), so 87.5% completion takes 3 half-lives = 48 minutes.",
    steps: [
      {
        label: "Find Fraction Left at 75% Completion",
        explanation:
          "When 75% of the reactant is consumed, 25% (= 1/4) remains.",
        equation: "Remaining = (1/2)²  ⇒  n = 2 half-lives",
      },
      {
        label: "Calculate Half-Life (t½)",
        explanation:
          "Two equal half-lives sum up to 32 minutes.",
        equation: "2 · t½ = 32 min  ⇒  t½ = 16 min",
      },
      {
        label: "Find Half-Lives Needed for 87.5%",
        explanation:
          "At 87.5% completion, only 12.5% (= 1/8) of reactant remains.",
        equation: "Remaining = 1/8 = (1/2)³  ⇒  n = 3 half-lives",
      },
      {
        label: "Total Reaction Time",
        explanation:
          "Multiply the number of half-lives by t½.",
        equation: "t = 3 × 16 min = 48 minutes",
      },
    ],
    formulaTitle: "First-Order Half-Life Scaling",
    formulaExpression: "[A]ₜ = [A]₀ · (1/2)ⁿ    |    t = n · t½",
    formulaNote:
      "Avoid unitary proportion for first-order reactions; always count half-lives or use log([A]₀/[A]ₜ).",
    recommendedChapter: "Chemical Kinetics (Class 12)",
    similarQuestionPrompt:
      "Practice 5 similar problems on first-order & parallel reaction half-life ratios.",
  },
  {
    id: "mth-int",
    subject: "Mathematics",
    questionCode: "MTH • Q19",
    chapter: "Definite Integration & ODEs",
    difficulty: "Hard",
    timeSpent: "2m 24s",
    questionStem:
      "A differentiable function f : R → R satisfies f(x) + ∫₀ˣ f(t) dt = e⁻ˣ + 2x for all real x. Find the value of f(0) + f'(0).",
    options: [
      { id: "A", text: "1" },
      { id: "B", text: "2" },
      { id: "C", text: "0" },
      { id: "D", text: "-1" },
    ],
    selectedOption: "C",
    correctOption: "A",
    whySelectedIncorrect:
      "Getting 0 usually comes from finding f'(x) + f(x) = -e⁻ˣ + 2 correctly, then mis-substituting e⁰ = 0 or subtracting f(0) twice.",
    whyCorrectIsRight:
      "Differentiating both sides using Newton-Leibniz rule directly produces f'(x) + f(x) = -e⁻ˣ + 2. Putting x = 0 gives f(0) + f'(0) = -1 + 2 = 1 immediately.",
    steps: [
      {
        label: "Check Initial Value at x = 0",
        explanation:
          "The definite integral from 0 to 0 vanishes, giving f(0) directly.",
        equation: "f(0) + 0 = e⁰ + 0  ⇒  f(0) = 1",
      },
      {
        label: "Apply Newton-Leibniz Rule",
        explanation:
          "Differentiate both sides of the integral equation with respect to x.",
        equation: "f'(x) + f(x) = d/dx(e⁻ˣ + 2x) = -e⁻ˣ + 2",
      },
      {
        label: "Evaluate Directly at x = 0",
        explanation:
          "Notice the left-hand side at x = 0 is already the exact expression asked!",
        equation: "f'(0) + f(0) = -e⁰ + 2 = -1 + 2 = 1",
      },
    ],
    formulaTitle: "Newton-Leibniz Differentiation Rule",
    formulaExpression: "d/dx ∫ₐˣ f(t) dt = f(x)",
    formulaNote:
      "Before solving the full differential equation, check whether differentiating once already yields the target sum.",
    recommendedChapter: "Definite Integration & Differential Equations (Class 12)",
    similarQuestionPrompt:
      "Practice 4 similar problems combining Leibniz rule with initial-value ODEs.",
  },
];

export const AI_BUILDER_CHAPTERS: Record<
  "Physics" | "Chemistry" | "Mathematics",
  { name: string; tag?: "weak" | "incorrect" }[]
> = {
  Physics: [
    { name: "Rotational Dynamics", tag: "weak" },
    { name: "Electrostatics & Capacitance", tag: "incorrect" },
    { name: "Current Electricity & RC Circuits" },
    { name: "Magnetism & Electromagnetic Induction", tag: "weak" },
    { name: "Ray & Wave Optics" },
    { name: "Thermodynamics & Kinetic Theory" },
    { name: "Work, Energy & Power" },
    { name: "Modern Physics & Semiconductors", tag: "incorrect" },
  ],
  Chemistry: [
    { name: "Chemical & Ionic Equilibrium", tag: "weak" },
    { name: "Electrochemistry & Nernst Eq.", tag: "incorrect" },
    { name: "Chemical Kinetics" },
    { name: "Coordination Compounds" },
    { name: "General Organic Chemistry & Isomerism", tag: "weak" },
    { name: "Carbonyl Compounds & Carboxylic Acids", tag: "incorrect" },
    { name: "Chemical Bonding & MOT" },
    { name: "d- & f-Block Elements" },
  ],
  Mathematics: [
    { name: "Definite Integration & Area", tag: "weak" },
    { name: "Complex Numbers & Quadratics", tag: "incorrect" },
    { name: "Differential Equations" },
    { name: "Matrices & Determinants" },
    { name: "Conic Sections (Parabola & Ellipse)", tag: "weak" },
    { name: "Vectors & 3D Geometry", tag: "incorrect" },
    { name: "Limits, Continuity & AOD" },
    { name: "Permutations & Probability" },
  ],
};

export interface AnalyticsTestSnapshot {
  id: string;
  label: string;
  score: number;
  maxScore: number;
  accuracy: number;
  avgTimeSec: number;
  correct: number;
  incorrect: number;
  skipped: number;
  physicsAcc: number;
  chemistryAcc: number;
  mathsAcc: number;
}

export const ANALYTICS_SNAPSHOTS: AnalyticsTestSnapshot[] = [
  {
    id: "mock-1",
    label: "Mock 01",
    score: 148,
    maxScore: 300,
    accuracy: 69.2,
    avgTimeSec: 138,
    correct: 40,
    incorrect: 12,
    skipped: 23,
    physicsAcc: 68,
    chemistryAcc: 76,
    mathsAcc: 62,
  },
  {
    id: "mock-2",
    label: "Mock 02",
    score: 162,
    maxScore: 300,
    accuracy: 72.5,
    avgTimeSec: 131,
    correct: 43,
    incorrect: 10,
    skipped: 22,
    physicsAcc: 71,
    chemistryAcc: 80,
    mathsAcc: 66,
  },
  {
    id: "mock-3",
    label: "Mock 03",
    score: 171,
    maxScore: 300,
    accuracy: 74.1,
    avgTimeSec: 127,
    correct: 45,
    incorrect: 9,
    skipped: 21,
    physicsAcc: 73,
    chemistryAcc: 81,
    mathsAcc: 68,
  },
  {
    id: "mock-4",
    label: "Mock 04",
    score: 184,
    maxScore: 300,
    accuracy: 76.4,
    avgTimeSec: 124,
    correct: 48,
    incorrect: 8,
    skipped: 19,
    physicsAcc: 76,
    chemistryAcc: 83,
    mathsAcc: 70,
  },
  {
    id: "mock-5",
    label: "Mock 05",
    score: 196,
    maxScore: 300,
    accuracy: 78.8,
    avgTimeSec: 119,
    correct: 51,
    incorrect: 7,
    skipped: 17,
    physicsAcc: 79,
    chemistryAcc: 84,
    mathsAcc: 73,
  },
  {
    id: "mock-6",
    label: "Mock 06",
    score: 211,
    maxScore: 300,
    accuracy: 81.4,
    avgTimeSec: 114,
    correct: 54,
    incorrect: 6,
    skipped: 15,
    physicsAcc: 82,
    chemistryAcc: 86,
    mathsAcc: 76,
  },
];

export const CHAPTER_ACCURACY_SAMPLE = [
  { chapter: "Electrostatics & Capacitance", subject: "Physics", accuracy: 86 },
  { chapter: "Coordination Compounds", subject: "Chemistry", accuracy: 88 },
  { chapter: "Matrices & Determinants", subject: "Maths", accuracy: 81 },
  { chapter: "Rotational Dynamics", subject: "Physics", accuracy: 58 },
  { chapter: "Ionic Equilibrium", subject: "Chemistry", accuracy: 54 },
  { chapter: "Definite Integration", subject: "Maths", accuracy: 61 },
];

import {
  ORDERED_JEE_ADVANCED_PLANS,
  ORDERED_JEE_MAIN_PLANS,
  type EngineeringPlanKey,
  type EngineeringPlanSpec,
  type PlanCategoryCount,
} from "@/lib/engineeringPlans";

export type PlanTierKey = EngineeringPlanKey;

export interface EditablePlanDefinition {
  tier: PlanTierKey;
  examTrack: "jee-main" | "jee-advanced";
  examLabel: "JEE Main" | "JEE Advanced";
  dbSeriesId: number;
  seriesId: string;
  freeMockTestId: string;
  freeMockSetLabel: string;
  name: string;
  title: string;
  tagline: string;
  badgeText?: string;
  editablePriceInr: number;
  originalPriceInr: number;
  billingLabel: string;
  validityLabel: string;
  editableTestQuantity: string;
  unitLabel: string;
  totalPapers: number;
  sessionNote?: string;
  breakdown: PlanCategoryCount[];
  differencesHighlight: string[];
  aiCreditsNote: string;
  aiCreditExplanation?: string;
  hasAiBuilder: boolean;
  features: string[];
}

const mapPlanSpec = (spec: EngineeringPlanSpec): EditablePlanDefinition => ({
  tier: spec.key,
  examTrack: spec.examTrack,
  examLabel: spec.examLabel,
  dbSeriesId: spec.dbSeriesId,
  seriesId: spec.seriesId,
  freeMockTestId: spec.freeMockTestId,
  freeMockSetLabel: spec.freeMockSetLabel,
  name: spec.name,
  title: spec.title,
  tagline: spec.tagline,
  badgeText: spec.badgeText,
  editablePriceInr: spec.priceInr,
  originalPriceInr: spec.originalPriceInr,
  billingLabel: spec.billingLabel,
  validityLabel: spec.validityLabel,
  editableTestQuantity: spec.headlineCountText,
  unitLabel: spec.unitLabel,
  totalPapers: spec.totalPapers,
  sessionNote: spec.sessionNote,
  breakdown: spec.breakdown,
  differencesHighlight: spec.differencesHighlight,
  aiCreditsNote: spec.hasAiBuilder
    ? "20 AI custom test credits (1 credit = 1 custom test paper)"
    : "Curated static test & actual PYQ bank",
  aiCreditExplanation: spec.aiCreditExplanation,
  hasAiBuilder: spec.hasAiBuilder,
  features: spec.features,
});

export const EDITABLE_JEE_MAIN_PLANS: EditablePlanDefinition[] =
  ORDERED_JEE_MAIN_PLANS.map(mapPlanSpec);

export const EDITABLE_JEE_ADVANCED_PLANS: EditablePlanDefinition[] =
  ORDERED_JEE_ADVANCED_PLANS.map(mapPlanSpec);

export const EDITABLE_ENGINEERING_PLANS: EditablePlanDefinition[] =
  EDITABLE_JEE_MAIN_PLANS;

export const ENGINEERING_FAQS = [
  {
    q: "Are JEE Main and JEE Advanced separate products at checkout?",
    a: "Yes. ExamBoost offers 6 separate one-time purchase plans: JEE Main Basic (₹499), JEE Main Premium (₹999), JEE Main Elite (₹1,499), and JEE Advanced Basic (₹499), JEE Advanced Premium (₹999), and JEE Advanced Elite (₹1,499). You can enroll in JEE Main, JEE Advanced, or both separately depending on your target.",
  },
  {
    q: "How are JEE Advanced Paper 1 and Paper 2 organized in the plans?",
    a: "Because JEE Advanced consists of two compulsory papers per sitting, every full-length mock session pairs Paper 1 and Paper 2 together. Basic includes 6 full-length papers (3 complete Paper 1 + Paper 2 mock sessions), Premium includes 12 full-length papers (6 complete mock sessions), and Elite includes 20 full-length papers (10 complete mock sessions).",
  },
  {
    q: "Are the Previous Year Questions (PYQs) actual past exam papers?",
    a: "Yes. All Previous Year Papers included across JEE Main (5 actual papers per plan) and JEE Advanced (4 in Basic, 5 in Premium & Elite) are authentic actual previous-year exam papers presented in the CBT interface—not newly generated mock tests. All mock papers follow the latest applicable 2027 syllabus and exam pattern.",
  },
  {
    q: "How do the 20 AI custom test credits work in Elite plans?",
    a: "Both JEE Main Elite and JEE Advanced Elite include the AI Custom Test Builder with 20 AI custom test credits. 1 AI credit generates 1 complete customized practice test paper where you control the question count, multiple Class 11 & 12 chapters, difficulty level, and weak-topic focus.",
  },
  {
    q: "What is the access validity for these one-time payment plans?",
    a: "All plans use simple one-time payment pricing with zero recurring charges, and access remains valid till the respective 2027 examination cycle (JEE Main 2027 cycle or JEE Advanced 2027 cycle).",
  },
  {
    q: "Does ExamBoost include video lectures, recorded classes, or live classes?",
    a: "No. ExamBoost is strictly an online examination, test-series, and performance analytics platform. We do not offer video lectures, recorded classes, or live classes—every tool is built around timed CBT mocks, actual PYQs, step-by-step written solutions, Mistake Notebook, and analytics.",
  },
  {
    q: "What is the difference between Basic, Premium, and Elite plans?",
    a: "Basic (₹499 • 20 papers) covers starter chapter-wise, part-syllabus, full mocks, and actual PYQs with standard explanations and basic score analysis. Premium (₹999 • 40 papers) doubles the paper bank and adds detailed step-by-step solutions, chapter/multi-concept analysis, Mistake Notebook, and time management analytics. Elite (₹1,499 • 60 papers) includes everything in Premium plus the AI Custom Test Builder with 20 AI custom test credits.",
  },
];
