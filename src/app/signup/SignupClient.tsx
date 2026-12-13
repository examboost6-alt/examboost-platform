"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Trophy, Users, ArrowRight, ChevronLeft, Eye, EyeOff, Mail, AlertCircle, ExternalLink, CheckCircle2, RefreshCw } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getSupabaseClient } from '@/lib/supabaseClient';
import {
    STATE_OR_REGION_OPTIONS,
    findExamIntentOption,
    resolveIntentRedirect,
    type IntentGoal,
} from '@/lib/examIntent';
import ExamIntentPicker from '@/components/ExamIntentPicker';
import { motion, AnimatePresence } from 'framer-motion';

function getFriendlyAuthError(rawError: string | null | undefined): string | null {
    if (!rawError) return null;
    const lower = rawError.toLowerCase();

    if (lower.includes('user already registered') || lower.includes('already exists') || lower.includes('already registered')) {
        return 'An account with this email address already exists! Click "Login instead" to log in, or use "Forgot Password?" if you forgot your password.';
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
    const sp = new URLSearchParams(window.location.search);
    const raw = sp.get('redirect') || sp.get('next');
    if (!raw) return null;
    if (!raw.startsWith('/') || raw.startsWith('//')) return null;
    return raw;
}

export default function SignupClient() {
    const router = useRouter();
    const [redirectParam] = useState<string | null>(() => getSafeRedirectPath());
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phone, setPhone] = useState('');
    const [stateRegion, setStateRegion] = useState('');
    const [targetExam, setTargetExam] = useState<string>(() => {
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
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);
    const [resending, setResending] = useState(false);
    const [resendMessage, setResendMessage] = useState<string | null>(null);
    const [resendCooldownUntil, setResendCooldownUntil] = useState<number | null>(null);

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // Strict Name Validation
        const nameRegex = /^[A-Za-z\s]{2,40}$/;
        if (!nameRegex.test(firstName.trim()) || /asdf|qwer|zxcv/i.test(firstName)) {
            setError('Please enter a real first name (letters only, min 2 characters). E.g. Rahul');
            return;
        }
        if (lastName.trim() && !nameRegex.test(lastName.trim())) {
            setError('Please enter a real last name (letters only). E.g. Sharma');
            return;
        }

        // Strict Email Validation
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (!emailRegex.test(email.trim())) {
            setError('Please enter a valid email address (e.g. rahul.sharma@gmail.com).');
            return;
        }

        const cleanPhone = phone.replace(/\D/g, '');
        if (cleanPhone.length < 7 || cleanPhone.length > 15) {
            setError('Please enter a valid phone / WhatsApp number.');
            return;
        }
        if (!stateRegion) {
            setError('Please select your State or Region.');
            return;
        }
        if (!targetExam) {
            setError('Please select your target exam (e.g. US CPA, US CMA, CIA, EA, JEE, NEET).');
            return;
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters long for account security.');
            return;
        }

        setLoading(true);

        const computedDest = resolveIntentRedirect({
            targetExam,
            intentGoal,
            explicitRedirect: redirectParam,
        });

        try {
            const resp = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    firstName: firstName.trim(),
                    lastName: lastName.trim(),
                    email: email.trim(),
                    phone: cleanPhone,
                    state: stateRegion,
                    targetExam,
                    intentGoal,
                    password,
                    redirectDest: computedDest,
                }),
            });
            const json = await resp.json().catch(() => ({}));
            setLoading(false);

            if (!resp.ok || !json?.success) {
                setError(getFriendlyAuthError(json?.error) || 'Failed to create account. Please try again.');
                return;
            }

            setSuccess(true);
        } catch {
            setLoading(false);
            setError('Network error while creating your account. Please try again.');
        }
    };

    const onResendEmail = async () => {
        setError(null);
        setResendMessage(null);

        const now = Date.now();
        if (resendCooldownUntil && now < resendCooldownUntil) {
            const remainingSeconds = Math.ceil((resendCooldownUntil - now) / 1000);
            setError(`Please wait ${remainingSeconds}s before requesting another email.`);
            return;
        }

        setResending(true);
        try {
            const computedDest = resolveIntentRedirect({
                targetExam,
                intentGoal,
                explicitRedirect: redirectParam,
            });
            const resp = await fetch('/api/auth/resend-confirmation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: email.trim(),
                    redirectDest: computedDest,
                }),
            });
            const json = await resp.json().catch(() => ({}));
            setResending(false);

            if (!resp.ok || !json?.success) {
                setError(getFriendlyAuthError(json?.error) || 'Could not resend verification link.');
                return;
            }

            setResendCooldownUntil(Date.now() + 60_000);
            setResendMessage(`✓ Fresh verification email sent to ${email.trim()}. Please check your Gmail / Inbox now!`);
        } catch {
            setResending(false);
            setError('Network error while resending verification email.');
        }
    };

    return (
        <div className="w-full min-h-[100dvh] bg-white dark:bg-[#060D1A] flex flex-col lg:flex-row font-sans overflow-x-clip">
            
            {/* Left Form Area - Ultra Clean Senior Developer Layout */}
            <div className="w-full lg:w-1/2 xl:w-[46%] min-h-[100dvh] flex flex-col justify-between p-5 sm:p-8 lg:p-8 xl:p-12 bg-white dark:bg-[#0B1120] relative z-10 order-2 lg:order-1">
                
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
                    <AnimatePresence mode="wait">
                        {!success ? (
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, x: -15 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.3 }}
                                className="w-full"
                            >
                                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">Create Account</h1>
                                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium mb-6 sm:mb-8">Start your exam preparation journey with ExamBoost today.</p>

                                <form className="space-y-4 sm:space-y-5" onSubmit={onSubmit}>
                                    <AnimatePresence mode="popLayout">
                                        {error && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                                transition={{ duration: 0.2 }}
                                                className="rounded-2xl border border-red-200/80 dark:border-red-500/30 bg-red-50/90 dark:bg-red-500/10 p-4 flex gap-3 items-start shadow-sm mb-2"
                                            >
                                                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                                                <div className="text-xs sm:text-sm font-medium text-red-800 dark:text-red-200 leading-snug">
                                                    {error}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">First Name <span className="text-red-500">*</span></label>
                                            <input
                                                type="text"
                                                placeholder="Rahul"
                                                required
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value)}
                                                className="w-full px-4 py-3 sm:px-5 sm:py-3.5 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/20 rounded-xl outline-none transition-all text-sm sm:text-base text-slate-900 dark:text-white font-medium placeholder:text-slate-400 shadow-sm"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">Last Name</label>
                                            <input
                                                type="text"
                                                placeholder="Sharma"
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                                className="w-full px-4 py-3 sm:px-5 sm:py-3.5 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/20 rounded-xl outline-none transition-all text-sm sm:text-base text-slate-900 dark:text-white font-medium placeholder:text-slate-400 shadow-sm"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">Email Address <span className="text-red-500">*</span></label>
                                        <input
                                            type="email"
                                            placeholder="rahul.sharma@gmail.com"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full px-4 py-3 sm:px-5 sm:py-3.5 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/20 rounded-xl outline-none transition-all text-sm sm:text-base text-slate-900 dark:text-white font-medium placeholder:text-slate-400 shadow-sm"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">Phone / WhatsApp <span className="text-red-500">*</span></label>
                                            <input
                                                type="tel"
                                                placeholder="9876543210"
                                                required
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value.replace(/[^\d+\s-]/g, ''))}
                                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/20 rounded-xl outline-none transition-all text-sm text-slate-900 dark:text-white font-medium placeholder:text-slate-400 shadow-sm"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">State / Region <span className="text-red-500">*</span></label>
                                            <select
                                                required
                                                value={stateRegion}
                                                onChange={(e) => setStateRegion(e.target.value)}
                                                className="w-full px-3.5 py-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/20 rounded-xl outline-none transition-all text-sm text-slate-900 dark:text-white font-medium shadow-sm"
                                            >
                                                <option value="">Select state / region...</option>
                                                {STATE_OR_REGION_OPTIONS.map((st) => (
                                                    <option key={st} value={st}>{st}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <ExamIntentPicker
                                        selectedExam={targetExam}
                                        onSelectExam={setTargetExam}
                                        intentGoal={intentGoal}
                                        onSelectIntentGoal={setIntentGoal}
                                        allowAutoSaved={false}
                                        requiredExam={true}
                                        intentLabel="Your Intent After Signup"
                                    />

                                    <div className="space-y-1.5">
                                        <label className="block text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">Create Password <span className="text-red-500">*</span></label>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                placeholder="••••••••"
                                                required
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="w-full px-4 py-3 sm:px-5 sm:py-3.5 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/20 rounded-xl outline-none transition-all text-sm sm:text-base text-slate-900 dark:text-white font-medium placeholder:text-slate-400 pr-12 shadow-sm"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors focus:outline-none p-1.5"
                                            >
                                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                            </button>
                                        </div>
                                        <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Must be at least 8 characters long.</p>
                                    </div>

                                    <div className="flex items-start gap-2.5 py-1">
                                        <input type="checkbox" id="terms" required className="w-4 h-4 mt-0.5 rounded border-slate-300 text-orange-600 focus:ring-orange-500 dark:bg-slate-900 dark:border-slate-700 shrink-0" />
                                        <label htmlFor="terms" className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 select-none cursor-pointer">
                                            I agree to the <Link href="/terms" target="_blank" className="font-bold text-[#F97316] dark:text-orange-400 hover:underline">Terms &amp; Conditions</Link> and <Link href="/privacy-policy" target="_blank" className="font-bold text-[#F97316] dark:text-orange-400 hover:underline">Privacy Policy</Link>.
                                        </label>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all shadow-[0_5px_20px_rgba(249,115,22,0.3)] hover:shadow-[0_8px_25px_rgba(249,115,22,0.4)] flex items-center justify-center gap-2 transform hover:-translate-y-0.5 mt-2"
                                    >
                                        {loading ? 'Creating account...' : 'Create Free Account'} <ArrowRight className="w-5 h-5" />
                                    </button>
                                </form>
                            </motion.div>
                        ) : (
                            /* Senior Developer Clean Verification Screen (No AI-template clutter!) */
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="w-full py-2 max-w-md mx-auto text-left"
                            >
                                {/* Status Badge */}
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold mb-4">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Account Created • 1 Step Remaining
                                </div>

                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
                                    Activate your account
                                </h2>
                                <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
                                    We&apos;ve sent an activation link from{' '}
                                    <span className="font-semibold text-slate-800 dark:text-slate-200">noreply@examboost.in</span> to:
                                </p>

                                {/* Highlighted Email Pill */}
                                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-5">
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-500/15 text-[#F97316] dark:text-orange-400 flex items-center justify-center shrink-0">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <span className="font-bold text-sm text-slate-900 dark:text-white truncate">{email}</span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => { setSuccess(false); setError(null); }}
                                        className="text-xs font-bold text-[#F97316] dark:text-orange-400 hover:underline shrink-0"
                                    >
                                        Change
                                    </button>
                                </div>

                                {/* 3-Step Visual Guide */}
                                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 mb-5 space-y-3 shadow-sm">
                                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                        How to activate in 10 seconds
                                    </p>
                                    <div className="flex items-start gap-3">
                                        <span className="w-5 h-5 rounded-full bg-orange-500 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">1</span>
                                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                                            Open your email inbox (<span className="font-semibold">Gmail / Outlook</span>)
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-5 h-5 rounded-full bg-orange-500 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">2</span>
                                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                                            Open the email titled <span className="font-semibold">&ldquo;Verify your ExamBoost account&rdquo;</span>
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-5 h-5 rounded-full bg-orange-500 text-white text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5">3</span>
                                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                                            Click <span className="font-semibold text-[#F97316] dark:text-orange-400">&ldquo;Verify Email&rdquo;</span> — you&apos;ll be signed in automatically
                                        </p>
                                    </div>
                                </div>

                                {/* Primary Action */}
                                <a
                                    href="https://mail.google.com"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-full bg-[#F97316] hover:bg-[#EA580C] text-white py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all shadow-md flex items-center justify-center gap-2 mb-3"
                                >
                                    Open Gmail Inbox <ExternalLink className="w-4 h-4" />
                                </a>

                                {/* Secondary Resend Button */}
                                <button
                                    type="button"
                                    onClick={onResendEmail}
                                    disabled={resending || (resendCooldownUntil ? Date.now() < resendCooldownUntil : false)}
                                    className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
                                    {resending ? 'Sending new link...' : 'Didn’t get the email? Resend link'}
                                </button>

                                {resendMessage && (
                                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 text-center mt-3">
                                        {resendMessage}
                                    </p>
                                )}

                                <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center mt-4 leading-relaxed">
                                    Tip: If you don&apos;t see it in Primary, check your <span className="font-semibold">Spam</span> or <span className="font-semibold">Promotions</span> tab.
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Footer Link Box */}
                <div className="w-full max-w-md xl:max-w-lg mx-auto pt-6 border-t border-slate-200 dark:border-slate-800 shrink-0 text-center font-medium text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    Already have an account?{' '}
                    <Link
                        href={redirectParam ? `/login?redirect=${encodeURIComponent(redirectParam)}` : '/login'}
                        className="text-[#F97316] dark:text-orange-400 hover:underline font-bold"
                    >
                        Login instead
                    </Link>
                </div>
            </div>

            {/* Right Side Full-Bleed Banner */}
            <div className="hidden lg:flex flex-col justify-between w-1/2 xl:w-[54%] min-h-[100dvh] bg-slate-900 dark:bg-[#080D1A] text-white p-8 xl:p-12 2xl:p-14 relative overflow-hidden border-l border-slate-800/80 shrink-0 order-1 lg:order-2">
                {/* Soft Gradient Lighting */}
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

                {/* Top Logo */}
                <div className="relative z-10 shrink-0 flex justify-end pt-2">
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
                        <Sparkles className="w-4 h-4 text-orange-400" /> Free Registration
                    </motion.div>

                    <motion.h2 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                        className="text-3xl xl:text-[2.65rem] 2xl:text-5xl font-black font-serif text-white leading-[1.15] mb-4 xl:mb-6 tracking-tight"
                    >
                        Join 50 Lakh+ Students <br />
                        <span className="text-[#F97316] inline-block mt-1">Cracking Exams Daily.</span>
                    </motion.h2>

                    <motion.p 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        className="text-slate-300 font-medium text-sm xl:text-base 2xl:text-lg leading-relaxed mb-6 xl:mb-8 max-w-lg"
                    >
                        Get absolute access to India's most powerful test series platform. Your target rank is just one free sign-up away.
                    </motion.p>

                    <div className="space-y-3 xl:space-y-4">
                        {[
                            { icon: <Sparkles className="w-5 h-5" />, title: '100% Free Mock Tests', desc: 'Experience actual exam standard full-length test series at zero cost.' },
                            { icon: <Trophy className="w-5 h-5" />, title: 'Real Time AIR Ranking', desc: 'Know your exact national standing among lakhs of serious aspirants.' },
                            { icon: <Users className="w-5 h-5" />, title: 'Topper & Expert Community', desc: 'Direct guidance from top rankers and experienced faculty.' },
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

                {/* Bottom Testimonial */}
                <div className="relative z-10 shrink-0 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span className="font-semibold">© 2026 ExamBoost Inc. All rights reserved.</span>
                    <span className="font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer">Privacy & Terms</span>
                </div>
            </div>
        </div>
    );
}
