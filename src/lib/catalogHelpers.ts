import { InferenceCategorySlug } from './catalogTypes';

export const PACKAGE_METADATA_BY_TITLE_PUBLIC: Record<
  string,
  {
    validity?: string;
    planTier?: string;
    pyqIncluded?: boolean;
    pyqCount?: number | null;
  }
> = {
  'JEE Main Basic': { validity: 'Till JEE Main 2027 Exam Cycle', planTier: 'Basic', pyqIncluded: true, pyqCount: 5 },
  'JEE Main Premium': { validity: 'Till JEE Main 2027 Exam Cycle', planTier: 'Premium', pyqIncluded: true, pyqCount: 5 },
  'JEE Main Elite': { validity: 'Till JEE Main 2027 Exam Cycle', planTier: 'Elite', pyqIncluded: true, pyqCount: 5 },
  'JEE Advanced Basic': { validity: 'Till JEE Advanced 2027 Exam Cycle', planTier: 'Basic', pyqIncluded: true, pyqCount: 4 },
  'JEE Advanced Premium': { validity: 'Till JEE Advanced 2027 Exam Cycle', planTier: 'Premium', pyqIncluded: true, pyqCount: 5 },
  'JEE Advanced Elite': { validity: 'Till JEE Advanced 2027 Exam Cycle', planTier: 'Elite', pyqIncluded: true, pyqCount: 5 },
  'NEET UG Basic': { validity: 'Till NEET UG 2027 Exam Cycle', planTier: 'Basic', pyqIncluded: true, pyqCount: 5 },
  'NEET UG Premium': { validity: 'Till NEET UG 2027 Exam Cycle', planTier: 'Premium', pyqIncluded: true, pyqCount: 5 },
  'NEET UG Elite': { validity: 'Till NEET UG 2027 Exam Cycle', planTier: 'Elite', pyqIncluded: true, pyqCount: 5 },
  'NEET Premium': { validity: 'Till NEET UG 2027 Exam Cycle', planTier: 'Premium', pyqIncluded: true, pyqCount: 5 },
  'NEET Elite': { validity: 'Till NEET UG 2027 Exam Cycle', planTier: 'Elite', pyqIncluded: true, pyqCount: 5 },
  'UPSC CSE Prelims General': { validity: 'Till Prelims Exam', planTier: 'Essential', pyqIncluded: false },
  'UPSC CSE Prelims Ultimate': { validity: 'Till Mains Exam', planTier: 'Ultimate', pyqIncluded: true, pyqCount: 15 },
  'UPSC CSE Mains General': { validity: 'Till Mains Exam', planTier: 'Essential', pyqIncluded: false },
  'UPSC CSE Mains Mentorship': { validity: 'Till Interview', planTier: 'Mentorship', pyqIncluded: true, pyqCount: 10 },
  'UPSC CDS OTA Special': { validity: '6 Months', planTier: 'Special', pyqIncluded: true, pyqCount: 10 },
  'UPSC CDS Complete Foundation': { validity: '12 Months', planTier: 'Foundation', pyqIncluded: true, pyqCount: 20 },
  'UPSC CAPF (AC) Paper 1 Focus': { validity: 'Till Exam', planTier: 'Focus', pyqIncluded: true, pyqCount: 10 },
  'UPSC CAPF (AC) Officer Bundle': { validity: 'Till Final Merit', planTier: 'Officer Bundle', pyqIncluded: true, pyqCount: 15 },
  'SSC CGL Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'SSC CGL Pro Ultimate': { validity: 'Till Final Selection', planTier: 'Pro Ultimate', pyqIncluded: true, pyqCount: 150 },
  'SSC CHSL Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'SSC CHSL Pro Ultimate': { validity: 'Till Selection', planTier: 'Pro Ultimate', pyqIncluded: true, pyqCount: 120 },
  'SSC MTS Essential': { validity: '6 Months', planTier: 'Essential', pyqIncluded: false },
  'SSC MTS Pro Ultimate': { validity: '12 Months', planTier: 'Pro Ultimate', pyqIncluded: true, pyqCount: 80 },
  'SSC CPO Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'SSC CPO Pro Ultimate': { validity: 'Till Medical & SI Merit', planTier: 'Pro Ultimate', pyqIncluded: true, pyqCount: 100 },
  'IBPS PO Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'IBPS PO Pro Infinity': { validity: 'Till Final Selection', planTier: 'Pro Infinity', pyqIncluded: true, pyqCount: 100 },
  'SBI PO Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'SBI PO Pro Infinity': { validity: 'Till Interview', planTier: 'Pro Infinity', pyqIncluded: true, pyqCount: 100 },
  'IBPS Clerk Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'IBPS Clerk Pro Infinity': { validity: 'Till Selection', planTier: 'Pro Infinity', pyqIncluded: true, pyqCount: 100 },
  'SBI Clerk Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'SBI Clerk Pro Infinity': { validity: 'Till Selection', planTier: 'Pro Infinity', pyqIncluded: true, pyqCount: 100 },
  'RRB NTPC CBT-1 Starter': { validity: '12 Months', planTier: 'Starter', pyqIncluded: false },
  'RRB NTPC CBT-1 Technical Pro': { validity: 'Till Final Selection', planTier: 'Technical Pro', pyqIncluded: true, pyqCount: 120 },
  'RRB NTPC CBT-2 Starter': { validity: '12 Months', planTier: 'Starter', pyqIncluded: false },
  'RRB NTPC CBT-2 Technical Pro': { validity: 'Till Final Selection', planTier: 'Technical Pro', pyqIncluded: true, pyqCount: 120 },
  'RRB Group D Starter': { validity: '12 Months', planTier: 'Starter', pyqIncluded: false },
  'RRB Group D Technical Pro': { validity: 'Till Final Selection', planTier: 'Technical Pro', pyqIncluded: true, pyqCount: 120 },
  'RRB ALP Starter': { validity: '12 Months', planTier: 'Starter', pyqIncluded: false },
  'RRB ALP Technical Pro': { validity: 'Till Final Selection', planTier: 'Technical Pro', pyqIncluded: true, pyqCount: 120 },
  'UPPSC PCS Prelims Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'UPPSC PCS Prelims + Mains Ultimate': { validity: '12 Months', planTier: 'Ultimate', pyqIncluded: true, pyqCount: 25 },
  'BPSC Prelims Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'BPSC Prelims + Mains Ultimate': { validity: '12 Months', planTier: 'Ultimate', pyqIncluded: true, pyqCount: 25 },
  'RPSC RAS Prelims Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'RPSC RAS Prelims + Mains Ultimate': { validity: '12 Months', planTier: 'Ultimate', pyqIncluded: true, pyqCount: 20 },
  'MPSC Prelims Essential': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'MPSC Prelims + Mains Ultimate': { validity: '12 Months', planTier: 'Ultimate', pyqIncluded: true, pyqCount: 20 },
  'US CPA Essential Mock Pack': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'US CPA Complete Test Series (FAR, AUD, REG & Discipline)': { validity: '18 Months', planTier: 'Ultimate', pyqIncluded: false },
  'US CMA Essential Test Series': { validity: '12 Months', planTier: 'Essential', pyqIncluded: false },
  'US CMA Complete Test Series (Part 1 & Part 2)': { validity: '18 Months', planTier: 'Ultimate', pyqIncluded: false },
  'CIA (Certified Internal Auditor) Full Test Series': { validity: '12 Months', planTier: 'Complete Pack', pyqIncluded: false },
  'EA (Enrolled Agent - IRS SEE) Complete Test Series': { validity: '12 Months', planTier: 'Complete Pack', pyqIncluded: false },
  'US CPA Basic': { validity: '12 Months Access', planTier: 'Basic', pyqIncluded: true, pyqCount: 4 },
  'US CPA Premium': { validity: '18 Months Access', planTier: 'Premium', pyqIncluded: true, pyqCount: 6 },
  'US CPA Elite': { validity: '24 Months Access', planTier: 'Elite', pyqIncluded: true, pyqCount: 7 },
  'FAR Practice Pack': { validity: '6 Months Access', planTier: 'Section Pack', pyqIncluded: true, pyqCount: 2 },
  'AUD Practice Pack': { validity: '6 Months Access', planTier: 'Section Pack', pyqIncluded: true, pyqCount: 2 },
  'REG Practice Pack': { validity: '6 Months Access', planTier: 'Section Pack', pyqIncluded: true, pyqCount: 2 },
  'BAR Practice Pack': { validity: '6 Months Access', planTier: 'Section Pack', pyqIncluded: true, pyqCount: 1 },
  'ISC Practice Pack': { validity: '6 Months Access', planTier: 'Section Pack', pyqIncluded: true, pyqCount: 1 },
  'TCP Practice Pack': { validity: '6 Months Access', planTier: 'Section Pack', pyqIncluded: true, pyqCount: 1 },
};

export function inferCategorySlugFromText(haystack: string): InferenceCategorySlug {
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
  if (/\b(clat|law|ailet|cuet law)\b/.test(haystack)) {
    return 'law';
  }
  if (/\b(cat|mba|xat|cmat|snap|iift)\b/.test(haystack)) {
    return 'mba';
  }
  if (/\b(ctet|uptet|super tet|kvs|dsssb|teaching|tet)\b/.test(haystack)) {
    return 'teaching';
  }
  if (/\bcuet\b/.test(haystack)) {
    return 'cuet';
  }
  return 'other';
}
