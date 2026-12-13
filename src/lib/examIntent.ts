export type IntentGoal = 'explore_series' | 'free_mock' | 'dashboard';

export interface ExamIntentOption {
  id: string;
  label: string;
  shortLabel: string;
  category: 'Global Finance & Accounting' | 'Indian Competitive & Entrance';
  examHref: string;
  freeMockHref: string;
  aliases: string[];
}

export const EXAM_INTENT_OPTIONS: ExamIntentOption[] = [
  {
    id: 'us-cpa',
    label: 'US CPA (Certified Public Accountant)',
    shortLabel: 'US CPA',
    category: 'Global Finance & Accounting',
    examHref: '/exams/us-cpa',
    freeMockHref: '/test/mock-cpa-elite-test-1/instructions?lang=english',
    aliases: ['us cpa', 'cpa', 'us cpa 2027', 'aicpa'],
  },
  {
    id: 'us-cma',
    label: 'US CMA (Part 1 & Part 2)',
    shortLabel: 'US CMA',
    category: 'Global Finance & Accounting',
    examHref: '/exams?category=finance-accounting&exam=US%20CMA',
    freeMockHref: '/exams?category=finance-accounting&exam=US%20CMA',
    aliases: ['us cma', 'cma', 'ima cma'],
  },
  {
    id: 'cia',
    label: 'CIA (Certified Internal Auditor)',
    shortLabel: 'CIA',
    category: 'Global Finance & Accounting',
    examHref: '/exams?category=finance-accounting&exam=CIA',
    freeMockHref: '/exams?category=finance-accounting&exam=CIA',
    aliases: ['cia', 'internal auditor', 'certified internal auditor'],
  },
  {
    id: 'ea',
    label: 'EA (Enrolled Agent - IRS SEE)',
    shortLabel: 'EA (IRS SEE)',
    category: 'Global Finance & Accounting',
    examHref: '/exams?category=finance-accounting&exam=EA%20(IRS%20SEE)',
    freeMockHref: '/exams?category=finance-accounting&exam=EA%20(IRS%20SEE)',
    aliases: ['ea', 'enrolled agent', 'irs see', 'ea (irs see)'],
  },
  {
    id: 'jee',
    label: 'JEE Main & Advanced',
    shortLabel: 'JEE Main & Advanced',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/engineering-entrance',
    freeMockHref: '/free-mock-tests',
    aliases: ['jee', 'jee main', 'jee advanced', 'jee main & advanced', 'jee main 2027', 'engineering'],
  },
  {
    id: 'neet',
    label: 'NEET UG (Medical)',
    shortLabel: 'NEET UG',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/medical-entrance',
    freeMockHref: '/free-mock-tests',
    aliases: ['neet', 'neet ug', 'medical', 'aiims'],
  },
  {
    id: 'upsc',
    label: 'UPSC CSE (Civil Services)',
    shortLabel: 'UPSC CSE',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/upsc-civil-services',
    freeMockHref: '/free-mock-tests',
    aliases: ['upsc', 'upsc cse', 'ias', 'civil services', 'nda & na'],
  },
  {
    id: 'ssc',
    label: 'SSC CGL & CHSL',
    shortLabel: 'SSC CGL & CHSL',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/ssc-exams',
    freeMockHref: '/free-mock-tests',
    aliases: ['ssc', 'ssc cgl', 'ssc chsl', 'ssc cgl & chsl'],
  },
  {
    id: 'banking',
    label: 'Banking (IBPS / SBI PO & Clerk)',
    shortLabel: 'Banking PO & Clerk',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/banking',
    freeMockHref: '/free-mock-tests',
    aliases: ['banking', 'banking po & clerk', 'ibps', 'sbi'],
  },
  {
    id: 'railways',
    label: 'Railways (RRB NTPC / Group D)',
    shortLabel: 'Railways (RRB)',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/railways',
    freeMockHref: '/free-mock-tests',
    aliases: ['railways', 'rrb', 'ntpc'],
  },
  {
    id: 'cuet',
    label: 'CUET (UG & PG)',
    shortLabel: 'CUET (UG & PG)',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/cuet',
    freeMockHref: '/free-mock-tests',
    aliases: ['cuet', 'cuet (ug & pg)'],
  },
  {
    id: 'mba',
    label: 'MBA (CAT / XAT / NMAT)',
    shortLabel: 'MBA (CAT / XAT)',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/mba',
    freeMockHref: '/free-mock-tests',
    aliases: ['mba', 'cat', 'xat'],
  },
  {
    id: 'law',
    label: 'Law (CLAT / AILET)',
    shortLabel: 'Law (CLAT)',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/law',
    freeMockHref: '/free-mock-tests',
    aliases: ['law', 'clat', 'ailet'],
  },
  {
    id: 'state-psc',
    label: 'State PSC (UPPSC / BPSC / RAS)',
    shortLabel: 'State PSC',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/state-psc',
    freeMockHref: '/free-mock-tests',
    aliases: ['state psc', 'state psc & defensive exams', 'uppsc', 'bpsc', 'ras'],
  },
  {
    id: 'teaching',
    label: 'Teaching (CTET / KVS / TET)',
    shortLabel: 'Teaching (CTET)',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/teaching',
    freeMockHref: '/free-mock-tests',
    aliases: ['teaching', 'ctet', 'kvs'],
  },
  {
    id: 'police',
    label: 'Police & Defence',
    shortLabel: 'Police & Defence',
    category: 'Indian Competitive & Entrance',
    examHref: '/exams/police',
    freeMockHref: '/free-mock-tests',
    aliases: ['police', 'defence', 'constable', 'si'],
  },
];

export const INTENT_GOAL_OPTIONS: {
  id: IntentGoal;
  label: string;
  description: string;
}[] = [
  {
    id: 'explore_series',
    label: 'Explore Exam & Test Series',
    description: 'Open my selected exam page, syllabus & plans directly',
  },
  {
    id: 'free_mock',
    label: 'Attempt Free Mock Test',
    description: 'Jump straight to a free diagnostic mock test',
  },
  {
    id: 'dashboard',
    label: 'Open Student Dashboard',
    description: 'View my purchased series, analytics & test history',
  },
];

export const STATE_OR_REGION_OPTIONS = [
  'Outside India / International',
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

export function findExamIntentOption(raw?: string | null): ExamIntentOption | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (!normalized) return null;

  const exact = EXAM_INTENT_OPTIONS.find(
    (opt) =>
      opt.id === normalized ||
      opt.label.toLowerCase() === normalized ||
      opt.shortLabel.toLowerCase() === normalized ||
      opt.aliases.includes(normalized)
  );
  if (exact) return exact;

  return (
    EXAM_INTENT_OPTIONS.find(
      (opt) =>
        opt.aliases.some((a) => normalized.includes(a)) ||
        normalized.includes(opt.shortLabel.toLowerCase())
    ) || null
  );
}

export function resolveIntentRedirect(params: {
  targetExam?: string | null;
  intentGoal?: string | null;
  explicitRedirect?: string | null;
}): string {
  const { targetExam, intentGoal, explicitRedirect } = params;
  if (explicitRedirect && explicitRedirect.startsWith('/') && !explicitRedirect.startsWith('//')) {
    return explicitRedirect;
  }

  const goal = (intentGoal || 'explore_series') as IntentGoal;
  if (goal === 'dashboard') {
    return '/dashboard';
  }

  const matched = findExamIntentOption(targetExam);
  if (goal === 'free_mock') {
    return matched ? matched.freeMockHref : '/free-mock-tests';
  }

  return matched ? matched.examHref : '/exams';
}
