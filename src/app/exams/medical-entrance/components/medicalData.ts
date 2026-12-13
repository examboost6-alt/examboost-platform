import {
  ORDERED_MEDICAL_PLANS,
  type MedicalPlanCategoryCount,
  type MedicalPlanKey,
  type MedicalPlanSpec,
} from "@/lib/medicalPlans";

export interface MedicalCategoryItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  subjects: string;
  testAvailabilityLabel: string;
  patternNote: string;
  href: string;
  featured?: boolean;
}

export const MEDICAL_EXAM_CATEGORIES: MedicalCategoryItem[] = [
  {
    id: "neet-ug",
    code: "NTA • MBBS / BDS / AYUSH",
    name: "NEET UG (Class 11 & 12 NCERT)",
    subtitle:
      "Line-by-line NCERT chapter tests, part-syllabus blocks, 180-Q full mocks (720 marks) & actual NEET previous-year papers.",
    subjects: "Physics, Chemistry, Botany & Zoology",
    testAvailabilityLabel: "25 / 50 / 80 Papers • ₹699 Onwards",
    patternNote: "180 Compulsory Questions · 720 Marks (+4 / -1)",
    href: "/exams/medical-entrance#pricing-plans",
    featured: true,
  },
  {
    id: "neet-biology-booster",
    code: "NCERT Bio 360/360 Focus",
    name: "Statement & Assertion-Reason Mastery",
    subtitle:
      "Targeted NCERT Botany & Zoology drills featuring Statement-I/II verification, Match-the-Column & diagram labelling.",
    subjects: "Botany & Zoology + NCERT Exemplar",
    testAvailabilityLabel: "Included in NEET Plans + AI Builder",
    patternNote: "Botany (45 Qs) + Zoology (45 Qs) = 360 Marks",
    href: "/exams/medical-entrance#practice-system",
    featured: true,
  },
  {
    id: "aiims-nursing",
    code: "AIIMS CBT Track",
    name: "AIIMS B.Sc. Nursing",
    subtitle:
      "Fast-paced 120-minute CBT mock preparation covering PCB fundamentals and General Knowledge.",
    subjects: "Physics, Chemistry, Biology & GK",
    testAvailabilityLabel: "Nursing Entrance Hub",
    patternNote: "100 Questions • Objective CBT Format",
    href: "/exams/medical-entrance/aiims-nursing",
  },
  {
    id: "jipmer",
    code: "Clinical Entrance",
    name: "JIPMER Allied Medical",
    subtitle:
      "High-speed NCERT statement precision and conceptual science drills tailored for allied medical seats.",
    subjects: "Biology, Chemistry, Physics & English",
    testAvailabilityLabel: "Allied Medical Track",
    patternNote: "NEET Core + Verbal Speed Drills",
    href: "/exams/medical-entrance/jipmer",
  },
  {
    id: "afmc",
    code: "Armed Forces Medical",
    name: "AFMC Pune Screening",
    subtitle:
      "Combines 640+ NEET score targeting with ToELR English, logical comprehension & screening readiness.",
    subjects: "NEET UG + ToELR & Logic",
    testAvailabilityLabel: "NEET + ToELR Guide",
    patternNote: "NEET Merit + ToELR CBT Screening",
    href: "/exams/medical-entrance/afmc",
  },
];

export interface PracticeSystemCard {
  id: string;
  title: string;
  description: string;
  meta: string;
  cbtTargetMode: "mcq" | "statement";
}

export const PRACTICE_SYSTEM_CARDS: PracticeSystemCard[] = [
  {
    id: "chapter-wise",
    title: "NCERT Chapter-wise Drills",
    description:
      "Isolate individual Class 11 & 12 chapters across Botany, Zoology, Physics, and Chemistry to lock in 100% NCERT clarity.",
    meta: "Focused Chapter Mastery",
    cbtTargetMode: "mcq",
  },
  {
    id: "subject-wise",
    title: "PCB & Biology Section Tests",
    description:
      "Calibrate speed across 45-Q Physics, Chemistry, Botany, and Zoology blocks to finish Biology cleanly inside 45 minutes.",
    meta: "Phy • Chem • Bot • Zoo",
    cbtTargetMode: "mcq",
  },
  {
    id: "full-syllabus",
    title: "Full 180-Q NEET Simulations",
    description:
      "Complete 180-minute, 720-mark NTA NEET pattern mock papers covering all 4 subjects with realistic +4 / -1 negative marking.",
    meta: "Full 720-Mark Mocks",
    cbtTargetMode: "mcq",
  },
  {
    id: "statement-ar",
    title: "Statement & Assertion-Reason",
    description:
      "Dedicated drills for NTA's multi-statement (Statement I & II), Assertion-Reason, and Match-the-Column traps in Biology & Inorganic Chem.",
    meta: "Zero Negative-Mark Traps",
    cbtTargetMode: "statement",
  },
  {
    id: "pyqs",
    title: "Actual NEET Previous Papers",
    description:
      "Solve authentic past-year NEET UG papers inside our timed test interface with NCERT line references in solutions.",
    meta: "Official Past Papers",
    cbtTargetMode: "mcq",
  },
  {
    id: "difficulty-wise",
    title: "Weak-Topic Revision Builder",
    description:
      "Step cleanly from direct NCERT recall to high-yield tricky numericals and weak-chapter revision tests.",
    meta: "NCERT • Moderate • Ranker",
    cbtTargetMode: "statement",
  },
];

export interface MedicalCbtQuestionItem {
  id: number;
  subject: "Botany" | "Zoology" | "Physics" | "Chemistry";
  type: "MCQ" | "Statement I & II";
  chapter: string;
  marks: string;
  stem: string;
  options: { id: string; text: string }[];
}

export const MEDICAL_CBT_PREVIEW_QUESTIONS: MedicalCbtQuestionItem[] = [
  {
    id: 1,
    subject: "Botany",
    type: "Statement I & II",
    chapter: "Molecular Basis of Inheritance (NCERT XII)",
    marks: "+4 / -1",
    stem: "Statement I: In the lac operon, allolactose binds to the repressor protein and inactivates it. Statement II: RNA polymerase synthesises structural gene mRNA only when the operator site is free.",
    options: [
      { id: "A", text: "Both Statement I and Statement II are correct" },
      { id: "B", text: "Both Statement I and Statement II are incorrect" },
      { id: "C", text: "Statement I is correct but Statement II is incorrect" },
      { id: "D", text: "Statement I is incorrect but Statement II is correct" },
    ],
  },
  {
    id: 2,
    subject: "Zoology",
    type: "MCQ",
    chapter: "Human Health & Disease (NCERT XII)",
    marks: "+4 / -1",
    stem: "Which type of immunoglobulins are abundant in yellowish fluid colostrum secreted during the initial days of lactation, providing passive immunity to the newborn?",
    options: [
      { id: "A", text: "IgA antibodies" },
      { id: "B", text: "IgE antibodies" },
      { id: "C", text: "IgM antibodies" },
      { id: "D", text: "IgG antibodies" },
    ],
  },
  {
    id: 3,
    subject: "Chemistry",
    type: "Statement I & II",
    chapter: "Ionic Equilibrium (NCERT XI)",
    marks: "+4 / -1",
    stem: "Statement I: On adding NH₄Cl to an aqueous NH₄OH solution, the degree of dissociation of NH₄OH decreases due to the common ion effect. Statement II: The pH of the resulting buffer solution decreases.",
    options: [
      { id: "A", text: "Both Statement I and Statement II are correct" },
      { id: "B", text: "Statement I is correct but Statement II is incorrect" },
      { id: "C", text: "Statement I is incorrect but Statement II is correct" },
      { id: "D", text: "Both Statement I and Statement II are incorrect" },
    ],
  },
  {
    id: 4,
    subject: "Physics",
    type: "MCQ",
    chapter: "Atoms & Nuclei (NCERT XII)",
    marks: "+4 / -1",
    stem: "In a hydrogen atom, an electron transitions from n = 3 to n = 1. What is the ratio of wavelength of the emitted photon to the Rydberg constant reciprocal (1/R)?",
    options: [
      { id: "A", text: "9 / 8" },
      { id: "B", text: "8 / 9" },
      { id: "C", text: "36 / 5" },
      { id: "D", text: "4 / 3" },
    ],
  },
];

export interface ExplanationStep {
  label: string;
  explanation: string;
  equation: string;
}

export interface MedicalExplanationReviewItem {
  id: string;
  subject: "Botany" | "Zoology" | "Chemistry" | "Physics";
  questionCode: string;
  chapter: string;
  difficulty: "NCERT Line" | "Conceptual";
  timeSpent: string;
  questionStem: string;
  options: { id: string; text: string }[];
  selectedOption: string;
  correctOption: string;
  whySelectedIncorrect: string;
  whyCorrectIsRight: string;
  steps: ExplanationStep[];
  formulaTitle: string;
  formulaExpression: string;
  formulaNote: string;
  recommendedChapter: string;
  similarQuestionPrompt: string;
}

export const MEDICAL_EXPLANATION_REVIEW_ITEMS: MedicalExplanationReviewItem[] = [
  {
    id: "bot-lac",
    subject: "Botany",
    questionCode: "BOT • Q94",
    chapter: "Molecular Basis of Inheritance",
    difficulty: "NCERT Line",
    timeSpent: "0m 38s",
    questionStem:
      "Statement I: In the lac operon, the inducer binds to the repressor protein. Statement II: Repressor of lac operon is synthesised only when lactose is present.",
    options: [
      { id: "A", text: "Statement I is correct, Statement II is incorrect" },
      { id: "B", text: "Both Statement I and Statement II are correct" },
      { id: "C", text: "Both Statement I and Statement II are incorrect" },
      { id: "D", text: "Statement I is incorrect, Statement II is correct" },
    ],
    selectedOption: "B",
    correctOption: "A",
    whySelectedIncorrect:
      "Choosing (B) misses the word 'only' in Statement II — NCERT Class 12 Ch. 6 states the i-gene synthesises the repressor protein constitutively (all the time), regardless of lactose.",
    whyCorrectIsRight:
      "Lactose/allolactose acts as the inducer that inactivates the constitutively produced repressor, allowing RNA polymerase to transcribe z, y, and a genes.",
    steps: [
      {
        label: "Verify i-Gene Expression (NCERT Ch. 6)",
        explanation:
          "The regulator gene (i-gene) is constitutively expressed and keeps producing repressor mRNA & protein continuously.",
        equation: "i-gene  ⇒  Continuous repressor synthesis",
      },
      {
        label: "Verify Role of Inducer (Allolactose)",
        explanation:
          "When lactose enters the cell, it binds to the repressor protein, changing its conformation so it cannot bind the operator.",
        equation: "Repressor + Inducer  ⇒  Inactive Complex  ⇒  Operon ON",
      },
      {
        label: "Evaluate Statement II Word Trap",
        explanation:
          "Because repressor forms even in the absence of lactose, 'only when lactose is present' makes Statement II false.",
        equation: "Statement I = True  |  Statement II = False  ⇒  Option (A)",
      },
    ],
    formulaTitle: "NCERT Operon Rule",
    formulaExpression:
      "Negative Regulation: Active Repressor stops transcription; Inducer removes the block.",
    formulaNote:
      "Watch for absolute words like 'only', 'never', or 'always' in NEET Statement I & II Biology questions.",
    recommendedChapter: "Molecular Basis of Inheritance (NCERT Class 12)",
    similarQuestionPrompt:
      "Practice 5 NCERT Statement I/II trap drills on Lac Operon & Transcription.",
  },
  {
    id: "zoo-ecg",
    subject: "Zoology",
    questionCode: "ZOO • Q142",
    chapter: "Body Fluids & Circulation",
    difficulty: "NCERT Line",
    timeSpent: "0m 41s",
    questionStem:
      "In a standard Electrocardiogram (ECG), which wave marks the beginning of ventricular systole via ventricular depolarisation?",
    options: [
      { id: "A", text: "P-wave" },
      { id: "B", text: "QRS complex" },
      { id: "C", text: "T-wave" },
      { id: "D", text: "End of T-wave" },
    ],
    selectedOption: "A",
    correctOption: "B",
    whySelectedIncorrect:
      "The P-wave represents electrical excitation (depolarisation) of the atria, leading to atrial contraction—not ventricular systole.",
    whyCorrectIsRight:
      "The QRS complex represents depolarisation of the ventricles, which initiates ventricular contraction (systole) immediately after the Q spike.",
    steps: [
      {
        label: "Decode P-wave",
        explanation: "Depolarisation of both atria; triggers atrial systole.",
        equation: "P-wave  =  Atrial Depolarisation",
      },
      {
        label: "Decode QRS Complex",
        explanation: "Depolarisation of ventricles; contraction begins shortly after Q.",
        equation: "QRS Complex  =  Ventricular Depolarisation (Start of Systole)",
      },
      {
        label: "Decode T-wave",
        explanation: "Return of ventricles from excited to normal state (repolarisation).",
        equation: "T-wave End  =  End of Ventricular Systole",
      },
    ],
    formulaTitle: "NCERT ECG Wave Mapping",
    formulaExpression:
      "P (Atria+) → QRS (Ventricles+ / Systole Start) → T (Ventricles− / Systole End)",
    formulaNote:
      "Counting the number of QRS complexes in a given time period gives a person's heart beat rate.",
    recommendedChapter: "Body Fluids & Circulation (NCERT Class 11)",
    similarQuestionPrompt:
      "Practice 6 diagram & clinical ECG / Cardiac Cycle NCERT questions.",
  },
  {
    id: "phy-atom",
    subject: "Physics",
    questionCode: "PHY • Q31",
    chapter: "Atoms & Nuclei",
    difficulty: "Conceptual",
    timeSpent: "1m 12s",
    questionStem:
      "An electron in a hydrogen atom jumps from n = 3 to n = 1. Express the emitted photon wavelength λ in terms of Rydberg constant R.",
    options: [
      { id: "A", text: "9 / (8R)" },
      { id: "B", text: "8 / (9R)" },
      { id: "C", text: "36 / (5R)" },
      { id: "D", text: "4 / (3R)" },
    ],
    selectedOption: "B",
    correctOption: "A",
    whySelectedIncorrect:
      "8/(9R) is the value of 1/λ multiplied incorrectly without taking the final reciprocal for wavelength λ.",
    whyCorrectIsRight:
      "Using 1/λ = R (1/1² − 1/3²) = 8R/9, inverting gives λ = 9/(8R) directly inside 30 seconds.",
    steps: [
      {
        label: "Apply Rydberg Wavelength Formula",
        explanation:
          "For Lyman series transition to n₁ = 1 from n₂ = 3:",
        equation: "1/λ = R · (1/1² − 1/3²) = R · (1 − 1/9)",
      },
      {
        label: "Invert to Get λ (Avoid Reciprocal Trap)",
        explanation:
          "Simplify the fraction first, then invert cleanly.",
        equation: "1/λ = 8R/9   ⇒   λ = 9 / (8R)",
      },
    ],
    formulaTitle: "Hydrogen Spectral Transition Shortcut",
    formulaExpression: "λ = [ n₁² · n₂² ] / [ R · (n₂² − n₁²) ]",
    formulaNote:
      "Double-check whether the question asks for wavelength λ or wave number (1/λ) before marking your option.",
    recommendedChapter: "Atoms & Nuclei (NCERT Class 12)",
    similarQuestionPrompt:
      "Practice 5 fast-calculation NEET Modern Physics transition numericals.",
  },
];

export const AI_BUILDER_CHAPTERS: Record<
  "Botany" | "Zoology" | "Chemistry" | "Physics",
  { name: string; tag?: "weak" | "incorrect" }[]
> = {
  Botany: [
    { name: "Molecular Basis of Inheritance", tag: "weak" },
    { name: "Principles of Inheritance & Variation", tag: "incorrect" },
    { name: "Photosynthesis in Higher Plants" },
    { name: "Cell Cycle & Cell Division" },
    { name: "Sexual Reproduction in Flowering Plants", tag: "weak" },
    { name: "Plant Growth & Regulators", tag: "incorrect" },
    { name: "Biological Classification" },
    { name: "Ecosystem & Biodiversity" },
  ],
  Zoology: [
    { name: "Human Reproduction", tag: "weak" },
    { name: "Biotechnology: Principles & Processes", tag: "incorrect" },
    { name: "Body Fluids & Circulation" },
    { name: "Neural Control & Coordination" },
    { name: "Human Health & Disease", tag: "weak" },
    { name: "Breathing & Exchange of Gases", tag: "incorrect" },
    { name: "Biomolecules & Enzymes" },
    { name: "Animal Kingdom Phyla" },
  ],
  Chemistry: [
    { name: "Chemical & Ionic Equilibrium", tag: "weak" },
    { name: "Electrochemistry & Nernst Eq.", tag: "incorrect" },
    { name: "Coordination Compounds" },
    { name: "Chemical Kinetics" },
    { name: "General Organic Chemistry", tag: "weak" },
    { name: "Aldehydes, Ketones & Acids", tag: "incorrect" },
    { name: "p- & d-/f-Block Elements" },
    { name: "Chemical Bonding & MOT" },
  ],
  Physics: [
    { name: "Electrostatics & Capacitance", tag: "weak" },
    { name: "Current Electricity & Circuits", tag: "incorrect" },
    { name: "Ray & Wave Optics" },
    { name: "Semiconductor Electronics" },
    { name: "Rotational Motion", tag: "weak" },
    { name: "Magnetic Effects & EMI", tag: "incorrect" },
    { name: "Thermodynamics & KTG" },
    { name: "Atoms, Nuclei & Dual Nature" },
  ],
};

export interface AnalyticsTestSnapshot {
  id: string;
  label: string;
  score: number;
  maxScore: number;
  accuracy: number;
  avgTimeSec: number;
  correct: number;
  incorrect: number;
  skipped: number;
  biologyScore: number;
  chemistryScore: number;
  physicsScore: number;
}

export const ANALYTICS_SNAPSHOTS: AnalyticsTestSnapshot[] = [
  {
    id: "mock-1",
    label: "Mock 01",
    score: 512,
    maxScore: 720,
    accuracy: 78.4,
    avgTimeSec: 59,
    correct: 133,
    incorrect: 20,
    skipped: 27,
    biologyScore: 295,
    chemistryScore: 118,
    physicsScore: 99,
  },
  {
    id: "mock-2",
    label: "Mock 02",
    score: 548,
    maxScore: 720,
    accuracy: 81.2,
    avgTimeSec: 57,
    correct: 141,
    incorrect: 16,
    skipped: 23,
    biologyScore: 312,
    chemistryScore: 126,
    physicsScore: 110,
  },
  {
    id: "mock-3",
    label: "Mock 03",
    score: 582,
    maxScore: 720,
    accuracy: 84.0,
    avgTimeSec: 56,
    correct: 149,
    incorrect: 14,
    skipped: 17,
    biologyScore: 324,
    chemistryScore: 136,
    physicsScore: 122,
  },
  {
    id: "mock-4",
    label: "Mock 04",
    score: 615,
    maxScore: 720,
    accuracy: 86.5,
    avgTimeSec: 54,
    correct: 157,
    incorrect: 13,
    skipped: 10,
    biologyScore: 334,
    chemistryScore: 145,
    physicsScore: 136,
  },
  {
    id: "mock-5",
    label: "Mock 05",
    score: 638,
    maxScore: 720,
    accuracy: 89.2,
    avgTimeSec: 52,
    correct: 162,
    incorrect: 10,
    skipped: 8,
    biologyScore: 342,
    chemistryScore: 151,
    physicsScore: 145,
  },
  {
    id: "mock-6",
    label: "Mock 06",
    score: 662,
    maxScore: 720,
    accuracy: 91.8,
    avgTimeSec: 50,
    correct: 168,
    incorrect: 10,
    skipped: 2,
    biologyScore: 350,
    chemistryScore: 158,
    physicsScore: 154,
  },
];

export const CHAPTER_ACCURACY_SAMPLE = [
  { chapter: "Human Reproduction (Zoo)", subject: "Zoology", accuracy: 92 },
  { chapter: "Molecular Inheritance (Bot)", subject: "Botany", accuracy: 88 },
  { chapter: "Coordination Comp. (Chem)", subject: "Chemistry", accuracy: 84 },
  { chapter: "Ionic Equilibrium (Chem)", subject: "Chemistry", accuracy: 61 },
  { chapter: "Electrostatics (Phy)", subject: "Physics", accuracy: 58 },
  { chapter: "Rotational Motion (Phy)", subject: "Physics", accuracy: 52 },
];

export interface EditableMedicalPlanDefinition {
  tier: MedicalPlanKey;
  examTrack: "neet-ug";
  examLabel: "NEET UG";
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
  editableTestQuantity: string;
  unitLabel: string;
  totalPapers: number;
  breakdown: MedicalPlanCategoryCount[];
  differencesHighlight: string[];
  aiCreditsNote: string;
  aiCreditExplanation?: string;
  hasAiBuilder: boolean;
  features: string[];
}

const mapMedicalPlanSpec = (
  spec: MedicalPlanSpec
): EditableMedicalPlanDefinition => ({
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
  editableTestQuantity: spec.headlineCountText,
  unitLabel: spec.unitLabel,
  totalPapers: spec.totalPapers,
  breakdown: spec.breakdown,
  differencesHighlight: spec.differencesHighlight,
  aiCreditsNote: spec.hasAiBuilder
    ? "20 AI custom test credits (1 credit = 1 custom test paper)"
    : "Curated static NCERT & actual PYQ test bank",
  aiCreditExplanation: spec.aiCreditExplanation,
  hasAiBuilder: spec.hasAiBuilder,
  features: spec.features,
});

export const EDITABLE_MEDICAL_PLANS: EditableMedicalPlanDefinition[] =
  ORDERED_MEDICAL_PLANS.map(mapMedicalPlanSpec);

export const MEDICAL_FAQS = [
  {
    q: "What is the difference between NEET UG Basic (₹699), Premium (₹1,199), and Elite (₹1,799)?",
    a: "All three plans are one-time purchases valid till the NEET UG 2027 exam cycle. Basic (₹699) includes 25 papers (10 Chapter + 5 Part + 5 Full 180Q Mocks + 5 Actual PYQs) with standard NCERT explanations. Premium (₹1,199) doubles the bank to 50 papers and unlocks step-by-step NCERT solutions, Statement/Assertion-Reason analysis, Mistake Notebook, and speed analytics. Elite (₹1,799) gives 80 papers (45 Chapter + 15 Part + 15 Full Mocks + 5 PYQs) plus the AI Custom NCERT Test Builder with 20 AI custom test credits.",
  },
  {
    q: "Do mock tests follow the latest 180-question NEET UG pattern and NCERT syllabus?",
    a: "Yes. Full-length NEET UG mocks follow the latest NTA 180 compulsory question pattern (45 Physics + 45 Chemistry + 45 Botany + 45 Zoology = 720 Marks, +4 / -1 marking, 180 minutes), calibrated strictly to Class 11 & 12 NCERT.",
  },
  {
    q: "Are Statement-I/II and Assertion-Reason biology questions included?",
    a: "Yes. Every NEET plan covers Statement-I/II verification, Assertion-Reason causal pairs, Match-the-Column enzyme/trait matrices, and NCERT diagram questions across Botany and Zoology.",
  },
  {
    q: "Are Previous Year Papers (PYQs) actual past NEET UG papers?",
    a: "Yes. Every tier includes 5 authentic actual NEET UG previous-year question papers (not AI-generated mocks) presented inside our timed test interface with NCERT-referenced explanations.",
  },
  {
    q: "How do the 20 AI custom test credits work in NEET UG Elite?",
    a: "NEET UG Elite includes 20 AI custom test credits. 1 AI credit generates 1 complete custom NCERT practice test where you pick any combination of Botany, Zoology, Physics, or Chemistry chapters, question count, and framing focus.",
  },
  {
    q: "Does ExamBoost include video lectures or recorded biology classes?",
    a: "No. ExamBoost is exclusively an online mock test, PYQ, Mistake Notebook, and performance analytics platform—built 100% around active NCERT question solving and score diagnostics.",
  },
];
