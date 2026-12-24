import type { QuestionType } from './mockData';

export type CpaSectionCode = 'FAR' | 'AUD' | 'REG' | 'BAR' | 'ISC' | 'TCP';

export interface CpaTestletSpec {
  id: string;
  label: string;
  shortLabel: string;
  itemType: 'MCQ' | 'Numerical';
  count: number;
  weightPct: number;
}

export interface CpaPaperConfig {
  sectionCode: CpaSectionCode;
  sectionFullTitle: string;
  paperKind: 'Full Exam' | 'MCQ Drill' | 'TBS Simulation Set' | 'AICPA Released Set';
  paperTitle: string;
  durationMinutes: number;
  mcqCount: number;
  tbsCount: number;
  totalQuestions: number;
  maxScaledScore: number;
  passingScaledScore: number;
  mcqWeightPct: number;
  tbsWeightPct: number;
  testlets: CpaTestletSpec[];
}

const SECTION_CATALOG: Record<
  CpaSectionCode,
  {
    fullTitle: string;
    mcqTotal: number;
    tbsTotal: number;
    t1: number;
    t2: number;
    t3: number;
    t4: number;
    t5: number;
  }
> = {
  FAR: {
    fullTitle: 'FAR — Financial Accounting & Reporting',
    mcqTotal: 50,
    tbsTotal: 7,
    t1: 25,
    t2: 25,
    t3: 2,
    t4: 3,
    t5: 2,
  },
  AUD: {
    fullTitle: 'AUD — Auditing & Attestation',
    mcqTotal: 78,
    tbsTotal: 7,
    t1: 39,
    t2: 39,
    t3: 2,
    t4: 3,
    t5: 2,
  },
  REG: {
    fullTitle: 'REG — Taxation & Regulation',
    mcqTotal: 72,
    tbsTotal: 8,
    t1: 36,
    t2: 36,
    t3: 2,
    t4: 3,
    t5: 3,
  },
  BAR: {
    fullTitle: 'BAR — Business Analysis & Reporting',
    mcqTotal: 50,
    tbsTotal: 7,
    t1: 25,
    t2: 25,
    t3: 2,
    t4: 3,
    t5: 2,
  },
  TCP: {
    fullTitle: 'TCP — Tax Compliance & Planning',
    mcqTotal: 68,
    tbsTotal: 7,
    t1: 34,
    t2: 34,
    t3: 2,
    t4: 3,
    t5: 2,
  },
  ISC: {
    fullTitle: 'ISC — Information Systems & Controls',
    mcqTotal: 82,
    tbsTotal: 6,
    t1: 41,
    t2: 41,
    t3: 2,
    t4: 2,
    t5: 2,
  },
};

const FULL_CYCLE_SECTIONS: CpaSectionCode[] = [
  'FAR',
  'AUD',
  'REG',
  'BAR',
  'TCP',
  'ISC',
];

function inferPlanAndCounts(testId: string): {
  plan: 'basic' | 'premium' | 'elite' | 'section-pack';
  globalIndex: number;
  explicitKind: 'full' | 'mcq' | 'tbs' | 'released' | null;
  explicitSection: CpaSectionCode | null;
} {
  const lower = testId.toLowerCase();
  const isSectionPack = lower.includes('-pack');
  const plan: 'basic' | 'premium' | 'elite' | 'section-pack' = isSectionPack
    ? 'section-pack'
    : lower.includes('elite')
      ? 'elite'
      : lower.includes('basic')
        ? 'basic'
        : 'premium';

  const numMatch = lower.match(/test-(\d+)/);
  const globalIndex = numMatch ? Math.max(1, parseInt(numMatch[1], 10)) : 1;

  let explicitSection: CpaSectionCode | null = null;
  if (lower.includes('-far-') || lower.includes('far-pack')) explicitSection = 'FAR';
  else if (lower.includes('-aud-') || lower.includes('aud-pack')) explicitSection = 'AUD';
  else if (lower.includes('-reg-') || lower.includes('reg-pack')) explicitSection = 'REG';
  else if (lower.includes('-bar-') || lower.includes('-disc-') || lower.includes('bar-pack')) explicitSection = 'BAR';
  else if (lower.includes('-tcp-') || lower.includes('tcp-pack')) explicitSection = 'TCP';
  else if (lower.includes('-isc-') || lower.includes('isc-pack')) explicitSection = 'ISC';

  let explicitKind: 'full' | 'mcq' | 'tbs' | 'released' | null = null;
  if (lower.includes('-tbs-')) explicitKind = 'tbs';
  else if (lower.includes('-mcq-')) explicitKind = 'mcq';
  else if (lower.includes('-rel-')) explicitKind = 'released';
  else if (explicitSection && !isSectionPack) explicitKind = 'mcq';

  return { plan, globalIndex, explicitKind, explicitSection };
}

/**
 * Resolves exact AICPA CPA Evolution paper layout, question count, testlets, and weightings
 * so Series List, Instructions, Engine, and Analysis stay 100% mathematically synced.
 */
export function getSelectedCpaDiscipline(): 'BAR' | 'ISC' | 'TCP' {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem('examboost_cpa_discipline');
    if (saved === 'BAR' || saved === 'ISC' || saved === 'TCP') {
      return saved;
    }
  }
  return 'BAR';
}

export function getCpaPaperConfig(
  testId: string,
  selectedDiscipline?: 'BAR' | 'ISC' | 'TCP'
): CpaPaperConfig {
  const { plan, globalIndex, explicitKind, explicitSection } = inferPlanAndCounts(testId);

  // Align counts per plan breakdown (full-mock first as sorted in series page)
  const isCorePack =
    explicitSection === 'FAR' || explicitSection === 'AUD' || explicitSection === 'REG';
  const fullLimit =
    plan === 'section-pack' ? 3 : plan === 'basic' ? 6 : plan === 'premium' ? 12 : 18;
  const mcqLimit =
    plan === 'section-pack' ? (isCorePack ? 6 : 5) : plan === 'basic' ? 10 : plan === 'premium' ? 20 : 35;
  const tbsLimit =
    plan === 'section-pack' ? (isCorePack ? 4 : 3) : plan === 'basic' ? 5 : plan === 'premium' ? 12 : 20;

  let kind: 'full' | 'mcq' | 'tbs' | 'released' = explicitKind || 'full';
  let localIdx = globalIndex;

  if (!explicitKind) {
    if (globalIndex <= fullLimit) {
      kind = 'full';
      localIdx = globalIndex;
    } else if (globalIndex <= fullLimit + mcqLimit) {
      kind = 'mcq';
      localIdx = globalIndex - fullLimit;
    } else if (globalIndex <= fullLimit + mcqLimit + tbsLimit) {
      kind = 'tbs';
      localIdx = globalIndex - fullLimit - mcqLimit;
    } else {
      kind = 'released';
      localIdx = Math.max(1, globalIndex - fullLimit - mcqLimit - tbsLimit);
    }
  }

  const activeDiscipline = selectedDiscipline || getSelectedCpaDiscipline();
  const activeCycle: CpaSectionCode[] = ['FAR', 'AUD', 'REG', activeDiscipline];
  const sectionCode: CpaSectionCode =
    explicitSection || activeCycle[(localIdx - 1) % activeCycle.length];
  const spec = SECTION_CATALOG[sectionCode];
  const tierLabel =
    plan === 'section-pack'
      ? `${sectionCode} Pack`
      : plan === 'elite'
        ? 'Elite'
        : plan === 'basic'
          ? 'Basic'
          : 'Premium';

  if (kind === 'mcq') {
    return {
      sectionCode,
      sectionFullTitle: spec.fullTitle,
      paperKind: 'MCQ Drill',
      paperTitle: `US CPA ${tierLabel} — ${sectionCode} Hard MCQ Drill ${String(localIdx).padStart(2, '0')}`,
      durationMinutes: 60,
      mcqCount: 30,
      tbsCount: 0,
      totalQuestions: 30,
      maxScaledScore: 99,
      passingScaledScore: 75,
      mcqWeightPct: 100,
      tbsWeightPct: 0,
      testlets: [
        {
          id: 'Testlet 1',
          label: `Testlet 1 — ${sectionCode} Core MCQs`,
          shortLabel: 'Testlet 1 (MCQ)',
          itemType: 'MCQ',
          count: 15,
          weightPct: 50,
        },
        {
          id: 'Testlet 2',
          label: `Testlet 2 — ${sectionCode} Hard MCQs`,
          shortLabel: 'Testlet 2 (Hard)',
          itemType: 'MCQ',
          count: 15,
          weightPct: 50,
        },
      ],
    };
  }

  if (kind === 'tbs') {
    const tbsCount = sectionCode === 'REG' ? 8 : sectionCode === 'ISC' ? 6 : 7;
    const t3 = 2;
    const t4 = sectionCode === 'ISC' ? 2 : 3;
    const t5 = tbsCount - t3 - t4;
    const perTbsWeight = Number((100 / tbsCount).toFixed(1));
    return {
      sectionCode,
      sectionFullTitle: spec.fullTitle,
      paperKind: 'TBS Simulation Set',
      paperTitle: `US CPA ${tierLabel} — ${sectionCode} Hard Exhibit TBS Set ${String(localIdx).padStart(2, '0')}`,
      durationMinutes: 90,
      mcqCount: 0,
      tbsCount,
      totalQuestions: tbsCount,
      maxScaledScore: 99,
      passingScaledScore: 75,
      mcqWeightPct: 0,
      tbsWeightPct: 100,
      testlets: [
        {
          id: 'Testlet 3',
          label: `Testlet 3 — ${sectionCode} TBS Exhibits`,
          shortLabel: 'Testlet 3 (TBS)',
          itemType: 'Numerical',
          count: t3,
          weightPct: Math.round(t3 * perTbsWeight),
        },
        {
          id: 'Testlet 4',
          label: `Testlet 4 — Multi-Step Simulations`,
          shortLabel: 'Testlet 4 (TBS)',
          itemType: 'Numerical',
          count: t4,
          weightPct: Math.round(t4 * perTbsWeight),
        },
        {
          id: 'Testlet 5',
          label: `Testlet 5 — Final Case TBS`,
          shortLabel: 'Testlet 5 (TBS)',
          itemType: 'Numerical',
          count: t5,
          weightPct: 100 - Math.round(t3 * perTbsWeight) - Math.round(t4 * perTbsWeight),
        },
      ],
    };
  }

  if (kind === 'released') {
    return {
      sectionCode,
      sectionFullTitle: spec.fullTitle,
      paperKind: 'AICPA Released Set',
      paperTitle: `AICPA Released — ${sectionCode} Sample Set ${String(localIdx).padStart(2, '0')}`,
      durationMinutes: 45,
      mcqCount: 20,
      tbsCount: 5,
      totalQuestions: 25,
      maxScaledScore: 99,
      passingScaledScore: 75,
      mcqWeightPct: 50,
      tbsWeightPct: 50,
      testlets: [
        {
          id: 'Testlet 1',
          label: `Testlet 1 — AICPA Released MCQs`,
          shortLabel: 'Testlet 1 (MCQ)',
          itemType: 'MCQ',
          count: 20,
          weightPct: 50,
        },
        {
          id: 'Testlet 2',
          label: `Testlet 2 — AICPA Released TBS`,
          shortLabel: 'Testlet 2 (TBS)',
          itemType: 'Numerical',
          count: 5,
          weightPct: 50,
        },
      ],
    };
  }

  // Full 4-Hour Prometric Exam (Exact Real AICPA Item Counts: 50+7=57 FAR/BAR, 78+7=85 AUD, 72+8=80 REG, 68+7=75 TCP, 82+6=88 ISC)
  const totalQ = spec.mcqTotal + spec.tbsTotal;
  const w3 = Math.round((spec.t3 / spec.tbsTotal) * 50);
  const w4 = Math.round((spec.t4 / spec.tbsTotal) * 50);
  const w5 = 50 - w3 - w4;

  return {
    sectionCode,
    sectionFullTitle: spec.fullTitle,
    paperKind: 'Full Exam',
    paperTitle: `US CPA ${tierLabel} — ${sectionCode} 4-Hr Prometric Mock ${String(localIdx).padStart(2, '0')}`,
    durationMinutes: 240,
    mcqCount: spec.mcqTotal,
    tbsCount: spec.tbsTotal,
    totalQuestions: totalQ,
    maxScaledScore: 99,
    passingScaledScore: 75,
    mcqWeightPct: 50,
    tbsWeightPct: 50,
    testlets: [
      {
        id: 'Testlet 1',
        label: `Testlet 1 — ${sectionCode} Core MCQs`,
        shortLabel: 'T1: MCQ',
        itemType: 'MCQ',
        count: spec.t1,
        weightPct: 25,
      },
      {
        id: 'Testlet 2',
        label: `Testlet 2 — ${sectionCode} Tough MCQs`,
        shortLabel: 'T2: MCQ',
        itemType: 'MCQ',
        count: spec.t2,
        weightPct: 25,
      },
      {
        id: 'Testlet 3',
        label: `Testlet 3 — TBS Exhibits`,
        shortLabel: 'T3: TBS',
        itemType: 'Numerical',
        count: spec.t3,
        weightPct: w3,
      },
      {
        id: 'Testlet 4',
        label: `Testlet 4 — Multi-Exhibit TBS`,
        shortLabel: 'T4: TBS',
        itemType: 'Numerical',
        count: spec.t4,
        weightPct: w4,
      },
      {
        id: 'Testlet 5',
        label: `Testlet 5 — Final Case TBS`,
        shortLabel: 'T5: TBS',
        itemType: 'Numerical',
        count: spec.t5,
        weightPct: w5,
      },
    ],
  };
}

/**
 * Computes exact AICPA 50% MCQ + 50% TBS weighted composite and 0-99 scaled score (0 negative penalty).
 */
export function calculateCpaScaledScore(
  questions: QuestionType[],
  responses: Record<number, number | string>
): {
  scaledScore: number;
  mcqCorrect: number;
  mcqTotal: number;
  tbsCorrect: number;
  tbsTotal: number;
  mcqPctPoints: number;
  tbsPctPoints: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
} {
  let mcqCorrect = 0;
  let mcqTotal = 0;
  let tbsCorrect = 0;
  let tbsTotal = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;

  for (const q of questions) {
    const ans = responses[q.id];
    const isAnswered = ans !== undefined && ans !== '';
    if (q.type === 'Numerical') {
      tbsTotal++;
      if (!isAnswered) {
        unattemptedCount++;
      } else {
        const uNum = parseFloat(String(ans).replace(/[$,%\s]/g, ''));
        const cNum = parseFloat(String(q.correctAnswer).replace(/[$,%\s]/g, ''));
        if (!Number.isNaN(uNum) && !Number.isNaN(cNum) && Math.abs(uNum - cNum) < 0.01) {
          tbsCorrect++;
        } else {
          incorrectCount++;
        }
      }
    } else {
      mcqTotal++;
      if (!isAnswered) {
        unattemptedCount++;
      } else if (Number(ans) === Number(q.correctOption)) {
        mcqCorrect++;
      } else {
        incorrectCount++;
      }
    }
  }

  let compositePct = 0;
  let mcqPctPoints = 0;
  let tbsPctPoints = 0;

  if (mcqTotal > 0 && tbsTotal > 0) {
    mcqPctPoints = (mcqCorrect / mcqTotal) * 50;
    tbsPctPoints = (tbsCorrect / tbsTotal) * 50;
    compositePct = mcqPctPoints + tbsPctPoints;
  } else if (mcqTotal > 0) {
    mcqPctPoints = (mcqCorrect / mcqTotal) * 100;
    compositePct = mcqPctPoints;
  } else if (tbsTotal > 0) {
    tbsPctPoints = (tbsCorrect / tbsTotal) * 100;
    compositePct = tbsPctPoints;
  }

  const correctCount = mcqCorrect + tbsCorrect;
  const scaledScore =
    correctCount === 0
      ? 0
      : Math.min(99, Math.max(1, Math.round(compositePct * 0.99)));

  return {
    scaledScore,
    mcqCorrect,
    mcqTotal,
    tbsCorrect,
    tbsTotal,
    mcqPctPoints: Number(mcqPctPoints.toFixed(1)),
    tbsPctPoints: Number(tbsPctPoints.toFixed(1)),
    correctCount,
    incorrectCount,
    unattemptedCount,
  };
}
