"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

const banners = [
    { id: 1, src: '/jee-mains-banner.svg', alt: 'JEE Mains Prep', link: '/exams/engineering-entrance/jee' },
    { id: 2, src: '/neet-banner.svg', alt: 'NEET UG Prep', link: '/exams/medical-entrance/neet-ug' },
    { id: 3, src: '/ssc-cgl-banner.svg', alt: 'SSC CGL Prep', link: '/exams/ssc-exams/ssc-cgl' },
    { id: 4, src: '/upsc-banner.svg', alt: 'UPSC CSE Prep', link: '/exams/upsc-civil-services' },
    { id: 5, src: '/banking-banner.svg', alt: 'Banking PO Prep', link: '/exams/banking' },
];

export default function Banners() {
    return (
        <section className="relative py-16 sm:py-20 bg-white dark:bg-[#060D1A] overflow-hidden z-10 border-b border-slate-200/70 dark:border-slate-800/70">
            <HomeSectionBackdrop variant="b" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] mb-8 sm:mb-10 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35 }}
                    className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
                >
                    <div>
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                            FEATURED EXAM PACKS
                        </div>
                        <h3 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-tight">
                            Trending <span className="text-[#FF7014]">Batches &amp; Packs</span>
                        </h3>
                    </div>

                    <Link
                        href="/exams"
                        className="inline-flex items-center gap-1.5 bg-white dark:bg-slate-900 hover:bg-[#E5F3FC] dark:hover:bg-slate-800 text-[#142B50] dark:text-white font-bold text-sm px-4 py-2.5 rounded-[12px] border border-slate-200 dark:border-slate-700 hover:border-[#164A83]/35 transition-all duration-200 w-fit group"
                    >
                        <span>Explore All Packs</span>
                        <ChevronRight className="w-4 h-4 text-[#FF7014] transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </motion.div>
            </div>

            {/* Infinite Scrolling Banner Track */}
            <div className="relative w-full overflow-hidden group pb-4 z-10">
                <div className="absolute top-0 left-0 w-8 sm:w-24 h-full bg-gradient-to-r from-white dark:from-[#060D1A] to-transparent z-20 pointer-events-none" />
                <div className="absolute top-0 right-0 w-8 sm:w-24 h-full bg-gradient-to-l from-white dark:from-[#060D1A] to-transparent z-20 pointer-events-none" />

                <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] gap-4 sm:gap-6 px-4">
                    {[...banners, ...banners, ...banners].map((banner, index) => (
                        <Link
                            href={banner.link}
                            key={`${banner.id}-${index}`}
                            className="block w-[265px] min-[380px]:w-[310px] sm:w-[430px] md:w-[520px] xl:w-[620px] aspect-[21/9] shrink-0 rounded-[18px] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/35 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.1)] hover:shadow-[0_18px_36px_-14px_rgba(20,43,80,0.18)] transition-all duration-300 hover:scale-[1.015]"
                        >
                            <img src={banner.src} alt={banner.alt} className="w-full h-full object-cover" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
