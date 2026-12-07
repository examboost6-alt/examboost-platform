"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, ChevronRight, PlayCircle, Sparkles } from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

export default function FreeTests() {
    return (
        <section className="relative py-20 sm:py-24 lg:py-28 bg-white dark:bg-[#060D1A] transition-colors duration-300 z-10 overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
            <HomeSectionBackdrop variant="d" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16"
                >
                    {/* Left Content */}
                    <div className="w-full lg:w-[49%]">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 font-bold text-[11px] tracking-[0.14em] uppercase mb-5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                            START WITHOUT PAYING
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-sans font-extrabold tracking-[-0.025em] text-[#142B50] dark:text-white leading-[1.12] mb-4">
                            Unlock <span className="text-[#FF7014]">Free</span> Premium <br className="hidden sm:block" />
                            JEE &amp; SSC Mock Tests
                        </h2>

                        <p className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed mb-7">
                            Experience our actual testing environment and powerful post-exam analytics for zero cost. Whether you need a{' '}
                            <strong className="text-[#142B50] dark:text-white font-bold">JEE mock test free</strong> of charge or are exploring{' '}
                            <strong className="text-[#142B50] dark:text-white font-bold">SSC preparation</strong>, establish your baseline today.
                        </p>

                        <div className="flex flex-wrap gap-3 mb-8">
                            {['Actual TCS Interface', 'Advanced Analytics', 'Current Affairs Vault'].map((item) => (
                                <div
                                    key={item}
                                    className="inline-flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-700 px-3.5 py-2 rounded-[10px] text-xs font-bold text-[#142B50] dark:text-slate-200 shadow-[0_2px_10px_-4px_rgba(20,43,80,0.05)]"
                                >
                                    <span className="w-5 h-5 rounded-[6px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center">
                                        <Check className="w-3 h-3" />
                                    </span>
                                    {item}
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                            <Link
                                href="/free-mock-tests"
                                className="inline-flex bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold py-3.5 px-7 rounded-[12px] shadow-[0_10px_24px_-10px_rgba(255,112,20,0.6)] hover:shadow-[0_14px_28px_-10px_rgba(255,112,20,0.75)] hover:-translate-y-0.5 transition-all duration-200 items-center justify-center gap-2 text-[15px] sm:w-auto w-full group"
                            >
                                <span>Start Free Assessment</span>
                                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                        </div>
                    </div>

                    {/* Right Interactive CBT Launcher Preview on Soft Sky Studio Backdrop */}
                    <div className="w-full lg:w-[49%] relative z-10 flex justify-center lg:justify-end">
                        <div className="w-full max-w-[520px] bg-gradient-to-b from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/25 dark:via-[#164A83]/10 dark:to-slate-900/50 border border-[#164A83]/15 dark:border-sky-400/15 rounded-[24px] p-4 sm:p-5 shadow-[0_16px_40px_-16px_rgba(20,43,80,0.13)] relative">
                            {/* Floating Die-Cut White Sticker matching Hero Sticker */}
                            <motion.div
                                animate={{ y: [0, -6, 0] }}
                                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                                className="hidden sm:flex absolute -top-4 -right-3 bg-white dark:bg-slate-900 text-[#142B50] dark:text-white border border-slate-200/90 dark:border-slate-700 font-extrabold text-xs px-3.5 py-2 rounded-[14px] shadow-[0_6px_18px_-4px_rgba(20,43,80,0.14)] items-center gap-2 z-20"
                            >
                                <Sparkles className="w-3.5 h-3.5 text-[#FF7014]" />
                                SSC CGL <span className="px-2 py-0.5 bg-[#FF7014] text-white rounded-[6px] text-[10px]">100% FREE</span>
                            </motion.div>

                            {/* Browser Frame */}
                            <div className="w-full bg-white dark:bg-[#060D1A] rounded-[18px] border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-[0_8px_24px_-12px_rgba(20,43,80,0.1)]">
                                <div className="h-9 bg-[#EDF7FD] dark:bg-slate-900 flex items-center px-4 gap-2 border-b border-slate-200/80 dark:border-slate-800">
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#142B50]/25 dark:bg-slate-600" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#164A83]/35 dark:bg-slate-600" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF7014]/70" />
                                    <span className="ml-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                        examboost.in/free-mock-tests
                                    </span>
                                </div>

                                <div className="p-5 sm:p-6">
                                    <div className="flex items-center gap-2.5 mb-1.5">
                                        <div className="w-8 h-8 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 flex items-center justify-center text-[#164A83] dark:text-sky-300">
                                            <PlayCircle className="w-4 h-4" />
                                        </div>
                                        <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
                                            Free Diagnostic Mocks
                                        </h3>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-5 font-medium">
                                        Attempt full-length mocks to benchmark your preparation.
                                    </p>

                                    <div className="flex flex-col gap-3">
                                        {[
                                            {
                                                title: 'SSC CGL Tier 1 - Full Mock',
                                                meta: '100 Qs • 60 Mins',
                                                tag: 'LIVE',
                                                isLive: true,
                                            },
                                            {
                                                title: 'RRB NTPC Stage 1 CBT',
                                                meta: '100 Qs • 90 Mins',
                                                tag: 'NEW',
                                                isLive: false,
                                            },
                                        ].map((test) => (
                                            <div
                                                key={test.title}
                                                className="w-full bg-[#EDF7FD]/55 dark:bg-slate-900/90 border border-[#164A83]/12 dark:border-slate-800 rounded-[14px] p-3.5 hover:bg-white dark:hover:bg-slate-900 hover:border-[#164A83]/30 transition-all"
                                            >
                                                <div className="flex justify-between items-start mb-3 gap-2">
                                                    <div>
                                                        <div className="text-sm font-extrabold text-[#142B50] dark:text-white">
                                                            {test.title}
                                                        </div>
                                                        <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                                                            {test.meta}
                                                        </div>
                                                    </div>
                                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/35 border border-[#164A83]/15 text-[#164A83] dark:text-sky-300">
                                                        {test.isLive && (
                                                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                                        )}
                                                        {test.tag}
                                                    </span>
                                                </div>
                                                <Link
                                                    href="/free-mock-tests"
                                                    className="w-full py-2.5 bg-[#142B50] hover:bg-[#FF7014] dark:bg-[#164A83] dark:hover:bg-[#FF7014] text-white text-xs font-bold rounded-[10px] transition-colors flex items-center justify-center gap-1.5"
                                                >
                                                    <span>Start Test Now</span>
                                                    <ChevronRight className="w-3.5 h-3.5" />
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
