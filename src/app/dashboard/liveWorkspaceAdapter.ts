import type { ExamData } from "./dashboardData";
import type {
  EntitledPackage,
  EntitledWorkspace,
  InProgressTestState,
  SavedBookmarkItem,
  StoredTestAttempt,
} from "@/lib/studentEntitlements";
import { getCpaMockQuestions } from "@/app/test/[testId]/cpaMockData";
import { getCpaPaperConfig } from "@/app/test/[testId]/cpaBlueprintConfig";
import { getQuestionInsight, getQuestionTopic } from "@/app/test/[testId]/data/questionInsights";
import { CPA_PLAN_SPECS } from "@/lib/cpaPlans";

export interface LiveWorkspacePayload {
  packages?: EntitledPackage[];
  workspaces?: EntitledWorkspace[];
  testAttempts?: StoredTestAttempt[];
  bookmarks?: SavedBookmarkItem[];
  inProgressTests?: Record<string, InProgressTestState>;
}

function isCorrectAttemptResponse(
  q: { type: string; correctOption?: number; correctAnswer?: string | number },
  userAns: number | string | undefined
): boolean {
  if (userAns === undefined || userAns === "") return false;
  if (q.type === "MCQ") {
    return Number(userAns) === Number(q.correctOption);
  }
  const uNum = parseFloat(String(userAns).replace(/[$,%\s]/g, ""));
  const cNum = parseFloat(String(q.correctAnswer).replace(/[$,%\s]/g, ""));
  return !Number.isNaN(uNum) && !Number.isNaN(cNum) && Math.abs(uNum - cNum) < 0.01;
}

const DEFAULT_CPA_TOPIC_LIST: {
  topic: string;
  subject: string;
  mastery: number;
  status: "Strong" | "Average" | "Weak";
}[] = [
  { topic: "Conceptual Framework & Operating Income", subject: "FAR", mastery: 78, status: "Strong" },
  { topic: "ASC 842 Leases & Initial ROU Asset", subject: "FAR", mastery: 52, status: "Weak" },
  { topic: "Bonds Payable & Effective Interest", subject: "FAR", mastery: 58, status: "Weak" },
  { topic: "Deferred Income Taxes (ASC 740)", subject: "FAR", mastery: 64, status: "Average" },
  { topic: "Consolidations (ASC 805) & CAR IN BIG", subject: "FAR", mastery: 48, status: "Weak" },
  { topic: "AU-C 705 Audit Opinions & Scope Matrix", subject: "AUD", mastery: 68, status: "Average" },
  { topic: "IRC §351 & §357(c) Corporate Formation", subject: "REG", mastery: 54, status: "Weak" },
  { topic: "GASB Modified Accrual & NFP (ASC 958)", subject: "Discipline", mastery: 62, status: "Average" },
];

export const DEFAULT_CPA_EXAM_DATA: ExamData = {
  id: "us-cpa",
  name: "US CPA 2027",
  shortName: "US CPA",
  category: "Finance & Accounting",
  badge: "AICPA CPA Evolution",
  stats: {
    testsTaken: 0,
    totalTests: 80,
    avgScore: "0 / 99",
    maxScore: 99,
    currentAvgScore: 0,
    accuracy: 0,
    estimatedAir: "Pass Target: 75 / 99",
    percentile: 0,
    streakDays: 1,
    studyHoursThisWeek: 0,
  },
  nextMock: {
    id: "mock-cpa-elite-test-1",
    title: "FAR 4-Hr Prometric Mock 01 (57 Qs)",
    duration: "240 Mins",
    questions: "50 MCQs + 7 TBS",
    status: "Ready to Launch",
    seriesId: "mock-cpa-elite",
  },
  subjects: ["FAR", "AUD", "REG", "BAR / ISC / TCP"],
  series: [
    {
      id: "mock-cpa-elite",
      title: CPA_PLAN_SPECS.elite.title,
      subtitle: CPA_PLAN_SPECS.elite.tagline,
      progress: 0,
      completedTests: 0,
      totalTests: 80,
      statusBadge: "AI Powered • 80 Active",
      gradient: "from-[#142B50] to-[#164A83]",
      isPremium: true,
    },
  ],
  mockPapers: Array.from({ length: 80 }, (_, idx) => {
    const id = `mock-cpa-elite-test-${idx + 1}`;
    const cfg = getCpaPaperConfig(id);
    return {
      id,
      title: cfg.paperTitle,
      testNumber: idx + 1,
      duration: `${cfg.durationMinutes} Mins`,
      questions: cfg.totalQuestions,
      difficulty: idx >= 53 ? "Advanced" : "Challenging",
      status: "not_started" as const,
      maxScore: cfg.maxScaledScore,
      attempts: 0,
      badge: cfg.sectionCode,
    };
  }),
  scoreTrend: [
    { test: "Mock 1", score: 68, avgScore: 62, topperScore: 91 },
    { test: "Mock 2", score: 74, avgScore: 64, topperScore: 92 },
    { test: "Mock 3", score: 79, avgScore: 65, topperScore: 93 },
  ],
  subjectPerformance: [
    { subject: "FAR", accuracy: 0, questionsAttempted: 0, speedPerQSec: 0, mastery: "Needs Practice" },
    { subject: "AUD", accuracy: 0, questionsAttempted: 0, speedPerQSec: 0, mastery: "Needs Practice" },
    { subject: "REG", accuracy: 0, questionsAttempted: 0, speedPerQSec: 0, mastery: "Needs Practice" },
    { subject: "Discipline", accuracy: 0, questionsAttempted: 0, speedPerQSec: 0, mastery: "Needs Practice" },
  ],
  topicStrengths: DEFAULT_CPA_TOPIC_LIST,
  chapters: {
    FAR: [
      { name: "Conceptual Framework & Multi-Step Income Statement", questionsCount: 25, completedCount: 0, difficulty: "Medium" },
      { name: "ASC 842 Leases & Initial ROU Asset Bridge", questionsCount: 22, completedCount: 0, difficulty: "Hard" },
      { name: "Bonds Payable & Effective Interest Schedule", questionsCount: 20, completedCount: 0, difficulty: "Hard" },
      { name: "Revenue Recognition (ASC 606) & Bundles", questionsCount: 24, completedCount: 0, difficulty: "Hard" },
      { name: "Deferred Income Taxes (ASC 740) & Valuation Allowance", questionsCount: 18, completedCount: 0, difficulty: "Hard" },
      { name: "Consolidations (ASC 805 CAR IN BIG) & Cash Flows", questionsCount: 24, completedCount: 0, difficulty: "Hard" },
    ],
    AUD: [
      { name: "Ethics, Independence & Circular Code", questionsCount: 22, completedCount: 0, difficulty: "Medium" },
      { name: "COSO Internal Control & Segregation of Duties (ARC)", questionsCount: 24, completedCount: 0, difficulty: "Medium" },
      { name: "Monetary Unit Sampling (MUS) & Audit Evidence", questionsCount: 20, completedCount: 0, difficulty: "Hard" },
      { name: "AU-C 705 Modified Opinions & PCAOB AS 2201", questionsCount: 25, completedCount: 0, difficulty: "Hard" },
    ],
    REG: [
      { name: "IRC §351 Corporate Formation & §357(c) Boot", questionsCount: 22, completedCount: 0, difficulty: "Hard" },
      { name: "IRC §1031 Like-Kind Exchanges & MACRS", questionsCount: 20, completedCount: 0, difficulty: "Hard" },
      { name: "S-Corp AAA/Stock Basis & Partnerships (§751)", questionsCount: 22, completedCount: 0, difficulty: "Hard" },
      { name: "Circular 230 Preparer Penalties & Business Law", questionsCount: 18, completedCount: 0, difficulty: "Medium" },
    ],
    "BAR / ISC / TCP": [
      { name: "BAR — WACC, Variance Analysis & Governmental Net Position", questionsCount: 25, completedCount: 0, difficulty: "Hard" },
      { name: "ISC — SOC 1/SOC 2 Reporting, RBAC & RTO/RPO", questionsCount: 22, completedCount: 0, difficulty: "Medium" },
      { name: "TCP — Advanced Entity Tax Planning & Trusts", questionsCount: 20, completedCount: 0, difficulty: "Hard" },
    ],
  },
  mistakes: [],
  purchases: [],
};

/**
 * Hydrates real US CPA Elite / Premium / Basic workspaces, all 80 active tests,
 * real attempt history, calculated weak chapters, mistake notebook, and purchases.
 */
export function buildLiveCpaDashboardData(payload: LiveWorkspacePayload): ExamData | null {
  const workspaces = payload.workspaces || [];
  const packages = payload.packages || [];
  const cpaWs = workspaces.find((w) => w.workspaceKey === "finance-accounting");
  const cpaPkgs = packages.filter(
    (p) => p.workspaceKey === "finance-accounting" || p.seriesId === 0
  );

  if (!cpaWs && cpaPkgs.length === 0) return null;

  const allAttempts = (payload.testAttempts || []).filter(
    (a) => a.workspaceKey === "finance-accounting" || String(a.testId || "").includes("cpa")
  );
  const inProgressMap = payload.inProgressTests || {};
  const bookmarks = (payload.bookmarks || []).filter(
    (b) => !b.testId || b.testId.includes("cpa")
  );

  // Build lookup of latest score & attempts per testId
  const attemptsByTest = new Map<string, StoredTestAttempt[]>();
  for (const att of allAttempts) {
    const arr = attemptsByTest.get(att.testId) || [];
    arr.push(att);
    attemptsByTest.set(att.testId, arr);
  }

  const wsMocks = cpaWs?.mockTests || [];
  const mockPapers: ExamData["mockPapers"] = wsMocks.map((m, idx) => {
    const atts = attemptsByTest.get(m.id) || [];
    const latest = atts[0];
    const hasInProg = Boolean(inProgressMap[m.id]);
    return {
      id: m.id,
      title: m.title,
      testNumber: idx + 1,
      duration: `${m.durationMinutes} Mins`,
      questions: m.totalQuestions,
      difficulty: (m.difficulty as any) || "Advanced",
      status: latest ? "completed" : hasInProg ? "in_progress" : "not_started",
      score: latest ? latest.score : undefined,
      maxScore: m.maxMarks || 99,
      attempts: atts.length,
      badge: latest
        ? latest.score >= 75
          ? "Passed (75+)"
          : `${latest.score}/99 Scaled`
        : hasInProg
          ? "Resume"
          : m.categoryType === "Intensive Mock"
            ? "Hard Exhibit TBS"
            : m.categoryType,
    };
  });

  // Enrolled series cards
  const completedUniqueCount = mockPapers.filter((p) => p.status === "completed").length;
  const totalTestsCount = Math.max(mockPapers.length, cpaPkgs[0]?.availableTestsCount || 80);

  const series: ExamData["series"] = cpaPkgs.map((pkg) => {
    const pkgSeriesSlug =
      pkg.seriesId === 56 || /elite/i.test(pkg.planTier)
        ? "mock-cpa-elite"
        : pkg.seriesId === 70 || /basic/i.test(pkg.planTier)
          ? "mock-cpa-basic"
          : "mock-cpa-premium";
    const total = pkg.availableTestsCount || totalTestsCount;
    const prog = Math.min(100, Math.round((completedUniqueCount / Math.max(1, total)) * 100));
    return {
      id: pkgSeriesSlug,
      title: pkg.title,
      subtitle: `${total} Active Tests • ${pkg.validityLabel}`,
      progress: prog,
      completedTests: completedUniqueCount,
      totalTests: total,
      statusBadge: pkg.isActive ? `${pkg.planTier} Active` : "Expired",
      gradient: "from-[#142B50] to-[#164A83]",
      isPremium: pkg.planTier !== "Basic",
    };
  });

  // Compute automated Weak Chapters & Mistakes from every real CPA attempt
  const topicAgg = new Map<
    string,
    { topic: string; subject: string; total: number; correct: number }
  >();
  const sectionAgg = new Map<
    string,
    { subject: string; total: number; correct: number; attempted: number }
  >();
  const derivedMistakes: ExamData["mistakes"] = [];
  const seenMistakeKeys = new Set<string>();

  for (const att of allAttempts.slice(0, 12)) {
    const qs = getCpaMockQuestions(att.testId);
    const resp = att.responses || {};
    const secCode = att.testTitle.includes("AUD")
      ? "AUD"
      : att.testTitle.includes("REG")
        ? "REG"
        : att.testTitle.includes("BAR") || att.testTitle.includes("ISC") || att.testTitle.includes("TCP")
          ? "Discipline"
          : "FAR";

    for (const q of qs) {
      const userAns = resp[q.id];
      const topicName = getQuestionTopic(q);
      const tKey = `${secCode}::${topicName}`;
      if (!topicAgg.has(tKey)) {
        topicAgg.set(tKey, { topic: topicName, subject: secCode, total: 0, correct: 0 });
      }
      if (!sectionAgg.has(secCode)) {
        sectionAgg.set(secCode, { subject: secCode, total: 0, correct: 0, attempted: 0 });
      }

      const secBucket = sectionAgg.get(secCode)!;
      secBucket.total++;

      if (userAns !== undefined && userAns !== "") {
        secBucket.attempted++;
        const tb = topicAgg.get(tKey)!;
        tb.total++;
        const ok = isCorrectAttemptResponse(q, userAns);
        if (ok) {
          tb.correct++;
          secBucket.correct++;
        } else {
          const mKey = `${att.testId}-${q.id}`;
          if (!seenMistakeKeys.has(mKey) && derivedMistakes.length < 25) {
            seenMistakeKeys.add(mKey);
            const insight = getQuestionInsight(q, userAns, true, false);
            derivedMistakes.push({
              id: mKey,
              subject: secCode,
              topic: topicName,
              question: q.textEn,
              studentAnswer: insight.userAnswerLabelEn || String(userAns),
              correctAnswer: insight.correctAnswerLabelEn || String(q.correctAnswer || ""),
              explanation: q.solutionEn || insight.solutionEn,
              difficulty: "Hard",
              testTitle: att.testTitle,
              date: att.completedAt.slice(0, 10),
              type: "incorrect",
            });
          }
        }
      }
    }
  }

  // Include explicit user bookmarks into Mistake Notebook
  for (const bm of bookmarks) {
    const bKey = `bm-${bm.questionKey}`;
    if (!seenMistakeKeys.has(bKey)) {
      seenMistakeKeys.add(bKey);
      derivedMistakes.push({
        id: bKey,
        subject: bm.subject || "FAR",
        topic: bm.chapter || bm.subject || "Saved Question",
        question: bm.questionText,
        studentAnswer: "Bookmarked for Revision",
        correctAnswer: bm.correctAnswer || "Open Test Solutions to Verify",
        explanation:
          bm.explanation ||
          "Saved directly during your Prometric CPA test attempt for targeted review.",
        difficulty: "Hard",
        testTitle: `CPA Test (${bm.testId})`,
        date: (bm.savedAt || "").slice(0, 10),
        type: "marked_review",
      });
    }
  }

  // Sort weakest chapters first so Analytics highlights exact weak topics
  const computedTopics = Array.from(topicAgg.values())
    .filter((t) => t.total > 0)
    .map((t) => {
      const mastery = Math.round((t.correct / t.total) * 100);
      const status: "Strong" | "Average" | "Weak" =
        mastery >= 75 ? "Strong" : mastery >= 55 ? "Average" : "Weak";
      return { topic: t.topic, subject: t.subject, mastery, status };
    })
    .sort((a, b) => a.mastery - b.mastery);

  const topicStrengths = computedTopics.slice(0, 12);

  const avgScaled =
    allAttempts.length > 0
      ? Math.round(allAttempts.reduce((s, a) => s + Number(a.score || 0), 0) / allAttempts.length)
      : 0;
  const avgAcc =
    allAttempts.length > 0
      ? Math.round(allAttempts.reduce((s, a) => s + Number(a.accuracy || 0), 0) / allAttempts.length)
      : 0;

  const totalHours = Number(
    (
      allAttempts.reduce((s, a) => s + Number(a.timeTakenSeconds || 0), 0) / 3600
    ).toFixed(1)
  );

  const scoreTrend: ExamData["scoreTrend"] =
    allAttempts.length > 0
      ? [...allAttempts]
          .slice(0, 8)
          .reverse()
          .map((a, idx) => ({
            test: `#${idx + 1}`,
            score: a.score,
            avgScore: 66,
            topperScore: 91,
          }))
      : [];

  const subjectPerformance: ExamData["subjectPerformance"] = ["FAR", "AUD", "REG", "Discipline"].map(
    (sec) => {
      const s = sectionAgg.get(sec);
      const acc = s && s.attempted > 0 ? Math.round((s.correct / s.attempted) * 100) : 0;
      const mastery: "Mastered" | "Proficient" | "Needs Practice" =
        acc >= 75 ? "Mastered" : acc >= 55 ? "Proficient" : "Needs Practice";
      return {
        subject: sec,
        accuracy: acc,
        questionsAttempted: s?.attempted || 0,
        speedPerQSec: s && s.attempted > 0 ? 78 : 0,
        mastery,
      };
    }
  );

  const nextUnfinished = mockPapers.find((p) => p.status !== "completed") || mockPapers[0];

  const purchases: ExamData["purchases"] = cpaPkgs.map((pkg) => ({
    id: String(pkg.purchaseId),
    planName: pkg.title,
    exam: "US CPA",
    amount: `₹${Number(pkg.amountPaid || 2999).toLocaleString("en-IN")}`,
    purchaseDate: new Date(pkg.purchaseDate).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    validTill: pkg.validityLabel,
    status: pkg.isActive ? "Active" : "Expired",
    orderId: pkg.orderId,
    features:
      pkg.seriesId === 56 || /elite/i.test(pkg.planTier || "")
        ? CPA_PLAN_SPECS.elite.features.slice(0, 5)
        : /basic/i.test(pkg.planTier || "")
          ? CPA_PLAN_SPECS.basic.features.slice(0, 5)
          : CPA_PLAN_SPECS.premium.features.slice(0, 5),
  }));

  return {
    ...DEFAULT_CPA_EXAM_DATA,
    badge: cpaWs?.isElite ? "US CPA Elite • 80 Active" : "AICPA CPA Evolution",
    stats: {
      testsTaken: allAttempts.length,
      totalTests: totalTestsCount,
      avgScore: `${avgScaled} / 99`,
      maxScore: 99,
      currentAvgScore: avgScaled,
      accuracy: avgAcc,
      estimatedAir: avgScaled >= 75 ? `Passing (${avgScaled}/99)` : "Pass Target: 75 / 99",
      percentile: avgScaled > 0 ? Math.min(99, Math.round((avgScaled / 99) * 95)) : 0,
      streakDays: Math.max(1, allAttempts.length),
      studyHoursThisWeek: totalHours,
    },
    nextMock: nextUnfinished
      ? {
          id: nextUnfinished.id,
          title: nextUnfinished.title,
          duration: nextUnfinished.duration,
          questions: `${nextUnfinished.questions} Qs (50% MCQ + 50% TBS)`,
          status: nextUnfinished.status === "in_progress" ? "Resume Attempt" : "Ready to Launch",
          seriesId: series[0]?.id || "mock-cpa-elite",
        }
      : DEFAULT_CPA_EXAM_DATA.nextMock,
    series: series.length > 0 ? series : [],
    mockPapers,
    scoreTrend,
    subjectPerformance,
    topicStrengths,
    mistakes: derivedMistakes,
    purchases,
  };
}

export function buildEmptyLockedExamData(examTitle: string): ExamData {
  const cleanTitle = examTitle || "No Active Test Series";
  const isCpa = /cpa|cma|cia|ea/i.test(cleanTitle);
  const isNeet = /neet|medical/i.test(cleanTitle);
  const maxScore = isCpa ? 99 : isNeet ? 720 : 300;
  return {
    id: isCpa ? "us-cpa" : isNeet ? "neet-ug" : "locked",
    name: cleanTitle,
    shortName: cleanTitle.replace(/\s*202\d$/, ""),
    category: isCpa ? "Finance & Accounting" : isNeet ? "Medical Entrance" : "Competitive Exam",
    badge: "No Active Pass",
    stats: {
      testsTaken: 0,
      totalTests: 0,
      avgScore: `0 / ${maxScore}`,
      maxScore,
      currentAvgScore: 0,
      accuracy: 0,
      estimatedAir: "Enroll to Unlock",
      percentile: 0,
      streakDays: 0,
      studyHoursThisWeek: 0,
    },
    nextMock: {
      id: "browse-plans",
      title: "Unlock a Test Series Plan to Begin",
      duration: "Instant Activation",
      questions: "Purchase or Admin ₹0 Grant",
      status: "Locked",
      seriesId: "",
    },
    subjects: isCpa
      ? ["FAR", "AUD", "REG", "Discipline"]
      : isNeet
        ? ["Physics", "Chemistry", "Botany", "Zoology"]
        : ["Physics", "Chemistry", "Mathematics"],
    series: [],
    mockPapers: [],
    scoreTrend: [],
    subjectPerformance: [],
    topicStrengths: [],
    chapters: {},
    mistakes: [],
    purchases: [],
  };
}

export function buildLiveExamDataMap(
  payload: LiveWorkspacePayload,
  examTemplateChapters: Record<string, ExamData["chapters"]>
): Record<string, ExamData> {
  const result: Record<string, ExamData> = {};
  const workspaces = payload.workspaces || [];
  const packages = (payload.packages || []).filter((p) => p.isActive);
  if (workspaces.length === 0 && packages.length === 0) {
    return result;
  }

  // 1. US CPA workspace
  const liveCpa = buildLiveCpaDashboardData(payload);
  if (liveCpa && (liveCpa.series.length > 0 || liveCpa.purchases.length > 0)) {
    result["US CPA 2027"] = liveCpa;
  }

  // 2. Non-CPA active workspaces (JEE Main, JEE Advanced, NEET UG, etc.)
  for (const ws of workspaces) {
    if (ws.workspaceKey === "finance-accounting") continue;

    const displayName =
      ws.workspaceKey === "jee-main"
        ? "JEE Main 2027"
        : ws.workspaceKey === "jee-advanced"
          ? "JEE Advanced 2027"
          : ws.workspaceKey === "neet"
            ? "NEET UG 2027"
            : ws.examLabel;

    const allAttempts = (payload.testAttempts || []).filter(
      (a) => a.workspaceKey === ws.workspaceKey
    );
    const inProgressMap = payload.inProgressTests || {};
    const attemptsByTest = new Map<string, StoredTestAttempt[]>();
    for (const att of allAttempts) {
      const arr = attemptsByTest.get(att.testId) || [];
      arr.push(att);
      attemptsByTest.set(att.testId, arr);
    }

    const mockPapers: ExamData["mockPapers"] = ws.mockTests.map((m, idx) => {
      const atts = attemptsByTest.get(m.id) || [];
      const latest = atts[0];
      const hasInProg = Boolean(inProgressMap[m.id]);
      return {
        id: m.id,
        title: m.title,
        testNumber: idx + 1,
        duration: `${m.durationMinutes} Mins`,
        questions: m.totalQuestions,
        difficulty: (m.difficulty as any) || "Moderate",
        status: latest ? "completed" : hasInProg ? "in_progress" : "not_started",
        score: latest ? latest.score : undefined,
        maxScore: m.maxMarks || (ws.workspaceKey === "neet" ? 720 : 300),
        attempts: atts.length,
        badge: latest
          ? `${latest.score}/${m.maxMarks}`
          : hasInProg
            ? "Resume"
            : m.categoryType,
      };
    });

    const completedCount = mockPapers.filter((p) => p.status === "completed").length;
    const series: ExamData["series"] = ws.packages.map((pkg) => {
      const tierLower = (pkg.planTier || "basic").toLowerCase();
      const slug =
        ws.workspaceKey === "jee-main"
          ? `mock-eng-main-${tierLower.includes("elite") ? "elite" : tierLower.includes("premium") ? "premium" : "basic"}`
          : ws.workspaceKey === "jee-advanced"
            ? `mock-eng-adv-${tierLower.includes("elite") ? "elite" : tierLower.includes("premium") ? "premium" : "basic"}`
            : ws.workspaceKey === "neet"
              ? `mock-med-neet-${tierLower.includes("elite") ? "elite" : tierLower.includes("premium") ? "premium" : "basic"}`
              : String(pkg.seriesId);
      const total = pkg.availableTestsCount || mockPapers.length;
      return {
        id: slug,
        title: pkg.title,
        subtitle: `${total} Active Tests • ${pkg.validityLabel}`,
        progress: Math.min(100, Math.round((completedCount / Math.max(1, total)) * 100)),
        completedTests: completedCount,
        totalTests: total,
        statusBadge: `${pkg.planTier} Active`,
        gradient: "from-[#142B50] to-[#164A83]",
        isPremium: !/basic/i.test(pkg.planTier),
      };
    });

    const maxScore = ws.workspaceKey === "neet" ? 720 : 300;
    const avgScoreNum =
      allAttempts.length > 0
        ? Math.round(allAttempts.reduce((s, a) => s + Number(a.score || 0), 0) / allAttempts.length)
        : 0;
    const avgAcc =
      allAttempts.length > 0
        ? Math.round(allAttempts.reduce((s, a) => s + Number(a.accuracy || 0), 0) / allAttempts.length)
        : 0;

    const rawTemplateChapters = examTemplateChapters[displayName] || {};
    const zeroedChapters: ExamData["chapters"] = {};
    for (const [sub, arr] of Object.entries(rawTemplateChapters)) {
      zeroedChapters[sub] = arr.map((ch) => ({ ...ch, completedCount: 0 }));
    }

    const nextUnfinished = mockPapers.find((p) => p.status !== "completed") || mockPapers[0];

    result[displayName] = {
      id: ws.workspaceKey,
      name: displayName,
      shortName: ws.shortLabel,
      category: ws.streamType,
      badge: `${ws.planTier} Unlocked`,
      stats: {
        testsTaken: allAttempts.length,
        totalTests: ws.packages[0]?.availableTestsCount || mockPapers.length,
        avgScore: `${avgScoreNum} / ${maxScore}`,
        maxScore,
        currentAvgScore: avgScoreNum,
        accuracy: avgAcc,
        estimatedAir: allAttempts.length > 0 ? "Active Ranker" : "Take First Mock",
        percentile: allAttempts.length > 0 ? Math.min(99, Math.max(50, avgAcc)) : 0,
        streakDays: Math.min(allAttempts.length, 30),
        studyHoursThisWeek: Number(
          (
            allAttempts.reduce((s, a) => s + Number(a.timeTakenSeconds || 0), 0) / 3600
          ).toFixed(1)
        ),
      },
      nextMock: nextUnfinished
        ? {
            id: nextUnfinished.id,
            title: nextUnfinished.title,
            duration: nextUnfinished.duration,
            questions: `${nextUnfinished.questions} Questions`,
            status: nextUnfinished.status === "in_progress" ? "Resume Attempt" : "Ready to Launch",
            seriesId: series[0]?.id || "",
          }
        : buildEmptyLockedExamData(displayName).nextMock,
      subjects: ws.subjects,
      series,
      mockPapers,
      scoreTrend: [...allAttempts]
        .slice(0, 8)
        .reverse()
        .map((a, idx) => ({
          test: `#${idx + 1}`,
          score: a.score,
          avgScore: Math.round(maxScore * 0.55),
          topperScore: Math.round(maxScore * 0.92),
        })),
      subjectPerformance: ws.subjects.map((sub) => ({
        subject: sub,
        accuracy: 0,
        questionsAttempted: 0,
        speedPerQSec: 0,
        mastery: "Needs Practice",
      })),
      topicStrengths: [],
      chapters: zeroedChapters,
      mistakes: (payload.bookmarks || [])
        .filter((b) => b.workspaceKey === ws.workspaceKey)
        .map((bm) => ({
          id: `bm-${bm.questionKey}`,
          subject: bm.subject || ws.subjects[0] || "Subject",
          topic: bm.chapter || "Saved Topic",
          question: bm.questionText,
          studentAnswer: "Bookmarked",
          correctAnswer: bm.correctAnswer || "View Solutions",
          explanation: bm.explanation || "Saved during test attempt.",
          difficulty: "Medium",
          testTitle: bm.testId,
          date: (bm.savedAt || "").slice(0, 10),
          type: "marked_review",
        })),
      purchases: ws.packages.map((pkg) => ({
        id: String(pkg.purchaseId),
        planName: pkg.title,
        exam: ws.examLabel,
        amount: `₹${Number(pkg.amountPaid || 0).toLocaleString("en-IN")}`,
        purchaseDate: new Date(pkg.purchaseDate).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        validTill: pkg.validityLabel,
        status: pkg.isActive ? "Active" : "Expired",
        orderId: pkg.orderId,
        features: [
          `${pkg.availableTestsCount || mockPapers.length} Full & Sectional Tests`,
          pkg.capabilities.allowDetailedAnalytics
            ? "Detailed Solutions & Analytics"
            : "Standard Score Analysis",
          pkg.capabilities.allowCustomBuilder
            ? "AI Custom Test Builder Included"
            : `Valid: ${pkg.validityLabel}`,
        ],
      })),
    };
  }

  return result;
}
