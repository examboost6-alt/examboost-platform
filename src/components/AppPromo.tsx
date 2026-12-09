"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    BarChart3,
    CheckCircle2,
    ChevronRight,
    Flame,
    PlayCircle,
    Trophy,
} from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

export default function AppPromo() {
    return (
        <section className="relative py-20 sm:py-24 lg:py-28 bg-white dark:bg-[#060D1A] transition-colors duration-300 z-10 overflow-hidden font-sans border-b border-slate-200/70 dark:border-slate-800/70">
            <HomeSectionBackdrop variant="c" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-10">
                    {/* Left Column */}
                    <div className="w-full lg:w-[50%]">
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.05 }}
                            transition={{ duration: 0.45 }}
                            className="flex flex-col items-start sm:items-center lg:items-start text-left sm:text-center lg:text-left"
                        >
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[11px] font-bold tracking-[0.14em] uppercase mb-5 text-[#164A83] dark:text-sky-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                START LEARNING ON THE GO
                            </div>

                            <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-sans font-extrabold tracking-[-0.025em] text-[#142B50] dark:text-white leading-[1.12] mb-4">
                                Download the App for <br className="hidden sm:block" />
                                <span className="text-[#FF7014]">Seamless Preparation</span>
                            </h2>

                            <p className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-xl mb-7">
                                Practice mock tests, review detailed solutions, and track AI performance reports anytime, anywhere.
                            </p>

                            <ul className="space-y-3 mb-8 text-left">
                                {[
                                    'Daily Current Affairs PDF',
                                    'Instant Post-Exam Notifications',
                                    'Offline Mode Available',
                                ].map((feat) => (
                                    <li key={feat} className="flex items-center gap-3">
                                        <span className="w-6 h-6 rounded-[8px] bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                        </span>
                                        <span className="font-bold text-sm sm:text-[15px] text-[#142B50] dark:text-slate-200">
                                            {feat}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-center lg:justify-start gap-3.5 w-full sm:w-auto">
                                <Link
                                    href="/free-mock-tests"
                                    className="bg-[#FF7014] hover:bg-[#E8600A] text-white px-6 py-3.5 rounded-[12px] shadow-[0_10px_24px_-10px_rgba(255,112,20,0.6)] hover:shadow-[0_14px_28px_-10px_rgba(255,112,20,0.7)] transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-3 min-w-[195px] group"
                                >
                                    <svg viewBox="0 0 512 512" className="w-5 h-5 fill-current group-hover:scale-105 transition-transform">
                                        <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
                                    </svg>
                                    <div className="flex flex-col text-left">
                                        <span className="text-[10px] uppercase font-bold text-white/85 tracking-wider leading-none">
                                            Get it on
                                        </span>
                                        <span className="text-base font-extrabold leading-none mt-1">
                                            Google Play
                                        </span>
                                    </div>
                                </Link>

                                <Link
                                    href="/free-mock-tests"
                                    className="bg-white dark:bg-slate-900 text-[#142B50] dark:text-white hover:bg-[#E5F3FC] dark:hover:bg-slate-800 px-6 py-3.5 rounded-[12px] shadow-[0_6px_18px_-8px_rgba(20,43,80,0.12)] transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-3 min-w-[195px] group border border-slate-200 dark:border-slate-700 hover:border-[#164A83]/35"
                                >
                                    <svg viewBox="0 0 384 512" className="w-5 h-5 fill-current group-hover:scale-105 transition-transform">
                                        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                                    </svg>
                                    <div className="flex flex-col text-left">
                                        <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider leading-none">
                                            Download on the
                                        </span>
                                        <span className="text-base font-extrabold leading-none mt-1">
                                            App Store
                                        </span>
                                    </div>
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Hero-Matched Studio Arch Stage + Sleek Mobile App UI Mockup */}
                    <div className="w-full lg:w-[46%] flex justify-center lg:justify-end relative px-3 sm:px-0">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.05 }}
                            transition={{ duration: 0.5 }}
                            className="relative w-full max-w-[295px] min-[380px]:max-w-[325px] sm:max-w-[350px] pb-3"
                        >
                            {/* Soft Curved Sky-Blue Studio Stage Behind Phone (Matches Hero 1:1) */}
                            <div className="absolute -inset-x-3 sm:-inset-x-6 top-8 bottom-0 rounded-t-[140px] sm:rounded-t-[160px] rounded-b-[22px] bg-gradient-to-b from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/25 dark:via-[#164A83]/15 dark:to-slate-900/40 border border-[#164A83]/10 dark:border-sky-400/15 -z-10" />

                            {/* Phone Frame */}
                            <div className="relative border-[7px] border-[#142B50] dark:border-slate-800 rounded-[2.5rem] shadow-[0_20px_44px_-14px_rgba(20,43,80,0.22)] bg-white dark:bg-[#0B1222] overflow-hidden">
                                {/* Top Notch */}
                                <div className="h-6 bg-[#142B50] dark:bg-slate-800 w-32 mx-auto rounded-b-2xl flex items-center justify-center">
                                    <span className="w-10 h-1 rounded-full bg-slate-500/70" />
                                </div>

                                {/* App Screen Content */}
                                <div className="p-4 sm:p-5 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#164A83] dark:text-sky-300">
                                                ExamBoost Mobile
                                            </div>
                                            <div className="text-sm font-extrabold text-[#142B50] dark:text-white">
                                                Daily Practice Hub
                                            </div>
                                        </div>
                                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 text-[#142B50] dark:text-sky-200 text-[10px] font-bold">
                                            <Flame className="w-3 h-3 text-[#FF7014]" />
                                            12d Streak
                                        </span>
                                    </div>

                                    {/* Mini Score Card in Hero's Light Sky Studio Style */}
                                    <div className="bg-gradient-to-br from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/35 dark:via-slate-800 dark:to-slate-900 border border-[#164A83]/20 dark:border-sky-400/20 rounded-[16px] p-4">
                                        <div className="flex items-center justify-between mb-1.5">
                                            <span className="text-[11px] font-bold text-[#164A83] dark:text-sky-300">
                                                Latest Mock Percentile
                                            </span>
                                            <Trophy className="w-4 h-4 text-[#FF7014]" />
                                        </div>
                                        <div className="text-2xl font-extrabold tracking-tight text-[#142B50] dark:text-white">
                                            98.6%ile
                                        </div>
                                        <div className="mt-2.5 h-1.5 bg-white dark:bg-slate-700 border border-[#164A83]/10 rounded-full overflow-hidden">
                                            <div className="w-[84%] h-full bg-[#FF7014] rounded-full" />
                                        </div>
                                    </div>

                                    {/* Quick Practice Cards */}
                                    <div className="space-y-2.5">
                                        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-[14px] p-3 flex items-center justify-between shadow-[0_2px_10px_-4px_rgba(20,43,80,0.06)]">
                                            <div className="flex items-center gap-2.5">
                                                <span className="w-8 h-8 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#FF7014] flex items-center justify-center">
                                                    <PlayCircle className="w-4 h-4" />
                                                </span>
                                                <div>
                                                    <div className="text-xs font-extrabold text-[#142B50] dark:text-white">
                                                        JEE Main Full Mock #04
                                                    </div>
                                                    <div className="text-[10px] text-slate-500 font-medium">
                                                        75 Qs &bull; 180 Mins
                                                    </div>
                                                </div>
                                            </div>
                                            <ChevronRight className="w-4 h-4 text-slate-400" />
                                        </div>

                                        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-[14px] p-3 flex items-center justify-between shadow-[0_2px_10px_-4px_rgba(20,43,80,0.06)]">
                                            <div className="flex items-center gap-2.5">
                                                <span className="w-8 h-8 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center">
                                                    <BarChart3 className="w-4 h-4" />
                                                </span>
                                                <div>
                                                    <div className="text-xs font-extrabold text-[#142B50] dark:text-white">
                                                        Weak Topic Insights
                                                    </div>
                                                    <div className="text-[10px] text-slate-500 font-medium">
                                                        Updated automatically
                                                    </div>
                                                </div>
                                            </div>
                                            <ChevronRight className="w-4 h-4 text-slate-400" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Clean Grounded Horizon Line matching Hero */}
                            <div className="absolute -inset-x-4 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#164A83]/25 to-transparent z-10" />

                            {/* Die-Cut White Floating Badge matching Hero Sticker (safe xl+ position so it never collides on 1024px laptops) */}
                            <motion.div
                                animate={{ y: [0, -7, 0] }}
                                transition={{ repeat: Infinity, duration: 4.2, ease: 'easeInOut', delay: 0.4 }}
                                className="hidden xl:flex absolute -left-16 2xl:-left-24 bottom-10 bg-white dark:bg-slate-900 p-3 rounded-[16px] items-center gap-3 shadow-[0_6px_18px_-4px_rgba(20,43,80,0.14)] border border-slate-200/90 dark:border-slate-700 z-30"
                            >
                                <div className="w-9 h-9 bg-[#E5F3FC] dark:bg-[#164A83]/35 border border-[#164A83]/15 rounded-[10px] flex items-center justify-center text-[#164A83] dark:text-sky-300">
                                    <CheckCircle2 className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="font-extrabold text-[#142B50] dark:text-white text-xs">
                                        Offline Test Mode
                                    </p>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                                        Syncs scores seamlessly
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
