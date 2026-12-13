"use client";

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { Sun, Moon, Search, Menu, X, ChevronDown, Home, BookOpen, Layers, Newspaper, Info, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { getSupabaseClient } from '@/lib/supabaseClient';

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [searchTerm, setSearchTerm] = useState('');
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileExamsOpen, setMobileExamsOpen] = useState(false);
    const [megaMenuOpen, setMegaMenuOpen] = useState(false);
    const [prepareMenuOpen, setPrepareMenuOpen] = useState(false);
    const [moreMenuOpen, setMoreMenuOpen] = useState(false);
    const [hasSession, setHasSession] = useState(false);

    const prepareMenuRef = useRef<HTMLDivElement | null>(null);
    const moreMenuRef = useRef<HTMLDivElement | null>(null);
    const prepareCloseTimerRef = useRef<number | null>(null);
    const moreCloseTimerRef = useRef<number | null>(null);

    const openPrepareMenu = () => {
        if (prepareCloseTimerRef.current) {
            window.clearTimeout(prepareCloseTimerRef.current);
            prepareCloseTimerRef.current = null;
        }
        setPrepareMenuOpen(true);
    };

    const closePrepareMenu = (withDelay = true) => {
        if (prepareCloseTimerRef.current) {
            window.clearTimeout(prepareCloseTimerRef.current);
            prepareCloseTimerRef.current = null;
        }
        if (!withDelay) {
            setPrepareMenuOpen(false);
            return;
        }
        prepareCloseTimerRef.current = window.setTimeout(() => {
            setPrepareMenuOpen(false);
            prepareCloseTimerRef.current = null;
        }, 120);
    };

    const openMoreMenu = () => {
        if (moreCloseTimerRef.current) {
            window.clearTimeout(moreCloseTimerRef.current);
            moreCloseTimerRef.current = null;
        }
        setMoreMenuOpen(true);
    };

    const closeMoreMenu = (withDelay = true) => {
        if (moreCloseTimerRef.current) {
            window.clearTimeout(moreCloseTimerRef.current);
            moreCloseTimerRef.current = null;
        }
        if (!withDelay) {
            setMoreMenuOpen(false);
            return;
        }
        moreCloseTimerRef.current = window.setTimeout(() => {
            setMoreMenuOpen(false);
            moreCloseTimerRef.current = null;
        }, 120);
    };

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            const isScrolled = window.scrollY > 20;
            setScrolled(prev => (prev !== isScrolled ? isScrolled : prev));
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const supabase = getSupabaseClient();
        if (!supabase) return;
        let cancelled = false;

        const verifyActiveUser = async (session: any) => {
            if (!session?.access_token) {
                if (!cancelled) setHasSession(false);
                return;
            }
            const { data: uData, error: uErr } = await supabase.auth.getUser();
            if (uErr || !uData?.user) {
                await supabase.auth.signOut({ scope: 'local' }).catch(() => {});
                if (!cancelled) setHasSession(false);
            } else if (!cancelled) {
                setHasSession(true);
            }
        };

        supabase.auth.getSession().then(({ data }: { data: any }) => {
            verifyActiveUser(data.session);
        });

        const { data: sub } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
            verifyActiveUser(session);
        });

        return () => {
            cancelled = true;
            sub?.subscription?.unsubscribe();
        };
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setMobileMenuOpen(false);
                setMegaMenuOpen(false);
                setPrepareMenuOpen(false);
                setMoreMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (!mounted) return;
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
            return () => {
                document.body.style.overflow = '';
            };
        } else {
            document.body.style.overflow = '';
        }
    }, [mobileMenuOpen, mounted]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            setPrepareMenuOpen(false);
            setMoreMenuOpen(false);
        };

        const onPointerDown = (e: MouseEvent | PointerEvent) => {
            const target = e.target as Node | null;
            if (!target) return;
            if (prepareMenuRef.current?.contains(target)) return;
            if (moreMenuRef.current?.contains(target)) return;
            setPrepareMenuOpen(false);
            setMoreMenuOpen(false);
        };

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('pointerdown', onPointerDown);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('pointerdown', onPointerDown);
        };
    }, []);

    const categories = [
        { name: "Engineering Entrance", href: "/exams/engineering-entrance" },
        { name: "Medical Entrance", href: "/exams/medical-entrance" },
        { name: "UPSC & Civil Services", href: "/exams/upsc-civil-services" },
        { name: "SSC Exams", href: "/exams/ssc-exams" },
        { name: "Banking", href: "/exams/banking" },
        { name: "Railways", href: "/exams/railways" },
        { name: "State PSC", href: "/exams/state-psc" },
        { name: "Police", href: "/exams/police" },
        { name: "Law", href: "/exams/law" },
        { name: "MBA", href: "/exams/mba" },
        { name: "Teaching", href: "/exams/teaching" },
        { name: "CUET", href: "/exams/cuet" },
        { name: "US CPA", href: "/exams/us-cpa" },
        { name: "US CMA", href: "/exams?category=finance-accounting&exam=US%20CMA" },
        { name: "CIA", href: "/exams?category=finance-accounting&exam=CIA" },
        { name: "Enrolled Agent (EA)", href: "/exams?category=finance-accounting&exam=EA%20(IRS%20SEE)" }
    ];

    const prepareLinks = [
        { label: 'Test Series', href: '/exams' },
        { label: 'Free Mock Tests', href: '/free-mock-tests' },
    ];

    const moreLinks = [
        { label: 'Blog', href: '/blog' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' }
    ];

    if (
        pathname.startsWith('/admin') || 
        pathname.startsWith('/dashboard') || 
        pathname.startsWith('/onboarding') || 
        pathname.startsWith('/test') ||
        pathname.includes('/ai-generator') ||
        pathname.startsWith('/login') ||
        pathname.startsWith('/signup') ||
        pathname.startsWith('/forgot-password') ||
        pathname.startsWith('/reset-password') ||
        pathname.startsWith('/auth')
    ) {
        return null;
    }

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const q = searchTerm.trim();
        setMobileMenuOpen(false);
        router.push(q ? `/exams?q=${encodeURIComponent(q)}` : '/exams');
    };

    const isSolidNavbar = scrolled || pathname !== '/';

    return (
        <>
        <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isSolidNavbar ? 'bg-white/95 dark:bg-[#020617]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-[0_2px_16px_-6px_rgba(20,43,80,0.08)]' : 'bg-white/80 dark:bg-[#060D1A]/80 backdrop-blur-md border-b border-slate-200/40 dark:border-slate-800/40'}`}>

            <div className="container mx-auto px-3.5 sm:px-5 md:px-6 lg:px-6 xl:px-8 max-w-[1320px] h-16 md:h-[72px] xl:h-[76px] flex items-center justify-between gap-2 lg:gap-4 relative z-10">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group shrink-0 mr-2 lg:mr-6 xl:mr-10">
                    <div className="w-24 sm:w-28 lg:w-[7rem] xl:w-[7.75rem] h-6 md:h-7 xl:h-8 flex items-center justify-start relative">
                        <Image src="/logo.png" alt="ExamBoost Logo" fill priority sizes="(max-width: 768px) 100px, 150px" className="object-contain object-left relative z-10 scale-[1.18] sm:scale-[1.24] origin-left dark:hidden" />
                        <Image src="/white-logo.png" alt="ExamBoost Logo" fill priority sizes="(max-width: 768px) 100px, 150px" className="object-contain object-left relative z-10 scale-[1.18] sm:scale-[1.24] origin-left hidden dark:block" />
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex flex-1 items-center gap-1 xl:gap-2.5 justify-start min-w-0">
                    <Link href="/" className={`flex items-center px-3 xl:px-3.5 py-2 rounded-[12px] text-[13px] xl:text-sm font-semibold transition-colors whitespace-nowrap ${pathname === '/' ? 'text-[#142B50] dark:text-white bg-[#E5F3FC]/80 dark:bg-slate-800/80' : 'text-[#142B50]/85 dark:text-slate-300 hover:text-[#FF7014] dark:hover:text-[#FF7014] hover:bg-[#E5F3FC]/60 dark:hover:bg-slate-800/50'}`}>
                        Home
                    </Link>

                    <div
                        ref={prepareMenuRef}
                        className="relative group flex items-center"
                        onMouseEnter={openPrepareMenu}
                        onMouseLeave={() => closePrepareMenu(true)}
                        onFocusCapture={openPrepareMenu}
                        onBlurCapture={(e) => {
                            const next = e.relatedTarget as Node | null;
                            if (next && e.currentTarget.contains(next)) return;
                            closePrepareMenu(false);
                        }}
                    >
                        <button
                            type="button"
                            aria-haspopup="menu"
                            aria-expanded={prepareMenuOpen}
                            className={`flex items-center px-3 xl:px-3.5 py-2 rounded-[12px] gap-1.5 text-[13px] xl:text-sm font-semibold transition-colors whitespace-nowrap outline-none relative ${pathname.startsWith('/exams') || prepareMenuOpen ? 'text-[#FF7014] bg-[#E5F3FC]/60 dark:bg-slate-800/60' : 'text-[#142B50]/85 dark:text-slate-300 group-hover:text-[#FF7014] dark:group-hover:text-[#FF7014] hover:bg-[#E5F3FC]/60 dark:hover:bg-slate-800/50'}`}
                        >
                            All Exams <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${prepareMenuOpen ? 'rotate-180 text-[#FF7014]' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {prepareMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
                                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                                    transition={{ duration: 0.2, ease: 'easeOut' }}
                                    className="absolute top-full left-0 xl:left-1/2 xl:-translate-x-1/2 w-[560px] xl:w-[640px] max-w-[calc(100vw-2rem)] z-[100] pt-2"
                                    onMouseEnter={openPrepareMenu}
                                    onMouseLeave={() => closePrepareMenu(true)}
                                >
                                    <div className="bg-white dark:bg-[#0f172a] rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] border border-slate-200/80 dark:border-slate-800 bg-clip-padding relative overflow-hidden">
                                        {/* Invisible bridge to maintain hover state securely */}
                                        <div className="absolute -top-8 left-0 w-full h-12 bg-transparent" />

                                        <div className="flex">
                                            {/* Left Column: Featured/Quick Links */}
                                            <div className="w-[35%] bg-slate-50 dark:bg-slate-800/40 border-r border-slate-100 dark:border-slate-800/60 p-5 flex flex-col gap-4">
                                                <div>
                                                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 ml-1">Featured</h3>
                                                    <div className="flex flex-col gap-2">
                                                        <Link href="/exams" className="flex flex-col p-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors border border-slate-100 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm cursor-pointer">
                                                            <div className="flex items-center justify-between mb-1">
                                                                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">Test Series</span>
                                                            </div>
                                                            <span className="text-[11px] text-slate-500 dark:text-slate-400">Comprehensive mock tests</span>
                                                        </Link>
                                                        <Link href="/free-mock-tests" className="flex flex-col p-3 rounded-xl hover:bg-white dark:hover:bg-slate-800 transition-colors group/link border border-transparent hover:border-slate-100 dark:hover:border-slate-700 cursor-pointer">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <span className="text-sm font-bold text-[#F97316] dark:text-orange-400 group-hover/link:underline">Free Quizzes</span>
                                                                <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400 font-bold uppercase tracking-wider">Free</span>
                                                            </div>
                                                            <span className="text-[11px] text-slate-500 dark:text-slate-400">Practice questions</span>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Right Column: Categories */}
                                            <div className="w-[65%] p-5">
                                                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3 ml-2">All Exam Categories</h3>
                                                <div className="grid grid-cols-2 gap-y-1 gap-x-2">
                                                    {categories.map((cat) => (
                                                        <Link
                                                            key={cat.name}
                                                            href={cat.href}
                                                            className="flex items-center gap-2.5 group/cat px-2.5 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 text-sm font-semibold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                                                        >
                                                            <div className="w-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 group-hover/cat:bg-[#F97316] dark:group-hover/cat:bg-accent transition-colors" />
                                                            <span className="group-hover/cat:translate-x-1 transition-transform">{cat.name}</span>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <Link href="/foundation" className={`flex items-center px-3 xl:px-3.5 py-2 rounded-[12px] text-[13px] xl:text-sm font-semibold transition-colors relative group whitespace-nowrap ${pathname.startsWith('/foundation') ? 'text-[#142B50] dark:text-white bg-[#E5F3FC]/80 dark:bg-slate-800/80' : 'text-[#142B50]/85 dark:text-slate-300 hover:text-[#FF7014] dark:hover:text-[#FF7014] hover:bg-[#E5F3FC]/60 dark:hover:bg-slate-800/50'}`}>
                        Foundation
                    </Link>

                    <div
                        ref={moreMenuRef}
                        className="relative group flex items-center"
                        onMouseEnter={openMoreMenu}
                        onMouseLeave={() => closeMoreMenu(true)}
                        onFocusCapture={openMoreMenu}
                        onBlurCapture={(e) => {
                            const next = e.relatedTarget as Node | null;
                            if (next && e.currentTarget.contains(next)) return;
                            closeMoreMenu(false);
                        }}
                    >
                        <button
                            type="button"
                            aria-haspopup="menu"
                            aria-expanded={moreMenuOpen}
                            className={`flex items-center px-3 xl:px-3.5 py-2 rounded-[12px] gap-1.5 text-[13px] xl:text-sm font-semibold transition-colors whitespace-nowrap outline-none ${moreMenuOpen ? 'text-[#FF7014] bg-[#E5F3FC]/60 dark:bg-slate-800/60' : 'text-[#142B50]/85 dark:text-slate-300 group-hover:text-[#FF7014] dark:group-hover:text-[#FF7014] hover:bg-[#E5F3FC]/60 dark:hover:bg-slate-800/50'}`}
                        >
                            More <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${moreMenuOpen ? 'rotate-180 text-[#FF7014]' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {moreMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
                                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                                    transition={{ duration: 0.2, ease: 'easeOut' }}
                                    className="absolute top-full left-1/2 -translate-x-1/2 w-64 z-[100] pt-2"
                                    onMouseEnter={openMoreMenu}
                                    onMouseLeave={() => closeMoreMenu(true)}
                                >
                                    <div className="bg-white dark:bg-[#0f172a] rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] border border-slate-200/80 dark:border-slate-800 p-2.5 relative">
                                        {/* Invisible bridge to maintain hover state securely */}
                                        <div className="absolute -top-8 left-0 w-full h-12 bg-transparent" />

                                        <div className="flex flex-col gap-1">
                                            {moreLinks.map((l) => (
                                                <Link
                                                    key={l.label}
                                                    href={l.href}
                                                    className="flex flex-col px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group/item cursor-pointer"
                                                >
                                                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover/item:text-[#F97316] dark:group-hover/item:text-orange-400 transition-colors">{l.label}</span>
                                                    <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Explore our {l.label.toLowerCase()} resources</span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </nav>

                {/* Actions */}
                <div className="hidden lg:flex items-center gap-2 xl:gap-3.5 shrink-0">
                    {/* Smart Search */}
                    <form onSubmit={handleSearchSubmit} className="relative group">
                        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                            <Search className="w-4 h-4 text-slate-400 group-focus-within:text-[#164A83] transition-colors" />
                        </div>
                        <input
                            id="desktop-search"
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search exams..."
                            aria-label="Search exams"
                            className="pl-9 pr-3.5 py-2 w-36 xl:w-52 2xl:w-60 transition-all duration-200 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 focus:bg-white dark:focus:bg-slate-900 focus:border-[#164A83] dark:focus:border-sky-400 rounded-[12px] text-[13px] xl:text-sm outline-none text-[#142B50] dark:text-slate-200 placeholder:text-slate-400 focus:ring-4 focus:ring-[#E5F3FC] dark:focus:ring-slate-800/60"
                        />
                    </form>

                    {/* Dark Mode Toggle */}
                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="p-2 xl:p-2.5 rounded-[12px] bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700/70 text-[#142B50] dark:text-slate-300 hover:bg-[#E5F3FC] dark:hover:bg-slate-700 transition-colors"
                            aria-label="Toggle Dark Mode"
                        >
                            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        </button>
                    )}

                    <div className="h-5 w-[1px] bg-slate-200 dark:bg-slate-700/80 mx-0.5"></div>

                    {hasSession ? (
                        <Link href="/dashboard" className="flex-shrink-0 bg-[#FF7014] hover:bg-[#E8600A] text-white px-4 xl:px-5 py-2 xl:py-2.5 rounded-[12px] font-bold text-[13px] xl:text-sm shadow-sm hover:shadow-md transition-all duration-200 whitespace-nowrap">
                            <span className="relative z-10 flex items-center gap-2">Dashboard</span>
                        </Link>
                    ) : (
                        <>
                            <Link href="/login" className="px-3 xl:px-3.5 py-2 rounded-[12px] text-[13px] xl:text-sm font-bold text-[#142B50] dark:text-slate-200 hover:text-[#FF7014] hover:bg-[#E5F3FC]/60 dark:hover:bg-slate-800/60 transition-colors whitespace-nowrap">Login</Link>
                            <Link href="/signup" className="flex-shrink-0 bg-[#FF7014] hover:bg-[#E8600A] text-white px-4 xl:px-5 py-2 xl:py-2.5 rounded-[12px] font-bold text-[13px] xl:text-sm shadow-sm hover:shadow-md transition-all duration-200 whitespace-nowrap">
                                <span className="relative z-10 flex items-center gap-2">Sign Up</span>
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex lg:hidden items-center gap-2.5">
                    {mounted && (
                        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 rounded-[12px] bg-slate-100 dark:bg-slate-800 text-[#142B50] dark:text-slate-300" aria-label="Toggle Dark Mode">
                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                    )}
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-[#142B50] dark:text-white p-2 rounded-[12px] bg-slate-100 dark:bg-slate-800" aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen}>
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </header>

        {/* Mobile Menu */}
        <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-[55] bg-slate-950/20 dark:bg-black/40 lg:hidden"
                            onClick={() => setMobileMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="fixed inset-y-0 right-0 w-full sm:max-w-md z-[60] lg:hidden bg-white dark:bg-[#020617] flex flex-col h-[100dvh] overflow-hidden sm:border-l sm:border-slate-200 dark:sm:border-slate-800 sm:shadow-2xl"
                        >
                            {/* Mobile Menu Header */}
                            <div className="flex items-center justify-between px-4 sm:px-5 h-16 shrink-0 border-b border-slate-100 dark:border-slate-800">
                                <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 group">
                                    <div className="w-24 h-6 flex items-center justify-start relative">
                                        <Image src="/logo.png" alt="ExamBoost Logo" fill sizes="100px" className="object-contain object-left relative z-10 scale-[1.2] origin-left dark:hidden" />
                                        <Image src="/white-logo.png" alt="ExamBoost Logo" fill sizes="100px" className="object-contain object-left relative z-10 scale-[1.2] origin-left hidden dark:block" />
                                    </div>
                                </Link>
                                <div className="flex items-center gap-2.5">
                                    {mounted && (
                                        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle Dark Mode" className="p-2 rounded-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                                        </button>
                                    )}
                                    <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" className="text-darkText dark:text-white p-2 rounded-[10px] bg-slate-100 dark:bg-slate-800">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <div className="px-4 sm:px-5 flex flex-col flex-1 min-h-0 overflow-hidden pt-4 sm:pt-5">
                                <form onSubmit={handleSearchSubmit} className="relative shrink-0 mb-4">
                                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                    <input
                                        id="mobile-search"
                                        aria-label="Search exams"
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Search exams..."
                                        className="w-full pl-10 pr-4 py-3 bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700 focus:border-[#164A83] rounded-[12px] outline-none text-sm text-[#142B50] dark:text-white"
                                    />
                                </form>
                                <div className="flex flex-col gap-3.5 flex-1 min-h-0 overflow-y-auto overscroll-contain px-0.5 custom-scrollbar pb-4">
                                    {/* Main Navigation Group */}
                                    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-2 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] dark:shadow-none flex flex-col">
                                        <Link
                                            href="/"
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="flex items-center gap-3 py-3.5 px-4 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 hover:text-[#F97316] dark:hover:bg-slate-800 dark:hover:text-orange-400 rounded-xl transition-colors"
                                        >
                                            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                                                <Home className="w-4 h-4" />
                                            </div>
                                            Home
                                        </Link>

                                        <div className="w-auto h-[1px] bg-slate-100 dark:bg-slate-800/50 mx-4"></div>

                                        <div className="relative">
                                            <button
                                                onClick={() => setMobileExamsOpen(!mobileExamsOpen)}
                                                className={`w-full flex items-center justify-between py-3.5 px-4 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors outline-none ${mobileExamsOpen ? 'bg-slate-50 dark:bg-slate-800 text-[#F97316] dark:text-orange-400' : 'text-slate-700 dark:text-slate-200'}`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="flex items-center justify-center w-9 h-9 rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                                                        <Layers className="w-4 h-4" />
                                                    </div>
                                                    All Exams
                                                </div>
                                                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${mobileExamsOpen ? 'rotate-180 text-[#F97316] dark:text-orange-400' : 'text-slate-400'}`} />
                                            </button>

                                            <AnimatePresence>
                                                {mobileExamsOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="p-3 my-1 mx-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex flex-col gap-1 border border-slate-100 dark:border-slate-800">
                                                            <Link
                                                                href="/exams"
                                                                onClick={() => setMobileMenuOpen(false)}
                                                                className="py-3 px-3.5 font-bold text-sm text-[#F97316] dark:text-orange-400 bg-white dark:bg-slate-800 shadow-sm rounded-lg transition-colors border border-[#F97316]/10 flex items-center gap-2.5 mb-2"
                                                            >
                                                                <BookOpen className="w-4 h-4" />
                                                                View All Exams
                                                            </Link>
                                                            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-1">
                                                                {categories.map((cat) => (
                                                                    <Link
                                                                        key={cat.name}
                                                                        href={cat.href}
                                                                        onClick={() => setMobileMenuOpen(false)}
                                                                        className="py-2 px-3 font-semibold text-xs sm:text-sm text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm rounded-lg transition-all flex items-center gap-2.5"
                                                                    >
                                                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 shrink-0"></div>
                                                                        <span className="truncate">{cat.name}</span>
                                                                    </Link>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        <div className="w-auto h-[1px] bg-slate-100 dark:bg-slate-800/50 mx-4"></div>

                                        <Link
                                            href="/foundation"
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="flex items-center gap-3 py-3.5 px-4 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 hover:text-[#F97316] dark:hover:bg-slate-800 dark:hover:text-orange-400 rounded-xl transition-colors"
                                        >
                                            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                                                <BookOpen className="w-4 h-4" />
                                            </div>
                                            Foundation
                                        </Link>
                                    </div>

                                    {/* More Links Group */}
                                    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-2 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] dark:shadow-none flex flex-col">
                                        <div className="px-4 pt-3 pb-2 text-[10px] font-black tracking-widest uppercase text-slate-400 dark:text-slate-500">More Resources</div>
                                        
                                        <Link
                                            href="/blog"
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="flex items-center gap-3 py-3 px-4 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 hover:text-[#F97316] dark:hover:bg-slate-800 rounded-xl transition-colors"
                                        >
                                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
                                                <Newspaper className="w-4 h-4" />
                                            </div>
                                            Blog
                                        </Link>
                                        <Link
                                            href="/about"
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="flex items-center gap-3 py-3 px-4 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 hover:text-[#F97316] dark:hover:bg-slate-800 rounded-xl transition-colors"
                                        >
                                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
                                                <Info className="w-4 h-4" />
                                            </div>
                                            About
                                        </Link>
                                        <Link
                                            href="/contact"
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="flex items-center gap-3 py-3 px-4 font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 hover:text-[#F97316] dark:hover:bg-slate-800 rounded-xl transition-colors"
                                        >
                                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
                                                <Phone className="w-4 h-4" />
                                            </div>
                                            Contact
                                        </Link>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3 mt-auto pt-3.5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shrink-0 border-t border-slate-100 dark:border-slate-800">
                                    {hasSession ? (
                                        <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="col-span-2 py-3 font-bold bg-[#FF7014] hover:bg-[#E8600A] text-white rounded-[12px] shadow-md transition-all text-center flex items-center justify-center text-sm transform active:scale-[0.98]">Dashboard</Link>
                                    ) : (
                                        <>
                                            <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="py-3 font-bold border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-500 text-[#142B50] dark:text-white rounded-[12px] transition-all text-center flex items-center justify-center text-sm transform active:scale-[0.98]">Login</Link>
                                            <Link href="/signup" onClick={() => setMobileMenuOpen(false)} className="py-3 font-bold bg-[#FF7014] hover:bg-[#E8600A] text-white rounded-[12px] shadow-md transition-all text-center flex items-center justify-center text-sm transform active:scale-[0.98]">Sign Up</Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
