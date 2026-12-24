export type CpaPlanKey = "basic" | "premium" | "elite";
export type CpaSectionPackKey = "far" | "aud" | "reg" | "bar" | "isc" | "tcp";

export type CpaPlanSlug =
  | "mock-cpa-basic"
  | "mock-cpa-premium"
  | "mock-cpa-elite"
  | "mock-cpa-far-pack"
  | "mock-cpa-aud-pack"
  | "mock-cpa-reg-pack"
  | "mock-cpa-bar-pack"
  | "mock-cpa-isc-pack"
  | "mock-cpa-tcp-pack";

export interface CpaPlanCategoryCount {
  key: "mcq-drill" | "tbs-set" | "full-mock" | "aicpa-released";
  label: string;
  count: number;
  note?: string;
}

export interface CpaPlanSpec {
  key: CpaPlanKey | CpaSectionPackKey;
  examTrack: "us-cpa";
  examLabel: "US CPA";
  dbSeriesId: number;
  seriesId: CpaPlanSlug;
  freeMockTestId: string;
  freeMockSetLabel: string;
  name: string;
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
  sectionFocus?: "FAR" | "AUD" | "REG" | "BAR" | "ISC" | "TCP";
  isSectionPack?: boolean;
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
      "Free CPA Exam Readiness Diagnostic Assessment included",
      "Downloadable PDF Progress Report & Section Completion Tracker",
      "Standard US GAAP, GAAS & IRC explanations + Explain My Answer",
      "Covers FAR, AUD, REG + Choice of BAR / ISC / TCP",
      "12 months one-time access across all 4 sections",
    ],
    differencesHighlight: [
      "10 MCQ Drills + 5 Task-Based Simulations",
      "6 Full-Length Prometric Mocks + 4 AICPA Released Sets",
      "Free Diagnostic + Downloadable Progress Report",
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
      "Covers 100% of Basic PLUS 25 hard multi-exhibit TBS packs, 30-day Personalized Study Planner, Blueprint Heatmap, Mistake Recovery & Testlet pacing.",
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
      "Covers 100% of Basic + 30-Day Personalized Study Planner",
      "Blueprint Heatmap (Green/Yellow/Red) & CPA Readiness Score",
      "Smart Revision Flashcards (1d / 3d / 7d / 14d spaced repetition)",
      "Journal Entry Lab, TBS Practice Lab & Mock vs Mock Comparison",
      "Downloadable PDF Progress Report + ExamBoost Certificates",
    ],
    differencesHighlight: [
      "Includes All 25 Basic Assessments + 25 Hard Advanced Packs",
      "30-Day Personalized Study Planner + Blueprint Heatmap",
      "Journal Entry Lab, Smart Flashcards & Mistake Recovery",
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
      "Hardest-level 80-assessment Prometric suite covering 100% of Basic & Premium PLUS 30 expert case TBS mocks, 20 AI custom credits, CPA AI Tutor & weak-topic remediation.",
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
      "AI Custom CPA Test Builder (20 AI credits) + Weak-Topic Remediation",
      "Verified CPA AI Tutor (restricted to AICPA Blueprint course content)",
      "Full Study Planner, Readiness Score, Heatmap, JE & TBS Labs",
      "Downloadable PDF Progress Report, Leaderboard & 24 months validity",
    ],
    differencesHighlight: [
      "Covers 100% Basic & Premium + 30 Hardest Case Simulations",
      "20 AI Custom Credits + Weak-Topic Mistake Recovery Drills",
      "CPA AI Tutor + 24 Months Full Access",
    ],
    hasAiBuilder: true,
    aiCredits: 20,
    aiCreditExplanation:
      "1 AI credit generates 1 complete customized US CPA practice test across your chosen Core or Discipline Blueprint areas, question count, and MCQ/TBS mix.",
  },
};

export const CPA_SECTION_PACK_SPECS: Record<CpaSectionPackKey, CpaPlanSpec> = {
  far: {
    key: "far",
    examTrack: "us-cpa",
    examLabel: "US CPA",
    dbSeriesId: 71,
    seriesId: "mock-cpa-far-pack",
    freeMockTestId: "mock-cpa-far-pack-test-1",
    freeMockSetLabel: "Free FAR Diagnostic Mock (50 MCQs + 7 TBS)",
    name: "FAR PACK",
    title: "FAR Practice Pack",
    badgeText: "Section Pack • Core",
    priceInr: 499,
    originalPriceInr: 999,
    billingLabel: "one-time",
    validityLabel: "6 Months Access • FAR Section Only",
    totalPapers: 15,
    unitLabel: "Assessments",
    headlineCountText: "15 FAR Assessments",
    tagline:
      "Targeted US GAAP mastery for candidates focusing on Financial Accounting & Reporting (ASC 606, ASC 842, Bonds, Consolidations, GASB).",
    breakdown: [
      { key: "mcq-drill", label: "FAR MCQ Drills", count: 6 },
      { key: "tbs-set", label: "FAR Exhibit TBS Sets", count: 4 },
      { key: "full-mock", label: "Full 4-Hr FAR Mocks", count: 3 },
      { key: "aicpa-released", label: "FAR AICPA Released", count: 2 },
    ],
    features: [
      "15 focused FAR assessments (MCQs + Multi-Exhibit TBS)",
      "Journal Entry Lab + Built-in Spreadsheet & Tape Calculator",
      "FAR Blueprint Heatmap, Explain My Answer & PDF Progress Report",
      "Free Diagnostic Assessment + 6 months validity",
    ],
    differencesHighlight: [
      "6 FAR MCQ Drills + 4 Exhibit TBS Sets",
      "3 Full 4-Hr FAR Prometric Mocks + 2 AICPA Sets",
    ],
    hasAiBuilder: false,
    sectionFocus: "FAR",
    isSectionPack: true,
  },
  aud: {
    key: "aud",
    examTrack: "us-cpa",
    examLabel: "US CPA",
    dbSeriesId: 72,
    seriesId: "mock-cpa-aud-pack",
    freeMockTestId: "mock-cpa-aud-pack-test-1",
    freeMockSetLabel: "Free AUD Diagnostic Mock (78 MCQs + 7 TBS)",
    name: "AUD PACK",
    title: "AUD Practice Pack",
    badgeText: "Section Pack • Core",
    priceInr: 499,
    originalPriceInr: 999,
    billingLabel: "one-time",
    validityLabel: "6 Months Access • AUD Section Only",
    totalPapers: 15,
    unitLabel: "Assessments",
    headlineCountText: "15 AUD Assessments",
    tagline:
      "Focused Auditing & Attestation bank covering AICPA GAAS, PCAOB AS 2201, AU-C 705 Opinions, MUS Sampling & SOC engagements.",
    breakdown: [
      { key: "mcq-drill", label: "AUD MCQ Drills", count: 6 },
      { key: "tbs-set", label: "AUD Exhibit TBS Sets", count: 4 },
      { key: "full-mock", label: "Full 4-Hr AUD Mocks", count: 3 },
      { key: "aicpa-released", label: "AUD AICPA Released", count: 2 },
    ],
    features: [
      "15 focused AUD assessments (MCQs + Audit Opinion TBS)",
      "AU-C 705 & COSO visual flowcharts + Mistake Recovery",
      "AUD Blueprint Heatmap, Explain My Answer & PDF Progress Report",
      "Free Diagnostic Assessment + 6 months validity",
    ],
    differencesHighlight: [
      "6 AUD MCQ Drills + 4 Audit TBS Sets",
      "3 Full 4-Hr AUD Prometric Mocks + 2 AICPA Sets",
    ],
    hasAiBuilder: false,
    sectionFocus: "AUD",
    isSectionPack: true,
  },
  reg: {
    key: "reg",
    examTrack: "us-cpa",
    examLabel: "US CPA",
    dbSeriesId: 73,
    seriesId: "mock-cpa-reg-pack",
    freeMockTestId: "mock-cpa-reg-pack-test-1",
    freeMockSetLabel: "Free REG Diagnostic Mock (72 MCQs + 8 TBS)",
    name: "REG PACK",
    title: "REG Practice Pack",
    badgeText: "Section Pack • Core",
    priceInr: 499,
    originalPriceInr: 999,
    billingLabel: "one-time",
    validityLabel: "6 Months Access • REG Section Only",
    totalPapers: 15,
    unitLabel: "Assessments",
    headlineCountText: "15 REG Assessments",
    tagline:
      "Master US Federal Taxation & Business Law: IRC §351/§357(c), §1031 Exchanges, Entity Basis, Circular 230 & UCC rules.",
    breakdown: [
      { key: "mcq-drill", label: "REG MCQ Drills", count: 6 },
      { key: "tbs-set", label: "REG Tax TBS Sets", count: 4 },
      { key: "full-mock", label: "Full 4-Hr REG Mocks", count: 3 },
      { key: "aicpa-released", label: "REG AICPA Released", count: 2 },
    ],
    features: [
      "15 focused REG assessments (Individual, Entity Tax & Law)",
      "Tax Basis & Boot Calculation TBS with Spreadsheet",
      "REG Blueprint Heatmap, Explain My Answer & PDF Progress Report",
      "Free Diagnostic Assessment + 6 months validity",
    ],
    differencesHighlight: [
      "6 REG MCQ Drills + 4 Tax TBS Sets",
      "3 Full 4-Hr REG Prometric Mocks + 2 AICPA Sets",
    ],
    hasAiBuilder: false,
    sectionFocus: "REG",
    isSectionPack: true,
  },
  bar: {
    key: "bar",
    examTrack: "us-cpa",
    examLabel: "US CPA",
    dbSeriesId: 74,
    seriesId: "mock-cpa-bar-pack",
    freeMockTestId: "mock-cpa-bar-pack-test-1",
    freeMockSetLabel: "Free BAR Diagnostic Mock (50 MCQs + 7 TBS)",
    name: "BAR PACK",
    title: "BAR Practice Pack",
    badgeText: "Discipline Pack",
    priceInr: 399,
    originalPriceInr: 799,
    billingLabel: "one-time",
    validityLabel: "6 Months Access • BAR Discipline Only",
    totalPapers: 12,
    unitLabel: "Assessments",
    headlineCountText: "12 BAR Assessments",
    tagline:
      "Dedicated Business Analysis & Reporting pack: WACC, cost variances, technical ASC derivations & state/local GASB CAFR analysis.",
    breakdown: [
      { key: "mcq-drill", label: "BAR MCQ Drills", count: 5 },
      { key: "tbs-set", label: "BAR Exhibit TBS Sets", count: 3 },
      { key: "full-mock", label: "Full 4-Hr BAR Mocks", count: 3 },
      { key: "aicpa-released", label: "BAR AICPA Released", count: 1 },
    ],
    features: [
      "12 focused BAR assessments (50% MCQ + 50% TBS)",
      "GASB & Prospective Financial Analysis TBS exhibits",
      "BAR Blueprint Heatmap & Downloadable PDF Progress Report",
      "Free Diagnostic Assessment + 6 months validity",
    ],
    differencesHighlight: [
      "5 BAR MCQ Drills + 3 Exhibit TBS Sets",
      "3 Full 4-Hr BAR Mocks + 1 AICPA Released Set",
    ],
    hasAiBuilder: false,
    sectionFocus: "BAR",
    isSectionPack: true,
  },
  isc: {
    key: "isc",
    examTrack: "us-cpa",
    examLabel: "US CPA",
    dbSeriesId: 75,
    seriesId: "mock-cpa-isc-pack",
    freeMockTestId: "mock-cpa-isc-pack-test-1",
    freeMockSetLabel: "Free ISC Diagnostic Mock (82 MCQs + 6 TBS)",
    name: "ISC PACK",
    title: "ISC Practice Pack",
    badgeText: "Discipline Pack",
    priceInr: 399,
    originalPriceInr: 799,
    billingLabel: "one-time",
    validityLabel: "6 Months Access • ISC Discipline Only",
    totalPapers: 12,
    unitLabel: "Assessments",
    headlineCountText: "12 ISC Assessments",
    tagline:
      "Information Systems & Controls focus: SOC 1/SOC 2 Type II, cybersecurity risk, RBAC, RTO/RPO disaster recovery & ITGC controls.",
    breakdown: [
      { key: "mcq-drill", label: "ISC MCQ Drills", count: 5 },
      { key: "tbs-set", label: "ISC Case TBS Sets", count: 3 },
      { key: "full-mock", label: "Full 4-Hr ISC Mocks", count: 3 },
      { key: "aicpa-released", label: "ISC AICPA Released", count: 1 },
    ],
    features: [
      "12 focused ISC assessments (60% MCQ + 40% TBS)",
      "SOC Reporting, SLA Penalty & BIA Loss TBS exhibits",
      "ISC Blueprint Heatmap & Downloadable PDF Progress Report",
      "Free Diagnostic Assessment + 6 months validity",
    ],
    differencesHighlight: [
      "5 ISC MCQ Drills + 3 Case TBS Sets",
      "3 Full 4-Hr ISC Mocks + 1 AICPA Released Set",
    ],
    hasAiBuilder: false,
    sectionFocus: "ISC",
    isSectionPack: true,
  },
  tcp: {
    key: "tcp",
    examTrack: "us-cpa",
    examLabel: "US CPA",
    dbSeriesId: 76,
    seriesId: "mock-cpa-tcp-pack",
    freeMockTestId: "mock-cpa-tcp-pack-test-1",
    freeMockSetLabel: "Free TCP Diagnostic Mock (68 MCQs + 7 TBS)",
    name: "TCP PACK",
    title: "TCP Practice Pack",
    badgeText: "Discipline Pack",
    priceInr: 399,
    originalPriceInr: 799,
    billingLabel: "one-time",
    validityLabel: "6 Months Access • TCP Discipline Only",
    totalPapers: 12,
    unitLabel: "Assessments",
    headlineCountText: "12 TCP Assessments",
    tagline:
      "Tax Compliance & Planning mastery: S-Corp/C-Corp/Partnership tax structuring, §351/§357(c), gift/estate & high-net-worth tax planning.",
    breakdown: [
      { key: "mcq-drill", label: "TCP MCQ Drills", count: 5 },
      { key: "tbs-set", label: "TCP Tax TBS Sets", count: 3 },
      { key: "full-mock", label: "Full 4-Hr TCP Mocks", count: 3 },
      { key: "aicpa-released", label: "TCP AICPA Released", count: 1 },
    ],
    features: [
      "12 focused TCP assessments (50% MCQ + 50% TBS)",
      "Entity Restructuring, Basis & §1031 TBS scenarios",
      "TCP Blueprint Heatmap & Downloadable PDF Progress Report",
      "Free Diagnostic Assessment + 6 months validity",
    ],
    differencesHighlight: [
      "5 TCP MCQ Drills + 3 Tax TBS Sets",
      "3 Full 4-Hr TCP Mocks + 1 AICPA Released Set",
    ],
    hasAiBuilder: false,
    sectionFocus: "TCP",
    isSectionPack: true,
  },
};

export const ORDERED_CPA_PLANS: CpaPlanSpec[] = [
  CPA_PLAN_SPECS.basic,
  CPA_PLAN_SPECS.premium,
  CPA_PLAN_SPECS.elite,
];

export const ORDERED_CPA_SECTION_PACKS: CpaPlanSpec[] = [
  CPA_SECTION_PACK_SPECS.far,
  CPA_SECTION_PACK_SPECS.aud,
  CPA_SECTION_PACK_SPECS.reg,
  CPA_SECTION_PACK_SPECS.bar,
  CPA_SECTION_PACK_SPECS.isc,
  CPA_SECTION_PACK_SPECS.tcp,
];

export const ALL_CPA_PRODUCTS: CpaPlanSpec[] = [
  ...ORDERED_CPA_PLANS,
  ...ORDERED_CPA_SECTION_PACKS,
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
  "mock-cpa-far-pack": CPA_SECTION_PACK_SPECS.far,
  "mock-cpa-aud-pack": CPA_SECTION_PACK_SPECS.aud,
  "mock-cpa-reg-pack": CPA_SECTION_PACK_SPECS.reg,
  "mock-cpa-bar-pack": CPA_SECTION_PACK_SPECS.bar,
  "mock-cpa-isc-pack": CPA_SECTION_PACK_SPECS.isc,
  "mock-cpa-tcp-pack": CPA_SECTION_PACK_SPECS.tcp,
  "71": CPA_SECTION_PACK_SPECS.far,
  "72": CPA_SECTION_PACK_SPECS.aud,
  "73": CPA_SECTION_PACK_SPECS.reg,
  "74": CPA_SECTION_PACK_SPECS.bar,
  "75": CPA_SECTION_PACK_SPECS.isc,
  "76": CPA_SECTION_PACK_SPECS.tcp,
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
  if (s === "mock-cpa-far-pack" || s === "us-cpa-far-pack" || s === "71")
    return 71;
  if (s === "mock-cpa-aud-pack" || s === "us-cpa-aud-pack" || s === "72")
    return 72;
  if (s === "mock-cpa-reg-pack" || s === "us-cpa-reg-pack" || s === "73")
    return 73;
  if (s === "mock-cpa-bar-pack" || s === "us-cpa-bar-pack" || s === "74")
    return 74;
  if (s === "mock-cpa-isc-pack" || s === "us-cpa-isc-pack" || s === "75")
    return 75;
  if (s === "mock-cpa-tcp-pack" || s === "us-cpa-tcp-pack" || s === "76")
    return 76;

  return null;
}
