"use client";

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { getSupabaseClient } from '@/lib/supabaseClient';
import {
  Lock, FileText, CheckCircle, Award,
  Clock, ShieldCheck, PlayCircle, BookOpen,
  Check, Star, Compass, HelpCircle, ChevronDown, ArrowRight, X, Flame, Zap
} from 'lucide-react';

const MOCK_DB: Record<string, {
  title: string;
  exam: string;
  price: number;
  originalPrice: number;
  description: string;
  features: string[];
  testCount: number;
  imageUrl: string;
  rating: number;
  ratingCount: string;
}> = {
  'mock-eng-1': {
    title: 'Shikhar JEE Main 2026 Test Series',
    exam: 'Engineering',
    price: 1399,
    originalPrice: 2999,
    description: '15 Full-Length Mock Tests strictly based on latest 2026 NTA CBT pattern with instant All India Rank and detailed solutions.',
    features: [
      '15 Full-Length Tests strictly on latest 2026 NTA pattern',
      'Real NTA CBT Interface with +4 / -1 marking scheme',
      'Instant All India Rank (AIR) & Percentile prediction',
      'Detailed step-by-step solutions for all 75 questions',
      'Unlimited re-attempts with complete validity till JEE 2026'
    ],
    testCount: 15,
    imageUrl: '/shikhar-jee.png',
    rating: 4.9,
    ratingCount: '3,800+'
  },
  'mock-eng-2': {
    title: 'Vijay IIT Advance 2026 Test Series',
    exam: 'Engineering',
    price: 1999,
    originalPrice: 3999,
    description: '35+ Advanced Multi-Concept Mock Tests for JEE Advanced aspirants. Features multi-correct, integer, and comprehension questions.',
    features: [
      '25 Full JEE Advanced Mocks with multi-pattern papers',
      '10 Official Previous Year Papers with detailed solutions',
      'Deep concept analytics & speed-accuracy breakdown',
      'Unlimited re-attempts till JEE Advanced 2026'
    ],
    testCount: 35,
    imageUrl: '/vijay-jee.png',
    rating: 4.9,
    ratingCount: '2,100+'
  },
  'mock-med-1': {
    title: 'ExamBoost NEET Shourya Test Series 2026',
    exam: 'Medical',
    price: 2999,
    originalPrice: 4999,
    description: '20 NCERT-centric Full Syllabus Mock Tests simulating the latest NEET UG 2026 pattern (720 Marks).',
    features: [
      '15 Full NEET Mock Tests (720 Marks, 200 Questions)',
      '5 Intensive High-Yield Tests on NCERT line-by-line',
      '10 Official Previous Year Papers included',
      'Detailed step-by-step text solutions for all questions'
    ],
    testCount: 20,
    imageUrl: '/shourya-neet.png',
    rating: 4.9,
    ratingCount: '4,600+'
  }
};

export default function SeriesPage() {
  const params = useParams();
  const router = useRouter();
  const seriesId = (params.id as string) || 'mock-eng-1';
  
  const [dbCourseData, setDbCourseData] = useState<{
    title: string;
    exam: string;
    price: number;
    originalPrice: number | null;
    description: string;
    features: string[];
    testCount: number;
    imageUrl: string;
    rating: number;
    ratingCount: string;
  } | null>(null);
  const [isNumericDbId] = useState(() => /^\d+$/.test(seriesId));

  const courseData = dbCourseData || MOCK_DB[seriesId] || {
    title: isNumericDbId ? 'Loading Test Series...' : 'Premium Mock Test Series',
    exam: 'Preparation',
    price: isNumericDbId ? 0 : 1299,
    originalPrice: isNumericDbId ? null : 2499,
    description: 'Full-length mock tests designed by expert educators with real exam simulation.',
    features: [
      'Full-Length Examination Mocks',
      'Detailed Step-by-Step Solutions',
      'All India Rank Prediction',
      'Unlimited Re-attempts'
    ],
    imageUrl: '',
    testCount: 0,
    rating: 4.8,
    ratingCount: '1,200+'
  };

  const [activeTab, setActiveTab] = useState<'tests' | 'syllabus'>('tests');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isClient, setIsClient] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Ensure page always starts at the top
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    if (isNumericDbId) {
      fetch('/api/test-series', { cache: 'no-store' })
        .then((r) => r.json())
        .then((json) => {
          if (!json?.success || !Array.isArray(json.products)) return;
          const match = json.products.find((p: any) => String(p.id) === seriesId);
          if (match) {
            setDbCourseData({
              title: match.title,
              exam: match.examDisplay || match.categoryDisplay || 'Competitive Exam',
              price: Number(match.sellingPrice),
              originalPrice: match.originalPrice !== null ? Number(match.originalPrice) : null,
              description: match.description || 'Official ExamBoost test series package.',
              features: match.features?.length
                ? match.features
                : [`${match.totalTests} Tests Included`, 'Instant Account Unlock on Purchase'],
              testCount: Number(match.totalTests || 0),
              imageUrl: match.thumbnailUrl || '',
              rating: 4.8,
              ratingCount: 'Verified',
            });
          }
        })
        .catch(() => {});
    }

    const checkPurchase = async () => {
      const supabase = getSupabaseClient();
      if (!supabase) return;
      const { data: auth } = await supabase.auth.getSession();
      if (auth.session) {
        setUserId(auth.session.user.id);
        const numExtracted = String(seriesId).replace(/[^0-9]/g, '');
        const numericSeriesId = numExtracted ? parseInt(numExtracted, 10) : -1;
        
        const { data: purchases } = await supabase
          .from('purchases')
          .select('id')
          .eq('user_id', auth.session.user.id)
          .eq('status', 'success')
          .in('series_id', [0, numericSeriesId]);

        if (purchases && purchases.length > 0) {
          setIsPurchased(true);
        }
      }
    };
    checkPurchase();
  }, [seriesId]);

  const initiatePayment = async () => {
    if (!userId) {
      setShowLoginModal(true);
      return;
    }
    setIsCheckoutLoading(true);
    try {
      if (!(window as any).Razorpay) {
        alert("Payment gateway failed to load. Please check your connection.");
        setIsCheckoutLoading(false);
        return;
      }

      const supabase = getSupabaseClient();
      const sessionRes = supabase ? await supabase.auth.getSession() : null;
      const accessToken = sessionRes?.data?.session?.access_token;

      const orderRes = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
        body: JSON.stringify(
          isNumericDbId
            ? { seriesId: Number(seriesId), currency: 'INR' }
            : { amount: courseData.price, courseId: seriesId }
        ),
      });
      const orderData = await orderRes.json();
      if (!orderData.success) {
        alert("Order creation failed: " + (orderData.error || "Unknown error"));
        setIsCheckoutLoading(false);
        return;
      }

      if (!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
        alert("Razorpay Key is missing in environment variables.");
        setIsCheckoutLoading(false);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "ExamBoost",
        description: courseData.title,
        order_id: orderData.order.id,
        handler: async function (response: any) {
          const verifyRes = await fetch('/api/razorpay/verify', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
            },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              userId: userId,
              seriesId: isNumericDbId ? Number(seriesId) : seriesId,
              amount: courseData.price
            })
          });
          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            alert(`Payment Successful! Your tests are now unlocked.`);
            setIsPurchased(true);
          } else {
            alert(`Payment verification failed: ${verifyData.error}`);
          }
          setIsCheckoutLoading(false);
        },
        prefill: {
          name: "Student",
          email: "student@examboost.in",
          contact: "9999999999",
        },
        theme: { color: "#ea580c" },
        modal: {
          ondismiss: function() {
            setIsCheckoutLoading(false);
          }
        }
      };

      const rzp1 = new (window as any).Razorpay(options);
      rzp1.on('payment.failed', function (response: any) {
        alert('Payment Failed: ' + response.error.description);
        setIsCheckoutLoading(false);
      });
      rzp1.open();
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Something went wrong during payment initiation.");
      setIsCheckoutLoading(false);
    }
  };

  const startTestDirectly = (testId: string) => {
    router.push(`/test/${testId}/instructions`);
  };

  const tests = Array.from({ length: courseData.testCount }).map((_, i) => {
    return {
      id: `${seriesId}-test-${i + 1}`,
      number: i + 1,
      title: `${courseData.exam} Full Mock Test ${String(i + 1).padStart(2, '0')}`,
      questions: courseData.exam === 'Medical' ? 180 : courseData.exam === 'Engineering' ? 75 : 100,
      marks: courseData.exam === 'Medical' ? 720 : courseData.exam === 'Engineering' ? 300 : 100,
      duration: '180 Mins',
      isFree: i === 0,
      isLocked: i === 0 ? false : !isPurchased
    };
  });

  const discountPercent =
    courseData.originalPrice && courseData.originalPrice > courseData.price
      ? Math.round(((courseData.originalPrice - courseData.price) / courseData.originalPrice) * 100)
      : 0;

  const isJeeAdvancedSeries = /advanced/i.test(`${courseData.title} ${courseData.exam}`);
  const isMedicalSeries = /neet|medical/i.test(`${courseData.title} ${courseData.exam}`);
  const freeDiagnosticTestId = isMedicalSeries
    ? 'mock-med-1-test-1'
    : isJeeAdvancedSeries
      ? 'mock-eng-2-test-1'
      : 'mock-eng-1-test-1';
  const freeSeriesPageHref = isMedicalSeries
    ? '/series/mock-med-1'
    : isJeeAdvancedSeries
      ? '/series/mock-eng-2'
      : '/series/mock-eng-1';
  const hasFixedTests = tests.length > 0;

  if (!isClient) return null;

  return (
    <>
      <div className="min-h-screen bg-slate-50 dark:bg-[#070B14] text-slate-900 dark:text-slate-100 font-sans pt-16 md:pt-20 lg:pt-24 pb-28 lg:pb-20 transition-colors duration-150">
        <script src="https://checkout.razorpay.com/v1/checkout.js" async />

        {/* Premium Dark Hero Banner */}
        <section className="bg-gradient-to-b from-[#080E1B] via-[#0B1325] to-[#080D1A] text-white border-b border-slate-800/80 relative overflow-hidden pt-6 pb-7 sm:py-12">
          {/* Subtle ambient lighting */}
          <div className="absolute top-0 right-0 w-80 sm:w-96 h-80 sm:h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 sm:w-96 h-80 sm:h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            {/* Top Unified Badges */}
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 text-orange-400" />
                {courseData.exam} 2026
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/80 text-slate-300 text-xs font-semibold">
                {courseData.testCount > 0 ? `${courseData.testCount} Full Mocks` : 'AI Custom & Mock Series'}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{courseData.rating}</span>
                <span className="text-amber-400/60 font-normal">({courseData.ratingCount})</span>
              </span>
            </div>

            {/* Modern Punchy Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.2] mb-2 sm:mb-3 text-white">
              {courseData.title}
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5 max-w-2xl font-normal">
              {courseData.description}
            </p>

            {/* Structured 2x2 Value Highlights Grid (Mobile First) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-5 max-w-3xl">
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                  <PlayCircle className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white leading-tight">Test 01 Free</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 leading-none">Instant access</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
                <div className="w-7 h-7 rounded-lg bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white leading-tight">Real NTA CBT</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 leading-none">+4 / -1 marking</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
                <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white leading-tight">All India Rank</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 leading-none">Live percentile</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
                <div className="w-7 h-7 rounded-lg bg-purple-500/15 text-purple-400 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white leading-tight">Re-attempts</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 leading-none">Valid till exam</div>
                </div>
              </div>
            </div>

            {/* Clear Visual Hierarchy Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 max-w-xl">
              <button
                onClick={() => startTestDirectly(tests[0] ? tests[0].id : freeDiagnosticTestId)}
                className="w-full sm:w-auto px-5 py-2.5 sm:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-950/40 flex items-center justify-center gap-2 transition-all"
              >
                <PlayCircle className="w-4 h-4 shrink-0" />
                <span>{tests[0] ? 'Start Free Mock (Test 01)' : 'Start Free Diagnostic Mock'}</span>
              </button>

              {!isPurchased && (
                <button
                  onClick={initiatePayment}
                  disabled={isCheckoutLoading}
                  className="w-full sm:w-auto px-5 py-2.5 sm:py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700/90 active:scale-[0.98] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-60 shadow-sm"
                >
                  <Lock className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span>
                    {courseData.testCount > 0
                      ? `Unlock All ${courseData.testCount} Tests`
                      : 'Unlock Full Package'}{' '}
                    • <span className="text-orange-400 font-bold">₹{courseData.price}</span>
                  </span>
                </button>
              )}
            </div>

          </div>
        </section>

        {/* Main Content Area */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
          <div className="flex flex-col lg:flex-row gap-8 items-start">

            {/* Left Column: Test List & Tabs */}
            <div className="w-full lg:w-7/12">
              
              {/* Tab Navigation */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('tests')}
                    className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      activeTab === 'tests'
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {courseData.testCount > 0 ? `All ${courseData.testCount} Mock Tests` : 'Free Trial & AI Tests'}
                  </button>

                  <button
                    onClick={() => setActiveTab('syllabus')}
                    className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      activeTab === 'syllabus'
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    Syllabus & Pattern
                  </button>
                </div>

                <span className="text-xs text-slate-500 font-medium hidden sm:inline">
                  Click any test to begin
                </span>
              </div>

              {/* TAB 1: Tests List */}
              {activeTab === 'tests' && (
                <div className="space-y-3.5 sm:space-y-4">
                  {!hasFixedTests && (
                    <div className="p-5 sm:p-6 rounded-2xl border border-emerald-500/60 bg-gradient-to-br from-emerald-50/60 via-white to-sky-50/40 dark:from-emerald-950/30 dark:via-[#0C1220] dark:to-slate-900 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-[11px] font-black uppercase tracking-wider mb-2">
                            100% Free Sample Test
                          </span>
                          <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                            Try Free {courseData.exam} Diagnostic Mock Test
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                            Experience the real NTA CBT test interface right away—or explore the full free test series catalog before unlocking this package.
                          </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                          <button
                            onClick={() => startTestDirectly(freeDiagnosticTestId)}
                            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
                          >
                            <PlayCircle className="w-4 h-4" />
                            <span>Start Free Mock</span>
                          </button>
                          <Link
                            href={freeSeriesPageHref}
                            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5"
                          >
                            <span>Open Free Series Page</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="text-xs text-slate-600 dark:text-slate-400">
                          <strong className="text-slate-900 dark:text-white">AI Custom Test Builder:</strong>{' '}
                          Generate chapter-wise Physics, Chemistry &amp; Maths tests dynamically after enrollment.
                        </div>
                        {isPurchased && (
                          <Link
                            href={`/series/${seriesId}/ai-generator`}
                            className="px-4 py-2 rounded-xl bg-[#102C63] hover:bg-[#193D82] text-white font-bold text-xs flex items-center justify-center gap-1.5 shrink-0"
                          >
                            <span>Launch AI Generator</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  )}

                  {tests.map((test) => (
                    <div
                      key={test.id}
                      className={`group p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 sm:gap-4 bg-white dark:bg-[#0C1220] ${
                        test.isFree
                          ? 'border-emerald-500/80 dark:border-emerald-500/60 bg-gradient-to-br from-emerald-50/40 via-white to-emerald-50/10 dark:from-emerald-950/25 dark:via-[#0C1220] dark:to-emerald-950/10 shadow-sm hover:shadow-md ring-1 ring-emerald-500/20'
                          : 'border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs hover:shadow-sm'
                      }`}
                    >
                      {/* Left: Test Info */}
                      <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                        {/* Test Number Badge */}
                        <div
                          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex flex-col items-center justify-center shrink-0 font-bold transition-transform ${
                            test.isFree
                              ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60'
                          }`}
                        >
                          <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider opacity-85 leading-none">TEST</span>
                          <span className="text-base sm:text-lg font-black leading-none mt-0.5">{String(test.number).padStart(2, '0')}</span>
                        </div>

                        {/* Title & Metadata */}
                        <div className="min-w-0 flex-1">
                          {/* Title + Free Badge */}
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug">
                              {test.title}
                            </h3>
                            {test.isFree && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-[10px] sm:text-[11px] font-black uppercase tracking-wider shrink-0 border border-emerald-300/60 dark:border-emerald-800/60 shadow-xs">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                100% Free Demo
                              </span>
                            )}
                          </div>

                          {/* Meta stats chips with icons (no broken/cramped wrapping) */}
                          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-medium text-[11px] sm:text-xs">
                              <HelpCircle className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                              <span>{test.questions} Questions</span>
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-medium text-[11px] sm:text-xs">
                              <Award className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                              <span>{test.marks} Marks</span>
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-medium text-[11px] sm:text-xs">
                              <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                              <span>{test.duration}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right/Bottom: Action Button */}
                      <div className="w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t border-slate-100 dark:border-slate-800/60 sm:border-0 mt-0.5 sm:mt-0">
                        {test.isFree ? (
                          <button
                            onClick={() => startTestDirectly(test.id)}
                            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] sm:hover:scale-105 active:scale-95"
                          >
                            <PlayCircle className="w-4 h-4 shrink-0" />
                            <span>Start Free Mock</span>
                          </button>
                        ) : isPurchased ? (
                          <button
                            onClick={() => startTestDirectly(test.id)}
                            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02] sm:hover:scale-105 active:scale-95"
                          >
                            <PlayCircle className="w-4 h-4 shrink-0" />
                            <span>Start Test</span>
                          </button>
                        ) : (
                          <button
                            onClick={initiatePayment}
                            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors border border-slate-200/60 dark:border-slate-700/50"
                          >
                            <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>Unlock Test</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 2: Syllabus & Pattern */}
              {activeTab === 'syllabus' && (
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#0C1220] border border-slate-200 dark:border-slate-800">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">Exam Pattern ({tests[0]?.questions || 100} Questions • {tests[0]?.marks || 100} Marks)</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">
                      Follows the official NTA CBT interface strictly with real examination timer, color-coded question palette, and instant answer submission.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold">
                      <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl text-center border border-slate-200/60 dark:border-slate-800">
                        <div className="text-slate-900 dark:text-white font-bold text-sm">Physics</div>
                        <div className="text-slate-500 mt-0.5">25 Questions • 100 Marks</div>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl text-center border border-slate-200/60 dark:border-slate-800">
                        <div className="text-slate-900 dark:text-white font-bold text-sm">Chemistry</div>
                        <div className="text-slate-500 mt-0.5">25 Questions • 100 Marks</div>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl text-center border border-slate-200/60 dark:border-slate-800">
                        <div className="text-slate-900 dark:text-white font-bold text-sm">Mathematics</div>
                        <div className="text-slate-500 mt-0.5">25 Questions • 100 Marks</div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white dark:bg-[#0C1220] border border-slate-200 dark:border-slate-800">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">Updated 2026 NCERT Syllabus</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                      All 15 mock tests strictly reflect the latest rationalized syllabus, with zero out-of-syllabus questions and 100% coverage of high-yield exam topics.
                    </p>
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Sticky Pricing & Purchase Card (Desktop) */}
            <div className="w-full lg:w-5/12 lg:sticky lg:top-28">
              <div className="rounded-2xl bg-white dark:bg-[#0C1220] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm">
                
                {/* Course Poster */}
                {courseData.imageUrl && (
                  <div className="relative h-44 sm:h-52 w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200/60 dark:border-slate-800 mb-5">
                    <img 
                      src={courseData.imageUrl} 
                      alt={courseData.title} 
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Price Display */}
                <div className="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-4 border border-slate-200 dark:border-slate-800 mb-5">
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-slate-900 dark:text-white">₹{courseData.price}</span>
                      {courseData.originalPrice && courseData.originalPrice > courseData.price && (
                        <span className="text-sm font-bold text-slate-400 line-through">₹{courseData.originalPrice}</span>
                      )}
                    </div>
                    {discountPercent > 0 && (
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 rounded-full">
                        Save {discountPercent}%
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {courseData.testCount > 0
                      ? `Full access to all ${courseData.testCount} Mock Tests with solutions`
                      : 'AI Custom Test Generation, Chapter-wise Tests & Full Mocks'}
                  </p>
                </div>

                {/* Primary CTA Buttons */}
                <div className="space-y-2.5 mb-5">
                  {isPurchased ? (
                    <div className="w-full py-3.5 px-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 font-bold text-center text-sm flex items-center justify-center gap-2">
                      <Check className="w-4 h-4" /> Enrolled • Package Unlocked
                    </div>
                  ) : (
                    <button
                      onClick={initiatePayment}
                      disabled={isCheckoutLoading}
                      className="w-full py-3.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm shadow-md shadow-orange-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-60 hover:scale-[1.01] active:scale-[0.99]"
                    >
                      {isCheckoutLoading ? (
                        <span>Processing...</span>
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          <span>
                            {courseData.testCount > 0
                              ? `Buy Now • Unlock All ${courseData.testCount} Mocks`
                              : `Buy Now • ₹${courseData.price}`}
                          </span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    onClick={() => startTestDirectly(tests[0] ? tests[0].id : freeDiagnosticTestId)}
                    className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <PlayCircle className="w-4 h-4 text-emerald-600" />
                    <span>Try Test 01 Free (No Login Needed)</span>
                  </button>
                </div>

                {/* Features List */}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
                    What You Get
                  </span>
                  <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                    {courseData.features.map((feature: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Trust Footer */}
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-slate-400" /> Razorpay Secured</span>
                  <span>Instant Access</span>
                </div>

              </div>
            </div>

          </div>

          {/* Full-width FAQ Section Below Grid (Prevents empty right-column void) */}
          <section className="mt-12 sm:mt-16 pt-10 border-t border-slate-200 dark:border-slate-800">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <span className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider">Common Questions</span>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">Frequently Asked Questions</h2>
              </div>

              <div className="space-y-3">
                {[
                  { q: "Is Test 01 really 100% free without login?", a: "Yes, you can click 'Start Free Mock' and immediately take Test 01 on the real NTA CBT interface without paying, signing up, or entering card details." },
                  { q: "How many times can I re-attempt the mock tests?", a: "You get unlimited re-attempts for all tests till your exam date. Each attempt gives you fresh analytics and rank predictions." },
                  { q: "Are solutions and answer keys provided after the test?", a: "Yes, immediately upon submitting your mock test, you receive detailed step-by-step solutions, correct answer keys, and difficulty breakdown for every question." },
                  { q: "Can I take tests on my mobile phone or tablet?", a: "Yes! ExamBoost works seamlessly on mobile phones, tablets, and laptops. However, for real exam practice, a laptop or desktop is recommended." }
                ].map((faq, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1220] p-4 sm:p-5">
                    <div className="font-bold text-slate-900 dark:text-white text-sm sm:text-base mb-1.5">{faq.q}</div>
                    <div className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">{faq.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* Mobile Sticky Bottom Bar */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#0C1220]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-3.5 sm:px-5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-2.5 shadow-lg">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-base sm:text-lg font-black text-slate-900 dark:text-white whitespace-nowrap">₹{courseData.price}</span>
              {courseData.originalPrice && courseData.originalPrice > courseData.price && (
                <span className="text-xs text-slate-400 line-through whitespace-nowrap">₹{courseData.originalPrice}</span>
              )}
            </div>
            <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 block truncate">
              {discountPercent > 0 ? `${discountPercent}% OFF • ` : ''}
              {courseData.testCount > 0 ? `${courseData.testCount} Mocks` : 'Free Mock + AI'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => startTestDirectly(tests[0] ? tests[0].id : freeDiagnosticTestId)}
              className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold whitespace-nowrap"
            >
              Start Free
            </button>

            {!isPurchased && (
              <button
                onClick={initiatePayment}
                disabled={isCheckoutLoading}
                className="px-3.5 sm:px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-colors shadow-sm whitespace-nowrap"
              >
                {isCheckoutLoading ? 'Wait...' : `Buy ₹${courseData.price}`}
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Login Modal only when trying to buy locked tests */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="absolute inset-0 cursor-pointer" onClick={() => setShowLoginModal(false)}></div>
          
          <div className="bg-white dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden relative z-10 p-6 text-center">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center mx-auto mb-3 border border-orange-200 dark:border-orange-800">
              <Lock className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Please Sign In to Enroll
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-xs mb-5">
              You need an account to buy and unlock all {courseData.testCount} tests.
            </p>

            <button
              onClick={() => router.push(`/login?redirect=/series/${seriesId}`)}
              className="w-full py-3 rounded-xl font-bold bg-orange-600 hover:bg-orange-700 text-white transition-colors text-xs flex justify-center items-center gap-1.5"
            >
              <span>Sign In / Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
