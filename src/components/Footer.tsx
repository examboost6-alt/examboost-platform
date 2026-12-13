"use client";

import {
    ChevronRight,
    Instagram,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Twitter,
    Youtube,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import HomeSectionBackdrop from './HomeSectionBackdrop';

export default function Footer() {
    const pathname = usePathname();

    if (
        pathname.startsWith('/admin') ||
        pathname.startsWith('/dashboard') ||
        pathname.startsWith('/onboarding') ||
        pathname.startsWith('/test') ||
        pathname.startsWith('/login') ||
        pathname.startsWith('/signup') ||
        pathname.startsWith('/forgot-password') ||
        pathname.startsWith('/reset-password') ||
        pathname.startsWith('/auth')
    ) {
        return null;
    }

    return (
        <footer className="relative bg-white dark:bg-[#060D1A] text-slate-700 dark:text-slate-300 pt-16 sm:pt-20 pb-8 transition-colors duration-300 z-10 overflow-hidden">
            <HomeSectionBackdrop variant="a" />

            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
                {/* Light Sky-Blue Studio CTA Banner Matching Hero Aesthetic */}
                <div className="bg-gradient-to-r from-[#E5F3FC] via-[#EDF7FD] to-white dark:from-[#164A83]/25 dark:via-slate-900 dark:to-slate-900 border border-[#164A83]/15 dark:border-sky-400/20 rounded-[22px] p-8 sm:p-10 md:p-12 mb-16 shadow-[0_14px_36px_-16px_rgba(20,43,80,0.12)] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                    <svg
                        className="absolute inset-0 w-full h-full pointer-events-none opacity-65 dark:opacity-20"
                        viewBox="0 0 1200 280"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M 600 280 C 780 175, 960 75, 1240 120"
                            fill="none"
                            stroke="#164A83"
                            strokeOpacity="0.11"
                            strokeWidth="1.4"
                        />
                        <path
                            d="M 660 310 C 840 205, 1000 115, 1240 165"
                            fill="none"
                            stroke="#164A83"
                            strokeOpacity="0.08"
                            strokeWidth="1.4"
                        />
                    </svg>

                    <div className="text-center md:text-left relative z-10 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.12em] uppercase mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                            JOIN EXAMBOOST TODAY
                        </div>
                        <h3 className="text-2xl sm:text-3xl md:text-[2.35rem] font-sans font-extrabold text-[#142B50] dark:text-white mb-2.5 tracking-[-0.025em] leading-tight">
                            Ready to boost your <span className="text-[#FF7014]">rank?</span>
                        </h3>
                        <p className="text-slate-600 dark:text-slate-300 font-medium text-base sm:text-[1.065rem] leading-relaxed">
                            Join over <span className="font-bold text-[#142B50] dark:text-white">2 Million+</span> students preparing with our real CBT interface and AI analytics.
                        </p>
                    </div>

                    <div className="shrink-0 relative z-10 w-full md:w-auto">
                        <Link
                            href="/signup"
                            className="flex md:inline-flex justify-center items-center gap-2 bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-[15px] px-7 py-3.5 rounded-[12px] shadow-[0_10px_24px_-10px_rgba(255,112,20,0.65)] hover:-translate-y-0.5 transition-all duration-200 w-full md:w-auto"
                        >
                            <span>Start Free Trial</span>
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 mb-12 sm:mb-14">
                    {/* Brand & About */}
                    <div className="sm:col-span-2 lg:col-span-4 pr-0 lg:pr-6">
                        <Link href="/" className="inline-flex items-center gap-2 mb-5 group">
                            <div className="w-32 md:w-36 h-9 flex items-center justify-start group-hover:scale-[1.02] transition-transform duration-200 origin-left relative">
                                <Image
                                    src="/logo.png"
                                    alt="ExamBoost Logo"
                                    fill
                                    sizes="(max-width: 768px) 150px, 200px"
                                    className="object-contain dark:hidden"
                                />
                                <Image
                                    src="/white-logo.png"
                                    alt="ExamBoost Logo"
                                    fill
                                    sizes="(max-width: 768px) 150px, 200px"
                                    className="object-contain hidden dark:block"
                                />
                            </div>
                        </Link>

                        <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-sm leading-relaxed font-medium text-sm sm:text-[15px]">
                            Empowering millions of students across India with real CBT exam simulation, AI-driven analytics, and expert-crafted test series.
                        </p>

                        <div className="flex items-center gap-2.5">
                            {[
                                { label: 'YouTube', icon: Youtube },
                                { label: 'Instagram', icon: Instagram },
                                { label: 'Twitter', icon: Twitter },
                                { label: 'Support Chat', icon: MessageCircle },
                            ].map((social) => {
                                const Icon = social.icon;
                                return (
                                    <Link
                                        key={social.label}
                                        href="/contact"
                                        aria-label={social.label}
                                        className="w-9 h-9 rounded-[10px] flex items-center justify-center bg-[#E5F3FC] dark:bg-[#164A83]/25 text-[#164A83] dark:text-sky-300 border border-[#164A83]/15 dark:border-sky-400/20 hover:bg-[#FF7014] hover:text-white hover:border-[#FF7014] transition-all duration-200"
                                    >
                                        <Icon className="w-4 h-4" />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* Links Sections */}
                    <div className="lg:col-span-2">
                        <h4 className="text-[#142B50] dark:text-white font-extrabold mb-5 text-xs uppercase tracking-[0.14em] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014] inline-block" />
                            Company
                        </h4>
                        <ul className="space-y-3.5">
                            <li><Link href="/about" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">Careers</Link></li>
                            <li><Link href="/blog" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">Blog</Link></li>
                            <li><Link href="/contact" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h4 className="text-[#142B50] dark:text-white font-extrabold mb-5 text-xs uppercase tracking-[0.14em] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014] inline-block" />
                            Exams
                        </h4>
                        <ul className="space-y-3.5">
                            <li><Link href="/exams/ssc-exams" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">SSC CGL</Link></li>
                            <li><Link href="/exams/upsc-civil-services" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">UPSC CSE</Link></li>
                            <li><Link href="/exams/engineering-entrance" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">IIT JEE</Link></li>
                            <li><Link href="/exams/medical-entrance" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">NEET UG</Link></li>
                            <li><Link href="/exams/banking" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">Banking (PO)</Link></li>
                            <li><Link href="/exams/us-cpa" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">US CPA</Link></li>
                            <li><Link href="/exams?category=finance-accounting&exam=US%20CMA" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">US CMA</Link></li>
                            <li><Link href="/exams?category=finance-accounting&exam=CIA" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">CIA</Link></li>
                            <li><Link href="/exams?category=finance-accounting&exam=EA%20(IRS%20SEE)" className="hover:text-[#FF7014] transition-colors font-semibold text-sm text-slate-600 dark:text-slate-400">EA (Enrolled Agent)</Link></li>
                        </ul>
                    </div>

                    <div className="sm:col-span-2 lg:col-span-3">
                        <h4 className="text-[#142B50] dark:text-white font-extrabold mb-5 text-xs uppercase tracking-[0.14em] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014] inline-block" />
                            Reach Us
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3.5 text-slate-600 dark:text-slate-400">
                                <div className="w-9 h-9 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/25 flex items-center justify-center shrink-0 text-[#164A83] dark:text-sky-300 border border-[#164A83]/15 dark:border-sky-400/20">
                                    <MapPin className="w-4 h-4 shrink-0" />
                                </div>
                                <span className="text-sm font-medium leading-relaxed">
                                    ExamBoost Online Digital Education Platform, India
                                </span>
                            </li>
                            <li className="flex items-center gap-3.5 text-slate-600 dark:text-slate-400">
                                <div className="w-9 h-9 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/25 flex items-center justify-center shrink-0 text-[#164A83] dark:text-sky-300 border border-[#164A83]/15 dark:border-sky-400/20">
                                    <Mail className="w-4 h-4 shrink-0" />
                                </div>
                                <a href="mailto:info@examboost.in" className="text-sm font-medium hover:text-[#FF7014] transition-colors">info@examboost.in</a>
                            </li>
                            <li className="flex items-center gap-3.5 text-slate-600 dark:text-slate-400">
                                <div className="w-9 h-9 rounded-[10px] bg-[#E5F3FC] dark:bg-[#164A83]/25 flex items-center justify-center shrink-0 text-[#164A83] dark:text-sky-300 border border-[#164A83]/15 dark:border-sky-400/20">
                                    <Phone className="w-4 h-4 shrink-0" />
                                </div>
                                <a href="tel:+911140581354" className="text-sm font-medium hover:text-[#FF7014] transition-colors">+91-11-4058-1354</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-7 border-t border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 font-medium text-xs text-center md:text-left">
                        &copy; {new Date().getFullYear()} EXAMBOOST. All rights reserved. Made in India.
                    </p>

                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-500">
                        <Link href="/privacy-policy" className="hover:text-[#FF7014] transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-[#FF7014] transition-colors">Terms of Service</Link>
                        <Link href="/refund" className="hover:text-[#FF7014] transition-colors">Refund Policy</Link>
                        <Link href="/sitemap.xml" className="hover:text-[#FF7014] transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
