export type MedicalPlanKey = "basic" | "premium" | "elite";
export type MedicalPlanSlug =
  | "mock-med-neet-basic"
  | "mock-med-neet-premium"
  | "mock-med-neet-elite";

export interface MedicalPlanCategoryCount {
  key: "chapter" | "part-syllabus" | "full-mock" | "pyq";
  label: string;
  count: number;
  note?: string;
}

export interface MedicalPlanSpec {
  key: MedicalPlanKey;
  examTrack: "neet-ug";
  examLabel: "NEET UG";
  dbSeriesId: number;
  seriesId: MedicalPlanSlug;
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
  unitLabel: "Test Papers";
  headlineCountText: string;
  sessionNote?: string;
  tagline: string;
  breakdown: MedicalPlanCategoryCount[];
  features: string[];
  differencesHighlight: string[];
  hasAiBuilder: boolean;
  aiCredits?: number;
  aiCreditExplanation?: string;
}

export const NEET_PLAN_SPECS: Record<MedicalPlanKey, MedicalPlanSpec> = {
  basic: {
    key: "basic",
    examTrack: "neet-ug",
    examLabel: "NEET UG",
    dbSeriesId: 67,
    seriesId: "mock-med-neet-basic",
    freeMockTestId: "mock-med-1-test-1",
    freeMockSetLabel: "NEET UG Free Mock (180 Qs · 720 Marks)",
    name: "BASIC",
    title: "NEET UG Basic",
    badgeText: "Starter",
    priceInr: 699,
    originalPriceInr: 1299,
    billingLabel: "one-time",
    validityLabel: "Till NEET UG 2027 Exam Cycle",
    totalPapers: 25,
    unitLabel: "Test Papers",
    headlineCountText: "25 Test Papers",
    tagline:
      "Latest NTA NEET UG NCERT-aligned chapter, part-syllabus, full 180Q mocks & actual previous-year papers with standard explanations.",
    breakdown: [
      { key: "chapter", label: "Chapter-wise tests", count: 10 },
      { key: "part-syllabus", label: "Part syllabus tests", count: 5 },
      { key: "full-mock", label: "Full-length mock tests", count: 5 },
      {
        key: "pyq",
        label: "Previous year papers",
        count: 5,
        note: "Actual NEET UG PYQs",
      },
    ],
    features: [
      "Standard NCERT answer explanations",
      "Basic score & subject accuracy",
      "Physics, Chemistry, Botany & Zoology",
      "Actual previous-year papers (PYQs)",
      "Valid till NEET UG 2027 exam cycle",
    ],
    differencesHighlight: [
      "10 Chapter + 5 Part Syllabus Tests",
      "5 Full-Length Mocks (180 Qs) + 5 Actual PYQs",
      "Standard explanations & subject score summary",
    ],
    hasAiBuilder: false,
  },
  premium: {
    key: "premium",
    examTrack: "neet-ug",
    examLabel: "NEET UG",
    dbSeriesId: 68,
    seriesId: "mock-med-neet-premium",
    freeMockTestId: "mock-med-1-test-1",
    freeMockSetLabel: "NEET UG Free Mock (180 Qs · 720 Marks)",
    name: "PREMIUM",
    title: "NEET UG Premium",
    badgeText: "Most Popular",
    priceInr: 1199,
    originalPriceInr: 2399,
    billingLabel: "one-time",
    validityLabel: "Till NEET UG 2027 Exam Cycle",
    totalPapers: 50,
    unitLabel: "Test Papers",
    headlineCountText: "50 Test Papers",
    tagline:
      "Double the papers (50 tests) with step-by-step NCERT solutions, Botany & Zoology topic reports, Mistake Notebook & negative-marking time analytics.",
    breakdown: [
      { key: "chapter", label: "Chapter-wise tests", count: 25 },
      { key: "part-syllabus", label: "Part syllabus tests", count: 10 },
      { key: "full-mock", label: "Full-length mock tests", count: 10 },
      {
        key: "pyq",
        label: "Previous year papers",
        count: 5,
        note: "Actual NEET UG PYQs",
      },
    ],
    features: [
      "Detailed step-by-step NCERT solutions",
      "Statement-I/II & Assertion-Reason analysis",
      "Botany, Zoology, Physics & Chem chapter reports",
      "Mistake Notebook",
      "Speed & negative-marking analytics",
    ],
    differencesHighlight: [
      "25 Chapter + 10 Part Syllabus Tests",
      "10 Full-Length Mocks (180 Qs) + 5 Actual PYQs",
      "Mistake Notebook & Speed/Negative Analytics",
    ],
    hasAiBuilder: false,
  },
  elite: {
    key: "elite",
    examTrack: "neet-ug",
    examLabel: "NEET UG",
    dbSeriesId: 69,
    seriesId: "mock-med-neet-elite",
    freeMockTestId: "mock-med-1-test-1",
    freeMockSetLabel: "NEET UG Free Mock (180 Qs · 720 Marks)",
    name: "ELITE",
    title: "NEET UG Elite",
    badgeText: "AI Powered",
    priceInr: 1799,
    originalPriceInr: 3499,
    billingLabel: "one-time",
    validityLabel: "Till NEET UG 2027 Exam Cycle",
    totalPapers: 80,
    unitLabel: "Test Papers",
    headlineCountText: "80 Test Papers",
    tagline:
      "Complete 80-paper NCERT Class 11 & 12 mastery series plus AI Custom NCERT Test Builder with 20 AI custom test credits.",
    breakdown: [
      { key: "chapter", label: "Chapter-wise tests", count: 45 },
      { key: "part-syllabus", label: "Part syllabus tests", count: 15 },
      { key: "full-mock", label: "Full-length mock tests", count: 15 },
      {
        key: "pyq",
        label: "Previous year papers",
        count: 5,
        note: "Actual NEET UG PYQs",
      },
    ],
    features: [
      "Everything in Premium",
      "AI Custom NCERT Test Builder",
      "Custom question count (15–180 Qs)",
      "Multiple Botany, Zoology & PCB chapters",
      "Assertion-Reason & Statement difficulty tuning",
      "Weak-topic revision tests",
      "20 AI custom test credits",
    ],
    differencesHighlight: [
      "45 Chapter + 15 Part Syllabus Tests",
      "15 Full-Length Mocks (180 Qs) + 5 Actual PYQs",
      "AI Custom NCERT Test Builder + 20 AI Credits",
    ],
    hasAiBuilder: true,
    aiCredits: 20,
    aiCreditExplanation:
      "1 AI credit generates 1 complete customized NEET NCERT practice test paper with your chosen PCB/Botany/Zoology chapters, question count, and framing level.",
  },
};

export const ORDERED_MEDICAL_PLANS: MedicalPlanSpec[] = [
  NEET_PLAN_SPECS.basic,
  NEET_PLAN_SPECS.premium,
  NEET_PLAN_SPECS.elite,
];

export const MEDICAL_PLAN_SPECS = NEET_PLAN_SPECS;

export const MEDICAL_PLAN_BY_SERIES_ID: Record<string, MedicalPlanSpec> = {
  "mock-med-neet-basic": NEET_PLAN_SPECS.basic,
  "mock-med-neet-premium": NEET_PLAN_SPECS.premium,
  "mock-med-neet-elite": NEET_PLAN_SPECS.elite,
  "mock-med-basic": NEET_PLAN_SPECS.basic,
  "mock-med-premium": NEET_PLAN_SPECS.premium,
  "mock-med-elite": NEET_PLAN_SPECS.elite,
  "mock-med-1": NEET_PLAN_SPECS.premium,
  "67": NEET_PLAN_SPECS.basic,
  "68": NEET_PLAN_SPECS.premium,
  "69": NEET_PLAN_SPECS.elite,
};

export function resolveMedicalSeriesId(
  rawId: string | number | null | undefined
): number | null {
  if (rawId === null || rawId === undefined) return null;
  const s = String(rawId).trim().toLowerCase();
  if (!s) return null;

  if (s === "mock-med-neet-basic" || s === "mock-med-basic" || s === "67")
    return 67;
  if (
    s === "mock-med-neet-premium" ||
    s === "mock-med-premium" ||
    s === "mock-med-1" ||
    s === "68"
  )
    return 68;
  if (s === "mock-med-neet-elite" || s === "mock-med-elite" || s === "69")
    return 69;

  return null;
}
