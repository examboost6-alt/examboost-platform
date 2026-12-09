"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    AnimatePresence,
    animate,
    motion,
    useInView,
    useMotionTemplate,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'framer-motion';
import {
    ArrowRight,
    ArrowUpRight,
    Atom,
    BarChart3,
    BellRing,
    BookOpen,
    Briefcase,
    Building2,
    CalendarDays,
    CheckCircle2,
    ChevronRight,
    Flame,
    GraduationCap,
    Landmark,
    MonitorCheck,
    MousePointerClick,
    Presentation,
    Scale,
    Search,
    Shield,
    Sparkles,
    Star,
    Stethoscope,
    Target,
    Train,
    TrendingUp,
    Trophy,
    Users,
    X,
    type LucideIcon,
} from 'lucide-react';
import HomeSectionBackdrop from '@/components/HomeSectionBackdrop';

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

type GroupKey = 'all' | 'entrance' | 'central' | 'state' | 'professional';

interface Category {
    name: string;
    href: string;
    icon: LucideIcon;
    desc: string;
    exams: string[];
    group: Exclude<GroupKey, 'all'>;
    accent: string; // hex used for icon tile + glow
    popular?: boolean;
}

const HERO_CUTOUT = '/exams-page/hero-girl-cutout.png';
const CTA_CUTOUT = '/hero-student-cutout.png';

const groups: { key: GroupKey; label: string }[] = [
    { key: 'all', label: 'All Exams' },
    { key: 'entrance', label: 'Entrance Exams' },
    { key: 'central', label: 'Central Govt Jobs' },
    { key: 'state', label: 'State Govt Jobs' },
    { key: 'professional', label: 'Professional & Teaching' },
];

const categories: Category[] = [
    { name: 'Engineering Entrance', href: '/exams/engineering-entrance', icon: Atom, desc: 'NTA-pattern CBT mocks with integer-type keypad & full solutions.', exams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'MHT CET'], group: 'entrance', accent: '#164A83', popular: true },
    { name: 'Medical Entrance', href: '/exams/medical-entrance', icon: Stethoscope, desc: 'NCERT line-by-line questions, assertion-reason traps & PYQs.', exams: ['NEET UG', 'AIIMS Nursing', 'JIPMER', 'AFMC'], group: 'entrance', accent: '#E11D48', popular: true },
    { name: 'UPSC & Civil Services', href: '/exams/upsc-civil-services', icon: Landmark, desc: 'Statement-based GS, CSAT & current affairs test series.', exams: ['UPSC CSE', 'CDS', 'NDA', 'CAPF'], group: 'central', accent: '#0F766E', popular: true },
    { name: 'SSC Exams', href: '/exams/ssc-exams', icon: Building2, desc: 'TCS iON interface, bilingual mocks & shift-wise PYQs.', exams: ['SSC CGL', 'CHSL', 'MTS', 'GD', 'CPO'], group: 'central', accent: '#FF7014', popular: true },
    { name: 'Banking', href: '/exams/banking', icon: Briefcase, desc: 'Sectional timers, puzzle & DI drills, Prelims + Mains.', exams: ['IBPS PO', 'SBI PO', 'IBPS Clerk', 'RBI Grade B'], group: 'central', accent: '#4F46E5' },
    { name: 'Railways', href: '/exams/railways', icon: Train, desc: 'High-speed maths, reasoning & GK practice for RRB exams.', exams: ['RRB NTPC', 'Group D', 'RRB JE', 'ALP'], group: 'central', accent: '#0891B2' },
    { name: 'State PSC', href: '/exams/state-psc', icon: BookOpen, desc: 'State-specific GK banks with standard textbook references.', exams: ['UPPSC', 'BPSC', 'RPSC', 'MPPSC'], group: 'state', accent: '#0D9488' },
    { name: 'Police', href: '/exams/police', icon: Shield, desc: 'Constable & SI mocks with mobile-friendly practice sets.', exams: ['Delhi Police', 'UP Police', 'SSC CPO', 'State SI'], group: 'state', accent: '#DC2626' },
    { name: 'Law Entrance', href: '/exams/law', icon: Scale, desc: 'Passage-based legal & logical reasoning marathons.', exams: ['CLAT', 'AILET', 'SLAT'], group: 'entrance', accent: '#475569' },
    { name: 'MBA Entrance', href: '/exams/mba', icon: Presentation, desc: 'Adaptive VARC, DILR & QA mocks with percentile prediction.', exams: ['CAT', 'XAT', 'CMAT', 'SNAP'], group: 'professional', accent: '#C026D3' },
    { name: 'Teaching', href: '/exams/teaching', icon: GraduationCap, desc: 'Child pedagogy scenarios & subject-wise teaching mocks.', exams: ['CTET', 'UPTET', 'REET', 'KVS'], group: 'professional', accent: '#CA8A04' },
    { name: 'CUET', href: '/exams/cuet', icon: GraduationCap, desc: 'Domain-subject NCERT mastery & general test practice.', exams: ['CUET UG', 'CUET PG'], group: 'entrance', accent: '#7C3AED' },
];

const trendingExams = [
    { name: 'JEE Main 2027', month: 'Jan 2027', applicants: '12L+', tag: 'Session 1', href: '/exams/engineering-entrance', icon: Atom },
    { name: 'SSC CGL 2027', month: 'Notification Soon', applicants: '30L+', tag: 'Trending', href: '/exams/ssc-exams', icon: Building2 },
    { name: 'NEET UG 2027', month: 'May 2027', applicants: '24L+', tag: 'Most Popular', href: '/exams/medical-entrance', icon: Stethoscope },
    { name: 'UPSC Prelims 2027', month: 'May 2027', applicants: '13L+', tag: 'High Stakes', href: '/exams/upsc-civil-services', icon: Landmark },
    { name: 'IBPS PO 2027', month: 'Aug 2027', applicants: '8L+', tag: 'Banking', href: '/exams/banking', icon: Briefcase },
];

const quickChips = ['JEE Main', 'NEET', 'SSC CGL', 'UPSC', 'IBPS PO', 'CTET'];
const rotatingWords = ['JEE Main', 'NEET UG', 'UPSC CSE', 'SSC CGL', 'IBPS PO', 'RRB NTPC'];

const marqueeItems: { label: string; icon: LucideIcon }[] = [
    { label: 'JEE Main', icon: Atom },
    { label: 'NEET UG', icon: Stethoscope },
    { label: 'UPSC CSE', icon: Landmark },
    { label: 'SSC CGL', icon: Building2 },
    { label: 'IBPS PO', icon: Briefcase },
    { label: 'RRB NTPC', icon: Train },
    { label: 'CLAT', icon: Scale },
    { label: 'CAT', icon: Presentation },
    { label: 'CTET', icon: GraduationCap },
    { label: 'UPPSC', icon: BookOpen },
    { label: 'Delhi Police', icon: Shield },
    { label: 'CUET UG', icon: GraduationCap },
];

const steps = [
    { icon: MousePointerClick, title: 'Pick Your Exam', desc: 'Choose from 12 categories and 50+ central & state exams. Every series follows the latest official pattern.' },
    { icon: MonitorCheck, title: 'Attempt in Real CBT Mode', desc: 'Practice on an exact NTA / TCS iON style screen with server-synced timers and question palette.' },
    { icon: BarChart3, title: 'Analyse & Improve', desc: 'Get All-India rank, chapter heatmaps and a mistake notebook that tells you exactly what to fix next.' },
];

/* -------------------------------------------------------------------------- */
/*                                  HELPERS                                   */
/* -------------------------------------------------------------------------- */

function Counter({ to, suffix = '', decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '-40px' });
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const controls = animate(0, to, {
            duration: 1.6,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => setValue(v),
        });
        return () => controls.stop();
    }, [inView, to]);

    return (
        <span ref={ref}>
            {value.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
            {suffix}
        </span>
    );
}

function SectionBadge({ children }: { children: React.ReactNode }) {
    return (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
            {children}
        </div>
    );
}

/* ----------------------------- Category Card ------------------------------ */

function CategoryCard({ cat, index }: { cat: Category; index: number }) {
    const reduce = useReducedMotion();
    const rx = useMotionValue(0);
    const ry = useMotionValue(0);
    const mx = useMotionValue(50);
    const my = useMotionValue(50);
    const srx = useSpring(rx, { stiffness: 220, damping: 20 });
    const sry = useSpring(ry, { stiffness: 220, damping: 20 });
    const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mx}% ${my}%, ${cat.accent}1F, transparent 45%)`;

    const Icon = cat.icon;

    const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        mx.set(px * 100);
        my.set(py * 100);
        if (!reduce) {
            ry.set((px - 0.5) * 9);
            rx.set(-(py - 0.5) * 9);
        }
    };

    const handleLeave = () => {
        rx.set(0);
        ry.set(0);
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.15 } }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3), ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: 1000 }}
            className="h-full"
        >
            <motion.div
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
                style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
                className="group relative h-full"
            >
                <Link
                    href={cat.href}
                    className="relative h-full flex flex-col bg-white dark:bg-slate-900/90 rounded-[20px] p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 shadow-[0_8px_26px_-14px_rgba(20,43,80,0.12)] hover:shadow-[0_24px_44px_-18px_rgba(20,43,80,0.28)] transition-[box-shadow,border-color] duration-300 overflow-hidden"
                >
                    {/* Cursor spotlight */}
                    <motion.div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: spotlight }}
                    />
                    {/* Top accent bar */}
                    <div
                        className="absolute inset-x-0 top-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                        style={{ background: `linear-gradient(90deg, ${cat.accent}, #FF7014)` }}
                    />

                    <div className="relative flex items-start justify-between gap-3 mb-5" style={{ transform: 'translateZ(30px)' }}>
                        <div
                            className="w-14 h-14 rounded-[15px] flex items-center justify-center border transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                            style={{ backgroundColor: `${cat.accent}14`, borderColor: `${cat.accent}2E`, color: cat.accent }}
                        >
                            <Icon className="w-7 h-7" />
                        </div>
                        {cat.popular ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF1E6] dark:bg-[#FF7014]/15 border border-[#FF7014]/25 text-[#E8600A] dark:text-orange-300 text-[10px] font-extrabold uppercase tracking-wider">
                                <Flame className="w-3 h-3" /> Popular
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold uppercase tracking-wider">
                                Free Mock
                            </span>
                        )}
                    </div>

                    <h3
                        className="relative text-lg sm:text-[1.2rem] font-extrabold text-[#142B50] dark:text-white tracking-tight mb-2 group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors"
                        style={{ transform: 'translateZ(20px)' }}
                    >
                        {cat.name}
                    </h3>
                    <p className="relative text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-4">
                        {cat.desc}
                    </p>

                    <div className="relative flex flex-wrap gap-1.5 mb-5">
                        {cat.exams.slice(0, 3).map((ex) => (
                            <span
                                key={ex}
                                className="px-2.5 py-1 rounded-[8px] bg-[#F4F9FE] dark:bg-slate-800 border border-[#164A83]/10 dark:border-slate-700 text-[11px] font-bold text-[#142B50] dark:text-slate-200"
                            >
                                {ex}
                            </span>
                        ))}
                        {cat.exams.length > 3 && (
                            <span className="px-2.5 py-1 rounded-[8px] bg-[#FFF1E6] dark:bg-[#FF7014]/15 text-[11px] font-bold text-[#E8600A] dark:text-orange-300">
                                +{cat.exams.length - 3} more
                            </span>
                        )}
                    </div>

                    <div className="relative mt-auto pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                            {cat.exams.length} exams &bull; Latest pattern
                        </span>
                        <span className="w-9 h-9 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center group-hover:bg-[#FF7014] group-hover:text-white transition-colors duration-300">
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
                        </span>
                    </div>
                </Link>
            </motion.div>
        </motion.div>
    );
}

/* -------------------------------------------------------------------------- */
/*                                    PAGE                                    */
/* -------------------------------------------------------------------------- */

export default function ExamsClient() {
    const reduce = useReducedMotion();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeGroup, setActiveGroup] = useState<GroupKey>('all');
    const [wordIndex, setWordIndex] = useState(0);
    const searchRef = useRef<HTMLInputElement>(null);
    const resultsRef = useRef<HTMLDivElement>(null);

    /* Rotating headline word */
    useEffect(() => {
        if (reduce) return;
        const id = window.setInterval(() => setWordIndex((i) => (i + 1) % rotatingWords.length), 2200);
        return () => window.clearInterval(id);
    }, [reduce]);

    /* "/" keyboard shortcut to focus search */
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement | null;
            const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
            if (e.key === '/' && !typing) {
                e.preventDefault();
                searchRef.current?.focus();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    /* Hero mouse parallax */
    const pmx = useMotionValue(0);
    const pmy = useMotionValue(0);
    const spmx = useSpring(pmx, { stiffness: 60, damping: 18 });
    const spmy = useSpring(pmy, { stiffness: 60, damping: 18 });
    const layerFarX = useTransform(spmx, [-0.5, 0.5], [-10, 10]);
    const layerFarY = useTransform(spmy, [-0.5, 0.5], [-8, 8]);
    const layerNearX = useTransform(spmx, [-0.5, 0.5], [22, -22]);
    const layerNearY = useTransform(spmy, [-0.5, 0.5], [16, -16]);
    const layerMidX = useTransform(spmx, [-0.5, 0.5], [-6, 6]);

    const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
        if (reduce) return;
        const rect = e.currentTarget.getBoundingClientRect();
        pmx.set((e.clientX - rect.left) / rect.width - 0.5);
        pmy.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    /* Scroll-drawn timeline */
    const stepsRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 85%', 'end 55%'] });
    const lineScale = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

    const filteredCategories = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return categories.filter((cat) => {
            const inGroup = activeGroup === 'all' || cat.group === activeGroup;
            if (!inGroup) return false;
            if (!q) return true;
            return (
                cat.name.toLowerCase().includes(q) ||
                cat.desc.toLowerCase().includes(q) ||
                cat.exams.some((ex) => ex.toLowerCase().includes(q))
            );
        });
    }, [searchQuery, activeGroup]);

    const groupCounts = useMemo(() => {
        const counts: Record<GroupKey, number> = { all: categories.length, entrance: 0, central: 0, state: 0, professional: 0 };
        categories.forEach((c) => (counts[c.group] += 1));
        return counts;
    }, []);

    const applyChip = (chip: string) => {
        setSearchQuery(chip);
        setActiveGroup('all');
        resultsRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    };

    return (
        <div className="min-h-screen w-full bg-white dark:bg-[#060D1A] font-sans selection:bg-[#164A83] selection:text-white overflow-x-clip flex flex-col">
            {/* ================================================================
                HERO
               ================================================================ */}
            <section
                onMouseMove={handleHeroMove}
                className="relative w-full bg-white dark:bg-[#060D1A] overflow-hidden pt-24 sm:pt-28 xl:pt-32 pb-12 sm:pb-16 border-b border-slate-200/70 dark:border-slate-800/70"
            >
                {/* Home-matched grid texture */}
                <div
                    className="absolute inset-0 pointer-events-none z-0 opacity-75 dark:opacity-20"
                    style={{
                        backgroundImage:
                            'linear-gradient(to right, rgba(22, 74, 131, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 74, 131, 0.04) 1px, transparent 1px)',
                        backgroundSize: '40px 40px',
                        maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, #000 50%, transparent 100%)',
                        WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, #000 50%, transparent 100%)',
                    }}
                />
                {/* Home-matched ribbons, mirrored for a distinct feel */}
                <svg className="absolute inset-x-0 top-10 w-full h-[calc(100%-2.5rem)] pointer-events-none z-0" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">
                    <motion.path
                        d="M -120 150 C 200 210, 470 520, 830 440 C 1120 375, 1300 560, 1560 620"
                        fill="none" stroke="#E5F3FC" strokeWidth="150" strokeLinecap="round" className="dark:opacity-[0.07]"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: 'easeOut' }}
                    />
                    <motion.path
                        d="M -60 470 C 260 400, 560 210, 920 265 C 1190 305, 1370 215, 1560 165"
                        fill="none" stroke="#FFF1E6" strokeWidth="100" strokeLinecap="round" className="dark:opacity-[0.04]"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, delay: 0.2, ease: 'easeOut' }}
                    />
                    <path d="M -120 88 C 200 148, 470 458, 830 378 C 1120 313, 1300 498, 1560 558" fill="none" stroke="#164A83" strokeWidth="1.2" strokeOpacity="0.11" />
                    <path d="M -120 212 C 200 272, 470 582, 830 502 C 1120 437, 1300 622, 1560 682" fill="none" stroke="#FF7014" strokeWidth="1.1" strokeOpacity="0.12" strokeDasharray="6 7" />
                </svg>

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-8 xl:gap-12">
                        {/* LEFT */}
                        <div className="w-full lg:w-[54%] flex flex-col items-start text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35 }}
                                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[10px] sm:text-[11px] font-bold tracking-[0.12em] uppercase mb-5"
                            >
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7014] opacity-60" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF7014]" />
                                </span>
                                12 Categories &bull; 50+ Exams &bull; Latest 2027 Pattern
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.05 }}
                                className="text-[2.05rem] min-[380px]:text-[2.35rem] sm:text-5xl lg:text-[3rem] xl:text-[3.6rem] font-extrabold text-[#142B50] dark:text-white leading-[1.08] tracking-[-0.03em] mb-5"
                            >
                                Find Your Exam.
                                <br />
                                Crack{' '}
                                <span className="relative inline-flex align-bottom overflow-hidden h-[1.15em] min-w-[5.2ch]">
                                    <AnimatePresence mode="wait">
                                        <motion.span
                                            key={rotatingWords[wordIndex]}
                                            initial={{ y: '100%', opacity: 0 }}
                                            animate={{ y: '0%', opacity: 1 }}
                                            exit={{ y: '-100%', opacity: 0 }}
                                            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                                            className="text-[#FF7014] whitespace-nowrap"
                                        >
                                            {rotatingWords[wordIndex]}
                                        </motion.span>
                                    </AnimatePresence>
                                </span>
                                <br />
                                <span className="relative inline-block">
                                    with Confidence.
                                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#FF7014]/45 pointer-events-none" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                                        <motion.path
                                            d="M3 9 C 50 2, 120 2, 197 7"
                                            fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"
                                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.6 }}
                                        />
                                    </svg>
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.12 }}
                                className="text-[15px] sm:text-base xl:text-[1.075rem] text-slate-600 dark:text-slate-300 max-w-[560px] leading-relaxed mb-7 font-medium"
                            >
                                Search any competitive exam to unlock real-pattern CBT mock tests, previous year papers, and AI-powered analytics — all in one place.
                            </motion.p>

                            {/* SEARCH */}
                            <motion.div
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.18 }}
                                className="w-full max-w-[580px] relative group mb-4"
                            >
                                <div className="absolute -inset-1 rounded-[20px] bg-gradient-to-r from-[#164A83]/25 via-[#FF7014]/25 to-[#164A83]/25 opacity-0 group-focus-within:opacity-100 blur-md transition-opacity duration-300" />
                                <div className="relative flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 group-focus-within:border-[#164A83]/50 rounded-[16px] shadow-[0_14px_34px_-16px_rgba(20,43,80,0.25)] transition-colors">
                                    <Search className="w-5 h-5 ml-4 text-slate-400 group-focus-within:text-[#FF7014] transition-colors shrink-0" />
                                    <input
                                        ref={searchRef}
                                        type="text"
                                        aria-label="Search exams"
                                        placeholder="Search JEE, NEET, SSC CGL, UPSC..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') resultsRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
                                        }}
                                        className="flex-1 min-w-0 bg-transparent py-3.5 sm:py-4 px-3 text-sm sm:text-[15px] font-semibold text-[#142B50] dark:text-white placeholder:text-slate-400 placeholder:font-medium focus:outline-none"
                                    />
                                    {searchQuery ? (
                                        <button
                                            type="button"
                                            onClick={() => setSearchQuery('')}
                                            aria-label="Clear search"
                                            className="mr-2 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-[#142B50] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    ) : (
                                        <kbd className="hidden sm:inline-flex mr-2 items-center px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500">
                                            /
                                        </kbd>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => resultsRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })}
                                        className="m-1.5 inline-flex items-center gap-1.5 bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-sm px-4 sm:px-5 py-2.5 sm:py-3 rounded-[12px] shadow-[0_10px_22px_-10px_rgba(255,112,20,0.7)] transition-colors"
                                    >
                                        <span className="hidden sm:inline">Search</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>

                            {/* Quick chips */}
                            <motion.div
                                initial="hidden"
                                animate="show"
                                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.28 } } }}
                                className="flex flex-wrap items-center gap-2 mb-8"
                            >
                                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1">Popular:</span>
                                {quickChips.map((chip) => (
                                    <motion.button
                                        key={chip}
                                        type="button"
                                        variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                                        whileHover={{ y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => applyChip(chip)}
                                        className="px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#164A83]/35 hover:bg-[#E5F3FC] dark:hover:bg-[#164A83]/25 text-xs font-bold text-[#142B50] dark:text-slate-200 transition-colors"
                                    >
                                        {chip}
                                    </motion.button>
                                ))}
                            </motion.div>

                            {/* Animated stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-6 border-t border-slate-200/80 dark:border-slate-800">
                                {[
                                    { node: <Counter to={10000} suffix="+" />, label: 'Mock Tests', icon: Target },
                                    { node: <Counter to={50} suffix=" Lakh+" />, label: 'Aspirants', icon: Users },
                                    { node: <Counter to={12} />, label: 'Categories', icon: BookOpen },
                                    { node: <Counter to={4.9} decimals={1} suffix="/5" />, label: 'Avg Rating', icon: Star },
                                ].map((s) => {
                                    const Icon = s.icon;
                                    return (
                                        <div key={s.label} className="flex items-center gap-2.5">
                                            <span className="w-9 h-9 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
                                                <Icon className="w-4 h-4" />
                                            </span>
                                            <div className="min-w-0">
                                                <div className="text-base sm:text-lg font-extrabold text-[#142B50] dark:text-white leading-none">{s.node}</div>
                                                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1">{s.label}</div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* RIGHT: cutout + floating UI */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                            className="w-full lg:w-[46%] relative"
                        >
                            <div className="relative mx-auto max-w-[400px] sm:max-w-[470px] xl:max-w-[520px] aspect-[1/1.02] flex items-end justify-center">
                                {/* Arched studio backdrop (Home style) */}
                                <motion.div
                                    style={{ x: layerFarX, y: layerFarY }}
                                    className="absolute inset-x-4 sm:inset-x-8 bottom-0 top-8 rounded-t-[200px] rounded-b-[24px] bg-gradient-to-b from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/30 dark:via-[#164A83]/15 dark:to-slate-900/40 border border-[#164A83]/10 dark:border-sky-400/15"
                                />

                                {/* Rotating dashed orbit */}
                                <motion.svg
                                    aria-hidden
                                    style={{ x: layerMidX }}
                                    className="absolute inset-0 w-full h-full pointer-events-none"
                                    viewBox="0 0 400 400"
                                    animate={reduce ? undefined : { rotate: 360 }}
                                    transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                                >
                                    <circle cx="200" cy="200" r="182" fill="none" stroke="#164A83" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="4 8" />
                                    <circle cx="200" cy="18" r="5" fill="#FF7014" />
                                    <circle cx="382" cy="200" r="3.5" fill="#164A83" fillOpacity="0.5" />
                                </motion.svg>

                                {/* Orbiting exam icon bubbles */}
                                {[
                                    { Icon: Atom, cls: 'top-[14%] left-[2%]', delay: 0 },
                                    { Icon: Stethoscope, cls: 'top-[6%] right-[16%]', delay: 0.6 },
                                    { Icon: Landmark, cls: 'top-[46%] -right-1', delay: 1.2 },
                                ].map(({ Icon, cls, delay }, i) => (
                                    <motion.div
                                        key={i}
                                        style={{ x: layerNearX, y: layerNearY }}
                                        className={`absolute ${cls} z-20 hidden sm:block`}
                                    >
                                        <motion.div
                                            animate={reduce ? undefined : { y: [0, -10, 0] }}
                                            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay }}
                                            className="w-11 h-11 rounded-[14px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-[0_10px_24px_-10px_rgba(20,43,80,0.3)] flex items-center justify-center text-[#164A83] dark:text-sky-300"
                                        >
                                            <Icon className="w-5 h-5" />
                                        </motion.div>
                                    </motion.div>
                                ))}

                                {/* Student cutout */}
                                <motion.div style={{ x: layerMidX }} className="relative z-10 w-[86%] h-full flex items-end">
                                    <Image
                                        src={HERO_CUTOUT}
                                        alt="Smiling Indian student holding books, ready to crack her exam with ExamBoost"
                                        width={900}
                                        height={900}
                                        priority
                                        sizes="(max-width: 1024px) 90vw, 520px"
                                        className="w-full h-auto object-contain select-none drop-shadow-[0_18px_28px_rgba(20,43,80,0.16)]"
                                    />
                                </motion.div>

                                {/* Grounding line */}
                                <div className="absolute inset-x-2 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#164A83]/25 to-transparent z-10" />

                                {/* Floating card: LIVE mock */}
                                <motion.div style={{ x: layerNearX, y: layerNearY }} className="absolute left-0 sm:-left-6 top-[30%] z-30">
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.7, duration: 0.5 }}
                                        className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-[16px] border border-slate-200/90 dark:border-slate-700 shadow-[0_18px_40px_-16px_rgba(20,43,80,0.35)] p-3 sm:p-3.5 w-[170px] sm:w-[200px]"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-red-500">
                                                <span className="relative flex h-2 w-2">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-60" />
                                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                                                </span>
                                                Live Mock
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-400">01:42:18</span>
                                        </div>
                                        <div className="text-xs sm:text-[13px] font-extrabold text-[#142B50] dark:text-white leading-tight mb-1.5">SSC CGL Tier-1 Full Mock</div>
                                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                            <Users className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" />
                                            <Counter to={12480} /> attempting
                                        </div>
                                    </motion.div>
                                </motion.div>

                                {/* Floating card: accuracy ring */}
                                <motion.div style={{ x: layerNearX, y: layerNearY }} className="absolute right-0 sm:-right-4 top-[62%] z-30">
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.85, duration: 0.5 }}
                                        className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-[16px] border border-slate-200/90 dark:border-slate-700 shadow-[0_18px_40px_-16px_rgba(20,43,80,0.35)] p-3 flex items-center gap-3"
                                    >
                                        <div className="relative w-12 h-12">
                                            <svg viewBox="0 0 44 44" className="w-12 h-12 -rotate-90">
                                                <circle cx="22" cy="22" r="18" fill="none" stroke="#E5F3FC" strokeWidth="5" className="dark:stroke-slate-700" />
                                                <motion.circle
                                                    cx="22" cy="22" r="18" fill="none" stroke="#FF7014" strokeWidth="5" strokeLinecap="round"
                                                    initial={{ pathLength: 0 }} animate={{ pathLength: 0.86 }} transition={{ duration: 1.6, delay: 1, ease: 'easeOut' }}
                                                />
                                            </svg>
                                            <span className="absolute inset-0 flex items-center justify-center text-[11px] font-extrabold text-[#142B50] dark:text-white">86%</span>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Accuracy</div>
                                            <div className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                                                <TrendingUp className="w-3.5 h-3.5" /> +18% this week
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>

                                {/* Floating card: rank */}
                                <motion.div style={{ x: layerFarX, y: layerFarY }} className="absolute left-2 sm:left-4 bottom-4 z-30">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1, duration: 0.5 }}
                                        className="bg-[#142B50] text-white rounded-[14px] shadow-[0_18px_40px_-14px_rgba(20,43,80,0.55)] px-3.5 py-2.5 flex items-center gap-2.5"
                                    >
                                        <span className="w-8 h-8 rounded-[9px] bg-[#FF7014] flex items-center justify-center shrink-0">
                                            <Trophy className="w-4 h-4" />
                                        </span>
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-sky-200">Predicted AIR</div>
                                            <div className="text-sm font-extrabold">
                                                <span className="line-through text-sky-300/60 mr-1.5 text-xs">4,812</span>
                                                <Counter to={312} />
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>

                                {/* Sticker */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
                                    animate={{ opacity: 1, scale: 1, rotate: -10 }}
                                    transition={{ delay: 1.1, type: 'spring', stiffness: 220, damping: 12 }}
                                    className="absolute right-6 sm:right-10 top-2 z-30 hidden sm:block"
                                >
                                    <div className="bg-[#FDE047] text-[#142B50] rounded-[14px] px-3 py-2 shadow-[0_12px_26px_-8px_rgba(250,204,21,0.6)] text-center leading-tight">
                                        <div className="text-[11px] font-extrabold">Free</div>
                                        <div className="text-[13px] font-black">Mock Test</div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ================================================================
                MARQUEE
               ================================================================ */}
            <div className="relative bg-[#142B50] dark:bg-[#0A1730] py-4 overflow-hidden border-b border-white/10">
                <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#142B50] dark:from-[#0A1730] to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#142B50] dark:from-[#0A1730] to-transparent z-10 pointer-events-none" />
                <div className="flex w-max exams-marquee hover:[animation-play-state:paused]">
                    {[...marqueeItems, ...marqueeItems].map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <span key={i} className="flex items-center gap-2.5 px-6 sm:px-8 text-sm sm:text-[15px] font-bold text-sky-100/90 whitespace-nowrap">
                                <Icon className="w-4 h-4 text-[#FF7014]" />
                                {item.label}
                                <span className="ml-6 sm:ml-8 w-1.5 h-1.5 rounded-full bg-white/25" />
                            </span>
                        );
                    })}
                </div>
            </div>

            {/* ================================================================
                TRENDING
               ================================================================ */}
            {!searchQuery && (
                <section className="relative py-16 sm:py-20 bg-white dark:bg-[#060D1A] overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
                    <HomeSectionBackdrop variant="c" />
                    <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
                            <div>
                                <SectionBadge>Upcoming &amp; Trending</SectionBadge>
                                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12]">
                                    Exams Everyone Is <span className="text-[#FF7014]">Preparing For</span>
                                </h2>
                            </div>
                            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 font-medium max-w-md">
                                Start early with the most-attempted test series of the 2027 cycle. Expected timelines based on previous cycles.
                            </p>
                        </div>

                        <div
                            className="flex lg:grid lg:grid-cols-5 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 -mx-4 px-4 lg:mx-0 lg:px-0"
                            style={{ scrollbarWidth: 'none' }}
                        >
                            {trendingExams.map((exam, i) => {
                                const Icon = exam.icon;
                                return (
                                    <motion.div
                                        key={exam.name}
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: '-60px' }}
                                        transition={{ duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                                        className="snap-start shrink-0 w-[250px] sm:w-[270px] lg:w-auto"
                                    >
                                        <Link
                                            href={exam.href}
                                            className="group relative h-full flex flex-col bg-white dark:bg-slate-900/90 rounded-[18px] p-5 border border-slate-200/90 dark:border-slate-800 hover:border-[#FF7014]/40 shadow-[0_8px_24px_-14px_rgba(20,43,80,0.12)] hover:shadow-[0_22px_40px_-18px_rgba(255,112,20,0.35)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
                                        >
                                            <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/20 group-hover:scale-150 group-hover:bg-[#FFF1E6] dark:group-hover:bg-[#FF7014]/15 transition-all duration-500" />
                                            <div className="relative flex items-center justify-between mb-5">
                                                <span className="w-11 h-11 rounded-[12px] bg-[#142B50] text-white flex items-center justify-center group-hover:bg-[#FF7014] transition-colors duration-300">
                                                    <Icon className="w-5 h-5" />
                                                </span>
                                                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#164A83] dark:text-sky-300">
                                                    {exam.tag}
                                                </span>
                                            </div>
                                            <h3 className="relative text-lg font-extrabold text-[#142B50] dark:text-white mb-3 group-hover:text-[#FF7014] transition-colors">{exam.name}</h3>
                                            <div className="relative space-y-1.5 mb-5">
                                                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                                                    <CalendarDays className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" /> {exam.month}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                                                    <Users className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" /> {exam.applicants} aspirants
                                                </div>
                                            </div>
                                            <span className="relative mt-auto inline-flex items-center gap-1.5 text-xs font-extrabold text-[#164A83] dark:text-sky-300 group-hover:text-[#FF7014] transition-colors">
                                                Start Preparing <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                            </span>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* ================================================================
                ALL CATEGORIES
               ================================================================ */}
            <section ref={resultsRef} className="relative py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#060D1A] overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 scroll-mt-20">
                <HomeSectionBackdrop variant="a" />
                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <div className="text-center max-w-2xl mx-auto mb-9">
                        <SectionBadge>Browse by Category</SectionBadge>
                        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12] mb-3">
                            {searchQuery ? (
                                <>
                                    Results for <span className="text-[#FF7014]">&ldquo;{searchQuery}&rdquo;</span>
                                </>
                            ) : (
                                <>
                                    All Exam <span className="text-[#FF7014]">Categories</span>
                                </>
                            )}
                        </h2>
                        <p className="text-base text-slate-600 dark:text-slate-300 font-medium">
                            {searchQuery
                                ? `${filteredCategories.length} matching ${filteredCategories.length === 1 ? 'category' : 'categories'} found.`
                                : 'Choose your goal — every category has its own marking engine, timers and PYQ archive.'}
                        </p>
                    </div>

                    {/* Filter tabs with sliding pill */}
                    <div className="flex justify-center mb-10">
                        <div className="flex gap-1 p-1.5 rounded-[16px] bg-[#F4F9FE] dark:bg-slate-900 border border-[#164A83]/10 dark:border-slate-800 overflow-x-auto max-w-full" style={{ scrollbarWidth: 'none' }}>
                            {groups.map((g) => {
                                const active = activeGroup === g.key;
                                return (
                                    <button
                                        key={g.key}
                                        type="button"
                                        onClick={() => setActiveGroup(g.key)}
                                        className={`relative shrink-0 px-3.5 sm:px-4 py-2 rounded-[12px] text-xs sm:text-[13px] font-bold transition-colors ${active ? 'text-white' : 'text-[#142B50] dark:text-slate-300 hover:text-[#164A83]'}`}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="exam-group-pill"
                                                className="absolute inset-0 rounded-[12px] bg-[#142B50] dark:bg-[#164A83] shadow-[0_8px_18px_-8px_rgba(20,43,80,0.6)]"
                                                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                            />
                                        )}
                                        <span className="relative z-10 flex items-center gap-1.5">
                                            {g.label}
                                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20' : 'bg-white dark:bg-slate-800 text-slate-500'}`}>
                                                {groupCounts[g.key]}
                                            </span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {filteredCategories.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center py-16 px-6 bg-white dark:bg-slate-900/80 rounded-[22px] border border-dashed border-slate-300 dark:border-slate-700 max-w-xl mx-auto"
                        >
                            <div className="w-16 h-16 mx-auto mb-4 rounded-[18px] bg-[#E5F3FC] dark:bg-[#164A83]/25 flex items-center justify-center text-[#164A83] dark:text-sky-300">
                                <Search className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-extrabold text-[#142B50] dark:text-white mb-2">No exams found</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-5">Try a different keyword like &ldquo;SSC&rdquo;, &ldquo;Police&rdquo; or &ldquo;JEE&rdquo;.</p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery('');
                                    setActiveGroup('all');
                                }}
                                className="inline-flex items-center gap-2 bg-[#142B50] hover:bg-[#164A83] text-white text-sm font-bold px-5 py-2.5 rounded-[12px] transition-colors"
                            >
                                Reset filters
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
                            <AnimatePresence mode="popLayout">
                                {filteredCategories.map((cat, idx) => (
                                    <CategoryCard key={cat.name} cat={cat} index={idx} />
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* ================================================================
                HOW IT WORKS (scroll-drawn timeline)
               ================================================================ */}
            <section className="relative py-16 sm:py-20 lg:py-24 bg-white dark:bg-[#060D1A] overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
                <HomeSectionBackdrop variant="d" />
                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
                        <SectionBadge>3 Simple Steps</SectionBadge>
                        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12] mb-3">
                            From Exam Pick to <span className="text-[#FF7014]">Top Rank</span>
                        </h2>
                        <p className="text-base text-slate-600 dark:text-slate-300 font-medium">The same loop India&apos;s toppers follow — now structured for you.</p>
                    </div>

                    <div ref={stepsRef} className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {/* Track + progress line (desktop) */}
                        <div className="hidden md:block absolute top-[38px] left-[16%] right-[16%] h-[3px] rounded-full bg-[#E5F3FC] dark:bg-slate-800" />
                        <motion.div
                            style={{ scaleX: lineScale }}
                            className="hidden md:block absolute top-[38px] left-[16%] right-[16%] h-[3px] rounded-full bg-gradient-to-r from-[#164A83] via-[#FF7014] to-[#164A83] origin-left"
                        />

                        {steps.map((step, i) => {
                            const Icon = step.icon;
                            return (
                                <motion.div
                                    key={step.title}
                                    initial={{ opacity: 0, y: 28 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-80px' }}
                                    transition={{ duration: 0.5, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative flex flex-col items-center text-center"
                                >
                                    <div className="relative z-10 mb-6">
                                        <motion.div
                                            whileHover={{ rotate: -8, scale: 1.06 }}
                                            className="w-[78px] h-[78px] rounded-[22px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-[0_14px_30px_-14px_rgba(20,43,80,0.3)] flex items-center justify-center text-[#164A83] dark:text-sky-300"
                                        >
                                            <Icon className="w-8 h-8" />
                                        </motion.div>
                                        <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#FF7014] text-white text-xs font-extrabold flex items-center justify-center shadow-md">
                                            {i + 1}
                                        </span>
                                    </div>
                                    <div className="bg-white/90 dark:bg-slate-900/90 rounded-[18px] border border-slate-200/90 dark:border-slate-800 p-6 shadow-[0_8px_24px_-14px_rgba(20,43,80,0.12)] w-full">
                                        <h3 className="text-lg sm:text-xl font-extrabold text-[#142B50] dark:text-white mb-2">{step.title}</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{step.desc}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Feature checklist strip */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45 }}
                        className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-3"
                    >
                        {['Bilingual English / हिन्दी', 'Detailed step-by-step solutions', 'All-India rank & percentile', 'Works on mobile data'].map((f) => (
                            <span key={f} className="inline-flex items-center gap-2 text-sm font-bold text-[#142B50] dark:text-slate-200">
                                <CheckCircle2 className="w-4 h-4 text-[#FF7014]" /> {f}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ================================================================
                CTA with pop-out cutout
               ================================================================ */}
            <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 bg-white dark:bg-[#060D1A] overflow-hidden">
                <HomeSectionBackdrop variant="b" />
                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="relative rounded-[28px] bg-gradient-to-br from-[#142B50] via-[#163A6B] to-[#0F2242] text-white shadow-[0_30px_70px_-24px_rgba(20,43,80,0.55)] border border-white/10"
                    >
                        {/* Clipped decorative layer */}
                        <div className="absolute inset-0 rounded-[28px] overflow-hidden pointer-events-none">
                            <div
                                className="absolute inset-0 opacity-[0.12]"
                                style={{
                                    backgroundImage:
                                        'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
                                    backgroundSize: '40px 40px',
                                    maskImage: 'radial-gradient(ellipse 70% 80% at 30% 50%, #000 30%, transparent 100%)',
                                    WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 30% 50%, #000 30%, transparent 100%)',
                                }}
                            />
                            <motion.div
                                animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
                                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute -right-20 -bottom-24 w-[420px] h-[420px] rounded-full bg-[#FF7014]/40 blur-[90px]"
                            />
                            <div className="absolute -left-16 -top-20 w-[300px] h-[300px] rounded-full bg-sky-400/20 blur-[80px]" />
                        </div>

                        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
                            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-[0.14em] text-sky-100 mb-5">
                                    <BellRing className="w-3.5 h-3.5 text-[#FF7014]" /> Didn&apos;t find your exam?
                                </div>
                                <h2 className="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold tracking-[-0.025em] leading-[1.1] mb-4">
                                    We&apos;re adding new exams <span className="text-[#FF9A52]">every month.</span>
                                </h2>
                                <p className="text-sm sm:text-base text-sky-100/85 font-medium leading-relaxed mb-7 max-w-lg">
                                    Create your free account and get notified the moment mock tests for your target exam go live — plus instant access to free diagnostic tests today.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <Link
                                        href="/signup"
                                        className="group inline-flex items-center justify-center gap-2 bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-sm sm:text-[15px] px-7 py-3.5 rounded-[12px] shadow-[0_14px_30px_-10px_rgba(255,112,20,0.75)] transition-all hover:-translate-y-0.5"
                                    >
                                        Register Free <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                    <Link
                                        href="/free-mock-tests"
                                        className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm sm:text-[15px] px-6 py-3.5 rounded-[12px] backdrop-blur-sm transition-colors"
                                    >
                                        <Sparkles className="w-4 h-4 text-[#FDE047]" /> Try a Free Mock
                                    </Link>
                                </div>
                            </div>

                            {/* Pop-out student cutout */}
                            <div className="hidden lg:block lg:col-span-5 relative h-full min-h-[320px]">
                                <motion.div
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                                    className="absolute bottom-0 right-4 w-[380px] xl:w-[430px]"
                                >
                                    <Image
                                        src={CTA_CUTOUT}
                                        alt="Indian student in ExamBoost hoodie practicing a mock test on his laptop"
                                        width={1024}
                                        height={935}
                                        sizes="400px"
                                        className="w-full h-auto object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.35)] rounded-br-[28px]"
                                    />
                                </motion.div>
                                <motion.div
                                    animate={reduce ? undefined : { y: [0, -8, 0] }}
                                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                                    className="absolute top-6 left-0 bg-white text-[#142B50] rounded-[14px] px-3.5 py-2.5 shadow-xl flex items-center gap-2.5 z-10"
                                >
                                    <span className="w-8 h-8 rounded-[9px] bg-[#E5F3FC] text-[#164A83] flex items-center justify-center">
                                        <BellRing className="w-4 h-4" />
                                    </span>
                                    <div>
                                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">New Series Live</div>
                                        <div className="text-xs font-extrabold">RRB NTPC 2027 Mocks</div>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <style jsx global>{`
                @keyframes exams-marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .exams-marquee {
                    animation: exams-marquee 38s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    .exams-marquee { animation: none; }
                }
            `}</style>
        </div>
    );
}
