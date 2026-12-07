"use client";

import { motion } from 'framer-motion';
import { Award, CheckCircle2, FileCheck2, Users } from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

const stats = [
    {
        icon: Users,
        count: "1 Lakh+",
        label: "Active Aspirants",
    },
    {
        icon: Award,
        count: "10,000+",
        label: "Govt. Selections",
    },
    {
        icon: CheckCircle2,
        count: "95%",
        label: "Success Rate",
    },
    {
        icon: FileCheck2,
        count: "50 Million+",
        label: "Tests Attempted",
    },
];

export default function TrustIndicators() {
    return (
        <section className="relative w-full py-12 sm:py-16 bg-white dark:bg-[#060D1A] border-b border-slate-200/70 dark:border-slate-800/70 overflow-hidden z-10">
            <HomeSectionBackdrop variant="a" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
                    {stats.map((stat, idx) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.06, duration: 0.35 }}
                                viewport={{ once: true }}
                                className="group relative bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 rounded-[18px] p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] hover:shadow-[0_16px_32px_-12px_rgba(20,43,80,0.14)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 overflow-hidden"
                            >
                                <div className="absolute inset-x-0 top-0 h-[3px] bg-[#FF7014] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

                                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[12px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 border border-[#164A83]/15 dark:border-sky-400/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                                    <Icon className="w-6 h-6" />
                                </div>

                                <div className="min-w-0">
                                    <div className="text-xl sm:text-2xl lg:text-[1.7rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-tight leading-none mb-1.5 group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors">
                                        {stat.count}
                                    </div>
                                    <p className="text-[11px] sm:text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.08em] leading-snug">
                                        {stat.label}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
