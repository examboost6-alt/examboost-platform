"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, User } from 'lucide-react';
import HomeSectionBackdrop from './HomeSectionBackdrop';

const articles = [
    {
        category: 'Exam Tips',
        title: '7 Proven Strategies to Increase Speed in Quantitative Aptitude',
        date: 'Oct 15, 2024',
        author: 'Rahul Verma',
        img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
        category: 'Current Affairs',
        title: 'Weekly Roundup: Top 50 Current Affairs Questions for SSC CGL',
        date: 'Oct 12, 2024',
        author: 'Neha Singh',
        img: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
    {
        category: 'Strategy',
        title: 'How to Read NCERTs Effectively for UPSC CSE Prelims',
        date: 'Oct 10, 2024',
        author: 'Amit Desai',
        img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    },
];

export default function BlogSection() {
    return (
        <section className="relative py-20 sm:py-24 lg:py-28 bg-white dark:bg-[#060D1A] transition-colors duration-300 z-10 overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
            <HomeSectionBackdrop variant="d" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-6">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 font-bold text-[11px] tracking-[0.14em] uppercase mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                            LATEST RESOURCES
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-sans font-extrabold text-[#142B50] dark:text-white mb-3 tracking-[-0.025em] leading-[1.12]">
                            Exam Strategies &amp; <span className="text-[#FF7014]">Updates</span>
                        </h2>

                        <p className="text-base sm:text-[1.065rem] text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                            Stay ahead with expert study guides, exam strategies, and syllabus notifications.
                        </p>
                    </div>

                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-1.5 bg-white dark:bg-slate-900 hover:bg-[#E5F3FC] dark:hover:bg-slate-800 text-[#142B50] dark:text-white font-bold text-sm px-4 py-2.5 rounded-[12px] border border-slate-200 dark:border-slate-700 hover:border-[#164A83]/35 transition-all duration-200 shrink-0 w-fit group"
                    >
                        <span>View All Posts</span>
                        <ChevronRight className="w-4 h-4 text-[#FF7014] transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles.map((article, idx) => (
                        <motion.div
                            key={article.title}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ delay: idx * 0.06, duration: 0.35 }}
                        >
                            <Link
                                href="/blog"
                                className="group relative bg-white dark:bg-slate-900/90 rounded-[20px] overflow-hidden shadow-[0_8px_26px_-12px_rgba(20,43,80,0.09)] hover:shadow-[0_18px_38px_-14px_rgba(20,43,80,0.16)] border border-slate-200/90 dark:border-slate-800 hover:border-[#164A83]/35 dark:hover:border-sky-400/30 transition-all duration-300 flex flex-col h-full hover:-translate-y-1.5"
                            >
                                <div className="absolute inset-x-0 top-0 h-[3px] bg-[#FF7014] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-20" />

                                <div className="relative overflow-hidden h-52 bg-[#E5F3FC] dark:bg-slate-800 border-b border-slate-200/70 dark:border-slate-800">
                                    <img
                                        src={article.img}
                                        alt={article.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#142B50]/25 via-transparent to-transparent" />
                                    <span className="absolute top-3.5 left-3.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold text-[#142B50] dark:text-white shadow-sm border border-slate-200/80 dark:border-slate-700 inline-flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                                        {article.category}
                                    </span>
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-lg font-extrabold text-[#142B50] dark:text-white mb-2.5 group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors line-clamp-2 leading-snug tracking-tight">
                                        {article.title}
                                    </h3>
                                    <p className="text-slate-600 dark:text-slate-300 mb-6 line-clamp-2 text-sm font-medium flex-grow leading-relaxed">
                                        Master proven exam techniques and core concepts with our structured preparation breakdown.
                                    </p>

                                    <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs mt-auto border-t border-slate-200/80 dark:border-slate-800 pt-4 font-semibold">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-[8px] bg-[#E5F3FC] dark:bg-[#164A83]/30 flex items-center justify-center text-[#164A83] dark:text-sky-300">
                                                <User className="w-3.5 h-3.5" />
                                            </div>
                                            <span className="text-[#142B50] dark:text-slate-200 font-bold">
                                                {article.author}
                                            </span>
                                        </div>
                                        <span className="text-[#164A83] dark:text-sky-300 font-bold">
                                            {article.date}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
