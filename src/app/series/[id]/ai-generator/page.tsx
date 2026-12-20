"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  ChevronLeft, Sparkles, BookOpen, Layers,
  ListChecks, Target, BrainCircuit, Activity, CheckCircle2,
  AlertCircle, Moon, Sun, PlayCircle, LayoutDashboard,
  Trophy, TrendingUp, BookmarkCheck, CreditCard, Settings,
  HelpCircle, Menu, X
} from 'lucide-react';
import { 
  getStreamQuestionDatabase, 
  generateQuestionsForChapters, 
  getRandomQuestions,
  type Question 
} from '@/lib/simpleQuestionGenerator';

import { getSupabaseClient } from '@/lib/supabaseClient';

const MOCK_DB: any = {
  'mock-eng-main-basic': { exam: 'Engineering', title: 'JEE Main Basic', workspaceKey: 'jee-main' },
  'mock-eng-main-premium': { exam: 'Engineering', title: 'JEE Main Premium', workspaceKey: 'jee-main' },
  'mock-eng-main-elite': { exam: 'Engineering', title: 'JEE Main Elite', workspaceKey: 'jee-main' },
  'mock-eng-adv-basic': { exam: 'Engineering', title: 'JEE Advanced Basic', workspaceKey: 'jee-advanced' },
  'mock-eng-adv-premium': { exam: 'Engineering', title: 'JEE Advanced Premium', workspaceKey: 'jee-advanced' },
  'mock-eng-adv-elite': { exam: 'Engineering', title: 'JEE Advanced Elite', workspaceKey: 'jee-advanced' },
  '65': { exam: 'Engineering', title: 'JEE Main Basic', workspaceKey: 'jee-main' },
  '61': { exam: 'Engineering', title: 'JEE Main Premium', workspaceKey: 'jee-main' },
  '62': { exam: 'Engineering', title: 'JEE Main Elite', workspaceKey: 'jee-main' },
  '66': { exam: 'Engineering', title: 'JEE Advanced Basic', workspaceKey: 'jee-advanced' },
  '63': { exam: 'Engineering', title: 'JEE Advanced Premium', workspaceKey: 'jee-advanced' },
  '64': { exam: 'Engineering', title: 'JEE Advanced Elite', workspaceKey: 'jee-advanced' },
  'mock-eng-1': { exam: 'Engineering', title: 'JEE Main Elite', workspaceKey: 'jee-main' },
  'mock-eng-2': { exam: 'Engineering', title: 'JEE Advanced Elite', workspaceKey: 'jee-advanced' },
  'mock-med-neet-basic': { exam: 'Medical', title: 'NEET UG Basic', workspaceKey: 'neet' },
  'mock-med-neet-premium': { exam: 'Medical', title: 'NEET UG Premium', workspaceKey: 'neet' },
  'mock-med-neet-elite': { exam: 'Medical', title: 'NEET UG Elite', workspaceKey: 'neet' },
  '67': { exam: 'Medical', title: 'NEET UG Basic', workspaceKey: 'neet' },
  '68': { exam: 'Medical', title: 'NEET UG Premium', workspaceKey: 'neet' },
  '69': { exam: 'Medical', title: 'NEET UG Elite', workspaceKey: 'neet' },
  'mock-med-1': { exam: 'Medical', title: 'NEET UG Elite', workspaceKey: 'neet' },
  'mock-cpa-basic': { exam: 'US CPA', title: 'US CPA Basic', workspaceKey: 'finance-accounting' },
  'mock-cpa-premium': { exam: 'US CPA', title: 'US CPA Premium', workspaceKey: 'finance-accounting' },
  'mock-cpa-elite': { exam: 'US CPA', title: 'US CPA Elite', workspaceKey: 'finance-accounting' },
  '70': { exam: 'US CPA', title: 'US CPA Basic', workspaceKey: 'finance-accounting' },
  '55': { exam: 'US CPA', title: 'US CPA Premium', workspaceKey: 'finance-accounting' },
  '56': { exam: 'US CPA', title: 'US CPA Elite', workspaceKey: 'finance-accounting' }
};

const BOOKS = {
  'NCERT': { name: 'NCERT', priority: 1, available: true },
  'AICPA': { name: 'AICPA Blueprints & Becker Standard', priority: 1, available: true }
};

const SYLLABUS: any = {
  Engineering: [
    { subject: 'Physics', color: 'blue', chapters: [
        { name: 'Physical World & Measurement', class: '11th', books: ['NCERT'] }, { name: 'Kinematics', class: '11th', books: ['NCERT'] }, { name: 'Laws of Motion', class: '11th', books: ['NCERT'] }, { name: 'Work, Energy & Power', class: '11th', books: ['NCERT'] }, { name: 'Rotational Motion', class: '11th', books: ['NCERT'] }, { name: 'Gravitation', class: '11th', books: ['NCERT'] }, { name: 'Properties of Solids & Liquids', class: '11th', books: ['NCERT'] }, { name: 'Thermodynamics', class: '11th', books: ['NCERT'] }, { name: 'Kinetic Theory of Gases', class: '11th', books: ['NCERT'] }, { name: 'Oscillations & Waves', class: '11th', books: ['NCERT'] },
        { name: 'Electric Charges and Fields', class: '12th', books: ['NCERT'] }, { name: 'Electrostatic Potential and Capacitance', class: '12th', books: ['NCERT'] }, { name: 'Current Electricity', class: '12th', books: ['NCERT'] }, { name: 'Moving Charges and Magnetism', class: '12th', books: ['NCERT'] }, { name: 'Magnetism and Matter', class: '12th', books: ['NCERT'] }, { name: 'Electromagnetic Induction', class: '12th', books: ['NCERT'] }, { name: 'Alternating Current', class: '12th', books: ['NCERT'] }, { name: 'Electromagnetic Waves', class: '12th', books: ['NCERT'] }, { name: 'Ray Optics and Optical Instruments', class: '12th', books: ['NCERT'] }, { name: 'Wave Optics', class: '12th', books: ['NCERT'] }, { name: 'Dual Nature of Radiation and Matter', class: '12th', books: ['NCERT'] }, { name: 'Atoms', class: '12th', books: ['NCERT'] }, { name: 'Nuclei', class: '12th', books: ['NCERT'] }, { name: 'Semiconductor Electronics: Materials, Devices and Simple Circuits', class: '12th', books: ['NCERT'] }
    ] },
    { subject: 'Chemistry', color: 'orange', chapters: [
        { name: 'Some Basic Concepts of Chemistry', class: '11th', books: ['NCERT'] }, { name: 'Structure of Atom', class: '11th', books: ['NCERT'] }, { name: 'Periodic Table & Periodicity', class: '11th', books: ['NCERT'] }, { name: 'Chemical Bonding', class: '11th', books: ['NCERT'] }, { name: 'Thermodynamics', class: '11th', books: ['NCERT'] }, { name: 'Equilibrium', class: '11th', books: ['NCERT'] }, { name: 'Redox Reactions', class: '11th', books: ['NCERT'] }, { name: 'p-Block Elements', class: '11th', books: ['NCERT'] }, { name: 'Organic Chemistry Basics', class: '11th', books: ['NCERT'] }, { name: 'Hydrocarbons', class: '11th', books: ['NCERT'] },
        { name: 'Solutions', class: '12th', books: ['NCERT'] }, { name: 'Electrochemistry', class: '12th', books: ['NCERT'] }, { name: 'Chemical Kinetics', class: '12th', books: ['NCERT'] }, { name: 'd- and f-Block Elements', class: '12th', books: ['NCERT'] }, { name: 'Coordination Compounds', class: '12th', books: ['NCERT'] }, { name: 'Haloalkanes and Haloarenes', class: '12th', books: ['NCERT'] }, { name: 'Alcohols, Phenols and Ethers', class: '12th', books: ['NCERT'] }, { name: 'Aldehydes, Ketones and Carboxylic Acids', class: '12th', books: ['NCERT'] }, { name: 'Amines', class: '12th', books: ['NCERT'] }, { name: 'Biomolecules', class: '12th', books: ['NCERT'] }
    ] },
    { subject: 'Mathematics', color: 'rose', chapters: [
        { name: 'Sets, Relations & Functions', class: '11th', books: ['NCERT'] }, { name: 'Complex Numbers & Quadratics', class: '11th', books: ['NCERT'] }, { name: 'Permutations & Combinations', class: '11th', books: ['NCERT'] }, { name: 'Binomial Theorem', class: '11th', books: ['NCERT'] }, { name: 'Sequence & Series', class: '11th', books: ['NCERT'] }, { name: 'Straight Lines', class: '11th', books: ['NCERT'] }, { name: 'Conic Sections', class: '11th', books: ['NCERT'] }, { name: 'Limits & Derivatives', class: '11th', books: ['NCERT'] }, { name: 'Statistics', class: '11th', books: ['NCERT'] },
        { name: 'Relations and Functions', class: '12th', books: ['NCERT'] }, { name: 'Inverse Trigonometric Functions', class: '12th', books: ['NCERT'] }, { name: 'Matrices', class: '12th', books: ['NCERT'] }, { name: 'Determinants', class: '12th', books: ['NCERT'] }, { name: 'Continuity and Differentiability', class: '12th', books: ['NCERT'] }, { name: 'Application of Derivatives', class: '12th', books: ['NCERT'] }, { name: 'Integrals', class: '12th', books: ['NCERT'] }, { name: 'Application of Integrals', class: '12th', books: ['NCERT'] }, { name: 'Differential Equations', class: '12th', books: ['NCERT'] }, { name: 'Vector Algebra', class: '12th', books: ['NCERT'] }, { name: 'Three Dimensional Geometry', class: '12th', books: ['NCERT'] }, { name: 'Linear Programming', class: '12th', books: ['NCERT'] }, { name: 'Probability', class: '12th', books: ['NCERT'] }
    ] }
  ],
  Medical: [
    { subject: 'Physics', color: 'blue', chapters: [
        { name: 'Physical World & Measurement', class: '11th', books: ['NCERT'] }, { name: 'Kinematics', class: '11th', books: ['NCERT'] }, { name: 'Laws of Motion', class: '11th', books: ['NCERT'] }, { name: 'Work, Energy & Power', class: '11th', books: ['NCERT'] }, { name: 'Rotational Motion', class: '11th', books: ['NCERT'] }, { name: 'Gravitation', class: '11th', books: ['NCERT'] }, { name: 'Properties of Solids & Liquids', class: '11th', books: ['NCERT'] }, { name: 'Thermodynamics', class: '11th', books: ['NCERT'] }, { name: 'Kinetic Theory of Gases', class: '11th', books: ['NCERT'] }, { name: 'Oscillations & Waves', class: '11th', books: ['NCERT'] },
        { name: 'Electric Charges and Fields', class: '12th', books: ['NCERT'] }, { name: 'Electrostatic Potential and Capacitance', class: '12th', books: ['NCERT'] }, { name: 'Current Electricity', class: '12th', books: ['NCERT'] }, { name: 'Moving Charges and Magnetism', class: '12th', books: ['NCERT'] }, { name: 'Magnetism and Matter', class: '12th', books: ['NCERT'] }, { name: 'Electromagnetic Induction', class: '12th', books: ['NCERT'] }, { name: 'Alternating Current', class: '12th', books: ['NCERT'] }, { name: 'Electromagnetic Waves', class: '12th', books: ['NCERT'] }, { name: 'Ray Optics and Optical Instruments', class: '12th', books: ['NCERT'] }, { name: 'Wave Optics', class: '12th', books: ['NCERT'] }, { name: 'Dual Nature of Radiation and Matter', class: '12th', books: ['NCERT'] }, { name: 'Atoms', class: '12th', books: ['NCERT'] }, { name: 'Nuclei', class: '12th', books: ['NCERT'] }, { name: 'Semiconductor Electronics: Materials, Devices and Simple Circuits', class: '12th', books: ['NCERT'] }
    ] },
    { subject: 'Chemistry', color: 'orange', chapters: [
        { name: 'Some Basic Concepts of Chemistry', class: '11th', books: ['NCERT'] }, { name: 'Structure of Atom', class: '11th', books: ['NCERT'] }, { name: 'Periodic Table & Periodicity', class: '11th', books: ['NCERT'] }, { name: 'Chemical Bonding', class: '11th', books: ['NCERT'] }, { name: 'Thermodynamics', class: '11th', books: ['NCERT'] }, { name: 'Equilibrium', class: '11th', books: ['NCERT'] }, { name: 'Redox Reactions', class: '11th', books: ['NCERT'] }, { name: 'p-Block Elements', class: '11th', books: ['NCERT'] }, { name: 'Organic Chemistry Basics', class: '11th', books: ['NCERT'] }, { name: 'Hydrocarbons', class: '11th', books: ['NCERT'] },
        { name: 'Solutions', class: '12th', books: ['NCERT'] }, { name: 'Electrochemistry', class: '12th', books: ['NCERT'] }, { name: 'Chemical Kinetics', class: '12th', books: ['NCERT'] }, { name: 'd- and f-Block Elements', class: '12th', books: ['NCERT'] }, { name: 'Coordination Compounds', class: '12th', books: ['NCERT'] }, { name: 'Haloalkanes and Haloarenes', class: '12th', books: ['NCERT'] }, { name: 'Alcohols, Phenols and Ethers', class: '12th', books: ['NCERT'] }, { name: 'Aldehydes, Ketones and Carboxylic Acids', class: '12th', books: ['NCERT'] }, { name: 'Amines', class: '12th', books: ['NCERT'] }, { name: 'Biomolecules', class: '12th', books: ['NCERT'] }
    ] },
    { subject: 'Biology', color: 'emerald', chapters: [
        { name: 'The Living World', class: '11th', books: ['NCERT'] }, { name: 'Biological Classification', class: '11th', books: ['NCERT'] }, { name: 'Plant Kingdom', class: '11th', books: ['NCERT'] }, { name: 'Animal Kingdom', class: '11th', books: ['NCERT'] }, { name: 'Morphology of Flowering Plants', class: '11th', books: ['NCERT'] }, { name: 'Anatomy of Flowering Plants', class: '11th', books: ['NCERT'] }, { name: 'Structural Organisation', class: '11th', books: ['NCERT'] }, { name: 'Cell: The Unit of Life', class: '11th', books: ['NCERT'] }, { name: 'Biomolecules (11th)', class: '11th', books: ['NCERT'] }, { name: 'Cell Cycle and Division', class: '11th', books: ['NCERT'] }, { name: 'Photosynthesis', class: '11th', books: ['NCERT'] }, { name: 'Respiration in Plants', class: '11th', books: ['NCERT'] }, { name: 'Plant Growth', class: '11th', books: ['NCERT'] }, { name: 'Breathing & Exchange', class: '11th', books: ['NCERT'] }, { name: 'Body Fluids & Circulation', class: '11th', books: ['NCERT'] }, { name: 'Excretory Products', class: '11th', books: ['NCERT'] }, { name: 'Locomotion & Movement', class: '11th', books: ['NCERT'] }, { name: 'Neural Control', class: '11th', books: ['NCERT'] }, { name: 'Chemical Coordination', class: '11th', books: ['NCERT'] },
        { name: 'Reproduction in Organisms', class: '12th', books: ['NCERT'] }, { name: 'Sexual Reproduction in Plants', class: '12th', books: ['NCERT'] }, { name: 'Human Reproduction', class: '12th', books: ['NCERT'] }, { name: 'Reproductive Health', class: '12th', books: ['NCERT'] }, { name: 'Principles of Inheritance', class: '12th', books: ['NCERT'] }, { name: 'Molecular Basis of Inheritance', class: '12th', books: ['NCERT'] }, { name: 'Evolution', class: '12th', books: ['NCERT'] }, { name: 'Human Health & Disease', class: '12th', books: ['NCERT'] }, { name: 'Microbes in Human Welfare', class: '12th', books: ['NCERT'] }, { name: 'Biotechnology: Principles', class: '12th', books: ['NCERT'] }, { name: 'Biotechnology Applications', class: '12th', books: ['NCERT'] }, { name: 'Organisms & Populations', class: '12th', books: ['NCERT'] }, { name: 'Ecosystem', class: '12th', books: ['NCERT'] }, { name: 'Biodiversity & Conservation', class: '12th', books: ['NCERT'] }
    ] }
  ],
  'US CPA': [
    { subject: 'FAR', chapters: [
      { name: 'Financial Statements & Revenue Recognition (ASC 606)', class: 'Core', books: ['AICPA'] },
      { name: 'Leases (ASC 842) & Bonds / Debt', class: 'Core', books: ['AICPA'] },
      { name: 'Consolidations & Intercompany Eliminations', class: 'Core', books: ['AICPA'] },
      { name: 'Statement of Cash Flows & EPS', class: 'Core', books: ['AICPA'] },
      { name: 'Governmental (GASB) & Not-for-Profit Accounting', class: 'Core', books: ['AICPA'] }
    ] },
    { subject: 'AUD', chapters: [
      { name: 'Audit Risk, Materiality & Internal Control (COSO)', class: 'Core', books: ['AICPA'] },
      { name: 'Audit Evidence, Sampling & Substantive Testing', class: 'Core', books: ['AICPA'] },
      { name: 'Audit Reports, SSARS & SSAE Engagements', class: 'Core', books: ['AICPA'] },
      { name: 'AICPA Ethics & Independence Rules', class: 'Core', books: ['AICPA'] }
    ] },
    { subject: 'REG', chapters: [
      { name: 'Individual Taxation, AGI & Deductions', class: 'Core', books: ['AICPA'] },
      { name: 'Property Transactions, Section 1231 & Like-Kind Exchanges', class: 'Core', books: ['AICPA'] },
      { name: 'C-Corp, S-Corp & Partnership Taxation (Form 1120 / 1065)', class: 'Core', books: ['AICPA'] },
      { name: 'Business Law, Contracts & Agency (UCC)', class: 'Core', books: ['AICPA'] }
    ] },
    { subject: 'BAR / ISC / TCP', chapters: [
      { name: 'BAR: Financial Analysis & Technical Accounting', class: 'Discipline', books: ['AICPA'] },
      { name: 'ISC: IT Governance, Cybersecurity & SOC Reports', class: 'Discipline', books: ['AICPA'] },
      { name: 'TCP: Tax Compliance, Basis & Wealth Planning', class: 'Discipline', books: ['AICPA'] }
    ] }
  ]
};

export default function AIGenerator() {
  const params = useParams();
  const router = useRouter();
  const seriesId = params.id as string;
  const courseData = MOCK_DB[seriesId] || { exam: 'Engineering', title: 'Custom AI Mock' };

  const isCpaExam = courseData.exam === 'US CPA';

  const [isClient, setIsClient] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const [activeSubjectIndex, setActiveSubjectIndex] = useState(0);
  const [classFilter, setClassFilter] = useState<'All' | '11th' | '12th'>('All');
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [selectedBooks, setSelectedBooks] = useState<string[]>(isCpaExam ? ['AICPA'] : ['NCERT']);
  const [difficulty, setDifficulty] = useState('Mixed');
  const [questionCount, setQuestionCount] = useState(30);
  const [mixedGradeMode, setMixedGradeMode] = useState(false);
  const [selected11thChapters, setSelected11thChapters] = useState<string[]>([]);
  const [selected12thChapters, setSelected12thChapters] = useState<string[]>([]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
    try {
      const qs = new URLSearchParams(window.location.search);
      const secParam = qs.get('section');
      const topicParam = qs.get('topic');
      const curSubjects = SYLLABUS[courseData.exam] || SYLLABUS['Engineering'];
      let targetIdx = 0;
      if (secParam) {
        const foundIdx = curSubjects.findIndex(
          (s: any) =>
            s.subject.toLowerCase() === secParam.toLowerCase() ||
            s.subject.toLowerCase().includes(secParam.toLowerCase())
        );
        if (foundIdx >= 0) {
          targetIdx = foundIdx;
          setActiveSubjectIndex(foundIdx);
        }
      }
      if (topicParam && curSubjects[targetIdx]?.chapters?.length) {
        const matched = curSubjects[targetIdx].chapters.find(
          (c: any) =>
            c.name.toLowerCase().includes(topicParam.toLowerCase()) ||
            topicParam.toLowerCase().includes(c.name.split(' ')[0].toLowerCase())
        );
        setSelectedChapters([matched ? matched.name : curSubjects[targetIdx].chapters[0].name]);
      }
    } catch {}
  }, [courseData.exam]);

  const subjects = SYLLABUS[courseData.exam] || SYLLABUS['Engineering'];
  const activeSubject = subjects[activeSubjectIndex];

  const toggleChapter = (chap: string, chapterClass?: string) => {
    if (mixedGradeMode) {
      if (chapterClass === '11th') {
        if (selected11thChapters.includes(chap)) {
          setSelected11thChapters(prev => prev.filter(c => c !== chap));
        } else {
          setSelected11thChapters(prev => [...prev, chap]);
        }
      } else if (chapterClass === '12th') {
        if (selected12thChapters.includes(chap)) {
          setSelected12thChapters(prev => prev.filter(c => c !== chap));
        } else {
          setSelected12thChapters(prev => [...prev, chap]);
        }
      }
    } else {
      if (selectedChapters.includes(chap)) {
        setSelectedChapters(prev => prev.filter(c => c !== chap));
      } else {
        setSelectedChapters(prev => [...prev, chap]);
      }
    }
  };

  const toggleBook = (book: string) => {
    if (selectedBooks.includes(book)) {
      setSelectedBooks(prev => prev.filter(b => b !== book));
    } else {
      setSelectedBooks(prev => [...prev, book]);
    }
  };

  const getAvailableBooks = () => {
    const subjectBooks = Object.entries(BOOKS)
      .filter(([key, value]) => {
        if (isCpaExam) return key === 'AICPA';
        if (key === 'AICPA') return false;
        const book = value as any;
        return !book.subject || book.subject === activeSubject.subject;
      })
      .map(([key, value]) => ({ key, ...value }));
    return subjectBooks.sort((a, b) => a.priority - b.priority);
  };

  const getTotalSelectedChapters = () => {
    if (mixedGradeMode) {
      return selected11thChapters.length + selected12thChapters.length;
    }
    return selectedChapters.length;
  };

  const handleGenerate = async () => {
    setGenError(null);
    const totalSelected = getTotalSelectedChapters();
    if (totalSelected === 0) {
      setGenError("Please select at least one chapter to generate questions.");
      return;
    }
    
    if (selectedBooks.length === 0) {
      setGenError("Please select at least one reference standard to generate questions.");
      return;
    }
    
    setIsGenerating(true);
    
    try {
      const stream = isCpaExam ? 'US CPA' : courseData.exam === 'Engineering' ? 'JEE' : 'NEET';
      const flatChapters = mixedGradeMode
        ? [...selected11thChapters, ...selected12thChapters]
        : selectedChapters;

      const seenStorageKey = `examboost_ai_seen_${seriesId}`;
      let seenIds: string[] = [];
      if (typeof localStorage !== 'undefined') {
        try {
          const rawSeen = localStorage.getItem(seenStorageKey);
          seenIds = rawSeen ? JSON.parse(rawSeen) : [];
          if (!Array.isArray(seenIds)) seenIds = [];
        } catch {
          seenIds = [];
        }
      }
      const seenSet = new Set(seenIds);

      const questionDB = isCpaExam ? [] : getStreamQuestionDatabase(stream as 'JEE' | 'NEET');
      let filteredQuestions = questionDB.filter(
        q => q.subject === activeSubject.subject && flatChapters.includes(q.chapter) && !seenSet.has(q.id)
      );
      let finalQuestions: any[] = getRandomQuestions(
        filteredQuestions,
        questionCount,
        difficulty === 'Mixed' ? undefined : difficulty as any
      );

      // Use real AI generation endpoint for US CPA or whenever local bank has insufficient unseen questions
      if (isCpaExam || finalQuestions.length < Math.min(questionCount, 5)) {
        const aiRes = await fetch('/api/ai/generate-questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            examType: courseData.exam,
            subject: activeSubject.subject,
            chapters: flatChapters,
            difficulty,
            questionCount,
            stream,
            excludeIds: seenIds.slice(-150),
            syllabusYear: 2027,
          }),
        });
        if (!aiRes.ok) {
          throw new Error('AI question generator returned an error');
        }
        const aiData = await aiRes.json();
        if (Array.isArray(aiData.questions) && aiData.questions.length > 0) {
          finalQuestions = aiData.questions;
        }
      }

      // Record served question IDs so they are not repeated in future AI runs
      if (typeof localStorage !== 'undefined' && finalQuestions.length > 0) {
        try {
          const newIds = finalQuestions
            .map((q: any) => String(q?.id || q?.question?.slice(0, 60) || ''))
            .filter(Boolean);
          const merged = Array.from(new Set([...seenIds, ...newIds])).slice(-500);
          localStorage.setItem(seenStorageKey, JSON.stringify(merged));
        } catch {
          // ignore storage quota errors
        }
      }
      
      // Save settings and questions to sessionStorage
      const mockParams = {
        selectedChapters: mixedGradeMode ? {
          '11th': selected11thChapters,
          '12th': selected12thChapters
        } : selectedChapters,
        selectedBooks,
        difficulty,
        questionCount: finalQuestions.length || questionCount,
        examType: courseData.exam,
        mixedGradeMode,
        subject: activeSubject.subject,
        stream,
        generatedQuestions: finalQuestions,
        totalQuestionsAvailable: finalQuestions.length
      };

      // Enforce credit tracking & pacing silently via backend when signed in
      const supabase = getSupabaseClient();
      const sessionRes = supabase ? await supabase.auth.getSession() : null;
      const accessToken = sessionRes?.data?.session?.access_token;

      const customRecord = {
        id: `custom-${Date.now()}`,
        title: `${activeSubject.subject} Custom Paper (${questionCount} Qs)`,
        workspaceKey: courseData.workspaceKey || (courseData.exam === 'Engineering' ? 'jee-main' : 'neet'),
        examType: isCpaExam ? 'US CPA' : courseData.exam === 'Medical' ? 'Medical' : 'Engineering',
        subject: activeSubject.subject,
        chapters: flatChapters,
        difficulty,
        questionCount,
        durationMinutes: Math.max(15, questionCount),
        createdAt: new Date().toISOString(),
      };

      if (accessToken) {
        const saveRes = await fetch('/api/student/profile', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            action: 'save_custom_test',
            customTest: customRecord,
          }),
        });
        if (!saveRes.ok) {
          const errJson = await saveRes.json().catch(() => ({}));
          setIsGenerating(false);
          alert(errJson?.error || 'Custom test queue is currently busy. Please try again shortly.');
          return;
        }
      } else if (typeof localStorage !== 'undefined') {
        const key = 'examboost_ai_gen_history';
        const prevRaw = localStorage.getItem(key);
        const prevList: number[] = prevRaw ? JSON.parse(prevRaw) : [];
        const now = Date.now();
        const recent = prevList.filter((ts) => now - ts < 24 * 60 * 60 * 1000);
        if (recent.length >= 2) {
          setIsGenerating(false);
          alert('Custom test queue is currently busy. Please try again shortly.');
          return;
        }
        localStorage.setItem(key, JSON.stringify([...recent, now]));
      }

      sessionStorage.setItem('aiMockParams', JSON.stringify(mockParams));
      
      // Simulate processing time
      setTimeout(() => {
        setIsGenerating(false);
        setShowSuccess(true);
      }, 2000);
      
    } catch (error) {
      console.error('Error generating questions:', error);
      setIsGenerating(false);
      alert('Error generating questions. Please try again.');
    }
  };

  if (!isClient) return null;

  const sidebarItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { id: 'series', label: 'My Test Series', icon: Trophy, href: '/dashboard' },
    { id: 'ai', label: 'AI Paper Generator', icon: Sparkles, badge: 'AI', active: true },
    { id: 'perf', label: 'Results & Analysis', icon: TrendingUp, href: '/dashboard' },
    { id: 'bookmarks', label: 'Bookmarks & Mistakes', icon: BookmarkCheck, href: '/dashboard' },
    { id: 'purchases', label: 'My Purchases', icon: CreditCard, href: '/dashboard' },
    { id: 'profile', label: 'Profile & Settings', icon: Settings, href: '/dashboard' },
  ];

  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#060D1A] font-sans text-[#142B50] dark:text-slate-100 flex">
      {/* Desktop Dashboard Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-white dark:bg-[#0B1528] border-r border-slate-200/80 dark:border-slate-800/80 sticky top-0 h-screen">
        <div className="h-16 px-5 flex items-center gap-2.5 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="w-8 h-8 rounded-lg bg-[#142B50] flex items-center justify-center text-white font-black text-sm">
            EB
          </div>
          <span className="font-extrabold text-base tracking-tight text-[#142B50] dark:text-white">
            EXAM<span className="text-[#FF7014]">BOOST</span>
          </span>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          <div>
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Student Workspace
            </p>
            <nav className="space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (!item.active && item.href) router.push(item.href);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      item.active
                        ? 'bg-[#142B50] text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${item.active ? 'text-[#FF7014]' : 'text-slate-400'}`} />
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[10px] font-extrabold rounded-md bg-[#FF7014]/15 text-[#FF7014]">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div>
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Quick Links
            </p>
            <nav className="space-y-1">
              <button
                onClick={() => router.push('/dashboard')}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-all"
              >
                <HelpCircle className="w-4 h-4 text-slate-400" />
                Help & Support
              </button>
            </nav>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setMobileSidebarOpen(false)} />
          <aside className="relative w-64 max-w-[80vw] bg-white dark:bg-[#0B1528] h-full flex flex-col border-r border-slate-200 dark:border-slate-800 z-10">
            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
              <span className="font-extrabold text-base text-[#142B50] dark:text-white">
                EXAM<span className="text-[#FF7014]">BOOST</span>
              </span>
              <button onClick={() => setMobileSidebarOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="p-3 space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setMobileSidebarOpen(false);
                      if (!item.active && item.href) router.push(item.href);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      item.active
                        ? 'bg-[#142B50] text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${item.active ? 'text-[#FF7014]' : 'text-slate-400'}`} />
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col pb-28 lg:pb-20">
      {/* Top Navbar */}
      <header className="bg-white/95 dark:bg-[#0B1528]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open Menu"
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-[#142B50] dark:text-slate-300 shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              aria-label="Back to Dashboard"
              className="hidden sm:flex w-9 h-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-[#E5F3FC] dark:hover:bg-slate-800 transition-colors text-[#142B50] dark:text-slate-300 shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                <button
                  onClick={() => router.push('/dashboard')}
                  className="hover:text-[#142B50] dark:hover:text-white transition-colors"
                >
                  Dashboard
                </button>
                <span>/</span>
                <button
                  onClick={() => router.push(`/series/${seriesId}`)}
                  className="hover:text-[#142B50] dark:hover:text-white transition-colors truncate max-w-[140px] sm:max-w-none"
                >
                  {courseData.title}
                </button>
              </div>
              <h1 className="text-sm sm:text-base font-extrabold truncate text-[#142B50] dark:text-white">
                AI Chapter <span className="text-[#FF7014]">Generator</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => router.push('/dashboard')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-[#142B50] dark:text-slate-200 transition-colors"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#FF7014]" />
              Dashboard
            </button>
            <button
              onClick={() => router.push(`/series/${seriesId}`)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-[#142B50] dark:text-slate-200 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-400" />
              Series Home
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle Dark Mode"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-[#E5F3FC] dark:hover:bg-slate-800 text-[#142B50] dark:text-slate-300 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 lg:pt-8">
        {genError && (
          <div className="mb-6 rounded-2xl border border-rose-200 dark:border-rose-800/60 bg-rose-50 dark:bg-rose-950/40 px-4 py-3 flex items-center justify-between gap-3 text-rose-700 dark:text-rose-300 text-sm font-semibold">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{genError}</span>
            </div>
            <button onClick={() => setGenError(null)} className="text-xs font-bold underline">Dismiss</button>
          </div>
        )}

        {showSuccess ? (
          <div className="w-full min-h-[70vh] flex flex-col items-center justify-center relative animate-in zoom-in duration-1000 pt-10">
            {/* Immersive background glows instead of a restrictive box */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-gradient-to-tr from-emerald-500/10 via-indigo-500/5 to-transparent blur-[120px] rounded-full pointer-events-none"></div>
            
            {/* The core animated icon - floating seamlessly */}
            <div className="relative mb-10 group">
              <div className="absolute inset-0 bg-emerald-400 blur-3xl opacity-20 group-hover:opacity-40 rounded-full transition-opacity duration-700"></div>
              <div className="relative w-32 h-32 text-emerald-500 flex items-center justify-center filter drop-shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:scale-105 transition-transform duration-500">
                <Sparkles className="absolute -top-4 -right-4 w-8 h-8 text-emerald-400 animate-[spin_6s_linear_infinite]" />
                <Sparkles className="absolute -bottom-2 -left-4 w-5 h-5 text-indigo-400/70 animate-[spin_4s_linear_infinite_reverse]" />
                <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-500 z-10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" className="animate-[dash_3s_ease-in-out_infinite] opacity-30"></path>
                  <circle cx="50" cy="50" r="28" fill="currentColor" fillOpacity="0.1" className="animate-pulse"></circle>
                  <path d="M38 52 L46 60 L62 42" strokeWidth="6" stroke="#10b981"></path>
                </svg>
              </div>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-slate-900 via-slate-700 to-indigo-900 dark:from-white dark:via-slate-200 dark:to-indigo-300 mb-4 tracking-[-0.04em] leading-tight text-center relative z-10">
              Exam Compiled.
            </h2>
            <p className="text-xl text-slate-500 dark:text-slate-400 font-medium mb-16 text-center max-w-2xl relative z-10">
              Your customized simulation engine is ready.
            </p>
            
            {/* Floating Info Elements - No hard boxes */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mb-16 relative z-10">
              <div className="flex flex-col items-center gap-2 group">
                <div className="text-4xl font-black text-indigo-600 dark:text-indigo-400 group-hover:-translate-y-1 transition-transform">{getTotalSelectedChapters()}</div>
                <div className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-1.5"><Layers className="w-3.5 h-3.5" /> Chapters</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gradient-to-b from-transparent via-slate-300 dark:via-slate-700 to-transparent"></div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="text-4xl font-black text-emerald-600 dark:text-emerald-400 group-hover:-translate-y-1 transition-transform">{questionCount}</div>
                <div className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-1.5"><Target className="w-3.5 h-3.5" /> Generated</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gradient-to-b from-transparent via-slate-300 dark:via-slate-700 to-transparent"></div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="text-4xl font-black text-purple-600 dark:text-purple-400 group-hover:-translate-y-1 transition-transform">{isCpaExam ? 'CPA' : courseData.exam === 'Engineering' ? 'JEE' : 'NEET'}</div>
                <div className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> Stream</div>
              </div>
              <div className="hidden sm:block w-px h-12 bg-gradient-to-b from-transparent via-slate-300 dark:via-slate-700 to-transparent"></div>
              <div className="flex flex-col items-center gap-2 group">
                <div className="text-3xl font-black text-rose-600 dark:text-rose-400 group-hover:-translate-y-1 transition-transform capitalize mt-1.5">{difficulty}</div>
                <div className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-1.5"><Activity className="w-3.5 h-3.5" /> Difficulty</div>
              </div>
              {mixedGradeMode && (
                <>
                  <div className="hidden sm:block w-px h-12 bg-gradient-to-b from-transparent via-slate-300 dark:via-slate-700 to-transparent"></div>
                  <div className="flex flex-col items-center gap-2 group">
                    <div className="text-2xl font-black text-amber-600 dark:text-amber-400 group-hover:-translate-y-1 transition-transform">11+12</div>
                    <div className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-1.5"><BrainCircuit className="w-3.5 h-3.5" /> Mixed</div>
                  </div>
                </>
              )}
            </div>

            {/* Seamless Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-md relative z-20">
              <button
                onClick={() => router.push(`/test/${seriesId}-ai-mock/instructions`)} 
                className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 px-8 py-5 rounded-full font-black text-lg shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.3)] transition-all transform active:scale-95 flex items-center justify-center gap-3"
              >
                Start Simulation <PlayCircle className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  setShowSuccess(false);
                }} 
                className="w-full sm:w-auto text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-8 py-4 rounded-full font-bold text-sm transition-colors flex items-center justify-center shrink-0 border border-transparent hover:border-slate-200 dark:hover:border-slate-800"
              >
                Edit Parameters
              </button>
            </div>
            
            <style dangerouslySetInnerHTML={{__html: `
              @keyframes dash { 0% { stroke-dasharray: 1, 150; stroke-dashoffset: 0; } 50% { stroke-dasharray: 90, 150; stroke-dashoffset: -35; } 100% { stroke-dasharray: 90, 150; stroke-dashoffset: -124; } }
            `}} />
          </div>
        ) : (
          <div className="flex flex-col gap-10">
            {/* Context Hero Card */}
            <div className="bg-gradient-to-br from-[#142B50] via-[#163B70] to-[#164A83] relative overflow-hidden rounded-[24px] p-6 sm:p-10 shadow-[0_20px_48px_-18px_rgba(20,43,80,0.45)]">
              <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-[#FF7014]/20 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 bg-sky-400/15 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-white text-[11px] font-extrabold uppercase tracking-widest border border-white/15 mb-4 shadow-sm">
                  <BrainCircuit className="w-3.5 h-3.5 text-[#FF7014]" /> AI Guided Practice
                </div>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3 leading-[1.1] tracking-tight">
                  Design Your Perfect <br className="hidden sm:block" />
                  <span className="text-[#FF9A52]">Custom Mock Test</span>
                </h2>
                <p className="text-sky-100/85 font-medium text-sm sm:text-base max-w-2xl leading-relaxed">
                  Pinpoint your weaknesses. Compile non-repeating practice questions tailored to the chapters and difficulty you select.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
              {/* Left Settings Column (Diff, Q-Count) - Sticky only on lg+ */}
              <div className="lg:col-span-1 lg:order-2 flex flex-col gap-6 lg:sticky lg:top-24 order-2">
                
                {/* Stats Summary Panel */}
                <div className="bg-white dark:bg-[#111827] rounded-3xl p-6 shadow-sm border border-slate-200/80 dark:border-slate-800/80">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700">
                      <Target className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    </div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white">Run Parameters</h3>
                  </div>

                  {/* Difficulty Segment */}
                  <div className="mb-8">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 block">Level of Difficulty</label>
                    <div className="flex flex-col gap-2.5">
                      {['Mixed', 'Focus on Easy', 'Moderate', 'Advanced Hard'].map((level) => (
                        <button
                          key={level}
                          onClick={() => setDifficulty(level)}
                          className={`flex items-center px-4 py-3 rounded-xl border text-sm font-bold transition-all ${
                            difficulty === level 
                              ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400' 
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          <div className={`w-3.5 h-3.5 rounded-full border-2 mr-3 flex items-center justify-center ${difficulty === level ? 'border-indigo-500' : 'border-slate-300 dark:border-slate-600'}`}>
                            {difficulty === level && <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>}
                          </div>
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Book Selection Segment */}
                  <div className="mb-8">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 block">Select Books</label>
                    <div className="flex flex-col gap-2">
                      {getAvailableBooks().map((book) => (
                        <button
                          key={book.key}
                          onClick={() => toggleBook(book.key)}
                          className={`flex items-center px-4 py-3 rounded-xl border text-sm font-bold transition-all ${
                            selectedBooks.includes(book.key)
                              ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          <div className={`w-3.5 h-3.5 rounded-full border-2 mr-3 flex items-center justify-center ${
                            selectedBooks.includes(book.key) ? 'border-emerald-500' : 'border-slate-300 dark:border-slate-600'
                          }`}>
                            {selectedBooks.includes(book.key) && <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>}
                          </div>
                          {book.name}
                          {book.priority === 1 && <span className="ml-auto text-xs bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-full">{isCpaExam ? 'AICPA' : 'NCERT'}</span>}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mixed Grade Mode Toggle (JEE / NEET only) */}
                  {!isCpaExam && (
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Mixed Grade Mode</label>
                      <button
                        onClick={() => setMixedGradeMode(!mixedGradeMode)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          mixedGradeMode ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            mixedGradeMode ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {mixedGradeMode ? 'Select chapters from both 11th and 12th grade' : 'Select chapters from filtered grade only'}
                    </p>
                  </div>
                  )}

                  {/* Question Count Segment */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Total Questions</label>
                      <span className="font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2 py-0.5 rounded text-sm">{questionCount} Qs</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      step="5"
                      value={questionCount}
                      onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                      className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600 transition-all"
                      aria-label="Total Questions"
                    />
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-2">
                      <span>10</span>
                      <span>Maximum: 100</span>
                    </div>
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || getTotalSelectedChapters() === 0}
                  className={`w-full py-4 rounded-[16px] font-extrabold text-sm sm:text-base flex justify-center items-center gap-2 shadow-xl active:scale-[0.98] transition-all relative overflow-hidden ${
                    isGenerating || getTotalSelectedChapters() === 0
                      ? 'bg-slate-200 dark:bg-slate-700 text-slate-500 cursor-not-allowed shadow-none'
                      : 'bg-[#FF7014] hover:bg-[#E8600A] text-white shadow-[0_12px_26px_-8px_rgba(255,112,20,0.6)]'
                  }`}
                  aria-label="Generate AI Mock Test"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                      Compiling Custom Mock...
                    </>
                  ) : getTotalSelectedChapters() === 0 ? (
                    "Select Chapters First"
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" /> Generate Mock ({getTotalSelectedChapters()} Chapters)
                    </>
                  )}
                </button>
              </div>

              {/* Right Selection Column (Shown first on mobile/tablet) */}
              <div className="lg:col-span-2 lg:order-1 order-1 flex flex-col gap-6">
                
                {/* Subject Selector Tabs */}
                <div
                  className="flex items-center p-1.5 bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm max-w-full overflow-x-auto [&::-webkit-scrollbar]:hidden"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  {subjects.map((sub: any, idx: number) => {
                    const isActive = activeSubjectIndex === idx;
                    const subChapters = sub.chapters.map((c: any) => c.name);
                    const selectedInSub = selectedChapters.filter(c => subChapters.includes(c)).length;
                    
                    const badgeColors: any = {
                      blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800',
                      orange: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800',
                      rose: 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800',
                      emerald: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
                    };

                    return (
                      <button
                        key={sub.subject}
                        onClick={() => setActiveSubjectIndex(idx)}
                        className={`flex-1 min-w-0 sm:min-w-[120px] relative px-2.5 sm:px-4 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all focus:outline-none flex flex-col items-center gap-1 whitespace-nowrap ${
                          isActive 
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        {sub.subject}
                        {selectedInSub > 0 && (
                          <span className={`absolute top-1.5 right-1.5 w-5 h-5 text-[10px] flex items-center justify-center rounded-full font-black border ${badgeColors[sub.color] || badgeColors.blue}`}>
                            {selectedInSub}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>

                {/* Chapter List Area */}
                <div className="bg-white dark:bg-[#111827] rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80 dark:border-slate-800/80 animate-in fade-in zoom-in-95 duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
                    <div>
                      <h3 className="text-xl font-black flex items-center gap-2 mb-1 text-slate-900 dark:text-white">
                        <BookOpen className={`w-5 h-5 ${
                          activeSubject.color === 'blue' ? 'text-blue-500' : 
                          activeSubject.color === 'orange' ? 'text-orange-500' : 
                          activeSubject.color === 'rose' ? 'text-rose-500' : 'text-emerald-500'
                        }`} /> 
                        Select {activeSubject.subject} Chapters
                      </h3>
                      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                        Choose the precise chapters you want to train on.
                      </p>
                    </div>

                    {!isCpaExam && (
                    <div
                      className="flex items-center gap-1.5 sm:gap-2 bg-slate-100 dark:bg-slate-800/50 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700/50 self-start sm:self-auto shrink-0 overflow-x-auto [&::-webkit-scrollbar]:hidden w-full sm:w-auto"
                      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                      {['All', '11th', '12th'].map(cls => (
                        <button
                          key={cls}
                          onClick={() => setClassFilter(cls as 'All' | '11th' | '12th')}
                          className={`flex-1 sm:flex-none px-4 py-2.5 sm:py-2 text-xs font-black rounded-lg transition-all whitespace-nowrap ${
                            classFilter === cls 
                              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' 
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800'
                          }`}
                        >
                          {cls === 'All' ? 'All Classes' : `Class ${cls}`}
                        </button>
                      ))}
                    </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
                       <Layers className="w-4 h-4 hidden sm:block" /> {isCpaExam ? 'AICPA Blueprint Units' : mixedGradeMode ? 'Mixed Grade Selection' : (classFilter === 'All' ? 'All Chapters' : `Class ${classFilter} Syllabus`)}
                    </div>
                    <button
                      onClick={() => {
                        if (mixedGradeMode) {
                          // Toggle all 11th chapters
                          const ch11Chaps = activeSubject.chapters.filter((c: any) => c.class === '11th');
                          const ch11Names = ch11Chaps.map((c: any) => c.name);
                          const hasAll11th = ch11Names.every((c: string) => selected11thChapters.includes(c));
                          
                          // Toggle all 12th chapters
                          const ch12Chaps = activeSubject.chapters.filter((c: any) => c.class === '12th');
                          const ch12Names = ch12Chaps.map((c: any) => c.name);
                          const hasAll12th = ch12Names.every((c: string) => selected12thChapters.includes(c));
                          
                          if (hasAll11th && hasAll12th) {
                            setSelected11thChapters([]);
                            setSelected12thChapters([]);
                          } else {
                            setSelected11thChapters(ch11Names);
                            setSelected12thChapters(ch12Names);
                          }
                        } else {
                          const displayedChaps = activeSubject.chapters.filter((c: any) => classFilter === 'All' || c.class === classFilter);
                          const displayedChapNames = displayedChaps.map((c: any) => c.name);
                          const hasAll = displayedChapNames.every((c: string) => selectedChapters.includes(c));
                          if (hasAll) {
                            setSelectedChapters(prev => prev.filter(c => !displayedChapNames.includes(c)));
                          } else {
                            const newAdditions = displayedChapNames.filter((c: string) => !selectedChapters.includes(c));
                            setSelectedChapters(prev => [...prev, ...newAdditions]);
                          }
                        }
                      }}
                      className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 text-xs font-bold transition-colors bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1.5 rounded-md"
                    >
                      Toggle All (Current View)
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {activeSubject.chapters
                      .filter((chapObj: any) => {
                        if (mixedGradeMode) {
                          return true; // Show all chapters in mixed grade mode
                        }
                        return classFilter === 'All' || chapObj.class === classFilter;
                      })
                      .map((chapObj: any) => {
                      const chap = chapObj.name;
                      const chapClass = chapObj.class;
                      const chapBooks = chapObj.books || ['NCERT'];
                      
                      let isSelected = false;
                      if (mixedGradeMode) {
                        isSelected = chapClass === '11th' ? selected11thChapters.includes(chap) : selected12thChapters.includes(chap);
                      } else {
                        isSelected = selectedChapters.includes(chap);
                      }
                      
                      const selectedBg = {
                        blue: 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-300 dark:border-blue-700 shadow-sm',
                        orange: 'bg-orange-50/50 dark:bg-orange-900/10 border-orange-300 dark:border-orange-700 shadow-sm',
                        rose: 'bg-rose-50/50 dark:bg-rose-900/10 border-rose-300 dark:border-rose-700 shadow-sm',
                        emerald: 'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-300 dark:border-emerald-700 shadow-sm',
                      };
                      
                      const selectedIconBg = {
                        blue: 'bg-blue-500 border-blue-600 text-white shadow-inner',
                        orange: 'bg-orange-500 border-orange-600 text-white shadow-inner',
                        rose: 'bg-rose-500 border-rose-600 text-white shadow-inner',
                        emerald: 'bg-emerald-500 border-emerald-600 text-white shadow-inner',
                      };
                      
                      const selectedTextColor = {
                        blue: 'text-blue-900 dark:text-blue-100 font-bold',
                        orange: 'text-orange-900 dark:text-orange-100 font-bold',
                        rose: 'text-rose-900 dark:text-rose-100 font-bold',
                        emerald: 'text-emerald-900 dark:text-emerald-100 font-bold',
                      };

                      const classBadgeColor = chapClass === '11th' 
                        ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800'
                        : 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800';

                      return (
                        <div
                          key={chap}
                          onClick={() => toggleChapter(chap, chapClass)}
                          className={`group cursor-pointer rounded-2xl p-4 flex items-center gap-4 transition-all border ${
                            isSelected 
                              ? (selectedBg[activeSubject.color as keyof typeof selectedBg] || selectedBg.blue)
                              : `bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700`
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border transition-all ${
                            isSelected 
                              ? (selectedIconBg[activeSubject.color as keyof typeof selectedIconBg] || selectedIconBg.blue)
                              : `bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-transparent`
                          }`}>
                            <ListChecks className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <span className={`font-semibold text-sm leading-tight select-none transition-colors block ${
                              isSelected 
                                ? (selectedTextColor[activeSubject.color as keyof typeof selectedTextColor] || selectedTextColor.blue)
                                : `text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white`
                            }`}>
                              {chap}
                            </span>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${classBadgeColor}`}>
                                {chapClass}
                              </span>
                              <span className="text-[9px] text-slate-400 dark:text-slate-500">
                                {chapBooks.join(', ')}
                              </span>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </main>

      {/* Mobile Sticky Bottom Generate Bar */}
      {!showSuccess && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#091529]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-3 shadow-[0_-6px_24px_-10px_rgba(20,43,80,0.16)]">
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-[#142B50] dark:text-white truncate">
              {getTotalSelectedChapters()} {getTotalSelectedChapters() === 1 ? 'Chapter' : 'Chapters'} &bull; {questionCount} Qs
            </p>
            <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              {difficulty} difficulty
            </p>
          </div>
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating || getTotalSelectedChapters() === 0}
            className={`px-5 py-2.5 rounded-[12px] text-xs font-extrabold flex items-center gap-1.5 shrink-0 transition-all ${
              isGenerating || getTotalSelectedChapters() === 0
                ? 'bg-slate-200 dark:bg-slate-700 text-slate-500 cursor-not-allowed'
                : 'bg-[#FF7014] hover:bg-[#E8600A] text-white shadow-md'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{isGenerating ? 'Compiling...' : 'Generate'}</span>
          </button>
        </div>
      )}

      </div>
    </div>
  );
}
