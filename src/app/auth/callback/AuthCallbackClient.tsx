"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseClient } from '@/lib/supabaseClient';
import { resolveIntentRedirect } from '@/lib/examIntent';

export default function AuthCallbackClient() {
    const router = useRouter();
    const [message, setMessage] = useState('Completing sign in...');

    useEffect(() => {
        const run = async () => {
            const supabase = getSupabaseClient();
            if (!supabase) {
                setMessage('Auth is not configured.');
                return;
            }

            try {
                const url = new URL(window.location.href);
                const tokenHash = url.searchParams.get('token_hash');
                const tokenType = url.searchParams.get('type') || 'signup';
                const code = url.searchParams.get('code');

                if (tokenHash) {
                    const { error } = await supabase.auth.verifyOtp({
                        token_hash: tokenHash,
                        type: tokenType as any,
                    });
                    if (error) {
                        setMessage(error.message || 'Verification link expired or invalid. Please request a new link.');
                        return;
                    }
                } else if (code) {
                    const { error } = await supabase.auth.exchangeCodeForSession(code);
                    if (error) {
                        setMessage(error.message);
                        return;
                    }
                } else {
                    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
                    const access_token = hashParams.get('access_token');
                    const refresh_token = hashParams.get('refresh_token');

                    if (access_token && refresh_token) {
                        const { error } = await supabase.auth.setSession({ access_token, refresh_token });
                        if (error) {
                            setMessage(error.message);
                            return;
                        }
                    }
                }

                const { data } = await supabase.auth.getSession();
                if (!data.session) {
                    setMessage('Unable to sign you in. Please log in again.');
                    setTimeout(() => router.replace('/login'), 500);
                    return;
                }

                const userId = data.session.user?.id;
                if (!userId) {
                    router.replace('/onboarding');
                    return;
                }

                const { data: profileData } = await supabase
                    .from('profiles')
                    .select('full_name, phone, state, target_exam, admission_completed, role')
                    .eq('id', userId)
                    .maybeSingle();

                const meta: any = data.session.user?.user_metadata || {};
                const fullName = String((profileData as any)?.full_name || meta.full_name || `${meta.first_name || ''} ${meta.last_name || ''}`.trim() || '').trim();
                const phone = String((profileData as any)?.phone || meta.phone || '').trim();
                const state = String((profileData as any)?.state || meta.state || '').trim();
                const targetExam = String((profileData as any)?.target_exam || meta.target_exam || '').trim();
                const intentGoal = String(meta.intent_goal || 'explore_series');

                // Sync signup metadata into profiles if profile is missing it
                if (data.session.access_token && (fullName || phone || state || targetExam)) {
                    try {
                        await fetch('/api/student/profile', {
                            method: 'PATCH',
                            headers: {
                                'Content-Type': 'application/json',
                                Authorization: `Bearer ${data.session.access_token}`,
                            },
                            body: JSON.stringify({
                                ...(fullName ? { fullName } : {}),
                                ...(phone ? { phone } : {}),
                                ...(state ? { state } : {}),
                                ...(targetExam ? { targetExam } : {}),
                                ...(fullName && phone && targetExam ? { admissionCompleted: true } : {}),
                            }),
                        });
                    } catch {
                        // ignore non-blocking sync failure
                    }
                }

                const rawRedirect = url.searchParams.get('redirect');
                const safeRedirect =
                    rawRedirect && rawRedirect.startsWith('/') && !rawRedirect.startsWith('//')
                        ? rawRedirect
                        : null;

                if (safeRedirect) {
                    router.replace(safeRedirect);
                    return;
                }

                const role = (profileData as any)?.role;
                const userEmail = data.session.user?.email?.toLowerCase();
                const isAdminUser = role === 'admin' || Boolean(userEmail && ['harshbudhauliya892@gmail.com', 'pokicrazyyz@gmail.com'].includes(userEmail));

                if (isAdminUser) {
                    router.replace('/admin');
                    return;
                }

                const admissionCompleted = Boolean((profileData as any)?.admission_completed) || Boolean(fullName && phone && targetExam);
                if (!admissionCompleted) {
                    router.replace('/onboarding');
                    return;
                }

                router.replace(resolveIntentRedirect({ targetExam, intentGoal }));
            } catch {
                setMessage('Something went wrong. Please try again.');
            }
        };

        run();
    }, [router]);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#020617] flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white dark:bg-[#0f172a] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-10 text-center">
                <div className="text-lg font-black text-slate-900 dark:text-white">{message}</div>
                <div className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-400">Please wait a moment.</div>
            </div>
        </div>
    );
}
