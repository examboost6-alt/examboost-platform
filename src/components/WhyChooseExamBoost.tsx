"use client";

import { motion } from 'framer-motion';
import HomeSectionBackdrop from './HomeSectionBackdrop';

interface FeatureCard {
    number: string;
    title: string;
    description: string;
    visual: React.ReactNode;
}

const features: FeatureCard[] = [
    {
        number: '01',
        title: 'Real Exam Experience',
        description: 'Practice with an exam-like interface designed for competitive examinations.',
        visual: (
            <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11" aria-hidden="true">
                <rect x="6" y="10" width="52" height="38" rx="6" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
                <path d="M6 19H58" stroke="#164A83" strokeWidth="2" />
                <circle cx="12" cy="14.5" r="1.5" fill="#142B50" />
                <circle cx="17" cy="14.5" r="1.5" fill="#142B50" />
                <rect x="12" y="25" width="22" height="4" rx="2" fill="#142B50" />
                <rect x="12" y="33" width="16" height="3" rx="1.5" fill="#164A83" fillOpacity="0.45" />
                <rect x="12" y="39" width="19" height="3" rx="1.5" fill="#164A83" fillOpacity="0.45" />
                <rect x="40" y="25" width="12" height="7" rx="2" fill="#FFFFFF" stroke="#164A83" strokeWidth="1.5" />
                <rect x="40" y="35" width="12" height="7" rx="2" fill="#FF7014" />
                <path d="M24 48L21 54H43L40 48" stroke="#142B50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        number: '02',
        title: 'Previous Year Questions',
        description: 'Practice exam-focused previous year questions.',
        visual: (
            <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11" aria-hidden="true">
                <rect x="16" y="8" width="36" height="44" rx="5" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
                <rect x="11" y="13" width="36" height="44" rx="5" fill="#FFFFFF" stroke="#142B50" strokeWidth="2" />
                <path d="M35 13V25L39 22L43 25V13" fill="#FF7014" stroke="#FF7014" strokeWidth="1.5" strokeLinejoin="round" />
                <rect x="18" y="23" width="12" height="3.5" rx="1.75" fill="#142B50" />
                <rect x="18" y="31" width="22" height="3" rx="1.5" fill="#164A83" fillOpacity="0.45" />
                <rect x="18" y="38" width="18" height="3" rx="1.5" fill="#164A83" fillOpacity="0.45" />
                <rect x="18" y="45" width="14" height="3" rx="1.5" fill="#164A83" fillOpacity="0.45" />
            </svg>
        ),
    },
    {
        number: '03',
        title: 'Detailed Solutions',
        description: 'Understand questions with clear explanations and solutions.',
        visual: (
            <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11" aria-hidden="true">
                <rect x="10" y="10" width="44" height="44" rx="8" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
                <circle cx="21" cy="23" r="4.5" fill="#FFFFFF" stroke="#164A83" strokeWidth="1.8" />
                <path d="M19 23L20.5 24.5L23.5 21.5" stroke="#FF7014" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="30" y="21" width="17" height="3.5" rx="1.75" fill="#142B50" />
                <circle cx="21" cy="35" r="4.5" fill="#FFFFFF" stroke="#164A83" strokeWidth="1.8" />
                <path d="M19 35L20.5 36.5L23.5 33.5" stroke="#FF7014" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="30" y="33" width="14" height="3.5" rx="1.75" fill="#164A83" fillOpacity="0.55" />
                <rect x="17" y="44" width="30" height="3.5" rx="1.75" fill="#FF7014" fillOpacity="0.85" />
            </svg>
        ),
    },
    {
        number: '04',
        title: 'Performance Analytics',
        description: 'Track your accuracy, speed and test performance.',
        visual: (
            <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11" aria-hidden="true">
                <rect x="8" y="10" width="48" height="44" rx="8" fill="#E5F3FC" stroke="#164A83" strokeWidth="2" />
                <path d="M15 44H49" stroke="#142B50" strokeWidth="2" strokeLinecap="round" />
                <rect x="17" y="33" width="6" height="11" rx="2" fill="#164A83" fillOpacity="0.45" />
                <rect x="26" y="27" width="6" height="17" rx="2" fill="#164A83" />
                <rect x="35" y="30" width="6" height="14" rx="2" fill="#142B50" />
                <rect x="44" y="20" width="6" height="24" rx="2" fill="#FF7014" />
                <path d="M18 26L28 20L37 23L47 15" stroke="#142B50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="47" cy="15" r="2.5" fill="#FF7014" />
            </svg>
        ),
    },
];

export default function WhyChooseExamBoost() {
    return (
        <section className="py-20 sm:py-24 bg-white dark:bg-[#060D1A] relative z-10 border-b border-slate-200/70 dark:border-slate-800/70 overflow-hidden">
            <HomeSectionBackdrop variant="d" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-4"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                        BUILT FOR EXAM PRECISION
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.05 }}
                        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-sans font-extrabold tracking-[-0.025em] text-[#142B50] dark:text-white leading-[1.12] mb-3.5"
                    >
                        Why Choose <span className="text-[#FF7014]">ExamBoost?</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed"
                    >
                        Everything you need to prepare, practice and perform better.
                    </motion.p>
                </div>

                {/* 4 Feature Cards in One Row on Desktop */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 xl:gap-6">
                    {features.map((item, idx) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.06 }}
                            className="group relative bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 rounded-[18px] p-5 sm:p-6 xl:p-7 shadow-[0_6px_24px_-10px_rgba(20,43,80,0.08)] hover:shadow-[0_18px_36px_-12px_rgba(20,43,80,0.14)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                        >
                            {/* Subtle Top Orange Accent Line on Hover */}
                            <div className="absolute inset-x-0 top-0 h-[3px] bg-[#FF7014] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                            <div>
                                <div className="flex items-start justify-between gap-4 mb-6">
                                    <div className="w-14 h-14 rounded-[14px] bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                                        {item.visual}
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#164A83] dark:text-sky-300 bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 px-2.5 py-1 rounded-[8px]">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                        {item.number}
                                    </span>
                                </div>

                                <h3 className="text-lg sm:text-[1.15rem] font-sans font-extrabold text-[#142B50] dark:text-white mb-2.5 group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors">
                                    {item.title}
                                </h3>

                                <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                                    {item.description}
                                </p>
                            </div>

                            <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center gap-2">
                                <span className="w-5 h-[2px] rounded-full bg-[#FF7014] group-hover:w-8 transition-all duration-300" />
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#164A83] dark:text-sky-300 group-hover:text-[#142B50] dark:group-hover:text-white transition-colors">
                                    ExamTech Standard
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
