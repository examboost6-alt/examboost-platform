"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
    Activity,
    BarChart3,
    BookOpen,
    CheckCircle2,
    Clock,
    Compass,
    FileText,
    Layers,
    LayoutDashboard,
    Sparkles,
    Target,
    TrendingUp,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  0. LAYERED FLOWING WAVE DIVIDERS BETWEEN SECTIONS                         */
/* -------------------------------------------------------------------------- */

export function WaveDivider({
    direction = "toLightBlue",
}: {
    direction?: "toLightBlue" | "toWhite";
}) {
    const isToLight = direction === "toLightBlue";

    return (
        <div
            aria-hidden="true"
            className={`relative w-full overflow-hidden leading-none select-none pointer-events-none -mt-px -mb-px ${
                isToLight
                    ? "bg-white dark:bg-[#060D1A]"
                    : "bg-[#EDF7FD] dark:bg-[#081529]"
            }`}
        >
            <svg
                viewBox="0 0 1440 96"
                preserveAspectRatio="none"
                className="relative block w-full h-12 sm:h-16 lg:h-20"
            >
                {/* Soft secondary translucent wave layer */}
                <path
                    d="M0,44 C260,92 540,4 860,46 C1120,80 1300,26 1440,38 L1440,97 L0,97 Z"
                    className={
                        isToLight
                            ? "fill-[#CBE8FB]/45 dark:fill-[#164A83]/20"
                            : "fill-white/55 dark:fill-[#060D1A]/60"
                    }
                />
                {/* Primary sculpted wave layer */}
                <path
                    d="M0,58 C300,12 620,94 960,48 C1180,18 1340,62 1440,50 L1440,97 L0,97 Z"
                    className={
                        isToLight
                            ? "fill-[#EDF7FD] dark:fill-[#081529]"
                            : "fill-white dark:fill-[#060D1A]"
                    }
                />
                {/* Delicate architectural hairline contour */}
                <path
                    d="M0,58 C300,12 620,94 960,48 C1180,18 1340,62 1440,50"
                    fill="none"
                    stroke="#164A83"
                    strokeOpacity="0.12"
                    strokeWidth="1.2"
                />
            </svg>
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/*  1. SECTION 02: 3D-SHADED MISSION & VISION EMBLEMS                         */
/* -------------------------------------------------------------------------- */

export function Mission3DIcon() {
    return (
        <svg viewBox="0 0 88 88" fill="none" className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0" aria-hidden="true">
            <defs>
                <linearGradient id="m-base" x1="12" y1="12" x2="72" y2="74" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#236BB8" />
                    <stop offset="100%" stopColor="#0F2347" />
                </linearGradient>
                <linearGradient id="m-ring" x1="18" y1="16" x2="66" y2="68" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#D6ECFC" />
                </linearGradient>
                <linearGradient id="m-dart" x1="48" y1="12" x2="74" y2="38" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FF9647" />
                    <stop offset="100%" stopColor="#DF5500" />
                </linearGradient>
                <filter id="m-shadow" x="0" y="6" width="88" height="80" filterUnits="userSpaceOnUse">
                    <feDropShadow dx="0" dy="7" stdDeviation="4.5" floodColor="#142B50" floodOpacity="0.22" />
                </filter>
            </defs>
            <g filter="url(#m-shadow)">
                {/* Extruded 3D bottom lip */}
                <circle cx="40" cy="49" r="28" fill="#0B1B36" />
                {/* Main target disc */}
                <circle cx="40" cy="44" r="28" fill="url(#m-base)" />
                <circle cx="40" cy="44" r="20.5" fill="url(#m-ring)" />
                <circle cx="40" cy="44" r="13" fill="#164A83" />
                <circle cx="40" cy="44" r="6" fill="#FF7014" />
                <circle cx="38.5" cy="42.5" r="2" fill="#FFF3E6" />
            </g>
            {/* 3D Arrow Shaft & Fletching */}
            <path d="M 72 12 L 42 42" stroke="#0F2347" strokeWidth="4.6" strokeLinecap="round" />
            <path d="M 71 13 L 42 42" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
            <path
                d="M 60 12 L 73 11 L 72 24 L 63 21 Z"
                fill="url(#m-dart)"
                stroke="#FFFFFF"
                strokeWidth="1.3"
                strokeLinejoin="round"
            />
            {/* Top specular arc */}
            <path
                d="M 21 30 A 22 22 0 0 1 46 23"
                stroke="#FFFFFF"
                strokeOpacity="0.6"
                strokeWidth="2.2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function Vision3DIcon() {
    return (
        <svg viewBox="0 0 88 88" fill="none" className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0" aria-hidden="true">
            <defs>
                <linearGradient id="v-orb" x1="16" y1="10" x2="70" y2="70" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FF9B52" />
                    <stop offset="100%" stopColor="#DF5200" />
                </linearGradient>
                <linearGradient id="v-glass" x1="20" y1="16" x2="64" y2="62" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#D6ECFC" stopOpacity="0.9" />
                </linearGradient>
                <filter id="v-shadow" x="0" y="6" width="88" height="80" filterUnits="userSpaceOnUse">
                    <feDropShadow dx="0" dy="7" stdDeviation="4.5" floodColor="#071122" floodOpacity="0.32" />
                </filter>
            </defs>
            <g filter="url(#v-shadow)">
                {/* Extruded 3D pedestal */}
                <rect x="16" y="18" width="56" height="54" rx="18" fill="#8C3100" />
                <rect x="16" y="13" width="56" height="54" rx="18" fill="url(#v-orb)" />
                {/* Inner floating glass card */}
                <rect x="24" y="21" width="40" height="38" rx="12" fill="url(#v-glass)" />
                {/* Ascending trajectory bars */}
                <rect x="30" y="42" width="6.5" height="11" rx="2.2" fill="#164A83" fillOpacity="0.4" />
                <rect x="40.5" y="36" width="6.5" height="17" rx="2.2" fill="#164A83" />
                <rect x="51" y="28" width="6.5" height="25" rx="2.2" fill="#FF7014" />
                {/* Rising trend vector */}
                <path
                    d="M 30 36 L 42 28 L 49 31 L 58 23"
                    stroke="#142B50"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <circle cx="58" cy="23" r="3.2" fill="#FF7014" stroke="#FFFFFF" strokeWidth="1.4" />
            </g>
        </svg>
    );
}

/* -------------------------------------------------------------------------- */
/*  2. SECTION 03: CUSTOM ARCHITECTURAL ICONS FOR HORIZONTAL SHOWCASE         */
/* -------------------------------------------------------------------------- */

export function RealExamSvgIcon() {
    return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
            <rect x="6" y="10" width="52" height="36" rx="8" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
            <path d="M6 20H58" stroke="#164A83" strokeWidth="2" />
            <circle cx="12.5" cy="15" r="1.7" fill="#142B50" />
            <circle cx="18" cy="15" r="1.7" fill="#142B50" />
            <circle cx="23.5" cy="15" r="1.7" fill="#FF7014" />
            <rect x="12" y="26" width="22" height="4" rx="2" fill="#142B50" />
            <rect x="12" y="33" width="16" height="3" rx="1.5" fill="#164A83" fillOpacity="0.45" />
            <rect x="12" y="39" width="19" height="3" rx="1.5" fill="#164A83" fillOpacity="0.3" />
            {/* Question palette cluster */}
            <rect x="40" y="25" width="5.5" height="5.5" rx="1.5" fill="#10B981" />
            <rect x="47.5" y="25" width="5.5" height="5.5" rx="1.5" fill="#FF7014" />
            <rect x="40" y="32.5" width="5.5" height="5.5" rx="1.5" fill="#FFFFFF" stroke="#164A83" strokeWidth="1.3" />
            <rect x="47.5" y="32.5" width="5.5" height="5.5" rx="1.5" fill="#6366F1" />
            {/* Monitor Stand */}
            <path d="M24 46L21 54H43L40 46" stroke="#142B50" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function AnalyticsSvgIcon() {
    return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
            <rect x="8" y="10" width="48" height="44" rx="10" fill="#FFF3EB" stroke="#FF7014" strokeWidth="2" />
            <path d="M15 44H49" stroke="#142B50" strokeWidth="2" strokeLinecap="round" />
            <rect x="16" y="34" width="6" height="10" rx="2" fill="#164A83" fillOpacity="0.4" />
            <rect x="25" y="28" width="6" height="16" rx="2" fill="#164A83" />
            <rect x="34" y="31" width="6" height="13" rx="2" fill="#142B50" />
            <rect x="43" y="20" width="6" height="24" rx="2" fill="#FF7014" />
            <path d="M17 25L27 19L37 22L47 14" stroke="#142B50" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="47" cy="14" r="3" fill="#FF7014" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
    );
}

export function FlexiblePracticeSvgIcon() {
    return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
            {/* Desktop card */}
            <rect x="8" y="12" width="38" height="30" rx="6" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
            <rect x="14" y="19" width="18" height="3.5" rx="1.75" fill="#142B50" />
            <rect x="14" y="26" width="14" height="3" rx="1.5" fill="#164A83" fillOpacity="0.45" />
            <path d="M18 46H34" stroke="#142B50" strokeWidth="2.2" strokeLinecap="round" />
            {/* Overlapping Mobile frame */}
            <rect x="36" y="22" width="20" height="32" rx="5" fill="#FFFFFF" stroke="#142B50" strokeWidth="2" />
            <rect x="40" y="28" width="12" height="12" rx="3" fill="#E5F3FC" />
            <path d="M43 34L45 36L49 32" stroke="#FF7014" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="42" y="44" width="8" height="3" rx="1.5" fill="#FF7014" />
        </svg>
    );
}

export function MultipleGoalsSvgIcon() {
    return (
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 shrink-0" aria-hidden="true">
            {/* Stacked Isometric Layers */}
            <path d="M32 10L54 20L32 30L10 20L32 10Z" fill="#FF7014" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M12 31L32 40L52 31" stroke="#164A83" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 40L32 49L52 40" stroke="#142B50" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="20" r="3.5" fill="#FFFFFF" />
        </svg>
    );
}

/* -------------------------------------------------------------------------- */
/*  3. SECTION 04: REALISTIC EXAMBOOST DASHBOARD ILLUSTRATION                 */
/* -------------------------------------------------------------------------- */

export function AboutDashboardIllustration() {
    const reduce = useReducedMotion();

    return (
        <div className="relative mx-auto w-full max-w-[660px] py-4 sm:pt-14 sm:pb-14 px-1 sm:px-4">
            {/* Soft Organic Sky-Blue Backdrop */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-2 bottom-2 sm:inset-x-0 sm:top-6 sm:bottom-6 rounded-[34px] bg-gradient-to-br from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/30 dark:via-[#164A83]/15 dark:to-slate-900/50 border border-[#164A83]/14 dark:border-sky-400/20 -z-10 shadow-[0_30px_70px_-30px_rgba(20,43,80,0.22)]"
            />

            {/* Floating Feature Label 1: Full-Length Mock Tests (Top-Left) */}
            <motion.div
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex absolute top-0 left-2 lg:-left-4 z-30 items-center gap-2.5 bg-white dark:bg-slate-900 px-3.5 py-2.5 rounded-[14px] border border-slate-200/95 dark:border-slate-700 shadow-[0_14px_30px_-10px_rgba(20,43,80,0.22)]"
            >
                <span className="w-8 h-8 rounded-[9px] bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#FF7014] flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4" />
                </span>
                <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Exam Simulation
                    </div>
                    <div className="text-xs font-extrabold text-[#142B50] dark:text-white">
                        Full-Length Mock Tests
                    </div>
                </div>
            </motion.div>

            {/* Floating Feature Label 2: Bilingual EN <-> HI (Top-Right) */}
            <motion.div
                animate={reduce ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="hidden sm:flex absolute top-1 right-2 lg:-right-3 z-30 items-center gap-2 bg-[#142B50] text-white px-3.5 py-2 rounded-[13px] shadow-[0_14px_28px_-10px_rgba(20,43,80,0.45)] border border-white/10"
            >
                <span className="w-2 h-2 rounded-full bg-[#FF7014]" />
                <span className="text-xs font-extrabold">Previous Year Questions</span>
            </motion.div>

            {/* Floating Feature Label 3: Chapter & Topic Practice (Bottom-Left) */}
            <motion.div
                animate={reduce ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 5.0, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="hidden sm:flex absolute bottom-0 left-2 lg:-left-4 z-30 items-center gap-2.5 bg-white dark:bg-slate-900 px-3.5 py-2.5 rounded-[14px] border border-slate-200/95 dark:border-slate-700 shadow-[0_14px_30px_-10px_rgba(20,43,80,0.2)]"
            >
                <span className="w-8 h-8 rounded-[9px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
                    <Layers className="w-4 h-4" />
                </span>
                <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Structured Drills
                    </div>
                    <div className="text-xs font-extrabold text-[#142B50] dark:text-white">
                        Chapter &amp; Topic Tests
                    </div>
                </div>
            </motion.div>

            {/* Floating Feature Label 4: Personalized Study Plans (Bottom-Right) */}
            <motion.div
                animate={reduce ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                className="hidden sm:flex absolute bottom-0 right-2 lg:-right-4 z-30 items-center gap-2.5 bg-white dark:bg-slate-900 px-3.5 py-2.5 rounded-[14px] border border-slate-200/95 dark:border-slate-700 shadow-[0_14px_30px_-10px_rgba(20,43,80,0.22)]"
            >
                <span className="w-8 h-8 rounded-[9px] bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#FF7014] flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                </span>
                <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Revision Guidance
                    </div>
                    <div className="text-xs font-extrabold text-[#142B50] dark:text-white">
                        Personalized Study Plans
                    </div>
                </div>
            </motion.div>

            {/* Main Dashboard Browser Frame */}
            <div className="relative bg-white dark:bg-slate-900 rounded-[22px] border border-slate-200/95 dark:border-slate-800 shadow-[0_26px_62px_-18px_rgba(20,43,80,0.26)] overflow-hidden">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between gap-2 px-3.5 sm:px-5 py-2.5 bg-[#F6FAFE] dark:bg-slate-950/80 border-b border-slate-200/80 dark:border-slate-800">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <div className="hidden min-[380px]:flex items-center gap-1.5 shrink-0">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#142B50]/25 dark:bg-slate-600" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#164A83]/35 dark:bg-slate-600" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#FF7014]" />
                        </div>
                        <div className="relative w-16 min-[380px]:w-20 h-5 shrink-0">
                            <Image
                                src="/logo.png"
                                alt="ExamBoost"
                                fill
                                sizes="90px"
                                className="object-contain object-left dark:hidden"
                            />
                            <Image
                                src="/white-logo.png"
                                alt="ExamBoost"
                                fill
                                sizes="90px"
                                className="object-contain object-left hidden dark:block"
                            />
                        </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 text-[10px] font-extrabold whitespace-nowrap shrink-0">
                        <Activity className="w-3 h-3 text-[#FF7014] shrink-0" />
                        Student Dashboard
                    </span>
                </div>

                {/* Inner Realistic App Split: Dark Navy Sidebar + Workspace */}
                <div className="grid grid-cols-1 md:grid-cols-12">
                    {/* Authentic Dark Navy Left Sidebar (matching ExamBoost Student Dashboard) */}
                    <div className="hidden md:flex md:col-span-4 bg-[#0D1E3A] text-white p-4 flex-col justify-between border-r border-white/10">
                        <div>
                            <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-sky-300/70 mb-3 px-2">
                                Workspace
                            </div>
                            <div className="space-y-1">
                                {[
                                    { icon: LayoutDashboard, label: "Dashboard", active: true },
                                    { icon: BookOpen, label: "My Test Series", active: false },
                                    { icon: FileText, label: "Mock Papers", active: false },
                                    { icon: Layers, label: "Chapter Practice", active: false },
                                    { icon: BarChart3, label: "Performance", active: false },
                                    { icon: Compass, label: "Study Plans", active: false },
                                ].map(({ icon: Icon, label, active }) => (
                                    <div
                                        key={label}
                                        className={`flex items-center gap-2.5 px-2.5 py-2 rounded-[10px] text-[11px] font-bold transition-colors ${
                                            active
                                                ? "bg-[#164A83] text-white shadow-sm"
                                                : "text-slate-300/85"
                                        }`}
                                    >
                                        <Icon
                                            className={`w-3.5 h-3.5 shrink-0 ${
                                                active ? "text-[#FF7014]" : "text-sky-300/70"
                                            }`}
                                        />
                                        <span className="truncate">{label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-4 rounded-[12px] bg-white/5 border border-white/10 p-3">
                            <div className="text-[10px] font-bold text-[#FF9A52] uppercase tracking-wider mb-1">
                                CBT Interface
                            </div>
                            <div className="text-[11px] text-slate-200 font-medium leading-snug">
                                Bilingual EN / हिन्दी test mode ready
                            </div>
                        </div>
                    </div>

                    {/* Main Right Workspace */}
                    <div className="md:col-span-8 p-4 sm:p-5 space-y-4 bg-white dark:bg-slate-900">
                        {/* Compact Welcome Header Banner */}
                        <div className="rounded-[14px] bg-gradient-to-r from-[#142B50] via-[#164A83] to-[#1D63AD] p-3.5 sm:p-4 text-white flex flex-col min-[380px]:flex-row items-start min-[380px]:items-center justify-between gap-2.5 sm:gap-3">
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-200">
                                    Active Preparation
                                </div>
                                <div className="text-sm sm:text-[15px] font-extrabold tracking-tight mt-0.5">
                                    Mock Tests, PYQs &amp; Analytics
                                </div>
                            </div>
                            <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[9px] bg-[#FF7014] text-white text-[10px] font-extrabold shadow-sm whitespace-nowrap">
                                <Clock className="w-3 h-3" />
                                Timed Mode
                            </span>
                        </div>

                        {/* Three Platform Capability Tiles */}
                        <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2 sm:gap-2.5">
                            <div className="rounded-[12px] bg-[#F4F9FE] dark:bg-slate-800/80 border border-[#164A83]/12 dark:border-slate-700 p-2.5 sm:p-3 flex min-[420px]:block items-center justify-between gap-2">
                                <div>
                                    <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Simulations
                                    </div>
                                    <div className="text-xs sm:text-[13px] font-extrabold text-[#142B50] dark:text-white mt-0.5">
                                        Full Mocks
                                    </div>
                                </div>
                                <div className="text-[10px] font-semibold text-[#164A83] dark:text-sky-300 min-[420px]:mt-0.5 shrink-0">
                                    Official Pattern
                                </div>
                            </div>

                            <div className="rounded-[12px] bg-[#F4F9FE] dark:bg-slate-800/80 border border-[#164A83]/12 dark:border-slate-700 p-2.5 sm:p-3 flex min-[420px]:block items-center justify-between gap-2">
                                <div>
                                    <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Archives
                                    </div>
                                    <div className="text-xs sm:text-[13px] font-extrabold text-[#142B50] dark:text-white mt-0.5">
                                        PYQ Papers
                                    </div>
                                </div>
                                <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 min-[420px]:mt-0.5 shrink-0">
                                    Step Solutions
                                </div>
                            </div>

                            <div className="rounded-[12px] bg-[#FFF8F2] dark:bg-slate-800/80 border border-[#FF7014]/20 dark:border-slate-700 p-2.5 sm:p-3 flex min-[420px]:block items-center justify-between gap-2">
                                <div>
                                    <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Drills
                                    </div>
                                    <div className="text-xs sm:text-[13px] font-extrabold text-[#142B50] dark:text-white mt-0.5">
                                        Topic Tests
                                    </div>
                                </div>
                                <div className="text-[10px] font-semibold text-[#FF7014] min-[420px]:mt-0.5 shrink-0">
                                    Targeted Prep
                                </div>
                            </div>
                        </div>

                        {/* Performance Analytics + Study Plan Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div className="sm:col-span-6 rounded-[14px] bg-[#F8FBFF] dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 p-3.5">
                                <div className="flex items-center justify-between gap-2 mb-2.5">
                                    <span className="text-[11px] font-extrabold text-[#142B50] dark:text-white flex items-center gap-1.5">
                                        <TrendingUp className="w-3.5 h-3.5 text-[#FF7014] shrink-0" />
                                        Performance Analytics
                                    </span>
                                    <span className="text-[9px] font-bold text-[#164A83] dark:text-sky-300 bg-[#E5F3FC] dark:bg-[#164A83]/30 px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">
                                        Accuracy View
                                    </span>
                                </div>
                                <div className="space-y-2.5">
                                    {[
                                        { name: "Subject Mastery", pct: 86, bar: "bg-[#164A83] dark:bg-sky-400" },
                                        { name: "Speed & Pacing", pct: 91, bar: "bg-[#FF7014]" },
                                        { name: "Chapter Revision", pct: 74, bar: "bg-[#142B50] dark:bg-sky-200" },
                                    ].map((row) => (
                                        <div key={row.name}>
                                            <div className="flex justify-between text-[10px] font-bold text-[#142B50] dark:text-slate-200 mb-1">
                                                <span>{row.name}</span>
                                                <span>{row.pct}%</span>
                                            </div>
                                            <div className="h-1.5 rounded-full bg-white dark:bg-slate-700 border border-slate-200/70 dark:border-slate-600 overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${row.pct}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 0.9, ease: "easeOut" }}
                                                    className={`h-full rounded-full ${row.bar}`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="sm:col-span-6 rounded-[14px] bg-gradient-to-br from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/30 dark:via-slate-800 dark:to-slate-900 border border-[#164A83]/15 dark:border-sky-400/20 p-3.5 flex flex-col justify-between">
                                <div>
                                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#164A83] dark:text-sky-300 mb-2">
                                        Study Plan
                                    </div>
                                    <div className="space-y-1.5">
                                        {[
                                            "Chapter-wise Tests",
                                            "Topic-wise Practice",
                                            "Weak Area Review",
                                        ].map((item) => (
                                            <div
                                                key={item}
                                                className="flex items-center gap-1.5 bg-white/95 dark:bg-slate-900/85 px-2.5 py-1.5 rounded-[8px] border border-[#164A83]/10 dark:border-slate-700 text-[10px] font-bold text-[#142B50] dark:text-slate-200 leading-tight"
                                            >
                                                <CheckCircle2 className="w-3 h-3 text-[#FF7014] shrink-0" />
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="mt-2.5 pt-2 border-t border-[#164A83]/10 flex items-center justify-between text-[10px] font-extrabold text-[#142B50] dark:text-white">
                                    <span>Post-Test Report</span>
                                    <span className="text-[#FF7014]">Instant</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/*  4. SECTION 07: 3D ROCKET ILLUSTRATION + CLOUDS + HAND-DRAWN ARROWS        */
/* -------------------------------------------------------------------------- */

export function Rocket3DScene() {
    const reduce = useReducedMotion();

    return (
        <div className="relative mx-auto w-full max-w-[400px] sm:max-w-[440px] aspect-[1/0.92] flex items-center justify-center select-none">
            {/* Soft Radial Glow Behind Rocket */}
            <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#CBE8FB]/85 via-white/85 to-[#FFE6D4]/75 dark:from-[#164A83]/45 dark:via-[#164A83]/20 dark:to-[#FF7014]/20 blur-xl"
            />

            {/* Hand-Drawn Decorative Arrow (Left) */}
            <motion.svg
                initial={{ opacity: 0, x: -8, y: 6 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute left-1 sm:left-3 top-10 w-16 h-16 text-[#142B50] dark:text-sky-200 pointer-events-none z-20"
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden="true"
            >
                <path
                    d="M 16 78 C 28 52, 46 36, 74 30"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeDasharray="5 5"
                />
                <path
                    d="M 63 22 L 77 30 L 66 40"
                    stroke="#FF7014"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </motion.svg>

            {/* Orange Accent Sparks (Top-Right) */}
            <svg
                className="absolute right-4 top-8 w-14 h-14 text-[#FF7014] pointer-events-none z-20"
                viewBox="0 0 80 80"
                fill="none"
                aria-hidden="true"
            >
                <path d="M 40 8 L 44 20 L 56 24 L 44 28 L 40 40 L 36 28 L 24 24 L 36 20 Z" fill="currentColor" />
                <circle cx="16" cy="52" r="3.5" fill="#164A83" className="dark:fill-sky-300" />
                <circle cx="62" cy="54" r="2.8" fill="currentColor" />
            </svg>

            {/* Drifting Cloud Back Layer */}
            <motion.svg
                animate={reduce ? undefined : { x: [-6, 6, -6] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-6 inset-x-4 w-[92%] h-auto pointer-events-none z-10"
                viewBox="0 0 420 150"
                fill="none"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="cloud-back" x1="0" y1="0" x2="0" y2="150" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#D7ECFA" />
                    </linearGradient>
                </defs>
                <path
                    d="M 38 122 C 20 122, 12 104, 24 91 C 32 82, 46 84, 54 88 C 60 66, 86 54, 110 64 C 122 44, 152 38, 174 52 C 194 34, 232 34, 252 54 C 276 42, 308 52, 318 76 C 338 72, 360 84, 362 104 C 376 106, 384 122, 368 128 L 42 128 Z"
                    fill="url(#cloud-back)"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                />
            </motion.svg>

            {/* Main 3D Rocket Illustration with Subtle Levitation */}
            <motion.svg
                animate={reduce ? undefined : { y: [0, -10, 0], rotate: [-1, 1.5, -1] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-20 w-[205px] min-[375px]:w-[235px] sm:w-[265px] h-auto drop-shadow-[0_24px_34px_rgba(20,43,80,0.22)]"
                viewBox="0 0 280 300"
                fill="none"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="rk-body" x1="90" y1="30" x2="195" y2="210" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="55%" stopColor="#EEF7FE" />
                        <stop offset="100%" stopColor="#BFDDF5" />
                    </linearGradient>
                    <linearGradient id="rk-nose" x1="115" y1="20" x2="175" y2="100" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FF974D" />
                        <stop offset="100%" stopColor="#E65800" />
                    </linearGradient>
                    <linearGradient id="rk-fin" x1="60" y1="155" x2="120" y2="225" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#1D5B9E" />
                        <stop offset="100%" stopColor="#0E2244" />
                    </linearGradient>
                    <linearGradient id="rk-flame" x1="140" y1="215" x2="140" y2="285" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFE066" />
                        <stop offset="45%" stopColor="#FF7014" />
                        <stop offset="100%" stopColor="#FF7014" stopOpacity="0" />
                    </linearGradient>
                </defs>

                <g transform="rotate(14 140 150)">
                    <path
                        d="M 122 214 C 118 242, 130 272, 140 286 C 150 272, 162 242, 158 214 Z"
                        fill="url(#rk-flame)"
                    />
                    <path
                        d="M 131 214 C 129 234, 136 254, 140 264 C 144 254, 151 234, 149 214 Z"
                        fill="#FFF3B0"
                    />
                    <path
                        d="M 96 154 C 70 166, 62 192, 68 216 C 82 204, 96 198, 108 196 Z"
                        fill="url(#rk-fin)"
                    />
                    <path
                        d="M 184 154 C 210 166, 218 192, 212 216 C 198 204, 184 198, 172 196 Z"
                        fill="url(#rk-fin)"
                    />
                    <path d="M 118 202 L 162 202 L 154 218 L 126 218 Z" fill="#142B50" />
                    <path
                        d="M 140 24 C 176 58, 188 118, 182 196 C 172 205, 108 205, 98 196 C 92 118, 104 58, 140 24 Z"
                        fill="url(#rk-body)"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                    />
                    <path
                        d="M 140 24 C 161 44, 173 68, 178 92 C 156 98, 124 98, 102 92 C 107 68, 119 44, 140 24 Z"
                        fill="url(#rk-nose)"
                    />
                    <path
                        d="M 140 166 C 145 174, 146 196, 140 212 C 134 196, 135 174, 140 166 Z"
                        fill="#FF7014"
                    />
                    <circle cx="140" cy="128" r="24" fill="#142B50" />
                    <circle cx="140" cy="128" r="18" fill="#6CC4F8" />
                    <path
                        d="M 129 121 A 13 13 0 0 1 149 118"
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <path
                        d="M 112 104 C 108 134, 108 164, 112 188"
                        stroke="#FFFFFF"
                        strokeOpacity="0.85"
                        strokeWidth="4"
                        strokeLinecap="round"
                    />
                </g>
            </motion.svg>

            {/* Front Foreground Cloud Puff */}
            <motion.svg
                animate={reduce ? undefined : { x: [5, -5, 5] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1 right-3 sm:right-6 w-[62%] h-auto pointer-events-none z-30"
                viewBox="0 0 260 90"
                fill="none"
                aria-hidden="true"
            >
                <path
                    d="M 26 76 C 14 76, 8 64, 18 54 C 24 47, 36 48, 42 52 C 48 34, 72 26, 92 36 C 104 20, 132 18, 148 32 C 166 22, 194 28, 202 48 C 218 46, 234 56, 234 70 C 234 76, 228 80, 218 80 L 30 80 Z"
                    fill="#FFFFFF"
                    fillOpacity="0.96"
                    stroke="#D6ECFA"
                    strokeWidth="2"
                />
            </motion.svg>
        </div>
    );
}
