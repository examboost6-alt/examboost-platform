import { PACKAGE_METADATA_BY_TITLE_PUBLIC, inferCategorySlugFromText } from './catalogHelpers';
import { getCpaPaperConfig } from '@/app/test/[testId]/cpaBlueprintConfig';

export type WorkspaceKey =
  | 'jee-main'
  | 'jee-advanced'
  | 'neet'
  | 'upsc'
  | 'ssc'
  | 'banking'
  | 'railways'
  | 'state-psc'
  | 'police'
  | 'law'
  | 'mba'
  | 'teaching'
  | 'cuet'
  | 'finance-accounting'
  | 'general';

export interface WorkspaceMockTest {
  id: string;
  dbTestId?: number;
  seriesId: number;
  title: string;
  examLabel: string;
  workspaceKey: WorkspaceKey;
  categoryType: 'Full Syllabus' | 'Subject-wise' | 'Chapter-wise' | 'Intensive Mock';
  subjectFocus?: string;
  totalQuestions: number;
  maxMarks: number;
  durationMinutes: number;
  difficulty?: 'Easy' | 'Moderate' | 'Advanced';
  isFree?: boolean;
}

export interface WorkspacePyqItem {
  id: string;
  workspaceKey: WorkspaceKey;
  exam: string;
  year: number;
  subject: string;
  chapter: string;
  questionType: 'MCQ' | 'Numerical';
  questionText: string;
  options?: { id: number; text: string }[];
  correctOption?: number;
  correctAnswer?: string;
  solution?: string;
}

export interface EntitledPackage {
  purchaseId: number;
  seriesId: number;
  title: string;
  description: string;
  examName: string;
  category: string;
  workspaceKey: WorkspaceKey;
  planTier: string;
  thumbnailUrl: string | null;
  orderId: string;
  paymentId: string;
  amountPaid: number;
  purchaseDate: string;
  validityLabel: string;
  expiresAt: string | null;
  isExpired: boolean;
  isActive: boolean;
  availableTestsCount: number;
  linkedTests: {
    id: number;
    seriesId: number;
    title: string;
    type: string;
    durationMinutes: number;
    totalQuestions: number;
    isFree: boolean;
  }[];
  capabilities: {
    allowMocks: boolean;
    allowPyqs: boolean;
    pyqCount: number | null;
    allowCustomBuilder: boolean;
    customBuilderMode: 'standard' | 'advanced' | 'none';
    allowDetailedAnalytics: boolean;
  };
}

export interface EntitledWorkspace {
  workspaceKey: WorkspaceKey;
  examLabel: string;
  shortLabel: string;
  streamType: 'Engineering' | 'Medical' | 'General';
  subjects: string[];
  primarySeriesId: number;
  planTier: string;
  isElite: boolean;
  allowPyqs: boolean;
  allowCustomBuilder: boolean;
  customBuilderMode: 'standard' | 'advanced' | 'none';
  allowDetailedAnalytics: boolean;
  packages: EntitledPackage[];
  mockTests: WorkspaceMockTest[];
}

export interface StoredTestAttempt {
  attemptId: string;
  testId: string;
  testTitle: string;
  examLabel: string;
  workspaceKey: WorkspaceKey;
  testType: string;
  subjectFilter?: string;
  totalQuestions: number;
  maxMarks: number;
  score: number;
  accuracy: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  timeTakenSeconds: number;
  completedAt: string;
  responses: Record<number, number | string>;
  subjectBreakdown?: {
    subject: string;
    correct: number;
    incorrect: number;
    unattempted: number;
    score: number;
    accuracy: number;
  }[];
  chapters?: string[];
  isCustom?: boolean;
}

export interface SavedBookmarkItem {
  questionKey: string;
  testId: string;
  workspaceKey: WorkspaceKey;
  examLabel: string;
  subject: string;
  chapter: string;
  questionText: string;
  options?: { id: number; text: string }[];
  correctOption?: number;
  correctAnswer?: string;
  explanation?: string;
  savedAt: string;
}

export interface InProgressTestState {
  testId: string;
  testTitle: string;
  workspaceKey: WorkspaceKey;
  responses: Record<number, number | string>;
  status: Record<number, string>;
  timeLeftSeconds: number;
  currentQuestionIndex: number;
  updatedAt: string;
}

export interface CustomTestRecord {
  id: string;
  title: string;
  workspaceKey: WorkspaceKey;
  examType: 'Engineering' | 'Medical';
  subject: string;
  chapters: string[];
  difficulty: string;
  questionCount: number;
  durationMinutes: number;
  createdAt: string;
}

export interface SupportTicketRecord {
  id: string;
  category: 'Payment Issue' | 'Test Issue' | 'Account Access Issue' | 'General Inquiry';
  subject: string;
  message: string;
  status: 'Submitted' | 'In Review' | 'Resolved';
  createdAt: string;
}

export interface DashboardNotification {
  id: string;
  type: 'payment' | 'expiry' | 'test' | 'system';
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export function computePackageExpiry(
  purchaseDateIso: string,
  validityLabel: string | null
): { expiresAt: string | null; isExpired: boolean } {
  if (!validityLabel) return { expiresAt: null, isExpired: false };
  const monthsMatch = validityLabel.match(/(\d+)\s*month/i);
  if (monthsMatch) {
    const months = parseInt(monthsMatch[1], 10);
    if (Number.isFinite(months) && months > 0) {
      const start = new Date(purchaseDateIso);
      if (!Number.isNaN(start.getTime())) {
        const exp = new Date(start);
        exp.setMonth(exp.getMonth() + months);
        return {
          expiresAt: exp.toISOString(),
          isExpired: Date.now() > exp.getTime(),
        };
      }
    }
  }
  const yearsMatch = validityLabel.match(/(\d+)\s*year/i);
  if (yearsMatch) {
    const years = parseInt(yearsMatch[1], 10);
    if (Number.isFinite(years) && years > 0) {
      const start = new Date(purchaseDateIso);
      if (!Number.isNaN(start.getTime())) {
        const exp = new Date(start);
        exp.setFullYear(exp.getFullYear() + years);
        return {
          expiresAt: exp.toISOString(),
          isExpired: Date.now() > exp.getTime(),
        };
      }
    }
  }
  return { expiresAt: null, isExpired: false };
}

export function resolveWorkspaceKey(
  title: string,
  exam: string | null,
  category: string | null
): WorkspaceKey {
  const hay = `${title} ${exam || ''} ${category || ''}`.toLowerCase();
  if (/jee\s*advanced/.test(hay)) return 'jee-advanced';
  if (/jee\s*main|\bjee\b|bitsat|viteee|srmjeee/.test(hay)) return 'jee-main';
  if (/\bneet\b|medical|aiims|jipmer|afmc/.test(hay)) return 'neet';
  const catSlug = inferCategorySlugFromText(hay);
  if (catSlug === 'upsc') return 'upsc';
  if (catSlug === 'ssc') return 'ssc';
  if (catSlug === 'banking') return 'banking';
  if (catSlug === 'railways') return 'railways';
  if (catSlug === 'state-psc') return 'state-psc';
  if (catSlug === 'police') return 'police';
  if (catSlug === 'law') return 'law';
  if (catSlug === 'mba') return 'mba';
  if (catSlug === 'teaching') return 'teaching';
  if (catSlug === 'cuet') return 'cuet';
  if (catSlug === 'finance-accounting') return 'finance-accounting';
  return 'general';
}

export function getWorkspaceDisplayMeta(key: WorkspaceKey): {
  examLabel: string;
  shortLabel: string;
  streamType: 'Engineering' | 'Medical' | 'General';
  subjects: string[];
} {
  switch (key) {
    case 'jee-main':
      return {
        examLabel: 'JEE Main',
        shortLabel: 'JEE Main',
        streamType: 'Engineering',
        subjects: ['Physics', 'Chemistry', 'Mathematics'],
      };
    case 'jee-advanced':
      return {
        examLabel: 'JEE Advanced',
        shortLabel: 'JEE Adv',
        streamType: 'Engineering',
        subjects: ['Physics', 'Chemistry', 'Mathematics'],
      };
    case 'neet':
      return {
        examLabel: 'NEET UG',
        shortLabel: 'NEET',
        streamType: 'Medical',
        subjects: ['Physics', 'Chemistry', 'Botany', 'Zoology'],
      };
    case 'upsc':
      return {
        examLabel: 'UPSC Civil Services',
        shortLabel: 'UPSC',
        streamType: 'General',
        subjects: ['General Studies', 'Polity', 'Economy', 'Geography', 'CSAT'],
      };
    case 'ssc':
      return {
        examLabel: 'SSC Examinations',
        shortLabel: 'SSC',
        streamType: 'General',
        subjects: ['Quantitative Aptitude', 'English', 'Reasoning', 'General Awareness'],
      };
    case 'banking':
      return {
        examLabel: 'Banking & Insurance',
        shortLabel: 'Banking',
        streamType: 'General',
        subjects: ['Quantitative Aptitude', 'Reasoning Ability', 'English Language', 'Banking Awareness'],
      };
    case 'railways':
      return {
        examLabel: 'Railway RRB Exams',
        shortLabel: 'Railways',
        streamType: 'General',
        subjects: ['Mathematics', 'General Intelligence', 'General Science', 'General Awareness'],
      };
    case 'state-psc':
      return {
        examLabel: 'State PSC',
        shortLabel: 'State PSC',
        streamType: 'General',
        subjects: ['General Studies', 'State GK', 'CSAT'],
      };
    case 'police':
      return {
        examLabel: 'Police Recruitment',
        shortLabel: 'Police',
        streamType: 'General',
        subjects: ['General Knowledge', 'Reasoning', 'Numerical Ability', 'Hindi / English'],
      };
    case 'law':
      return {
        examLabel: 'CLAT & Law Entrance',
        shortLabel: 'Law',
        streamType: 'General',
        subjects: ['Legal Reasoning', 'Logical Reasoning', 'English', 'Current Affairs'],
      };
    case 'mba':
      return {
        examLabel: 'CAT & MBA Entrance',
        shortLabel: 'MBA',
        streamType: 'General',
        subjects: ['VARC', 'DILR', 'Quantitative Ability'],
      };
    case 'teaching':
      return {
        examLabel: 'Teaching (CTET / TET)',
        shortLabel: 'Teaching',
        streamType: 'General',
        subjects: ['Child Development', 'Languages', 'Mathematics', 'Environmental Studies'],
      };
    case 'cuet':
      return {
        examLabel: 'CUET UG',
        shortLabel: 'CUET',
        streamType: 'General',
        subjects: ['Language', 'Domain Subjects', 'General Test'],
      };
    case 'finance-accounting':
      return {
        examLabel: 'CPA / CMA / CIA / EA',
        shortLabel: 'Finance',
        streamType: 'General',
        subjects: ['Financial Accounting', 'Auditing', 'Regulation', 'Management Accounting'],
      };
    default:
      return {
        examLabel: 'Competitive Examination',
        shortLabel: 'Exam',
        streamType: 'General',
        subjects: ['General Studies', 'Aptitude'],
      };
  }
}

function buildMockTestsForWorkspace(
  workspaceKey: WorkspaceKey,
  pkg: EntitledPackage
): WorkspaceMockTest[] {
  const results: WorkspaceMockTest[] = [];

  // 1. Include any linked database tests in public.tests
  for (const t of pkg.linkedTests) {
    const totalQ = t.totalQuestions || 50;
    results.push({
      id: String(t.id),
      dbTestId: t.id,
      seriesId: pkg.seriesId,
      title: t.title,
      examLabel: pkg.examName,
      workspaceKey,
      categoryType: /chapter|topic/i.test(t.type)
        ? 'Chapter-wise'
        : /subject|sectional|quiz/i.test(t.type)
          ? 'Subject-wise'
          : 'Full Syllabus',
      totalQuestions: totalQ,
      maxMarks: totalQ * (/ssc|bank|railway/i.test(pkg.examName) ? 1 : 4),
      durationMinutes: t.durationMinutes || 60,
      difficulty: /elite|ultimate|pro/i.test(pkg.planTier) ? 'Advanced' : 'Moderate',
      isFree: t.isFree,
    });
  }

  // 2. For JEE Main, JEE Advanced, and NEET packages, expose real test engine question banks from mockData.ts
  if (workspaceKey === 'jee-main') {
    for (let i = 1; i <= 15; i++) {
      const id = `mock-eng-1-test-${i}`;
      if (!results.some((r) => r.id === id)) {
        results.push({
          id,
          seriesId: pkg.seriesId,
          title: `JEE Main Full Syllabus Mock ${String(i).padStart(2, '0')}`,
          examLabel: 'JEE Main',
          workspaceKey: 'jee-main',
          categoryType: 'Full Syllabus',
          totalQuestions: 75,
          maxMarks: 300,
          durationMinutes: 180,
          difficulty: i > 10 ? 'Advanced' : 'Moderate',
          isFree: i === 1,
        });
      }
    }
  } else if (workspaceKey === 'jee-advanced') {
    const sessionCount =
      /elite/i.test(pkg.planTier)
        ? 10
        : /premium/i.test(pkg.planTier)
          ? 6
          : 3;
    for (let s = 1; s <= sessionCount; s++) {
      const sessionNum = String(s).padStart(2, '0');
      const p1Id = `mock-eng-2-test-${(s - 1) * 2 + 1}`;
      const p2Id = `mock-eng-2-test-${(s - 1) * 2 + 2}`;
      if (!results.some((r) => r.id === p1Id)) {
        results.push({
          id: p1Id,
          seriesId: pkg.seriesId,
          title: `JEE Advanced Mock Session ${sessionNum} — Paper 1`,
          examLabel: 'JEE Advanced',
          workspaceKey: 'jee-advanced',
          categoryType: 'Full Syllabus',
          totalQuestions: 54,
          maxMarks: 180,
          durationMinutes: 180,
          difficulty: 'Advanced',
          isFree: s === 1,
        });
      }
      if (!results.some((r) => r.id === p2Id)) {
        results.push({
          id: p2Id,
          seriesId: pkg.seriesId,
          title: `JEE Advanced Mock Session ${sessionNum} — Paper 2`,
          examLabel: 'JEE Advanced',
          workspaceKey: 'jee-advanced',
          categoryType: 'Full Syllabus',
          totalQuestions: 54,
          maxMarks: 180,
          durationMinutes: 180,
          difficulty: 'Advanced',
          isFree: s === 1,
        });
      }
    }
  } else if (workspaceKey === 'neet') {
    for (let i = 1; i <= 15; i++) {
      const id = `mock-med-1-test-${i}`;
      if (!results.some((r) => r.id === id)) {
        results.push({
          id,
          seriesId: pkg.seriesId,
          title: `NEET UG Full Syllabus Mock ${String(i).padStart(2, '0')}`,
          examLabel: 'NEET UG',
          workspaceKey: 'neet',
          categoryType: 'Full Syllabus',
          totalQuestions: 180,
          maxMarks: 720,
          durationMinutes: 180,
          difficulty: i > 10 ? 'Advanced' : 'Moderate',
          isFree: i === 1,
        });
      }
    }
    if (/elite|ultimate/i.test(pkg.planTier)) {
      for (let k = 1; k <= 5; k++) {
        const id = `mock-med-1-test-intensive-${k}`;
        results.push({
          id,
          seriesId: pkg.seriesId,
          title: `NEET NCERT Intensive Mock 0${k}`,
          examLabel: 'NEET UG',
          workspaceKey: 'neet',
          categoryType: 'Intensive Mock',
          totalQuestions: 180,
          maxMarks: 720,
          durationMinutes: 180,
          difficulty: 'Advanced',
          isFree: false,
        });
      }
    }
  } else if (workspaceKey === 'finance-accounting') {
    const titleLower = pkg.title.toLowerCase();
    const sid = pkg.seriesId;
    const sectionPackMatch =
      sid === 71 || /\bfar\s+practice\s+pack\b/.test(titleLower)
        ? { prefix: 'mock-cpa-far-pack', count: 15 }
        : sid === 72 || /\baud\s+practice\s+pack\b/.test(titleLower)
          ? { prefix: 'mock-cpa-aud-pack', count: 15 }
          : sid === 73 || /\breg\s+practice\s+pack\b/.test(titleLower)
            ? { prefix: 'mock-cpa-reg-pack', count: 15 }
            : sid === 74 || /\bbar\s+practice\s+pack\b/.test(titleLower)
              ? { prefix: 'mock-cpa-bar-pack', count: 12 }
              : sid === 75 || /\bisc\s+practice\s+pack\b/.test(titleLower)
                ? { prefix: 'mock-cpa-isc-pack', count: 12 }
                : sid === 76 || /\btcp\s+practice\s+pack\b/.test(titleLower)
                  ? { prefix: 'mock-cpa-tcp-pack', count: 12 }
                  : null;

    const isBasicTier = /basic/i.test(pkg.planTier);
    const isEliteTier = /elite|ultimate/i.test(pkg.planTier);
    const prefix = sectionPackMatch
      ? sectionPackMatch.prefix
      : isEliteTier
        ? 'mock-cpa-elite'
        : isBasicTier
          ? 'mock-cpa-basic'
          : 'mock-cpa-premium';
    const totalCount = sectionPackMatch
      ? sectionPackMatch.count
      : isEliteTier
        ? 80
        : isBasicTier
          ? 25
          : 50;

    // Generate all active CPA assessments matching /series/mock-cpa-* IDs 1:1
    for (let i = 1; i <= totalCount; i++) {
      const id = `${prefix}-test-${i}`;
      const cfg = getCpaPaperConfig(id);
      const categoryType: WorkspaceMockTest['categoryType'] =
        cfg.paperKind === 'Full Exam'
          ? 'Full Syllabus'
          : cfg.paperKind === 'MCQ Drill'
            ? 'Subject-wise'
            : cfg.paperKind === 'TBS Simulation Set'
              ? 'Intensive Mock'
              : 'Chapter-wise';
      results.push({
        id,
        seriesId: pkg.seriesId,
        title: cfg.paperTitle,
        examLabel: 'US CPA',
        workspaceKey: 'finance-accounting',
        categoryType,
        totalQuestions: cfg.totalQuestions,
        maxMarks: cfg.maxScaledScore,
        durationMinutes: cfg.durationMinutes,
        difficulty: isEliteTier ? 'Advanced' : cfg.paperKind === 'TBS Simulation Set' ? 'Advanced' : 'Moderate',
        isFree: i === 1,
      });
    }
  }

  return results;
}

export function buildEntitlementPackage(
  purchaseRow: any,
  seriesRow: any,
  linkedTestsRaw: any[]
): EntitledPackage | null {
  const sid = Number(purchaseRow.series_id);
  const title =
    sid === 0
      ? 'ExamBoost All-Access Pass'
      : String(seriesRow?.title || `Test Series #${sid}`);

  if (sid !== 0 && !seriesRow) return null;

  const meta = PACKAGE_METADATA_BY_TITLE_PUBLIC[title] || {};
  const workspaceKey: WorkspaceKey =
    sid === 0
      ? 'general'
      : resolveWorkspaceKey(title, seriesRow?.exam || null, seriesRow?.category || null);

  const planTier =
    seriesRow?.plan_tier ||
    meta.planTier ||
    (/elite/i.test(title)
      ? 'Elite'
      : /ultimate/i.test(title)
        ? 'Ultimate'
        : /pro/i.test(title)
          ? 'Pro'
          : /basic/i.test(title)
            ? 'Basic'
            : 'Premium');

  const validityLabel: string =
    seriesRow?.validity || meta.validity || 'Active in Student Dashboard';

  const purchaseDate = String(purchaseRow.created_at || new Date().toISOString());
  const { expiresAt, isExpired } = computePackageExpiry(purchaseDate, validityLabel);
  const isActive = !isExpired && (sid === 0 || seriesRow?.is_active !== false);

  const linkedTests = (linkedTestsRaw || []).map((t: any) => ({
    id: Number(t.id),
    seriesId: Number(t.series_id),
    title: String(t.title || ''),
    type: String(t.type || 'Mock Test'),
    durationMinutes: Number(t.duration_minutes || 60),
    totalQuestions: Number(t.total_questions || 50),
    isFree: Boolean(t.is_free),
  }));

  const isJee =
    workspaceKey === 'jee-main' ||
    workspaceKey === 'jee-advanced' ||
    sid === 0;
  const isNeet = workspaceKey === 'neet' || sid === 0;

  const isCpa = workspaceKey === 'finance-accounting' || sid === 0;

  const isEliteOrAdvancedTier = /elite|ultimate|pro/i.test(planTier);
  const isPremiumOrHigher = /premium|elite|ultimate|pro/i.test(planTier);

  const pyqIncluded =
    Boolean(meta.pyqIncluded) ||
    sid === 0 ||
    workspaceKey === 'jee-main' ||
    workspaceKey === 'jee-advanced' ||
    workspaceKey === 'finance-accounting';
  const pyqCount = meta.pyqCount ?? null;

  const totalTestsVal =
    Number(seriesRow?.total_tests || 0) > 0
      ? Number(seriesRow.total_tests)
      : linkedTests.length > 0
        ? linkedTests.length
        : workspaceKey === 'jee-main' || workspaceKey === 'jee-advanced'
          ? 20
          : workspaceKey === 'neet'
            ? isEliteOrAdvancedTier
              ? 20
              : 15
            : workspaceKey === 'finance-accounting'
              ? isEliteOrAdvancedTier
                ? 80
                : isPremiumOrHigher
                  ? 50
                  : 25
              : 0;

  const allowCustomBuilder =
    isActive && (sid === 0 || (isJee || isCpa ? isEliteOrAdvancedTier : isNeet));

  return {
    purchaseId: Number(purchaseRow.id),
    seriesId: sid,
    title,
    description: String(
      seriesRow?.description ||
        'Verified online mock test series & practice workspace package.'
    ),
    examName:
      sid === 0
        ? 'All Access'
        : String(seriesRow?.exam || getWorkspaceDisplayMeta(workspaceKey).examLabel),
    category: String(seriesRow?.category || getWorkspaceDisplayMeta(workspaceKey).shortLabel),
    workspaceKey,
    planTier,
    thumbnailUrl: seriesRow?.thumbnail_url || null,
    orderId: String(purchaseRow.order_id || `ORD-${purchaseRow.id}`),
    paymentId: String(purchaseRow.payment_id || ''),
    amountPaid: Number(purchaseRow.amount || seriesRow?.price_inr || seriesRow?.price || 0),
    purchaseDate,
    validityLabel,
    expiresAt,
    isExpired,
    isActive,
    availableTestsCount: totalTestsVal,
    linkedTests,
    capabilities: {
      allowMocks: isActive,
      allowPyqs: isActive && pyqIncluded,
      pyqCount,
      allowCustomBuilder,
      customBuilderMode: !allowCustomBuilder ? 'none' : isEliteOrAdvancedTier ? 'advanced' : 'standard',
      allowDetailedAnalytics: isActive && isPremiumOrHigher,
    },
  };
}

export function buildWorkspacesFromPackages(
  packages: EntitledPackage[],
  hasAllAccess: boolean
): EntitledWorkspace[] {
  const activePkgs = packages.filter((p) => p.isActive);
  const map = new Map<WorkspaceKey, EntitledWorkspace>();

  const ensureWorkspace = (key: WorkspaceKey, pkg: EntitledPackage) => {
    const meta = getWorkspaceDisplayMeta(key);
    const existing = map.get(key);
    const isPkgElite = pkg.capabilities.customBuilderMode === 'advanced';
    const mocks = buildMockTestsForWorkspace(key, pkg);

    if (!existing) {
      map.set(key, {
        workspaceKey: key,
        examLabel: meta.examLabel,
        shortLabel: meta.shortLabel,
        streamType: meta.streamType,
        subjects: meta.subjects,
        primarySeriesId: pkg.seriesId,
        planTier: pkg.planTier,
        isElite: isPkgElite,
        allowPyqs: pkg.capabilities.allowPyqs,
        allowCustomBuilder: pkg.capabilities.allowCustomBuilder,
        customBuilderMode: pkg.capabilities.customBuilderMode,
        allowDetailedAnalytics: pkg.capabilities.allowDetailedAnalytics,
        packages: [pkg],
        mockTests: mocks,
      });
    } else {
      existing.packages.push(pkg);
      existing.isElite = existing.isElite || isPkgElite;
      existing.allowPyqs = existing.allowPyqs || pkg.capabilities.allowPyqs;
      existing.allowCustomBuilder =
        existing.allowCustomBuilder || pkg.capabilities.allowCustomBuilder;
      if (pkg.capabilities.customBuilderMode === 'advanced') {
        existing.customBuilderMode = 'advanced';
      }
      existing.allowDetailedAnalytics =
        existing.allowDetailedAnalytics || pkg.capabilities.allowDetailedAnalytics;
      for (const m of mocks) {
        if (!existing.mockTests.some((em) => em.id === m.id)) {
          existing.mockTests.push(m);
        }
      }
    }
  };

  for (const pkg of activePkgs) {
    if (pkg.seriesId === 0 || hasAllAccess) {
      // Admin / All-Access expands the full JEE Main, JEE Advanced, and NEET workspaces
      (['jee-main', 'jee-advanced', 'neet', 'finance-accounting'] as WorkspaceKey[]).forEach((k) =>
        ensureWorkspace(k, pkg)
      );
    } else {
      ensureWorkspace(pkg.workspaceKey, pkg);
    }
  }

  return Array.from(map.values());
}

/**
 * Sample verified PYQ bank shown STRICTLY when a student owns a package with allowPyqs=true.
 */
export function getPyqsForWorkspace(workspaceKey: WorkspaceKey): WorkspacePyqItem[] {
  const bank: WorkspacePyqItem[] = [
    {
      id: 'pyq-ssc-2023-1',
      workspaceKey: 'ssc',
      exam: 'SSC CGL Tier-1',
      year: 2023,
      subject: 'Quantitative Aptitude',
      chapter: 'Algebra',
      questionType: 'MCQ',
      questionText: 'If x + 1/x = 5, find the value of x^2 + 1/x^2.',
      options: [
        { id: 1, text: '23' },
        { id: 2, text: '25' },
        { id: 3, text: '27' },
        { id: 4, text: '21' },
      ],
      correctOption: 1,
      solution: 'Squaring both sides: (x + 1/x)^2 = 25 -> x^2 + 1/x^2 + 2 = 25 -> x^2 + 1/x^2 = 23.',
    },
    {
      id: 'pyq-ssc-2022-1',
      workspaceKey: 'ssc',
      exam: 'SSC CGL Tier-1',
      year: 2022,
      subject: 'General Awareness',
      chapter: 'Indian Polity',
      questionType: 'MCQ',
      questionText: 'Which Article of the Indian Constitution deals with the Right to Constitutional Remedies?',
      options: [
        { id: 1, text: 'Article 19' },
        { id: 2, text: 'Article 21' },
        { id: 3, text: 'Article 32' },
        { id: 4, text: 'Article 44' },
      ],
      correctOption: 3,
      solution: 'Article 32 grants citizens the right to move the Supreme Court for enforcement of Fundamental Rights.',
    },
    {
      id: 'pyq-upsc-2023-1',
      workspaceKey: 'upsc',
      exam: 'UPSC CSE Prelims',
      year: 2023,
      subject: 'Polity',
      chapter: 'Constitutional Provisions',
      questionType: 'MCQ',
      questionText: 'Under the Constitution of India, Money Bills can be introduced first in which House of Parliament?',
      options: [
        { id: 1, text: 'Lok Sabha only' },
        { id: 2, text: 'Rajya Sabha only' },
        { id: 3, text: 'Either House of Parliament' },
        { id: 4, text: 'Joint Sitting of both Houses' },
      ],
      correctOption: 1,
      solution: 'Under Article 109(1), a Money Bill shall not be introduced in the Council of States (Rajya Sabha); it originates only in the Lok Sabha.',
    },
    {
      id: 'pyq-bank-2023-1',
      workspaceKey: 'banking',
      exam: 'IBPS PO Prelims',
      year: 2023,
      subject: 'Quantitative Aptitude',
      chapter: 'Profit & Loss',
      questionType: 'MCQ',
      questionText: 'An article sold at 12% profit yields ₹60 more than when sold at 8% profit. What is the cost price?',
      options: [
        { id: 1, text: '₹1,200' },
        { id: 2, text: '₹1,500' },
        { id: 3, text: '₹1,800' },
        { id: 4, text: '₹2,000' },
      ],
      correctOption: 2,
      solution: 'Difference = (12% - 8%) = 4% of CP = ₹60 -> CP = (60 / 4) * 100 = ₹1,500.',
    },
    {
      id: 'pyq-rail-2022-1',
      workspaceKey: 'railways',
      exam: 'RRB NTPC CBT-1',
      year: 2022,
      subject: 'General Science',
      chapter: 'Units & Measurements',
      questionType: 'MCQ',
      questionText: 'What is the SI unit of electric charge?',
      options: [
        { id: 1, text: 'Ampere' },
        { id: 2, text: 'Volt' },
        { id: 3, text: 'Coulomb' },
        { id: 4, text: 'Ohm' },
      ],
      correctOption: 3,
      solution: 'The SI unit of electric charge is the Coulomb (C), equal to 1 Ampere-second.',
    },
    {
      id: 'pyq-jee-main-2023-1',
      workspaceKey: 'jee-main',
      exam: 'JEE Main',
      year: 2023,
      subject: 'Physics',
      chapter: 'Electrostatics',
      questionType: 'MCQ',
      questionText: 'What is the net electric field inside a uniformly charged spherical conducting shell in electrostatic equilibrium?',
      options: [
        { id: 1, text: 'Zero' },
        { id: 2, text: 'Proportional to radius' },
        { id: 3, text: 'Inversely proportional to radius squared' },
        { id: 4, text: 'Infinite' },
      ],
      correctOption: 1,
      solution: 'By Gauss’s Law, enclosed charge inside the Gaussian surface inside the shell is zero, so E = 0.',
    },
    {
      id: 'pyq-neet-2023-1',
      workspaceKey: 'neet',
      exam: 'NEET UG',
      year: 2023,
      subject: 'Botany',
      chapter: 'Cell: The Unit of Life',
      questionType: 'MCQ',
      questionText: 'Which organelle is known as the site of aerobic respiration (ATP synthesis) in eukaryotic cells?',
      options: [
        { id: 1, text: 'Golgi apparatus' },
        { id: 2, text: 'Mitochondria' },
        { id: 3, text: 'Ribosome' },
        { id: 4, text: 'Lysosome' },
      ],
      correctOption: 2,
      solution: 'Mitochondria perform oxidative phosphorylation and aerobic respiration to produce ATP.',
    },
  ];

  return bank.filter((item) => item.workspaceKey === workspaceKey);
}
