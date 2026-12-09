"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    animate,
    motion,
    useInView,
    useReducedMotion,
    useScroll,
    useTransform,
} from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Atom,
    Award,
    BarChart3,
    BookOpen,
    BookOpenCheck,
    Briefcase,
    Building2,
    CheckCircle2,
    ChevronRight,
    Compass,
    FileCheck2,
    GraduationCap,
    HeartHandshake,
    Landmark,
    Layers,
    MonitorCheck,
    Presentation,
    RefreshCw,
    Scale,
    Shield,
    ShieldCheck,
    Sparkles,
    Stethoscope,
    Target,
    Train,
    Trophy,
    type LucideIcon,
} from "lucide-react";
import {
    AboutDashboardIllustration,
    AnalyticsSvgIcon,
    FlexiblePracticeSvgIcon,
    Mission3DIcon,
    MultipleGoalsSvgIcon,
    RealExamSvgIcon,
    Rocket3DScene,
    Vision3DIcon,
    WaveDivider,
} from "./AboutIllustrations";

/* -------------------------------------------------------------------------- */
/*                                  HELPERS                                   */
/* -------------------------------------------------------------------------- */

function AnimatedCounter({
    to,
    suffix = "",
}: {
    to: number;
    suffix?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    const reduce = useReducedMotion();
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!inView) return;
        if (reduce) {
            setValue(to);
            return;
        }
        const controls = animate(0, to, {
            duration: 1.4,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => setValue(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, to, reduce]);

    return (
        <span ref={ref}>
            {value.toLocaleString("en-IN")}
            {suffix}
        </span>
    );
}

function GridOverlay({
    opacityClass = "opacity-75 dark:opacity-20",
}: {
    opacityClass?: string;
}) {
    return (
        <div
            aria-hidden="true"
            className={`absolute inset-0 pointer-events-none z-0 ${opacityClass}`}
            style={{
                backgroundImage:
                    "linear-gradient(to right, rgba(22, 74, 131, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 74, 131, 0.045) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
                maskImage:
                    "radial-gradient(ellipse 90% 80% at 50% 45%, #000 50%, transparent 100%)",
                WebkitMaskImage:
                    "radial-gradient(ellipse 90% 80% at 50% 45%, #000 50%, transparent 100%)",
            }}
        />
    );
}

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

interface WhyChooseCard {
    num: string;
    title: string;
    tag: string;
    description: string;
    accent: string;
    renderIcon: () => React.ReactNode;
    renderSignature: () => React.ReactNode;
}

const whyChooseItems: WhyChooseCard[] = [
    {
        num: "01",
        tag: "Authentic Terminal",
        title: "Real Exam Interface",
        description:
            "Practice inside an NTA and TCS iON style CBT workspace—complete with question status palettes, review flags, and live countdown timers.",
        accent: "#164A83",
        renderIcon: () => <RealExamSvgIcon />,
        renderSignature: () => (
            <div className="flex flex-wrap items-center justify-between gap-x-2.5 gap-y-1.5 text-[11px] font-bold text-[#142B50] dark:text-slate-200 bg-[#F4F9FE] dark:bg-slate-800/80 px-2.5 sm:px-3 py-2 rounded-[12px] border border-[#164A83]/12 dark:border-slate-700">
                <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Answered
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF7014]" />
                    Marked
                </span>
                <span className="text-[#164A83] dark:text-sky-300 font-extrabold">
                    CBT Ready
                </span>
            </div>
        ),
    },
    {
        num: "02",
        tag: "Diagnostic Clarity",
        title: "Detailed Analytics",
        description:
            "Go beyond raw scores with chapter-level accuracy breakdowns, per-question time telemetry, and clear performance benchmarks after every test.",
        accent: "#FF7014",
        renderIcon: () => <AnalyticsSvgIcon />,
        renderSignature: () => (
            <div className="flex items-center justify-between gap-3 bg-[#FFF8F2] dark:bg-slate-800/80 px-3 py-2 rounded-[12px] border border-[#FF7014]/20 dark:border-slate-700">
                <div className="flex items-end gap-1 h-4">
                    <span className="w-1.5 h-2 rounded-sm bg-[#164A83]/45" />
                    <span className="w-1.5 h-3 rounded-sm bg-[#164A83]" />
                    <span className="w-1.5 h-2.5 rounded-sm bg-[#142B50] dark:bg-sky-300" />
                    <span className="w-1.5 h-4 rounded-sm bg-[#FF7014]" />
                </div>
                <span className="text-[11px] font-extrabold text-[#142B50] dark:text-slate-200">
                    Speed &amp; Accuracy Report
                </span>
            </div>
        ),
    },
    {
        num: "03",
        tag: "Seamless Access",
        title: "Flexible Practice",
        description:
            "Attempt full-length timed simulations on desktop or switch to quick chapter and topic drills on mobile whenever your study schedule allows.",
        accent: "#0891B2",
        renderIcon: () => <FlexiblePracticeSvgIcon />,
        renderSignature: () => (
            <div className="flex items-center justify-between gap-2 bg-[#F2FBFE] dark:bg-slate-800/80 px-3 py-2 rounded-[12px] border border-cyan-600/20 dark:border-slate-700 text-[11px] font-bold text-[#142B50] dark:text-slate-200">
                <span>Desktop &amp; Mobile</span>
                <span className="px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-cyan-600/20 text-[#0891B2] dark:text-cyan-300 text-[10px] font-extrabold">
                    Synced Progress
                </span>
            </div>
        ),
    },
    {
        num: "04",
        tag: "12+ Exam Verticals",
        title: "Multiple Exam Categories",
        description:
            "Prepare across Engineering, Medical, UPSC, SSC, Banking, Railways, State PSC, Police, Law, MBA, Teaching, and CUET from one account.",
        accent: "#4F46E5",
        renderIcon: () => <MultipleGoalsSvgIcon />,
        renderSignature: () => (
            <div className="flex items-center gap-1.5 flex-wrap">
                {["JEE", "NEET", "UPSC", "SSC", "Banking"].map((tag) => (
                    <span
                        key={tag}
                        className="px-2 py-1 rounded-[8px] bg-[#F4F5FF] dark:bg-slate-800 border border-indigo-500/15 dark:border-slate-700 text-[10px] font-extrabold text-[#142B50] dark:text-slate-200"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        ),
    },
];

const platformCapabilities = [
    {
        title: "Full-Length Mock Tests",
        detail: "Complete syllabus simulations calibrated to official exam patterns, marking rules, and timers.",
    },
    {
        title: "Previous Year Questions",
        detail: "Structured PYQ archives to help you understand real exam difficulty and recurring concepts.",
    },
    {
        title: "Chapter-wise Tests",
        detail: "Targeted chapter assessments to strengthen core concepts before attempting full mocks.",
    },
    {
        title: "Topic-wise Practice",
        detail: "Focused sub-topic drills designed to fix recurring mistakes and build problem-solving speed.",
    },
    {
        title: "Performance Analytics",
        detail: "Subject-wise accuracy, time-per-question tracking, and post-test score insights.",
    },
    {
        title: "Personalized Study Plans",
        detail: "Structured weak-area revision guidance highlighting what topics to practice next.",
    },
];

const examCategories: {
    name: string;
    href: string;
    icon: LucideIcon;
    accent: string;
    subtitle: string;
}[] = [
    { name: "Engineering – JEE", href: "/exams/engineering-entrance", icon: Atom, accent: "#164A83", subtitle: "JEE Main & Advanced" },
    { name: "Medical – NEET", href: "/exams/medical-entrance", icon: Stethoscope, accent: "#E11D48", subtitle: "NEET UG & AIIMS" },
    { name: "UPSC", href: "/exams/upsc-civil-services", icon: Landmark, accent: "#0F766E", subtitle: "CSE, CDS & CAPF" },
    { name: "SSC", href: "/exams/ssc-exams", icon: Building2, accent: "#FF7014", subtitle: "CGL, CHSL, MTS & CPO" },
    { name: "Banking", href: "/exams/banking", icon: Briefcase, accent: "#4F46E5", subtitle: "IBPS, SBI & RBI" },
    { name: "Railways", href: "/exams/railways", icon: Train, accent: "#0891B2", subtitle: "RRB NTPC, ALP & Group D" },
    { name: "State PSC", href: "/exams/state-psc", icon: BookOpen, accent: "#0D9488", subtitle: "UPPSC, BPSC & RPSC" },
    { name: "Police", href: "/exams/police", icon: Shield, accent: "#DC2626", subtitle: "Constable & SI Exams" },
    { name: "Law", href: "/exams/law", icon: Scale, accent: "#475569", subtitle: "CLAT & AILET" },
    { name: "MBA", href: "/exams/mba", icon: Presentation, accent: "#C026D3", subtitle: "CAT & Management" },
    { name: "Teaching", href: "/exams/teaching", icon: GraduationCap, accent: "#CA8A04", subtitle: "CTET & State TET" },
    { name: "CUET", href: "/exams/cuet", icon: Compass, accent: "#7C3AED", subtitle: "CUET UG & PG" },
];

const commitmentPillars = [
    {
        num: "01",
        icon: HeartHandshake,
        title: "Accessible Exam Preparation",
        desc: "Bringing quality online test series and realistic CBT practice to students across metro cities, towns, and rural districts.",
    },
    {
        num: "02",
        icon: ShieldCheck,
        title: "Reliable Practice Experiences",
        desc: "Clean, fast-loading exam terminals designed so learners stay focused on solving questions without technical friction.",
    },
    {
        num: "03",
        icon: FileCheck2,
        title: "Quality Question Sets",
        desc: "Carefully structured mock papers and previous year questions aligned with official syllabi and updated exam patterns.",
    },
    {
        num: "04",
        icon: RefreshCw,
        title: "Continuous Platform Improvement",
        desc: "Ongoing enhancements to exam interfaces, analytics clarity, and bilingual support as exam notifications evolve.",
    },
    {
        num: "05",
        icon: BookOpenCheck,
        title: "Student-Focused Learning Tools",
        desc: "Step-by-step explanations, chapter drills, and actionable post-test reports built around real student study habits.",
    },
];

/* Verified platform scope figures present directly in ExamBoost's codebase and /exams catalog */
const verifiedPlatformStats = [
    { to: 12, suffix: "", label: "Exam Categories", sub: "Engineering to Civil Services", icon: Layers },
    { to: 10000, suffix: "+", label: "Mock Tests", sub: "Published across exam tracks", icon: Target },
    { to: 6, suffix: "", label: "Core Study Modes", sub: "Mocks, PYQs, Drills & Plans", icon: Sparkles },
];

/* -------------------------------------------------------------------------- */
/*                               PAGE COMPONENT                               */
/* -------------------------------------------------------------------------- */

export default function AboutClient() {
    const reduce = useReducedMotion();

    /* Subtle scroll parallax for Hero organic backdrop & Section 04 dashboard */
    const heroRef = useRef<HTMLElement>(null);
    const { scrollYProgress: heroScroll } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });
    const heroBlobY = useTransform(heroScroll, [0, 1], reduce ? [0, 0] : [0, 32]);

    const offerRef = useRef<HTMLElement>(null);
    const { scrollYProgress: offerScroll } = useScroll({
        target: offerRef,
        offset: ["start end", "end start"],
    });
    const dashboardY = useTransform(offerScroll, [0, 1], reduce ? [0, 0] : [26, -26]);

    /* Horizontal Showcase controls for Section 03 */
    const showcaseRef = useRef<HTMLDivElement>(null);
    const programmaticTargetRef = useRef<number | null>(null);
    const programmaticTimerRef = useRef<number | null>(null);
    const [activeCardIdx, setActiveCardIdx] = useState(0);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const updateShowcaseScroll = useCallback(() => {
        const el = showcaseRef.current;
        if (!el) return;
        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
        setCanScrollLeft(el.scrollLeft > 12);
        setCanScrollRight(maxScroll > 12 && el.scrollLeft < maxScroll - 12);
        if (programmaticTargetRef.current !== null) return;
        const progress = maxScroll > 0 ? el.scrollLeft / maxScroll : 0;
        const idx = Math.min(
            whyChooseItems.length - 1,
            Math.max(0, Math.round(progress * (whyChooseItems.length - 1)))
        );
        setActiveCardIdx(idx);
    }, []);

    useEffect(() => {
        const el = showcaseRef.current;
        if (!el) return;
        updateShowcaseScroll();
        el.addEventListener("scroll", updateShowcaseScroll, { passive: true });
        window.addEventListener("resize", updateShowcaseScroll, { passive: true });
        return () => {
            el.removeEventListener("scroll", updateShowcaseScroll);
            window.removeEventListener("resize", updateShowcaseScroll);
            if (programmaticTimerRef.current !== null) {
                window.clearTimeout(programmaticTimerRef.current);
            }
        };
    }, [updateShowcaseScroll]);

    const scrollToCard = (index: number) => {
        const el = showcaseRef.current;
        if (!el) return;
        const clamped = Math.max(0, Math.min(whyChooseItems.length - 1, index));
        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
        const cards = el.querySelectorAll<HTMLElement>("[data-showcase-card]");
        const targetCard = cards[clamped];
        const targetLeft = targetCard
            ? Math.min(maxScroll, Math.max(0, targetCard.offsetLeft - el.offsetLeft - 4))
            : maxScroll > 0
                ? Math.round((clamped / (whyChooseItems.length - 1)) * maxScroll)
                : 0;

        programmaticTargetRef.current = clamped;
        if (programmaticTimerRef.current !== null) {
            window.clearTimeout(programmaticTimerRef.current);
        }
        setActiveCardIdx(clamped);
        setCanScrollLeft(targetLeft > 12);
        setCanScrollRight(maxScroll > 12 && targetLeft < maxScroll - 12);

        el.scrollTo({
            left: targetLeft,
            behavior: reduce ? "auto" : "smooth",
        });

        programmaticTimerRef.current = window.setTimeout(() => {
            programmaticTargetRef.current = null;
            programmaticTimerRef.current = null;
        }, 550);
    };

    return (
        <div className="min-h-screen w-full bg-white dark:bg-[#060D1A] font-sans selection:bg-[#164A83] selection:text-white overflow-x-clip flex flex-col">
            {/* =====================================================================
                SECTION 01: ABOUT EXAMBOOST (EDITORIAL SPLIT LAYOUT)
               ===================================================================== */}
            <section
                ref={heroRef}
                className="relative w-full bg-white dark:bg-[#060D1A] pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20 overflow-hidden"
            >
                <GridOverlay />

                {/* Soft Radial Highlight + Organic Abstract Blobs */}
                <motion.div
                    style={{ y: heroBlobY }}
                    aria-hidden="true"
                    className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#E5F3FC]/80 dark:bg-[#164A83]/20 blur-3xl pointer-events-none z-0"
                />
                <div
                    aria-hidden="true"
                    className="absolute top-1/3 -left-28 w-[340px] h-[340px] rounded-full bg-[#EDF7FD]/90 dark:bg-[#164A83]/10 blur-3xl pointer-events-none z-0"
                />

                {/* Flowing Blue Wave Ribbon */}
                <svg
                    className="absolute inset-x-0 bottom-0 w-full h-[86%] pointer-events-none select-none z-0"
                    viewBox="0 0 1440 760"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M -120 620 C 200 540, 480 220, 860 280 C 1140 325, 1310 175, 1560 120"
                        fill="none"
                        stroke="#E5F3FC"
                        strokeWidth="145"
                        strokeLinecap="round"
                        className="dark:opacity-[0.07]"
                    />
                    <path
                        d="M -120 555 C 200 475, 480 155, 860 215 C 1140 260, 1310 110, 1560 55"
                        fill="none"
                        stroke="#164A83"
                        strokeWidth="1.2"
                        strokeOpacity="0.11"
                    />
                    <path
                        d="M 280 740 C 560 650, 840 465, 1200 520 C 1340 540, 1450 490, 1560 440"
                        fill="none"
                        stroke="#EDF7FD"
                        strokeWidth="95"
                        strokeLinecap="round"
                        className="dark:opacity-[0.05]"
                    />
                </svg>

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
                        {/* Left Editorial Column (6 cols) */}
                        <div className="lg:col-span-6 flex flex-col items-start text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35 }}
                                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-5"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                ABOUT EXAMBOOST
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.05 }}
                                className="text-[2.1rem] min-[400px]:text-[2.45rem] sm:text-5xl lg:text-[3.1rem] xl:text-[3.55rem] font-sans font-extrabold text-[#142B50] dark:text-white leading-[1.09] tracking-[-0.028em] mb-5"
                            >
                                Empowering{" "}
                                <span className="text-[#FF7014]">Every Student</span>{" "}
                                to Achieve{" "}
                                <span className="relative inline-block text-[#FF7014]">
                                    More
                                    <svg
                                        className="absolute -bottom-2 left-0 w-full h-3 text-[#FF7014]/70 pointer-events-none"
                                        viewBox="0 0 140 12"
                                        preserveAspectRatio="none"
                                        aria-hidden="true"
                                    >
                                        <motion.path
                                            d="M 3 9 C 45 2, 95 2, 137 8"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3.5"
                                            strokeLinecap="round"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 0.85, delay: 0.4 }}
                                        />
                                    </svg>
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.1 }}
                                className="text-[15.5px] sm:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed font-medium mb-4 max-w-xl"
                            >
                                ExamBoost is an online examination and test-series platform built to help competitive exam aspirants practice smarter, master real computer-based test interfaces, and convert daily effort into exam-day readiness.
                            </motion.p>

                            <motion.p
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.14 }}
                                className="text-sm sm:text-[15px] text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-8 max-w-xl"
                            >
                                By combining authentic mock test simulations, structured previous year questions, and actionable performance analytics across 12 exam categories, we make disciplined exam preparation accessible to learners everywhere.
                            </motion.p>

                            {/* Two CTA Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.18 }}
                                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-8"
                            >
                                <Link
                                    href="/free-mock-tests"
                                    className="group inline-flex items-center justify-center gap-2 bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-sm sm:text-[15px] px-7 py-3.5 rounded-[12px] shadow-[0_12px_26px_-10px_rgba(255,112,20,0.65)] transition-all duration-200 hover:-translate-y-0.5"
                                >
                                    Start Practicing
                                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                </Link>
                                <Link
                                    href="#what-we-offer"
                                    className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900 hover:bg-[#E5F3FC] dark:hover:bg-slate-800 text-[#142B50] dark:text-white font-bold text-sm sm:text-[15px] px-6 py-3.5 rounded-[12px] border border-slate-200 dark:border-slate-700 hover:border-[#164A83]/35 transition-all duration-200"
                                >
                                    Explore Features
                                </Link>
                            </motion.div>

                            {/* Grounded Editorial Highlights */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.24 }}
                                className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-5 border-t border-slate-200/80 dark:border-slate-800 w-full"
                            >
                                {[
                                    { icon: MonitorCheck, label: "Real CBT Interface" },
                                    { icon: FileCheck2, label: "Previous Year Papers" },
                                    { icon: BarChart3, label: "Detailed Analytics" },
                                ].map(({ icon: Icon, label }) => (
                                    <div
                                        key={label}
                                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#142B50] dark:text-slate-300"
                                    >
                                        <span className="w-6 h-6 rounded-[8px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center">
                                            <Icon className="w-3.5 h-3.5" />
                                        </span>
                                        {label}
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Right Layered Composition: Transparent Girl-with-Book Cutout + Organic Shape + Arrows + Success Sticker */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.12 }}
                            className="lg:col-span-6 relative pt-2 sm:pt-4"
                        >
                            <div className="relative mx-auto max-w-[360px] min-[400px]:max-w-[420px] sm:max-w-[500px] lg:max-w-[530px] flex items-end justify-center pt-10 sm:pt-8">
                                {/* Organic Light-Blue Layered Background Shapes */}
                                <svg
                                    viewBox="0 0 520 500"
                                    fill="none"
                                    aria-hidden="true"
                                    className="absolute inset-x-0 bottom-0 w-full h-[94%] pointer-events-none -z-10"
                                >
                                    <path
                                        d="M 74 205 C 62 98, 150 30, 265 36 C 380 42, 460 118, 468 234 C 476 346, 460 462, 422 484 C 362 496, 156 496, 94 482 C 58 462, 84 306, 74 205 Z"
                                        fill="#E5F3FC"
                                        className="dark:fill-[#164A83]/25"
                                    />
                                    <path
                                        d="M 105 235 C 96 146, 174 82, 272 86 C 368 90, 428 158, 434 252 C 440 342, 426 446, 396 466 C 344 476, 176 476, 124 464 C 94 446, 114 324, 105 235 Z"
                                        fill="#EDF7FD"
                                        stroke="#164A83"
                                        strokeOpacity="0.11"
                                        strokeWidth="1.5"
                                        className="dark:fill-[#164A83]/15"
                                    />
                                </svg>

                                {/* Floating Decorative Looped Arrow (Top-Left) */}
                                <motion.svg
                                    animate={reduce ? undefined : { y: [0, -5, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute left-0 sm:left-3 top-14 sm:top-16 w-12 h-12 sm:w-20 sm:h-20 text-[#142B50] dark:text-sky-200 pointer-events-none select-none z-20"
                                    viewBox="0 0 120 110"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <motion.path
                                        d="M 22 96 C 48 86, 68 62, 62 42 C 56 24, 28 28, 30 46 C 32 64, 72 56, 102 22"
                                        stroke="currentColor"
                                        strokeWidth="3.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 1, delay: 0.3 }}
                                    />
                                    <motion.path
                                        d="M 86 24 L 103 21 L 100 38"
                                        stroke="currentColor"
                                        strokeWidth="3.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 0.4, delay: 1.15 }}
                                    />
                                </motion.svg>

                                {/* Decorative Curved Orange Dashed Arrow (Bottom-Left) */}
                                <motion.svg
                                    animate={reduce ? undefined : { x: [0, 4, 0] }}
                                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                                    className="hidden sm:block absolute left-1 bottom-14 w-14 h-14 text-[#FF7014] pointer-events-none select-none z-20"
                                    viewBox="0 0 80 80"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M 12 62 C 18 36, 38 24, 62 24"
                                        stroke="currentColor"
                                        strokeWidth="2.8"
                                        strokeDasharray="4 5"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M 52 16 L 64 24 L 54 33"
                                        stroke="currentColor"
                                        strokeWidth="2.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </motion.svg>

                                {/* Floating Success Sticker (Top-Right) */}
                                <motion.div
                                    animate={reduce ? undefined : { y: [0, -6, 0] }}
                                    transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute right-1 sm:right-2 top-0 sm:top-5 pointer-events-none select-none z-20 -rotate-6"
                                    aria-hidden="true"
                                >
                                    <div className="relative flex items-center justify-center px-1.5 sm:px-2 py-1">
                                        <svg
                                            className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] overflow-visible"
                                            viewBox="0 0 160 80"
                                            fill="none"
                                        >
                                            <ellipse
                                                cx="80"
                                                cy="40"
                                                rx="64"
                                                ry="30"
                                                transform="rotate(-14 80 40)"
                                                stroke="#FF7014"
                                                strokeOpacity="0.45"
                                                strokeWidth="1.8"
                                                strokeDasharray="4 4"
                                            />
                                            <path
                                                d="M 136 6 L 139 14 L 147 17 L 139 20 L 136 28 L 133 20 L 125 17 L 133 14 Z"
                                                fill="#FACC15"
                                            />
                                        </svg>

                                        <div className="relative z-10 bg-white dark:bg-slate-900 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-[14px] sm:rounded-[15px] border border-slate-200/90 dark:border-slate-700 shadow-[0_10px_24px_-6px_rgba(20,43,80,0.16)] flex items-center gap-2">
                                            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-[8px] sm:rounded-[9px] bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#FF7014] flex items-center justify-center shrink-0">
                                                <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            </span>
                                            <div className="leading-tight text-left">
                                                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                                    Exam Ready
                                                </div>
                                                <div className="text-[11px] sm:text-[13px] font-extrabold text-[#142B50] dark:text-white">
                                                    Success Built Daily
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Supplied Girl-with-Book Cutout wearing ExamBoost Navy Hoodie */}
                                <motion.div
                                    animate={reduce ? undefined : { y: [0, -5, 0] }}
                                    transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                                    className="relative z-10 w-[86%] sm:w-[82%] flex justify-center"
                                >
                                    <Image
                                        src="/about/about-hero-cutout.png"
                                        alt="Smiling student wearing ExamBoost navy hoodie holding an open About guide"
                                        width={972}
                                        height={1024}
                                        priority
                                        sizes="(max-width: 1024px) 90vw, 500px"
                                        className="w-full h-auto block object-contain select-none drop-shadow-[0_18px_28px_rgba(20,43,80,0.15)]"
                                    />
                                </motion.div>

                                {/* Grounded Horizon Line */}
                                <div className="absolute inset-x-3 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#164A83]/25 to-transparent z-10" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Smooth Layered Wave Transition: White -> Light Blue */}
            <WaveDivider direction="toLightBlue" />

            {/* =====================================================================
                SECTION 02: OUR MISSION & VISION (WIDE LIGHT-BLUE ASYMMETRICAL SECTION)
               ===================================================================== */}
            <section className="relative py-16 sm:py-20 lg:py-24 bg-[#EDF7FD] dark:bg-[#081529] overflow-hidden">
                <GridOverlay opacityClass="opacity-65 dark:opacity-15" />

                {/* Organic Soft Highlights & Flowing White Wave */}
                <div
                    aria-hidden="true"
                    className="absolute -bottom-24 left-1/4 w-[460px] h-[460px] rounded-full bg-white/50 dark:bg-[#164A83]/15 blur-3xl pointer-events-none z-0"
                />
                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
                    viewBox="0 0 1440 620"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M -100 130 C 260 40, 560 280, 960 180 C 1220 115, 1360 210, 1560 155"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.65"
                        strokeWidth="115"
                        strokeLinecap="round"
                        className="dark:opacity-[0.04]"
                    />
                    <path
                        d="M -80 510 C 310 420, 680 560, 1080 430 C 1280 365, 1410 425, 1560 390"
                        fill="none"
                        stroke="#164A83"
                        strokeOpacity="0.1"
                        strokeWidth="1.2"
                        strokeDasharray="6 6"
                    />
                </svg>

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                        {/* Left 5 Cols */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.45 }}
                            className="lg:col-span-5 relative"
                        >
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#164A83]/30 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-5 shadow-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                PURPOSE &amp; DIRECTION
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-[2.7rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12] mb-5">
                                Our Mission is to{" "}
                                <span className="text-[#FF7014]">Empower Every Student.</span>
                            </h2>

                            <p className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-7 max-w-lg">
                                Serious exam preparation should never depend on city size or expensive classroom coaching. We build dependable test technology and clear diagnostics so every aspirant competes with clarity.
                            </p>

                            {/* Decorative Curved Hand-Drawn Arrow */}
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.55, ease: "easeOut" }}
                                className="hidden lg:flex items-center gap-3 text-[#142B50] dark:text-sky-200"
                            >
                                <svg className="w-24 h-12 shrink-0" viewBox="0 0 120 60" fill="none" aria-hidden="true">
                                    <path
                                        d="M 8 42 C 36 48, 72 34, 108 18"
                                        stroke="currentColor"
                                        strokeWidth="2.6"
                                        strokeLinecap="round"
                                        strokeDasharray="5 5"
                                    />
                                    <path
                                        d="M 96 14 L 110 17 L 102 30"
                                        stroke="#FF7014"
                                        strokeWidth="2.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                <span className="text-xs font-extrabold uppercase tracking-wider text-[#164A83] dark:text-sky-300">
                                    What Drives ExamBoost
                                </span>
                            </motion.div>
                        </motion.div>

                        {/* Right 7 Cols: Two Distinct Premium Cards with 3D Icons */}
                        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-start">
                            {/* Card 1: Mission (Architectural Bright White Surface with Sky Corner Tint) */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.45 }}
                                className="group relative bg-white dark:bg-slate-900/95 rounded-[26px] p-6 sm:p-8 lg:p-6 xl:p-8 border border-[#164A83]/15 dark:border-slate-800 shadow-[0_18px_42px_-16px_rgba(20,43,80,0.14)] hover:shadow-[0_26px_54px_-16px_rgba(20,43,80,0.22)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                            >
                                <div
                                    aria-hidden="true"
                                    className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-[#E5F3FC]/80 dark:bg-[#164A83]/20 pointer-events-none"
                                />
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between gap-4 mb-6">
                                        <Mission3DIcon />
                                        <span className="px-3 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold uppercase tracking-wider border border-[#164A83]/10">
                                            01 &bull; Mission
                                        </span>
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#142B50] dark:text-white mb-3 tracking-tight">
                                        Equal Access to Real Practice
                                    </h3>
                                    <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                                        Deliver authentic computer-based mock tests, structured previous year papers, and transparent performance feedback so every student spots gaps early and improves systematically.
                                    </p>
                                </div>

                                <div className="relative z-10 mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs font-extrabold text-[#164A83] dark:text-sky-300">
                                    <span className="inline-flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-[#FF7014]" />
                                        Desktop &amp; mobile ready
                                    </span>
                                    <span className="w-6 h-[2px] rounded-full bg-[#FF7014] group-hover:w-10 transition-all duration-300" />
                                </div>
                            </motion.div>

                            {/* Card 2: Vision (Deep Navy Editorial Surface — Offset Asymmetry & Distinct Treatment) */}
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.45, delay: 0.1 }}
                                className="group relative md:mt-6 bg-gradient-to-br from-[#142B50] via-[#173664] to-[#0D1E3B] text-white rounded-[26px] p-6 sm:p-8 lg:p-6 xl:p-8 border border-white/10 shadow-[0_22px_50px_-16px_rgba(20,43,80,0.46)] hover:shadow-[0_30px_60px_-16px_rgba(20,43,80,0.6)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                            >
                                <div
                                    aria-hidden="true"
                                    className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-[#FF7014]/20 blur-2xl pointer-events-none"
                                />
                                <svg
                                    aria-hidden="true"
                                    className="absolute right-0 bottom-0 w-40 h-40 opacity-15 pointer-events-none"
                                    viewBox="0 0 160 160"
                                    fill="none"
                                >
                                    <circle cx="140" cy="140" r="85" stroke="#FFFFFF" strokeWidth="1.2" />
                                    <circle cx="140" cy="140" r="55" stroke="#FFFFFF" strokeWidth="1.2" />
                                </svg>

                                <div className="relative z-10">
                                    <div className="flex items-center justify-between gap-4 mb-6">
                                        <Vision3DIcon />
                                        <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sky-200 text-[10px] font-extrabold uppercase tracking-wider">
                                            02 &bull; Vision
                                        </span>
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 tracking-tight">
                                        Confidence on Every Exam Day
                                    </h3>
                                    <p className="text-sm sm:text-[15px] text-sky-100/85 font-medium leading-relaxed">
                                        Become India&apos;s most trusted digital exam companion—turning test anxiety into calm, measurable readiness across every major competitive and academic goal.
                                    </p>
                                </div>

                                <div className="relative z-10 mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs font-extrabold text-[#FF9A52]">
                                    <span className="inline-flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-[#FF7014]" />
                                        Built around student outcomes
                                    </span>
                                    <span className="w-6 h-[2px] rounded-full bg-[#FF7014] group-hover:w-10 transition-all duration-300" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Smooth Layered Wave Transition: Light Blue -> White */}
            <WaveDivider direction="toWhite" />

            {/* =====================================================================
                SECTION 03: WHY CHOOSE EXAMBOOST? (ADVANCED HORIZONTAL FEATURE SHOWCASE)
               ===================================================================== */}
            <section className="relative py-20 sm:py-24 lg:py-28 bg-white dark:bg-[#060D1A] border-b border-slate-200/70 dark:border-slate-800/70 overflow-hidden">
                <GridOverlay />

                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
                    viewBox="0 0 1440 760"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M -120 260 C 220 350, 520 165, 880 295 C 1170 400, 1350 280, 1560 335"
                        fill="none"
                        stroke="#E5F3FC"
                        strokeWidth="135"
                        strokeLinecap="round"
                        className="dark:opacity-[0.07]"
                    />
                    <path
                        d="M -120 198 C 220 288, 520 103, 880 233 C 1170 338, 1350 218, 1560 273"
                        fill="none"
                        stroke="#164A83"
                        strokeWidth="1.2"
                        strokeOpacity="0.11"
                    />
                </svg>

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                        {/* Left 4 Cols: Editorial Anchor + Underlined Accent + Horizontal Showcase Controls */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.45 }}
                            className="lg:col-span-4 flex flex-col items-start"
                        >
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                THE EXAMBOOST ADVANTAGE
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12] mb-5">
                                Why Choose{" "}
                                <span className="relative inline-block text-[#FF7014]">
                                    ExamBoost?
                                    <svg
                                        className="absolute -bottom-2 left-0 w-full h-3 text-[#FF7014] pointer-events-none"
                                        viewBox="0 0 210 12"
                                        preserveAspectRatio="none"
                                        aria-hidden="true"
                                    >
                                        <motion.path
                                            d="M 3 9 C 65 2, 145 2, 207 8"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3.5"
                                            strokeLinecap="round"
                                            initial={{ pathLength: 0 }}
                                            whileInView={{ pathLength: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.85, delay: 0.25 }}
                                        />
                                    </svg>
                                </span>
                            </h2>

                            <p className="text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-7 max-w-md">
                                Passive study tools don&apos;t prepare you for exam pressure. ExamBoost pairs realistic CBT conditioning with deep performance insights so every practice session counts.
                            </p>

                            {/* Interactive Pillar Jump Pills */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {whyChooseItems.map((item, idx) => {
                                    const isActive = activeCardIdx === idx;
                                    return (
                                        <button
                                            key={item.num}
                                            type="button"
                                            onClick={() => scrollToCard(idx)}
                                            aria-pressed={isActive}
                                            className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors duration-150 border outline-none focus-visible:ring-2 focus-visible:ring-[#FF7014] ${
                                                isActive
                                                    ? "bg-[#142B50] text-white border-[#142B50] shadow-sm"
                                                    : "bg-white dark:bg-slate-900 text-[#142B50] dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#164A83]/45 hover:bg-[#E5F3FC]/70 dark:hover:bg-slate-800"
                                            }`}
                                        >
                                            {item.num}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Prev / Next Horizontal Showcase Arrows */}
                            <div className="flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => scrollToCard(activeCardIdx - 1)}
                                    disabled={!canScrollLeft}
                                    aria-label="Previous feature card"
                                    className="w-11 h-11 rounded-[12px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-[0_6px_16px_-6px_rgba(20,43,80,0.12)] flex items-center justify-center text-[#142B50] dark:text-white hover:bg-[#E5F3FC] hover:border-[#164A83]/35 transition-all disabled:opacity-35 disabled:cursor-not-allowed"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => scrollToCard(activeCardIdx + 1)}
                                    disabled={!canScrollRight}
                                    aria-label="Next feature card"
                                    className="w-11 h-11 rounded-[12px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-[0_6px_16px_-6px_rgba(20,43,80,0.12)] flex items-center justify-center text-[#142B50] dark:text-white hover:bg-[#E5F3FC] hover:border-[#164A83]/35 transition-all disabled:opacity-35 disabled:cursor-not-allowed"
                                >
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 ml-1">
                                    Scroll or select
                                </span>
                            </div>
                        </motion.div>

                        {/* Right 8 Cols: Horizontal Floating Feature Showcase */}
                        <div className="lg:col-span-8 relative">
                            {/* Soft edge fade on right to cue horizontal scroll */}
                            <div
                                aria-hidden="true"
                                className="hidden lg:block absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-white dark:from-[#060D1A] to-transparent z-20 pointer-events-none"
                            />

                            <div
                                ref={showcaseRef}
                                className="flex items-start gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pt-3 pb-8 px-1 scroll-pl-1"
                                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                            >
                                {whyChooseItems.map((item, idx) => {
                                    const isSelected = activeCardIdx === idx;
                                    const staggerTop =
                                        idx % 2 === 1 ? "md:mt-6" : "md:mt-0";
                                    return (
                                        <motion.div
                                            key={item.title}
                                            data-showcase-card
                                            onClick={() => scrollToCard(idx)}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, margin: "-40px" }}
                                            transition={{ duration: 0.42, delay: idx * 0.08 }}
                                            className={`snap-start shrink-0 w-[calc(100vw-3rem)] max-w-[295px] sm:w-[300px] sm:max-w-none cursor-pointer ${staggerTop}`}
                                        >
                                            <div
                                                className={`group relative h-full min-h-[345px] bg-white dark:bg-slate-900/95 rounded-[26px] p-6 sm:p-7 border transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                                                    isSelected
                                                        ? "border-[#164A83]/45 dark:border-sky-400/50 shadow-[0_22px_48px_-18px_rgba(20,43,80,0.22)]"
                                                        : "border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/35 dark:hover:border-sky-400/35 shadow-[0_18px_42px_-18px_rgba(20,43,80,0.14)] hover:shadow-[0_26px_54px_-18px_rgba(20,43,80,0.22)] hover:-translate-y-2"
                                                }`}
                                            >
                                                {/* Sculpted Organic Corner Glow inside Card */}
                                                <div
                                                    aria-hidden="true"
                                                    className="absolute -right-10 -top-10 w-36 h-36 rounded-full transition-transform duration-500 group-hover:scale-125 pointer-events-none"
                                                    style={{ backgroundColor: `${item.accent}10` }}
                                                />

                                                <div className="relative z-10">
                                                    <div className="flex items-start justify-between gap-3 mb-6">
                                                        <div className="w-16 h-16 rounded-[18px] bg-[#F6FAFE] dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center shadow-sm group-hover:scale-105 group-hover:-rotate-2 transition-transform duration-300">
                                                            {item.renderIcon()}
                                                        </div>
                                                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-extrabold text-[#164A83] dark:text-sky-300 bg-[#E5F3FC] dark:bg-[#164A83]/30 px-2.5 py-1 rounded-full">
                                                            <span
                                                                className="w-1.5 h-1.5 rounded-full"
                                                                style={{ backgroundColor: item.accent }}
                                                            />
                                                            {item.num}
                                                        </span>
                                                    </div>

                                                    <div className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500 mb-1.5">
                                                        {item.tag}
                                                    </div>

                                                    <h3 className="text-xl font-extrabold text-[#142B50] dark:text-white mb-2.5 tracking-tight group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors">
                                                        {item.title}
                                                    </h3>

                                                    <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                                                        {item.description}
                                                    </p>
                                                </div>

                                                <div className="relative z-10 mt-6 pt-4 border-t border-slate-200/75 dark:border-slate-800">
                                                    {item.renderSignature()}
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================================
                SECTION 04: WHAT WE OFFER (TEXT LEFT + DASHBOARD ILLUSTRATION RIGHT)
               ===================================================================== */}
            <section
                id="what-we-offer"
                ref={offerRef}
                className="relative py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-white via-[#F6FAFF] to-white dark:from-[#060D1A] dark:via-[#071224] dark:to-[#060D1A] border-b border-slate-200/70 dark:border-slate-800/70 overflow-hidden scroll-mt-20"
            >
                <GridOverlay />

                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
                    viewBox="0 0 1440 760"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M -120 150 C 190 210, 460 500, 820 430 C 1110 375, 1290 545, 1560 610"
                        fill="none"
                        stroke="#E5F3FC"
                        strokeWidth="140"
                        strokeLinecap="round"
                        className="dark:opacity-[0.07]"
                    />
                    <path
                        d="M -120 88 C 190 148, 460 438, 820 368 C 1110 313, 1290 483, 1560 548"
                        fill="none"
                        stroke="#164A83"
                        strokeWidth="1.2"
                        strokeOpacity="0.1"
                    />
                </svg>

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
                        {/* Left 5 Cols: Actual Platform Capabilities */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.45 }}
                            className="lg:col-span-5"
                        >
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-5">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                WHAT WE OFFER
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-[2.7rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12] mb-4">
                                Everything You Need for{" "}
                                <span className="text-[#FF7014]">Exam Success</span>
                            </h2>

                            <p className="text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-7">
                                One cohesive preparation suite combining timed full mocks, previous year papers, chapter drills, and actionable post-test analytics.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                                {platformCapabilities.map((cap, idx) => (
                                    <motion.div
                                        key={cap.title}
                                        initial={{ opacity: 0, x: -12 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.35, delay: idx * 0.05 }}
                                        className="flex items-start gap-3 bg-white/95 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 rounded-[14px] px-4 py-3 shadow-[0_4px_14px_-8px_rgba(20,43,80,0.08)] hover:border-[#164A83]/30 transition-colors"
                                    >
                                        <span className="w-6 h-6 rounded-[8px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#FF7014] flex items-center justify-center shrink-0 mt-0.5">
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                        </span>
                                        <div>
                                            <div className="text-sm font-extrabold text-[#142B50] dark:text-white leading-snug">
                                                {cap.title}
                                            </div>
                                            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                                                {cap.detail}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Right 7 Cols: Realistic ExamBoost Dashboard Illustration with Subtle Parallax */}
                        <motion.div
                            style={{ y: dashboardY }}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.55 }}
                            className="lg:col-span-7"
                        >
                            <AboutDashboardIllustration />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* =====================================================================
                SECTION 05: EXAMS WE COVER (12 CATEGORIES WITH PROFESSIONAL ICONS)
               ===================================================================== */}
            <section className="relative py-20 sm:py-24 lg:py-28 bg-white dark:bg-[#060D1A] overflow-hidden">
                <GridOverlay />

                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
                    viewBox="0 0 1440 760"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M -120 470 C 240 310, 580 520, 940 340 C 1190 215, 1380 275, 1560 210"
                        fill="none"
                        stroke="#E5F3FC"
                        strokeWidth="130"
                        strokeLinecap="round"
                        className="dark:opacity-[0.07]"
                    />
                    <path
                        d="M -120 408 C 240 248, 580 458, 940 278 C 1190 153, 1380 213, 1560 148"
                        fill="none"
                        stroke="#164A83"
                        strokeWidth="1.2"
                        strokeOpacity="0.1"
                    />
                </svg>

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                EXAMS WE COVER
                            </div>
                            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12] mb-3">
                                One Platform.{" "}
                                <span className="text-[#FF7014]">Multiple Exam Goals.</span>
                            </h2>
                            <p className="text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                                Dedicated test series calibrated to the official exam structure, marking scheme, and sectional pattern of each category.
                            </p>
                        </div>

                        <Link
                            href="/exams"
                            className="group inline-flex items-center gap-2 self-start md:self-auto bg-[#142B50] hover:bg-[#164A83] text-white font-bold text-sm px-5 py-3 rounded-[12px] shadow-[0_10px_24px_-10px_rgba(20,43,80,0.45)] transition-all duration-200 hover:-translate-y-0.5 shrink-0"
                        >
                            View All Exams
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
                        {examCategories.map((cat, idx) => {
                            const Icon = cat.icon;
                            return (
                                <motion.div
                                    key={cat.name}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-40px" }}
                                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                                >
                                    <Link
                                        href={cat.href}
                                        className="group relative h-full flex flex-col items-start sm:flex-row sm:items-center gap-3 sm:gap-3.5 bg-white dark:bg-slate-900/90 rounded-[18px] p-3.5 sm:p-4 lg:p-5 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/35 dark:hover:border-sky-400/30 shadow-[0_6px_22px_-12px_rgba(20,43,80,0.09)] hover:shadow-[0_18px_36px_-14px_rgba(20,43,80,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                                    >
                                        <div
                                            className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-[12px] sm:rounded-[13px] flex items-center justify-center border shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                                            style={{
                                                backgroundColor: `${cat.accent}14`,
                                                borderColor: `${cat.accent}2D`,
                                                color: cat.accent,
                                            }}
                                        >
                                            <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                                        </div>

                                        <div className="min-w-0 flex-1 w-full">
                                            <div className="text-[13.5px] sm:text-[15px] font-extrabold text-[#142B50] dark:text-white leading-snug group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors">
                                                {cat.name}
                                            </div>
                                            <div className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 leading-snug mt-0.5">
                                                {cat.subtitle}
                                            </div>
                                        </div>

                                        <ArrowUpRight className="hidden sm:block w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-[#FF7014] transition-colors shrink-0" />
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Smooth Layered Wave Transition: White -> Light Blue */}
            <WaveDivider direction="toLightBlue" />

            {/* =====================================================================
                SECTION 06: OUR COMMITMENT TO STUDENTS (EDITORIAL IMPACT + VERIFIED STATS)
               ===================================================================== */}
            <section className="relative py-16 sm:py-20 lg:py-24 bg-[#EDF7FD] dark:bg-[#081529] overflow-hidden">
                <GridOverlay opacityClass="opacity-65 dark:opacity-15" />

                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
                    viewBox="0 0 1440 720"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M -120 560 C 220 440, 560 600, 940 440 C 1200 330, 1380 410, 1560 350"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.65"
                        strokeWidth="120"
                        strokeLinecap="round"
                        className="dark:opacity-[0.04]"
                    />
                    <path
                        d="M -100 180 C 260 110, 620 260, 1020 140 C 1250 75, 1410 135, 1560 95"
                        fill="none"
                        stroke="#164A83"
                        strokeOpacity="0.1"
                        strokeWidth="1.2"
                    />
                </svg>

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                        {/* Left 5 Cols: Editorial Story + Verified Platform Metrics */}
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.45 }}
                            className="lg:col-span-5"
                        >
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#164A83]/30 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-5 shadow-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                OUR COMMITMENT TO STUDENTS
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12] mb-4">
                                Your Success Is{" "}
                                <span className="text-[#FF7014]">Our Priority</span>
                            </h2>

                            <p className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-8">
                                Every feature, question bank, and analytics module inside ExamBoost is built around one focus: giving serious students dependable tools to practice consistently and walk into their exam center calm and prepared.
                            </p>

                            {/* Verified Platform Scope Counters */}
                            <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2.5 sm:gap-3 mb-7">
                                {verifiedPlatformStats.map((stat, idx) => {
                                    const Icon = stat.icon;
                                    return (
                                        <motion.div
                                            key={stat.label}
                                            initial={{ opacity: 0, y: 14 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: idx * 0.07 }}
                                            className="bg-white/95 dark:bg-slate-900/95 rounded-[18px] p-3.5 sm:p-4 border border-[#164A83]/14 dark:border-slate-800 shadow-[0_10px_28px_-14px_rgba(20,43,80,0.12)]"
                                        >
                                            <span className="w-8 h-8 rounded-[9px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center mb-2.5">
                                                <Icon className="w-4 h-4" />
                                            </span>
                                            <div className="text-lg min-[400px]:text-xl sm:text-2xl font-extrabold text-[#142B50] dark:text-white tracking-tight leading-none mb-1">
                                                <AnimatedCounter to={stat.to} suffix={stat.suffix} />
                                            </div>
                                            <div className="text-[11px] sm:text-xs font-extrabold text-[#164A83] dark:text-sky-300 leading-tight">
                                                {stat.label}
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Subtle Editorial Illustration Badge */}
                            <div className="flex w-full sm:inline-flex sm:w-auto items-center gap-3.5 bg-white/90 dark:bg-slate-900/90 rounded-[18px] px-4 py-3 border border-[#164A83]/14 dark:border-slate-800 shadow-sm">
                                <span className="w-10 h-10 rounded-[11px] bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#FF7014] flex items-center justify-center shrink-0">
                                    <Award className="w-5 h-5" />
                                </span>
                                <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-snug">
                                    <span className="block font-extrabold text-[#142B50] dark:text-white">
                                        Bilingual &amp; Exam-Aligned
                                    </span>
                                    Designed for clarity across desktop and mobile devices.
                                </div>
                            </div>
                        </motion.div>

                        {/* Right 7 Cols: Editorial Commitment List */}
                        <div className="lg:col-span-7 space-y-3.5">
                            {commitmentPillars.map((pillar, idx) => {
                                const Icon = pillar.icon;
                                return (
                                    <motion.div
                                        key={pillar.title}
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.38, delay: idx * 0.06 }}
                                        className="group bg-white/95 dark:bg-slate-900/95 rounded-[20px] p-5 sm:p-6 border border-[#164A83]/12 dark:border-slate-800 hover:border-[#164A83]/35 shadow-[0_8px_24px_-14px_rgba(20,43,80,0.1)] hover:shadow-[0_18px_36px_-14px_rgba(20,43,80,0.16)] hover:-translate-y-0.5 transition-all duration-300 flex items-start gap-4 sm:gap-5"
                                    >
                                        <div className="flex flex-col items-center gap-1.5 shrink-0">
                                            <div className="w-11 h-11 rounded-[13px] bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#FF7014] flex items-center justify-center group-hover:scale-105 transition-transform">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <span className="text-[10px] font-mono font-extrabold text-slate-400">
                                                {pillar.num}
                                            </span>
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h3 className="text-base sm:text-lg font-extrabold text-[#142B50] dark:text-white mb-1 group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors">
                                                {pillar.title}
                                            </h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                                                {pillar.desc}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Smooth Layered Wave Transition: Light Blue -> White */}
            <WaveDivider direction="toWhite" />

            {/* Subtle White Breathing Space before Full-Bleed Closing Wave */}
            <div aria-hidden="true" className="h-8 sm:h-12 bg-white dark:bg-[#060D1A]" />

            {/* Smooth Layered Wave Transition: White -> Light Blue Closing Wave */}
            <WaveDivider direction="toLightBlue" />

            {/* =====================================================================
                SECTION 07: FINAL CTA BANNER (FULL-BLEED LIGHT-BLUE WAVE + 3D ROCKET SCENE)
               ===================================================================== */}
            <section className="relative py-14 sm:py-20 lg:py-24 bg-gradient-to-b from-[#EDF7FD] via-[#E5F3FC] to-[#EDF7FD] dark:from-[#081529] dark:via-[#0D2140] dark:to-[#081529] overflow-hidden">
                <GridOverlay opacityClass="opacity-65 dark:opacity-15" />

                {/* Flowing White & Sky-Blue Sweeping Waves */}
                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
                    viewBox="0 0 1440 540"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        d="M -80 430 C 280 340, 560 95, 960 190 C 1200 245, 1340 135, 1520 90"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.72"
                        strokeWidth="120"
                        strokeLinecap="round"
                        className="dark:opacity-[0.05]"
                    />
                    <path
                        d="M 160 500 C 520 390, 860 280, 1220 355 C 1340 380, 1430 345, 1520 315"
                        fill="none"
                        stroke="#CBE8FB"
                        strokeOpacity="0.7"
                        strokeWidth="85"
                        strokeLinecap="round"
                        className="dark:opacity-[0.06]"
                    />
                    <path
                        d="M -60 360 C 300 270, 580 40, 980 135 C 1220 190, 1360 80, 1520 35"
                        fill="none"
                        stroke="#164A83"
                        strokeOpacity="0.11"
                        strokeWidth="1.2"
                    />
                </svg>

                <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.5 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                    >
                        {/* Left 7 Cols */}
                        <div className="lg:col-span-7">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#164A83]/35 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-200 text-[11px] font-bold tracking-[0.14em] uppercase mb-5 shadow-sm">
                                <Award className="w-3.5 h-3.5 text-[#FF7014]" />
                                START YOUR JOURNEY
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.08] mb-4">
                                Ready to Boost Your{" "}
                                <span className="text-[#FF7014]">Preparation?</span>
                            </h2>

                            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-8 max-w-xl">
                                Take control of your preparation and move one step closer to your goals.
                            </p>

                            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                                <Link
                                    href="/free-mock-tests"
                                    className="group inline-flex items-center justify-center gap-2 bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-sm sm:text-[15px] px-7 py-3.5 rounded-[12px] shadow-[0_12px_26px_-8px_rgba(255,112,20,0.65)] transition-all duration-200 hover:-translate-y-0.5"
                                >
                                    Start Practicing Now
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>

                                <Link
                                    href="/exams"
                                    className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900 hover:bg-[#142B50] hover:text-white dark:hover:bg-[#164A83] text-[#142B50] dark:text-white font-bold text-sm sm:text-[15px] px-6 py-3.5 rounded-[12px] border border-[#164A83]/20 dark:border-slate-700 shadow-sm transition-all duration-200"
                                >
                                    Explore Test Series
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>

                        {/* Right 5 Cols: Premium 3D Rocket Illustration */}
                        <div className="lg:col-span-5">
                            <Rocket3DScene />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Smooth Layered Wave Transition into Footer */}
            <WaveDivider direction="toWhite" />
        </div>
    );
}
