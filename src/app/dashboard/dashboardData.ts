export interface ExamData {
  id: string;
  name: string;
  shortName: string;
  category: string;
  badge: string;
  stats: {
    testsTaken: number;
    totalTests: number;
    avgScore: string;
    maxScore: number;
    currentAvgScore: number;
    accuracy: number;
    estimatedAir: string;
    percentile: number;
    streakDays: number;
    studyHoursThisWeek: number;
  };
  nextMock: {
    id: string;
    title: string;
    duration: string;
    questions: string;
    status: string;
    seriesId: string;
  };
  subjects: string[];
  series: {
    id: string;
    title: string;
    subtitle: string;
    progress: number;
    completedTests: number;
    totalTests: number;
    statusBadge: string;
    gradient: string;
    isPremium: boolean;
  }[];
  mockPapers: {
    id: string;
    title: string;
    testNumber: number;
    duration: string;
    questions: number;
    difficulty: "Easy" | "Moderate" | "Challenging" | "Advanced";
    status: "completed" | "in_progress" | "not_started";
    score?: number;
    maxScore: number;
    attempts: number;
    badge: string;
  }[];
  scoreTrend: {
    test: string;
    score: number;
    avgScore: number;
    topperScore: number;
  }[];
  subjectPerformance: {
    subject: string;
    accuracy: number;
    questionsAttempted: number;
    speedPerQSec: number;
    mastery: "Mastered" | "Proficient" | "Needs Practice";
  }[];
  topicStrengths: {
    topic: string;
    subject: string;
    mastery: number;
    status: "Strong" | "Average" | "Weak";
  }[];
  chapters: Record<string, {
    name: string;
    questionsCount: number;
    completedCount: number;
    difficulty: "Easy" | "Medium" | "Hard";
  }[]>;
  mistakes: {
    id: string;
    subject: string;
    topic: string;
    question: string;
    studentAnswer: string;
    correctAnswer: string;
    explanation: string;
    difficulty: "Easy" | "Medium" | "Hard";
    testTitle: string;
    date: string;
    type: "incorrect" | "marked_review";
  }[];
  purchases: {
    id: string;
    planName: string;
    exam: string;
    amount: string;
    purchaseDate: string;
    validTill: string;
    status: "Active" | "Expired";
    orderId: string;
    features: string[];
  }[];
}

export const EXAM_DATA: Record<string, ExamData> = {
  "JEE Main 2027": {
    id: "jee-main",
    name: "JEE Main 2027",
    shortName: "JEE Main",
    category: "Engineering Entrance",
    badge: "Target 2027",
    stats: {
      testsTaken: 3,
      totalTests: 8,
      avgScore: "196 / 300",
      maxScore: 300,
      currentAvgScore: 196,
      accuracy: 81.4,
      estimatedAir: "AIR 2,140",
      percentile: 98.7,
      streakDays: 14,
      studyHoursThisWeek: 26.5,
    },
    nextMock: {
      id: "mock-eng-1-test-4",
      title: "JEE Main Full Mock 04",
      duration: "180 Mins",
      questions: "75 Questions",
      status: "Ready to Attempt",
      seriesId: "mock-eng-1",
    },
    subjects: ["Physics", "Chemistry", "Mathematics"],
    series: [
      {
        id: "mock-eng-1",
        title: "Shikhar JEE Main 2027 Test Series",
        subtitle: "15 Full Length Tests + Detailed Solutions + AIR Rank",
        progress: 38,
        completedTests: 3,
        totalTests: 8,
        statusBadge: "Enrolled (Pro)",
        gradient: "from-[#0C2456] to-[#1A4594]",
        isPremium: true,
      },
      {
        id: "mock-eng-2",
        title: "Vijay IIT Advanced 2027 Master Series",
        subtitle: "35 Multi-Concept Papers with Comprehensive Analysis",
        progress: 10,
        completedTests: 2,
        totalTests: 20,
        statusBadge: "Enrolled",
        gradient: "from-[#16184A] to-[#2D3192]",
        isPremium: true,
      },
      {
        id: "mock-eng-pyq",
        title: "JEE Main 10-Year Chapterwise PYQs",
        subtitle: "Authentic NTA questions from 2018 to 2026",
        progress: 65,
        completedTests: 26,
        totalTests: 40,
        statusBadge: "Free Pack",
        gradient: "from-[#084A36] to-[#116A50]",
        isPremium: false,
      },
    ],
    mockPapers: [
      {
        id: "mock-eng-1-test-5",
        title: "JEE Main Full Mock 05 (High Yield)",
        testNumber: 5,
        duration: "180 Mins",
        questions: 75,
        difficulty: "Challenging",
        status: "not_started",
        maxScore: 300,
        attempts: 1240,
        badge: "Recommended",
      },
      {
        id: "mock-eng-1-test-4",
        title: "JEE Main Full Mock 04",
        testNumber: 4,
        duration: "180 Mins",
        questions: 75,
        difficulty: "Moderate",
        status: "not_started",
        maxScore: 300,
        attempts: 3820,
        badge: "Next Up",
      },
      {
        id: "mock-eng-1-test-3",
        title: "JEE Main Full Mock 03",
        testNumber: 3,
        duration: "180 Mins",
        questions: 75,
        difficulty: "Moderate",
        status: "completed",
        score: 194,
        maxScore: 300,
        attempts: 4120,
        badge: "AIR 2,650",
      },
      {
        id: "mock-eng-1-test-2",
        title: "JEE Main Full Mock 02",
        testNumber: 2,
        duration: "180 Mins",
        questions: 75,
        difficulty: "Moderate",
        status: "completed",
        score: 182,
        maxScore: 300,
        attempts: 4900,
        badge: "AIR 3,420",
      },
      {
        id: "mock-eng-1-test-1",
        title: "JEE Main Diagnostic Mock 01",
        testNumber: 1,
        duration: "180 Mins",
        questions: 75,
        difficulty: "Easy",
        status: "completed",
        score: 172,
        maxScore: 300,
        attempts: 5800,
        badge: "AIR 4,100",
      },
    ],
    scoreTrend: [
      { test: "Mock 1", score: 172, avgScore: 124, topperScore: 285 },
      { test: "Mock 2", score: 182, avgScore: 130, topperScore: 288 },
      { test: "Mock 3", score: 194, avgScore: 136, topperScore: 292 },
      { test: "Mock 4", score: 218, avgScore: 140, topperScore: 296 },
    ],
    subjectPerformance: [
      { subject: "Physics", accuracy: 85.2, questionsAttempted: 110, speedPerQSec: 72, mastery: "Mastered" },
      { subject: "Chemistry", accuracy: 88.6, questionsAttempted: 120, speedPerQSec: 54, mastery: "Mastered" },
      { subject: "Mathematics", accuracy: 70.4, questionsAttempted: 95, speedPerQSec: 96, mastery: "Needs Practice" },
    ],
    topicStrengths: [
      { topic: "Electrostatics & Current", subject: "Physics", mastery: 92, status: "Strong" },
      { topic: "Chemical Bonding & Periodic", subject: "Chemistry", mastery: 89, status: "Strong" },
      { topic: "Thermodynamics & Heat", subject: "Physics", mastery: 82, status: "Strong" },
      { topic: "Calculus (Definite Integrals)", subject: "Mathematics", mastery: 64, status: "Average" },
      { topic: "Rotational Mechanics", subject: "Physics", mastery: 52, status: "Weak" },
      { topic: "Coordinate Geometry (Conics)", subject: "Mathematics", mastery: 48, status: "Weak" },
    ],
    chapters: {
      Physics: [
        { name: "Motion in a Straight Line", questionsCount: 10, completedCount: 10, difficulty: "Easy" },
        { name: "Laws of Motion", questionsCount: 8, completedCount: 8, difficulty: "Medium" },
        { name: "Work, Energy and Power", questionsCount: 5, completedCount: 5, difficulty: "Medium" },
        { name: "System of Particles and Rotational Motion", questionsCount: 2, completedCount: 1, difficulty: "Hard" },
        { name: "Gravitation & Satellite Motion", questionsCount: 12, completedCount: 8, difficulty: "Easy" },
        { name: "Current Electricity & Circuits", questionsCount: 11, completedCount: 9, difficulty: "Medium" },
      ],
      Chemistry: [
        { name: "Atomic Structure & Quantum Numbers", questionsCount: 26, completedCount: 26, difficulty: "Easy" },
        { name: "Chemical Bonding & Molecular Structure", questionsCount: 42, completedCount: 40, difficulty: "Medium" },
        { name: "Thermodynamics & Energetics", questionsCount: 34, completedCount: 26, difficulty: "Medium" },
        { name: "Chemical & Ionic Equilibrium", questionsCount: 36, completedCount: 24, difficulty: "Hard" },
        { name: "Organic: General Organic Chemistry (GOC)", questionsCount: 45, completedCount: 42, difficulty: "Hard" },
        { name: "Coordination Compounds", questionsCount: 30, completedCount: 22, difficulty: "Medium" },
      ],
      Mathematics: [
        { name: "Sets, Relations & Functions", questionsCount: 28, completedCount: 28, difficulty: "Easy" },
        { name: "Matrices and Determinants", questionsCount: 32, completedCount: 30, difficulty: "Easy" },
        { name: "Limits, Continuity & Differentiability", questionsCount: 35, completedCount: 24, difficulty: "Medium" },
        { name: "Definite Integration & Area", questionsCount: 38, completedCount: 18, difficulty: "Hard" },
        { name: "Vectors and 3D Geometry", questionsCount: 36, completedCount: 26, difficulty: "Medium" },
        { name: "Conic Sections: Parabola, Ellipse, Hyperbola", questionsCount: 42, completedCount: 14, difficulty: "Hard" },
      ],
    },
    mistakes: [
      {
        id: "m-1",
        subject: "Mathematics",
        topic: "Definite Integration",
        question: "Evaluate the integral of (sin^2 x) / (1 + 2^x) dx from -pi to +pi.",
        studentAnswer: "pi / 4",
        correctAnswer: "pi / 2",
        explanation: "Using King's property: f(x) + f(a+b-x). Notice that (1 + 2^x) + (1 + 2^-x) eliminates the exponential term nicely, leaving integral of sin^2 x which evaluates to pi/2.",
        difficulty: "Hard",
        testTitle: "JEE Main Full Mock 04",
        date: "14 Oct 2026",
        type: "incorrect",
      },
      {
        id: "m-2",
        subject: "Physics",
        topic: "Rotational Dynamics",
        question: "A uniform disc rolls without slipping on a horizontal surface. What fraction of its total kinetic energy is rotational?",
        studentAnswer: "1 / 2",
        correctAnswer: "1 / 3",
        explanation: "K_trans = (1/2) M v^2, K_rot = (1/2) I w^2 = (1/4) M v^2. Total K = (3/4) M v^2. Ratio K_rot / K_total = (1/4)/(3/4) = 1/3.",
        difficulty: "Medium",
        testTitle: "JEE Main Full Mock 03",
        date: "11 Oct 2026",
        type: "incorrect",
      },
      {
        id: "m-3",
        subject: "Chemistry",
        topic: "Chemical Equilibrium",
        question: "For N2O4(g) <=> 2NO2(g), when total pressure is increased at constant temperature, the degree of dissociation alpha:",
        studentAnswer: "Increases",
        correctAnswer: "Decreases",
        explanation: "According to Le Chatelier's principle, increasing pressure shifts equilibrium towards side with fewer moles of gas (leftward), hence alpha decreases.",
        difficulty: "Easy",
        testTitle: "JEE Main Full Mock 04",
        date: "14 Oct 2026",
        type: "marked_review",
      },
    ],
    purchases: [
      {
        id: "pur-jee-1",
        planName: "ExamBoost Ultimate JEE 2027 Pro Pass",
        exam: "JEE Main & Advanced 2027",
        amount: "₹1,399",
        purchaseDate: "12 Aug 2026",
        validTill: "11 Aug 2027",
        status: "Active",
        orderId: "ORD_EB_94821",
        features: [
          "15 Full-length NTA Mock Tests with CBT interface",
          "AIR Rank & Forensic Question Analytics",
          "Unlimited AI Practice Generator Drills",
          "Direct WhatsApp Support & Mentor Doubt Sessions",
        ],
      },
    ],
  },

  "NEET UG 2027": {
    id: "neet-ug",
    name: "NEET UG 2027",
    shortName: "NEET UG",
    category: "Medical Entrance",
    badge: "Target 2027",
    stats: {
      testsTaken: 11,
      totalTests: 30,
      avgScore: "632 / 720",
      maxScore: 720,
      currentAvgScore: 632,
      accuracy: 86.8,
      estimatedAir: "AIR 1,480",
      percentile: 99.1,
      streakDays: 18,
      studyHoursThisWeek: 31.0,
    },
    nextMock: {
      id: "mock-med-1-test-1",
      title: "NEET UG Intensive Full Mock 06",
      duration: "200 Mins",
      questions: "200 Questions (Section A & B)",
      status: "Ready to Attempt",
      seriesId: "mock-med-1",
    },
    subjects: ["Biology (Botany & Zoology)", "Chemistry", "Physics"],
    series: [
      {
        id: "mock-med-1",
        title: "Sanjeevani NEET UG 2027 Grand Series",
        subtitle: "25 Complete 720-mark Mocks with NCERT Line-by-Line mapping",
        progress: 44,
        completedTests: 11,
        totalTests: 25,
        statusBadge: "Enrolled (Pro)",
        gradient: "from-[#084A36] to-[#0D7D5B]",
        isPremium: true,
      },
      {
        id: "mock-med-bio",
        title: "NCERT 360/360 Biology Rapid Drills",
        subtitle: "Every statement from Class 11 & 12 NCERT tested",
        progress: 75,
        completedTests: 18,
        totalTests: 24,
        statusBadge: "Active Pack",
        gradient: "from-[#105E44] to-[#148F68]",
        isPremium: false,
      },
    ],
    mockPapers: [
      {
        id: "mock-med-1-test-6",
        title: "NEET UG Full Mock 06 (NCERT Extracted)",
        testNumber: 6,
        duration: "200 Mins",
        questions: 200,
        difficulty: "Challenging",
        status: "not_started",
        maxScore: 720,
        attempts: 2150,
        badge: "Recommended",
      },
      {
        id: "mock-med-1-test-5",
        title: "NEET UG Full Mock 05",
        testNumber: 5,
        duration: "200 Mins",
        questions: 200,
        difficulty: "Moderate",
        status: "completed",
        score: 648,
        maxScore: 720,
        attempts: 4210,
        badge: "AIR 1,120",
      },
      {
        id: "mock-med-1-test-4",
        title: "NEET UG Full Mock 04",
        testNumber: 4,
        duration: "200 Mins",
        questions: 200,
        difficulty: "Moderate",
        status: "completed",
        score: 625,
        maxScore: 720,
        attempts: 5300,
        badge: "AIR 1,750",
      },
    ],
    scoreTrend: [
      { test: "Mock 1", score: 580, avgScore: 490, topperScore: 715 },
      { test: "Mock 2", score: 605, avgScore: 505, topperScore: 710 },
      { test: "Mock 3", score: 618, avgScore: 512, topperScore: 720 },
      { test: "Mock 4", score: 625, avgScore: 520, topperScore: 718 },
      { test: "Mock 5", score: 648, avgScore: 528, topperScore: 720 },
    ],
    subjectPerformance: [
      { subject: "Biology", accuracy: 94.2, questionsAttempted: 180, speedPerQSec: 38, mastery: "Mastered" },
      { subject: "Chemistry", accuracy: 84.5, questionsAttempted: 90, speedPerQSec: 62, mastery: "Mastered" },
      { subject: "Physics", accuracy: 74.0, questionsAttempted: 85, speedPerQSec: 88, mastery: "Proficient" },
    ],
    topicStrengths: [
      { topic: "Human Physiology", subject: "Biology", mastery: 96, status: "Strong" },
      { topic: "Genetics & Evolution", subject: "Biology", mastery: 94, status: "Strong" },
      { topic: "Organic Reactions & Mechanisms", subject: "Chemistry", mastery: 86, status: "Strong" },
      { topic: "Optics & Wave Motion", subject: "Physics", mastery: 72, status: "Average" },
      { topic: "Electromagnetism & Induction", subject: "Physics", mastery: 58, status: "Weak" },
    ],
    chapters: {
      "Biology (Botany & Zoology)": [
        { name: "The Living World & Biological Classification", questionsCount: 40, completedCount: 40, difficulty: "Easy" },
        { name: "Morphology & Anatomy of Flowering Plants", questionsCount: 50, completedCount: 48, difficulty: "Medium" },
        { name: "Cell: The Unit of Life & Cell Cycle", questionsCount: 45, completedCount: 45, difficulty: "Easy" },
        { name: "Plant Physiology (Photosynthesis, Respiration)", questionsCount: 60, completedCount: 52, difficulty: "Hard" },
        { name: "Human Physiology (Digestion to Locomotion)", questionsCount: 75, completedCount: 70, difficulty: "Medium" },
        { name: "Principles of Inheritance and Variation", questionsCount: 65, completedCount: 62, difficulty: "Hard" },
      ],
      Chemistry: [
        { name: "Solutions & Colligative Properties", questionsCount: 35, completedCount: 35, difficulty: "Medium" },
        { name: "Electrochemistry & Kinetics", questionsCount: 42, completedCount: 38, difficulty: "Medium" },
        { name: "p-Block & d-Block Elements", questionsCount: 40, completedCount: 36, difficulty: "Medium" },
        { name: "Aldehydes, Ketones & Carboxylic Acids", questionsCount: 48, completedCount: 44, difficulty: "Hard" },
      ],
      Physics: [
        { name: "Thermal Physics & Thermodynamics", questionsCount: 38, completedCount: 32, difficulty: "Medium" },
        { name: "Oscillations and Waves", questionsCount: 36, completedCount: 28, difficulty: "Medium" },
        { name: "Current Electricity & Magnetism", questionsCount: 45, completedCount: 34, difficulty: "Hard" },
        { name: "Ray & Wave Optics", questionsCount: 42, completedCount: 28, difficulty: "Hard" },
      ],
    },
    mistakes: [
      {
        id: "m-med-1",
        subject: "Physics",
        topic: "Current Electricity",
        question: "In a potentiometer experiment, balancing length with cell in secondary circuit is 240 cm. When shunted with 2 ohm resistor, balancing length becomes 120 cm. Internal resistance is:",
        studentAnswer: "1.0 ohm",
        correctAnswer: "2.0 ohm",
        explanation: "r = R * (L1/L2 - 1) = 2 * (240/120 - 1) = 2 * (2 - 1) = 2.0 ohm.",
        difficulty: "Medium",
        testTitle: "NEET UG Full Mock 05",
        date: "12 Oct 2026",
        type: "incorrect",
      },
    ],
    purchases: [
      {
        id: "pur-med-1",
        planName: "ExamBoost NEET 2027 Medical Pro Pass",
        exam: "NEET UG 2027",
        amount: "₹1,499",
        purchaseDate: "05 Sep 2026",
        validTill: "30 May 2027",
        status: "Active",
        orderId: "ORD_EB_98112",
        features: [
          "25 Complete 720-Mark NEET NTA CBT Mocks",
          "NCERT Line-by-Line Question Filter & Analysis",
          "State & All India Quota Rank Predictor",
        ],
      },
    ],
  },

  "UPSC CSE 2027": {
    id: "upsc-cse",
    name: "UPSC CSE 2027",
    shortName: "UPSC Civil Services",
    category: "Civil Services",
    badge: "Target 2027",
    stats: {
      testsTaken: 6,
      totalTests: 20,
      avgScore: "118 / 200",
      maxScore: 200,
      currentAvgScore: 118,
      accuracy: 74.2,
      estimatedAir: "Prelims Safe (+28 Cutoff)",
      percentile: 97.4,
      streakDays: 21,
      studyHoursThisWeek: 34.0,
    },
    nextMock: {
      id: "mock-upsc-1-test-4",
      title: "UPSC Prelims GS Paper 1 All India Mock 04",
      duration: "120 Mins",
      questions: "100 MCQs (Negative Marking 0.66)",
      status: "Ready to Attempt",
      seriesId: "mock-upsc-1",
    },
    subjects: ["Indian Polity & Governance", "Modern History & Art", "Economy & Development", "Environment & Geography", "CSAT Aptitude"],
    series: [
      {
        id: "mock-upsc-1",
        title: "Samarth UPSC Prelims 2027 GS Test Series",
        subtitle: "20 Comprehensive GS + 10 CSAT papers strictly on UPSC statement format",
        progress: 30,
        completedTests: 6,
        totalTests: 20,
        statusBadge: "Enrolled",
        gradient: "from-[#2A1B4E] to-[#4B2F89]",
        isPremium: true,
      },
    ],
    mockPapers: [
      {
        id: "mock-upsc-1-test-4",
        title: "UPSC Prelims GS All India Mock 04",
        testNumber: 4,
        duration: "120 Mins",
        questions: 100,
        difficulty: "Challenging",
        status: "not_started",
        maxScore: 200,
        attempts: 3200,
        badge: "Live Simulation",
      },
      {
        id: "mock-upsc-1-test-3",
        title: "UPSC Prelims GS Mock 03",
        testNumber: 3,
        duration: "120 Mins",
        questions: 100,
        difficulty: "Challenging",
        status: "completed",
        score: 124,
        maxScore: 200,
        attempts: 4100,
        badge: "Above Cutoff",
      },
    ],
    scoreTrend: [
      { test: "Mock 1", score: 98, avgScore: 78, topperScore: 154 },
      { test: "Mock 2", score: 112, avgScore: 84, topperScore: 158 },
      { test: "Mock 3", score: 124, avgScore: 88, topperScore: 162 },
    ],
    subjectPerformance: [
      { subject: "Indian Polity", accuracy: 88.0, questionsAttempted: 60, speedPerQSec: 65, mastery: "Mastered" },
      { subject: "Modern History", accuracy: 76.5, questionsAttempted: 55, speedPerQSec: 58, mastery: "Proficient" },
      { subject: "Economy", accuracy: 72.0, questionsAttempted: 50, speedPerQSec: 78, mastery: "Proficient" },
      { subject: "Environment", accuracy: 64.0, questionsAttempted: 45, speedPerQSec: 72, mastery: "Needs Practice" },
    ],
    topicStrengths: [
      { topic: "Constitutional Bodies & Amendments", subject: "Polity", mastery: 92, status: "Strong" },
      { topic: "Monetary Policy & Inflation", subject: "Economy", mastery: 84, status: "Strong" },
      { topic: "Biodiversity Hotspots & Ramsar", subject: "Environment", mastery: 58, status: "Weak" },
    ],
    chapters: {
      "Indian Polity & Governance": [
        { name: "Preamble & Fundamental Rights", questionsCount: 30, completedCount: 30, difficulty: "Medium" },
        { name: "Parliament & Union Executive", questionsCount: 40, completedCount: 38, difficulty: "Hard" },
        { name: "Judiciary & Judicial Review", questionsCount: 35, completedCount: 32, difficulty: "Medium" },
      ],
      "Economy & Development": [
        { name: "National Income & Banking System", questionsCount: 35, completedCount: 30, difficulty: "Medium" },
        { name: "Fiscal Policy, Tax Reforms & Budget", questionsCount: 40, completedCount: 35, difficulty: "Hard" },
      ],
      "Environment & Geography": [
        { name: "Biomes, Ecosystems & Conservation", questionsCount: 45, completedCount: 26, difficulty: "Hard" },
        { name: "Climate Change Conventions & Protocols", questionsCount: 35, completedCount: 20, difficulty: "Hard" },
      ],
      "CSAT Aptitude": [
        { name: "Reading Comprehension & Inference", questionsCount: 30, completedCount: 28, difficulty: "Medium" },
        { name: "Logical Reasoning & Analytical Ability", questionsCount: 35, completedCount: 32, difficulty: "Easy" },
      ],
    },
    mistakes: [
      {
        id: "m-u-1",
        subject: "Environment",
        topic: "Ramsar Sites",
        question: "Consider statements regarding Montreux Record under Ramsar Convention. Which is correct?",
        studentAnswer: "It is maintained by UNEP independently",
        correctAnswer: "It is a register of wetland sites where changes in ecological character have occurred or are likely to occur",
        explanation: "Montreux Record is maintained as part of Ramsar List under the Ramsar Convention.",
        difficulty: "Hard",
        testTitle: "UPSC Prelims GS Mock 03",
        date: "09 Oct 2026",
        type: "incorrect",
      },
    ],
    purchases: [
      {
        id: "pur-u-1",
        planName: "UPSC CSE 2027 GS + CSAT Pass",
        exam: "UPSC Civil Services 2027",
        amount: "₹2,199",
        purchaseDate: "01 Aug 2026",
        validTill: "31 July 2027",
        status: "Active",
        orderId: "ORD_EB_88301",
        features: [
          "20 GS Prelims Mocks with UPSC Statement Logic",
          "10 Full CSAT Qualifying Mock Papers",
          "Subject-wise Trend Analysis & Cutoff Forecast",
        ],
      },
    ],
  },

  "SSC CGL 2026-27": {
    id: "ssc-cgl",
    name: "SSC CGL 2026-27",
    shortName: "SSC CGL",
    category: "Staff Selection Commission",
    badge: "Target Tier 1 & 2",
    stats: {
      testsTaken: 9,
      totalTests: 35,
      avgScore: "162 / 200",
      maxScore: 200,
      currentAvgScore: 162,
      accuracy: 89.2,
      estimatedAir: "AIR 840 (Safe Tier 1)",
      percentile: 98.9,
      streakDays: 12,
      studyHoursThisWeek: 22.0,
    },
    nextMock: {
      id: "mock-ssc-1-test-5",
      title: "SSC CGL Tier-1 Speed Sprint Mock 05",
      duration: "60 Mins",
      questions: "100 MCQs (Speed Engine)",
      status: "Ready to Attempt",
      seriesId: "mock-ssc-1",
    },
    subjects: ["Quantitative Aptitude", "General Intelligence & Reasoning", "English Language", "General Awareness"],
    series: [
      {
        id: "mock-ssc-1",
        title: "Raftaar SSC CGL 2026-27 Tier 1 & 2 Series",
        subtitle: "35 High Speed CBT Mocks with TCS Pattern Question Bank",
        progress: 25,
        completedTests: 9,
        totalTests: 35,
        statusBadge: "Enrolled",
        gradient: "from-[#63280B] to-[#994715]",
        isPremium: true,
      },
    ],
    mockPapers: [
      {
        id: "mock-ssc-1-test-5",
        title: "SSC CGL Tier 1 Mock 05",
        testNumber: 5,
        duration: "60 Mins",
        questions: 100,
        difficulty: "Moderate",
        status: "not_started",
        maxScore: 200,
        attempts: 5800,
        badge: "TCS Pattern",
      },
      {
        id: "mock-ssc-1-test-4",
        title: "SSC CGL Tier 1 Mock 04",
        testNumber: 4,
        duration: "60 Mins",
        questions: 100,
        difficulty: "Moderate",
        status: "completed",
        score: 168,
        maxScore: 200,
        attempts: 7200,
        badge: "AIR 620",
      },
    ],
    scoreTrend: [
      { test: "Mock 1", score: 142, avgScore: 118, topperScore: 192 },
      { test: "Mock 2", score: 154, avgScore: 122, topperScore: 194 },
      { test: "Mock 3", score: 158, avgScore: 126, topperScore: 196 },
      { test: "Mock 4", score: 168, avgScore: 130, topperScore: 198 },
    ],
    subjectPerformance: [
      { subject: "Reasoning", accuracy: 96.0, questionsAttempted: 100, speedPerQSec: 28, mastery: "Mastered" },
      { subject: "English", accuracy: 90.0, questionsAttempted: 100, speedPerQSec: 24, mastery: "Mastered" },
      { subject: "Quant", accuracy: 84.0, questionsAttempted: 100, speedPerQSec: 52, mastery: "Proficient" },
      { subject: "General Awareness", accuracy: 68.0, questionsAttempted: 90, speedPerQSec: 20, mastery: "Needs Practice" },
    ],
    topicStrengths: [
      { topic: "Syllogism & Coding-Decoding", subject: "Reasoning", mastery: 98, status: "Strong" },
      { topic: "Arithmetic: Percentage & Ratio", subject: "Quant", mastery: 92, status: "Strong" },
      { topic: "Geometry & Mensuration", subject: "Quant", mastery: 62, status: "Weak" },
      { topic: "Ancient Indian Dynasties", subject: "GA", mastery: 55, status: "Weak" },
    ],
    chapters: {
      "Quantitative Aptitude": [
        { name: "Number Systems & Simplification", questionsCount: 40, completedCount: 40, difficulty: "Easy" },
        { name: "Percentage, Profit, Loss & Discount", questionsCount: 45, completedCount: 45, difficulty: "Medium" },
        { name: "Time, Speed, Distance & Work", questionsCount: 40, completedCount: 38, difficulty: "Medium" },
        { name: "Trigonometry & Heights/Distances", questionsCount: 35, completedCount: 28, difficulty: "Hard" },
      ],
      "General Intelligence & Reasoning": [
        { name: "Analogy, Classification & Series", questionsCount: 40, completedCount: 40, difficulty: "Easy" },
        { name: "Blood Relations & Direction Sense", questionsCount: 35, completedCount: 35, difficulty: "Easy" },
        { name: "Non-Verbal & Paper Folding", questionsCount: 30, completedCount: 30, difficulty: "Easy" },
      ],
      "English Language": [
        { name: "Spotting Errors & Sentence Improvement", questionsCount: 45, completedCount: 42, difficulty: "Medium" },
        { name: "Idioms, Phrases & One Word Substitution", questionsCount: 50, completedCount: 48, difficulty: "Easy" },
        { name: "Cloze Test & Reading Comprehension", questionsCount: 35, completedCount: 30, difficulty: "Medium" },
      ],
      "General Awareness": [
        { name: "Indian Constitution & Polity", questionsCount: 40, completedCount: 36, difficulty: "Medium" },
        { name: "General Science (Physics, Chem, Bio)", questionsCount: 45, completedCount: 35, difficulty: "Medium" },
        { name: "Static GK (Dance, Art, Awards, Sports)", questionsCount: 50, completedCount: 30, difficulty: "Hard" },
      ],
    },
    mistakes: [
      {
        id: "m-s-1",
        subject: "Quantitative Aptitude",
        topic: "Trigonometry",
        question: "If tan theta + cot theta = 2, then value of tan^7 theta + cot^7 theta is:",
        studentAnswer: "14",
        correctAnswer: "2",
        explanation: "tan theta + 1/tan theta = 2 => tan theta = 1. Therefore 1^7 + 1^7 = 2.",
        difficulty: "Easy",
        testTitle: "SSC CGL Tier 1 Mock 04",
        date: "13 Oct 2026",
        type: "incorrect",
      },
    ],
    purchases: [
      {
        id: "pur-s-1",
        planName: "SSC CGL 2026-27 All Tier Pass",
        exam: "SSC CGL 2026-27",
        amount: "₹899",
        purchaseDate: "10 Sep 2026",
        validTill: "31 Aug 2027",
        status: "Active",
        orderId: "ORD_EB_72109",
        features: [
          "35 Full Mock Tests with TCS Interface",
          "Sectional Speed Tests for Quant & Reasoning",
          "Instant All India Rank & Leaderboard",
        ],
      },
    ],
  },

  "Banking PO 2026-27": {
    id: "banking-po",
    name: "Banking PO 2026-27",
    shortName: "Banking PO",
    category: "Banking & Financial Services",
    badge: "IBPS & SBI PO",
    stats: {
      testsTaken: 8,
      totalTests: 30,
      avgScore: "74 / 100",
      maxScore: 100,
      currentAvgScore: 74,
      accuracy: 87.5,
      estimatedAir: "AIR 410 (Prelims Safe)",
      percentile: 98.4,
      streakDays: 16,
      studyHoursThisWeek: 25.0,
    },
    nextMock: {
      id: "mock-bank-1-test-4",
      title: "SBI PO Prelims High Level Mock 04",
      duration: "60 Mins",
      questions: "100 Questions (Sectional Timing)",
      status: "Ready to Attempt",
      seriesId: "mock-bank-1",
    },
    subjects: ["Quantitative Aptitude & DI", "Reasoning Ability & Puzzles", "English Language", "General & Banking Awareness"],
    series: [
      {
        id: "mock-bank-1",
        title: "Lakshya IBPS & SBI PO Prelims + Mains",
        subtitle: "30 Strict Sectional Timer Mocks with High-Level Puzzles & Caselets",
        progress: 27,
        completedTests: 8,
        totalTests: 30,
        statusBadge: "Enrolled",
        gradient: "from-[#0A3254] to-[#125A96]",
        isPremium: true,
      },
    ],
    mockPapers: [
      {
        id: "mock-bank-1-test-4",
        title: "SBI PO Prelims Full Mock 04",
        testNumber: 4,
        duration: "60 Mins",
        questions: 100,
        difficulty: "Challenging",
        status: "not_started",
        maxScore: 100,
        attempts: 4500,
        badge: "Sectional Timing",
      },
      {
        id: "mock-bank-1-test-3",
        title: "IBPS PO Prelims Mock 03",
        testNumber: 3,
        duration: "60 Mins",
        questions: 100,
        difficulty: "Moderate",
        status: "completed",
        score: 76,
        maxScore: 100,
        attempts: 6200,
        badge: "AIR 390",
      },
    ],
    scoreTrend: [
      { test: "Mock 1", score: 62, avgScore: 51, topperScore: 88 },
      { test: "Mock 2", score: 68, avgScore: 54, topperScore: 90 },
      { test: "Mock 3", score: 76, avgScore: 58, topperScore: 93 },
    ],
    subjectPerformance: [
      { subject: "English", accuracy: 91.0, questionsAttempted: 90, speedPerQSec: 32, mastery: "Mastered" },
      { subject: "Reasoning", accuracy: 88.0, questionsAttempted: 100, speedPerQSec: 42, mastery: "Mastered" },
      { subject: "Quant & DI", accuracy: 82.0, questionsAttempted: 85, speedPerQSec: 55, mastery: "Proficient" },
    ],
    topicStrengths: [
      { topic: "Syllogism & Inequalities", subject: "Reasoning", mastery: 95, status: "Strong" },
      { topic: "Data Interpretation (Pie & Tabular)", subject: "Quant", mastery: 85, status: "Strong" },
      { topic: "Floor & Flat Variable Puzzles", subject: "Reasoning", mastery: 60, status: "Weak" },
    ],
    chapters: {
      "Quantitative Aptitude & DI": [
        { name: "Simplification & Approximation", questionsCount: 40, completedCount: 40, difficulty: "Easy" },
        { name: "Missing & Wrong Number Series", questionsCount: 35, completedCount: 35, difficulty: "Medium" },
        { name: "Data Interpretation: Bar, Line & Pie", questionsCount: 45, completedCount: 40, difficulty: "Medium" },
        { name: "Caselet DI & Arithmetic DI", questionsCount: 35, completedCount: 22, difficulty: "Hard" },
      ],
      "Reasoning Ability & Puzzles": [
        { name: "Syllogisms (Only a Few Concepts)", questionsCount: 35, completedCount: 35, difficulty: "Medium" },
        { name: "Coding-Decoding & Machine Input-Output", questionsCount: 35, completedCount: 30, difficulty: "Hard" },
        { name: "Linear & Circular Seating Arrangement", questionsCount: 45, completedCount: 42, difficulty: "Medium" },
        { name: "Multi-Variable Floor & Box Puzzles", questionsCount: 50, completedCount: 30, difficulty: "Hard" },
      ],
      "English Language": [
        { name: "Reading Comprehension with Vocab", questionsCount: 40, completedCount: 38, difficulty: "Medium" },
        { name: "Error Detection & Phrase Replacement", questionsCount: 40, completedCount: 38, difficulty: "Easy" },
        { name: "Para Jumbles & Fillers", questionsCount: 35, completedCount: 32, difficulty: "Medium" },
      ],
      "General & Banking Awareness": [
        { name: "RBI Functions, Monetary Policy & Rates", questionsCount: 40, completedCount: 38, difficulty: "Medium" },
        { name: "Banking Terms, Basel Norms & NPA", questionsCount: 35, completedCount: 32, difficulty: "Medium" },
        { name: "Last 6 Months Current Affairs", questionsCount: 60, completedCount: 40, difficulty: "Hard" },
      ],
    },
    mistakes: [
      {
        id: "m-b-1",
        subject: "Reasoning",
        topic: "Syllogism",
        question: "Statements: Only a few pens are pencils. All pencils are erasers. Conclusion I: Some pens are not pencils. Conclusion II: All pens can be erasers.",
        studentAnswer: "Only I follows",
        correctAnswer: "Both I and II follow",
        explanation: "'Only a few A are B' means: Some A are B AND Some A are not B. Hence I definitely follows. Conclusion II is also a valid possibility without violating any statement.",
        difficulty: "Hard",
        testTitle: "IBPS PO Prelims Mock 03",
        date: "10 Oct 2026",
        type: "incorrect",
      },
    ],
    purchases: [
      {
        id: "pur-b-1",
        planName: "Banking Super Pro Pass 2026-27",
        exam: "IBPS / SBI PO & Clerk",
        amount: "₹999",
        purchaseDate: "15 Aug 2026",
        validTill: "14 Aug 2027",
        status: "Active",
        orderId: "ORD_EB_65412",
        features: [
          "30 Full Mocks with strict 20-min sectional timer",
          "Advanced Level Puzzles & Caselet DI master drills",
          "Banking Current Affairs Monthly Compilations",
        ],
      },
    ],
  },
};
