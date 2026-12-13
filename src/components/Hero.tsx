"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
    Atom,
    BarChart3,
    Briefcase,
    Building2,
    Calculator,
    ChevronRight,
    FileCheck2,
    FileSpreadsheet,
    Landmark,
    MonitorCheck,
    PieChart,
    ShieldCheck,
    Stethoscope,
    Train,
} from 'lucide-react';

const examCategories = [
    { name: 'Engineering (JEE)', href: '/exams/engineering-entrance', icon: Atom },
    { name: 'Medical (NEET)', href: '/exams/medical-entrance', icon: Stethoscope },
    { name: 'US CPA', href: '/exams/us-cpa', icon: Calculator },
    { name: 'US CMA', href: '/exams?category=finance-accounting&exam=US%20CMA', icon: PieChart },
    { name: 'CIA', href: '/exams?category=finance-accounting&exam=CIA', icon: ShieldCheck },
    { name: 'EA (IRS SEE)', href: '/exams?category=finance-accounting&exam=EA%20(IRS%20SEE)', icon: FileSpreadsheet },
    { name: 'UPSC', href: '/exams/upsc-civil-services', icon: Landmark },
    { name: 'SSC', href: '/exams/ssc-exams', icon: Building2 },
    { name: 'Banking', href: '/exams/banking', icon: Briefcase },
    { name: 'Railways', href: '/exams/railways', icon: Train },
];

export default function Hero() {
    return (
        <section className="relative w-full bg-white dark:bg-[#060D1A] overflow-hidden pt-20 sm:pt-24 lg:pt-24 xl:pt-28 pb-10 sm:pb-12 lg:pb-14 border-b border-slate-200/70 dark:border-slate-800/70">
            {/* Subtle Architectural Grid Texture */}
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

            {/* Sophisticated Light-Blue Flowing Ribbon Curves & Subtle Contour Lines */}
            <svg
                className="absolute inset-x-0 top-12 w-full h-[calc(100%-3rem)] pointer-events-none z-0"
                viewBox="0 0 1440 760"
                preserveAspectRatio="none"
                aria-hidden="true"
            >
                <path
                    d="M -120 620 C 180 560, 420 220, 780 280 C 1080 330, 1240 160, 1560 110"
                    fill="none"
                    stroke="#E5F3FC"
                    strokeWidth="150"
                    strokeLinecap="round"
                    className="dark:opacity-[0.07]"
                />
                <path
                    d="M 280 760 C 560 660, 820 450, 1180 510 C 1320 535, 1430 480, 1540 430"
                    fill="none"
                    stroke="#EDF7FD"
                    strokeWidth="110"
                    strokeLinecap="round"
                    className="dark:opacity-[0.05]"
                />
                <path
                    d="M -120 555 C 180 495, 420 155, 780 215 C 1080 265, 1240 95, 1560 45"
                    fill="none"
                    stroke="#164A83"
                    strokeWidth="1.2"
                    strokeOpacity="0.11"
                />
                <path
                    d="M -120 685 C 180 625, 420 285, 780 345 C 1080 395, 1240 225, 1560 175"
                    fill="none"
                    stroke="#164A83"
                    strokeWidth="1.2"
                    strokeOpacity="0.08"
                />
            </svg>

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                {/* Main Two-Column Hero: 48% Left / 52% Right */}
                <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-10 lg:gap-8 xl:gap-12">
                    {/* LEFT COLUMN (~48%): Headline, Value Prop, CTAs, Feature Labels */}
                    <div className="w-full lg:w-[48%] flex flex-col items-start sm:items-center lg:items-start text-left sm:text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35 }}
                            className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[10px] sm:text-[11px] font-bold tracking-[0.08em] sm:tracking-[0.14em] uppercase mb-4 sm:mb-5 max-w-full"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014] shrink-0" />
                            <span className="truncate">YOUR EXAM. YOUR TARGET. YOUR SUCCESS.</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.05 }}
                            className="text-[1.95rem] min-[380px]:text-[2.25rem] sm:text-5xl lg:text-[2.75rem] xl:text-[3.35rem] 2xl:text-[3.65rem] font-sans font-extrabold text-[#142B50] dark:text-white leading-[1.1] tracking-[-0.025em] mb-4 sm:mb-5"
                        >
                            Prepare <span className="text-[#FF7014]">Smarter.</span>
                            <br />
                            Practice Better.
                            <br />
                            Achieve <span className="text-[#FF7014]">More.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="text-[15px] sm:text-base xl:text-[1.075rem] text-slate-600 dark:text-slate-300 max-w-[520px] leading-relaxed mb-6 sm:mb-7 font-medium"
                        >
                            Online mock tests, previous year questions and performance analytics to help you prepare smarter for competitive examinations.
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.15 }}
                            className="flex flex-col sm:flex-row items-stretch sm:items-center sm:justify-center lg:justify-start gap-3 sm:gap-3.5 w-full sm:w-auto mb-7 sm:mb-8"
                        >
                            <Link
                                href="/exams"
                                className="inline-flex items-center justify-center gap-2 bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-sm xl:text-[15px] px-6 xl:px-7 py-3.5 rounded-[12px] shadow-[0_10px_24px_-10px_rgba(255,112,20,0.6)] hover:shadow-[0_14px_28px_-10px_rgba(255,112,20,0.7)] transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto"
                            >
                                Explore Test Series
                                <ChevronRight className="w-4 h-4" />
                            </Link>

                            <Link
                                href="#exam-categories"
                                className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900 hover:bg-[#E5F3FC] dark:hover:bg-slate-800 text-[#142B50] dark:text-white font-bold text-sm xl:text-[15px] px-5 xl:px-6 py-3.5 rounded-[12px] border border-slate-200 dark:border-slate-700 hover:border-[#164A83]/35 transition-all duration-200 w-full sm:w-auto"
                            >
                                Explore Exams
                            </Link>
                        </motion.div>

                        {/* Three Compact Feature Labels */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.45, delay: 0.2 }}
                            className="flex flex-wrap items-center sm:justify-center lg:justify-start gap-x-3.5 xl:gap-x-5 gap-y-2.5 pt-4 sm:pt-5 border-t border-slate-200/80 dark:border-slate-800 w-full"
                        >
                            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B50] dark:text-slate-300 whitespace-nowrap">
                                <span className="w-6 h-6 rounded-[8px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
                                    <MonitorCheck className="w-3.5 h-3.5" />
                                </span>
                                Real Exam Interface
                            </div>

                            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B50] dark:text-slate-300 whitespace-nowrap">
                                <span className="w-6 h-6 rounded-[8px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
                                    <FileCheck2 className="w-3.5 h-3.5" />
                                </span>
                                Detailed Solutions
                            </div>

                            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B50] dark:text-slate-300 whitespace-nowrap">
                                <span className="w-6 h-6 rounded-[8px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
                                    <BarChart3 className="w-3.5 h-3.5" />
                                </span>
                                Performance Analytics
                            </div>
                        </motion.div>
                    </div>

                    {/* RIGHT COLUMN (~52%): Student Cutout + Soft Blue Studio Backdrop + Stickers */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.12 }}
                        className="w-full lg:w-[52%] relative pt-2 sm:pt-4 pb-2 lg:px-2 xl:px-4"
                    >
                        {/* Studio Stage with Soft Sky-Blue Backdrop & Grounded Desk Line */}
                        <div className="relative mx-auto max-w-[420px] sm:max-w-[500px] lg:max-w-[490px] xl:max-w-[580px] flex items-end justify-center pt-4 sm:pt-6">
                            {/* Soft curved sky-blue backdrop behind student */}
                            <div
                                className="absolute inset-x-3 sm:inset-x-8 bottom-0 top-5 sm:top-8 rounded-t-[120px] sm:rounded-t-[160px] rounded-b-[22px] bg-gradient-to-b from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/25 dark:via-[#164A83]/15 dark:to-slate-900/40 border border-[#164A83]/10 dark:border-sky-400/15 -z-10"
                            />

                            {/* Sticker 1: Looped Curly Arrow (Left of Student) */}
                            <svg
                                className="absolute left-0 sm:left-3 top-12 sm:top-16 w-12 h-12 min-[380px]:w-15 min-[380px]:h-15 sm:w-22 sm:h-22 xl:w-24 xl:h-24 text-[#142B50] dark:text-slate-200 pointer-events-none select-none z-20"
                                viewBox="0 0 120 110"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M 22 96 C 48 86, 68 62, 62 42 C 56 24, 28 28, 30 46 C 32 64, 72 56, 102 22"
                                    stroke="currentColor"
                                    strokeWidth="3.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M 86 24 L 103 21 L 100 38"
                                    stroke="currentColor"
                                    strokeWidth="3.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>

                            {/* Sticker 2: "Onwards & Upwards" Die-Cut Sticker with Orbit Star (Right of Student) */}
                            <div
                                className="absolute right-0 sm:right-2 top-4 sm:top-9 pointer-events-none select-none z-20 -rotate-12 scale-[0.82] min-[380px]:scale-90 sm:scale-100 origin-top-right"
                                aria-hidden="true"
                            >
                                <div className="relative flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2.5">
                                    {/* Yellow Orbit Ring + 4-point Star */}
                                    <svg
                                        className="absolute inset-0 w-full h-full overflow-visible"
                                        viewBox="0 0 160 90"
                                        fill="none"
                                    >
                                        <ellipse
                                            cx="80"
                                            cy="45"
                                            rx="52"
                                            ry="38"
                                            transform="rotate(-24 80 45)"
                                            stroke="#FACC15"
                                            strokeWidth="2.2"
                                        />
                                        <path
                                            d="M 62 4 L 65.5 13 L 74 16.5 L 65.5 20 L 62 29 L 58.5 20 L 50 16.5 L 58.5 13 Z"
                                            fill="#FACC15"
                                        />
                                    </svg>

                                    {/* Die-Cut White Sticker Text */}
                                    <div className="relative z-10 bg-white dark:bg-slate-900 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-[16px] border border-slate-200/90 dark:border-slate-700 shadow-[0_6px_18px_-4px_rgba(20,43,80,0.14)] text-center leading-[1.1]">
                                        <div className="text-[11px] sm:text-[14px] font-extrabold tracking-tight text-slate-700 dark:text-slate-100">
                                            Onwards
                                        </div>
                                        <div className="text-[11px] sm:text-[14px] font-extrabold tracking-tight text-slate-700 dark:text-slate-100">
                                            &amp; Upwards
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Image
                                src="/hero-student-cutout.png"
                                alt="Confident Indian student in ExamBoost hoodie studying on a laptop"
                                width={1024}
                                height={935}
                                priority
                                sizes="(max-width: 1024px) 100vw, 580px"
                                className="relative z-10 w-[92%] sm:w-[88%] h-auto object-contain select-none drop-shadow-[0_14px_24px_rgba(20,43,80,0.10)]"
                            />

                            {/* Clean grounded desk horizon line */}
                            <div className="absolute inset-x-2 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#164A83]/25 to-transparent z-10" />
                        </div>
                    </motion.div>
                </div>

                {/* EXAM CATEGORY STRIP (Third on mobile, directly below hero on desktop) */}
                <motion.div
                    id="exam-categories"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.25 }}
                    className="mt-9 sm:mt-12 lg:mt-11 xl:mt-14 pt-6 sm:pt-7 border-t border-slate-200/80 dark:border-slate-800/80 scroll-mt-24"
                >
                    <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#164A83] dark:text-sky-300">
                            Popular Exam Categories
                        </span>
                        <Link
                            href="/exams"
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#142B50] dark:text-slate-300 hover:text-[#FF7014] transition-colors shrink-0"
                        >
                            View All Exams <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
                        {examCategories.map((cat) => {
                            const Icon = cat.icon;
                            return (
                                <Link
                                    key={cat.name}
                                    href={cat.href}
                                    className="group bg-white dark:bg-slate-900/90 hover:bg-[#E5F3FC] dark:hover:bg-[#164A83]/25 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 rounded-[14px] px-3 sm:px-3.5 py-3 flex items-center gap-2.5 sm:gap-3 transition-all duration-200 shadow-[0_2px_10px_-4px_rgba(20,43,80,0.05)] hover:-translate-y-0.5 min-w-0"
                                >
                                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/30 group-hover:bg-white dark:group-hover:bg-slate-900 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0 transition-colors">
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <span className="text-xs sm:text-[13px] font-bold text-[#142B50] dark:text-white leading-tight truncate">
                                        {cat.name}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
