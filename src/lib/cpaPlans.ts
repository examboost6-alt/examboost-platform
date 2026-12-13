export type CpaPlanKey = "basic" | "premium" | "elite";
export type CpaPlanSlug =
  | "mock-cpa-basic"
  | "mock-cpa-premium"
  | "mock-cpa-elite";

export interface CpaPlanCategoryCount {
  key: "mcq-drill" | "tbs-set" | "full-mock" | "aicpa-released";
  label: string;
  count: number;
  note?: string;
}

export interface CpaPlanSpec {
  key: CpaPlanKey;
  examTrack: "us-cpa";
  examLabel: "US CPA";
  dbSeriesId: number;
  seriesId: CpaPlanSlug;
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
  unitLabel: "Assessments";
  headlineCountText: string;
  sessionNote?: string;
  tagline: string;
  breakdown: CpaPlanCategoryCount[];
  features: string[];
  differencesHighlight: string[];
  hasAiBuilder: boolean;
  aiCredits?: number;
  aiCreditExplanation?: string;
}

export const CPA_PLAN_SPECS: Record<CpaPlanKey, CpaPlanSpec> = {
  basic: {
    key: "basic",
    examTrack: "us-cpa",
    examLabel: "US CPA",
    dbSeriesId: 70,
    seriesId: "mock-cpa-basic",
    freeMockTestId: "mock-cpa-basic-test-1",
    freeMockSetLabel: "US CPA Free Mock (MCQ + Diagram Exhibits · 75 Pass Scale)",
    name: "BASIC",
    title: "US CPA Basic",
    badgeText: "Starter",
    priceInr: 999,
    originalPriceInr: 1999,
    billingLabel: "one-time",
    validityLabel: "12 Months Access • All 4 CPA Sections",
    totalPapers: 25,
    unitLabel: "Assessments",
    headlineCountText: "25 Assessments",
    tagline:
      "AICPA Evolution Blueprint starter pack with section MCQ drills, Task-Based Simulations (TBS), 4-hour full mocks & released AICPA sample sets.",
    breakdown: [
      { key: "mcq-drill", label: "Blueprint MCQ Drills", count: 10 },
      { key: "tbs-set", label: "TBS Simulation Sets", count: 5 },
      { key: "full-mock", label: "Full 4-Hr Prometric Mocks", count: 6 },
      {
        key: "aicpa-released",
        label: "AICPA Released Sets",
        count: 4,
        note: "Authentic AICPA Released Qs",
      },
    ],
    features: [
      "Standard US GAAP, GAAS & IRC explanations",
      "Basic section score & 75-pass readiness check",
      "Covers FAR, AUD, REG + Choice of BAR / ISC / TCP",
      "Authentic AICPA released sample question sets",
      "12 months one-time access across all 4 sections",
    ],
    differencesHighlight: [
      "10 MCQ Drills + 5 Task-Based Simulations",
      "6 Full-Length Prometric Mocks + 4 AICPA Released Sets",
      "Standard solutions & 75-pass readiness indicator",
    ],
    hasAiBuilder: false,
  },
  premium: {
    key: "premium",
    examTrack: "us-cpa",
    examLabel: "US CPA",
    dbSeriesId: 55,
    seriesId: "mock-cpa-premium",
    freeMockTestId: "mock-cpa-premium-test-1",
    freeMockSetLabel: "US CPA Free Hard Exhibit Mock (All Basic Sets Included)",
    name: "PREMIUM",
    title: "US CPA Premium",
    badgeText: "Most Popular",
    priceInr: 1999,
    originalPriceInr: 3999,
    billingLabel: "one-time",
    validityLabel: "18 Months Access • All 4 CPA Sections",
    totalPapers: 50,
    unitLabel: "Assessments",
    headlineCountText: "50 Assessments",
    tagline:
      "Covers 100% of all Basic test series PLUS 25 hard multi-exhibit TBS packs, visual diagram simulations, Mistake Notebook & Testlet pacing.",
    breakdown: [
      { key: "mcq-drill", label: "Blueprint MCQ Drills", count: 20 },
      { key: "tbs-set", label: "TBS Simulation Sets", count: 12 },
      { key: "full-mock", label: "Full 4-Hr Prometric Mocks", count: 12 },
      {
        key: "aicpa-released",
        label: "AICPA Released Sets",
        count: 6,
        note: "Authentic AICPA Released Qs",
      },
    ],
    features: [
      "Covers 100% of all US CPA Basic drills, mocks & released sets",
      "Detailed ASC, PCAOB & IRC authoritative solutions",
      "Hard multi-exhibit Task-Based Simulation (TBS) & diagram breakdowns",
      "Blueprint Area-wise readiness report (0–99 scale)",
      "Mistake Notebook & Testlet 1–5 pacing analytics",
    ],
    differencesHighlight: [
      "Includes All 25 Basic Assessments + 25 Hard Advanced Packs",
      "20 MCQ Drills + 12 Exhibit & Diagram TBS Sets",
      "Mistake Notebook & Testlet 1–5 Time Analytics",
    ],
    hasAiBuilder: false,
  },
  elite: {
    key: "elite",
    examTrack: "us-cpa",
    examLabel: "US CPA",
    dbSeriesId: 56,
    seriesId: "mock-cpa-elite",
    freeMockTestId: "mock-cpa-elite-test-1",
    freeMockSetLabel: "US CPA Hardest Simulation Trial (All Basic + Premium Included)",
    name: "ELITE",
    title: "US CPA Elite",
    badgeText: "AI Powered • Hardest",
    priceInr: 2999,
    originalPriceInr: 5999,
    billingLabel: "one-time",
    validityLabel: "24 Months Access • All 4 CPA Sections",
    totalPapers: 80,
    unitLabel: "Assessments",
    headlineCountText: "80 Assessments",
    tagline:
      "Hardest-level 80-assessment Prometric suite covering 100% of Basic & Premium series PLUS 30 expert multi-exhibit case TBS mocks + 20 AI custom test credits.",
    breakdown: [
      { key: "mcq-drill", label: "Blueprint MCQ Drills", count: 35 },
      { key: "tbs-set", label: "Hard Exhibit TBS Sets", count: 20 },
      { key: "full-mock", label: "Full 4-Hr Prometric Mocks", count: 18 },
      {
        key: "aicpa-released",
        label: "AICPA Released Sets",
        count: 7,
        note: "Authentic AICPA Released Qs",
      },
    ],
    features: [
      "Includes every assessment from Basic & Premium (all 50+ sets included)",
      "30 extra hardest-difficulty multi-exhibit & diagram simulations",
      "AI Custom CPA Test Builder with 20 AI custom test credits",
      "FAR, AUD, REG, BAR, ISC & TCP topic selector",
      "Application / Analysis / Evaluation difficulty tuning",
      "Weak-Blueprint remediation tests & 24 months validity",
    ],
    differencesHighlight: [
      "Covers 100% Basic & Premium + 30 Hardest Case Simulations",
      "35 MCQ Drills + 20 Diagram & Exhibit TBS Sets",
      "AI Custom CPA Test Builder + 20 AI Credits",
    ],
    hasAiBuilder: true,
    aiCredits: 20,
    aiCreditExplanation:
      "1 AI credit generates 1 complete customized US CPA practice test across your chosen Core or Discipline Blueprint areas, question count, and MCQ/TBS mix.",
  },
};

export const ORDERED_CPA_PLANS: CpaPlanSpec[] = [
  CPA_PLAN_SPECS.basic,
  CPA_PLAN_SPECS.premium,
  CPA_PLAN_SPECS.elite,
];

export const CPA_PLAN_BY_SERIES_ID: Record<string, CpaPlanSpec> = {
  "mock-cpa-basic": CPA_PLAN_SPECS.basic,
  "mock-cpa-premium": CPA_PLAN_SPECS.premium,
  "mock-cpa-elite": CPA_PLAN_SPECS.elite,
  "us-cpa-basic": CPA_PLAN_SPECS.basic,
  "us-cpa-premium": CPA_PLAN_SPECS.premium,
  "us-cpa-elite": CPA_PLAN_SPECS.elite,
  "70": CPA_PLAN_SPECS.basic,
  "55": CPA_PLAN_SPECS.premium,
  "56": CPA_PLAN_SPECS.elite,
};

export function resolveCpaSeriesId(
  rawId: string | number | null | undefined
): number | null {
  if (rawId === null || rawId === undefined) return null;
  const s = String(rawId).trim().toLowerCase();
  if (!s) return null;

  if (s === "mock-cpa-basic" || s === "us-cpa-basic" || s === "70") return 70;
  if (s === "mock-cpa-premium" || s === "us-cpa-premium" || s === "55")
    return 55;
  if (s === "mock-cpa-elite" || s === "us-cpa-elite" || s === "56") return 56;

  return null;
}
