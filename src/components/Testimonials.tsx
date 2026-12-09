"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, MapPin, Quote, Star } from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

export interface StudentTestimonial {
    name: string;
    city: string;
    exam: string;
    text: string;
    img: string;
    score: string;
}

export const studentTestimonials: StudentTestimonial[] = [
    {
        name: "Ritesh Agarwal",
        city: "Jaipur, Rajasthan",
        exam: "SSC CGL (AIR 45)",
        text: "The exact TCS iON pattern interface is a complete game changer. ExamBoost's mocks were calibrated slightly above exam difficulty, making my actual Tier-2 paper feel effortless.",
        img: "/testimonials/ritesh-agarwal.jpg",
        score: "Score: 348/390"
    },
    {
        name: "Priya Sharma",
        city: "Pune, Maharashtra",
        exam: "IBPS PO (Selected)",
        text: "The sectional timer conditioning and chapter-wise accuracy analytics pinpointed my puzzle speed bottleneck immediately. Fixing that alone jumped my Prelims score by 16 marks.",
        img: "/testimonials/priya-sharma.jpg",
        score: "Score: 82.5/100"
    },
    {
        name: "Amit Patel",
        city: "Ahmedabad, Gujarat",
        exam: "NEET UG (AIR 612)",
        text: "Step-by-step explanations for Physics numericals and NCERT assertion-reason traps are pure gold. ExamBoost explains both the core concept and the 30-second elimination logic.",
        img: "/testimonials/amit-patel.jpg",
        score: "Score: 685/720"
    },
    {
        name: "Sneha Reddy",
        city: "Hyderabad, Telangana",
        exam: "UPSC CSE Prelims",
        text: "The statement-based GS and current affairs test series matched UPSC's evolving elimination-proof pattern remarkably well. Detailed source references saved me hours of revision.",
        img: "/testimonials/sneha-reddy.jpg",
        score: "GS: 114.6 Marks"
    },
    {
        name: "Vikas Kumar",
        city: "Patna, Bihar",
        exam: "JEE Advanced",
        text: "Practicing 25+ full-length mocks on the exact NTA CBT screen completely removed my exam-hall anxiety. The Mistake Notebook helped me convert weak Calculus topics into my strength.",
        img: "/testimonials/vikas-kumar.jpg",
        score: "CRL Rank 1,184"
    },
    {
        name: "Ananya Verma",
        city: "Lucknow, Uttar Pradesh",
        exam: "RRB NTPC & UPPSC",
        text: "Switching seamlessly between English and Hindi inside the CBT screen felt identical to the real exam center. Affordable, super fast even on mobile data, and 100% error-free solutions.",
        img: "/testimonials/ananya-verma.jpg",
        score: "99.4 Percentile"
    }
];

export default function Testimonials() {
    return (
        <section className="relative py-20 sm:py-24 bg-white dark:bg-[#060D1A] overflow-hidden z-10 border-b border-slate-200/70 dark:border-slate-800/70">
            <HomeSectionBackdrop variant="b" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-20 mb-10 sm:mb-14 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35 }}
                >
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                        WALL OF FAME &bull; BHARAT&apos;S TOPPERS
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12] mb-3">
                        Loved by <span className="text-[#FF7014]">Indian Toppers</span>
                    </h2>

                    <p className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium max-w-xl mx-auto">
                        Real stories from Indian aspirants across 28 states who practiced consistently and cracked India&apos;s toughest competitive exams.
                    </p>
                </motion.div>
            </div>

            {/* Marquee Track Container */}
            <div className="relative w-full overflow-hidden group py-4 z-20">
                {/* Edge Fades matching pure Hero background */}
                <div className="absolute top-0 left-0 w-8 sm:w-28 md:w-44 h-full bg-gradient-to-r from-white dark:from-[#060D1A] to-transparent z-30 pointer-events-none" />
                <div className="absolute top-0 right-0 w-8 sm:w-28 md:w-44 h-full bg-gradient-to-l from-white dark:from-[#060D1A] to-transparent z-30 pointer-events-none" />

                <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-4 sm:gap-6 px-4">
                    {[...studentTestimonials, ...studentTestimonials, ...studentTestimonials].map((t, idx) => (
                        <div
                            key={idx}
                            className="w-[285px] min-[380px]:w-[330px] sm:w-[390px] md:w-[420px] flex-shrink-0 bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.09)] hover:shadow-[0_16px_34px_-12px_rgba(20,43,80,0.16)] p-5 sm:p-7 rounded-[18px] relative transition-all duration-300 hover:-translate-y-1 flex flex-col"
                        >
                            <Quote className="absolute bottom-5 right-6 w-8 h-8 text-[#E5F3FC] dark:text-slate-800 pointer-events-none" />

                            <div className="flex items-center justify-between gap-2 mb-5">
                                <div className="flex items-center gap-0.5 text-[#FF7014]">
                                    {[1, 2, 3, 4, 5].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-current" />
                                    ))}
                                </div>

                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 border border-[#164A83]/15 dark:border-sky-400/20 text-[11px] font-bold text-[#142B50] dark:text-sky-200">
                                    <Award className="w-3.5 h-3.5 text-[#FF7014]" />
                                    {t.score}
                                </span>
                            </div>

                            <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed text-[15px] mb-6 flex-1">
                                &ldquo;{t.text}&rdquo;
                            </p>

                            <div className="flex items-center gap-3.5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 mt-auto">
                                <div className="relative w-12 h-12 sm:w-13 sm:h-13 rounded-full overflow-hidden border-2 border-[#E5F3FC] dark:border-slate-700 ring-2 ring-[#FF7014]/20 shrink-0">
                                    <Image
                                        src={t.img}
                                        alt={`${t.name} - ${t.exam}`}
                                        width={56}
                                        height={56}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="min-w-0">
                                    <h3 className="font-extrabold text-[#142B50] dark:text-white text-sm sm:text-base flex items-center gap-1.5 font-sans">
                                        <span className="truncate">{t.name}</span>
                                        <BadgeCheck className="text-[#164A83] dark:text-sky-400 w-4 h-4 shrink-0" />
                                    </h3>
                                    <div className="text-xs font-bold text-[#164A83] dark:text-sky-300 mt-0.5 truncate">
                                        {t.exam}
                                    </div>
                                    <div className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                                        <MapPin className="w-3 h-3 text-[#FF7014] shrink-0" />
                                        <span className="truncate">{t.city}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.33%); }
                }
                .animate-marquee {
                    animation: marquee 44s linear infinite;
                }
            `}</style>
        </section>
    );
}
