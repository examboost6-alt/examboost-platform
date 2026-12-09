"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Dna,
  FileCheck2,
  FlaskConical,
  HeadphonesIcon,
  HeartPulse,
  Layers,
  Lock,
  Mail,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import { getSupabaseClient } from "@/lib/supabaseClient";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import CheckoutModals, { type CheckoutFlowState } from "../components/CheckoutModals";
import {
  DnaHelixSvg,
  MedicalHeroVisual,
  NeetAiTestBuilderMockup,
  SubjectScientificArtwork,
  WhiteCoatClosingVisual,
} from "./components/MedicalMarketplaceVisuals";

interface MedicalClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError?: string | null;
}

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

interface SubjectPanelItem {
  id: "physics" | "chemistry" | "botany" | "zoology";
  badge: string;
  name: string;
  description: string;
  topics: string[];
  tintClass: string;
  borderClass: string;
  accentTextClass: string;
  href: string;
  linkLabel: string;
}

const SUBJECT_PANELS: SubjectPanelItem[] = [
  {
    id: "physics",
    badge: "PHYSICS · NEET",
    name: "Physics",
    description:
      "Concept-driven practice across core quantitative chapters to strengthen calculation accuracy.",
    topics: ["Mechanics", "Electricity and Magnetism", "Optics", "Modern Physics"],
    tintClass: "bg-[#F2F7FF]",
    borderClass: "border-[#CFE2F9]",
    accentTextClass: "text-[#102C63]",
    href: "/exams/medical-entrance/neet-ug",
    linkLabel: "Explore NEET Physics",
  },
  {
    id: "chemistry",
    badge: "CHEMISTRY · NEET",
    name: "Chemistry",
    description:
      "Structured chapter drills covering equations, mechanisms, and periodic trends aligned with NCERT.",
    topics: ["Physical Chemistry", "Organic Chemistry", "Inorganic Chemistry"],
    tintClass: "bg-[#EDF9F6]",
    borderClass: "border-[#C6E8E1]",
    accentTextClass: "text-[#087C72]",
    href: "/exams/medical-entrance/neet-ug",
    linkLabel: "Explore NEET Chemistry",
  },
  {
    id: "botany",
    badge: "BIOLOGY · BOTANY",
    name: "Botany",
    description:
      "High-weightage plant science chapters practiced through targeted NCERT biology test drills.",
    topics: ["Plant Physiology", "Genetics", "Plant Diversity"],
    tintClass: "bg-[#E9F8F3]",
    borderClass: "border-[#BEE6DB]",
    accentTextClass: "text-[#087C72]",
    href: "#custom-test-builder",
    linkLabel: "Build Biology Test",
  },
  {
    id: "zoology",
    badge: "BIOLOGY · ZOOLOGY",
    name: "Zoology",
    description:
      "Focused human biology and physiology chapters inside the NEET Biology practice engine.",
    topics: [
      "Human Physiology",
      "Human Reproduction",
      "Evolution",
      "Human Health and Disease",
    ],
    tintClass: "bg-[#F4F8FD]",
    borderClass: "border-[#D2E4F8]",
    accentTextClass: "text-[#102C63]",
    href: "#custom-test-builder",
    linkLabel: "Build Biology Test",
  },
];

const AI_WORKFLOW_STEPS = [
  {
    step: "STEP 1",
    title: "Select NEET as your exam.",
    desc: "Launch the custom generator directly from your purchased Medical / NEET series inside the Student Dashboard.",
  },
  {
    step: "STEP 2",
    title: "Choose Physics, Chemistry, Botany or Zoology.",
    desc: "Pick Physics, Chemistry, or Biology (which organizes both Botany and Zoology NCERT chapters).",
  },
  {
    step: "STEP 3",
    title: "Select chapters and topics.",
    desc: "Filter Class 11th, Class 12th, or Combined Mixed Grade Mode and select your exact target chapters.",
  },
  {
    step: "STEP 4",
    title: "Customize test difficulty and other supported settings.",
    desc: "Choose Mixed, Focus on Easy, Moderate, or Advanced Hard difficulty and adjust question count (10–100).",
  },
  {
    step: "STEP 5",
    title: "Generate and attempt your practice test.",
    desc: "Launch your custom test in an exam-like test engine and review performance insights immediately after submission.",
  },
];

const FAQS = [
  {
    q: "What is included in NEET Premium?",
    a: "NEET Premium focuses on online test series practice only (no video lectures or live classes), providing structured chapter-wise tests, full-length mock tests, AI-powered test generation, and subject-wise practice across Physics, Chemistry, and Biology.",
  },
  {
    q: "What additional benefits does NEET Elite offer?",
    a: "In addition to all NEET Premium capabilities, NEET Elite includes advanced custom test creation, flexible chapter selection across classes, difficulty-based test customization, and detailed performance analytics.",
  },
  {
    q: "Can I create chapter-wise tests?",
    a: "Yes. Using the ExamBoost AI Custom Test Builder in your Student Dashboard, you can select specific NCERT chapters from Class 11th, Class 12th, or both, pick difficulty, and set between 10 and 100 questions per practice test.",
  },
  {
    q: "Are Physics, Chemistry and Biology covered?",
    a: "Yes. Practice coverage spans Physics, Chemistry, and Biology (including Botany and Zoology chapters) aligned with Class 11th and Class 12th NCERT topics in our Medical test generator.",
  },
  {
    q: "Are full-length mock tests included?",
    a: "Yes. Full-length mock test simulations are part of the NEET test series structure, alongside chapter-wise practice tests. Any linked mock tests configured for a package are displayed on its View Details modal and inside your dashboard.",
  },
  {
    q: "What is the package validity?",
    a: "Validity is governed strictly by the active package configuration stored in our backend catalog and shown directly on each configured product card and inside your Student Dashboard. No unverified validity period is assumed when unconfigured.",
  },
  {
    q: "How do I purchase the test series?",
    a: "Click Buy Now on your chosen available plan. If you are not signed in, you will be redirected to login and returned straight to checkout. All orders and amounts are validated server-side through Razorpay before access is granted.",
  },
  {
    q: "How do I access purchased tests?",
    a: "Once Razorpay payment verification succeeds on our backend, the package unlocks immediately under My Purchases and My Test Series in your Student Dashboard (/dashboard).",
  },
  {
    q: "What happens if payment fails?",
    a: "If a payment fails or is cancelled mid-way, access is not activated. If an amount was deducted during a failed transaction, payment gateways typically auto-reverse funds within 5–7 business days; otherwise email billing@examboost.com with your Transaction ID within 48 hours.",
  },
  {
    q: "What is the refund policy?",
    a: "Under ExamBoost’s Refund & Cancellation Policy, digital test series are strictly non-refundable once accessed or any paid test/solution is started. Refunds are considered only within 48 hours for verified duplicate payments, unresolved failed deductions, or post-payment provisioning issues not resolved within 24 hours via billing@examboost.com.",
  },
];

export default function MedicalClient({
  initialProducts,
  initialError = null,
}: MedicalClientProps) {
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
      // Non-blocking ownership refresh
    }
  }, []);

  // Keep live catalog synced from API
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/test-series", { cache: "no-store" });
        const json = await res.json();
        if (!active) return;
        if (res.ok && json.success && Array.isArray(json.products)) {
          const medicalOnly = json.products.filter(
            (p: CatalogSeriesProduct) =>
              p.categorySlug === "medical" ||
              /\b(neet|medical)\b/i.test(`${p.title} ${p.exam || ""} ${p.category || ""}`)
          );
          setProducts(medicalOnly);
          setCatalogError(null);
        }
      } catch (err: any) {
        if (active && initialProducts.length === 0) {
          setCatalogError(err?.message || "Could not refresh Medical catalog.");
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [initialProducts.length]);

  // Auth & purchase ownership sync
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

  // Preserve selected product across ?buy= or ?series= login redirect
  useEffect(() => {
    if (typeof window === "undefined" || products.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    const buyParam = params.get("buy");
    const seriesParam = params.get("series");

    if (seriesParam) {
      const target = products.find((p) => String(p.id) === seriesParam);
      if (target) setDetailProduct(target);
    }

    if (buyParam && userSession) {
      const target = products.find((p) => String(p.id) === buyParam);
      if (target) {
        const owned = hasAllAccess || ownedSeriesIds.includes(target.id);
        setCheckoutState(
          owned
            ? { stage: "already_purchased", product: target }
            : { stage: "summary", product: target, userEmail: userSession.email }
        );
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.delete("buy");
        window.history.replaceState({}, "", nextUrl.toString());
      }
    }
  }, [products, userSession, hasAllAccess, ownedSeriesIds]);

  const neetPremium = useMemo(
    () =>
      products.find((p) => /\bneet\b.*\bpremium\b/i.test(p.title)) ||
      products.find((p) => /\bpremium\b/i.test(p.planTier || "")) ||
      null,
    [products]
  );

  const neetElite = useMemo(
    () =>
      products.find((p) => /\bneet\b.*\belite\b/i.test(p.title)) ||
      products.find((p) => /\belite\b/i.test(p.planTier || "")) ||
      null,
    [products]
  );

  const extraMedicalProducts = useMemo(() => {
    const picked = new Set([neetPremium?.id, neetElite?.id].filter(Boolean));
    return products.filter((p) => !picked.has(p.id));
  }, [products, neetPremium, neetElite]);

  const isOwned = (productId: number) => hasAllAccess || ownedSeriesIds.includes(productId);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleBuyNow = async (product: CatalogSeriesProduct | null) => {
    if (!product) return;
    if (!Number.isFinite(product.sellingPrice) || product.sellingPrice <= 0) {
      setCheckoutState({
        stage: "error",
        product,
        code: "UNAVAILABLE_PRICE",
        message: "This package does not currently have a valid selling price configured.",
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
      router.push(
        `/login?redirect=${encodeURIComponent(`/exams/medical-entrance?buy=${product.id}`)}`
      );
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
        `/login?redirect=${encodeURIComponent(`/exams/medical-entrance?buy=${product.id}`)}`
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
          `/login?redirect=${encodeURIComponent(`/exams/medical-entrance?buy=${product.id}`)}`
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
            "Razorpay payment script could not load. Please check your connection and try again.",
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
        theme: { color: "#087C72" },
        modal: {
          ondismiss: () => {
            setCheckoutState({
              stage: "error",
              product,
              code: "PAYMENT_CANCELLED",
              message:
                "Checkout popup was closed before completion. No amount has been confirmed.",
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
                  "Payment is pending bank confirmation. Package access will unlock once confirmed.",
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
                  "Server-side payment verification failed. Please contact billing@examboost.com.",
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
                "Network error while verifying payment. Please verify in My Purchases before retrying.",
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
            "Your payment failed. If money was deducted, contact billing@examboost.com.",
        });
      });

      rzp.open();
    } catch {
      setCheckoutState({
        stage: "error",
        product,
        code: "NETWORK_ERROR",
        message: "Network error while initiating order. Please try again.",
      });
    }
  };

  // Comparison rows strictly reflecting live backend values when configured, or factual status
  const comparisonRows = [
    {
      feature: "Chapter-wise Tests",
      premium: true,
      elite: true,
    },
    {
      feature: "Full-Length Mock Tests",
      premium: true,
      elite: true,
    },
    {
      feature: "AI-Powered Test Generation",
      premium: true,
      elite: true,
    },
    {
      feature: "Subject Selection",
      premium: "Physics, Chemistry & Biology",
      elite: "Physics, Chemistry & Biology",
    },
    {
      feature: "Chapter Selection",
      premium: "Standard Chapter Sets",
      elite: "Flexible Multi-Chapter Selection",
    },
    {
      feature: "Difficulty Customization",
      premium: "Standard Presets",
      elite: "Difficulty-based Customization",
    },
    {
      feature: "Performance Analytics",
      premium: "Score & Accuracy Summary",
      elite: "Detailed Performance Analytics",
    },
    {
      feature: "Detailed Solutions",
      premium: "Included wherever provided in test",
      elite: "Included wherever provided in test",
    },
    {
      feature: "Test Validity",
      premium: neetPremium
        ? neetPremium.validity || "Shown in Student Dashboard"
        : "Not yet configured in catalog",
      elite: neetElite
        ? neetElite.validity || "Shown in Student Dashboard"
        : "Not yet configured in catalog",
    },
  ];

  const renderPlanCard = ({
    product,
    planLabel,
    fallbackTitle,
    positioning,
    variant,
    structuralCapabilities,
  }: {
    product: CatalogSeriesProduct | null;
    planLabel: "Premium Plan" | "Elite Plan";
    fallbackTitle: string;
    positioning: string;
    variant: "premium" | "elite";
    structuralCapabilities: string[];
  }) => {
    const isDark = variant === "elite";
    const hasPrice = Boolean(product && Number.isFinite(product.sellingPrice) && product.sellingPrice > 0);
    const owned = product ? isOwned(product.id) : false;
    const features = product?.features?.length ? product.features : structuralCapabilities;

    return (
      <div
        className={`relative flex h-full flex-col justify-between rounded-[2rem] p-7 sm:p-8 transition-all duration-300 ${
          isDark
            ? "border border-[#155E59] bg-gradient-to-br from-[#102C63] via-[#0C4454] to-[#087C72] text-white shadow-[0_28px_60px_-22px_rgba(8,124,114,0.45)]"
            : "border border-[#C6E8E1] bg-[#FFFFFF] text-[#102C63] shadow-[0_22px_50px_-22px_rgba(16,44,99,0.14)] hover:border-[#087C72]/60"
        }`}
      >
        <div>
          {/* Badge Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${
                isDark
                  ? "bg-[#FFFFFF]/14 text-[#9AF0DF]"
                  : "bg-[#EAF7F4] text-[#087C72]"
              }`}
            >
              <Dna className="h-3.5 w-3.5" />
              {product?.planTier || planLabel}
            </span>

            {owned ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Enrolled
              </span>
            ) : !product ? (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                  isDark
                    ? "bg-amber-400/15 text-amber-200"
                    : "bg-amber-50 text-amber-800 border border-amber-200"
                }`}
              >
                <AlertCircle className="h-3.5 w-3.5" />
                Catalog Unavailable
              </span>
            ) : null}
          </div>

          {/* Product Name */}
          <h3
            className={`mt-5 text-2xl font-black tracking-tight ${
              isDark ? "text-white" : "text-[#102C63]"
            }`}
          >
            {product?.title || fallbackTitle}
          </h3>

          <p
            className={`mt-2 text-sm leading-relaxed ${
              isDark ? "text-[#CDECE6]" : "text-[#475E7C]"
            }`}
          >
            {product?.description || positioning}
          </p>

          {/* Price / Unavailable State Block — Zero Invented Prices */}
          <div
            className={`mt-6 border-y py-5 ${
              isDark ? "border-[#FFFFFF]/15" : "border-[#E3F2EE]"
            }`}
          >
            {product && hasPrice ? (
              <div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span
                    className={`text-4xl font-black tracking-tight ${
                      isDark ? "text-white" : "text-[#102C63]"
                    }`}
                  >
                    {formatINR(product.sellingPrice)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.sellingPrice && (
                    <span
                      className={`text-base font-semibold line-through ${
                        isDark ? "text-[#9DC7C0]" : "text-[#7A8EA8]"
                      }`}
                    >
                      {formatINR(product.originalPrice)}
                    </span>
                  )}
                  {product.discountPercent && product.discountPercent > 0 && (
                    <span className="rounded-full bg-[#FF6B16] px-2.5 py-0.5 text-xs font-extrabold text-white">
                      {product.discountPercent}% OFF
                    </span>
                  )}
                </div>

                <div
                  className={`mt-2 flex flex-wrap items-center gap-3 text-xs font-semibold ${
                    isDark ? "text-[#B6DFD7]" : "text-[#546B84]"
                  }`}
                >
                  <span>
                    Validity:{" "}
                    <strong className={isDark ? "text-white" : "text-[#102C63]"}>
                      {product.validity || "Active in Dashboard"}
                    </strong>
                  </span>
                  {product.totalTests > 0 && (
                    <span>
                      · Linked Tests:{" "}
                      <strong className={isDark ? "text-white" : "text-[#102C63]"}>
                        {product.totalTests}
                      </strong>
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div
                className={`rounded-2xl border p-4 ${
                  isDark
                    ? "border-amber-300/30 bg-[#082436]/55 text-[#F8FAFC]"
                    : "border-amber-200 bg-amber-50/80 text-amber-950"
                }`}
              >
                <p className="text-sm font-extrabold">
                  Product Pricing Currently Unavailable
                </p>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    isDark ? "text-[#CDECE6]" : "text-amber-900/90"
                  }`}
                >
                  This package is not yet active in the database catalog. Prices and
                  schedules are managed exclusively via Admin Test Series without placeholders.
                </p>
              </div>
            )}
          </div>

          {/* Features */}
          <ul className="mt-6 space-y-3">
            {features.map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm">
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg ${
                    isDark
                      ? "bg-[#11A395] text-white"
                      : "bg-[#EAF7F4] text-[#087C72]"
                  }`}
                >
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <span className={isDark ? "text-[#EAF7F4]" : "text-[#293D5E]"}>
                  {feat}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col gap-3">
          {owned && product ? (
            <Link
              href="/dashboard?tab=test-series"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-600"
            >
              Open in Student Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <button
              type="button"
              disabled={!product || !hasPrice}
              onClick={() => handleBuyNow(product)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B16] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-10px_rgba(255,107,22,0.65)] transition-colors hover:bg-[#EA5A08] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 disabled:shadow-none"
            >
              {product && hasPrice ? `Buy Now · ${formatINR(product.sellingPrice)}` : "Currently Unavailable"}
              {product && hasPrice && <ArrowRight className="h-4 w-4" />}
            </button>
          )}

          {product ? (
            <button
              type="button"
              onClick={() => setDetailProduct(product)}
              className={`inline-flex w-full items-center justify-center rounded-xl border px-5 py-2.5 text-sm font-bold transition-colors ${
                isDark
                  ? "border-[#FFFFFF]/25 bg-transparent text-white hover:bg-[#FFFFFF]/10"
                  : "border-[#C6E8E1] bg-[#F4FBF9] text-[#102C63] hover:bg-[#EAF7F4]"
              }`}
            >
              View Details
            </button>
          ) : (
            <Link
              href="/admin/tests"
              className={`inline-flex w-full items-center justify-center rounded-xl border px-5 py-2.5 text-xs font-bold transition-colors ${
                isDark
                  ? "border-[#FFFFFF]/20 text-[#BDE5DC] hover:bg-[#FFFFFF]/10"
                  : "border-[#D4ECE6] bg-[#F8FCFB] text-[#087C72] hover:bg-[#EAF7F4]"
              }`}
            >
              Configure in Admin Catalog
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
          "linear-gradient(to right, rgba(8,124,114,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(8,124,114,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      {/* ================================================================= */}
      {/* SECTION 1 – MEDICAL ENTRANCE INTRODUCTION                         */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden border-b border-[#D5ECE6] bg-gradient-to-b from-[#EAF7F4] via-[#F5FCFA] to-[#FFFFFF] pt-14 pb-16 sm:pt-20 sm:pb-24">
        {/* Subtle biological DNA watermark on far left */}
        <div className="pointer-events-none absolute -top-6 -left-8 opacity-15 hidden lg:block">
          <DnaHelixSvg className="h-56 w-56" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy & Actions */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#BBE2D9] bg-[#FFFFFF] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#087C72] shadow-xs">
                <Stethoscope className="h-3.5 w-3.5" />
                MEDICAL ENTRANCE | NEET
              </div>

              <h1 className="mt-5 text-4xl font-black tracking-tight text-[#102C63] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                Your Dream of{" "}
                <span className="text-[#087C72]">Becoming a Doctor</span> Starts
                Here.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#435B73] sm:text-lg">
                Prepare smarter for NEET with AI-powered test series, customized
                chapter-wise practice and full-length mock examinations.
              </p>

              {/* Important Product Clarification Note */}
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#EAF4FF] px-3.5 py-2 text-xs font-bold text-[#102C63]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#087C72]" />
                100% Dedicated Online Test Series Platform — Focused Practice, Mock Exams &amp; Analytics
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollTo("neet-test-series")}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B16] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(255,107,22,0.65)] transition-colors hover:bg-[#EA5A08]"
                >
                  Explore NEET Test Series
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo("plan-comparison")}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#087C72] bg-[#FFFFFF] px-6 py-3.5 text-sm font-bold text-[#087C72] transition-colors hover:bg-[#EAF7F4]"
                >
                  View Plans
                </button>
              </div>

              {/* Three Compact Benefits */}
              <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { icon: Sparkles, label: "AI-Powered Test Series" },
                  { icon: Layers, label: "Chapter-wise Practice" },
                  { icon: FileCheck2, label: "Full-Length Mock Exams" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 rounded-xl border border-[#C6E8E1] bg-[#FFFFFF] px-3.5 py-3 text-xs font-bold text-[#102C63]"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#087C72]" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Realistic Medical Aspirant Composition */}
            <div className="lg:col-span-6">
              <MedicalHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {catalogError && (
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm font-medium text-amber-900">
            Catalog Notice: {catalogError}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SECTION 2 – NEET TEST SERIES                                      */}
      {/* ================================================================= */}
      <section
        id="neet-test-series"
        className="scroll-mt-20 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F4] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#087C72]">
              <HeartPulse className="h-3.5 w-3.5" />
              NEET TEST SERIES
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102C63] sm:text-4xl">
              NEET Test Series Designed for Serious Aspirants.
            </h2>
            <p className="mt-3 text-base text-[#435B73]">
              Practice Physics, Chemistry and Biology with structured mock tests and
              customized chapter-wise preparation.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {renderPlanCard({
              product: neetPremium,
              planLabel: "Premium Plan",
              fallbackTitle: "NEET Premium",
              positioning: "For students looking for structured NEET practice.",
              variant: "premium",
              structuralCapabilities: [
                "Chapter-wise Tests",
                "Full-Length Mock Tests",
                "AI-Powered Test Generation",
                "Subject-wise Practice (Physics, Chemistry, Biology)",
                "Detailed solutions wherever included in the package",
              ],
            })}

            {renderPlanCard({
              product: neetElite,
              planLabel: "Elite Plan",
              fallbackTitle: "NEET Elite",
              positioning:
                "For students looking for a more flexible and advanced practice experience.",
              variant: "elite",
              structuralCapabilities: [
                "All Premium Features",
                "Advanced Custom Test Creation",
                "Flexible Chapter Selection",
                "Difficulty-based Test Customization",
                "Performance Analytics",
              ],
            })}
          </div>

          {/* Any additional live Medical/NEET packages configured by Admin */}
          {extraMedicalProducts.length > 0 && (
            <div className="mt-12">
              <h3 className="mb-5 text-center text-lg font-extrabold text-[#102C63]">
                Additional Live Medical &amp; NEET Series
              </h3>
              <div className="grid gap-6 sm:grid-cols-2">
                {extraMedicalProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#C6E8E1] bg-[#F9FDFC] p-6"
                  >
                    <div>
                      <span className="rounded-full bg-[#EAF7F4] px-3 py-1 text-xs font-bold text-[#087C72]">
                        {item.examDisplay || item.categoryDisplay}
                      </span>
                      <h4 className="mt-3 text-xl font-black text-[#102C63]">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-2xl font-black text-[#087C72]">
                        {formatINR(item.sellingPrice)}
                      </p>
                    </div>
                    <div className="mt-5 flex gap-3">
                      <button
                        type="button"
                        onClick={() => handleBuyNow(item)}
                        className="flex-1 rounded-xl bg-[#FF6B16] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#EA5A08]"
                      >
                        Buy Now
                      </button>
                      <button
                        type="button"
                        onClick={() => setDetailProduct(item)}
                        className="rounded-xl border border-[#C6E8E1] px-4 py-2.5 text-sm font-bold text-[#102C63] hover:bg-[#EAF7F4]"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3 – PREMIUM VS ELITE COMPARISON                           */}
      {/* ================================================================= */}
      <section
        id="plan-comparison"
        className="scroll-mt-20 border-y border-[#D5ECE6] bg-[#EAF7F4]/55 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-block rounded-full bg-[#FFFFFF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#087C72] border border-[#C6E8E1]">
              PLAN COMPARISON
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102C63] sm:text-4xl">
              Find the Right NEET Preparation Plan.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#435B73] sm:text-base">
              Compare how NEET Premium and NEET Elite support your practice routine
              side by side.
            </p>
          </div>

          {/* Desktop / Tablet Comparison Table */}
          <div className="mt-10 hidden overflow-hidden rounded-[1.75rem] border border-[#C6E8E1] bg-[#FFFFFF] shadow-[0_20px_50px_-24px_rgba(8,124,114,0.18)] sm:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D5ECE6] bg-[#F2FBF8]">
                  <th className="px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-[#546B84]">
                    Capabilities
                  </th>
                  <th className="px-6 py-5 text-base font-black text-[#102C63]">
                    Premium
                    <span className="mt-0.5 block text-xs font-semibold text-[#087C72]">
                      {neetPremium ? formatINR(neetPremium.sellingPrice) : "Structured Practice"}
                    </span>
                  </th>
                  <th className="bg-[#087C72] px-6 py-5 text-base font-black text-white">
                    Elite
                    <span className="mt-0.5 block text-xs font-semibold text-[#C1F2E8]">
                      {neetElite ? formatINR(neetElite.sellingPrice) : "Flexible & Advanced"}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAF7F4]">
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={row.feature}
                    className={idx % 2 === 1 ? "bg-[#F9FDFC]" : "bg-[#FFFFFF]"}
                  >
                    <td className="px-6 py-4 text-sm font-bold text-[#102C63]">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#354E6B]">
                      {row.premium === true ? (
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#087C72]">
                          <CheckCircle2 className="h-4 w-4 text-[#087C72]" />
                          Included
                        </span>
                      ) : (
                        row.premium
                      )}
                    </td>
                    <td className="bg-[#EAF7F4]/55 px-6 py-4 text-sm font-semibold text-[#102C63]">
                      {row.elite === true ? (
                        <span className="inline-flex items-center gap-1.5 font-extrabold text-[#087C72]">
                          <CheckCircle2 className="h-4 w-4 text-[#087C72]" />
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

          {/* Mobile Stacked Cards (Zero Overflow) */}
          <div className="mt-8 space-y-5 sm:hidden">
            {(["Premium", "Elite"] as const).map((tier) => (
              <div
                key={tier}
                className={`rounded-3xl border p-6 ${
                  tier === "Elite"
                    ? "border-[#087C72] bg-gradient-to-br from-[#102C63] to-[#087C72] text-white"
                    : "border-[#C6E8E1] bg-[#FFFFFF] text-[#102C63]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black">NEET {tier}</h3>
                  <span className="text-xs font-bold uppercase tracking-wider opacity-85">
                    {tier === "Elite"
                      ? neetElite
                        ? formatINR(neetElite.sellingPrice)
                        : "Unavailable"
                      : neetPremium
                      ? formatINR(neetPremium.sellingPrice)
                      : "Unavailable"}
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {comparisonRows.map((row) => {
                    const val = tier === "Elite" ? row.elite : row.premium;
                    return (
                      <li
                        key={row.feature}
                        className={`flex items-start justify-between gap-3 border-b pb-2.5 text-xs last:border-b-0 last:pb-0 ${
                          tier === "Elite" ? "border-white/15" : "border-[#EAF7F4]"
                        }`}
                      >
                        <span className={tier === "Elite" ? "text-[#C6ECE5]" : "text-[#546B84]"}>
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
      {/* SECTION 4 – SUBJECT-WISE PREPARATION                              */}
      {/* ================================================================= */}
      <section id="subjects" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#EAF7F4] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#087C72]">
                SUBJECT COVERAGE
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102C63] sm:text-4xl">
                Every Subject. One Preparation Platform.
              </h2>
              <p className="mt-3 text-sm text-[#435B73] sm:text-base">
                Core NEET syllabus subjects practiced through mock tests and custom
                NCERT chapter generators (representative syllabus topics below).
              </p>
            </div>

            <Link
              href="/exams/medical-entrance/neet-ug"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-[#C6E8E1] bg-[#EAF7F4] px-4 py-2.5 text-xs font-extrabold text-[#087C72] hover:bg-[#D7F0E9]"
            >
              View NEET UG Syllabus &amp; Guide
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SUBJECT_PANELS.map((panel) => (
              <div
                key={panel.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${panel.tintClass} ${panel.borderClass}`}
              >
                <div>
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-[0.14em] ${panel.accentTextClass}`}
                  >
                    {panel.badge}
                  </span>

                  <div className="mt-3">
                    <SubjectScientificArtwork subject={panel.id} />
                  </div>

                  <h3 className="mt-4 text-xl font-black text-[#102C63]">
                    {panel.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#435B73]">
                    {panel.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#102C63]/10 pt-4">
                    {panel.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-center gap-2 text-xs font-bold text-[#102C63]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#087C72]" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  {panel.href.startsWith("#") ? (
                    <button
                      type="button"
                      onClick={() => scrollTo(panel.href.slice(1))}
                      className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${panel.accentTextClass} hover:underline`}
                    >
                      {panel.linkLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <Link
                      href={panel.href}
                      className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${panel.accentTextClass} hover:underline`}
                    >
                      {panel.linkLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 5 – AI-POWERED CUSTOM TEST BUILDER                        */}
      {/* ================================================================= */}
      <section
        id="custom-test-builder"
        className="scroll-mt-20 border-y border-[#D5ECE6] bg-gradient-to-b from-[#EAF7F4]/70 via-[#F5FCFA] to-[#FFFFFF] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#FFFFFF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#087C72] border border-[#C6E8E1]">
              AI-POWERED CUSTOM TEST BUILDER
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102C63] sm:text-4xl">
              Create Your Own NEET Practice Test.
            </h2>
            <p className="mt-3 text-base text-[#435B73]">
              Focus on the chapters you want to improve and create customized practice
              tests.
            </p>
          </div>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
            {/* 5-step workflow */}
            <div className="space-y-4 lg:col-span-5">
              {AI_WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 rounded-2xl border border-[#C6E8E1] bg-[#FFFFFF] p-4 shadow-xs"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#087C72] to-[#102C63] text-xs font-black text-white">
                    {item.step.replace("STEP ", "0")}
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#087C72]">
                      {item.step}
                    </p>
                    <h3 className="text-sm font-extrabold text-[#102C63]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A627D]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Faithful Medical AI Generator Preview */}
            <div className="lg:col-span-7">
              <NeetAiTestBuilderMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 6 – WHY CHOOSE EXAMBOOST FOR NEET? (ASYMMETRIC SHOWCASE)  */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#EAF7F4] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#087C72]">
              BUILT FOR NEET ASPIRANTS
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102C63] sm:text-4xl">
              Smarter Practice for Your Medical Entrance Journey.
            </h2>
          </div>

          {/* Asymmetric Layout: Left Featured Vertical Card + Right Staggered Mosaic */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Asymmetric Tall Primary Feature */}
            <div className="flex flex-col justify-between rounded-[2rem] bg-gradient-to-br from-[#102C63] via-[#0D4657] to-[#087C72] p-8 text-white lg:col-span-5">
              <div>
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#FFFFFF]/14 text-[#9AF0DF]">
                  <Cpu className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-2xl font-black tracking-tight">
                  1. AI-Powered Test Series
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D0EDE7]">
                  Build on-demand NCERT-based practice sessions whenever you finish
                  revising a chapter—instead of waiting for a fixed coaching test
                  calendar.
                </p>
              </div>

              <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#9AF0DF]">
                  Pure Practice Environment
                </p>
                <p className="mt-1 text-xs text-white/90">
                  No video distractions or lecture bloat—focused test generation,
                  timed solving, and review.
                </p>
              </div>
            </div>

            {/* Right Asymmetric Grid (2-col top + full-width bottom bar) */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="flex flex-col justify-between rounded-[1.75rem] border border-[#C6E8E1] bg-[#EAF7F4]/70 p-7">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFFFFF] text-[#087C72] shadow-xs">
                    <Microscope className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-black text-[#102C63]">
                    2. Chapter-wise Customization
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#435B73]">
                    Isolate high-yield Class 11th or Class 12th Biology, Physics, and
                    Chemistry chapters—or combine them in Mixed Grade Mode.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[1.75rem] border border-[#CFE2F9] bg-[#EAF4FF]/75 p-7">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFFFFF] text-[#102C63] shadow-xs">
                    <FileCheck2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-black text-[#102C63]">
                    3. Full-Length NEET Mock Tests
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#435B73]">
                    Develop real exam stamina and accuracy with timed full-length mock
                    examinations crafted for NEET discipline.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 rounded-[1.75rem] border border-[#C6E8E1] bg-[#FFFFFF] p-7 shadow-xs sm:col-span-2 sm:flex-row sm:items-center">
                <div className="max-w-lg">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF7F4] text-[#087C72]">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-xl font-black text-[#102C63]">
                    4. Performance Analytics
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#435B73]">
                    Review score breakdowns, accuracy rates, and question-level
                    insights inside your Student Dashboard after every attempt.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollTo("neet-test-series")}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#102C63] px-5 py-3 text-xs font-extrabold text-white hover:bg-[#0B204A]"
                >
                  Compare Plans
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 7 – FREQUENTLY ASKED QUESTIONS + SUPPORT CARD             */}
      {/* ================================================================= */}
      <section
        id="faq"
        className="border-t border-[#D5ECE6] bg-[#F4FBF9] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Heading + Support Card */}
            <div className="lg:col-span-4">
              <span className="inline-block rounded-full bg-[#FFFFFF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#087C72] border border-[#C6E8E1]">
                FAQ &amp; SUPPORT
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#102C63]">
                Everything You Need to Know.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#435B73]">
                Clear answers about our NEET online test series, custom chapter
                practice, payments, and refund policy.
              </p>

              {/* Premium Customer Support Card */}
              <div className="mt-8 rounded-3xl border border-[#C6E8E1] bg-[#FFFFFF] p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF7F4] text-[#087C72]">
                  <HeadphonesIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-black text-[#102C63]">
                  Need Help Choosing or Paying?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#435B73]">
                  Reach our student support or billing resolution desk directly for
                  account access or transaction assistance.
                </p>

                <div className="mt-5 space-y-2.5 text-xs font-bold">
                  <a
                    href="mailto:support@examboost.com"
                    className="flex items-center justify-between rounded-xl border border-[#D4ECE6] bg-[#F4FBF9] px-3.5 py-2.5 text-[#102C63] hover:bg-[#EAF7F4]"
                  >
                    <span className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-[#087C72]" />
                      support@examboost.com
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#087C72]" />
                  </a>
                  <a
                    href="mailto:billing@examboost.com"
                    className="flex items-center justify-between rounded-xl border border-[#D4ECE6] bg-[#F4FBF9] px-3.5 py-2.5 text-[#102C63] hover:bg-[#EAF7F4]"
                  >
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-[#FF6B16]" />
                      billing@examboost.com
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#087C72]" />
                  </a>
                </div>

                <div className="mt-4 flex items-center gap-4 border-t border-[#EAF7F4] pt-4 text-xs font-bold text-[#087C72]">
                  <Link href="/contact" className="hover:underline">
                    Contact Page
                  </Link>
                  <Link href="/refund" className="hover:underline">
                    Refund Policy
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="space-y-3 lg:col-span-8">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-[#C6E8E1] bg-[#FFFFFF]"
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
                        className={`h-5 w-5 shrink-0 text-[#087C72] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#FF6B16]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#EAF7F4] px-5 py-4 text-sm leading-relaxed text-[#435B73]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 8 – FINAL CTA ("One Step Closer to Your White Coat.")     */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2.25rem] bg-gradient-to-r from-[#102C63] via-[#0D5368] to-[#087C72] p-8 text-white shadow-[0_30px_64px_-22px_rgba(8,124,114,0.48)] sm:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#9AF0DF]">
                  <Stethoscope className="h-3.5 w-3.5" />
                  NEET MEDICAL ENTRANCE
                </div>

                <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
                  One Step Closer to Your White Coat.
                </h2>

                <p className="mt-3 max-w-xl text-base leading-relaxed text-[#D2F0EA]">
                  Start practicing today and take your NEET preparation one step
                  further.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollTo("neet-test-series")}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B16] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#EA5A08]"
                  >
                    Explore NEET Test Series
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo("plan-comparison")}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
                  >
                    Choose Your Plan
                  </button>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-5 text-xs font-semibold text-[#C6ECE5]">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#FF6B16]" />
                    Server-verified Razorpay Checkout
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Lock className="h-4 w-4 text-[#9AF0DF]" />
                    Instant Student Dashboard Access
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <WhiteCoatClosingVisual />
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
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#081529]/75 p-4 backdrop-blur-xs"
        >
          <div
            className="absolute inset-0"
            onClick={() => setDetailProduct(null)}
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#C6E8E1] bg-[#FFFFFF] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setDetailProduct(null)}
              aria-label="Close package details"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF7F4] text-[#087C72] hover:bg-[#D7F0E9]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded-lg bg-[#EAF7F4] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#087C72]">
              {detailProduct.examDisplay || detailProduct.exam || "Medical · NEET"} ·{" "}
              {detailProduct.planTier || "Plan"}
            </span>

            <h3 className="mt-3 text-2xl font-black text-[#102C63]">
              {detailProduct.title}
            </h3>

            {detailProduct.description && (
              <p className="mt-2 text-sm leading-relaxed text-[#435B73]">
                {detailProduct.description}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C6E8E1] bg-[#F4FBF9] px-5 py-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#546B84]">
                  Package Price
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-black text-[#102C63]">
                    {formatINR(detailProduct.sellingPrice)}
                  </p>
                  {detailProduct.originalPrice &&
                    detailProduct.originalPrice > detailProduct.sellingPrice && (
                      <span className="text-sm font-semibold text-[#7A8EA8] line-through">
                        {formatINR(detailProduct.originalPrice)}
                      </span>
                    )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold uppercase tracking-wider text-[#546B84]">
                  Validity
                </p>
                <p className="text-xs font-bold text-[#087C72]">
                  {detailProduct.validity || "Shown in Student Dashboard"}
                </p>
              </div>
            </div>

            {detailProduct.features && detailProduct.features.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#546B84]">
                  Included Features
                </p>
                <ul className="mt-3 space-y-2.5">
                  {detailProduct.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#293D5E]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#087C72]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {detailProduct.tests && detailProduct.tests.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#546B84]">
                  Linked Tests ({detailProduct.tests.length})
                </p>
                <div className="mt-2 max-h-40 space-y-1.5 overflow-y-auto rounded-xl border border-[#E3F2EE] p-3">
                  {detailProduct.tests.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between text-xs font-semibold text-[#102C63]"
                    >
                      <span>{t.title}</span>
                      <span className="text-[#087C72]">{t.type}</span>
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
                className="inline-flex items-center justify-center rounded-xl border border-[#C6E8E1] px-5 py-3.5 text-sm font-bold text-[#102C63] hover:bg-[#F4FBF9]"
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
