import { createClient } from '@supabase/supabase-js';

export type ExamCategorySlug =
  | 'all'
  | 'engineering'
  | 'medical'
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
  | 'finance-accounting';

export interface CatalogTestItem {
  id: number;
  seriesId: number;
  title: string;
  type: string;
  durationMinutes: number | null;
  totalQuestions: number | null;
  isFree: boolean;
}

export interface CatalogSeriesProduct {
  id: number;
  title: string;
  description: string | null;
  category: string | null;
  categorySlug: Exclude<ExamCategorySlug, 'all'> | 'other';
  categoryDisplay: string;
  exam: string | null;
  examDisplay: string;
  sellingPrice: number;
  originalPrice: number | null;
  discountPercent: number | null;
  totalTests: number;
  fullLengthTestsCount: number;
  sectionalTestsCount: number;
  freeTestsCount: number;
  pyqIncluded: boolean | null;
  pyqCount: number | null;
  validity: string | null;
  planTier: string | null;
  isBestValue: boolean;
  features: string[];
  thumbnailUrl: string | null;
  createdAt: string;
  enrollmentCount: number;
  tests: CatalogTestItem[];
  productType: string;
  hasMissingPricingMeta: boolean;
}

export interface CatalogResponse {
  products: CatalogSeriesProduct[];
  hasPopularityData: boolean;
  source: 'supabase';
  fetchedAt: string;
}

interface PackageExtraMeta {
  originalPrice?: number;
  fullLengthTestsCount?: number;
  sectionalTestsCount?: number;
  pyqIncluded?: boolean;
  pyqCount?: number | null;
  validity?: string;
  planTier?: string;
  isBestValue?: boolean;
  features?: string[];
  productType?: string;
}

/* Verified metadata matching existing *TestSeriesCards.tsx components & newly added Finance tracks */
const PACKAGE_METADATA_BY_TITLE: Record<string, PackageExtraMeta> = {
  // Engineering Entrance (JEE Main & JEE Advanced — no invented counts, validity, or discounts)
  'JEE Main Premium': {
    planTier: 'Premium',
    productType: 'Premium Plan',
    features: [
      'Chapter-wise Tests',
      'Full-Length Mock Tests',
      'AI-Powered Practice',
      'Standard Test Customization',
      'Exam-oriented Questions',
    ],
  },
  'JEE Main Elite': {
    planTier: 'Elite',
    productType: 'Elite Plan',
    isBestValue: true,
    features: [
      'All Premium Features',
      'Advanced Custom Test Creation',
      'Flexible Chapter Selection',
      'Difficulty-based Test Customization',
      'Detailed Performance Analytics',
    ],
  },
  'JEE Advanced Premium': {
    planTier: 'Premium',
    productType: 'Premium Plan',
    features: [
      'Chapter-wise Advanced Tests',
      'Full-Length Mock Tests',
      'AI-Powered Practice',
      'Standard Customization',
      'Advanced-level Questions',
    ],
  },
  'JEE Advanced Elite': {
    planTier: 'Elite',
    productType: 'Elite Plan',
    isBestValue: true,
    features: [
      'All Premium Features',
      'Advanced Custom Test Builder',
      'Flexible Chapter Selection',
      'Difficulty-based Customization',
      'Detailed Performance Analytics',
    ],
  },

  // Medical Entrance (NEET — features only; prices/counts/validity come strictly from Supabase rows)
  'NEET Premium': {
    planTier: 'Premium',
    productType: 'Premium Plan',
    features: [
      'Chapter-wise Tests',
      'Full-Length Mock Tests',
      'AI-Powered Test Generation',
      'Subject-wise Practice (Physics, Chemistry, Biology)',
    ],
  },
  'NEET Elite': {
    planTier: 'Elite',
    productType: 'Elite Plan',
    features: [
      'All Premium Features',
      'Advanced Custom Test Creation',
      'Flexible Chapter Selection',
      'Difficulty-based Test Customization',
      'Performance Analytics',
    ],
  },

  // UPSC
  'UPSC CSE Prelims General': {
    fullLengthTestsCount: 25,
    sectionalTestsCount: 80,
    pyqIncluded: false,
    validity: 'Till Prelims Exam',
    planTier: 'Essential',
    features: [
      '25 Full Length Mock Tests (15 GS + 10 CSAT)',
      '80 Subject-wise Tests (Polity, Economy, Geography, History)',
      'Instant Detailed Solutions & All India Rank',
    ],
  },
  'UPSC CSE Prelims Ultimate': {
    fullLengthTestsCount: 50,
    sectionalTestsCount: 150,
    pyqIncluded: true,
    pyqCount: 10,
    validity: 'Till Prelims Exam',
    planTier: 'Ultimate',
    isBestValue: true,
    features: [
      '50 Full Length Mock Tests (30 GS + 20 CSAT)',
      '150 Chapter & Topic-wise Practice Tests',
      '10-Year Previous Year Papers (Topic Wise)',
      'Elimination Tactic Solutions & Cut-off Predictor',
    ],
  },
  'UPSC CSE Mains General': {
    fullLengthTestsCount: 4,
    sectionalTestsCount: 14,
    pyqIncluded: false,
    validity: 'Till Mains Exam',
    planTier: 'Essential',
    features: [
      '12 Sectional GS Tests (3 for each GS I, II, III, IV)',
      '4 Full Length GS Mock Tests + 2 Essay Mocks',
      'Detailed Model Answers PDF & Expert Evaluation',
    ],
  },
  'UPSC CSE Mains Mentorship': {
    fullLengthTestsCount: 20,
    sectionalTestsCount: 60,
    pyqIncluded: false,
    validity: 'Till Mains Exam',
    planTier: 'Ultimate',
    isBestValue: true,
    features: [
      '20 Full Length Tests (12 GS, 4 Essay, 4 Optional)',
      'Daily Answer Writing (DAW) - 60 Days',
      'One-on-One Mentorship Calls & Priority Evaluation',
    ],
  },
  'UPSC CDS OTA Special': {
    fullLengthTestsCount: 15,
    sectionalTestsCount: 50,
    pyqIncluded: true,
    pyqCount: 7,
    validity: 'Till CDS Exam',
    planTier: 'Essential',
    features: [
      '15 Full Length OTA Mock Tests (Eng + GK)',
      '50 Sectional Tests (Vocab, History, GS)',
      'Last 7 Years PYQ Mocks & Bilingual Solutions',
    ],
  },
  'UPSC CDS Complete Foundation': {
    fullLengthTestsCount: 20,
    sectionalTestsCount: 80,
    pyqIncluded: true,
    pyqCount: 10,
    validity: 'Till CDS Exam',
    planTier: 'Ultimate',
    isBestValue: true,
    features: [
      '20 Full Length Mock Tests (Eng + GK + Math)',
      '80 Sectional & Topic-wise Tests + 10 Years PYQs',
      'SSB Screening (OIR) Practice & Math Tricks',
    ],
  },
  'UPSC CAPF (AC) Paper 1 Focus': {
    fullLengthTestsCount: 15,
    sectionalTestsCount: 60,
    pyqIncluded: true,
    pyqCount: 5,
    validity: 'Till CAPF Exam',
    planTier: 'Essential',
    features: [
      '15 Full Length Paper I Mock Tests',
      '60 Subject-wise Tests (Science, Geography, Polity)',
      'Last 5 Years PYQ Mocks (Paper I)',
    ],
  },
  'UPSC CAPF (AC) Officer Bundle': {
    fullLengthTestsCount: 25,
    sectionalTestsCount: 40,
    pyqIncluded: true,
    pyqCount: 5,
    validity: 'Till CAPF Exam',
    planTier: 'Ultimate',
    isBestValue: true,
    features: [
      '25 Full Length Paper I Mock Tests',
      '10 Paper II (Descriptive) Tests with Evaluation',
      'Grammar & Precis Masterclasses + DAF Guidance',
    ],
  },

  // SSC (from SscTestSeriesCards.tsx)
  'SSC CGL Essential': {
    originalPrice: 599,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Essential',
    features: [
      '150+ Full-Length Mocks (Tier 1 & 2)',
      '200+ Sectional & Topic Tests',
      'Exact TCS iON Interface & Detailed Solutions',
    ],
  },
  'SSC CGL Pro Ultimate': {
    originalPrice: 999,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: true,
    pyqCount: 120,
    validity: 'Till Selection',
    planTier: 'Pro Ultimate',
    isBestValue: true,
    features: [
      '150+ Full-Length Mocks + 200+ Sectional Tests',
      '120+ Previous Year Papers (2018-2023) in Mock Format',
      'Tier 2 Typing Test Module & Video Solutions',
    ],
  },
  'SSC CHSL Essential': {
    originalPrice: 499,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Essential',
    features: [
      '150+ Full-Length Mocks (Tier 1 & 2)',
      '200+ Sectional & Topic Tests',
      'Exact TCS iON Exam Interface',
    ],
  },
  'SSC CHSL Pro Ultimate': {
    originalPrice: 899,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: true,
    pyqCount: 120,
    validity: 'Till Selection',
    planTier: 'Pro Ultimate',
    isBestValue: true,
    features: [
      'Everything in Essential + 120 Previous Year Papers',
      'Tier 2 Typing Test Module Included',
      'Weakness Engine & Video Solutions',
    ],
  },
  'SSC MTS Essential': {
    originalPrice: 299,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Essential',
    features: [
      '150+ Full-Length Mocks on TCS iON Pattern',
      '200+ Sectional & Topic Tests',
      'Detailed Text Solutions & All India Rankings',
    ],
  },
  'SSC MTS Pro Ultimate': {
    originalPrice: 599,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: true,
    pyqCount: 120,
    validity: 'Till Selection',
    planTier: 'Pro Ultimate',
    isBestValue: true,
    features: [
      '150+ Full Mocks + 200+ Sectional Tests + 120 PYQs',
      'Bilingual Content & Video Solutions',
      'Strategic Analytics Dashboard',
    ],
  },
  'SSC CPO Essential': {
    originalPrice: 599,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Essential',
    features: [
      '150+ Full-Length Mocks (Paper 1 & 2)',
      '200+ Sectional & Topic Tests',
      'TCS iON Interface & Detailed Solutions',
    ],
  },
  'SSC CPO Pro Ultimate': {
    originalPrice: 999,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: true,
    pyqCount: 120,
    validity: 'Till Selection',
    planTier: 'Pro Ultimate',
    isBestValue: true,
    features: [
      'All Paper 1 & 2 Mocks + 120 Previous Year Papers',
      'English Comprehension & Grammar Drills',
      'Video Solutions & Weakness Detection',
    ],
  },

  // Banking (from BankingTestSeriesCards.tsx)
  'IBPS PO Essential': {
    originalPrice: 499,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Essential',
    features: [
      '150+ Prelims & Mains Full Mocks',
      '200+ Sectional Speed Tests with 20-min Timers',
      'Detailed Solutions & All India Percentile',
    ],
  },
  'IBPS PO Pro Infinity': {
    originalPrice: 899,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 300,
    pyqIncluded: true,
    pyqCount: 100,
    validity: 'Till Selection',
    planTier: 'Pro Infinity',
    isBestValue: true,
    features: [
      'Prelims + Mains Mocks + 100 Memory-Based PYQs',
      'Descriptive English Mock Tests (Essay & Letter)',
      'Interview Preparation Guide & Video Solutions',
    ],
  },
  'SBI PO Essential': {
    originalPrice: 599,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Essential',
    features: [
      '150+ Prelims & Mains Full Mocks',
      '200+ Sectional & Weekly Topic Tests',
      'Exact SBI Interface & Percentile Rankings',
    ],
  },
  'SBI PO Pro Infinity': {
    originalPrice: 999,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 300,
    pyqIncluded: true,
    pyqCount: 100,
    validity: 'Till Selection',
    planTier: 'Pro Infinity',
    isBestValue: true,
    features: [
      '150+ Prelims & Mains + 300 Sectional + 100 PYQs',
      'Descriptive English Typing Interface',
      'Interview Prep & High-Level DI/Puzzle Solutions',
    ],
  },
  'IBPS Clerk Essential': {
    originalPrice: 499,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Essential',
    features: [
      '150+ Prelims & Mains Full Mocks',
      '200+ Sectional Speed Tests',
      'Exact IBPS Exam Interface',
    ],
  },
  'IBPS Clerk Pro Infinity': {
    originalPrice: 899,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 300,
    pyqIncluded: true,
    pyqCount: 100,
    validity: 'Till Selection',
    planTier: 'Pro Infinity',
    isBestValue: true,
    features: [
      '150+ Prelims & Mains + 300 Sectional + 100 PYQs',
      'Clerk Mains Speed Tests & LPT Guide',
      'Video Solutions & Monthly GK PDFs',
    ],
  },
  'SBI Clerk Essential': {
    originalPrice: 499,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 200,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Essential',
    features: [
      '150+ Prelims & Mains Full Mocks',
      '200+ Sectional & Weekly Topic Tests',
      'Exact SBI Clerk Exam Interface',
    ],
  },
  'SBI Clerk Pro Infinity': {
    originalPrice: 899,
    fullLengthTestsCount: 150,
    sectionalTestsCount: 300,
    pyqIncluded: true,
    pyqCount: 100,
    validity: 'Till Selection',
    planTier: 'Pro Infinity',
    isBestValue: true,
    features: [
      '150+ Prelims & Mains + 300 Sectional + 100 PYQs',
      'Advanced Clerk Mains Speed Tests & LPT Guide',
      'Video Solutions & Strategic Analytics',
    ],
  },

  // Railways (from RailwaysTestSeriesCards.tsx)
  'RRB NTPC CBT-1 Starter': {
    originalPrice: 349,
    fullLengthTestsCount: 100,
    sectionalTestsCount: 150,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Starter',
    features: [
      '100+ Full Length CBT-1 Mocks',
      '150+ Subject & Topic Tests (Hindi/English)',
      'Detailed Text Solutions & All India Rank',
    ],
  },
  'RRB NTPC CBT-1 Technical Pro': {
    originalPrice: 599,
    fullLengthTestsCount: 200,
    sectionalTestsCount: 400,
    pyqIncluded: true,
    pyqCount: 120,
    validity: 'Till Final Selection',
    planTier: 'Technical Pro',
    isBestValue: true,
    features: [
      '200+ Full Mocks + 400+ Topic Tests + 120 PYQs',
      'Normalization Estimator & Video Explanations',
      'Daily Current Affairs & GK PDF Vault',
    ],
  },
  'RRB NTPC CBT-2 Starter': {
    originalPrice: 399,
    fullLengthTestsCount: 100,
    sectionalTestsCount: 150,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Starter',
    features: [
      '100+ Full Length CBT-2 Mocks',
      '150+ Subject & Topic Tests',
      'Bilingual (Hindi/English) TCS Pattern',
    ],
  },
  'RRB NTPC CBT-2 Technical Pro': {
    originalPrice: 699,
    fullLengthTestsCount: 200,
    sectionalTestsCount: 400,
    pyqIncluded: true,
    pyqCount: 120,
    validity: 'Till Final Selection',
    planTier: 'Technical Pro',
    isBestValue: true,
    features: [
      '200+ Full Mocks + 400+ Topic Tests + 120 PYQs',
      'Advanced CBT-2 Overload Difficulty Tests',
      'Video Solutions & Normalization Estimator',
    ],
  },
  'RRB Group D Starter': {
    originalPrice: 299,
    fullLengthTestsCount: 100,
    sectionalTestsCount: 150,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Starter',
    features: [
      '100+ Full Length Group D Mocks',
      '150+ NCERT General Science & Math Tests',
      'Bilingual Solutions & Accuracy Analysis',
    ],
  },
  'RRB Group D Technical Pro': {
    originalPrice: 499,
    fullLengthTestsCount: 200,
    sectionalTestsCount: 400,
    pyqIncluded: true,
    pyqCount: 120,
    validity: 'Till Final Selection',
    planTier: 'Technical Pro',
    isBestValue: true,
    features: [
      '200+ Full Mocks + 400+ Topic Tests + 120 PYQs',
      'General Science & Reasoning Video Explanations',
      'Daily Current Affairs & GK PDFs',
    ],
  },
  'RRB ALP Starter': {
    originalPrice: 499,
    fullLengthTestsCount: 100,
    sectionalTestsCount: 150,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Starter',
    features: [
      '100+ Full Length ALP CBT-1 Mocks',
      '150+ Subject & Topic Tests',
      'Bilingual TCS Pattern Interface',
    ],
  },
  'RRB ALP Technical Pro': {
    originalPrice: 899,
    fullLengthTestsCount: 200,
    sectionalTestsCount: 400,
    pyqIncluded: true,
    pyqCount: 120,
    validity: 'Till Final Selection',
    planTier: 'Technical Pro',
    isBestValue: true,
    features: [
      'CBT-1 + CBT-2 Part B Trade Specific Mocks',
      'CBAT (Psycho Test) Mock Battery Included',
      '120+ Shift PYQs & Video Solutions',
    ],
  },

  // State PSC (from StatePscTestSeriesCards.tsx)
  'UPPSC PCS Prelims Essential': {
    originalPrice: 999,
    fullLengthTestsCount: 25,
    sectionalTestsCount: 50,
    pyqIncluded: false,
    validity: '6 Months Validity',
    planTier: 'Essential',
    features: [
      '25 Full Length Prelims Mocks + 50 UP GK Sectional Tests',
      'UP State Budget, Economic Survey & CSAT Practice',
      'Detailed Bilingual Solutions (Hindi/English)',
    ],
  },
  'UPPSC PCS Prelims + Mains Ultimate': {
    originalPrice: 1499,
    fullLengthTestsCount: 25,
    sectionalTestsCount: 55,
    pyqIncluded: true,
    pyqCount: 10,
    validity: '12 Months Validity',
    planTier: 'Ultimate',
    isBestValue: true,
    features: [
      'Prelims Mocks + Mains Answer Writing Evaluation (40 Tests)',
      'Hindi & Essay Papers + 10+ Years PYQ Mocks',
      'Interview Guidance & Topper Answer Copies',
    ],
  },
  'BPSC Prelims Essential': {
    originalPrice: 899,
    fullLengthTestsCount: 25,
    sectionalTestsCount: 50,
    pyqIncluded: false,
    validity: '6 Months Validity',
    planTier: 'Essential',
    features: [
      '25 Full Length Prelims Mocks + 50 Bihar GK Tests',
      'State Budget & Economic Survey Focus',
      'Detailed Bilingual Solutions',
    ],
  },
  'BPSC Prelims + Mains Ultimate': {
    originalPrice: 1299,
    fullLengthTestsCount: 25,
    sectionalTestsCount: 55,
    pyqIncluded: true,
    pyqCount: 10,
    validity: '12 Months Validity',
    planTier: 'Ultimate',
    isBestValue: true,
    features: [
      'Everything in Prelims + Mains Answer Writing Evaluation',
      'Hindi & Essay Papers + 10+ Years PYQs',
      'Interview Guidance Program',
    ],
  },
  'RPSC RAS Prelims Essential': {
    originalPrice: 899,
    fullLengthTestsCount: 25,
    sectionalTestsCount: 50,
    pyqIncluded: false,
    validity: '6 Months Validity',
    planTier: 'Essential',
    features: [
      '25 Full Length Prelims Mocks + 50 Rajasthan GK Tests',
      'State Budget & Economic Survey Focus',
      'Detailed Bilingual Solutions',
    ],
  },
  'RPSC RAS Prelims + Mains Ultimate': {
    originalPrice: 1299,
    fullLengthTestsCount: 25,
    sectionalTestsCount: 55,
    pyqIncluded: true,
    pyqCount: 10,
    validity: '12 Months Validity',
    planTier: 'Ultimate',
    isBestValue: true,
    features: [
      'Prelims + Mains Answer Writing Evaluation',
      'Hindi, English & Essay Papers + 10+ Years PYQs',
      'RAS Interview Guidance Program',
    ],
  },
  'MPSC Prelims Essential': {
    originalPrice: 999,
    fullLengthTestsCount: 25,
    sectionalTestsCount: 50,
    pyqIncluded: false,
    validity: '6 Months Validity',
    planTier: 'Essential',
    features: [
      '25 Full Length Prelims Mocks + 50 State Specific Tests',
      'CSAT Qualifying Practice & State Ranking',
      'Detailed Bilingual Solutions',
    ],
  },
  'MPSC Prelims + Mains Ultimate': {
    originalPrice: 1499,
    fullLengthTestsCount: 25,
    sectionalTestsCount: 55,
    pyqIncluded: true,
    pyqCount: 10,
    validity: '12 Months Validity',
    planTier: 'Ultimate',
    isBestValue: true,
    features: [
      'Prelims + Mains Answer Writing Evaluation',
      'Language & Essay Papers + 10+ Years PYQs',
      'Interview Guidance Program',
    ],
  },

  // Police (from police/page.tsx)
  'UP Police Constable Test Series': {
    originalPrice: 499,
    fullLengthTestsCount: 50,
    sectionalTestsCount: 100,
    pyqIncluded: true,
    pyqCount: 12,
    validity: '12 Months',
    planTier: 'Complete Pack',
    features: [
      '50 Full OMR-Pattern Mock Tests + 100 Sectional Tests',
      'Mental Aptitude, UP Specific GK & General Hindi',
      'Bilingual Solutions & Previous Year Papers',
    ],
  },
  'UP Police SI (Daroga) Test Series': {
    originalPrice: 699,
    fullLengthTestsCount: 40,
    sectionalTestsCount: 80,
    pyqIncluded: true,
    pyqCount: 15,
    validity: '12 Months',
    planTier: 'Complete Pack',
    features: [
      '40 Full CBT Mocks + 80 Sectional Drills',
      'Mool Vidhi (Basic Law), Constitution & Numerical Ability',
      'Bilingual Solutions & Rank Prediction',
    ],
  },
  'Delhi Police Constable Test Series': {
    originalPrice: 499,
    fullLengthTestsCount: 40,
    sectionalTestsCount: 60,
    pyqIncluded: true,
    pyqCount: 15,
    validity: '12 Months',
    planTier: 'Complete Pack',
    features: [
      '40 SSC TCS Pattern Full Mocks + 60 Sectional Tests',
      'Dedicated Computer Knowledge (MS Office/Internet) Module',
      'Current Affairs & Reasoning Speed Tests',
    ],
  },
  'Bihar Police Constable Test Series': {
    originalPrice: 399,
    fullLengthTestsCount: 30,
    sectionalTestsCount: 50,
    pyqIncluded: true,
    pyqCount: 10,
    validity: '12 Months',
    planTier: 'Complete Pack',
    features: [
      '30 CSBC OMR Pattern Full Mocks + 50 Topic Tests',
      'General Science, GK & Hindi Modules',
      'Detailed Bilingual Explanations',
    ],
  },

  // Teaching (from teaching/page.tsx)
  'CTET (Paper 1 & 2) Test Series': {
    originalPrice: 599,
    fullLengthTestsCount: 50,
    sectionalTestsCount: 100,
    pyqIncluded: true,
    pyqCount: 20,
    validity: '12 Months',
    planTier: 'Complete Pack',
    features: [
      '50 Full-Length Paper 1 & 2 CBT Mocks + 100 Topic Tests',
      'NEP 2020 Compliant Analytical CDP & Pedagogy',
      'Bilingual (Hindi/English) Toggle & 20 PYQs',
    ],
  },
  'KVS PRT / TGT / PGT Test Series': {
    originalPrice: 799,
    fullLengthTestsCount: 40,
    sectionalTestsCount: 80,
    pyqIncluded: true,
    pyqCount: 10,
    validity: '12 Months',
    planTier: 'Complete Pack',
    features: [
      '40 Full Mocks + 80 Sectional Tests',
      'Perspectives on Education & Leadership + Subject Specific',
      'Detailed Explanations & All India Rank',
    ],
  },
  'DSSSB PRT / TGT Test Series': {
    originalPrice: 699,
    fullLengthTestsCount: 35,
    sectionalTestsCount: 65,
    pyqIncluded: true,
    pyqCount: 12,
    validity: '12 Months',
    planTier: 'Complete Pack',
    features: [
      '35 Full Mocks + 65 Part A & Part B Sectional Tests',
      'Strict 0.25 Negative Marking & Lock-Section Timers',
      'Methodology & General Awareness Speed Drills',
    ],
  },
  'UPTET & Super TET Test Series': {
    originalPrice: 499,
    fullLengthTestsCount: 30,
    sectionalTestsCount: 55,
    pyqIncluded: true,
    pyqCount: 10,
    validity: '12 Months',
    planTier: 'Complete Pack',
    features: [
      '30 Full Mocks + 55 Subject Tests',
      'Child Pedagogy, Information Tech, Life Skills & UP GK',
      'Bilingual Step-by-Step Solutions',
    ],
  },

  // Finance & Accounting (CPA, CMA, CIA, EA)
  'US CPA Essential Mock Pack': {
    originalPrice: 2999,
    fullLengthTestsCount: 16,
    sectionalTestsCount: 24,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Essential',
    features: [
      '16 Full-Length Simulated CPA Exams (FAR, AUD, REG, Disciplines)',
      '24 Section-wise MCQ & Task-Based Simulation (TBS) Drills',
      'AICPA Blueprint Aligned Explanations',
    ],
  },
  'US CPA Complete Test Series (FAR, AUD, REG & Discipline)': {
    originalPrice: 5499,
    fullLengthTestsCount: 32,
    sectionalTestsCount: 48,
    pyqIncluded: false,
    validity: '18 Months',
    planTier: 'Ultimate',
    isBestValue: true,
    features: [
      '32 Full-Length CPA Simulated Exams across Core + Discipline Sections',
      '48 Task-Based Simulations (TBS) & Research Caselets',
      'Authoritative Literature & Performance Analytics',
    ],
  },
  'US CMA Essential Test Series': {
    originalPrice: 2499,
    fullLengthTestsCount: 12,
    sectionalTestsCount: 18,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Essential',
    features: [
      '12 Full-Length Mock Tests for Part 1 & Part 2',
      '18 Topic-wise MCQ Practice Packs',
      'IMA Syllabus Aligned Step-by-Step Solutions',
    ],
  },
  'US CMA Complete Test Series (Part 1 & Part 2)': {
    originalPrice: 4499,
    fullLengthTestsCount: 24,
    sectionalTestsCount: 36,
    pyqIncluded: false,
    validity: '18 Months',
    planTier: 'Ultimate',
    isBestValue: true,
    features: [
      '24 Full-Length Part 1 & Part 2 Exam Simulations',
      '36 Essay Scenario & Quantitative Practice Sets',
      'Performance Analytics & Formula Reference',
    ],
  },
  'CIA (Certified Internal Auditor) Full Test Series': {
    originalPrice: 3999,
    fullLengthTestsCount: 21,
    sectionalTestsCount: 34,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Complete Pack',
    isBestValue: true,
    features: [
      '21 Full-Length IIA Syllabus Mocks (Parts 1, 2 & 3)',
      '34 Domain-Specific Internal Audit Practice Drills',
      'Detailed Rationale for Global Internal Audit Standards',
    ],
  },
  'EA (Enrolled Agent - IRS SEE) Complete Test Series': {
    originalPrice: 3499,
    fullLengthTestsCount: 18,
    sectionalTestsCount: 32,
    pyqIncluded: false,
    validity: '12 Months',
    planTier: 'Complete Pack',
    isBestValue: true,
    features: [
      '18 Prometric-Style Mock Exams (SEE Parts 1, 2 & 3)',
      '32 Topic Drills on Individuals, Businesses & IRS Representation',
      'Updated Federal Tax Law Explanations',
    ],
  },
};

function getSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export function inferCategorySlug(
  category: string | null,
  exam: string | null,
  title: string
): Exclude<ExamCategorySlug, 'all'> | 'other' {
  const haystack = `${category || ''} ${exam || ''} ${title}`.toLowerCase();

  if (/\b(cpa|cma|cia|enrolled agent|irs see|finance\s*&\s*accounting|accounting)\b/.test(haystack) || /\bea\b/.test(haystack)) {
    return 'finance-accounting';
  }
  if (/\b(jee|bitsat|viteee|srmjeee|wbjee|kcet|mht-cet|engineering)\b/.test(haystack)) {
    return 'engineering';
  }
  if (/\b(neet|aiims|jipmer|afmc|medical)\b/.test(haystack)) {
    return 'medical';
  }
  if (/\b(upsc|ias|ips|cds|capf|nda|civil service)\b/.test(haystack)) {
    return 'upsc';
  }
  if (/\b(ssc|cgl|chsl|mts|cpo|gd)\b/.test(haystack)) {
    return 'ssc';
  }
  if (/\b(bank|ibps|sbi|rbi|po|clerk)\b/.test(haystack)) {
    return 'banking';
  }
  if (/\b(railway|rrb|ntpc|alp|group d)\b/.test(haystack)) {
    return 'railways';
  }
  if (/\b(state psc|uppsc|bpsc|rpsc|mpsc|mppsc|pcs|ras)\b/.test(haystack)) {
    return 'state-psc';
  }
  if (/\b(police|constable|si|daroga)\b/.test(haystack)) {
    return 'police';
  }
  if (/\b(law|clat|ailet|lsat)\b/.test(haystack)) {
    return 'law';
  }
  if (/\b(mba|cat|xat|nmat|snap|cmat)\b/.test(haystack)) {
    return 'mba';
  }
  if (/\b(teach|ctet|tet|uptet|kvs|dsssb|reet)\b/.test(haystack)) {
    return 'teaching';
  }
  if (/\b(cuet)\b/.test(haystack)) {
    return 'cuet';
  }
  return 'other';
}

const SLUG_TO_DISPLAY: Record<Exclude<ExamCategorySlug, 'all'> | 'other', string> = {
  engineering: 'Engineering (JEE)',
  medical: 'Medical (NEET)',
  upsc: 'UPSC',
  ssc: 'SSC',
  banking: 'Banking',
  railways: 'Railways',
  'state-psc': 'State PSC',
  police: 'Police',
  law: 'Law',
  mba: 'MBA',
  teaching: 'Teaching',
  cuet: 'CUET',
  'finance-accounting': 'CPA / CMA / CIA / EA',
  other: 'Competitive Exams',
};

function inferExamDisplay(exam: string | null, title: string): string {
  if (exam && exam.trim()) return exam.trim();
  const patterns: [RegExp, string][] = [
    [/ssc\s*cgl/i, 'SSC CGL'],
    [/ssc\s*chsl/i, 'SSC CHSL'],
    [/ssc\s*mts/i, 'SSC MTS'],
    [/ssc\s*cpo/i, 'SSC CPO'],
    [/sbi\s*po/i, 'SBI PO'],
    [/sbi\s*clerk/i, 'SBI Clerk'],
    [/ibps\s*po/i, 'IBPS PO'],
    [/ibps\s*clerk/i, 'IBPS Clerk'],
    [/rrb\s*ntpc\s*cbt-1/i, 'RRB NTPC CBT-1'],
    [/rrb\s*ntpc\s*cbt-2/i, 'RRB NTPC CBT-2'],
    [/rrb\s*group\s*d/i, 'RRB Group D'],
    [/rrb\s*alp/i, 'RRB ALP'],
    [/uppsc\s*pcs/i, 'UPPSC PCS'],
    [/bpsc/i, 'BPSC'],
    [/rpsc\s*ras/i, 'RPSC RAS'],
    [/mpsc/i, 'MPSC'],
    [/upsc\s*cse\s*prelims/i, 'UPSC CSE Prelims'],
    [/upsc\s*cse\s*mains/i, 'UPSC CSE Mains'],
    [/upsc\s*cds/i, 'UPSC CDS'],
    [/upsc\s*capf/i, 'UPSC CAPF (AC)'],
    [/us\s*cpa/i, 'US CPA'],
    [/us\s*cma/i, 'US CMA'],
    [/\bcia\b/i, 'CIA'],
    [/\bea\b/i, 'EA (IRS SEE)'],
    [/jee\s*advanced/i, 'JEE Advanced'],
    [/jee\s*main/i, 'JEE Main'],
    [/neet\s*ug/i, 'NEET UG'],
    [/cuet/i, 'CUET'],
    [/ctet/i, 'CTET'],
    [/clat/i, 'CLAT'],
    [/cat\b/i, 'CAT'],
  ];
  for (const [regex, label] of patterns) {
    if (regex.test(title)) return label;
  }
  return 'Exam Specific';
}

export async function fetchLiveTestSeriesCatalog(): Promise<CatalogResponse> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    throw new Error('Supabase configuration is missing.');
  }

  const [{ data: seriesRows, error: seriesErr }, { data: testsRows, error: testsErr }, { data: purchaseRows }] =
    await Promise.all([
      supabase
        .from('test_series')
        .select('*')
        .eq('is_active', true)
        .gt('id', 0)
        .order('id', { ascending: true }),
      supabase
        .from('tests')
        .select('id, series_id, title, type, duration_minutes, total_questions, is_free')
        .order('id', { ascending: true }),
      supabase
        .from('purchases')
        .select('series_id, status')
        .eq('status', 'success')
        .gt('series_id', 0),
    ]);

  if (seriesErr) {
    throw new Error(`Failed to fetch test series: ${seriesErr.message}`);
  }
  if (testsErr) {
    throw new Error(`Failed to fetch linked tests: ${testsErr.message}`);
  }

  const testsBySeries = new Map<number, CatalogTestItem[]>();
  for (const t of testsRows || []) {
    const sid = Number(t.series_id);
    if (!Number.isFinite(sid)) continue;
    const list = testsBySeries.get(sid) || [];
    list.push({
      id: Number(t.id),
      seriesId: sid,
      title: String(t.title || ''),
      type: String(t.type || 'Test'),
      durationMinutes: t.duration_minutes !== null && t.duration_minutes !== undefined ? Number(t.duration_minutes) : null,
      totalQuestions: t.total_questions !== null && t.total_questions !== undefined ? Number(t.total_questions) : null,
      isFree: Boolean(t.is_free),
    });
    testsBySeries.set(sid, list);
  }

  const enrollmentsBySeries = new Map<number, number>();
  for (const p of purchaseRows || []) {
    const sid = Number(p.series_id);
    if (!Number.isFinite(sid) || sid <= 0) continue;
    enrollmentsBySeries.set(sid, (enrollmentsBySeries.get(sid) || 0) + 1);
  }

  const products: CatalogSeriesProduct[] = (seriesRows || [])
    .map((row: any): CatalogSeriesProduct | null => {
      const id = Number(row.id);
      if (!Number.isFinite(id) || id <= 0) return null;

      const title = String(row.title || '');
      const meta = PACKAGE_METADATA_BY_TITLE[title] || {};

      const rawSelling = row.price_inr ?? row.price;
      const sellingPrice = rawSelling !== null && rawSelling !== undefined ? Number(rawSelling) : NaN;
      if (!Number.isFinite(sellingPrice) || sellingPrice < 0) return null;

      const rawOriginal = row.original_price ?? row.mrp ?? meta.originalPrice ?? null;
      const parsedOriginal =
        rawOriginal !== null && rawOriginal !== undefined && Number(rawOriginal) > sellingPrice
          ? Number(rawOriginal)
          : null;

      const discountPercent =
        parsedOriginal && parsedOriginal > sellingPrice
          ? Math.round(((parsedOriginal - sellingPrice) / parsedOriginal) * 100)
          : null;

      const linkedTests = testsBySeries.get(id) || [];
      const fullMockCountFromTests = linkedTests.filter((t) =>
        /full/i.test(t.type)
      ).length;
      const sectionalCountFromTests = linkedTests.filter(
        (t) => !/full/i.test(t.type)
      ).length;
      const freeTestsCount = linkedTests.filter((t) => t.isFree).length;

      const totalTestsRaw = Number(row.total_tests);
      const totalTests =
        Number.isFinite(totalTestsRaw) && totalTestsRaw > 0
          ? totalTestsRaw
          : linkedTests.length;

      const fullLengthTestsCount =
        row.full_length_tests !== undefined && row.full_length_tests !== null
          ? Number(row.full_length_tests)
          : meta.fullLengthTestsCount !== undefined
            ? meta.fullLengthTestsCount
            : fullMockCountFromTests > 0
              ? Math.max(fullMockCountFromTests, totalTests - sectionalCountFromTests)
              : totalTests;

      const sectionalTestsCount =
        row.sectional_tests !== undefined && row.sectional_tests !== null
          ? Number(row.sectional_tests)
          : meta.sectionalTestsCount !== undefined
            ? meta.sectionalTestsCount
            : sectionalCountFromTests;

      const pyqTestsCount = linkedTests.filter((t) => /pyq|previous/i.test(`${t.type} ${t.title}`)).length;
      const pyqIncluded: boolean | null =
        row.pyq_included !== undefined && row.pyq_included !== null
          ? Boolean(row.pyq_included)
          : meta.pyqIncluded !== undefined
            ? meta.pyqIncluded
            : pyqTestsCount > 0
              ? true
              : null;
      const pyqCount: number | null =
        row.pyq_count !== undefined && row.pyq_count !== null
          ? Number(row.pyq_count)
          : meta.pyqCount !== undefined
            ? meta.pyqCount
            : pyqTestsCount > 0
              ? pyqTestsCount
              : null;

      const categorySlug = inferCategorySlug(row.category, row.exam, title);
      const categoryDisplay =
        row.category && String(row.category).trim()
          ? String(row.category).trim()
          : SLUG_TO_DISPLAY[categorySlug];

      const examDisplay = inferExamDisplay(row.exam, title);

      const validity: string | null =
        row.validity && String(row.validity).trim()
          ? String(row.validity).trim()
          : meta.validity || null;

      const planTier: string | null =
        row.plan_tier && String(row.plan_tier).trim()
          ? String(row.plan_tier).trim()
          : meta.planTier || null;

      const features: string[] = Array.isArray(row.features)
        ? row.features.map((f: unknown) => String(f))
        : meta.features || [];

      const productType =
        meta.productType ||
        (fullLengthTestsCount > 0 && sectionalTestsCount > 0
          ? 'Full + Sectional'
          : fullLengthTestsCount > 0
            ? 'Full Mock Series'
            : sectionalTestsCount > 0
              ? 'Sectional & Quizzes'
              : 'Test Package');

      return {
        id,
        title,
        description: row.description ? String(row.description) : null,
        category: row.category ? String(row.category) : null,
        categorySlug,
        categoryDisplay,
        exam: row.exam ? String(row.exam) : null,
        examDisplay,
        sellingPrice,
        originalPrice: parsedOriginal,
        discountPercent,
        totalTests,
        fullLengthTestsCount,
        sectionalTestsCount,
        freeTestsCount,
        pyqIncluded,
        pyqCount,
        validity,
        planTier,
        isBestValue: Boolean(row.is_best_value ?? meta.isBestValue),
        features,
        thumbnailUrl: row.thumbnail_url ? String(row.thumbnail_url) : null,
        createdAt: String(row.created_at),
        enrollmentCount: enrollmentsBySeries.get(id) || 0,
        tests: linkedTests,
        productType,
        hasMissingPricingMeta: parsedOriginal === null || validity === null,
      };
    })
    .filter((p): p is CatalogSeriesProduct => p !== null);

  const hasPopularityData = products.some((p) => p.enrollmentCount > 0);

  return {
    products,
    hasPopularityData,
    source: 'supabase',
    fetchedAt: new Date().toISOString(),
  };
}
