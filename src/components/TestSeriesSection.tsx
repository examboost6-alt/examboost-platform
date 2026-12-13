"use client";

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
    ArrowRight,
    BookOpenCheck,
    Calculator,
    ChevronLeft,
    ChevronRight,
    FileSpreadsheet,
    FileText,
    GraduationCap,
    Landmark,
    PieChart,
    ShieldCheck,
    Stethoscope,
} from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

interface TestSeriesCard {
    id: string;
    href: string;
    category: string;
    title: string;
    subtitle: string;
    testsLabel: string;
    image: string;
    icon: React.ReactNode;
}

const testSeries: TestSeriesCard[] = [
    {
        id: 'mock-eng-1',
        href: '/series/mock-eng-1',
        category: 'ENGINEERING',
        title: 'JEE Main & Advanced',
        subtitle: 'Full syllabus • Chapter-wise CBT mocks & PYQs',
        testsLabel: '200+ Tests',
        image:
            'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=900&auto=format&fit=crop',
        icon: <GraduationCap className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" />,
    },
    {
        id: 'mock-med-neet-premium',
        href: '/exams/medical-entrance',
        category: 'MEDICAL',
        title: 'NEET UG Test Series',
        subtitle: '25 / 50 / 80 NCERT-aligned mocks, PYQs & AI builder • From ₹699',
        testsLabel: 'Up to 80 Tests',
        image:
            'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=900&auto=format&fit=crop',
        icon: <Stethoscope className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" />,
    },
    {
        id: 'us-cpa',
        href: '/exams/us-cpa',
        category: 'US CPA',
        title: 'US CPA Test Series',
        subtitle: 'Core FAR, AUD, REG + BAR/ISC/TCP Prometric & TBS mocks • From ₹999',
        testsLabel: 'Up to 80 Tests',
        image: '/cpa-series-hero.jpg',
        icon: <Calculator className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" />,
    },
    {
        id: 'us-cma',
        href: '/exams?category=finance-accounting&exam=US%20CMA',
        category: 'US CMA',
        title: 'US CMA Part 1 & Part 2',
        subtitle: 'IMA syllabus full mocks, essay scenarios & MCQ drills • From ₹1,299',
        testsLabel: 'Up to 60 Tests',
        image:
            'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=900&auto=format&fit=crop',
        icon: <PieChart className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" />,
    },
    {
        id: 'cia-auditor',
        href: '/exams?category=finance-accounting&exam=CIA',
        category: 'CIA',
        title: 'CIA Full Test Series',
        subtitle: 'IIA Parts 1, 2 & 3 internal audit mocks & domain drills • ₹2,199',
        testsLabel: '55 Tests',
        image:
            'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=900&auto=format&fit=crop',
        icon: <ShieldCheck className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" />,
    },
    {
        id: 'ea-irs-see',
        href: '/exams?category=finance-accounting&exam=EA%20(IRS%20SEE)',
        category: 'ENROLLED AGENT',
        title: 'EA (IRS SEE) Complete Series',
        subtitle: 'Prometric-style SEE Parts 1, 2 & 3 federal tax mocks • ₹1,999',
        testsLabel: '50 Tests',
        image:
            'https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?q=80&w=900&auto=format&fit=crop',
        icon: <FileSpreadsheet className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" />,
    },
    {
        id: 'upsc-cse',
        href: '/exams/upsc-civil-services',
        category: 'CIVIL SERVICES',
        title: 'UPSC Test Series',
        subtitle: 'Prelims GS, CSAT & Mains structured evaluation',
        testsLabel: '100+ Tests',
        image:
            'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=900&auto=format&fit=crop',
        icon: <Landmark className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" />,
    },
    {
        id: 'ssc-cgl',
        href: '/exams/ssc-exams',
        category: 'SSC EXAMS',
        title: 'SSC CGL & CHSL',
        subtitle: 'TCS-pattern Tier 1 & Tier 2 speed drills',
        testsLabel: '250+ Tests',
        image:
            'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=900&auto=format&fit=crop',
        icon: <BookOpenCheck className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300" />,
    },
];

export default function TestSeriesSection() {
    const scrollContainerRef = useRef<HTMLDivElement | null>(null);

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const canScrollLeftRef = useRef(false);
    const canScrollRightRef = useRef(true);

    const [isDragging, setIsDragging] = useState(false);
    const startXRef = useRef(0);
    const scrollLeftStartRef = useRef(0);
    const dragMovedRef = useRef(false);

    const scrollRafRef = useRef<number | null>(null);

    const updateScrollStatus = useCallback(() => {
        const el = scrollContainerRef.current;
        if (!el) return;

        const maxScroll = el.scrollWidth - el.clientWidth;
        const newCanLeft = el.scrollLeft > 12;
        const newCanRight = maxScroll > 12 && el.scrollLeft < maxScroll - 12;

        if (newCanLeft !== canScrollLeftRef.current) {
            canScrollLeftRef.current = newCanLeft;
            setCanScrollLeft(newCanLeft);
        }
        if (newCanRight !== canScrollRightRef.current) {
            canScrollRightRef.current = newCanRight;
            setCanScrollRight(newCanRight);
        }
    }, []);

    useEffect(() => {
        const el = scrollContainerRef.current;
        if (!el) return;

        const handleScroll = () => {
            if (scrollRafRef.current !== null) return;
            scrollRafRef.current = window.requestAnimationFrame(() => {
                scrollRafRef.current = null;
                updateScrollStatus();
            });
        };

        updateScrollStatus();
        el.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', updateScrollStatus, { passive: true });

        return () => {
            el.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', updateScrollStatus);
            if (scrollRafRef.current !== null) {
                window.cancelAnimationFrame(scrollRafRef.current);
            }
        };
    }, [updateScrollStatus]);

    const scroll = (direction: 'left' | 'right') => {
        const el = scrollContainerRef.current;
        if (!el) return;

        const cardWidth = el.querySelector('.series-product-card')?.clientWidth || 360;
        const gap = window.innerWidth >= 1024 ? 24 : 16;
        const step = cardWidth + gap;
        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
        const currentIndex = Math.round(el.scrollLeft / step);
        const maxIndex = Math.ceil(maxScroll / step);
        const targetIndex =
            direction === 'left'
                ? Math.max(0, currentIndex - 1)
                : Math.min(maxIndex, currentIndex + 1);

        el.scrollTo({
            left: Math.min(maxScroll, targetIndex * step),
            behavior: 'smooth',
        });
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        if (e.button !== 0) return;
        const el = scrollContainerRef.current;
        if (!el) return;
        setIsDragging(true);
        startXRef.current = e.pageX - el.offsetLeft;
        scrollLeftStartRef.current = el.scrollLeft;
        dragMovedRef.current = false;
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        e.preventDefault();
        const el = scrollContainerRef.current;
        if (!el) return;
        const x = e.pageX - el.offsetLeft;
        const walk = (x - startXRef.current) * 1.15;
        if (Math.abs(walk) > 6) {
            dragMovedRef.current = true;
        }
        el.scrollLeft = scrollLeftStartRef.current - walk;
    };

    const handleMouseUpOrLeave = () => {
        if (!isDragging) return;
        setIsDragging(false);
        window.setTimeout(() => {
            dragMovedRef.current = false;
        }, 50);
    };

    return (
        <section className="relative w-full py-20 sm:py-24 bg-white dark:bg-[#060D1A] overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 z-10">
            <HomeSectionBackdrop variant="a" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                {/* Floating Die-Cut Vector TEST Paper Sticker (Matches Hero Sticker Language) */}
                <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                    className="hidden xl:block absolute -top-4 right-[24%] pointer-events-none select-none z-0"
                >
                    <svg
                        viewBox="0 0 150 130"
                        fill="none"
                        className="relative w-32 h-28 drop-shadow-[0_10px_22px_rgba(20,43,80,0.10)]"
                    >
                        <path
                            d="M18 38L8 32M15 49L4 50M23 28L18 18"
                            stroke="#FF7014"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />
                        <g transform="rotate(-8 80 65)">
                            <rect
                                x="32"
                                y="16"
                                width="92"
                                height="98"
                                rx="14"
                                fill="#FFFFFF"
                                stroke="#CBD5E1"
                                strokeWidth="1.5"
                            />
                            <text
                                x="78"
                                y="40"
                                textAnchor="middle"
                                fill="#142B50"
                                fontSize="13"
                                fontWeight="800"
                                letterSpacing="1"
                            >
                                TEST
                            </text>
                            <rect x="44" y="52" width="16" height="16" rx="4" fill="#E5F3FC" />
                            <path
                                d="M48 60L51 63L57 56"
                                stroke="#164A83"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <rect x="68" y="55" width="42" height="5" rx="2.5" fill="#CBD5E1" />
                            <rect x="68" y="64" width="30" height="4" rx="2" fill="#E2E8F0" />

                            <rect x="44" y="79" width="16" height="16" rx="4" fill="#E5F3FC" />
                            <path
                                d="M48 87L51 90L57 83"
                                stroke="#164A83"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <rect x="68" y="82" width="42" height="5" rx="2.5" fill="#CBD5E1" />
                            <rect x="68" y="91" width="26" height="4" rx="2" fill="#E2E8F0" />
                        </g>
                    </svg>
                </motion.div>

                {/* Section Header */}
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
                    <div className="max-w-xl">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.35 }}
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-4"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                            TEST SERIES COLLECTION
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.05 }}
                            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-sans font-extrabold tracking-[-0.025em] text-[#142B50] dark:text-white leading-[1.12] mb-3"
                        >
                            Popular <span className="text-[#FF7014]">Test Series</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed"
                        >
                            Curated full-length &amp; sectional mock series designed on the latest exam blueprint.
                        </motion.p>
                    </div>

                    {/* Right Side: Explore All Test Series Link + Controls */}
                    <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0">
                        <Link
                            href="/exams"
                            className="inline-flex items-center gap-2 bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-sm px-5 py-3 rounded-[12px] shadow-[0_10px_24px_-10px_rgba(255,112,20,0.6)] hover:shadow-[0_14px_28px_-10px_rgba(255,112,20,0.7)] transition-all duration-200 hover:-translate-y-0.5"
                        >
                            <span>Explore All Test Series</span>
                            <ChevronRight className="w-4 h-4" />
                        </Link>

                        <div className="hidden md:flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => scroll('left')}
                                disabled={!canScrollLeft}
                                aria-label="Previous test series"
                                className="w-10 h-10 rounded-[12px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#142B50] dark:text-slate-200 shadow-[0_4px_14px_-6px_rgba(20,43,80,0.1)] hover:bg-[#E5F3FC] hover:border-[#164A83]/35 dark:hover:bg-slate-800 transition-all disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => scroll('right')}
                                disabled={!canScrollRight}
                                aria-label="Next test series"
                                className="w-10 h-10 rounded-[12px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#142B50] dark:text-slate-200 shadow-[0_4px_14px_-6px_rgba(20,43,80,0.1)] hover:bg-[#E5F3FC] hover:border-[#164A83]/35 dark:hover:bg-slate-800 transition-all disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Cards Track: 3 visible on Desktop */}
                <div className="relative">
                    <div
                        ref={scrollContainerRef}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUpOrLeave}
                        onMouseLeave={handleMouseUpOrLeave}
                        className={`flex overflow-x-auto pb-4 pt-1 px-1 scroll-pl-1 gap-4 lg:gap-6 hide-scroll-bar select-none ${
                            isDragging
                                ? 'snap-none cursor-grabbing'
                                : 'snap-x snap-mandatory md:snap-proximity cursor-grab'
                        }`}
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {testSeries.map((series, idx) => (
                            <motion.div
                                key={series.id}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '40px' }}
                                transition={{ duration: 0.35, delay: Math.min(idx, 3) * 0.06 }}
                                className="series-product-card snap-start shrink-0 w-[88%] min-[400px]:w-[84%] sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/3)] xl:w-[calc((100%-72px)/4)]"
                            >
                                <Link
                                    href={series.href}
                                    draggable={false}
                                    onDragStart={(e) => e.preventDefault()}
                                    onClick={(e) => {
                                        if (dragMovedRef.current) e.preventDefault();
                                    }}
                                    className="group relative flex flex-col justify-between h-full rounded-[20px] overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/35 dark:hover:border-sky-400/30 shadow-[0_8px_26px_-12px_rgba(20,43,80,0.09)] hover:shadow-[0_18px_38px_-14px_rgba(20,43,80,0.16)] transition-all duration-300 hover:-translate-y-1.5"
                                >
                                    {/* Top Orange Hover Accent Bar */}
                                    <div className="absolute inset-x-0 top-0 h-[3px] bg-[#FF7014] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-20" />

                                    {/* Framed Cover Photo Header */}
                                    <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#E5F3FC] dark:bg-slate-800 border-b border-slate-200/70 dark:border-slate-800">
                                        <Image
                                            src={series.image}
                                            alt={series.title}
                                            fill
                                            draggable={false}
                                            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 50vw, 400px"
                                            className="object-cover transform-gpu transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none"
                                        />
                                        <div
                                            aria-hidden="true"
                                            className="absolute inset-0 bg-gradient-to-t from-[#142B50]/30 via-transparent to-[#142B50]/10 pointer-events-none"
                                        />

                                        {/* Top Row Category & Count Pills */}
                                        <div className="absolute top-3.5 inset-x-3.5 z-10 flex items-center justify-between gap-2">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200/80 dark:border-slate-700 text-[#142B50] dark:text-white text-[10px] font-extrabold tracking-[0.08em] uppercase shadow-sm">
                                                {series.icon}
                                                {series.category}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E5F3FC]/95 dark:bg-slate-900/90 border border-[#164A83]/15 dark:border-sky-400/25 text-[#164A83] dark:text-sky-300 text-[11px] font-bold shadow-sm">
                                                <FileText className="w-3 h-3" />
                                                {series.testsLabel}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Clean White Studio Body */}
                                    <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                                        <div>
                                            <h3 className="text-xl sm:text-[1.35rem] font-extrabold text-[#142B50] dark:text-white tracking-tight leading-snug group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors">
                                                {series.title}
                                            </h3>

                                            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium mt-1.5">
                                                {series.subtitle}
                                            </p>

                                            <div className="flex flex-wrap items-center gap-2 mt-4">
                                                <span className="px-2.5 py-1 rounded-[8px] bg-[#EDF7FD] dark:bg-[#164A83]/20 border border-[#164A83]/10 dark:border-sky-400/20 text-[11px] font-semibold text-[#164A83] dark:text-sky-300">
                                                    Real CBT Interface
                                                </span>
                                                <span className="px-2.5 py-1 rounded-[8px] bg-[#EDF7FD] dark:bg-[#164A83]/20 border border-[#164A83]/10 dark:border-sky-400/20 text-[11px] font-semibold text-[#164A83] dark:text-sky-300">
                                                    Detailed Solutions
                                                </span>
                                            </div>
                                        </div>

                                        {/* Bottom CTA Row */}
                                        <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
                                            <span className="text-xs font-bold text-[#142B50] dark:text-slate-200 group-hover:text-[#FF7014] transition-colors">
                                                View Test Series
                                            </span>

                                            <span className="w-9 h-9 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 group-hover:bg-[#FF7014] group-hover:text-white flex items-center justify-center transition-all duration-200 shrink-0">
                                                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    {/* Mobile Carousel Arrows */}
                    <div className="flex md:hidden items-center justify-center gap-2.5 mt-3">
                        <button
                            type="button"
                            onClick={() => scroll('left')}
                            disabled={!canScrollLeft}
                            aria-label="Previous test series"
                            className="w-9 h-9 rounded-[10px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#142B50] dark:text-slate-200 shadow-sm flex items-center justify-center disabled:opacity-35"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => scroll('right')}
                            disabled={!canScrollRight}
                            aria-label="Next test series"
                            className="w-9 h-9 rounded-[10px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[#142B50] dark:text-slate-200 shadow-sm flex items-center justify-center disabled:opacity-35"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            <style jsx global>{`
                .hide-scroll-bar::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </section>
    );
}
