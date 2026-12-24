import type { ExamData } from "@/app/dashboard/dashboardData";
import type { StoredTestAttempt } from "@/lib/studentEntitlements";
import type { QuestionType } from "@/app/test/[testId]/mockData";
import type { CpaSectionCode } from "@/app/test/[testId]/cpaBlueprintConfig";
import {
  generateParametricCpaMcq,
  generateParametricCpaTbs,
} from "@/app/test/[testId]/cpaParametricBank";

export type CpaDisciplineChoice = "BAR" | "ISC" | "TCP";

export type HeatmapStatus = "green" | "yellow" | "red" | "untested";

export interface BlueprintHeatmapItem {
  id: string;
  section: "FAR" | "AUD" | "REG" | CpaDisciplineChoice;
  areaCode: string;
  topic: string;
  accuracy: number | null;
  attempts: number;
  status: HeatmapStatus;
  weightPct: string;
}

export interface CpaSectionReadiness {
  section: "FAR" | "AUD" | "REG" | CpaDisciplineChoice;
  label: string;
  readinessScore: number;
  accuracy: number;
  assessmentsDone: number;
  targetAssessments: number;
  projectedScaled: number;
  status: "Exam Ready (75+)" | "Approaching Target" | "Needs Foundation";
  weakTopics: string[];
}

export interface CpaReadinessSummary {
  overallReadiness: number;
  projectedScaledScore: number;
  targetScore: number;
  passProbabilityLabel: string;
  sections: CpaSectionReadiness[];
  weakAreas: BlueprintHeatmapItem[];
}

export type MistakeCategory =
  | "Conceptual mistake"
  | "Calculation mistake"
  | "Misreading question"
  | "Time management"
  | "Incorrect accounting treatment";

export interface FlashcardItem {
  id: string;
  section: string;
  topic: string;
  frontQuestion: string;
  backAnswer: string;
  ruleSummary: string;
  trapNote: string;
  intervalDays: 1 | 3 | 7 | 14;
  nextReviewAt: string;
  lastReviewedAt: string;
  masteryCount: number;
}

export interface ExplainMyAnswerDetail {
  whyCorrectRight: string;
  otherOptionsWrong: { label: string; text: string; reason: string }[];
  accountingRule: string;
  examTrap: string;
}

export interface StudyPlannerDay {
  day: number;
  dateLabel: string;
  isoDate: string;
  section: string;
  focusTopic: string;
  taskType: "Concept + MCQs" | "TBS Practice Lab" | "Full 4-Hr Mock" | "Spaced Revision";
  targetMinutes: number;
  completed?: boolean;
}

export interface MockComparisonRow {
  attemptId: string;
  testTitle: string;
  completedAt: string;
  score: number;
  accuracy: number;
  timeTakenMinutes: number;
  unattempted: number;
  correct: number;
  incorrect: number;
  deltaFromPrev: number | null;
}

export interface JournalEntryLineTarget {
  account: string;
  debit: number;
  credit: number;
}

export interface JournalEntryLabScenario {
  id: string;
  section: "FAR" | "BAR";
  topic: string;
  ruleRef: string;
  difficulty: "Moderate" | "Hard";
  prompt: string;
  availableAccounts: string[];
  expectedLines: JournalEntryLineTarget[];
  explanation: string;
  examTrap: string;
}

export interface TbsLabScenario {
  id: string;
  section: "FAR" | "AUD" | "REG" | "ISC";
  title: string;
  exhibitTitle: string;
  diagramId?: string;
  researchPrompt: string;
  authoritativeCode: string;
  scenarioPrompt: string;
  tasks: {
    id: string;
    label: string;
    placeholder: string;
    expectedAnswer: string;
    unit: "USD" | "TEXT";
  }[];
  explanation: string;
}

export interface CpaDiagnosticResult {
  completedAt: string;
  discipline: CpaDisciplineChoice;
  overallScore: number;
  sectionScores: Record<"FAR" | "AUD" | "REG" | "DISCIPLINE", number>;
  weakestTopics: { topic: string; section: string; score: number }[];
  recommendedHours: { section: string; hours: number }[];
  roadmap: string[];
}

export const BLUEPRINT_TOPIC_CATALOG: {
  id: string;
  section: "FAR" | "AUD" | "REG" | CpaDisciplineChoice;
  areaCode: string;
  topic: string;
  weightPct: string;
  keywords: string[];
}[] = [
  { id: "far-leases", section: "FAR", areaCode: "FAR Area III", topic: "Leases (ASC 842)", weightPct: "10–15%", keywords: ["lease", "rou", "842"] },
  { id: "far-bonds", section: "FAR", areaCode: "FAR Area II", topic: "Bonds & Debt (ASC 835)", weightPct: "8–12%", keywords: ["bond", "effective interest", "extinguishment", "debt"] },
  { id: "far-consol", section: "FAR", areaCode: "FAR Area I", topic: "Consolidations (ASC 805)", weightPct: "10–15%", keywords: ["consolidation", "goodwill", "intercompany", "805", "810"] },
  { id: "far-rev", section: "FAR", areaCode: "FAR Area II", topic: "Revenue Recognition (ASC 606)", weightPct: "10–15%", keywords: ["606", "revenue", "ssp", "over-time"] },
  { id: "far-tax", section: "FAR", areaCode: "FAR Area III", topic: "Income Taxes (ASC 740)", weightPct: "8–12%", keywords: ["740", "deferred tax", "dta", "dtl"] },
  { id: "far-cf", section: "FAR", areaCode: "FAR Area I", topic: "Cash Flows & EPS (ASC 230/260)", weightPct: "10–12%", keywords: ["cash flow", "230", "eps", "diluted", "operating income", "t-account"] },
  { id: "far-gasb", section: "FAR", areaCode: "FAR Area IV", topic: "Governmental & NFP (GASB/958)", weightPct: "10–15%", keywords: ["gasb", "modified accrual", "governmental", "nfp"] },
  { id: "far-cecl", section: "FAR", areaCode: "FAR Area II", topic: "Receivables & CECL (ASC 326)", weightPct: "5–10%", keywords: ["cecl", "326", "credit loss", "allowance"] },

  { id: "aud-opinions", section: "AUD", areaCode: "AUD Area IV", topic: "Audit Reports & Opinions (AU-C 705)", weightPct: "15–25%", keywords: ["705", "opinion", "adverse", "disclaimer", "qualified"] },
  { id: "aud-coso", section: "AUD", areaCode: "AUD Area II", topic: "Internal Control & COSO", weightPct: "25–35%", keywords: ["coso", "segregation", "control", "2201", "icfr"] },
  { id: "aud-sampling", section: "AUD", areaCode: "AUD Area III", topic: "Audit Sampling & Evidence (MUS)", weightPct: "25–35%", keywords: ["mus", "sampling", "vouching", "tracing", "audit risk"] },
  { id: "aud-ethics", section: "AUD", areaCode: "AUD Area I", topic: "AICPA Ethics & Independence", weightPct: "15–25%", keywords: ["independence", "ethics", "ssars", "ssae", "review"] },

  { id: "reg-351", section: "REG", areaCode: "REG Area IV", topic: "Corporate Formation (§351 / §357)", weightPct: "15–25%", keywords: ["351", "357", "boot", "corporate formation"] },
  { id: "reg-1031", section: "REG", areaCode: "REG Area III", topic: "Property & §1031 / MACRS", weightPct: "12–22%", keywords: ["1031", "like-kind", "macrs", "property"] },
  { id: "reg-scorp", section: "REG", areaCode: "REG Area IV", topic: "S-Corp & Partnership Basis", weightPct: "15–25%", keywords: ["s-corp", "partnership", "basis", "k-1", "751"] },
  { id: "reg-ethics", section: "REG", areaCode: "REG Area I", topic: "Circular 230 & Business Law", weightPct: "20–30%", keywords: ["circular 230", "preparer", "charitable", "ucc", "6694"] },

  { id: "bar-wacc", section: "BAR", areaCode: "BAR Area I", topic: "Financial Analysis, WACC & Break-Even", weightPct: "40–50%", keywords: ["wacc", "break-even", "variance", "prospective"] },
  { id: "bar-gasb", section: "BAR", areaCode: "BAR Area III", topic: "State & Local Govt CAFR / Net Position", weightPct: "20–30%", keywords: ["gasb", "net position", "enterprise"] },
  { id: "isc-soc", section: "ISC", areaCode: "ISC Area III", topic: "SOC 1 / SOC 2 / SOC 3 Reporting", weightPct: "25–35%", keywords: ["soc 1", "soc 2", "sla", "availability"] },
  { id: "isc-sec", section: "ISC", areaCode: "ISC Area II", topic: "Cybersecurity, RBAC & RTO/RPO", weightPct: "35–45%", keywords: ["rto", "rpo", "rbac", "bia", "breach", "itgc"] },
  { id: "tcp-plan", section: "TCP", areaCode: "TCP Area I–II", topic: "Entity Tax Planning & Restructuring", weightPct: "50–60%", keywords: ["s-corporation", "351", "1031", "tax planning", "entity"] },
];

export function computeBlueprintHeatmap(
  examData: ExamData,
  discipline: CpaDisciplineChoice = "BAR"
): BlueprintHeatmapItem[] {
  const relevantCatalog = BLUEPRINT_TOPIC_CATALOG.filter(
    (item) =>
      item.section === "FAR" ||
      item.section === "AUD" ||
      item.section === "REG" ||
      item.section === discipline
  );

  const topicStats = examData.topicStrengths || [];

  return relevantCatalog.map((item) => {
    const matched = topicStats.filter((t) => {
      const hay = `${t.topic} ${t.subject}`.toLowerCase();
      return item.keywords.some((kw) => hay.includes(kw));
    });

    if (matched.length === 0) {
      return {
        id: item.id,
        section: item.section,
        areaCode: item.areaCode,
        topic: item.topic,
        accuracy: null,
        attempts: 0,
        status: "untested",
        weightPct: item.weightPct,
      };
    }

    const avgAcc = Math.round(
      matched.reduce((sum, m) => sum + Number(m.mastery || 0), 0) / matched.length
    );

    const status: HeatmapStatus =
      avgAcc >= 75 ? "green" : avgAcc >= 55 ? "yellow" : "red";

    return {
      id: item.id,
      section: item.section,
      areaCode: item.areaCode,
      topic: item.topic,
      accuracy: avgAcc,
      attempts: matched.length,
      status,
      weightPct: item.weightPct,
    };
  });
}

export function computeCpaReadinessSummary(
  examData: ExamData,
  discipline: CpaDisciplineChoice = "BAR",
  diagnostic?: CpaDiagnosticResult | null
): CpaReadinessSummary {
  const heatmap = computeBlueprintHeatmap(examData, discipline);
  const trackedSections: ("FAR" | "AUD" | "REG" | CpaDisciplineChoice)[] = [
    "FAR",
    "AUD",
    "REG",
    discipline,
  ];

  const sections: CpaSectionReadiness[] = trackedSections.map((sec) => {
    const isDisc = sec === discipline;
    const perfMatch = examData.subjectPerformance.find((s) =>
      isDisc ? s.subject === "Discipline" || s.subject === sec : s.subject === sec
    );
    const doneMocks = examData.mockPapers.filter(
      (p) => p.status === "completed" && p.title.toUpperCase().includes(sec)
    ).length;
    const totalSecMocks = Math.max(
      1,
      examData.mockPapers.filter((p) => p.title.toUpperCase().includes(sec)).length
    );

    const diagScore = diagnostic
      ? sec === "FAR" || sec === "AUD" || sec === "REG"
        ? diagnostic.sectionScores[sec]
        : diagnostic.sectionScores.DISCIPLINE
      : 0;

    const liveAcc = perfMatch && perfMatch.questionsAttempted > 0 ? perfMatch.accuracy : 0;
    const baseAcc = liveAcc > 0 ? liveAcc : diagScore;
    const completionBoost = Math.min(12, Math.round((doneMocks / totalSecMocks) * 12));
    const readinessScore =
      baseAcc > 0 ? Math.min(99, Math.round(baseAcc * 0.88 + completionBoost)) : 0;
    const projectedScaled =
      readinessScore > 0 ? Math.min(99, Math.max(35, Math.round(readinessScore * 0.99))) : 0;

    const weakTopics = heatmap
      .filter((h) => h.section === sec && (h.status === "red" || h.status === "yellow"))
      .map((h) => h.topic);

    const status: CpaSectionReadiness["status"] =
      projectedScaled >= 75
        ? "Exam Ready (75+)"
        : projectedScaled >= 55
          ? "Approaching Target"
          : "Needs Foundation";

    return {
      section: sec,
      label:
        sec === "FAR"
          ? "Financial Accounting & Reporting"
          : sec === "AUD"
            ? "Auditing & Attestation"
            : sec === "REG"
              ? "Taxation & Regulation"
              : `${sec} Discipline`,
      readinessScore,
      accuracy: baseAcc,
      assessmentsDone: doneMocks,
      targetAssessments: totalSecMocks,
      projectedScaled,
      status,
      weakTopics,
    };
  });

  const activeSections = sections.filter((s) => s.readinessScore > 0);
  const overallReadiness =
    activeSections.length > 0
      ? Math.round(
          activeSections.reduce((sum, s) => sum + s.readinessScore, 0) /
            activeSections.length
        )
      : examData.stats.currentAvgScore || 0;

  const projectedScaledScore =
    examData.stats.currentAvgScore > 0
      ? examData.stats.currentAvgScore
      : activeSections.length > 0
        ? Math.round(
            activeSections.reduce((sum, s) => sum + s.projectedScaled, 0) /
              activeSections.length
          )
        : 0;

  const passProbabilityLabel =
    projectedScaledScore >= 80
      ? "High Pass Probability (80+ Zone)"
      : projectedScaledScore >= 75
        ? "Exam Day Ready (75+ Target Met)"
        : projectedScaledScore >= 60
          ? "Building Momentum (Focus on Red Blueprint Topics)"
          : "Foundation Stage — Complete Diagnostic & Weekly Mocks";

  const weakAreas = heatmap
    .filter((h) => h.status === "red" || h.status === "yellow")
    .sort((a, b) => (a.accuracy ?? 999) - (b.accuracy ?? 999));

  return {
    overallReadiness,
    projectedScaledScore,
    targetScore: 75,
    passProbabilityLabel,
    sections,
    weakAreas,
  };
}

export function categorizeCpaMistake(
  questionText: string,
  topic: string,
  type: "MCQ" | "Numerical" | string,
  studentAnswer: string
): MistakeCategory {
  const hay = `${questionText} ${topic}`.toLowerCase();
  if (!studentAnswer || studentAnswer === "Unattempted" || studentAnswer === "Not Attempted") {
    return "Time management";
  }
  if (/ignoring|excluding|except|not|least|false|incorrect/i.test(hay)) {
    return "Misreading question";
  }
  if (
    type === "Numerical" ||
    /calculate|compute|effective interest|wacc|diluted eps|amortiz|goodwill|basis|gain/i.test(
      hay
    )
  ) {
    return "Calculation mistake";
  }
  if (/journal|debit|credit|rou|asc|classify|elimination|restatement|prospective|retrospective/i.test(hay)) {
    return "Incorrect accounting treatment";
  }
  return "Conceptual mistake";
}

export function buildExplainMyAnswer(q: QuestionType): ExplainMyAnswerDetail {
  const accountingRule =
    q.formula ||
    "AICPA CPA Evolution Blueprint — Authoritative US GAAP (FASB ASC), GAAS (AU-C / PCAOB), or IRC";
  const examTrap =
    q.mistakeHintEn ||
    "Watch for scope vs. GAAP misstatement distinctions, timing cutoffs (60-day rule / effective dates), and signs (+/-) on incentives, boot, or contra-accounts.";

  const whyCorrectRight =
    q.solutionEn ||
    `Option ${q.correctOption ?? q.correctAnswer} directly satisfies ${accountingRule}.`;

  const otherOptionsWrong: ExplainMyAnswerDetail["otherOptionsWrong"] = [];
  if (q.type === "MCQ" && q.options) {
    const letters = ["A", "B", "C", "D"];
    q.options.forEach((opt, idx) => {
      if (opt.id !== q.correctOption) {
        otherOptionsWrong.push({
          label: letters[idx] || String(opt.id),
          text: opt.textEn,
          reason: generateDistractorReason(q, opt.textEn, idx),
        });
      }
    });
  }

  return {
    whyCorrectRight,
    otherOptionsWrong,
    accountingRule,
    examTrap,
  };
}

function generateDistractorReason(
  q: QuestionType,
  optText: string,
  idx: number
): string {
  const topicLower = `${q.topic || ""} ${q.textEn}`.toLowerCase();
  if (topicLower.includes("842") || topicLower.includes("rou")) {
    return `"${optText}" either adds the lease incentive instead of deducting it or omits Initial Direct Costs / prepayments from the ROU Asset.`;
  }
  if (topicLower.includes("705") || topicLower.includes("opinion")) {
    return `"${optText}" confuses materiality vs. pervasiveness or mixes up a known GAAP misstatement (Qualified/Adverse) with a Scope Limitation (Qualified/Disclaimer).`;
  }
  if (topicLower.includes("351") || topicLower.includes("boot")) {
    return `"${optText}" misapplies the IRC §351(b) lesser-of-realized-gain-or-boot rule or overlooks §357(c) excess liabilities over basis.`;
  }
  if (topicLower.includes("bond") || topicLower.includes("effective interest")) {
    return `"${optText}" uses the stated coupon rate or face value instead of multiplying Beginning Carrying Value by the semiannual market yield.`;
  }
  if (topicLower.includes("operating income") || topicLower.includes("gross margin")) {
    return `"${optText}" includes non-operating financing items (like interest expense) or omits operating expenses from the multi-step subtotal.`;
  }
  if (topicLower.includes("cash flow") || topicLower.includes("230")) {
    return `"${optText}" misclassifies Financing/Investing flows (such as dividends paid or equipment purchases) or reverses a working-capital sign.`;
  }
  const genericAngles = [
    `"${optText}" omits a required authoritative adjustment or reverses the normal balance/sign rule under ${q.topic || "the standard"}.`,
    `"${optText}" reflects a partial calculation trap—apply the full rule: ${q.formula || "authoritative standard"}.`,
    `"${optText}" applies a rule from a related but distinct scenario (check scope, threshold, or cutoff period).`,
  ];
  return genericAngles[idx % genericAngles.length];
}

export function generateMistakeRecoveryQuestions(
  sectionLabel: string,
  topic: string,
  seedBase = Date.now()
): QuestionType[] {
  const s = sectionLabel.toUpperCase();
  const secCode: CpaSectionCode = s.includes("AUD")
    ? "AUD"
    : s.includes("REG")
      ? "REG"
      : s.includes("ISC")
        ? "ISC"
        : s.includes("TCP")
          ? "TCP"
          : s.includes("BAR") || s.includes("DISC")
            ? "BAR"
            : "FAR";

  const out: QuestionType[] = [];
  for (let i = 0; i < 5; i++) {
    const q =
      i === 4
        ? generateParametricCpaTbs(secCode, seedBase + i * 73, `${secCode} Recovery`)
        : generateParametricCpaMcq(secCode, seedBase + i * 41, `${secCode} Recovery`);
    out.push({
      ...q,
      id: i + 1,
      topic: `${topic} — Recovery Drill`,
    });
  }
  return out;
}

export function buildFlashcardsFromMistakes(
  mistakes: ExamData["mistakes"],
  existingCards: FlashcardItem[] = []
): FlashcardItem[] {
  const byId = new Map<string, FlashcardItem>();
  for (const c of existingCards) byId.set(c.id, c);

  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();

  for (const m of mistakes) {
    const cardId = `fc-${m.id}`;
    if (!byId.has(cardId)) {
      byId.set(cardId, {
        id: cardId,
        section: m.subject,
        topic: m.topic,
        frontQuestion: m.question,
        backAnswer: m.correctAnswer,
        ruleSummary: m.explanation,
        trapNote: `Watch out: You previously marked "${m.studentAnswer}".`,
        intervalDays: 1,
        nextReviewAt: tomorrow,
        lastReviewedAt: now.toISOString(),
        masteryCount: 0,
      });
    }
  }

  return Array.from(byId.values());
}

export function advanceFlashcardInterval(
  card: FlashcardItem,
  remembered: boolean
): FlashcardItem {
  const steps: (1 | 3 | 7 | 14)[] = [1, 3, 7, 14];
  const idx = steps.indexOf(card.intervalDays);
  const nextInterval: 1 | 3 | 7 | 14 = remembered
    ? steps[Math.min(steps.length - 1, idx + 1)]
    : 1;

  const now = new Date();
  const nextDate = new Date(
    now.getTime() + nextInterval * 24 * 60 * 60 * 1000
  ).toISOString();

  return {
    ...card,
    intervalDays: nextInterval,
    nextReviewAt: nextDate,
    lastReviewedAt: now.toISOString(),
    masteryCount: remembered ? card.masteryCount + 1 : card.masteryCount,
  };
}

export function generateCpaStudyPlanner(params: {
  examDateIso: string;
  discipline: CpaDisciplineChoice;
  totalDaysLimit?: number;
  completedDays?: number[];
}): StudyPlannerDay[] {
  const { examDateIso, discipline, totalDaysLimit = 30, completedDays = [] } = params;
  const start = new Date();
  const target = new Date(examDateIso);
  const diffDays = Number.isNaN(target.getTime())
    ? totalDaysLimit
    : Math.max(7, Math.min(totalDaysLimit, Math.ceil((target.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))));

  const rotation: { section: string; topic: string }[] = [
    { section: "FAR", topic: "Conceptual Framework, Cash Flows & Operating Income" },
    { section: "FAR", topic: "ASC 606 Revenue Recognition & ASC 842 Leases" },
    { section: "FAR", topic: "Bonds Payable, Deferred Taxes (ASC 740) & Consolidations" },
    { section: "FAR", topic: "Governmental (GASB) & Not-for-Profit Accounting" },
    { section: "AUD", topic: "AICPA Ethics, Independence & COSO Internal Controls" },
    { section: "AUD", topic: "Audit Risk, MUS Sampling & AU-C 705 Opinions" },
    { section: "REG", topic: "IRC §351/§357(c) Corporate Formation & §1031 Property" },
    { section: "REG", topic: "S-Corp/Partnership Basis, Circular 230 & Business Law" },
    {
      section: discipline,
      topic:
        discipline === "BAR"
          ? "WACC, Variance Analysis & Technical GASB CAFR"
          : discipline === "ISC"
            ? "SOC 1/SOC 2 Reporting, Cybersecurity & RTO/RPO"
            : "Entity Restructuring, Tax Basis & Wealth Planning",
    },
  ];

  const doneSet = new Set(completedDays);
  const schedule: StudyPlannerDay[] = [];

  for (let d = 1; d <= diffDays; d++) {
    const dt = new Date(start.getTime() + (d - 1) * 24 * 60 * 60 * 1000);
    const rot = rotation[(d - 1) % rotation.length];
    const isMockDay = d % 7 === 0;
    const isRevisionDay = !isMockDay && d % 4 === 0;
    const isTbsDay = !isMockDay && !isRevisionDay && d % 3 === 0;

    schedule.push({
      day: d,
      dateLabel: dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
      isoDate: dt.toISOString().slice(0, 10),
      section: rot.section,
      focusTopic: isMockDay
        ? `Full 4-Hr Prometric Mock (${rot.section}) + Post-Mock Mistake Review`
        : isRevisionDay
          ? `1d/3d/7d/14d Spaced Flashcard Revision + Weak Blueprint Repair`
          : rot.topic,
      taskType: isMockDay
        ? "Full 4-Hr Mock"
        : isRevisionDay
          ? "Spaced Revision"
          : isTbsDay
            ? "TBS Practice Lab"
            : "Concept + MCQs",
      targetMinutes: isMockDay ? 240 : isTbsDay ? 90 : 75,
      completed: doneSet.has(d),
    });
  }

  return schedule;
}

export function buildMockComparison(attempts: StoredTestAttempt[]): MockComparisonRow[] {
  const cpaAttempts = [...attempts]
    .filter((a) => a.workspaceKey === "finance-accounting" || String(a.testId).includes("cpa"))
    .slice(0, 10)
    .reverse(); // oldest to newest for progression delta

  return cpaAttempts.map((a, idx) => {
    const prev = idx > 0 ? cpaAttempts[idx - 1] : null;
    return {
      attemptId: a.attemptId,
      testTitle: a.testTitle,
      completedAt: a.completedAt,
      score: a.score,
      accuracy: a.accuracy,
      timeTakenMinutes: Math.max(1, Math.round((a.timeTakenSeconds || 0) / 60)),
      unattempted: a.unattemptedCount,
      correct: a.correctCount,
      incorrect: a.incorrectCount,
      deltaFromPrev: prev ? a.score - prev.score : null,
    };
  });
}

export const CPA_JOURNAL_ENTRY_SCENARIOS: JournalEntryLabScenario[] = [
  {
    id: "je-asc842-commence",
    section: "FAR",
    topic: "ASC 842 — Initial Lease Recognition with IDC & Incentive",
    ruleRef: "FASB ASC 842-20-30-5",
    difficulty: "Hard",
    prompt:
      "On Jan 1, Apex Corp. enters a 5-year finance lease. PV of unpaid lease payments = $80,000. Apex pays $4,000 in initial direct broker costs (cash) and receives a $2,000 cash lease incentive from the lessor at signing. Record the net combined commencement journal entry.",
    availableAccounts: [
      "Right-of-Use (ROU) Asset",
      "Lease Liability",
      "Cash",
      "Lease Expense",
      "Prepaid Rent",
    ],
    expectedLines: [
      { account: "Right-of-Use (ROU) Asset", debit: 82000, credit: 0 },
      { account: "Lease Liability", debit: 0, credit: 80000 },
      { account: "Cash", debit: 0, credit: 2000 },
    ],
    explanation:
      "Initial Lease Liability = $80,000 (Cr). Net cash outflow = $4,000 IDC paid − $2,000 incentive received = $2,000 (Cr Cash). Initial ROU Asset = $80,000 + $4,000 − $2,000 = $82,000 (Dr).",
    examTrap:
      "Candidates frequently credit Cash for $4,000 and add the $2,000 incentive to ROU Asset ($86,000)—lease incentives REDUCE the ROU asset.",
  },
  {
    id: "je-bond-discount",
    section: "FAR",
    topic: "ASC 835 — First Semiannual Bond Interest (Effective Interest)",
    ruleRef: "FASB ASC 835-30",
    difficulty: "Hard",
    prompt:
      "On Jan 1, Meridian Inc. issued $100,000, 6% semiannual bonds for $92,000 to yield 8% annually. Record the first 6-month interest payment and discount amortization on June 30.",
    availableAccounts: [
      "Interest Expense",
      "Discount on Bonds Payable",
      "Cash",
      "Bonds Payable",
      "Premium on Bonds Payable",
    ],
    expectedLines: [
      { account: "Interest Expense", debit: 3680, credit: 0 },
      { account: "Discount on Bonds Payable", debit: 0, credit: 680 },
      { account: "Cash", debit: 0, credit: 3000 },
    ],
    explanation:
      "Interest Expense = Carrying Value ($92,000) × Semiannual Yield (8% ÷ 2 = 4%) = $3,680 (Dr). Cash Coupon = $100,000 × (6% ÷ 2 = 3%) = $3,000 (Cr). Discount Amortized = $3,680 − $3,000 = $680 (Cr).",
    examTrap:
      "Do not compute interest expense on $100,000 face value or forget to divide annual 8%/6% rates by 2 for semiannual periods.",
  },
  {
    id: "je-cecl-allowance",
    section: "FAR",
    topic: "ASC 326 (CECL) — Year-End Credit Loss Adjustment",
    ruleRef: "FASB ASC 326-20",
    difficulty: "Moderate",
    prompt:
      "Before year-end adjustment, Allowance for Credit Losses carries a $3,000 DEBIT balance (due to higher-than-expected write-offs). Year-end CECL aging requires an ending Allowance balance of $25,000 credit. Record the adjusting entry.",
    availableAccounts: [
      "Credit Loss Expense",
      "Allowance for Credit Losses",
      "Accounts Receivable",
      "Bad Debt Recovery",
    ],
    expectedLines: [
      { account: "Credit Loss Expense", debit: 28000, credit: 0 },
      { account: "Allowance for Credit Losses", debit: 0, credit: 28000 },
    ],
    explanation:
      "To move Allowance for Credit Losses from a $3,000 debit balance to a $25,000 credit balance, credit Allowance for $3,000 + $25,000 = $28,000, and debit Credit Loss Expense for $28,000.",
    examTrap:
      "Recording $22,000 ($25,000 − $3,000) ignores that the unadjusted Allowance was a DEBIT balance rather than a credit balance.",
  },
  {
    id: "je-asc606-unearned",
    section: "FAR",
    topic: "ASC 606 — Bundled Contract Delivery & Deferred Revenue",
    ruleRef: "FASB ASC 606-10-32",
    difficulty: "Moderate",
    prompt:
      "On Oct 1, Apex collects $120,000 cash upfront for Hardware (SSP $90,000, delivered Oct 1) and 12-Month Cloud Support (SSP $60,000, starting Oct 1). Record the Oct 1 cash receipt and immediate hardware delivery entry (before Oct–Dec support revenue).",
    availableAccounts: [
      "Cash",
      "Sales Revenue",
      "Contract Liability (Deferred Revenue)",
      "Accounts Receivable",
    ],
    expectedLines: [
      { account: "Cash", debit: 120000, credit: 0 },
      { account: "Sales Revenue", debit: 0, credit: 72000 },
      { account: "Contract Liability (Deferred Revenue)", debit: 0, credit: 48000 },
    ],
    explanation:
      "Total SSP = $150,000. Hardware allocation = ($90k ÷ $150k) × $120,000 = $72,000 recognized immediately upon delivery. Support allocation = ($60k ÷ $150k) × $120,000 = $48,000 deferred as Contract Liability.",
    examTrap:
      "Do not recognize the full $90,000 SSP when the bundled contract price is $120,000—always allocate the transaction price proportionally.",
  },
];

export const CPA_TBS_LAB_SCENARIOS: TbsLabScenario[] = [
  {
    id: "tbs-lab-far-consol",
    section: "FAR",
    title: "TBS-01: ASC 805 Acquisition Goodwill & CAR IN BIG",
    exhibitTitle: "Parent 80% Acquisition Worksheet & NCI Fair Value",
    diagramId: "cpa-diag-consolidation-carinbig",
    researchPrompt:
      "Identify the ASC Topic governing Business Combinations & Goodwill measurement, and compute Goodwill + Direct M&A Fee expense.",
    authoritativeCode: "ASC 805-30-30-1",
    scenarioPrompt:
      "Parent pays $960,000 cash for 80% of Sub (20% NCI fair value = $240,000). Parent also pays $50,000 in banker advisory fees. Sub's net book value is $820,000, with PP&E fair value step-up of $140,000 and an unrecorded identifiable brand intangible worth $90,000.",
    tasks: [
      { id: "t1", label: "Implied 100% Fair Value ($)", placeholder: "e.g. 1200000", expectedAnswer: "1200000", unit: "USD" },
      { id: "t2", label: "Consolidated Goodwill ($)", placeholder: "e.g. 150000", expectedAnswer: "150000", unit: "USD" },
      { id: "t3", label: "M&A Expense Recognized Immediately ($)", placeholder: "e.g. 50000", expectedAnswer: "50000", unit: "USD" },
      { id: "t4", label: "Authoritative Codification Section", placeholder: "e.g. ASC 805", expectedAnswer: "ASC 805", unit: "TEXT" },
    ],
    explanation:
      "Implied 100% FV = $960,000 + $240,000 = $1,200,000. Net Identifiable Assets FV = $820,000 + $140,000 + $90,000 = $1,050,000. Goodwill = $1,200,000 − $1,050,000 = $150,000. Under ASC 805, direct acquisition advisory fees ($50,000) are expensed immediately.",
  },
  {
    id: "tbs-lab-reg-351",
    section: "REG",
    title: "TBS-02: IRC §351 & §357(c) Corporate Formation Schedule",
    exhibitTitle: "Shareholder Property Transfer & Mortgage Assumption",
    diagramId: "cpa-diag-irc351-exchange",
    researchPrompt:
      "Compute shareholder realized gain, recognized gain under §351(b) & §357(c), and shareholder's ending stock basis.",
    authoritativeCode: "IRC §351 / §357(c)",
    scenarioPrompt:
      "Maya transfers equipment (FMV $150,000, Adjusted Tax Basis $45,000) subject to a valid $65,000 mortgage assumed by NewCo. She receives 90% of NewCo voting stock (FMV $75,000) plus $10,000 cash boot.",
    tasks: [
      { id: "t1", label: "Realized Gain ($)", placeholder: "e.g. 105000", expectedAnswer: "105000", unit: "USD" },
      { id: "t2", label: "Excess Liability Gain §357(c) ($)", placeholder: "e.g. 20000", expectedAnswer: "20000", unit: "USD" },
      { id: "t3", label: "Total Recognized Gain ($)", placeholder: "e.g. 30000", expectedAnswer: "30000", unit: "USD" },
      { id: "t4", label: "Shareholder Stock Basis (§358) ($)", placeholder: "e.g. 0", expectedAnswer: "0", unit: "USD" },
    ],
    explanation:
      "Amount Realized = $75k stock + $10k cash + $65k debt relief = $150k; Realized Gain = $150k − $45k = $105k. Recognized Gain = $10k cash boot + $20k excess liability ($65k − $45k) = $30,000. Stock Basis = $45k + $30k gain − $10k cash − $65k debt assumed = $0.",
  },
  {
    id: "tbs-lab-aud-705",
    section: "AUD",
    title: "TBS-03: AU-C 705 & Monetary Unit Sampling (MUS) Evaluation",
    exhibitTitle: "AR Sampling & Scope Limitation Assessment",
    diagramId: "cpa-diag-auc705-matrix",
    researchPrompt:
      "Evaluate MUS tainting projection and select the required modified audit opinion under AU-C 705.",
    authoritativeCode: "AU-C 705 / AU-C 530",
    scenarioPrompt:
      "In a $2,000,000 AR MUS sample (interval = $50,000), an invoice with Book Value $25,000 has Audited Value $15,000. Separately, a warehouse fire destroyed 65% of inventory records (62% of total assets) with no alternative audit evidence possible.",
    tasks: [
      { id: "t1", label: "MUS Tainting Percentage (%)", placeholder: "e.g. 40", expectedAnswer: "40", unit: "USD" },
      { id: "t2", label: "MUS Projected Misstatement ($)", placeholder: "e.g. 20000", expectedAnswer: "20000", unit: "USD" },
      { id: "t3", label: "Opinion for Pervasive Scope Limitation", placeholder: "Disclaimer", expectedAnswer: "Disclaimer", unit: "TEXT" },
    ],
    explanation:
      "Tainting % = ($25,000 − $15,000) ÷ $25,000 = 40%. Projected Misstatement = 40% × $50,000 interval = $20,000. A material & pervasive scope limitation requires a Disclaimer of Opinion under AU-C 705.",
  },
];

export interface LeaderboardEntry {
  rank: number;
  displayName: string;
  section: "FAR" | "AUD" | "REG" | CpaDisciplineChoice;
  weeklyScaledAvg: number;
  assessmentsCompleted: number;
  streakDays: number;
  isCurrentUser?: boolean;
}

export const CPA_WEEKLY_LEADERBOARD_SEED: LeaderboardEntry[] = [
  { rank: 1, displayName: "Aarav M. (Mumbai)", section: "FAR", weeklyScaledAvg: 91, assessmentsCompleted: 9, streakDays: 14 },
  { rank: 2, displayName: "Priya S. (Bengaluru)", section: "AUD", weeklyScaledAvg: 88, assessmentsCompleted: 8, streakDays: 11 },
  { rank: 3, displayName: "CPA_Candidate_407", section: "REG", weeklyScaledAvg: 86, assessmentsCompleted: 7, streakDays: 9 },
  { rank: 4, displayName: "Rohan K. (Delhi NCR)", section: "BAR", weeklyScaledAvg: 84, assessmentsCompleted: 7, streakDays: 10 },
  { rank: 5, displayName: "Neha V. (Hyderabad)", section: "ISC", weeklyScaledAvg: 82, assessmentsCompleted: 6, streakDays: 8 },
  { rank: 6, displayName: "Karan P. (Pune)", section: "TCP", weeklyScaledAvg: 79, assessmentsCompleted: 6, streakDays: 7 },
  { rank: 7, displayName: "Ananya R. (Chennai)", section: "FAR", weeklyScaledAvg: 77, assessmentsCompleted: 5, streakDays: 6 },
];

export interface CpaDiagnosticQuestion {
  id: number;
  section: "FAR" | "AUD" | "REG" | CpaDisciplineChoice;
  topic: string;
  stem: string;
  options: string[];
  correctIdx: number;
  rule: string;
}

export const CPA_DIAGNOSTIC_QUESTIONS: CpaDiagnosticQuestion[] = [
  // FAR (4)
  {
    id: 1,
    section: "FAR",
    topic: "Leases (ASC 842)",
    stem: "Under ASC 842, PV of lease payments is $100,000, lessee pays $4,000 initial direct costs, and receives a $2,500 cash lease incentive. What is the Initial Right-of-Use (ROU) Asset?",
    options: ["$101,500", "$106,500", "$100,000", "$97,500"],
    correctIdx: 0,
    rule: "ASC 842-20-30-5: ROU Asset = Lease Liability + IDC + Prepayments − Lease Incentives.",
  },
  {
    id: 2,
    section: "FAR",
    topic: "Bonds & Debt (ASC 835)",
    stem: "$500,000 of 6% semiannual bonds are issued for $460,000 to yield 8% annually. What is the first 6-month Interest Expense under the effective interest method?",
    options: ["$15,000", "$18,400", "$20,000", "$36,800"],
    correctIdx: 1,
    rule: "ASC 835-30: Semiannual Interest Expense = Carrying Value ($460k) × Semiannual Yield (4%) = $18,400.",
  },
  {
    id: 3,
    section: "FAR",
    topic: "Consolidations (ASC 805)",
    stem: "Parent acquires 80% of Sub for $960,000 (NCI FV = $240,000) and pays $50,000 in direct banker advisory fees. Sub identifiable net assets FV = $1,050,000. How are the $50,000 advisory fees treated?",
    options: ["Capitalized into Goodwill", "Expensed immediately", "Added to Investment in Sub", "Deferred in OCI"],
    correctIdx: 1,
    rule: "ASC 805-10-25-23: Direct acquisition-related M&A costs are expensed as incurred.",
  },
  {
    id: 4,
    section: "FAR",
    topic: "Governmental (GASB)",
    stem: "Under GASB modified accrual accounting, property taxes collected within how many days after fiscal year-end are recognized as current-year General Fund revenue?",
    options: ["30 days", "60 days", "90 days", "120 days"],
    correctIdx: 1,
    rule: "GASB 60-day availability criterion for modified accrual property tax revenue.",
  },
  // AUD (4)
  {
    id: 5,
    section: "AUD",
    topic: "Audit Reports & Opinions (AU-C 705)",
    stem: "An auditor identifies a known GAAP inventory misstatement that is BOTH material AND pervasive across a nonissuer's financial statements, and management refuses to adjust. Which opinion is required?",
    options: ["Disclaimer of Opinion", "Qualified Opinion", "Adverse Opinion", "Unmodified with Emphasis"],
    correctIdx: 2,
    rule: "AU-C 705: Material & Pervasive GAAP misstatement → Adverse; Scope limitation → Disclaimer.",
  },
  {
    id: 6,
    section: "AUD",
    topic: "Internal Control & COSO",
    stem: "Effective Segregation of Duties requires separating which three incompatible functions across different employees?",
    options: [
      "Authorization, Recording, and Custody of assets",
      "Billing, Shipping, and Marketing",
      "Budgeting, Tax Filing, and Audit Planning",
      "Hiring, Onboarding, and Training",
    ],
    correctIdx: 0,
    rule: "COSO Internal Control: Segregate Authorization, Recordkeeping, and Custody (ARC).",
  },
  {
    id: 7,
    section: "AUD",
    topic: "AICPA Ethics & Independence",
    stem: "A covered member on an audit engagement purchases $200 of common stock (direct financial interest) in the audit client. Does this impair AICPA independence?",
    options: [
      "No, $200 is immaterial",
      "Yes, any direct financial interest impairs independence regardless of materiality",
      "Only if ownership exceeds 5%",
      "Only for Audit Partners",
    ],
    correctIdx: 1,
    rule: "AICPA Independence Rule: Direct financial interests have zero materiality exception.",
  },
  {
    id: 8,
    section: "AUD",
    topic: "Audit Sampling & Evidence (MUS)",
    stem: "Vouching backward from the Sales Journal to shipping bills of lading primarily tests which financial statement assertion?",
    options: ["Completeness", "Occurrence / Existence", "Valuation", "Cutoff only"],
    correctIdx: 1,
    rule: "Vouching (Ledger → Source) tests Existence/Occurrence; Tracing (Source → Ledger) tests Completeness.",
  },
  // REG (4)
  {
    id: 9,
    section: "REG",
    topic: "Corporate Formation (§351 / §357)",
    stem: "In a qualifying IRC §351 transfer (90% control), Maya transfers equipment (FMV $100k, Basis $40k) for stock ($85k) plus $15,000 cash boot. What gain does Maya recognize?",
    options: ["$0", "$15,000", "$45,000", "$60,000"],
    correctIdx: 1,
    rule: "IRC §351(b): Recognized gain = Lesser of Realized Gain ($60k) or Boot Received ($15k) = $15,000.",
  },
  {
    id: 10,
    section: "REG",
    topic: "Property & §1031 / MACRS",
    stem: "Post-TCJA, which asset exchange qualifies for nonrecognition deferral under IRC §1031 Like-Kind Exchange rules?",
    options: [
      "Commercial warehouse exchanged for raw investment land",
      "Delivery trucks exchanged for forklifts",
      "Publicly traded stocks swapped",
      "Retail inventory swapped",
    ],
    correctIdx: 0,
    rule: "IRC §1031 applies strictly to real property held for productive business or investment use.",
  },
  {
    id: 11,
    section: "REG",
    topic: "S-Corp & Partnership Basis",
    stem: "Jordan starts Year 1 with $30,000 partnership outside basis, receives $18,000 ordinary income allocation and a $12,000 cash distribution. What is ending outside basis?",
    options: ["$18,000", "$24,000", "$36,000", "$48,000"],
    correctIdx: 2,
    rule: "Partnership basis: Beg ($30k) + Income ($18k) − Distribution ($12k) = $36,000.",
  },
  {
    id: 12,
    section: "REG",
    topic: "Circular 230 & Business Law",
    stem: "A CPA discovers a client omitted $40,000 of income on a prior-year filed return. Under Circular 230 §10.21, what must the CPA do?",
    options: [
      "Promptly advise the client of the omission and recommend corrective action",
      "Unilaterally report the client to the IRS immediately",
      "Silently offset it on this year's return",
      "Ignore it",
    ],
    correctIdx: 0,
    rule: "Circular 230 §10.21: Promptly inform client of error and corrective steps; maintain confidentiality.",
  },
  // BAR (2)
  {
    id: 13,
    section: "BAR",
    topic: "Financial Analysis, WACC & Break-Even",
    stem: "A firm has 60% equity (cost 12%) and 40% debt (pre-tax cost 5%) with a 20% tax rate. What is WACC?",
    options: ["8.8%", "9.2%", "7.2%", "10.0%"],
    correctIdx: 0,
    rule: "WACC = (0.60 × 12%) + (0.40 × 5% × (1 − 0.20)) = 7.2% + 1.6% = 8.8%.",
  },
  {
    id: 14,
    section: "BAR",
    topic: "State & Local Govt CAFR / Net Position",
    stem: "When reconciling Governmental Fund Balance to Government-Wide Governmental Activities Net Position, how is the Enterprise Water Utility Fund treated?",
    options: [
      "Added to Governmental Activities",
      "Excluded (reported separately in Business-Type Activities)",
      "Deducted as a liability",
      "Eliminated completely",
    ],
    correctIdx: 1,
    rule: "GASB: Enterprise funds report under Business-Type Activities, separate from Governmental Activities.",
  },
  // ISC (2)
  {
    id: 15,
    section: "ISC",
    topic: "SOC 1 / SOC 2 / SOC 3 Reporting",
    stem: "Which SOC report covers controls at a cloud payroll vendor relevant to user entities' Internal Control over Financial Reporting (ICFR) over a full fiscal year?",
    options: ["SOC 1 Type II", "SOC 2 Type I", "SOC 3 Public Seal", "ISO 27001"],
    correctIdx: 0,
    rule: "SOC 1 addresses ICFR controls; Type II tests operating effectiveness across a period.",
  },
  {
    id: 16,
    section: "ISC",
    topic: "Cybersecurity, RBAC & RTO/RPO",
    stem: "A disaster recovery SLA sets RPO = 15 minutes and RTO = 60 minutes. What does RPO = 15 minutes mean?",
    options: [
      "Systems must restart within 15 minutes",
      "Maximum acceptable data loss is 15 minutes (backups must run at least every 15 mins)",
      "Total outage cannot exceed 75 minutes",
      "Cold site activation takes 15 minutes",
    ],
    correctIdx: 1,
    rule: "RPO = Recovery Point Objective (max data loss / backup frequency); RTO = Recovery Time Objective (downtime).",
  },
  // TCP (2)
  {
    id: 17,
    section: "TCP",
    topic: "Entity Tax Planning & Restructuring",
    stem: "Under S-Corporation stock basis ordering rules, which item reduces shareholder stock basis BEFORE non-dividend loss/§179 deductions?",
    options: [
      "Ordinary business losses",
      "AAA Cash Distributions",
      "Section 179 pass-through deductions",
      "Charitable carryovers",
    ],
    correctIdx: 1,
    rule: "S-Corp Basis Ordering: +Income → −Distributions → −Nondeductible → −Loss/Deduction items.",
  },
  {
    id: 18,
    section: "TCP",
    topic: "Entity Tax Planning & Restructuring",
    stem: "In a qualifying §351 corporate formation, a shareholder transfers property with Basis $45,000 and an assumed mortgage of $65,000 (no cash boot). What gain is recognized under §357(c)?",
    options: ["$0", "$20,000", "$45,000", "$65,000"],
    correctIdx: 1,
    rule: "IRC §357(c): Liabilities assumed ($65k) in excess of adjusted basis ($45k) trigger $20,000 recognized gain.",
  },
];

export function evaluateCpaDiagnostic(
  answers: Record<number, number>,
  discipline: CpaDisciplineChoice
): CpaDiagnosticResult {
  const activeQs = CPA_DIAGNOSTIC_QUESTIONS.filter(
    (q) =>
      q.section === "FAR" ||
      q.section === "AUD" ||
      q.section === "REG" ||
      q.section === discipline
  );

  const buckets: Record<"FAR" | "AUD" | "REG" | "DISCIPLINE", { correct: number; total: number }> = {
    FAR: { correct: 0, total: 0 },
    AUD: { correct: 0, total: 0 },
    REG: { correct: 0, total: 0 },
    DISCIPLINE: { correct: 0, total: 0 },
  };

  const topicScores: { topic: string; section: string; score: number }[] = [];

  for (const q of activeQs) {
    const key =
      q.section === "FAR" || q.section === "AUD" || q.section === "REG"
        ? q.section
        : "DISCIPLINE";
    buckets[key].total++;
    const isRight = answers[q.id] === q.correctIdx;
    if (isRight) buckets[key].correct++;
    topicScores.push({
      topic: q.topic,
      section: q.section,
      score: isRight ? 85 : 32,
    });
  }

  const pct = (b: { correct: number; total: number }) =>
    b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;

  const sectionScores = {
    FAR: pct(buckets.FAR),
    AUD: pct(buckets.AUD),
    REG: pct(buckets.REG),
    DISCIPLINE: pct(buckets.DISCIPLINE),
  };

  const overallScore = Math.round(
    (sectionScores.FAR +
      sectionScores.AUD +
      sectionScores.REG +
      sectionScores.DISCIPLINE) /
      4
  );

  const weakestTopics = [...topicScores]
    .sort((a, b) => a.score - b.score)
    .slice(0, 10);

  const recommendedHours = [
    { section: "FAR", hours: sectionScores.FAR < 60 ? 55 : 30 },
    { section: "AUD", hours: sectionScores.AUD < 60 ? 45 : 25 },
    { section: "REG", hours: sectionScores.REG < 60 ? 45 : 25 },
    { section: discipline, hours: sectionScores.DISCIPLINE < 60 ? 35 : 20 },
  ];

  const roadmap = [
    `Week 1–2: Repair your lowest-scoring Core section (${
      sectionScores.FAR <= sectionScores.AUD && sectionScores.FAR <= sectionScores.REG
        ? "FAR"
        : sectionScores.AUD <= sectionScores.REG
          ? "AUD"
          : "REG"
    }) with Blueprint MCQ Drills + Journal Entry Lab.`,
    `Week 3: Practice multi-exhibit Task-Based Simulations (TBS) with built-in Excel Spreadsheet & Tape Calculator.`,
    `Week 4: Attempt 2 Full 4-Hr Prometric Mocks + run 1d/3d/7d/14d Smart Flashcard revision until Readiness hits 75+.`,
  ];

  return {
    completedAt: new Date().toISOString(),
    discipline,
    overallScore,
    sectionScores,
    weakestTopics,
    recommendedHours,
    roadmap,
  };
}

export const CPA_VERIFIED_KNOWLEDGE_BASE: {
  keywords: string[];
  section: string;
  title: string;
  explanation: string;
  example: string;
  trap: string;
}[] = [
  {
    keywords: ["842", "lease", "rou", "right-of-use", "finance lease", "operating lease"],
    section: "FAR",
    title: "FASB ASC 842 — Leases & Initial ROU Asset Measurement",
    explanation:
      "Under ASC 842-20-30-5, a lessee recognizes a Lease Liability equal to the present value of unpaid lease payments discounted at the rate implicit in the lease (or incremental borrowing rate). The initial Right-of-Use (ROU) Asset equals: Lease Liability + Prepaid Lease Payments + Initial Direct Costs (IDC) − Lease Incentives Received.",
    example:
      "If PV of Lease Payments = $100,000, IDC = $4,000, and Cash Incentive Received = $2,500: Initial ROU Asset = $100,000 + $4,000 − $2,500 = $101,500.",
    trap: "Non-incremental fixed legal/admin costs are expensed immediately, and cash incentives received MUST be subtracted (not added) from ROU Asset.",
  },
  {
    keywords: ["606", "revenue", "ssp", "standalone", "performance obligation"],
    section: "FAR",
    title: "FASB ASC 606 — 5-Step Revenue Recognition & Relative SSP",
    explanation:
      "ASC 606 allocates total contract transaction price across distinct performance obligations in proportion to their Standalone Selling Prices (SSP). Revenue is recognized when control transfers (point in time vs. over time).",
    example:
      "Contract = $120,000 for Hardware (SSP $90k) + Support (SSP $60k). Total SSP = $150k. Hardware gets ($90k ÷ $150k) × $120k = $72,000 on delivery; Support gets $48,000 over 12 months.",
    trap: "Never recognize full SSP when a bundle discount exists; always allocate the actual bundled transaction price proportionally.",
  },
  {
    keywords: ["bond", "effective interest", "discount", "premium", "835", "extinguishment"],
    section: "FAR",
    title: "ASC 835 — Bonds Payable & Effective Interest Method",
    explanation:
      "Semiannual Interest Expense = Beginning Carrying Value × (Effective Annual Market Yield ÷ 2). Cash Coupon Paid = Face Value × (Stated Annual Rate ÷ 2). The difference amortizes the Discount (increasing Carrying Value) or Premium (decreasing Carrying Value). Unamortized debt issuance costs reduce Carrying Value.",
    example:
      "$500,000 6% bonds issued for $460,000 to yield 8%: Interest Expense = $460,000 × 4% = $18,400; Cash Coupon = $500,000 × 3% = $15,000; Discount Amortized = $3,400.",
    trap: "Always multiply Carrying Value by the Market Yield (not Face Value by Market Yield).",
  },
  {
    keywords: ["805", "consolidation", "goodwill", "nci", "car in big", "intercompany"],
    section: "FAR",
    title: "ASC 805 / 810 — Consolidations, NCI & Intercompany Eliminations",
    explanation:
      "Under US GAAP ASC 805, full Goodwill = (Parent Consideration + NCI Fair Value) − Net Identifiable Assets Fair Value (Book Equity + Asset Step-Ups + Unrecorded Identifiable Intangibles). Direct M&A advisory fees are expensed immediately. Unrealized profit in ending intercompany inventory is eliminated 100%.",
    example:
      "Parent 80% ($960k) + NCI 20% ($240k) = $1.2M implied FV. Net identifiable FV = $1.05M → Goodwill = $150k. $50k banker fee = immediate expense.",
    trap: "Do not capitalize banker/legal M&A advisory fees into Goodwill.",
  },
  {
    keywords: ["740", "deferred tax", "dta", "dtl", "valuation allowance", "muni"],
    section: "FAR",
    title: "ASC 740 — Deferred Income Taxes & Enacted Future Rates",
    explanation:
      "Permanent differences (e.g., tax-exempt municipal bond interest) never create DTA/DTL. Temporary differences create DTLs (e.g., MACRS tax depreciation > GAAP depreciation) or DTAs (e.g., accrued warranty expense) measured using the ENACTED tax rate expected when the difference reverses.",
    example:
      "If Year 1 rate is 21% and Year 2 enacted rate is 25% when differences reverse, Current Tax uses 21% while ending DTA/DTL uses 25%.",
    trap: "Measuring year-end DTA/DTL at today's 21% rate instead of the enacted 25% reversal rate.",
  },
  {
    keywords: ["705", "opinion", "adverse", "disclaimer", "qualified", "scope", "gaap departure"],
    section: "AUD",
    title: "AU-C 705 — Modified Audit Opinions Matrix",
    explanation:
      "1) Known GAAP Misstatement: Material only → Qualified ('Except for'); Material AND Pervasive → Adverse Opinion.\n2) Scope Limitation (unable to obtain sufficient appropriate evidence): Material only → Qualified; Material AND Pervasive → Disclaimer of Opinion.",
    example:
      "Warehouse fire destroys 65% of inventory records (pervasive scope limitation) → Disclaimer. Management refuses to fix pervasive GAAP inventory valuation error → Adverse.",
    trap: "Never pick Adverse for a Scope Limitation or Disclaimer for a known GAAP departure.",
  },
  {
    keywords: ["mus", "sampling", "tainting", "coso", "segregation", "independence", "ssars"],
    section: "AUD",
    title: "AUD — MUS Sampling, COSO Segregation & Independence",
    explanation:
      "In Monetary Unit Sampling (MUS), if Book Value < Sampling Interval, Projected Misstatement = [(BV − AV) ÷ BV] × Sampling Interval. Effective Segregation of Duties separates Authorization, Recordkeeping, and Custody (ARC). Any direct financial interest by a covered member impairs AICPA independence regardless of materiality.",
    example:
      "BV $25k, AV $15k, Interval $50k → Tainting = 40% → Projected Misstatement = 40% × $50k = $20,000.",
    trap: "There is NO materiality exception for direct financial interests under AICPA independence rules.",
  },
  {
    keywords: ["351", "357", "boot", "corporate formation", "1031", "like-kind", "basis", "s-corp", "circular 230"],
    section: "REG",
    title: "REG / TCP — IRC §351, §357(c), §1031 & Circular 230",
    explanation:
      "Under IRC §351 (≥80% control), Recognized Gain = Cash/Property Boot Received + Excess Liabilities Assumed Over Shareholder Basis (§357(c)). Under §1031 (real property only), Recognized Gain = Lesser of Realized Gain or Boot Received. Under Circular 230 §10.21, practitioners must promptly advise clients of prior return errors.",
    example:
      "Asset Basis $45k, Mortgage Assumed $65k, Cash Boot $10k, 90% control: Excess debt = $20k (§357(c)) + $10k cash = $30,000 Recognized Gain.",
    trap: "IRC §1031 applies strictly to REAL property (never stocks, inventory, or equipment).",
  },
  {
    keywords: ["gasb", "modified accrual", "60-day", "wacc", "soc 1", "soc 2", "rto", "rpo"],
    section: "BAR / ISC",
    title: "Disciplines — GASB 60-Day Rule, WACC, SOC 1/2 & RTO/RPO",
    explanation:
      "GASB General Fund uses modified accrual (measurable & available within 60 days post year-end). WACC = (%E × ke) + (%D × kd × (1 − t)). SOC 1 covers ICFR controls; SOC 2 covers Trust Services Criteria. RPO = max data loss window; RTO = max system downtime.",
    example:
      "60% equity at 12% + 40% debt at 5% pre-tax (20% tax rate) → WACC = 7.2% + (40% × 4%) = 8.8%.",
    trap: "Never forget the (1 − Tax Rate) debt tax shield in WACC, and never include Enterprise funds in Governmental Activities.",
  },
];
