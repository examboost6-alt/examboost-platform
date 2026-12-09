"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    Activity,
    ArrowUpRight,
    BarChart3,
    CheckCircle2,
    Clock,
    Layers,
    Target,
    Trophy,
    Zap,
} from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

export default function DashboardPreview() {
    return (
        <section className="relative py-20 sm:py-24 lg:py-28 bg-white dark:bg-[#060D1A] transition-colors duration-300 z-10 overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
            <HomeSectionBackdrop variant="c" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                {/* 2-Column Header */}
                <div className="flex flex-col lg:flex-row gap-10 lg:items-center justify-between mb-12 lg:mb-16">
                    <div className="w-full lg:w-[54%]">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.35 }}
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-4"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                            AI-POWERED ANALYTICS
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.05 }}
                            className="text-3xl sm:text-4xl lg:text-[2.85rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12] mb-4"
                        >
                            Decode Performance with{' '}
                            <span className="text-[#FF7014]">Forensic Precision</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-7 max-w-xl"
                        >
                            Stop practicing blindly. Our analytics engine dissects every mock attempt, exposing weak topics and time traps to lift your All India Rank.
                        </motion.p>

                        <motion.ul
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.15 }}
                            className="grid sm:grid-cols-1 gap-3"
                        >
                            {[
                                'Time-Spent Analysis per Sub-Topic',
                                'National Percentile & Rank Predictor',
                                'Automated Weakness Revision Modules',
                            ].map((item) => (
                                <li key={item} className="flex items-center gap-3">
                                    <span className="shrink-0 w-6 h-6 rounded-[8px] bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 flex items-center justify-center">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                    </span>
                                    <span className="text-sm sm:text-[15px] text-[#142B50] dark:text-slate-200 font-bold">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </motion.ul>
                    </div>

                    {/* Right Column: Compact Live Telemetry Card */}
                    <div className="w-full lg:w-[42%] hidden md:flex justify-start lg:justify-end">
                        <div className="relative w-full lg:max-w-[420px] bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 rounded-[20px] p-5 sm:p-6 shadow-[0_14px_34px_-14px_rgba(20,43,80,0.12)]">
                            <div className="flex items-center justify-between mb-5">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-9 h-9 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 text-[#164A83] dark:text-sky-300 flex items-center justify-center">
                                        <Activity className="w-4 h-4" />
                                    </span>
                                    <div>
                                        <div className="text-xs font-extrabold text-[#142B50] dark:text-white">
                                            Score Trajectory
                                        </div>
                                        <div className="text-[11px] text-slate-500 font-medium">
                                            Last 6 Mock Tests
                                        </div>
                                    </div>
                                </div>
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 text-[#142B50] dark:text-sky-200 text-[11px] font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                    +18.4%
                                </span>
                            </div>

                            <div className="flex gap-3 items-end h-36 border-b border-slate-200/80 dark:border-slate-800 pb-4">
                                {[42, 68, 54, 92, 74, 86].map((h, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: 0 }}
                                        whileInView={{ height: `${h}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.8, delay: i * 0.08 }}
                                        className={`flex-1 rounded-t-[8px] ${
                                            i === 3
                                                ? 'bg-[#FF7014]'
                                                : i === 5
                                                ? 'bg-[#164A83]'
                                                : 'bg-[#E5F3FC] dark:bg-slate-700'
                                        }`}
                                    />
                                ))}
                            </div>

                            <div className="mt-4 flex items-center justify-between text-xs">
                                <span className="font-semibold text-slate-500 dark:text-slate-400">
                                    Peak Mock Percentile
                                </span>
                                <span className="font-extrabold text-[#142B50] dark:text-white">
                                    99.2 %ile
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Dashboard Report Preview framed on Hero's Soft Sky-Blue Studio Stage */}
                <motion.div
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="w-full rounded-[26px] p-3 sm:p-4 bg-gradient-to-b from-[#E5F3FC]/80 via-[#EDF7FD]/60 to-white dark:from-[#164A83]/20 dark:via-slate-900/50 dark:to-slate-900/80 border border-[#164A83]/15 dark:border-sky-400/15"
                >
                    <div className="w-full bg-white dark:bg-slate-900 rounded-[20px] p-5 sm:p-8 lg:p-10 shadow-[0_16px_40px_-16px_rgba(20,43,80,0.13)] border border-slate-200/90 dark:border-slate-800 relative overflow-hidden">
                        {/* Header Row */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 mb-7 border-b border-slate-200/80 dark:border-slate-800 gap-4">
                            <div className="flex items-center gap-3.5">
                                <div className="shrink-0 w-12 h-12 rounded-[14px] bg-[#E5F3FC] dark:bg-[#164A83]/30 flex items-center justify-center text-[#142B50] dark:text-sky-200 font-extrabold text-base border border-[#164A83]/15">
                                    RA
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-[#142B50] dark:text-white text-lg sm:text-xl tracking-tight">
                                        Detailed Analysis Report
                                    </h3>
                                    <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                                        SSC CGL Tier 1 &bull; Full Mock #4
                                    </p>
                                </div>
                            </div>
                            <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#EDF7FD] dark:bg-slate-800 text-[#164A83] dark:text-sky-300 text-xs font-bold rounded-[10px] border border-[#164A83]/15 dark:border-slate-700">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                Today, 10:30 AM
                            </div>
                        </div>

                        {/* Top Stats Grid */}
                        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-7">
                            {[
                                {
                                    label: "Overall Score",
                                    value: "152.5",
                                    total: "/200",
                                    icon: Trophy,
                                    accent: true,
                                },
                                {
                                    label: "India Rank",
                                    value: "1,204",
                                    total: "/2.1L",
                                    icon: BarChart3,
                                    accent: false,
                                },
                                {
                                    label: "Total Accuracy",
                                    value: "92",
                                    total: "%",
                                    icon: Target,
                                    accent: false,
                                },
                                {
                                    label: "Avg Time / Q",
                                    value: "40",
                                    total: "s",
                                    icon: Clock,
                                    accent: false,
                                },
                            ].map((stat) => {
                                const Icon = stat.icon;
                                return (
                                    <div
                                        key={stat.label}
                                        className="bg-[#EDF7FD]/55 dark:bg-slate-800/60 p-4 sm:p-5 rounded-[16px] border border-[#164A83]/12 dark:border-slate-700/70 flex flex-col justify-between group hover:bg-white dark:hover:bg-slate-800 hover:border-[#164A83]/30 transition-all duration-200"
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div
                                                className={`w-10 h-10 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 flex items-center justify-center ${
                                                    stat.accent ? 'text-[#FF7014]' : 'text-[#164A83] dark:text-sky-300'
                                                }`}
                                            >
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF7014] transition-colors" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.1em] font-bold text-slate-500 dark:text-slate-400 mb-1">
                                                {stat.label}
                                            </p>
                                            <p className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#142B50] dark:text-white leading-none">
                                                {stat.value}
                                                <span className="text-xs sm:text-sm font-bold text-slate-400 ml-1">
                                                    {stat.total}
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="grid lg:grid-cols-2 gap-5">
                            {/* Sectional Breakdown */}
                            <div className="bg-[#EDF7FD]/55 dark:bg-slate-800/60 rounded-[18px] p-5 sm:p-7 border border-[#164A83]/12 dark:border-slate-700/70">
                                <h4 className="font-extrabold text-[#142B50] dark:text-white text-base sm:text-lg mb-5 flex items-center gap-2">
                                    <Layers className="w-5 h-5 text-[#FF7014]" />
                                    Sectional Breakdown
                                </h4>
                                <div className="space-y-4">
                                    {[
                                        { name: "General Intelligence & Reasoning", score: 48, total: 50, color: "bg-[#142B50] dark:bg-sky-400" },
                                        { name: "Quantitative Aptitude", score: 40, total: 50, color: "bg-[#FF7014]" },
                                        { name: "English Comprehension", score: 45, total: 50, color: "bg-[#164A83] dark:bg-sky-300" },
                                    ].map((sub, i) => (
                                        <div key={sub.name}>
                                            <div className="flex justify-between items-center mb-1.5 gap-2">
                                                <span className="text-xs sm:text-sm font-bold text-[#142B50] dark:text-slate-200 truncate">
                                                    {sub.name}
                                                </span>
                                                <span className="text-xs sm:text-sm font-extrabold text-[#142B50] dark:text-white shrink-0">
                                                    {sub.score}/{sub.total}
                                                </span>
                                            </div>
                                            <div className="w-full h-2 bg-white dark:bg-slate-700 rounded-full overflow-hidden border border-[#164A83]/15 dark:border-slate-600">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${(sub.score / sub.total) * 100}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                                                    className={`h-full rounded-full ${sub.color}`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* AI Action Plan Studio Card (Matches Hero Soft Sky Stage + Orange CTA) */}
                            <div className="bg-gradient-to-br from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/30 dark:via-slate-800/80 dark:to-slate-900 rounded-[18px] p-6 sm:p-7 relative overflow-hidden border border-[#164A83]/20 dark:border-sky-400/20 flex flex-col justify-between">
                                <svg
                                    className="absolute right-0 top-0 w-44 h-44 pointer-events-none opacity-60 dark:opacity-20"
                                    viewBox="0 0 180 180"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <circle cx="150" cy="30" r="95" stroke="#164A83" strokeOpacity="0.14" strokeWidth="1.4" />
                                    <circle cx="150" cy="30" r="62" stroke="#164A83" strokeOpacity="0.1" strokeWidth="1.4" />
                                </svg>

                                <div className="relative z-10">
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-[#164A83]/15 dark:border-sky-400/20 text-[11px] font-bold uppercase tracking-wider text-[#164A83] dark:text-sky-300 mb-3 shadow-xs">
                                        <Zap className="w-3.5 h-3.5 text-[#FF7014]" />
                                        AI Action Plan Ready
                                    </div>
                                    <h4 className="font-extrabold text-xl sm:text-2xl mb-2 tracking-tight text-[#142B50] dark:text-white">
                                        Recover <span className="text-[#FF7014]">+12 Marks</span> Fast
                                    </h4>
                                    <p className="text-slate-600 dark:text-slate-300 text-sm font-medium mb-6 max-w-sm leading-relaxed">
                                        We&apos;ve identified 3 weak chapters costing you accuracy. Practice targeted diagnostic sets to fix them.
                                    </p>
                                </div>

                                <Link
                                    href="/free-mock-tests"
                                    className="relative z-10 inline-flex items-center justify-center gap-2 bg-[#FF7014] hover:bg-[#E8600A] text-white text-sm font-bold py-3.5 px-6 rounded-[12px] w-full sm:w-fit shadow-[0_10px_24px_-10px_rgba(255,112,20,0.6)] hover:shadow-[0_14px_28px_-10px_rgba(255,112,20,0.7)] transition-all duration-200 hover:-translate-y-0.5"
                                >
                                    Start Diagnostic Test
                                    <ArrowUpRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
