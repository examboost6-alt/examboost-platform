"use client";

import { motion } from 'framer-motion';
import { Award, BadgeCheck, Quote, Star } from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

const testimonials = [
    {
        name: "Ritesh Agarwal",
        exam: "SSC CGL (AIR 45)",
        text: "The TCS pattern interface is a game changer. Their mock tests were slightly tougher, which made the actual paper feel like a breeze. Highly recommended.",
        img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
        score: "Score: 185/200"
    },
    {
        name: "Priya Sharma",
        exam: "IBPS PO (Cleared)",
        text: "The detailed analytics dashboard pointed out my weak areas instantly. Correcting that alone boosted my marks by 15. Best investment for banking.",
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
        score: "Score: 82/100"
    },
    {
        name: "Amit Patel",
        exam: "NEET UG (Score 680)",
        text: "Step-by-step explanations for physics numericals are pure gold. EXAMBOOST doesn't just give you the answer key, they explain the entire concept and shortcut logic behind it.",
        img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
        score: "Score: 680/720"
    },
    {
        name: "Sneha Reddy",
        exam: "UPSC CSE Prelims",
        text: "The current affairs mock tests are brilliantly framed. 40% of the indirect questions in the actual exam matched the concepts taught here.",
        img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
        score: "Qualified"
    },
    {
        name: "Vikas Kumar",
        exam: "JEE Advanced",
        text: "If you want to experience the real NTA interface before the exam day, this is the only platform. It completely removed my exam phobia.",
        img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
        score: "Rank 1204"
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
                        WALL OF FAME
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.12] mb-3">
                        Loved by <span className="text-[#FF7014]">Toppers</span>
                    </h2>

                    <p className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium max-w-xl mx-auto">
                        Real stories from aspirants who practiced consistently and cracked India&apos;s toughest exams.
                    </p>
                </motion.div>
            </div>

            {/* Marquee Track Container */}
            <div className="relative w-full overflow-hidden group py-4 z-20">
                {/* Edge Fades matching pure Hero background */}
                <div className="absolute top-0 left-0 w-16 sm:w-32 md:w-52 h-full bg-gradient-to-r from-white dark:from-[#060D1A] to-transparent z-30 pointer-events-none" />
                <div className="absolute top-0 right-0 w-16 sm:w-32 md:w-52 h-full bg-gradient-to-l from-white dark:from-[#060D1A] to-transparent z-30 pointer-events-none" />

                <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-5 sm:gap-6 px-4">
                    {[...testimonials, ...testimonials, ...testimonials].map((t, idx) => (
                        <div
                            key={idx}
                            className="w-[320px] sm:w-[390px] md:w-[430px] flex-shrink-0 bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/30 dark:hover:border-sky-400/30 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.09)] hover:shadow-[0_16px_34px_-12px_rgba(20,43,80,0.16)] p-6 sm:p-7 rounded-[18px] relative transition-all duration-300 hover:-translate-y-1 flex flex-col"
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
                                <img
                                    src={t.img}
                                    alt={t.name}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-[#E5F3FC] dark:border-slate-700 shrink-0"
                                />
                                <div>
                                    <h3 className="font-extrabold text-[#142B50] dark:text-white text-sm sm:text-base flex items-center gap-1.5 font-sans">
                                        {t.name}
                                        <BadgeCheck className="text-[#164A83] dark:text-sky-400 w-4 h-4" />
                                    </h3>
                                    <div className="text-xs font-bold text-[#164A83] dark:text-sky-300 mt-0.5">
                                        {t.exam}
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
                    animation: marquee 40s linear infinite;
                }
            `}</style>
        </section>
    );
}
