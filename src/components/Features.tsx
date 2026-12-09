"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
    BarChart3,
    ChevronRight,
    FileCheck2,
    MonitorCheck,
    Sparkles,
    Trophy,
} from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

export default function Features() {
    return (
        <section className="relative py-20 sm:py-24 lg:py-28 bg-white dark:bg-[#060D1A] overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 z-10">
            <HomeSectionBackdrop variant="b" />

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
                        THE EXAMBOOST ADVANTAGE
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.05 }}
                        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-sans font-extrabold tracking-[-0.025em] text-[#142B50] dark:text-white leading-[1.12] mb-3.5"
                    >
                        Built to Give You an <span className="text-[#FF7014]">Unfair Advantage</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed"
                    >
                        Experience a testing engine engineered to optimize your scores, isolate weak spots, and simulate real exam pressure.
                    </motion.p>
                </div>

                {/* Asymmetrical Bento Grid — Responsive 1 col mobile / 2 col tablet / 3 col laptop+ */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                    {/* Card 1: AI Performance Analytics (2 cols on tablet & laptop) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="md:col-span-2 lg:col-span-2 bg-white dark:bg-slate-900/90 rounded-[20px] p-5 sm:p-7 xl:p-9 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 shadow-[0_8px_28px_-12px_rgba(20,43,80,0.09)] hover:shadow-[0_18px_38px_-14px_rgba(20,43,80,0.16)] overflow-hidden relative group flex flex-col sm:flex-row items-stretch justify-between gap-6 xl:gap-8 transition-all duration-300"
                    >
                        <div className="absolute top-0 right-0 w-[55%] h-full bg-gradient-to-bl from-[#E5F3FC]/75 via-[#EDF7FD]/35 to-transparent dark:from-[#164A83]/20 pointer-events-none" />

                        <div className="relative z-10 w-full sm:w-[50%] flex flex-col justify-center">
                            <div className="w-12 h-12 rounded-[12px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center mb-5 border border-[#164A83]/15 dark:border-sky-400/20">
                                <BarChart3 className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl sm:text-2xl xl:text-[1.65rem] font-sans font-extrabold text-[#142B50] dark:text-white mb-2.5 tracking-tight leading-snug">
                                AI Performance Analytics
                            </h3>
                            <p className="text-slate-600 dark:text-slate-300 font-medium text-sm xl:text-base leading-relaxed">
                                Identify weak chapters instantly. Our analytics engine evaluates every attempt and builds targeted practice sets where you lose marks.
                            </p>
                        </div>

                        {/* Interactive UI Mockup (Flex-positioned so it never overlaps text at any screen size) */}
                        <div className="relative z-10 w-full sm:w-[48%] bg-[#EDF7FD]/90 dark:bg-slate-900 rounded-[16px] border border-[#164A83]/15 dark:border-slate-700 shadow-[0_10px_24px_-10px_rgba(20,43,80,0.12)] p-4 sm:p-5 group-hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between">
                            <div className="flex items-center justify-between gap-2 mb-3.5">
                                <div className="min-w-0">
                                    <div className="text-xs font-extrabold text-[#142B50] dark:text-white truncate">Chapter Analysis</div>
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate">Physics &bull; Kinematics</div>
                                </div>
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-white dark:bg-slate-800 text-[#142B50] dark:text-sky-200 border border-[#164A83]/15 dark:border-slate-700 rounded-full text-[10px] font-bold shrink-0">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                    Focus Area
                                </span>
                            </div>

                            <div className="bg-white dark:bg-slate-800/80 rounded-[14px] p-3.5 border border-slate-200/80 dark:border-slate-700 flex-1 flex flex-col justify-center">
                                <div className="flex justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                                    <span>Topic Accuracy</span>
                                    <span className="text-[#142B50] dark:text-white">42%</span>
                                </div>
                                <div className="w-full h-2 bg-[#E5F3FC] dark:bg-slate-700 rounded-full overflow-hidden mb-3.5">
                                    <div className="w-[42%] h-full bg-[#FF7014] rounded-full" />
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    <div className="bg-[#EDF7FD]/70 dark:bg-slate-900 p-2.5 rounded-[10px] border border-[#164A83]/10 dark:border-slate-700">
                                        <div className="text-[10px] text-slate-500 font-semibold mb-0.5">Time / Ques</div>
                                        <div className="text-xs font-extrabold text-[#142B50] dark:text-white">2m 15s</div>
                                    </div>
                                    <div className="bg-[#EDF7FD]/70 dark:bg-slate-900 p-2.5 rounded-[10px] border border-[#164A83]/10 dark:border-slate-700">
                                        <div className="text-[10px] text-slate-500 font-semibold mb-0.5">Attempted</div>
                                        <div className="text-xs font-extrabold text-[#164A83] dark:text-sky-300">18 / 25</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 2: Official Exam Interface */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.06 }}
                        className="bg-white dark:bg-slate-900/90 rounded-[20px] p-5 sm:p-7 xl:p-8 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 shadow-[0_8px_28px_-12px_rgba(20,43,80,0.09)] hover:shadow-[0_18px_38px_-14px_rgba(20,43,80,0.16)] overflow-hidden relative group flex flex-col justify-between transition-all duration-300"
                    >
                        <div className="relative z-10 flex flex-col h-full">
                            <div className="w-12 h-12 rounded-[12px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center mb-5 border border-[#164A83]/15 dark:border-sky-400/20">
                                <MonitorCheck className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl xl:text-2xl font-sans font-extrabold mb-2.5 text-[#142B50] dark:text-white tracking-tight">
                                Official Exam Interface
                            </h3>
                            <p className="text-slate-600 dark:text-slate-300 text-sm xl:text-base font-medium leading-relaxed">
                                Practice on the exact CBT interface used in NTA &amp; TCS iON exams to eliminate exam-day friction.
                            </p>

                            <div className="mt-auto pt-6">
                                <div className="bg-[#EDF7FD]/80 dark:bg-slate-900 text-[#142B50] dark:text-slate-200 p-3 rounded-[14px] border border-[#164A83]/15 dark:border-slate-700 flex items-center justify-between gap-2 font-bold text-xs">
                                    <span className="truncate">Mark for Review &amp; Next</span>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white dark:bg-[#164A83]/30 border border-[#164A83]/15 text-[#164A83] dark:text-sky-300 text-[10px] font-bold shrink-0">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                        Saved
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Card 3: All India Ranking */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.12 }}
                        className="bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 text-[#142B50] dark:text-white rounded-[20px] p-5 sm:p-7 xl:p-8 shadow-[0_8px_28px_-12px_rgba(20,43,80,0.09)] hover:shadow-[0_18px_38px_-14px_rgba(20,43,80,0.16)] relative group flex flex-col justify-between transition-all duration-300"
                    >
                        <div>
                            <div className="w-12 h-12 rounded-[12px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center mb-5 border border-[#164A83]/15 dark:border-sky-400/20">
                                <Trophy className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl xl:text-2xl font-sans font-extrabold mb-2.5 tracking-tight">
                                All India Ranking
                            </h3>
                            <p className="text-slate-600 dark:text-slate-300 text-sm xl:text-base font-medium leading-relaxed">
                                Benchmark your score against aspirants nationwide with real-time percentiles and rank prediction.
                            </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs font-bold">
                            <span className="text-slate-500 dark:text-slate-400">Live Percentile</span>
                            <span className="inline-flex items-center gap-1 text-[#142B50] dark:text-sky-200 bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 px-2.5 py-1 rounded-full">
                                <Sparkles className="w-3.5 h-3.5 text-[#FF7014]" />
                                Top 2%
                            </span>
                        </div>
                    </motion.div>

                    {/* Card 4: Detailed Step-by-Step Solutions (2 cols on tablet & laptop) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.18 }}
                        className="md:col-span-2 lg:col-span-2 bg-white dark:bg-slate-900/90 rounded-[20px] p-5 sm:p-7 xl:p-9 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 shadow-[0_8px_28px_-12px_rgba(20,43,80,0.09)] hover:shadow-[0_18px_38px_-14px_rgba(20,43,80,0.16)] overflow-hidden relative flex flex-col sm:flex-row items-center gap-6 xl:gap-7 transition-all duration-300 group"
                    >
                        <div className="w-full sm:w-1/2 relative z-10">
                            <div className="w-12 h-12 rounded-[12px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center mb-5 border border-[#164A83]/15 dark:border-sky-400/20">
                                <FileCheck2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl xl:text-2xl font-sans font-extrabold text-[#142B50] dark:text-white mb-2.5 tracking-tight">
                                Detailed Step-by-Step Solutions
                            </h3>
                            <p className="text-slate-600 dark:text-slate-300 text-sm xl:text-base font-medium leading-relaxed">
                                Understand the complete concept behind every question with clear text explanations, formula derivations, and shortcut elimination methods.
                            </p>
                        </div>

                        <Link
                            href="/free-mock-tests"
                            className="w-full sm:w-1/2 bg-[#E5F3FC] dark:bg-slate-900 rounded-[16px] aspect-video relative overflow-hidden flex items-center justify-center border border-[#164A83]/15 dark:border-slate-700 shadow-sm"
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop"
                                alt="Detailed Step-by-Step Solutions"
                                fill
                                sizes="(max-width: 768px) 100vw, 45vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-[#142B50]/25 group-hover:bg-[#142B50]/15 transition-colors" />
                            <div className="relative z-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm px-4 py-2.5 rounded-[12px] flex items-center gap-1.5 shadow-[0_8px_20px_-6px_rgba(20,43,80,0.2)] group-hover:bg-[#FF7014] group-hover:text-white transition-colors duration-200 font-bold text-xs text-[#142B50] dark:text-white border border-slate-200/80 dark:border-slate-700">
                                <span>Try Free Diagnostic Test</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                            </div>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
