"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Target, ShieldCheck, ArrowRight, BookOpen, ChevronLeft, Eye, EyeOff, AlertCircle, CheckCircle2, Sparkles, ExternalLink } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getSupabaseClient } from '@/lib/supabaseClient';
import {
    EXAM_INTENT_OPTIONS,
    INTENT_GOAL_OPTIONS,
    STATE_OR_REGION_OPTIONS,
    findExamIntentOption,
    resolveIntentRedirect,
    type IntentGoal,
} from '@/lib/examIntent';
import { motion, AnimatePresence } from 'framer-motion';

function getFriendlyAuthError(rawError: string | null | undefined): string | null {
    if (!rawError) return null;
    const lower = rawError.toLowerCase();

    if (lower.includes('invalid login credentials') || lower.includes('invalid_credentials')) {
        return 'Incorrect email or password. Please double-check your spelling or click "Forgot Password?" to reset it.';
    }
    if (lower.includes('email not confirmed') || lower.includes('not confirmed') || lower.includes('email_not_confirmed')) {
        return 'Email not verified yet! We have automatically sent a brand new verification link to your email. Please check your Gmail / Inbox now.';
    }
    if (lower.includes('user already registered') || lower.includes('already exists') || lower.includes('already registered')) {
        return 'An account with this email address already exists! Click "Create a free account" or reset your password if you forgot it.';
    }
    if (lower.includes('password should be at least') || lower.includes('weak password')) {
        return 'Password is too short. Please choose a password with at least 8 characters for account security.';
    }
    if (lower.includes('rate limit') || lower.includes('too many requests') || lower.includes('over_email_send_rate_limit')) {
        return 'Security limit reached: You have requested email links too many times. Please wait 60 seconds before trying again.';
    }
    if (lower.includes('failed to fetch') || lower.includes('network') || lower.includes('connection')) {
        return 'Internet connection error. Please check your Wi-Fi or mobile data and try again.';
    }
    return rawError;
}

function getSafeRedirectPath(): string | null {
    if (typeof window === 'undefined') return null;
    const raw = new URLSearchParams(window.location.search).get('redirect');
    if (!raw) return null;
    if (!raw.startsWith('/') || raw.startsWith('//')) return null;
    return raw;
}

export default function LoginClient() {
    const router = useRouter();
    const [redirectParam] = useState<string | null>(() => getSafeRedirectPath());
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [selectedExam, setSelectedExam] = useState<string>(() => {
        if (typeof window === 'undefined') return '';
        const ex = new URLSearchParams(window.location.search).get('exam');
        return findExamIntentOption(ex)?.shortLabel || '';
    });
    const [intentGoal, setIntentGoal] = useState<IntentGoal>(() => {
        if (typeof window === 'undefined') return 'explore_series';
        const g = new URLSearchParams(window.location.search).get('intent');
        if (g === 'free_mock' || g === 'dashboard' || g === 'explore_series') return g;
        return 'explore_series';
    });

    // Basic details capture step after login (when profile is missing basic details)
    const [needsBasicDetails, setNeedsBasicDetails] = useState(false);
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [basicFullName, setBasicFullName] = useState('');
    const [basicPhone, setBasicPhone] = useState('');
    const [basicState, setBasicState] = useState('');
    const [savingDetails, setSavingDetails] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [resending, setResending] = useState(false);
    const [resendMessage, setResendMessage] = useState<string | null>(null);
    const [resendCooldownUntil, setResendCooldownUntil] = useState<number | null>(null);

    const syncIntentAndRedirect = async (
        token: string | undefined,
        targetExamValue: string,
        goalValue: IntentGoal
    ) => {
        if (token && (targetExamValue || goalValue)) {
            try {
                await fetch('/api/student/profile', {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        ...(targetExamValue ? { targetExam: targetExamValue } : {}),
                        intentGoal: goalValue,
                    }),
                });
            } catch {
                // Non-blocking fallback
            }
        }
        const dest = resolveIntentRedirect({
            targetExam: targetExamValue,
            intentGoal: goalValue,
            explicitRedirect: redirectParam,
        });
        router.replace(dest);
        router.refresh();
    };

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setResendMessage(null);

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) {
            setError('Please enter a valid email address (e.g. rahul.sharma@gmail.com).');
            return;
        }

        const supabase = getSupabaseClient();
        if (!supabase) {
            setError('Auth service is temporarily unavailable. Please refresh the page and try again.');
            return;
        }

        setLoading(true);

        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
        });

        if (signInError) {
            setLoading(false);
            const friendly = getFriendlyAuthError(signInError.message);
            setError(friendly);

            // If email not confirmed, AUTOMATICALLY trigger background verification link resend!
            if (signInError.message?.toLowerCase().includes('not confirmed') || signInError.message?.toLowerCase().includes('email_not_confirmed')) {
                const emailRedirectTo = redirectParam
                    ? `${window.location.origin}/auth/callback?redirect=${encodeURIComponent(redirectParam)}`
                    : `${window.location.origin}/auth/callback`;
                supabase.auth.resend({
                    type: 'signup',
                    email: email.trim(),
                    options: { emailRedirectTo },
                }).then(({ error: resendErr }: { error: any }) => {
                    if (!resendErr) {
                        setResendMessage(`We automatically dispatched a new verification link to ${email.trim()}. Please check your Gmail / Inbox.`);
                    }
                });
            }
            return;
        }

        const userId = signInData.user?.id;
        const token = signInData.session?.access_token;
        if (!userId) {
            setLoading(false);
            router.replace(redirectParam || '/onboarding');
            router.refresh();
            return;
        }

        const { data: profileData } = await supabase
            .from('profiles')
            .select('full_name, phone, state, target_exam, admission_completed, role')
            .eq('id', userId)
            .maybeSingle();

        const role = (profileData as any)?.role;
        const userEmail = signInData.user?.email?.toLowerCase();
        const isAdminUser = role === 'admin' || Boolean(userEmail && ['harshbudhauliya892@gmail.com', 'pokicrazyyz@gmail.com'].includes(userEmail));

        if (isAdminUser) {
            setLoading(false);
            router.replace(redirectParam || '/admin');
            router.refresh();
            return;
        }

        const meta: any = signInData.user?.user_metadata || {};
        const existingName = String((profileData as any)?.full_name || meta.full_name || `${meta.first_name || ''} ${meta.last_name || ''}`.trim() || '').trim();
        const existingPhone = String((profileData as any)?.phone || meta.phone || '').trim();
        const existingState = String((profileData as any)?.state || '').trim();
        const existingExam = String(selectedExam || (profileData as any)?.target_exam || meta.target_exam || '').trim();
        const effectiveGoal: IntentGoal =
            intentGoal || (meta.intent_goal as IntentGoal) || 'explore_series';

        const hasBasicDetails = Boolean(existingName && existingPhone && existingExam);

        if (!hasBasicDetails) {
            setAccessToken(token || null);
            setBasicFullName(existingName);
            setBasicPhone(existingPhone);
            setBasicState(existingState);
            if (existingExam) setSelectedExam(existingExam);
            setIntentGoal(effectiveGoal);
            setNeedsBasicDetails(true);
            setLoading(false);
            return;
        }

        await syncIntentAndRedirect(token, existingExam, effectiveGoal);
        setLoading(false);
    };

    const onSaveBasicDetails = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (basicFullName.trim().length < 2) {
            setError('Please enter your full name (minimum 2 characters).');
            return;
        }
        const cleanDigits = basicPhone.replace(/\D/g, '');
        if (cleanDigits.length < 7 || cleanDigits.length > 15) {
            setError('Please enter a valid phone / WhatsApp number.');
            return;
        }
        if (!basicState) {
            setError('Please select your State or Region.');
            return;
        }
        if (!selectedExam) {
            setError('Please select the exam you are preparing for (e.g. US CPA, US CMA, CIA, EA, JEE, NEET).');
            return;
        }

        setSavingDetails(true);
        try {
            let token = accessToken;
            if (!token) {
                const supabase = getSupabaseClient();
                const s = supabase ? await supabase.auth.getSession() : null;
                token = s?.data?.session?.access_token || null;
            }
            if (!token) {
                setError('Session expired. Please log in again.');
                setSavingDetails(false);
                return;
            }

            const res = await fetch('/api/student/profile', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    fullName: basicFullName.trim(),
                    phone: cleanDigits,
                    state: basicState,
                    targetExam: selectedExam,
                    intentGoal,
                    admissionCompleted: true,
                }),
            });

            if (!res.ok) {
                const j = await res.json().catch(() => ({}));
                setError(j.error || 'Could not save details. Please try again.');
                setSavingDetails(false);
                return;
            }

            const dest = resolveIntentRedirect({
                targetExam: selectedExam,
                intentGoal,
                explicitRedirect: redirectParam,
            });
            router.replace(dest);
            router.refresh();
        } catch {
            setError('Network error while saving your details. Please try again.');
            setSavingDetails(false);
        }
    };

    const onResendConfirmation = async () => {
        setError(null);
        setResendMessage(null);

        const now = Date.now();
        if (resendCooldownUntil && now < resendCooldownUntil) {
            const remainingSeconds = Math.ceil((resendCooldownUntil - now) / 1000);
            setError(`Please wait ${remainingSeconds}s before requesting another verification email.`);
            return;
        }

        const supabase = getSupabaseClient();
        if (!supabase) {
            setError('Auth service is temporarily unavailable. Please refresh the page and try again.');
            return;
        }

        if (!email.trim()) {
            setError('Please enter your registered email address first.');
            return;
        }

        setResending(true);
        const emailRedirectTo = `${window.location.origin}/auth/callback`;
        const { error: resendError } = await supabase.auth.resend({
            type: 'signup',
            email: email.trim(),
            options: {
                emailRedirectTo,
            },
        });
        setResending(false);

        if (resendError) {
            setError(getFriendlyAuthError(resendError.message));
            return;
        }

        setResendCooldownUntil(Date.now() + 60_000);
        setResendMessage(`Verification email sent to ${email.trim()}. Please check your Gmail inbox and spam folder.`);
    };

    return (
        <div className="w-full min-h-[100dvh] bg-white dark:bg-[#060D1A] flex flex-col lg:flex-row font-sans overflow-x-clip">
            
            {/* Left Side Instagram-Style Full-Bleed Banner */}
            <div className="hidden lg:flex flex-col justify-between w-1/2 xl:w-[54%] min-h-[100dvh] bg-slate-900 dark:bg-[#080D1A] text-white p-8 xl:p-12 2xl:p-14 relative overflow-hidden border-r border-slate-800/80 shrink-0">
                {/* Soft Gradient Lighting */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

                {/* Decorative Vector Lines */}
                <svg className="absolute inset-0 w-full h-full text-white/5 pointer-events-none z-0" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="300" cy="300" r="250" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 8" />
                    <circle cx="300" cy="300" r="180" stroke="currentColor" strokeWidth="1" />
                    <circle cx="300" cy="300" r="100" stroke="currentColor" strokeWidth="0.75" />
                </svg>

                {/* Top Logo */}
                <div className="relative z-10 shrink-0 pt-2">
                    <Link href="/" className="inline-block hover:opacity-80 transition-opacity">
                        <img src="/white-logo.png" alt="ExamBoost Logo" className="h-9 object-contain" />
                    </Link>
                </div>

                {/* Middle Content */}
                <div className="relative z-10 max-w-xl my-auto py-5 xl:py-8">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-orange-400 text-xs font-bold uppercase tracking-widest mb-5 shadow-sm"
                    >
                        <Sparkles className="w-4 h-4 text-orange-400" /> Welcome Back Aspirant
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                        className="text-3xl xl:text-[2.65rem] 2xl:text-5xl font-black font-serif text-white leading-[1.15] mb-4 xl:mb-6 tracking-tight"
                    >
                        Master Every Exam with <br />
                        <span className="text-[#F97316] inline-block mt-1">Real TCS CBT Analytics.</span>
                    </motion.h1>

                    <motion.p 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        className="text-slate-300 font-medium text-sm xl:text-base 2xl:text-lg leading-relaxed mb-6 xl:mb-8 max-w-lg"
                    >
                        Login to access your personal dashboard, review test analytics, and compete with over 10 Lakh+ serious Indian aspirants nationwide.
                    </motion.p>

                    <div className="space-y-3 xl:space-y-4">
                        {[
                            { icon: <Target className="w-5 h-5" />, title: 'AIR Rank & Percentile', desc: 'Real-time competitive ranking after every mock test.' },
                            { icon: <BookOpen className="w-5 h-5" />, title: 'Resume Tests Instantly', desc: 'Never lose your test progress across any device.' },
                            { icon: <ShieldCheck className="w-5 h-5" />, title: '100% Verified Content', desc: 'Questions prepared strictly according to 2025 exam patterns.' },
                        ].map((feature, i) => (
                            <motion.div 
                                initial={{ opacity: 0, x: -15 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.25 + (i * 0.08) }}
                                key={i} 
                                className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                            >
                                <div className="w-10 h-10 bg-orange-500/20 border border-orange-500/30 rounded-xl flex items-center justify-center text-orange-400 shrink-0 shadow-sm mt-0.5">
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-white mb-0.5">{feature.title}</h3>
                                    <p className="text-slate-400 font-medium text-xs xl:text-sm leading-snug">{feature.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="relative z-10 shrink-0 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span className="font-semibold">© 2026 ExamBoost Inc. All rights reserved.</span>
                    <span className="font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer">Privacy & Terms</span>
                </div>
            </div>

            {/* Right Side Form Column - User-Friendly Indian Error Handling & Auto Verification */}
            <div className="w-full lg:w-1/2 xl:w-[46%] min-h-[100dvh] flex flex-col justify-between p-5 sm:p-8 lg:p-8 xl:p-12 bg-white dark:bg-[#0B1120] relative z-10">
                
                {/* Header Navigation */}
                <div className="flex items-center justify-between w-full mb-6 shrink-0">
                    <Link href="/" className="inline-block">
                        <img src="/logo.png" alt="ExamBoost Logo" className="h-8 sm:h-9 object-contain dark:hidden" />
                        <img src="/white-logo.png" alt="ExamBoost Logo" className="h-8 sm:h-9 object-contain hidden dark:block" />
                    </Link>

                    <Link href="/" className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-500 hover:text-[#F97316] dark:hover:text-orange-400 transition-colors group">
                        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Home
                    </Link>
                </div>

                {/* Main Form Center Box */}
                <div className="w-full max-w-md xl:max-w-lg mx-auto my-auto py-4">
                    {!needsBasicDetails ? (
                        <>
                    <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">Log In</h1>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium mb-6">Enter your credentials &amp; exam goal to jump straight to your track.</p>

                    <form className="space-y-4" onSubmit={onSubmit}>
                        <AnimatePresence mode="popLayout">
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    className="rounded-2xl border border-red-200/80 dark:border-red-500/30 bg-red-50/90 dark:bg-red-500/10 p-4 flex flex-col gap-2.5 shadow-sm"
                                >
                                    <div className="flex items-start gap-3">
                                        <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                                        <div className="text-xs sm:text-sm font-medium text-red-800 dark:text-red-200 leading-snug">
                                            {error}
                                        </div>
                                    </div>

                                    {error.toLowerCase().includes('email not verified') ? (
                                        <div className="pt-2 border-t border-red-200/60 dark:border-red-500/20 flex flex-col sm:flex-row items-center gap-2">
                                            <a
                                                href="https://mail.google.com"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                                            >
                                                Open Gmail Inbox <ExternalLink className="w-3.5 h-3.5" />
                                            </a>
                                            <button
                                                type="button"
                                                onClick={onResendConfirmation}
                                                disabled={resending}
                                                className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-colors"
                                            >
                                                {resending ? 'Resending...' : 'Resend Email Link'}
                                            </button>
                                        </div>
                                    ) : null}
                                </motion.div>
                            )}

                            {resendMessage && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    className="rounded-2xl border border-orange-200/80 dark:border-orange-500/30 bg-orange-50/90 dark:bg-orange-500/10 p-4 flex flex-col gap-2.5 shadow-sm"
                                >
                                    <div className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
                                        <div className="text-xs sm:text-sm font-medium text-orange-800 dark:text-orange-200 leading-snug">
                                            {resendMessage}
                                        </div>
                                    </div>

                                    <div className="pt-2 border-t border-orange-200/60 dark:border-orange-500/20">
                                        <a
                                            href="https://mail.google.com"
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#F97316] hover:bg-[#EA580C] text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                                        >
                                            Open Gmail Inbox <ExternalLink className="w-3.5 h-3.5" />
                                        </a>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Email Address <span className="text-red-500">*</span></label>
                            <input
                                type="email"
                                placeholder="rahul.sharma@gmail.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3.5 sm:px-5 sm:py-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/20 dark:focus:border-orange-400 dark:focus:ring-orange-400/20 rounded-xl outline-none transition-all text-sm sm:text-base text-slate-900 dark:text-white font-medium placeholder:text-slate-400 shadow-sm"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">Password <span className="text-red-500">*</span></label>
                                <Link href="/forgot-password" className="text-xs sm:text-sm font-bold text-[#F97316] dark:text-orange-400 hover:underline">
                                    Forgot Password?
                                </Link>
                            </div>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3.5 sm:px-5 sm:py-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/20 dark:focus:border-orange-400 dark:focus:ring-orange-400/20 rounded-xl outline-none transition-all text-sm sm:text-base text-slate-900 dark:text-white font-medium placeholder:text-slate-400 pr-12 shadow-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors focus:outline-none p-1.5"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div className="space-y-1.5">
                                <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                                    Target Exam / Track
                                </label>
                                <select
                                    value={selectedExam}
                                    onChange={(e) => setSelectedExam(e.target.value)}
                                    className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/20 rounded-xl outline-none transition-all text-xs sm:text-sm text-slate-900 dark:text-white font-semibold shadow-sm"
                                >
                                    <option value="">Use my saved exam / Choose...</option>
                                    <optgroup label="Global Finance &amp; Accounting">
                                        {EXAM_INTENT_OPTIONS.filter((o) => o.category === 'Global Finance & Accounting').map((opt) => (
                                            <option key={opt.id} value={opt.shortLabel}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </optgroup>
                                    <optgroup label="Indian Competitive &amp; Entrance">
                                        {EXAM_INTENT_OPTIONS.filter((o) => o.category === 'Indian Competitive & Entrance').map((opt) => (
                                            <option key={opt.id} value={opt.shortLabel}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </optgroup>
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                                    Your Intent After Login
                                </label>
                                <select
                                    value={intentGoal}
                                    onChange={(e) => setIntentGoal(e.target.value as IntentGoal)}
                                    className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/20 rounded-xl outline-none transition-all text-xs sm:text-sm text-slate-900 dark:text-white font-semibold shadow-sm"
                                >
                                    {INTENT_GOAL_OPTIONS.map((g) => (
                                        <option key={g.id} value={g.id}>
                                            {g.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center gap-2.5 py-0.5">
                            <input type="checkbox" id="rem" className="w-4 h-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500 dark:bg-slate-900 dark:border-slate-700" />
                            <label htmlFor="rem" className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 select-none cursor-pointer">Keep me logged in on this device</label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all shadow-[0_5px_20px_rgba(249,115,22,0.3)] hover:shadow-[0_8px_25px_rgba(249,115,22,0.4)] flex items-center justify-center gap-2 transform hover:-translate-y-0.5 mt-2"
                        >
                            {loading ? 'Logging in...' : 'Login & Continue'} <ArrowRight className="w-5 h-5" />
                        </button>
                    </form>
                        </>
                    ) : (
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 text-[#F97316] text-xs font-bold uppercase tracking-wider mb-3">
                                Step 2 • Quick Basic Details
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-1.5 tracking-tight">
                                Tell us about your goal
                            </h1>
                            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-5">
                                Complete these quick details once so we can take you directly to your exam track.
                            </p>

                            <form className="space-y-4" onSubmit={onSaveBasicDetails}>
                                {error && (
                                    <div className="rounded-2xl border border-red-200/80 dark:border-red-500/30 bg-red-50/90 dark:bg-red-500/10 p-3.5 flex gap-2.5 items-start">
                                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                                        <span className="text-xs sm:text-sm font-medium text-red-800 dark:text-red-200">{error}</span>
                                    </div>
                                )}

                                <div className="space-y-1.5">
                                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                                        Full Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Rahul Sharma"
                                        value={basicFullName}
                                        onChange={(e) => setBasicFullName(e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] rounded-xl outline-none text-sm text-slate-900 dark:text-white font-medium"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                    <div className="space-y-1.5">
                                        <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                                            Phone / WhatsApp <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            required
                                            placeholder="9876543210"
                                            value={basicPhone}
                                            onChange={(e) => setBasicPhone(e.target.value.replace(/[^\d+\s-]/g, ''))}
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] rounded-xl outline-none text-sm text-slate-900 dark:text-white font-medium"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                                            State / Region <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            required
                                            value={basicState}
                                            onChange={(e) => setBasicState(e.target.value)}
                                            className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] rounded-xl outline-none text-sm text-slate-900 dark:text-white font-medium"
                                        >
                                            <option value="">Select state / region...</option>
                                            {STATE_OR_REGION_OPTIONS.map((st) => (
                                                <option key={st} value={st}>{st}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                                        Target Exam (CPA / CMA / CIA / EA / JEE / NEET...) <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        required
                                        value={selectedExam}
                                        onChange={(e) => setSelectedExam(e.target.value)}
                                        className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] rounded-xl outline-none text-sm text-slate-900 dark:text-white font-semibold"
                                    >
                                        <option value="">Select your target exam...</option>
                                        <optgroup label="Global Finance &amp; Accounting">
                                            {EXAM_INTENT_OPTIONS.filter((o) => o.category === 'Global Finance & Accounting').map((opt) => (
                                                <option key={opt.id} value={opt.shortLabel}>{opt.label}</option>
                                            ))}
                                        </optgroup>
                                        <optgroup label="Indian Competitive &amp; Entrance">
                                            {EXAM_INTENT_OPTIONS.filter((o) => o.category === 'Indian Competitive & Entrance').map((opt) => (
                                                <option key={opt.id} value={opt.shortLabel}>{opt.label}</option>
                                            ))}
                                        </optgroup>
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                                        What do you want to open right now? <span className="text-red-500">*</span>
                                    </label>
                                    <div className="grid grid-cols-1 gap-2">
                                        {INTENT_GOAL_OPTIONS.map((g) => (
                                            <button
                                                type="button"
                                                key={g.id}
                                                onClick={() => setIntentGoal(g.id)}
                                                className={`p-3 rounded-xl border text-left transition-all ${
                                                    intentGoal === g.id
                                                        ? 'border-[#F97316] bg-orange-50/80 dark:bg-orange-500/10'
                                                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40'
                                                }`}
                                            >
                                                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{g.label}</div>
                                                <div className="text-[11px] text-slate-500 dark:text-slate-400">{g.description}</div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={savingDetails}
                                    className="w-full bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 text-white py-3.5 rounded-xl font-bold text-base transition-all shadow-md flex items-center justify-center gap-2"
                                >
                                    {savingDetails ? 'Saving & Redirecting...' : 'Save Details & Continue'} <ArrowRight className="w-5 h-5" />
                                </button>
                            </form>
                        </div>
                    )}
                </div>

                {/* Footer Link Box */}
                <div className="w-full max-w-md xl:max-w-lg mx-auto pt-6 border-t border-slate-200 dark:border-slate-800 shrink-0 text-center font-medium text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Don&apos;t have an account yet?{' '}
                    <Link
                        href={redirectParam ? `/signup?redirect=${encodeURIComponent(redirectParam)}` : '/signup'}
                        className="text-[#F97316] dark:text-orange-400 hover:underline font-bold"
                    >
                        Create a free account
                    </Link>
                </div>
            </div>
        </div>
    );
}
