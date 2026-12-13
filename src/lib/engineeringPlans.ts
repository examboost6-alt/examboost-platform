export type EngineeringExamTrack = "jee-main" | "jee-advanced";
export type EngineeringPlanKey = "basic" | "premium" | "elite";
export type EngineeringPlanSlug =
  | "mock-eng-main-basic"
  | "mock-eng-main-premium"
  | "mock-eng-main-elite"
  | "mock-eng-adv-basic"
  | "mock-eng-adv-premium"
  | "mock-eng-adv-elite";

export interface PlanCategoryCount {
  key: "chapter" | "part-syllabus" | "full-mock" | "pyq";
  label: string;
  count: number;
  note?: string;
}

export interface EngineeringPlanSpec {
  key: EngineeringPlanKey;
  examTrack: EngineeringExamTrack;
  examLabel: "JEE Main" | "JEE Advanced";
  dbSeriesId: number;
  seriesId: EngineeringPlanSlug;
  freeMockTestId: string;
  freeMockSetLabel: string;
  name: "BASIC" | "PREMIUM" | "ELITE";
  title: string;
  badgeText: string;
  priceInr: number;
  originalPriceInr: number;
  billingLabel: string;
  validityLabel: string;
  totalPapers: number;
  unitLabel: "Test Papers" | "Individual Papers";
  headlineCountText: string;
  sessionNote?: string;
  fullLengthSessionsCount?: number;
  tagline: string;
  breakdown: PlanCategoryCount[];
  features: string[];
  differencesHighlight: string[];
  hasAiBuilder: boolean;
  aiCredits?: number;
  aiCreditExplanation?: string;
}

export const JEE_MAIN_PLAN_SPECS: Record<
  EngineeringPlanKey,
  EngineeringPlanSpec
> = {
  basic: {
    key: "basic",
    examTrack: "jee-main",
    examLabel: "JEE Main",
    dbSeriesId: 65,
    seriesId: "mock-eng-main-basic",
    freeMockTestId: "mock-eng-basic-test-1",
    freeMockSetLabel: "JEE Main Free Mock (75 Qs · 300 Marks)",
    name: "BASIC",
    title: "JEE Main Basic",
    badgeText: "Starter",
    priceInr: 499,
    originalPriceInr: 999,
    billingLabel: "one-time",
    validityLabel: "Till JEE Main 2027 Exam Cycle",
    totalPapers: 20,
    unitLabel: "Test Papers",
    headlineCountText: "20 Test Papers",
    tagline:
      "Latest-pattern JEE Main chapter, part-syllabus, full mocks & actual previous-year papers with standard explanations.",
    breakdown: [
      { key: "chapter", label: "Chapter-wise tests", count: 5 },
      { key: "part-syllabus", label: "Part syllabus tests", count: 5 },
      { key: "full-mock", label: "Full-length mock tests", count: 5 },
      {
        key: "pyq",
        label: "Previous year papers",
        count: 5,
        note: "Actual JEE Main PYQs",
      },
    ],
    features: [
      "Standard answer explanations",
      "Basic score analysis",
      "Physics, Chemistry & Mathematics",
      "Actual previous-year papers (PYQs)",
      "Valid till JEE Main 2027 exam cycle",
    ],
    differencesHighlight: [
      "5 Chapter + 5 Part Syllabus Tests",
      "5 Full-Length Mocks + 5 Actual PYQs",
      "Standard explanations & basic score analysis",
    ],
    hasAiBuilder: false,
  },
  premium: {
    key: "premium",
    examTrack: "jee-main",
    examLabel: "JEE Main",
    dbSeriesId: 61,
    seriesId: "mock-eng-main-premium",
    freeMockTestId: "mock-eng-premium-test-1",
    freeMockSetLabel: "JEE Main Free Mock (75 Qs · 300 Marks)",
    name: "PREMIUM",
    title: "JEE Main Premium",
    badgeText: "Most Popular",
    priceInr: 999,
    originalPriceInr: 1999,
    billingLabel: "one-time",
    validityLabel: "Till JEE Main 2027 Exam Cycle",
    totalPapers: 40,
    unitLabel: "Test Papers",
    headlineCountText: "40 Test Papers",
    tagline:
      "Double the papers with detailed step-by-step solutions, chapter-wise reports, Mistake Notebook & time analytics.",
    breakdown: [
      { key: "chapter", label: "Chapter-wise tests", count: 13 },
      { key: "part-syllabus", label: "Part syllabus tests", count: 12 },
      { key: "full-mock", label: "Full-length mock tests", count: 10 },
      {
        key: "pyq",
        label: "Previous year papers",
        count: 5,
        note: "Actual JEE Main PYQs",
      },
    ],
    features: [
      "Detailed step-by-step solutions",
      "Correct/incorrect answer analysis",
      "Chapter-wise performance reports",
      "Mistake Notebook",
      "Time management analytics",
    ],
    differencesHighlight: [
      "13 Chapter + 12 Part Syllabus Tests",
      "10 Full-Length Mocks + 5 Actual PYQs",
      "Mistake Notebook & Time Management Analytics",
    ],
    hasAiBuilder: false,
  },
  elite: {
    key: "elite",
    examTrack: "jee-main",
    examLabel: "JEE Main",
    dbSeriesId: 62,
    seriesId: "mock-eng-main-elite",
    freeMockTestId: "mock-eng-elite-test-1",
    freeMockSetLabel: "JEE Main Free Mock (75 Qs · 300 Marks)",
    name: "ELITE",
    title: "JEE Main Elite",
    badgeText: "AI Powered",
    priceInr: 1499,
    originalPriceInr: 2999,
    billingLabel: "one-time",
    validityLabel: "Till JEE Main 2027 Exam Cycle",
    totalPapers: 60,
    unitLabel: "Test Papers",
    headlineCountText: "60 Test Papers",
    tagline:
      "Complete 60-paper JEE Main series plus AI Custom Test Builder with 20 AI custom test credits.",
    breakdown: [
      { key: "chapter", label: "Chapter-wise tests", count: 20 },
      { key: "part-syllabus", label: "Part syllabus tests", count: 20 },
      { key: "full-mock", label: "Full-length mock tests", count: 15 },
      {
        key: "pyq",
        label: "Previous year papers",
        count: 5,
        note: "Actual JEE Main PYQs",
      },
    ],
    features: [
      "Everything in Premium",
      "AI Custom Test Builder",
      "Custom question count",
      "Multiple chapter selection",
      "Difficulty customization",
      "Weak-topic based tests",
      "20 AI custom test credits",
    ],
    differencesHighlight: [
      "20 Chapter + 20 Part Syllabus Tests",
      "15 Full-Length Mocks + 5 Actual PYQs",
      "AI Custom Test Builder + 20 AI Credits",
    ],
    hasAiBuilder: true,
    aiCredits: 20,
    aiCreditExplanation:
      "1 AI credit generates 1 complete customized practice test paper with your chosen chapters, question count, and difficulty level.",
  },
};

export const JEE_ADVANCED_PLAN_SPECS: Record<
  EngineeringPlanKey,
  EngineeringPlanSpec
> = {
  basic: {
    key: "basic",
    examTrack: "jee-advanced",
    examLabel: "JEE Advanced",
    dbSeriesId: 66,
    seriesId: "mock-eng-adv-basic",
    freeMockTestId: "mock-eng-2-test-1",
    freeMockSetLabel: "JEE Advanced Free Session (Paper 1 + Paper 2)",
    name: "BASIC",
    title: "JEE Advanced Basic",
    badgeText: "Starter",
    priceInr: 499,
    originalPriceInr: 999,
    billingLabel: "one-time",
    validityLabel: "Till JEE Advanced 2027 Exam Cycle",
    totalPapers: 20,
    unitLabel: "Individual Papers",
    headlineCountText: "20 Individual Papers",
    fullLengthSessionsCount: 3,
    sessionNote:
      "6 full-length papers = 3 complete Paper 1 + Paper 2 mock sessions.",
    tagline:
      "20 individual JEE Advanced papers including 3 complete Paper 1 + Paper 2 mock sessions & actual PYQs.",
    breakdown: [
      { key: "chapter", label: "Chapter-wise tests", count: 6 },
      { key: "part-syllabus", label: "Part syllabus tests", count: 4 },
      {
        key: "full-mock",
        label: "Full-length mock papers",
        count: 6,
        note: "3 complete Paper 1 + Paper 2 sessions",
      },
      {
        key: "pyq",
        label: "Previous year papers",
        count: 4,
        note: "Actual JEE Advanced PYQs",
      },
    ],
    features: [
      "Standard answer explanations",
      "Basic score analysis",
      "Advanced-level question practice",
      "Paper 1 & Paper 2 paired mock sessions",
      "Valid till JEE Advanced 2027 exam cycle",
    ],
    differencesHighlight: [
      "6 Chapter + 4 Part Syllabus Tests",
      "6 Full-Length Papers (3 Paper 1+2 Sessions) + 4 PYQs",
      "Advanced-level practice with basic score analysis",
    ],
    hasAiBuilder: false,
  },
  premium: {
    key: "premium",
    examTrack: "jee-advanced",
    examLabel: "JEE Advanced",
    dbSeriesId: 63,
    seriesId: "mock-eng-adv-premium",
    freeMockTestId: "mock-eng-2-test-2",
    freeMockSetLabel: "JEE Advanced Free Session (Paper 1 + Paper 2)",
    name: "PREMIUM",
    title: "JEE Advanced Premium",
    badgeText: "Most Popular",
    priceInr: 999,
    originalPriceInr: 1999,
    billingLabel: "one-time",
    validityLabel: "Till JEE Advanced 2027 Exam Cycle",
    totalPapers: 40,
    unitLabel: "Individual Papers",
    headlineCountText: "40 Individual Papers",
    fullLengthSessionsCount: 6,
    sessionNote: "12 full-length papers = 6 complete mock sessions.",
    tagline:
      "40 individual JEE Advanced papers with 6 complete Paper 1 + Paper 2 sessions, multi-concept analysis & Mistake Notebook.",
    breakdown: [
      { key: "chapter", label: "Chapter-wise tests", count: 14 },
      { key: "part-syllabus", label: "Part syllabus tests", count: 9 },
      {
        key: "full-mock",
        label: "Full-length mock papers",
        count: 12,
        note: "6 complete Paper 1 + Paper 2 sessions",
      },
      {
        key: "pyq",
        label: "Previous year papers",
        count: 5,
        note: "Actual JEE Advanced PYQs",
      },
    ],
    features: [
      "Detailed step-by-step solutions",
      "Multi-concept question analysis",
      "Correct/incorrect answer explanations",
      "Advanced performance analytics",
      "Mistake Notebook",
      "Time management analysis",
    ],
    differencesHighlight: [
      "14 Chapter + 9 Part Syllabus Tests",
      "12 Full-Length Papers (6 Paper 1+2 Sessions) + 5 PYQs",
      "Multi-concept analysis & Mistake Notebook",
    ],
    hasAiBuilder: false,
  },
  elite: {
    key: "elite",
    examTrack: "jee-advanced",
    examLabel: "JEE Advanced",
    dbSeriesId: 64,
    seriesId: "mock-eng-adv-elite",
    freeMockTestId: "mock-eng-2-test-3",
    freeMockSetLabel: "JEE Advanced Free Session (Paper 1 + Paper 2)",
    name: "ELITE",
    title: "JEE Advanced Elite",
    badgeText: "AI Powered",
    priceInr: 1499,
    originalPriceInr: 2999,
    billingLabel: "one-time",
    validityLabel: "Till JEE Advanced 2027 Exam Cycle",
    totalPapers: 60,
    unitLabel: "Individual Papers",
    headlineCountText: "60 Individual Papers",
    fullLengthSessionsCount: 10,
    sessionNote: "20 full-length papers = 10 complete mock sessions.",
    tagline:
      "60 individual JEE Advanced papers with 10 complete Paper 1 + Paper 2 sessions & AI Custom Test Builder (20 credits).",
    breakdown: [
      { key: "chapter", label: "Chapter-wise tests", count: 21 },
      { key: "part-syllabus", label: "Part syllabus tests", count: 14 },
      {
        key: "full-mock",
        label: "Full-length mock papers",
        count: 20,
        note: "10 complete Paper 1 + Paper 2 sessions",
      },
      {
        key: "pyq",
        label: "Previous year papers",
        count: 5,
        note: "Actual JEE Advanced PYQs",
      },
    ],
    features: [
      "Everything in Premium",
      "AI Custom Test Builder",
      "Custom question count",
      "Multiple chapter selection",
      "Difficulty customization",
      "Multi-concept practice generation",
      "Weak-topic based tests",
      "20 AI custom test credits",
    ],
    differencesHighlight: [
      "21 Chapter + 14 Part Syllabus Tests",
      "20 Full-Length Papers (10 Paper 1+2 Sessions) + 5 PYQs",
      "AI Custom Test Builder + 20 AI Credits",
    ],
    hasAiBuilder: true,
    aiCredits: 20,
    aiCreditExplanation:
      "1 AI credit generates 1 complete customized practice test paper with your chosen chapters, question count, and multi-concept difficulty.",
  },
};

export const ORDERED_JEE_MAIN_PLANS: EngineeringPlanSpec[] = [
  JEE_MAIN_PLAN_SPECS.basic,
  JEE_MAIN_PLAN_SPECS.premium,
  JEE_MAIN_PLAN_SPECS.elite,
];

export const ORDERED_JEE_ADVANCED_PLANS: EngineeringPlanSpec[] = [
  JEE_ADVANCED_PLAN_SPECS.basic,
  JEE_ADVANCED_PLAN_SPECS.premium,
  JEE_ADVANCED_PLAN_SPECS.elite,
];

export const ALL_ENGINEERING_PLANS: EngineeringPlanSpec[] = [
  ...ORDERED_JEE_MAIN_PLANS,
  ...ORDERED_JEE_ADVANCED_PLANS,
];

// Backward-compatible aliases used across existing imports
export const ENGINEERING_PLAN_SPECS = JEE_MAIN_PLAN_SPECS;
export const ORDERED_ENGINEERING_PLANS = ORDERED_JEE_MAIN_PLANS;

export const ENGINEERING_PLAN_BY_SERIES_ID: Record<string, EngineeringPlanSpec> =
  {
    "mock-eng-main-basic": JEE_MAIN_PLAN_SPECS.basic,
    "mock-eng-main-premium": JEE_MAIN_PLAN_SPECS.premium,
    "mock-eng-main-elite": JEE_MAIN_PLAN_SPECS.elite,
    "mock-eng-adv-basic": JEE_ADVANCED_PLAN_SPECS.basic,
    "mock-eng-adv-premium": JEE_ADVANCED_PLAN_SPECS.premium,
    "mock-eng-adv-elite": JEE_ADVANCED_PLAN_SPECS.elite,
    // Legacy slugs
    "mock-eng-basic": JEE_MAIN_PLAN_SPECS.basic,
    "mock-eng-premium": JEE_MAIN_PLAN_SPECS.premium,
    "mock-eng-elite": JEE_MAIN_PLAN_SPECS.elite,
    "mock-eng-1": JEE_MAIN_PLAN_SPECS.premium,
    "mock-eng-2": JEE_ADVANCED_PLAN_SPECS.premium,
    // Numeric Supabase DB series IDs
    "65": JEE_MAIN_PLAN_SPECS.basic,
    "61": JEE_MAIN_PLAN_SPECS.premium,
    "62": JEE_MAIN_PLAN_SPECS.elite,
    "66": JEE_ADVANCED_PLAN_SPECS.basic,
    "63": JEE_ADVANCED_PLAN_SPECS.premium,
    "64": JEE_ADVANCED_PLAN_SPECS.elite,
  };

export function resolveEngineeringSeriesId(
  rawId: string | number | null | undefined
): number | null {
  if (rawId === null || rawId === undefined) return null;
  const s = String(rawId).trim().toLowerCase();
  if (!s) return null;

  if (s === "mock-eng-main-basic" || s === "mock-eng-basic" || s === "basic" || s === "65")
    return 65;
  if (s === "mock-eng-main-premium" || s === "mock-eng-premium" || s === "premium" || s === "61")
    return 61;
  if (s === "mock-eng-main-elite" || s === "mock-eng-elite" || s === "elite" || s === "62")
    return 62;
  if (s === "mock-eng-adv-basic" || s === "66") return 66;
  if (s === "mock-eng-adv-premium" || s === "63") return 63;
  if (s === "mock-eng-adv-elite" || s === "64") return 64;
  if (s === "mock-eng-1") return 61;
  if (s === "mock-eng-2") return 63;

  const num = Number(s);
  if (Number.isInteger(num) && num > 0) return num;
  return null;
}
