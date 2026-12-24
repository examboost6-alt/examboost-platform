import {
  ORDERED_CPA_PLANS,
  ORDERED_CPA_SECTION_PACKS,
  type CpaPlanCategoryCount,
  type CpaPlanKey,
  type CpaPlanSpec,
  type CpaSectionPackKey,
} from "@/lib/cpaPlans";

export interface CpaSectionCategory {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  weightage: string;
  formatNote: string;
  isCore: boolean;
}

export const CPA_EVOLUTION_SECTIONS: CpaSectionCategory[] = [
  {
    id: "far",
    code: "CORE 01 • US GAAP & ASC",
    name: "FAR (Financial Accounting & Reporting)",
    subtitle:
      "FASB Accounting Standards Codification, revenue (ASC 606), leases (ASC 842), bonds, consolidations, and state/local governmental & NFP accounting.",
    weightage: "50% MCQ • 50% TBS",
    formatNote: "50 MCQs + 7 Task-Based Simulations • 4 Hours",
    isCore: true,
  },
  {
    id: "aud",
    code: "CORE 02 • GAAS & PCAOB",
    name: "AUD (Auditing & Attestation)",
    subtitle:
      "AICPA GAAS, PCAOB issuer audits, risk assessment, internal control testing, audit sampling, SOC engagements, and modified/unmodified opinions.",
    weightage: "50% MCQ • 50% TBS",
    formatNote: "78 MCQs + 7 Task-Based Simulations • 4 Hours",
    isCore: true,
  },
  {
    id: "reg",
    code: "CORE 03 • IRC & ETHICS",
    name: "REG (Taxation & Regulation)",
    subtitle:
      "US Federal taxation of individuals & entities, basis rules, property transactions, Circular 230 ethics, agency & UCC business law.",
    weightage: "50% MCQ • 50% TBS",
    formatNote: "72 MCQs + 8 Task-Based Simulations • 4 Hours",
    isCore: true,
  },
  {
    id: "bar",
    code: "DISCIPLINE CHOICE A",
    name: "BAR (Business Analysis & Reporting)",
    subtitle:
      "Prospective financial analysis, cost/managerial metrics, complex US GAAP technical accounting & state/local government CAFR analysis.",
    weightage: "50% MCQ • 50% TBS",
    formatNote: "50 MCQs + 7 TBS • 4 Hours",
    isCore: false,
  },
  {
    id: "isc",
    code: "DISCIPLINE CHOICE B",
    name: "ISC (Information Systems & Controls)",
    subtitle:
      "IT governance, cybersecurity frameworks, SOC 1 / SOC 2 reporting, database integrity, ERP controls & incident response.",
    weightage: "60% MCQ • 40% TBS",
    formatNote: "82 MCQs + 6 TBS • 4 Hours",
    isCore: false,
  },
  {
    id: "tcp",
    code: "DISCIPLINE CHOICE C",
    name: "TCP (Tax Compliance & Planning)",
    subtitle:
      "High-net-worth tax planning, C-corp / S-corp / Partnership tax compliance, passive activity rules, gift/estate & international tax.",
    weightage: "50% MCQ • 50% TBS",
    formatNote: "68 MCQs + 7 TBS • 4 Hours",
    isCore: false,
  },
];

export interface PracticeSystemCard {
  id: string;
  title: string;
  description: string;
  cbtTargetMode: "mcq" | "tbs";
}

export const PRACTICE_SYSTEM_CARDS: PracticeSystemCard[] = [
  {
    id: "blueprint-mcqs",
    title: "AICPA Blueprint MCQ Drills",
    description:
      "Targeted Blueprint Area drills across Remembering, Application, and Analysis skills for FAR, AUD, REG, BAR, ISC & TCP.",
    cbtTargetMode: "mcq",
  },
  {
    id: "tbs-simulations",
    title: "Task-Based Simulations (TBS)",
    description:
      "Hands-on multi-exhibit journal entries, adjusting schedules, tax basis worksheets, and authoritative lookup style problems.",
    cbtTargetMode: "tbs",
  },
  {
    id: "prometric-mocks",
    title: "4-Hour Prometric Simulations",
    description:
      "Complete 5-Testlet timed simulated exams reproducing Prometric's MCQ-to-TBS workflow and 0–99 scaled pass readiness.",
    cbtTargetMode: "mcq",
  },
  {
    id: "disciplines",
    title: "Discipline Track Readiness",
    description:
      "Switch smoothly between BAR, ISC, and TCP discipline banks alongside Core FAR, AUD & REG sections.",
    cbtTargetMode: "tbs",
  },
  {
    id: "aicpa-released",
    title: "AICPA Released Past Questions",
    description:
      "Practice authentic AICPA-released Blueprint sample questions inside our timed interface with ASC / IRC rationales.",
    cbtTargetMode: "mcq",
  },
  {
    id: "skill-levels",
    title: "Skill-Calibrated Difficulty",
    description:
      "Train across Remembering & Understanding, Application, and Analysis/Evaluation—matching AICPA Blueprint weights.",
    cbtTargetMode: "tbs",
  },
];

export interface CpaCbtQuestionItem {
  id: number;
  section: "FAR" | "AUD" | "REG" | "BAR";
  type: "MCQ" | "TBS Exhibit";
  blueprintRef: string;
  skillLevel: string;
  stem: string;
  exhibitNote?: string;
  options?: { id: string; text: string }[];
  unitHint?: string;
}

export const CPA_CBT_PREVIEW_QUESTIONS: CpaCbtQuestionItem[] = [
  {
    id: 1,
    section: "FAR",
    type: "MCQ",
    blueprintRef: "ASC 842 • Leases",
    skillLevel: "Application",
    stem: "Under ASC 842, a lessee signs a 5-year noncancellable finance lease with annual payments of $20,000 due at year-end (PV of lease payments = $79,854). The lessee pays $3,000 initial direct costs and receives a $1,500 lease incentive at commencement. What amount should be recognized as the initial Right-of-Use (ROU) asset?",
    options: [
      { id: "A", text: "$81,354" },
      { id: "B", text: "$79,854" },
      { id: "C", text: "$82,854" },
      { id: "D", text: "$78,354" },
    ],
  },
  {
    id: 2,
    section: "FAR",
    type: "TBS Exhibit",
    blueprintRef: "ASC 606 • Revenue Recognition",
    skillLevel: "Analysis",
    stem: "Exhibit 1 Summary: Apex Corp. enters a $120,000 fixed-fee contract to deliver Hardware (Standalone Selling Price $90,000) + 12-Month Cloud Support (SSP $60,000). Both are distinct performance obligations. Compute the transaction price allocated to Hardware on delivery.",
    exhibitNote: "Relative SSP Allocation Model (ASC 606-10-32-28)",
    unitHint: "Enter dollar amount ($ USD)",
  },
  {
    id: 3,
    section: "AUD",
    type: "MCQ",
    blueprintRef: "AU-C 705 • Audit Modifications",
    skillLevel: "Evaluation",
    stem: "During the audit of a nonissuer, an auditor identifies an uncorrected GAAP misstatement in inventory valuation that is both material and pervasive across the financial statements. Management refuses to adjust. Which audit opinion should the auditor express?",
    options: [
      { id: "A", text: "Adverse Opinion" },
      { id: "B", text: "Qualified Opinion" },
      { id: "C", text: "Disclaimer of Opinion" },
      { id: "D", text: "Unmodified with Emphasis-of-Matter" },
    ],
  },
  {
    id: 4,
    section: "REG",
    type: "TBS Exhibit",
    blueprintRef: "IRC §351 • Corporate Formation",
    skillLevel: "Application",
    stem: "Maya transfers equipment (FMV $100,000, adjusted basis $40,000) to newly formed Delta Corp. in exchange for 90% of Delta voting stock (value $85,000) plus $15,000 cash. Under IRC §351(b), calculate Maya's recognized gain.",
    exhibitNote: "Realized Gain vs Boot Received Rule (Lesser of)",
    unitHint: "Enter recognized gain ($ USD)",
  },
];

export interface CpaExplanationStep {
  label: string;
  explanation: string;
  formula: string;
}

export interface CpaExplanationReviewItem {
  id: string;
  section: "FAR" | "AUD" | "REG";
  questionCode: string;
  topic: string;
  skillLevel: "Application" | "Analysis";
  timeSpent: string;
  questionStem: string;
  options: { id: string; text: string }[];
  selectedOption: string;
  correctOption: string;
  whySelectedIncorrect: string;
  whyCorrectIsRight: string;
  steps: CpaExplanationStep[];
  authoritativeRef: string;
  authoritativeRule: string;
  recommendedAction: string;
}

export const CPA_EXPLANATION_REVIEW_ITEMS: CpaExplanationReviewItem[] = [
  {
    id: "far-lease",
    section: "FAR",
    questionCode: "FAR • ASC 842",
    topic: "Lessee ROU Asset Measurement",
    skillLevel: "Application",
    timeSpent: "1m 28s",
    questionStem:
      "At lease commencement, PV of lease payments = $79,854, lessee pays $3,000 initial direct costs, and receives a $1,500 cash lease incentive. Compute the initial Right-of-Use (ROU) asset.",
    options: [
      { id: "A", text: "$81,354" },
      { id: "B", text: "$79,854" },
      { id: "C", text: "$82,854" },
      { id: "D", text: "$78,354" },
    ],
    selectedOption: "C",
    correctOption: "A",
    whySelectedIncorrect:
      "$82,854 mistakenly adds the $1,500 lease incentive received instead of subtracting it from the lessee's initial cost.",
    whyCorrectIsRight:
      "Under ASC 842-20-30-5, initial ROU Asset equals the Lease Liability ($79,854) + Initial Direct Costs ($3,000) − Lease Incentives Received ($1,500) = $81,354.",
    steps: [
      {
        label: "Start with Initial Lease Liability",
        explanation:
          "The lease liability equals the present value of unpaid lease payments.",
        formula: "Lease Liability = $79,854",
      },
      {
        label: "Add Initial Direct Costs Incurred",
        explanation:
          "Incremental costs to obtain the lease ($3,000) are capitalized into ROU Asset.",
        formula: "+ Initial Direct Costs = +$3,000",
      },
      {
        label: "Deduct Lease Incentives Received",
        explanation:
          "Cash incentives received from lessor reduce the ROU asset cost basis.",
        formula: "ROU Asset = $79,854 + $3,000 − $1,500 = $81,354",
      },
    ],
    authoritativeRef: "FASB ASC 842-20-30-5",
    authoritativeRule:
      "ROU Asset = Lease Liability + Prepaid Rent + Initial Direct Costs − Lease Incentives Received.",
    recommendedAction:
      "Practice 5 more ASC 842 TBS amortization & classification scenarios.",
  },
  {
    id: "aud-opinion",
    section: "AUD",
    questionCode: "AUD • AU-C 705",
    topic: "Modified Audit Opinions Matrix",
    skillLevel: "Analysis",
    timeSpent: "0m 54s",
    questionStem:
      "An auditor finds a GAAP departure in inventory that is BOTH material AND pervasive across the financial statements of a nonissuer. Management declines to revise. Which opinion applies?",
    options: [
      { id: "A", text: "Adverse Opinion" },
      { id: "B", text: "Qualified Opinion" },
      { id: "C", text: "Disclaimer of Opinion" },
      { id: "D", text: "Unmodified with Emphasis-of-Matter" },
    ],
    selectedOption: "C",
    correctOption: "A",
    whySelectedIncorrect:
      "A Disclaimer of Opinion applies when there is a pervasive SCOPE LIMITATION (insufficient audit evidence)—not a known GAAP departure.",
    whyCorrectIsRight:
      "A known GAAP misstatement that is BOTH material and pervasive requires an Adverse Opinion stating the financial statements are NOT fairly presented.",
    steps: [
      {
        label: "Classify Issue Type (GAAP Departure vs Scope)",
        explanation:
          "Auditor obtained sufficient evidence showing inventory violates GAAP (misstatement known).",
        formula: "Issue = GAAP Departure (not Scope Limitation)",
      },
      {
        label: "Evaluate Pervasiveness Matrix",
        explanation:
          "Material only ⇒ Qualified ('Except for'). Material AND Pervasive ⇒ Adverse.",
        formula: "GAAP Misstatement + Material & Pervasive ⇒ Adverse Opinion",
      },
    ],
    authoritativeRef: "AICPA AU-C Section 705",
    authoritativeRule:
      "GAAP Misstatement (Pervasive) → Adverse  |  Scope Limitation (Pervasive) → Disclaimer.",
    recommendedAction:
      "Drill 6 AU-C 705 / AS 3105 report modification questions in Mistake Notebook.",
  },
  {
    id: "reg-351",
    section: "REG",
    questionCode: "REG • IRC §351",
    topic: "Corporate Formation & Boot Gain",
    skillLevel: "Application",
    timeSpent: "1m 18s",
    questionStem:
      "Maya transfers equipment (FMV $100,000, Basis $40,000) to Delta Corp. for 90% voting stock ($85,000) + $15,000 cash. What gain must Maya recognize under IRC §351(b)?",
    options: [
      { id: "A", text: "$15,000" },
      { id: "B", text: "$60,000" },
      { id: "C", text: "$0" },
      { id: "D", text: "$45,000" },
    ],
    selectedOption: "C",
    correctOption: "A",
    whySelectedIncorrect:
      "$0 would only apply if Maya received solely stock (no boot) while meeting the ≥ 80% control threshold.",
    whyCorrectIsRight:
      "Because Maya owns 90% (≥ 80% control test), IRC §351 applies—so realized gain of $60,000 ($100k − $40k) is recognized only to the extent of boot received ($15,000).",
    steps: [
      {
        label: "Check IRC §351 80% Control Requirement",
        explanation:
          "Maya owns 90% immediately after transfer (≥ 80% voting & nonvoting control met).",
        formula: "Control = 90% ≥ 80%  ⇒  §351 Applies",
      },
      {
        label: "Compute Realized Gain",
        explanation:
          "Total Amount Realized ($85k stock + $15k cash = $100k) minus Adjusted Basis ($40k).",
        formula: "Realized Gain = $100,000 − $40,000 = $60,000",
      },
      {
        label: "Apply Boot Rule (Lesser of Realized Gain or Boot)",
        explanation:
          "Recognized gain equals Lesser of Realized Gain ($60,000) or Boot Received ($15,000).",
        formula: "Recognized Gain = min($60,000, $15,000) = $15,000",
      },
    ],
    authoritativeRef: "Internal Revenue Code §351(b)",
    authoritativeRule:
      "Shareholder Recognized Gain = min(Realized Gain, Cash/FMV Other Boot Received); Losses never recognized under §351.",
    recommendedAction:
      "Practice 5 more §351 liability-assumption (§357(c)) & basis TBS drills.",
  },
];

export const CPA_AI_BUILDER_CHAPTERS: Record<
  "FAR" | "AUD" | "REG" | "Disciplines",
  { name: string; tag?: "weak" | "incorrect" }[]
> = {
  FAR: [
    { name: "ASC 842 Leases & ROU Assets", tag: "weak" },
    { name: "ASC 606 Revenue Recognition", tag: "incorrect" },
    { name: "Business Combinations & Consolidations", tag: "weak" },
    { name: "Bonds, Debt & Deferred Taxes (ASC 740)" },
    { name: "Governmental & Fund Accounting (GASB)", tag: "incorrect" },
    { name: "Statement of Cash Flows & EPS" },
  ],
  AUD: [
    { name: "AU-C 705 Modified Opinions & Reports", tag: "weak" },
    { name: "Internal Control & COSO Framework", tag: "incorrect" },
    { name: "Risk Assessment & Fraud (AU-C 240)" },
    { name: "Audit Sampling & Substantive Cycles", tag: "weak" },
    { name: "SSAE Attestation & SSARS Reviews" },
    { name: "Auditor Independence & AICPA Ethics" },
  ],
  REG: [
    { name: "IRC §351 Corporate & S-Corp Taxation", tag: "weak" },
    { name: "Partnership Basis & K-1 Allocations", tag: "incorrect" },
    { name: "Property Transactions & §1031 Exchanges" },
    { name: "Individual AGI, Deductions & Credits" },
    { name: "Circular 230 & Preparer Penalties", tag: "weak" },
    { name: "UCC Contracts, Secured Trans. & Agency" },
  ],
  Disciplines: [
    { name: "BAR: Prospective Analysis & Cost Variance", tag: "weak" },
    { name: "BAR: Technical ASC Derivations & Govt CAFR" },
    { name: "ISC: SOC 1 / SOC 2 Type II & Trust Criteria", tag: "incorrect" },
    { name: "ISC: Cybersecurity & Data Governance Controls" },
    { name: "TCP: High-Income & Gift/Estate Tax Planning", tag: "weak" },
    { name: "TCP: Multi-Jurisdictional & Entity Tax Structuring" },
  ],
};

export interface CpaAnalyticsSnapshot {
  id: string;
  label: string;
  scaledScore: number;
  mcqAcc: number;
  tbsAcc: number;
  avgSecPerMcq: number;
  avgMinPerTbs: number;
}

export const CPA_ANALYTICS_SNAPSHOTS: CpaAnalyticsSnapshot[] = [
  { id: "sim-1", label: "Sim 01", scaledScore: 63, mcqAcc: 64, tbsAcc: 58, avgSecPerMcq: 84, avgMinPerTbs: 17 },
  { id: "sim-2", label: "Sim 02", scaledScore: 69, mcqAcc: 70, tbsAcc: 63, avgSecPerMcq: 79, avgMinPerTbs: 16 },
  { id: "sim-3", label: "Sim 03", scaledScore: 74, mcqAcc: 74, tbsAcc: 70, avgSecPerMcq: 76, avgMinPerTbs: 15 },
  { id: "sim-4", label: "Sim 04", scaledScore: 79, mcqAcc: 79, tbsAcc: 76, avgSecPerMcq: 71, avgMinPerTbs: 14 },
  { id: "sim-5", label: "Sim 05", scaledScore: 84, mcqAcc: 84, tbsAcc: 81, avgSecPerMcq: 66, avgMinPerTbs: 13 },
  { id: "sim-6", label: "Sim 06", scaledScore: 88, mcqAcc: 87, tbsAcc: 85, avgSecPerMcq: 62, avgMinPerTbs: 12 },
];

export const CPA_BLUEPRINT_ACCURACY_SAMPLE = [
  { area: "AU-C Reports (AUD)", accuracy: 89 },
  { area: "ASC 606 Revenue (FAR)", accuracy: 84 },
  { area: "Entity Tax §351 (REG)", accuracy: 81 },
  { area: "SOC Controls (ISC)", accuracy: 76 },
  { area: "GASB Funds (FAR)", accuracy: 61 },
  { area: "ASC 842 Leases (FAR)", accuracy: 56 },
];

export interface EditableCpaPlanDefinition {
  tier: CpaPlanKey | CpaSectionPackKey;
  examTrack: "us-cpa";
  examLabel: "US CPA";
  dbSeriesId: number;
  seriesId: string;
  freeMockTestId: string;
  freeMockSetLabel: string;
  name: string;
  title: string;
  tagline: string;
  badgeText?: string;
  editablePriceInr: number;
  originalPriceInr: number;
  billingLabel: string;
  validityLabel: string;
  totalPapers: number;
  breakdown: CpaPlanCategoryCount[];
  aiCreditExplanation?: string;
  hasAiBuilder: boolean;
  features: string[];
  differencesHighlight: string[];
  sectionFocus?: "FAR" | "AUD" | "REG" | "BAR" | "ISC" | "TCP";
  isSectionPack?: boolean;
}

const mapCpaPlanSpec = (spec: CpaPlanSpec): EditableCpaPlanDefinition => ({
  tier: spec.key,
  examTrack: spec.examTrack,
  examLabel: spec.examLabel,
  dbSeriesId: spec.dbSeriesId,
  seriesId: spec.seriesId,
  freeMockTestId: spec.freeMockTestId,
  freeMockSetLabel: spec.freeMockSetLabel,
  name: spec.name,
  title: spec.title,
  tagline: spec.tagline,
  badgeText: spec.badgeText,
  editablePriceInr: spec.priceInr,
  originalPriceInr: spec.originalPriceInr,
  billingLabel: spec.billingLabel,
  validityLabel: spec.validityLabel,
  totalPapers: spec.totalPapers,
  breakdown: spec.breakdown,
  aiCreditExplanation: spec.aiCreditExplanation,
  hasAiBuilder: spec.hasAiBuilder,
  features: spec.features,
  differencesHighlight: spec.differencesHighlight,
  sectionFocus: spec.sectionFocus,
  isSectionPack: spec.isSectionPack,
});

export const EDITABLE_CPA_PLANS: EditableCpaPlanDefinition[] =
  ORDERED_CPA_PLANS.map(mapCpaPlanSpec);

export const EDITABLE_CPA_SECTION_PACKS: EditableCpaPlanDefinition[] =
  ORDERED_CPA_SECTION_PACKS.map(mapCpaPlanSpec);

export const CPA_FAQS = [
  {
    q: "Can I try a Free CPA Exam Readiness Assessment before buying?",
    a: "Yes! Our Free CPA Exam Readiness Diagnostic evaluates FAR, AUD, REG, and your chosen Discipline (BAR, ISC, or TCP) with zero login or payment required, giving you section-wise scores, your Weakest 10 Topics, Recommended Study Hours, and a personalized roadmap.",
  },
  {
    q: "Do these US CPA plans follow the latest AICPA CPA Evolution format (FAR, AUD, REG + BAR/ISC/TCP)?",
    a: "Yes. Every ExamBoost US CPA tier covers all 3 compulsory Core sections (FAR, AUD, REG) and lets you practice your selected Discipline track (BAR, ISC, or TCP) with the exact 50% MCQ / 50% Task-Based Simulation (TBS) scoring calibration.",
  },
  {
    q: "What is the difference between US CPA Basic (₹999), Premium (₹1,999), Elite (₹2,999), and Section Packs (₹399–₹499)?",
    a: "Basic (₹999 • 12 Months) gives 25 assessments + Free Diagnostic + PDF Progress Report. Premium (₹1,999 • 18 Months) gives 50 assessments + 30-Day Personalized Study Planner + Blueprint Heatmap + Smart Flashcards + Journal Entry & TBS Labs + Mistake Recovery. Elite (₹2,999 • 24 Months) gives 80 assessments + 20 AI Credits + Weak-Topic Remediation + Verified CPA AI Tutor. Only studying one section? Pick an individual FAR/AUD/REG Pack (₹499) or BAR/ISC/TCP Pack (₹399) for 6 months!",
  },
  {
    q: "What makes ExamBoost different from normal MCQ-only test series?",
    a: "ExamBoost includes a Prometric-style Exam Day Simulator with built-in Excel-formula Spreadsheet & Accounting Tape Calculator, Blueprint Heatmap (Green/Yellow/Red), 1d/3d/7d/14d Smart Revision Flashcards, 4-part Explain My Answer, Journal Entry Practice Lab, TBS Practice Lab, Mock vs Mock Comparison, and Downloadable Progress Report PDFs.",
  },
  {
    q: "Are ExamBoost Practice Certificates official AICPA certifications?",
    a: "No. All section-wise completion certificates and performance summaries are ExamBoost-issued practice achievements—not AICPA or NASBA licensing. Candidates must independently complete state board eligibility, NTS scheduling, and official Prometric exam registration.",
  },
];
