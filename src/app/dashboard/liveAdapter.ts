import { SYLLABUS } from "@/app/test/[testId]/mockData";
import type {
  EntitledPackage,
  EntitledWorkspace,
  InProgressTestState,
  SavedBookmarkItem,
  StoredTestAttempt,
  WorkspaceMockTest,
} from "@/lib/studentEntitlements";
import type { StudentWorkspacePayload } from "./types";

export interface LiveMockPaperItem extends WorkspaceMockTest {
  status: "completed" | "in_progress" | "not_started";
  latestAttempt?: StoredTestAttempt;
  inProgress?: InProgressTestState;
}

export interface LiveChapterItem {
  name: string;
  subject: string;
  classLevel: string;
  questionsCount: number;
  practicedCount: number;
}

export interface LiveDashboardModel {
  activeWorkspace: EntitledWorkspace | null;
  packages: EntitledPackage[];
  activePackages: EntitledPackage[];
  mockPapers: LiveMockPaperItem[];
  chaptersBySubject: Record<string, LiveChapterItem[]>;
  subjects: string[];
  attempts: StoredTestAttempt[];
  workspaceAttempts: StoredTestAttempt[];
  inProgressList: InProgressTestState[];
  bookmarks: SavedBookmarkItem[];
  stats: {
    testsAttempted: number;
    testsCompleted: number;
    totalMocks: number;
    avgScore: number | null;
    bestScore: number | null;
    accuracy: number | null;
    totalPracticeSeconds: number;
  };
  scoreTrend: { test: string; score: number; accuracy: number }[];
  subjectPerformance: { subject: string; accuracy: number; correct: number; wrong: number; score: number }[];
}

const BOTANY_CHAPTERS = new Set([
  "The Living World",
  "Biological Classification",
  "Plant Kingdom",
  "Morphology of Flowering Plants",
  "Anatomy of Flowering Plants",
  "Cell: The Unit of Life",
  "Cell Cycle and Division",
  "Photosynthesis",
  "Respiration in Plants",
  "Plant Growth",
  "Reproduction in Organisms",
  "Sexual Reproduction in Plants",
  "Principles of Inheritance",
  "Molecular Basis of Inheritance",
  "Organisms & Populations",
  "Ecosystem",
  "Biodiversity & Conservation",
]);

export function buildLiveDashboardModel(
  payload: StudentWorkspacePayload,
  activeWorkspace: EntitledWorkspace | null
): LiveDashboardModel {
  const packages = payload.packages || [];
  const activePackages = packages.filter((p) => p.isActive);
  const attempts = payload.attempts || [];
  const bookmarks = payload.bookmarks || [];

  const workspaceAttempts = activeWorkspace
    ? attempts.filter((a) => a.workspaceKey === activeWorkspace.workspaceKey)
    : attempts;

  const inProgressList = Object.values(payload.inProgressTests || {}).filter(
    (item) => !activeWorkspace || item.workspaceKey === activeWorkspace.workspaceKey
  );

  const mockPapers: LiveMockPaperItem[] = (activeWorkspace?.mockTests || []).map(
    (m) => {
      const inProg = payload.inProgressTests?.[m.id];
      const att = workspaceAttempts.find((a) => a.testId === m.id);
      return {
        ...m,
        status: inProg ? "in_progress" : att ? "completed" : "not_started",
        latestAttempt: att,
        inProgress: inProg,
      };
    }
  );

  const subjects =
    activeWorkspace?.subjects || ["Physics", "Chemistry", "Mathematics"];

  // Build real chapters list for JEE or NEET streams
  const chaptersBySubject: Record<string, LiveChapterItem[]> = {};
  const isMedical = activeWorkspace?.streamType === "Medical";
  const isEngineering = activeWorkspace?.streamType === "Engineering";

  if (isEngineering || isMedical) {
    const streamArr = isMedical ? SYLLABUS.Medical : SYLLABUS.Engineering;
    for (const sub of subjects) {
      let rawChaps: { name: string; class: string }[] = [];
      if (isMedical && (sub === "Botany" || sub === "Zoology")) {
        const bio = streamArr.find((s: any) => s.subject === "Biology")?.chapters || [];
        rawChaps = bio.filter((c: any) =>
          sub === "Botany" ? BOTANY_CHAPTERS.has(c.name) : !BOTANY_CHAPTERS.has(c.name)
        );
      } else {
        rawChaps = streamArr.find((s: any) => s.subject === sub)?.chapters || [];
      }

      chaptersBySubject[sub] = rawChaps.map((ch) => {
        const customRuns = attempts.filter(
          (a) => Array.isArray(a.chapters) && a.chapters.includes(ch.name)
        );
        const solvedCount = customRuns.reduce(
          (sum, r) => sum + (r.correctCount + r.incorrectCount),
          0
        );
        return {
          name: ch.name,
          subject: sub,
          classLevel: ch.class || "11th",
          questionsCount: 30,
          practicedCount: solvedCount,
        };
      });
    }
  } else {
    for (const sub of subjects) {
      chaptersBySubject[sub] = [
        {
          name: `${sub} Core Practice Set`,
          subject: sub,
          classLevel: "Standard",
          questionsCount: 30,
          practicedCount: 0,
        },
      ];
    }
  }

  const completedCount = workspaceAttempts.length;
  const testsAttempted = completedCount + inProgressList.length;
  const totalMocks = mockPapers.length;

  let avgScore: number | null = null;
  let bestScore: number | null = null;
  let accuracy: number | null = null;
  let totalPracticeSeconds = 0;

  if (workspaceAttempts.length > 0) {
    avgScore = Math.round(
      workspaceAttempts.reduce((s, a) => s + Number(a.score || 0), 0) /
        workspaceAttempts.length
    );
    bestScore = Math.max(...workspaceAttempts.map((a) => Number(a.score || 0)));

    let corr = 0;
    let ans = 0;
    for (const a of workspaceAttempts) {
      corr += Number(a.correctCount || 0);
      ans += Number(a.correctCount || 0) + Number(a.incorrectCount || 0);
      totalPracticeSeconds += Number(a.timeTakenSeconds || 0);
    }
    accuracy =
      ans > 0
        ? Math.round((corr / ans) * 100)
        : Math.round(
            workspaceAttempts.reduce((s, a) => s + Number(a.accuracy || 0), 0) /
              workspaceAttempts.length
          );
  }

  const scoreTrend = [...workspaceAttempts]
    .slice(0, 10)
    .reverse()
    .map((a, i) => ({
      test: `T${i + 1}`,
      score: a.score,
      accuracy: a.accuracy,
    }));

  const subMap = new Map<
    string,
    { correct: number; wrong: number; score: number }
  >();
  for (const att of workspaceAttempts) {
    for (const s of att.subjectBreakdown || []) {
      const cur = subMap.get(s.subject) || { correct: 0, wrong: 0, score: 0 };
      cur.correct += s.correct || 0;
      cur.wrong += s.incorrect || 0;
      cur.score += s.score || 0;
      subMap.set(s.subject, cur);
    }
  }

  const subjectPerformance = Array.from(subMap.entries()).map(([subject, v]) => {
    const att = v.correct + v.wrong;
    return {
      subject,
      accuracy: att > 0 ? Math.round((v.correct / att) * 100) : 0,
      correct: v.correct,
      wrong: v.wrong,
      score: v.score,
    };
  });

  return {
    activeWorkspace,
    packages,
    activePackages,
    mockPapers,
    chaptersBySubject,
    subjects,
    attempts,
    workspaceAttempts,
    inProgressList,
    bookmarks,
    stats: {
      testsAttempted,
      testsCompleted: completedCount,
      totalMocks,
      avgScore,
      bestScore,
      accuracy,
      totalPracticeSeconds,
    },
    scoreTrend,
    subjectPerformance,
  };
}
