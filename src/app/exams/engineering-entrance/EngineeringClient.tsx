"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Cpu,
  FileCheck2,
  Layers,
  Lock,
  PlayCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabaseClient";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import CheckoutModals, { type CheckoutFlowState } from "../components/CheckoutModals";
import {
  AiTestBuilderMockup,
  JeeClosingIllustration,
  JeeHeroBooksCapScene,
  JeeMainPreviewCard,
} from "./components/JeeMarketplaceVisuals";

interface EngineeringClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError?: string | null;
}

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

interface PlanComparisonRow {
  feature: string;
  premium: string | boolean;
  elite: string | boolean;
}

const PLAN_COMPARISON_ROWS: PlanComparisonRow[] = [
  { feature: "Chapter-wise Tests", premium: true, elite: true },
  { feature: "Full-Length Mock Tests", premium: true, elite: true },
  { feature: "AI-Powered Practice", premium: true, elite: true },
  {
    feature: "Custom Test Creation",
    premium: "Standard Customization",
    elite: "Advanced Custom Test Builder",
  },
  {
    feature: "Chapter Selection",
    premium: "Standard Chapter Sets",
    elite: "Flexible Multi-Chapter Selection",
  },
  {
    feature: "Difficulty Selection",
    premium: "Standard Level Presets",
    elite: "Difficulty-based Customization",
  },
  {
    feature: "Performance Analytics",
    premium: "Score & Accuracy Breakdown",
    elite: "Detailed Performance Analytics",
  },
  {
    feature: "Test Validity",
    premium: "Managed in Student Dashboard",
    elite: "Managed in Student Dashboard",
  },
];

const AI_STEPS = [
  {
    step: "Step 1",
    title: "Choose your exam.",
    desc: "Select your purchased JEE Main or JEE Advanced series from the Student Dashboard.",
  },
  {
    step: "Step 2",
    title: "Select chapters or topics.",
    desc: "Pick Physics, Chemistry, or Mathematics chapters across Class 11th, Class 12th, or Mixed Mode.",
  },
  {
    step: "Step 3",
    title: "Choose difficulty and test preferences.",
    desc: "Select Easy, Moderate, Advanced Hard, or Mixed difficulty and set question count from 10 to 100.",
  },
  {
    step: "Step 4",
    title: "Generate your customized test.",
    desc: "Compile an instant CBT practice test straight from the verified NCERT question bank.",
  },
  {
    step: "Step 5",
    title: "Attempt and review your performance.",
    desc: "Take your test in an exam-like interface and review detailed accuracy and topic analytics.",
  },
];

const BENEFITS = [
  {
    title: "AI-Powered Practice",
    description:
      "Create targeted JEE practice tests tailored to your chosen chapters, class level, and question count without waiting for scheduled batches.",
    icon: Cpu,
  },
  {
    title: "Flexible Chapter-wise Tests",
    description:
      "Target weak areas in Physics, Chemistry, and Mathematics by selecting specific NCERT chapters or combining Class 11th and 12th topics.",
    icon: Layers,
  },
  {
    title: "Full-Length Mock Exams",
    description:
      "Practice under full-length test conditions with real timer discipline and section navigation so exam day feels familiar.",
    icon: FileCheck2,
  },
  {
    title: "Performance Insights",
    description:
      "Track speed, accuracy, subject balance, and chapter readiness inside your dashboard after every completed attempt.",
    icon: BarChart3,
  },
];

const FAQS = [
  {
    q: "What is included in JEE Main Premium?",
    a: "JEE Main Premium gives you structured access to chapter-wise tests, full-length mock tests, AI-powered practice, standard test customization, and exam-oriented JEE Main questions directly inside your Student Dashboard.",
  },
  {
    q: "What is the difference between Premium and Elite?",
    a: "Both plans include chapter-wise tests, full-length mock tests, and AI-powered practice. Elite adds advanced custom test creation, flexible multi-chapter selection, difficulty-based customization, and detailed performance analytics.",
  },
  {
    q: "What is included in JEE Advanced?",
    a: "JEE Advanced plans (Premium and Elite) focus on advanced-level questions, chapter-wise advanced tests, full-length examination simulations, AI-powered custom tests, and performance analysis.",
  },
  {
    q: "Can I create customized chapter-wise tests?",
    a: "Yes. Inside the ExamBoost AI Test Generator, you can select Physics, Chemistry, or Mathematics, filter by Class 11th, Class 12th, or Mixed Grade Mode, choose specific chapters, set difficulty, and pick between 10 and 100 questions.",
  },
  {
    q: "Are full-length mock tests included?",
    a: "Yes. All four plans (JEE Main Premium, JEE Main Elite, JEE Advanced Premium, and JEE Advanced Elite) include full-length mock exam practice along with chapter-wise tests.",
  },
  {
    q: "How long can I access my test series?",
    a: "Your purchased package status and access details remain visible inside your Student Dashboard under My Purchases and My Test Series once payment is verified.",
  },
  {
    q: "How do I purchase a test series?",
    a: "Click Buy Now on your chosen Premium or Elite card. If you are not signed in, you will be redirected to login and brought right back to checkout. Orders are verified server-side through Razorpay before unlocking access.",
  },
  {
    q: "How do I access my purchased tests?",
    a: "Immediately after Razorpay payment verification succeeds, click Open Dashboard or visit /dashboard to launch full-length mock exams or open the AI Custom Test Generator.",
  },
];

export default function EngineeringClient({
  initialProducts,
  initialError = null,
}: EngineeringClientProps) {
  const router = useRouter();
  const [products, setProducts] = useState<CatalogSeriesProduct[]>(initialProducts);
  const [catalogError, setCatalogError] = useState<string | null>(initialError);
  const [ownedSeriesIds, setOwnedSeriesIds] = useState<number[]>([]);
  const [hasAllAccess, setHasAllAccess] = useState<boolean>(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [detailProduct, setDetailProduct] = useState<CatalogSeriesProduct | null>(null);
  const [checkoutState, setCheckoutState] = useState<CheckoutFlowState>({ stage: "idle" });
  const [userSession, setUserSession] = useState<{
    userId: string;
    email: string;
    name: string;
    accessToken: string;
  } | null>(null);

  const loadStudentPurchases = useCallback(async (accessToken: string) => {
    try {
      const res = await fetch("/api/student/purchases", {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      });
      if (!res.ok) return;
      const json = await res.json();
      if (json.success) {
        setOwnedSeriesIds(json.ownedSeriesIds || []);
        setHasAllAccess(Boolean(json.hasAllAccess));
      }
    } catch {
      // Non-blocking ownership sync
    }
  }, []);

  // Fallback refresh if initialProducts is empty
  useEffect(() => {
    if (initialProducts.length > 0) return;
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/test-series", { cache: "no-store" });
        const json = await res.json();
        if (!active) return;
        if (!res.ok || !json.success) {
          throw new Error(json.error || "Unable to load JEE test series.");
        }
        const filtered = (json.products || []).filter((p: CatalogSeriesProduct) =>
          /jee\s*(main|advanced)/i.test(p.title)
        );
        setProducts(filtered);
        setCatalogError(null);
      } catch (err: any) {
        if (active) {
          setCatalogError(err?.message || "Could not load JEE packages.");
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [initialProducts.length]);

  // Sync Supabase auth session
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    const syncSession = async () => {
      const { data } = await supabase.auth.getSession();
      const s = data?.session;
      if (s?.user && s.access_token) {
        setUserSession({
          userId: s.user.id,
          email: s.user.email || "",
          name:
            s.user.user_metadata?.full_name ||
            s.user.user_metadata?.first_name ||
            "Student",
          accessToken: s.access_token,
        });
        loadStudentPurchases(s.access_token);
      } else {
        setUserSession(null);
        setOwnedSeriesIds([]);
        setHasAllAccess(false);
      }
    };

    syncSession();
    const { data: sub } = supabase.auth.onAuthStateChange((_evt: unknown, session: any) => {
      if (session?.user && session?.access_token) {
        setUserSession({
          userId: session.user.id,
          email: session.user.email || "",
          name:
            session.user.user_metadata?.full_name ||
            session.user.user_metadata?.first_name ||
            "Student",
          accessToken: session.access_token,
        });
        loadStudentPurchases(session.access_token);
      } else {
        setUserSession(null);
        setOwnedSeriesIds([]);
        setHasAllAccess(false);
      }
    });

    return () => sub?.subscription?.unsubscribe();
  }, [loadStudentPurchases]);

  // Handle ?buy= or ?series= query return after login
  useEffect(() => {
    if (typeof window === "undefined" || products.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    const buyParam = params.get("buy");
    const seriesParam = params.get("series");

    if (seriesParam) {
      const match = products.find((p) => String(p.id) === seriesParam);
      if (match) setDetailProduct(match);
    }

    if (buyParam && userSession) {
      const match = products.find((p) => String(p.id) === buyParam);
      if (match) {
        const owned = hasAllAccess || ownedSeriesIds.includes(match.id);
        setCheckoutState(
          owned
            ? { stage: "already_purchased", product: match }
            : { stage: "summary", product: match, userEmail: userSession.email }
        );
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.delete("buy");
        window.history.replaceState({}, "", nextUrl.toString());
      }
    }
  }, [products, userSession, hasAllAccess, ownedSeriesIds]);

  const jeeMainPremium = useMemo(
    () => products.find((p) => /^jee\s*main\s*premium$/i.test(p.title.trim())) || null,
    [products]
  );
  const jeeMainElite = useMemo(
    () => products.find((p) => /^jee\s*main\s*elite$/i.test(p.title.trim())) || null,
    [products]
  );
  const jeeAdvPremium = useMemo(
    () => products.find((p) => /^jee\s*advanced\s*premium$/i.test(p.title.trim())) || null,
    [products]
  );
  const jeeAdvElite = useMemo(
    () => products.find((p) => /^jee\s*advanced\s*elite$/i.test(p.title.trim())) || null,
    [products]
  );

  const isOwned = (productId: number) => hasAllAccess || ownedSeriesIds.includes(productId);

  const handleBuyNow = async (product: CatalogSeriesProduct | null) => {
    if (!product) return;
    if (!Number.isFinite(product.sellingPrice) || product.sellingPrice <= 0) {
      setCheckoutState({
        stage: "error",
        product,
        code: "INVALID_PRICE",
        message: "This package does not currently have a valid price configured.",
      });
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setCheckoutState({
        stage: "error",
        product,
        code: "AUTH_UNAVAILABLE",
        message: "Authentication service is unavailable. Please refresh the page.",
      });
      return;
    }

    const { data: sessionRes } = await supabase.auth.getSession();
    const session = sessionRes?.session;

    if (!session?.user || !session?.access_token) {
      const redirectTarget = `/exams/engineering-entrance?buy=${product.id}`;
      router.push(`/login?redirect=${encodeURIComponent(redirectTarget)}`);
      return;
    }

    if (isOwned(product.id)) {
      setCheckoutState({ stage: "already_purchased", product });
      return;
    }

    setCheckoutState({
      stage: "summary",
      product,
      userEmail: session.user.email || userSession?.email || "",
    });
  };

  const executeRazorpayCheckout = async (product: CatalogSeriesProduct) => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    const { data: sessionRes } = await supabase.auth.getSession();
    const session = sessionRes?.session;
    if (!session?.user || !session?.access_token) {
      router.push(
        `/login?redirect=${encodeURIComponent(`/exams/engineering-entrance?buy=${product.id}`)}`
      );
      return;
    }

    setCheckoutState({ stage: "creating_order", product });

    try {
      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ seriesId: product.id, currency: "INR" }),
      });

      const orderJson = await orderRes.json();

      if (orderRes.status === 401) {
        router.push(
          `/login?redirect=${encodeURIComponent(`/exams/engineering-entrance?buy=${product.id}`)}`
        );
        return;
      }

      if (orderRes.status === 409 || orderJson?.code === "ALREADY_PURCHASED") {
        await loadStudentPurchases(session.access_token);
        setCheckoutState({ stage: "already_purchased", product });
        return;
      }

      if (!orderRes.ok || !orderJson?.success || !orderJson?.order) {
        setCheckoutState({
          stage: "error",
          product,
          code: orderJson?.code || "ORDER_CREATION_FAILED",
          message: orderJson?.error || "Could not create payment order.",
        });
        return;
      }

      const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        setCheckoutState({
          stage: "error",
          product,
          code: "GATEWAY_UNCONFIGURED",
          message:
            "Razorpay checkout key (NEXT_PUBLIC_RAZORPAY_KEY_ID) is not configured in this environment.",
        });
        return;
      }

      if (typeof window === "undefined" || !(window as any).Razorpay) {
        setCheckoutState({
          stage: "error",
          product,
          code: "GATEWAY_SCRIPT_UNAVAILABLE",
          message:
            "Razorpay payment script could not load. Please check your connection and disable script blockers.",
        });
        return;
      }

      const authoritativePrice = Number(orderJson.product?.priceInr ?? product.sellingPrice);
      setCheckoutState({ stage: "gateway_open", product });

      const rzp = new (window as any).Razorpay({
        key: razorpayKey,
        amount: orderJson.order.amount,
        currency: orderJson.order.currency,
        name: "ExamBoost",
        description: product.title,
        order_id: orderJson.order.id,
        prefill: {
          name:
            session.user.user_metadata?.full_name ||
            session.user.user_metadata?.first_name ||
            "Student",
          email: session.user.email || "",
        },
        theme: { color: "#FF6B16" },
        modal: {
          ondismiss: () => {
            setCheckoutState({
              stage: "error",
              product,
              code: "PAYMENT_CANCELLED",
              message:
                "You closed the checkout popup before finishing the payment. No charge was confirmed.",
            });
          },
        },
        handler: async (response: any) => {
          setCheckoutState({ stage: "verifying", product });
          try {
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`,
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                userId: session.user.id,
                seriesId: product.id,
                amount: authoritativePrice,
              }),
            });

            const verifyJson = await verifyRes.json();

            if (verifyRes.status === 202 || verifyJson?.pending) {
              setCheckoutState({
                stage: "pending",
                product,
                message:
                  verifyJson?.error ||
                  "Payment is awaiting confirmation from your bank. Access unlocks automatically once confirmed.",
              });
              return;
            }

            if (!verifyRes.ok || !verifyJson?.success) {
              setCheckoutState({
                stage: "error",
                product,
                code: verifyJson?.code || "VERIFICATION_FAILED",
                message:
                  verifyJson?.error ||
                  "Server-side payment verification failed. Please contact billing@examboost.com with your payment ID.",
              });
              return;
            }

            await loadStudentPurchases(session.access_token);
            setCheckoutState({
              stage: "success",
              product,
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              amountPaid: authoritativePrice,
              alreadyVerified: Boolean(verifyJson.alreadyVerified),
            });
          } catch {
            setCheckoutState({
              stage: "error",
              product,
              code: "NETWORK_ERROR",
              message:
                "Network error during payment verification. Check My Purchases in your dashboard before retrying.",
            });
          }
        },
      });

      rzp.on("payment.failed", (resp: any) => {
        setCheckoutState({
          stage: "error",
          product,
          code: resp?.error?.code || "PAYMENT_FAILED",
          message:
            resp?.error?.description ||
            "Your payment could not be completed. No amount was confirmed.",
        });
      });

      rzp.open();
    } catch {
      setCheckoutState({
        stage: "error",
        product,
        code: "NETWORK_ERROR",
        message: "Network error while initiating checkout. Please try again.",
      });
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const renderPlanCard = ({
    product,
    fallbackName,
    tier,
    variant,
    positioning,
    fallbackFeatures,
  }: {
    product: CatalogSeriesProduct | null;
    fallbackName: string;
    tier: "Premium" | "Elite";
    variant: "main-premium" | "main-elite" | "adv-premium" | "adv-elite";
    positioning: string;
    fallbackFeatures: string[];
  }) => {
    const isDarkNavy = variant === "main-elite";
    const isRoyalAccent = variant === "adv-elite";
    const features = product?.features?.length ? product.features : fallbackFeatures;
    const owned = product ? isOwned(product.id) : false;

    return (
      <div
        className={`relative flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7 transition-all duration-200 ${
          isDarkNavy
            ? "border border-[#1E448D] bg-[#102C63] text-white shadow-[0_22px_50px_-18px_rgba(16,44,99,0.45)]"
            : isRoyalAccent
            ? "border-2 border-[#102C63] bg-[#FFFFFF] text-[#102C63] shadow-[0_22px_50px_-18px_rgba(16,44,99,0.2)]"
            : "border border-[#CFE2F9] bg-[#FFFFFF] text-[#102C63] shadow-[0_18px_40px_-20px_rgba(16,44,99,0.16)] hover:border-[#8BB6EE]"
        }`}
      >
        <div>
          {/* Top badge row */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${
                isDarkNavy
                  ? "bg-[#1C428A] text-[#EAF4FF]"
                  : isRoyalAccent
                  ? "bg-[#102C63] text-white"
                  : "bg-[#EAF4FF] text-[#102C63]"
              }`}
            >
              {tier} Plan
            </span>

            {owned && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Enrolled
              </span>
            )}
          </div>

          <h3
            className={`mt-4 text-xl font-extrabold tracking-tight ${
              isDarkNavy ? "text-white" : "text-[#102C63]"
            }`}
          >
            {product?.title || fallbackName}
          </h3>

          <p
            className={`mt-2 text-sm leading-relaxed ${
              isDarkNavy ? "text-[#C6DAF7]" : "text-[#4A5E7C]"
            }`}
          >
            {positioning}
          </p>

          {/* Price Block — Strictly live database sellingPrice with NO fake discount or original price */}
          <div
            className={`mt-6 border-y py-4 ${
              isDarkNavy ? "border-[#1F458E]" : "border-[#EAF4FF]"
            }`}
          >
            {product ? (
              <div className="flex items-baseline gap-2">
                <span
                  className={`text-4xl font-black tracking-tight ${
                    isDarkNavy ? "text-white" : "text-[#102C63]"
                  }`}
                >
                  {formatINR(product.sellingPrice)}
                </span>
                <span
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    isDarkNavy ? "text-[#A7C5F0]" : "text-[#5B6E8C]"
                  }`}
                >
                  Launch Price
                </span>
              </div>
            ) : (
              <p className="text-sm font-bold text-amber-600">
                Currently unavailable in catalog
              </p>
            )}
          </div>

          {/* Features */}
          <ul className="mt-5 space-y-3">
            {features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-sm">
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    isDarkNavy
                      ? "bg-[#FF6B16] text-white"
                      : isRoyalAccent
                      ? "bg-[#102C63] text-white"
                      : "bg-[#EAF4FF] text-[#102C63]"
                  }`}
                >
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
                <span className={isDarkNavy ? "text-[#EAF4FF]" : "text-[#293D5E]"}>
                  {feat}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col gap-2.5">
          {owned ? (
            <Link
              href="/dashboard?tab=test-series"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
            >
              Open in Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <button
              type="button"
              disabled={!product}
              onClick={() => handleBuyNow(product)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B16] px-5 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,107,22,0.65)] transition-all hover:bg-[#EA5A08] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Buy Now
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {product ? (
            <Link
              href={`/series/${product.id}`}
              className={`inline-flex w-full items-center justify-center rounded-xl border px-5 py-2.5 text-sm font-bold transition-colors ${
                isDarkNavy
                  ? "border-[#2D57A5] bg-transparent text-[#EAF4FF] hover:bg-[#193B7D]"
                  : "border-[#CFE2F9] bg-[#F8FBFF] text-[#102C63] hover:bg-[#EAF4FF]"
              }`}
            >
              View Details
            </Link>
          ) : (
            <Link
              href="/series/mock-eng-1"
              className={`inline-flex w-full items-center justify-center rounded-xl border px-5 py-2.5 text-sm font-bold transition-colors ${
                isDarkNavy
                  ? "border-[#2D57A5] bg-transparent text-[#EAF4FF] hover:bg-[#193B7D]"
                  : "border-[#CFE2F9] bg-[#F8FBFF] text-[#102C63] hover:bg-[#EAF4FF]"
              }`}
            >
              View Details
            </Link>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className="min-h-screen bg-[#FFFFFF] text-[#102C63]"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(16,44,99,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,44,99,0.035) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      {/* ================================================================= */}
      {/* SECTION 1 – ENGINEERING ENTRANCE INTRODUCTION                     */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden border-b border-[#E4EEF9] bg-gradient-to-b from-[#EAF4FF]/85 via-[#F7FBFF] to-[#FFFFFF] pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Actions */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C6DCF7] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#102C63] shadow-xs">
                ENGINEERING ENTRANCE
              </div>

              <h1 className="mt-5 text-4xl font-black tracking-tight text-[#102C63] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                Prepare Smarter.{" "}
                <span className="text-[#FF6B16]">Crack JEE</span> with Confidence.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#435675] sm:text-lg">
                Your complete JEE preparation companion with AI-powered practice,
                chapter-wise tests and full-length mock examinations.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection("jee-main")}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B16] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-10px_rgba(255,107,22,0.7)] transition-colors hover:bg-[#EA5A08]"
                >
                  Explore JEE Main
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("jee-advanced")}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#102C63] bg-[#FFFFFF] px-6 py-3.5 text-sm font-bold text-[#102C63] transition-colors hover:bg-[#EAF4FF]"
                >
                  Explore JEE Advanced
                </button>

                <Link
                  href="/series/mock-eng-1"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#BCE0D4] bg-[#ECFDF5] px-5 py-3.5 text-sm font-bold text-[#047857] transition-colors hover:bg-[#D1FAE5]"
                >
                  <PlayCircle className="h-4 w-4 shrink-0" />
                  Try Free JEE Test Series
                </Link>
              </div>

              {/* Three Compact Trust Points */}
              <div className="mt-9 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { icon: Sparkles, label: "AI-Powered Test Series" },
                  { icon: BookOpen, label: "Chapter-wise Practice" },
                  { icon: FileCheck2, label: "Full-Length Mock Tests" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 rounded-xl border border-[#D4E6FA] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-bold text-[#102C63]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#FF6B16]" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 3D Educational Illustration */}
            <div className="lg:col-span-5">
              <JeeHeroBooksCapScene />
            </div>
          </div>
        </div>
      </section>

      {catalogError && (
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm font-medium text-amber-900">
            Notice loading live pricing data: {catalogError}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SECTION 2 – JEE MAIN TEST SERIES                                  */}
      {/* ================================================================= */}
      <section id="jee-main" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left Info & Capabilities */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-lg bg-[#EAF4FF] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#102C63]">
                JEE MAIN
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-[#102C63] sm:text-4xl">
                JEE Main Test Series
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#435675]">
                Prepare for JEE Main with intelligent practice and exam-oriented mock tests.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "AI-Powered Test Generation",
                  "Custom Test Creation",
                  "Chapter-wise Tests",
                  "Full-Length Mock Tests",
                  "Exam-oriented Practice",
                ].map((cap) => (
                  <li key={cap} className="flex items-center gap-3 text-sm font-semibold text-[#102C63]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#EAF4FF] text-[#FF6B16]">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    {cap}
                  </li>
                ))}
              </ul>

              <JeeMainPreviewCard />

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Link
                  href="/series/mock-eng-1"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#BCE0D4] bg-[#ECFDF5] px-4 py-2.5 text-xs font-extrabold text-[#047857] transition-colors hover:bg-[#D1FAE5]"
                >
                  <PlayCircle className="h-4 w-4 shrink-0" />
                  Free JEE Main Test Series
                </Link>
                <Link
                  href="/exams/engineering-entrance/jee"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4E6FA] bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold text-[#102C63] transition-colors hover:bg-[#EAF4FF]"
                >
                  JEE Overview &amp; Syllabus
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Two Pricing Cards: Premium & Elite */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {renderPlanCard({
                product: jeeMainPremium,
                fallbackName: "JEE Main Premium",
                tier: "Premium",
                variant: "main-premium",
                positioning:
                  "For students who want structured and affordable JEE Main practice.",
                fallbackFeatures: [
                  "Chapter-wise Tests",
                  "Full-Length Mock Tests",
                  "AI-Powered Practice",
                  "Standard Test Customization",
                  "Exam-oriented Questions",
                ],
              })}

              {renderPlanCard({
                product: jeeMainElite,
                fallbackName: "JEE Main Elite",
                tier: "Elite",
                variant: "main-elite",
                positioning:
                  "For students who want more control over their JEE Main preparation.",
                fallbackFeatures: [
                  "All Premium Features",
                  "Advanced Custom Test Creation",
                  "Flexible Chapter Selection",
                  "Difficulty-based Test Customization",
                  "Detailed Performance Analytics",
                ],
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3 – JEE ADVANCED TEST SERIES (SPLIT EDITORIAL LAYOUT)     */}
      {/* ================================================================= */}
      <section
        id="jee-advanced"
        className="scroll-mt-20 border-y border-[#DCEBFA] bg-[#EAF4FF]/65 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-[#CFE2F9] bg-[#FFFFFF] shadow-[0_24px_60px_-24px_rgba(16,44,99,0.2)]">
            <div className="grid lg:grid-cols-12">
              {/* Deep Navy Editorial Panel */}
              <div className="flex flex-col justify-between bg-gradient-to-br from-[#102C63] via-[#13367A] to-[#0C214A] p-7 text-white sm:p-10 lg:col-span-5">
                <div>
                  <span className="inline-block rounded-lg bg-[#FFFFFF]/12 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#FFB084]">
                    JEE ADVANCED
                  </span>
                  <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
                    Take Your JEE Preparation to the Next Level.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#C9DCF8] sm:text-base">
                    Challenge yourself with advanced-level questions, customizable
                    practice and full-length examination simulations.
                  </p>

                  <ul className="mt-7 space-y-3">
                    {[
                      "Advanced-level Practice",
                      "Chapter-wise Tests",
                      "Full-Length Mock Tests",
                      "AI-Powered Custom Tests",
                      "Performance Analysis",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm font-semibold text-[#EAF4FF]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF6B16]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 rounded-2xl border border-[#2C549E] bg-[#0B1E45]/70 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FFB084]">
                    Built for Multi-Concept Problems
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#C9DCF8]">
                    Select Advanced Hard difficulty in the custom test builder or take
                    full-length exam simulations inside your Student Dashboard.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <Link
                      href="/series/mock-eng-2"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-3.5 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#059669]"
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      Free JEE Advanced Mock
                    </Link>
                    <Link
                      href="/exams/engineering-entrance/jee/jee-advanced"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#3B68BD] bg-transparent px-3.5 py-2 text-xs font-bold text-[#EAF4FF] transition-colors hover:bg-[#193B7D]"
                    >
                      Exam Pattern
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Light-Blue Split Panel with Premium & Elite Cards */}
              <div className="bg-gradient-to-br from-[#F4F9FF] to-[#EAF4FF]/70 p-6 sm:p-9 lg:col-span-7">
                <div className="grid h-full gap-6 sm:grid-cols-2">
                  {renderPlanCard({
                    product: jeeAdvPremium,
                    fallbackName: "JEE Advanced Premium",
                    tier: "Premium",
                    variant: "adv-premium",
                    positioning:
                      "Structured JEE Advanced chapter drills and full-length mock tests.",
                    fallbackFeatures: [
                      "Chapter-wise Advanced Tests",
                      "Full-Length Mock Tests",
                      "AI-Powered Practice",
                      "Standard Customization",
                      "Advanced-level Questions",
                    ],
                  })}

                  {renderPlanCard({
                    product: jeeAdvElite,
                    fallbackName: "JEE Advanced Elite",
                    tier: "Elite",
                    variant: "adv-elite",
                    positioning:
                      "Complete chapter control, difficulty customization, and deep analytics.",
                    fallbackFeatures: [
                      "All Premium Features",
                      "Advanced Custom Test Builder",
                      "Flexible Chapter Selection",
                      "Difficulty-based Customization",
                      "Detailed Performance Analytics",
                    ],
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4 – PREMIUM VS ELITE COMPARISON                           */}
      {/* ================================================================= */}
      <section id="plan-comparison" className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-lg bg-[#EAF4FF] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#102C63]">
              PLAN COMPARISON
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102C63] sm:text-4xl">
              Choose the Right Plan for Your JEE Journey.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#435675] sm:text-base">
              Compare Premium and Elite capabilities side by side before selecting your
              JEE Main or JEE Advanced package.
            </p>
          </div>

          {/* Desktop & Tablet Table */}
          <div className="mt-10 hidden overflow-hidden rounded-3xl border border-[#CFE2F9] bg-[#FFFFFF] shadow-[0_18px_40px_-20px_rgba(16,44,99,0.14)] sm:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#CFE2F9] bg-[#F5FAFF]">
                  <th className="px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-[#5B6E8C]">
                    Included Capabilities
                  </th>
                  <th className="px-6 py-5 text-base font-extrabold text-[#102C63]">
                    Premium
                    <span className="mt-0.5 block text-xs font-semibold text-[#5B6E8C]">
                      Structured Practice
                    </span>
                  </th>
                  <th className="bg-[#102C63] px-6 py-5 text-base font-extrabold text-white">
                    Elite
                    <span className="mt-0.5 block text-xs font-semibold text-[#FFB084]">
                      Full Customization &amp; Analytics
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAF4FF]">
                {PLAN_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F9FCFF]">
                    <td className="px-6 py-4 text-sm font-bold text-[#102C63]">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#293D5E]">
                      {row.premium === true ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#102C63]">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          Included
                        </span>
                      ) : (
                        row.premium
                      )}
                    </td>
                    <td className="bg-[#F5FAFF]/70 px-6 py-4 text-sm font-semibold text-[#102C63]">
                      {row.elite === true ? (
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#102C63]">
                          <CheckCircle2 className="h-4 w-4 text-[#FF6B16]" />
                          Included
                        </span>
                      ) : (
                        row.elite
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Comparison Cards (Zero Overflow) */}
          <div className="mt-8 space-y-4 sm:hidden">
            {(["Premium", "Elite"] as const).map((tier) => (
              <div
                key={tier}
                className={`rounded-2xl border p-5 ${
                  tier === "Elite"
                    ? "border-[#102C63] bg-[#102C63] text-white"
                    : "border-[#CFE2F9] bg-[#FFFFFF] text-[#102C63]"
                }`}
              >
                <h3 className="text-lg font-extrabold">{tier} Plan</h3>
                <ul className="mt-4 space-y-3">
                  {PLAN_COMPARISON_ROWS.map((row) => {
                    const val = tier === "Elite" ? row.elite : row.premium;
                    return (
                      <li
                        key={row.feature}
                        className={`flex items-start justify-between gap-3 border-b pb-2.5 text-xs last:border-b-0 last:pb-0 ${
                          tier === "Elite" ? "border-[#234891]" : "border-[#EAF4FF]"
                        }`}
                      >
                        <span
                          className={`font-semibold ${
                            tier === "Elite" ? "text-[#BBD3F5]" : "text-[#5B6E8C]"
                          }`}
                        >
                          {row.feature}
                        </span>
                        <span className="text-right font-bold">
                          {val === true ? "Included" : val}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 5 – HOW AI TEST SERIES WORKS                              */}
      {/* ================================================================= */}
      <section
        id="how-ai-works"
        className="border-y border-[#E4EEF9] bg-gradient-to-b from-[#F5FAFF] to-[#FFFFFF] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-lg bg-[#EAF4FF] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#102C63]">
              HOW AI TEST SERIES WORKS
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102C63] sm:text-4xl">
              Your Test. Your Chapters. Your Preparation.
            </h2>
            <p className="mt-3 text-base text-[#435675]">
              Preview how ExamBoost’s live AI Test Generator lets JEE aspirants assemble
              custom NCERT-aligned Physics, Chemistry, and Mathematics practice sessions.
            </p>
          </div>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
            {/* 5-step sequence */}
            <div className="space-y-4 lg:col-span-5">
              {AI_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 rounded-2xl border border-[#D4E6FA] bg-[#FFFFFF] p-4 shadow-xs"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#102C63] text-sm font-black text-white">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6B16]">
                      {item.step}
                    </p>
                    <h3 className="text-sm font-extrabold text-[#102C63]">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5E7C]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive UI Mockup */}
            <div className="lg:col-span-7">
              <AiTestBuilderMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 6 – WHY EXAMBOOST FOR JEE?                                */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-lg bg-[#EAF4FF] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#102C63]">
              WHY EXAMBOOST FOR JEE?
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102C63] sm:text-4xl">
              Everything You Need to Practice Better.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="flex flex-col rounded-3xl border border-[#D4E6FA] bg-[#FFFFFF] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8BB6EE] hover:shadow-[0_18px_36px_-20px_rgba(16,44,99,0.2)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#102C63]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-[#102C63]">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E7C]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 7 – FAQ                                                   */}
      {/* ================================================================= */}
      <section className="border-t border-[#E4EEF9] bg-[#F8FBFF] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-lg bg-[#EAF4FF] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#102C63]">
              SUPPORT &amp; DETAILS
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102C63] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#D4E6FA] bg-[#FFFFFF]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-extrabold text-[#102C63] sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#102C63] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#FF6B16]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#EAF4FF] px-5 py-4 text-sm leading-relaxed text-[#435675]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 8 – FINAL CTA                                             */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#102C63] via-[#13387D] to-[#1A4B9F] p-8 text-white shadow-[0_26px_60px_-22px_rgba(16,44,99,0.45)] sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                  Your JEE Journey Starts Here.
                </h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[#D0E2FA]">
                  Choose your test series, practice with purpose and prepare for your
                  next big milestone.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection("jee-main")}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B16] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#EA5A08]"
                  >
                    Explore JEE Main
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection("jee-advanced")}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#8AB4F2] bg-[#FFFFFF]/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#FFFFFF]/20"
                  >
                    Explore JEE Advanced
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-semibold text-[#C2D8F7]">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#FF6B16]" />
                    Server-verified Razorpay Checkout
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Lock className="h-4 w-4 text-[#FF6B16]" />
                    Instant Student Dashboard Unlock
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <JeeClosingIllustration />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* PRODUCT DETAILS MODAL                                             */}
      {/* ================================================================= */}
      {detailProduct && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#081529]/70 p-4 backdrop-blur-xs"
        >
          <div
            className="absolute inset-0"
            onClick={() => setDetailProduct(null)}
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#CFE2F9] bg-[#FFFFFF] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setDetailProduct(null)}
              aria-label="Close product details"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F1F6FC] text-[#102C63] hover:bg-[#EAF4FF]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded-lg bg-[#EAF4FF] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#102C63]">
              {detailProduct.examDisplay || detailProduct.exam || "JEE Engineering"} ·{" "}
              {detailProduct.planTier || "Plan"}
            </span>

            <h3 className="mt-3 text-2xl font-black text-[#102C63]">
              {detailProduct.title}
            </h3>

            {detailProduct.description && (
              <p className="mt-2 text-sm leading-relaxed text-[#435675]">
                {detailProduct.description}
              </p>
            )}

            <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#D4E6FA] bg-[#F8FBFF] px-5 py-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#5B6E8C]">
                  Package Price
                </p>
                <p className="text-3xl font-black text-[#102C63]">
                  {formatINR(detailProduct.sellingPrice)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold uppercase tracking-wider text-[#5B6E8C]">
                  Access Mode
                </p>
                <p className="text-xs font-bold text-[#102C63]">
                  AI Custom Builder + Mocks
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#5B6E8C]">
                Included Features
              </p>
              <ul className="mt-3 space-y-2.5">
                {(detailProduct.features || []).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#293D5E]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B16]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {detailProduct.tests && detailProduct.tests.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#5B6E8C]">
                  Linked Mock Tests ({detailProduct.tests.length})
                </p>
                <div className="mt-2 max-h-40 space-y-1.5 overflow-y-auto rounded-xl border border-[#EAF4FF] p-3">
                  {detailProduct.tests.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between text-xs font-semibold text-[#102C63]"
                    >
                      <span>{t.title}</span>
                      <span className="text-[#5B6E8C]">{t.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              {isOwned(detailProduct.id) ? (
                <Link
                  href="/dashboard?tab=test-series"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  Open in Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    const target = detailProduct;
                    setDetailProduct(null);
                    handleBuyNow(target);
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF6B16] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#EA5A08]"
                >
                  Buy Now · {formatINR(detailProduct.sellingPrice)}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setDetailProduct(null)}
                className="inline-flex items-center justify-center rounded-xl border border-[#CFE2F9] px-5 py-3.5 text-sm font-bold text-[#102C63] hover:bg-[#F8FBFF]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHECKOUT MODALS (ORDER SUMMARY -> RAZORPAY -> SERVER VERIFY)      */}
      {/* ================================================================= */}
      <CheckoutModals
        state={checkoutState}
        onClose={() => setCheckoutState({ stage: "idle" })}
        onConfirmPay={(product) => executeRazorpayCheckout(product)}
        onRetry={(product) => handleBuyNow(product)}
        onGoToDashboard={() => {
          setCheckoutState({ stage: "idle" });
          router.push("/dashboard?tab=purchases");
        }}
      />
    </div>
  );
}
