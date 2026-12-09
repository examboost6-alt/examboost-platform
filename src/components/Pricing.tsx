"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    BookOpenCheck,
    CheckCircle2,
    ChevronRight,
    Target,
    Trophy,
    Users,
} from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

const benefits = [
    {
        icon: Users,
        title: "10 Lakh+ Aspirants",
        desc: "Join India's fast-growing community of serious exam aspirants. Learn, compete, and improve together.",
    },
    {
        icon: Target,
        title: "Precision Analytics",
        desc: "Identify your exact weak topics with AI-powered performance diagnostics and actionable insights.",
    },
    {
        icon: BookOpenCheck,
        title: "Updated Content",
        desc: "All mock tests and question banks are strictly aligned with the latest official exam patterns.",
    },
    {
        icon: Trophy,
        title: "Topper's Choice",
        desc: "Over 50,000+ selections across major competitive and government examinations nationwide.",
    },
];

export default function Pricing() {
    return (
        <section className="relative py-20 sm:py-24 lg:py-28 bg-white dark:bg-[#060D1A] z-10 border-b border-slate-200/70 dark:border-slate-800/70 overflow-hidden">
            <HomeSectionBackdrop variant="a" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-4"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                        EXAMBOOST ECOSYSTEM
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.05 }}
                        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-sans font-extrabold text-[#142B50] dark:text-white mb-3.5 tracking-[-0.025em] leading-[1.12]"
                    >
                        Why Toppers Choose <span className="text-[#FF7014]">ExamBoost</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed"
                    >
                        We don&apos;t just provide mock tests — we provide a complete preparation ecosystem built to maximize your score.
                    </motion.p>
                </div>

                {/* 4 Benefit Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6 mb-12 sm:mb-14">
                    {benefits.map((benefit, i) => {
                        const Icon = benefit.icon;
                        return (
                            <motion.div
                                key={benefit.title}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06, duration: 0.35 }}
                                className="relative overflow-hidden bg-white dark:bg-slate-900/90 rounded-[18px] p-5 sm:p-6 xl:p-7 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] hover:shadow-[0_18px_36px_-14px_rgba(20,43,80,0.15)] hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                            >
                                <div className="absolute inset-x-0 top-0 h-[3px] bg-[#FF7014] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                                <div className="w-12 h-12 rounded-[12px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 border border-[#164A83]/15 dark:border-sky-400/20 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-extrabold text-[#142B50] dark:text-white mb-2 font-sans tracking-tight group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors">
                                    {benefit.title}
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                                    {benefit.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bright Sky-Blue Studio CTA Banner Matching Hero Aesthetic */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.45 }}
                    className="bg-gradient-to-r from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/25 dark:via-slate-900 dark:to-slate-900 rounded-[22px] p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-[0_14px_36px_-16px_rgba(20,43,80,0.12)] border border-[#164A83]/15 dark:border-sky-400/20"
                >
                    <svg
                        className="absolute inset-0 w-full h-full pointer-events-none opacity-65 dark:opacity-20"
                        viewBox="0 0 1200 280"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M 520 290 C 720 180, 920 80, 1240 130"
                            fill="none"
                            stroke="#164A83"
                            strokeOpacity="0.11"
                            strokeWidth="1.4"
                        />
                        <path
                            d="M 580 320 C 780 210, 960 120, 1240 175"
                            fill="none"
                            stroke="#164A83"
                            strokeOpacity="0.08"
                            strokeWidth="1.4"
                        />
                    </svg>

                    <div className="relative z-10 max-w-2xl text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.12em] uppercase mb-3.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                            START YOUR PREPARATION
                        </div>
                        <h3 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-sans font-extrabold text-[#142B50] dark:text-white mb-4 tracking-[-0.025em] leading-tight">
                            Ready to boost your <span className="text-[#FF7014]">exam score?</span>
                        </h3>
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6">
                            <div className="inline-flex items-center gap-2 text-[#142B50] dark:text-slate-200 font-bold text-sm">
                                <span className="w-5 h-5 rounded-[6px] bg-white dark:bg-[#164A83]/30 border border-[#164A83]/15 flex items-center justify-center text-[#164A83] dark:text-sky-300">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                </span>
                                10,000+ Questions
                            </div>
                            <div className="inline-flex items-center gap-2 text-[#142B50] dark:text-slate-200 font-bold text-sm">
                                <span className="w-5 h-5 rounded-[6px] bg-white dark:bg-[#164A83]/30 border border-[#164A83]/15 flex items-center justify-center text-[#164A83] dark:text-sky-300">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                </span>
                                Free Registration
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 shrink-0 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                        <Link
                            href="/free-mock-tests"
                            className="w-full sm:w-auto bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold py-3.5 px-7 rounded-[12px] shadow-[0_10px_24px_-10px_rgba(255,112,20,0.65)] hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 text-[15px]"
                        >
                            <span>Start Learning</span>
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/exams"
                            className="w-full sm:w-auto bg-white dark:bg-slate-900 hover:bg-[#E5F3FC] dark:hover:bg-slate-800 text-[#142B50] dark:text-white font-bold py-3.5 px-6 rounded-[12px] border border-slate-200 dark:border-slate-700 hover:border-[#164A83]/35 transition-all duration-200 flex items-center justify-center text-[15px]"
                        >
                            Explore Exams
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
