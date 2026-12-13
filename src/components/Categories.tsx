"use client";

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

interface ExamCategory {
    name: string;
    categoryLabel: string;
    subtitle: string;
    count: string;
    href: string;
    image: string;
}

const categories: ExamCategory[] = [
    {
        name: 'JEE Main & Advanced',
        categoryLabel: 'Engineering',
        subtitle: 'Mathematics, physics & chemistry mocks for JEE Main and Advanced.',
        count: '2,000+ Tests',
        href: '/exams/engineering-entrance',
        image:
            'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop',
    },
    {
        name: 'NEET UG',
        categoryLabel: 'Medical',
        subtitle: 'NCERT-aligned biology, physics & chemistry tests for NEET UG and AIIMS.',
        count: '800+ Tests',
        href: '/exams/medical-entrance',
        image:
            'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop',
    },
    {
        name: 'US CPA',
        categoryLabel: 'Global Finance',
        subtitle: 'AICPA Evolution Blueprint mocks & TBS simulations for FAR, AUD, REG, BAR, ISC & TCP.',
        count: '80+ Assessments',
        href: '/exams/us-cpa',
        image: '/cpa-series-hero.jpg',
    },
    {
        name: 'US CMA',
        categoryLabel: 'Management Accounting',
        subtitle: 'IMA-aligned Part 1 & Part 2 full-length mocks, essay scenarios & quantitative drills.',
        count: '60+ Tests',
        href: '/exams?category=finance-accounting&exam=US%20CMA',
        image:
            'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop',
    },
    {
        name: 'CIA (Internal Auditor)',
        categoryLabel: 'Internal Audit',
        subtitle: 'Global IIA Standards Parts 1, 2 & 3 simulated exams & domain practice drills.',
        count: '55+ Tests',
        href: '/exams?category=finance-accounting&exam=CIA',
        image:
            'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1000&auto=format&fit=crop',
    },
    {
        name: 'EA (Enrolled Agent)',
        categoryLabel: 'US Tax (IRS SEE)',
        subtitle: 'Prometric-style IRS SEE Parts 1, 2 & 3 federal tax & representation mocks.',
        count: '50+ Tests',
        href: '/exams?category=finance-accounting&exam=EA%20(IRS%20SEE)',
        image:
            'https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?q=80&w=1000&auto=format&fit=crop',
    },
    {
        name: 'UPSC CSE',
        categoryLabel: 'Civil Services',
        subtitle: 'Structured Prelims GS, CSAT & Mains evaluation test series.',
        count: '500+ Tests',
        href: '/exams/upsc-civil-services',
        image: '/state_psc_aspirant.png',
    },
    {
        name: 'SSC Exams',
        categoryLabel: 'Government Exams',
        subtitle: 'TCS-pattern speed and accuracy drills for CGL, CHSL, CPO & MTS.',
        count: '1,500+ Tests',
        href: '/exams/ssc-exams',
        image:
            'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=1000&auto=format&fit=crop',
    },
    {
        name: 'Banking & Insurance',
        categoryLabel: 'Bank Exams',
        subtitle: 'Quantitative aptitude, reasoning & DI mocks for IBPS, SBI PO & Clerk.',
        count: '1,200+ Tests',
        href: '/exams/banking',
        image:
            'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1000&auto=format&fit=crop',
    },
    {
        name: 'Railways (RRB)',
        categoryLabel: 'Railway Exams',
        subtitle: 'Real CBT exam practice for RRB NTPC, Group D, ALP & JE.',
        count: '450+ Tests',
        href: '/exams/railways',
        image: '/railway_aspirant.png',
    },
];

export default function Categories() {
    const prefersReducedMotion = useReducedMotion();
    const scrollContainerRef = useRef<HTMLDivElement | null>(null);
    const progressBarRef = useRef<HTMLDivElement | null>(null);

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
        const newCanRight = el.scrollLeft < maxScroll - 12;

        if (newCanLeft !== canScrollLeftRef.current) {
            canScrollLeftRef.current = newCanLeft;
            setCanScrollLeft(newCanLeft);
        }
        if (newCanRight !== canScrollRightRef.current) {
            canScrollRightRef.current = newCanRight;
            setCanScrollRight(newCanRight);
        }

        if (progressBarRef.current && maxScroll > 0) {
            const pct = Math.max(25, Math.min(100, (el.scrollLeft / maxScroll) * 75 + 25));
            progressBarRef.current.style.width = `${pct}%`;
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

        const cardWidth = el.querySelector('.category-card')?.clientWidth || 380;
        const gap = window.innerWidth >= 1024 ? 24 : window.innerWidth >= 640 ? 20 : 16;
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
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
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
        <section className="relative w-full py-20 sm:py-24 lg:py-28 bg-white dark:bg-[#060D1A] overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70 z-10">
            <HomeSectionBackdrop variant="c" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                {/* Editorial Section Header matching Hero */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                        className="max-w-2xl"
                    >
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                            DISCOVER YOUR EXAM
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-sans font-extrabold tracking-[-0.025em] text-[#142B50] dark:text-white leading-[1.1] mb-3.5">
                            Explore Exams.{' '}
                            <span className="text-[#FF7014]">Discover Your Path.</span>
                        </h2>

                        <p className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-xl">
                            Find the right examination category and start preparing with focused mock tests.
                        </p>
                    </motion.div>

                    {/* Right Side: Explore All Categories Link + Hero-Style Prev/Next Controls */}
                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
                        className="flex items-center justify-between lg:justify-end gap-4 shrink-0"
                    >
                        <Link
                            href="/exams"
                            className="inline-flex items-center gap-1.5 bg-white dark:bg-slate-900 hover:bg-[#E5F3FC] dark:hover:bg-slate-800 text-[#142B50] dark:text-white font-bold text-sm px-4 py-2.5 rounded-[12px] border border-slate-200 dark:border-slate-700 hover:border-[#164A83]/35 transition-all duration-200 group"
                        >
                            <span>Explore All Categories</span>
                            <ChevronRight className="w-4 h-4 text-[#FF7014] transition-transform duration-200 group-hover:translate-x-0.5" />
                        </Link>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => scroll('left')}
                                disabled={!canScrollLeft}
                                aria-label="Previous exam categories"
                                className="w-10 h-10 rounded-[12px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-[0_4px_14px_-6px_rgba(20,43,80,0.1)] flex items-center justify-center text-[#142B50] dark:text-slate-200 hover:bg-[#E5F3FC] hover:border-[#164A83]/35 dark:hover:bg-slate-800 transition-all duration-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                            >
                                <ArrowLeft className="w-4 h-4" />
                            </button>
                            <button
                                type="button"
                                onClick={() => scroll('right')}
                                disabled={!canScrollRight}
                                aria-label="Next exam categories"
                                className="w-10 h-10 rounded-[12px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-[0_4px_14px_-6px_rgba(20,43,80,0.1)] flex items-center justify-center text-[#142B50] dark:text-slate-200 hover:bg-[#E5F3FC] hover:border-[#164A83]/35 dark:hover:bg-slate-800 transition-all duration-200 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                            >
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Horizontal Carousel: Clean White & Sky-Blue Studio Cards matching Hero */}
                <div className="relative -mx-4 sm:mx-0">
                    <div
                        ref={scrollContainerRef}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUpOrLeave}
                        onMouseLeave={handleMouseUpOrLeave}
                        className={`flex overflow-x-auto pb-6 pt-2 px-4 sm:px-0 scroll-pl-4 sm:scroll-pl-0 gap-4 sm:gap-5 lg:gap-6 hide-scroll-bar select-none ${
                            isDragging
                                ? 'snap-none cursor-grabbing'
                                : 'snap-x snap-mandatory md:snap-proximity cursor-grab'
                        }`}
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {categories.map((cat, idx) => (
                            <motion.div
                                key={cat.name}
                                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.08 }}
                                transition={{
                                    duration: 0.4,
                                    delay: prefersReducedMotion ? 0 : Math.min(idx, 2) * 0.07,
                                    ease: 'easeOut',
                                }}
                                className="category-card snap-start shrink-0 w-[88%] min-[400px]:w-[84%] sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-48px)/3)] xl:w-[calc((100%-72px)/4)]"
                            >
                                <Link
                                    href={cat.href}
                                    draggable={false}
                                    onDragStart={(e) => e.preventDefault()}
                                    onClick={(e) => {
                                        if (dragMovedRef.current) e.preventDefault();
                                    }}
                                    className="group relative flex flex-col justify-between h-full rounded-[20px] overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/35 dark:hover:border-sky-400/30 p-3.5 sm:p-4 shadow-[0_8px_26px_-12px_rgba(20,43,80,0.09)] hover:shadow-[0_18px_38px_-14px_rgba(20,43,80,0.16)] hover:-translate-y-1.5 transition-all duration-300"
                                >
                                    {/* Top Framed Studio Visual Stage */}
                                    <div className="relative h-[185px] sm:h-[210px] xl:h-[235px] w-full rounded-[14px] overflow-hidden bg-gradient-to-b from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/25 dark:to-slate-800 border border-[#164A83]/10 dark:border-sky-400/15">
                                        <Image
                                            src={cat.image}
                                            alt={`${cat.name} - ${cat.categoryLabel}`}
                                            fill
                                            draggable={false}
                                            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 50vw, 420px"
                                            className="object-cover transform-gpu scale-100 group-hover:scale-105 transition-transform duration-500 ease-out pointer-events-none"
                                        />
                                        <div
                                            aria-hidden="true"
                                            className="absolute inset-0 bg-gradient-to-t from-[#142B50]/25 via-transparent to-[#142B50]/10 pointer-events-none"
                                        />

                                        {/* Top Row Badges */}
                                        <div className="relative z-10 p-3.5 flex items-center justify-between gap-2">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 dark:bg-slate-900/95 text-[#142B50] dark:text-white text-[11px] font-bold tracking-[0.06em] uppercase shadow-sm border border-slate-200/80 dark:border-slate-700">
                                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                                {cat.categoryLabel}
                                            </span>

                                            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#E5F3FC]/95 dark:bg-slate-900/90 border border-[#164A83]/15 dark:border-sky-400/25 text-[11px] font-bold text-[#164A83] dark:text-sky-300 shadow-sm">
                                                {cat.count}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Clean White Card Content */}
                                    <div className="pt-5 pb-1.5 px-2 flex flex-col flex-1 justify-between">
                                        <div>
                                            <h3 className="text-xl sm:text-[1.4rem] font-sans font-extrabold text-[#142B50] dark:text-white tracking-[-0.02em] leading-tight group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors">
                                                {cat.name}
                                            </h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed mt-2 line-clamp-2">
                                                {cat.subtitle}
                                            </p>
                                        </div>

                                        <div className="mt-5 pt-3.5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
                                            <span className="text-xs font-bold text-[#164A83] dark:text-sky-300 group-hover:text-[#FF7014] transition-colors">
                                                Explore Mock Tests
                                            </span>

                                            <div
                                                aria-hidden="true"
                                                className="w-9 h-9 rounded-[10px] shrink-0 bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 group-hover:bg-[#FF7014] group-hover:text-white flex items-center justify-center transition-all duration-200"
                                            >
                                                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    {/* Minimal Progress Track */}
                    <div className="w-full max-w-[220px] mx-auto mt-3 px-4">
                        <div className="w-full h-1.5 bg-[#E5F3FC] dark:bg-slate-800 rounded-full overflow-hidden">
                            <div
                                ref={progressBarRef}
                                className="h-full bg-[#FF7014] rounded-full transition-all duration-150 w-[25%]"
                            />
                        </div>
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
