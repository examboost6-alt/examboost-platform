"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Crown,
  Filter,
  Headphones,
  HelpCircle,
  Layers,
  Mail,
  MonitorCheck,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import type {
  CatalogResponse,
  CatalogSeriesProduct,
  ExamCategorySlug,
} from "@/lib/testSeriesCatalog";
import { getSupabaseClient } from "@/lib/supabaseClient";
import {
  ExamDiscovery3DScene,
  MarketplaceRocket3DScene,
  MarketplaceWaveDivider,
  WhyChooseInteractiveGraphic,
} from "./components/ExamsMarketplaceIllustrations";
import { CATEGORY_MAP, EXAM_CATEGORIES, MARKETPLACE_FAQS } from "./components/examsMeta";
import ProductCard from "./components/ProductCard";
import ProductDetailsModal from "./components/ProductDetailsModal";
import CheckoutModals, { type CheckoutFlowState } from "./components/CheckoutModals";

interface ExamsClientProps {
  initialCatalog: CatalogResponse | null;
  initialError?: string | null;
}

type SortOption = "recommended" | "price_asc" | "price_desc" | "newest" | "popularity";
type PriceRangeOption = "all" | "under_500" | "500_1000" | "above_1000";

const PAGE_SIZE = 12;

const WHY_CHOOSE_BENEFITS = [
  {
    title: "Real Examination Interface",
    desc: "Practice in an authentic computer-based testing layout with question status palettes, review flags, and exam timers.",
    icon: MonitorCheck,
  },
  {
    title: "Detailed Performance Analytics",
    desc: "Break down accuracy, speed per question, and section-wise scores after every submitted attempt.",
    icon: BarChart3,
  },
  {
    title: "Comprehensive Practice",
    desc: "Combine full-length mock simulations with focused quizzes across desktop and mobile devices.",
    icon: Layers,
  },
  {
    title: "Detailed Solutions",
    desc: "Verify concepts immediately with structured post-test explanations and answer keys.",
    icon: BookOpen,
  },
];

export default function ExamsClient({ initialCatalog, initialError = null }: ExamsClientProps) {
  const router = useRouter();
  const catalogueRef = useRef<HTMLElement>(null);
  const categoriesRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const moreDropdownRef = useRef<HTMLDivElement>(null);

  // Catalog state
  const [products, setProducts] = useState<CatalogSeriesProduct[]>(
    initialCatalog?.products || []
  );
  const [hasPopularityData, setHasPopularityData] = useState<boolean>(
    Boolean(initialCatalog?.hasPopularityData)
  );
  const [isLoadingCatalog, setIsLoadingCatalog] = useState<boolean>(!initialCatalog && !initialError);
  const [catalogError, setCatalogError] = useState<string | null>(initialError);

  // Auth & Ownership state
  const [ownedSeriesIds, setOwnedSeriesIds] = useState<number[]>([]);
  const [hasAllAccess, setHasAllAccess] = useState<boolean>(false);
  const [userSession, setUserSession] = useState<{
    userId: string;
    email: string;
    name: string;
    accessToken: string;
  } | null>(null);

  // Filter / Search / Sort / Pagination state
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<ExamCategorySlug>("all");
  const [selectedExam, setSelectedExam] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<PriceRangeOption>("all");
  const [selectedValidity, setSelectedValidity] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [moreOpen, setMoreOpen] = useState<boolean>(false);

  // Interactive UI states
  const [activeBenefitIdx, setActiveBenefitIdx] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [detailProduct, setDetailProduct] = useState<CatalogSeriesProduct | null>(null);
  const [checkoutState, setCheckoutState] = useState<CheckoutFlowState>({ stage: "idle" });
  const [compareIds, setCompareIds] = useState<[number | null, number | null]>([null, null]);
  const [selectedCompareExam, setSelectedCompareExam] = useState<string>("");

  // Fetch live catalog on mount if initialCatalog wasn't provided, or refresh ownership
  const loadCatalog = useCallback(async () => {
    setIsLoadingCatalog(true);
    setCatalogError(null);
    try {
      const res = await fetch("/api/test-series", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Unable to load test series catalog.");
      }
      setProducts(json.products || []);
      setHasPopularityData(Boolean(json.hasPopularityData));
    } catch (err: any) {
      setCatalogError(err?.message || "Network error while loading catalog.");
    } finally {
      setIsLoadingCatalog(false);
    }
  }, []);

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
      // Non-blocking
    }
  }, []);

  useEffect(() => {
    if (!initialCatalog) {
      loadCatalog();
    }
  }, [initialCatalog, loadCatalog]);

  // Sync auth state & load owned packages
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
          name: s.user.user_metadata?.full_name || s.user.user_metadata?.first_name || "Student",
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

  // Handle URL query parameters (?q=, ?category=, ?series=, ?buy=)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const cat = params.get("category") as ExamCategorySlug | null;
    const examParam = params.get("exam");
    const seriesParam = params.get("series");
    const buyParam = params.get("buy");

    if (q) setSearchQuery(q);
    if (cat && CATEGORY_MAP.has(cat)) setActiveCategory(cat);
    if (examParam) setSelectedExam(examParam);

    if (seriesParam && products.length > 0) {
      const target = products.find((p) => String(p.id) === seriesParam);
      if (target) setDetailProduct(target);
    }

    if (buyParam && products.length > 0 && userSession) {
      const target = products.find((p) => String(p.id) === buyParam);
      if (target) {
        const owned = hasAllAccess || ownedSeriesIds.includes(target.id);
        setCheckoutState(
          owned
            ? { stage: "already_purchased", product: target }
            : { stage: "summary", product: target, userEmail: userSession.email }
        );
        // Clean ?buy param so refresh doesn't reopen modal unexpectedly
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.delete("buy");
        window.history.replaceState({}, "", nextUrl.toString());
      }
    }
  }, [products, userSession, hasAllAccess, ownedSeriesIds]);

  // Close More dropdown on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, []);

  // "/" keyboard shortcut to focus search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing =
        el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT");
      if (e.key === "/" && !typing) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Dynamic filter options derived strictly from backend catalog
  const availableExams = useMemo(
    () => Array.from(new Set(products.map((p) => p.examDisplay).filter(Boolean))),
    [products]
  );
  const availableValidities = useMemo(
    () =>
      Array.from(
        new Set(products.map((p) => p.validity).filter((v): v is string => Boolean(v)))
      ),
    [products]
  );
  const availableTypes = useMemo(
    () => Array.from(new Set(products.map((p) => p.productType).filter(Boolean))),
    [products]
  );
  const hasAnyPyq = useMemo(() => products.some((p) => Boolean(p.pyqIncluded)), [products]);
  const hasAnySectional = useMemo(
    () => products.some((p) => p.sectionalTestsCount > 0),
    [products]
  );
  const hasAnyFreeDemo = useMemo(
    () => products.some((p) => p.freeTestsCount > 0),
    [products]
  );

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (activeCategory !== "all" && p.categorySlug !== activeCategory) return false;
      if (selectedExam !== "all" && p.examDisplay !== selectedExam) return false;

      if (priceRange === "under_500" && p.sellingPrice >= 500) return false;
      if (priceRange === "500_1000" && (p.sellingPrice < 500 || p.sellingPrice > 1000)) {
        return false;
      }
      if (priceRange === "above_1000" && p.sellingPrice <= 1000) return false;

      if (selectedValidity !== "all") {
        if (selectedValidity === "unspecified" && p.validity !== null) return false;
        if (selectedValidity !== "unspecified" && p.validity !== selectedValidity) return false;
      }

      if (selectedType !== "all" && p.productType !== selectedType) return false;

      if (selectedFeatures.includes("free_demo") && p.freeTestsCount <= 0) return false;
      if (selectedFeatures.includes("sectional") && p.sectionalTestsCount <= 0) return false;
      if (selectedFeatures.includes("pyq") && !p.pyqIncluded) return false;

      if (q) {
        const hay = `${p.title} ${p.examDisplay} ${p.categoryDisplay} ${p.description || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price_asc") {
      sorted.sort((a, b) => a.sellingPrice - b.sellingPrice);
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => b.sellingPrice - a.sellingPrice);
    } else if (sortBy === "newest") {
      sorted.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else if (sortBy === "popularity" && hasPopularityData) {
      sorted.sort((a, b) => b.enrollmentCount - a.enrollmentCount);
    }
    return sorted;
  }, [
    products,
    searchQuery,
    activeCategory,
    selectedExam,
    priceRange,
    selectedValidity,
    selectedType,
    selectedFeatures,
    sortBy,
    hasPopularityData,
  ]);

  const paginatedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  // Group multi-plan exams if any exam has >= 2 plans
  const multiPlanGroups = useMemo(() => {
    const byExam = new Map<string, CatalogSeriesProduct[]>();
    for (const p of products) {
      const arr = byExam.get(p.examDisplay) || [];
      arr.push(p);
      byExam.set(p.examDisplay, arr);
    }
    return Array.from(byExam.entries()).filter(([, arr]) => arr.length >= 2);
  }, [products]);

  useEffect(() => {
    if (multiPlanGroups.length > 0 && (!selectedCompareExam || !multiPlanGroups.some(([ex]) => ex === selectedCompareExam))) {
      setSelectedCompareExam(multiPlanGroups[0][0]);
    }
  }, [multiPlanGroups, selectedCompareExam]);

  // Default comparison selections
  useEffect(() => {
    if (products.length >= 2 && compareIds[0] === null && compareIds[1] === null) {
      setCompareIds([products[0].id, products[1].id]);
    } else if (products.length === 1 && compareIds[0] === null) {
      setCompareIds([products[0].id, null]);
    }
  }, [products, compareIds]);

  const activeFilterChips = useMemo(() => {
    const chips: { key: string; label: string; clear: () => void }[] = [];
    if (searchQuery.trim()) {
      chips.push({
        key: "q",
        label: `Search: "${searchQuery.trim()}"`,
        clear: () => setSearchQuery(""),
      });
    }
    if (activeCategory !== "all") {
      chips.push({
        key: "cat",
        label: `Category: ${CATEGORY_MAP.get(activeCategory)?.label || activeCategory}`,
        clear: () => setActiveCategory("all"),
      });
    }
    if (selectedExam !== "all") {
      chips.push({
        key: "exam",
        label: `Exam: ${selectedExam}`,
        clear: () => setSelectedExam("all"),
      });
    }
    if (priceRange !== "all") {
      const labels: Record<PriceRangeOption, string> = {
        all: "",
        under_500: "Under ₹500",
        "500_1000": "₹500 – ₹1,000",
        above_1000: "Above ₹1,000",
      };
      chips.push({
        key: "price",
        label: `Price: ${labels[priceRange]}`,
        clear: () => setPriceRange("all"),
      });
    }
    if (selectedValidity !== "all") {
      chips.push({
        key: "validity",
        label: `Validity: ${selectedValidity === "unspecified" ? "Not specified" : selectedValidity}`,
        clear: () => setSelectedValidity("all"),
      });
    }
    if (selectedType !== "all") {
      chips.push({
        key: "type",
        label: `Type: ${selectedType}`,
        clear: () => setSelectedType("all"),
      });
    }
    selectedFeatures.forEach((f) => {
      const fLabel =
        f === "free_demo" ? "Free Demo" : f === "sectional" ? "Sectional / Quiz" : "PYQs";
      chips.push({
        key: `feat-${f}`,
        label: `Feature: ${fLabel}`,
        clear: () => setSelectedFeatures((prev) => prev.filter((item) => item !== f)),
      });
    });
    return chips;
  }, [
    searchQuery,
    activeCategory,
    selectedExam,
    priceRange,
    selectedValidity,
    selectedType,
    selectedFeatures,
  ]);

  const clearAllFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
    setSelectedExam("all");
    setPriceRange("all");
    setSelectedValidity("all");
    setSelectedType("all");
    setSelectedFeatures([]);
    setSortBy("recommended");
    setVisibleCount(PAGE_SIZE);
  };

  const toggleFeature = (key: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]
    );
    setVisibleCount(PAGE_SIZE);
  };

  const isProductOwned = (productId: number) =>
    hasAllAccess || ownedSeriesIds.includes(productId);

  const openDetails = (product: CatalogSeriesProduct) => {
    setDetailProduct(product);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("series", String(product.id));
      window.history.replaceState({}, "", url.toString());
    }
  };

  const closeDetails = () => {
    setDetailProduct(null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("series");
      window.history.replaceState({}, "", url.toString());
    }
  };

  /* ------------------------------------------------------------------------ */
  /*  PURCHASE FLOW (AUTHENTICATION -> ORDER -> RAZORPAY -> SERVER VERIFY)    */
  /* ------------------------------------------------------------------------ */

  const handleBuyNow = async (product: CatalogSeriesProduct) => {
    // 1. Validate product & price client-side first
    if (!Number.isFinite(product.sellingPrice) || product.sellingPrice <= 0) {
      setCheckoutState({
        stage: "error",
        product,
        code: "INVALID_PRICE",
        message: "This package does not have a valid selling price configured.",
      });
      return;
    }

    // 2. Check fresh Supabase session (handles expired sessions)
    const supabase = getSupabaseClient();
    if (!supabase) {
      setCheckoutState({
        stage: "error",
        product,
        code: "AUTH_UNAVAILABLE",
        message: "Authentication service is unavailable. Please refresh and try again.",
      });
      return;
    }

    const { data: sessionRes } = await supabase.auth.getSession();
    const session = sessionRes?.session;

    if (!session?.user || !session?.access_token) {
      // Redirect to login while preserving selected product
      router.push(`/login?redirect=${encodeURIComponent(`/exams?buy=${product.id}`)}`);
      return;
    }

    // 3. Check if already purchased
    if (isProductOwned(product.id)) {
      setCheckoutState({ stage: "already_purchased", product });
      return;
    }

    // 4. Show pre-payment order summary with consistent price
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
      router.push(`/login?redirect=${encodeURIComponent(`/exams?buy=${product.id}`)}`);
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
        body: JSON.stringify({
          seriesId: product.id,
          currency: "INR",
        }),
      });

      const orderJson = await orderRes.json();

      if (orderRes.status === 401) {
        router.push(`/login?redirect=${encodeURIComponent(`/exams?buy=${product.id}`)}`);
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
            "Razorpay checkout key (NEXT_PUBLIC_RAZORPAY_KEY_ID) is missing in this environment.",
        });
        return;
      }

      if (typeof window === "undefined" || !(window as any).Razorpay) {
        setCheckoutState({
          stage: "error",
          product,
          code: "GATEWAY_SCRIPT_UNAVAILABLE",
          message:
            "Razorpay payment script could not load. Please check your internet connection and disable any script blocker.",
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
        theme: { color: "#FF7014" },
        modal: {
          ondismiss: () => {
            setCheckoutState({
              stage: "error",
              product,
              code: "PAYMENT_CANCELLED",
              message:
                "You closed the Razorpay checkout before completing the payment. No amount has been confirmed.",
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
                  "Your payment is pending confirmation from your bank. Access will unlock automatically once confirmed.",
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
                  "Payment verification failed on the server. If money was deducted, contact billing@examboost.com with your Payment ID.",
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
                "Network error while verifying payment. Please do not repay right away—check My Purchases in your dashboard or contact support.",
            });
          }
        },
      });

      rzp.on("payment.failed", (resp: any) => {
        setCheckoutState({
          stage: "error",
          product,
          code: "PAYMENT_FAILED",
          message:
            resp?.error?.description ||
            "Your bank or payment method declined the transaction. You can retry with UPI, Card, or NetBanking.",
        });
      });

      rzp.open();
    } catch {
      setCheckoutState({
        stage: "error",
        product,
        code: "NETWORK_ERROR",
        message: "Unable to reach the payment server. Please check your internet connection.",
      });
    }
  };

  const activeCategoryMeta = CATEGORY_MAP.get(activeCategory);

  const primaryCategories = EXAM_CATEGORIES.slice(0, 9);
  const overflowCategories = EXAM_CATEGORIES.slice(9);

  const activeMultiPlanGroup =
    multiPlanGroups.find(([ex]) => ex === selectedCompareExam) || multiPlanGroups[0] || null;

  const comparedProductA = products.find((p) => p.id === compareIds[0]) || null;
  const comparedProductB = products.find((p) => p.id === compareIds[1]) || null;

  return (
    <div className="min-h-screen w-full bg-white dark:bg-[#060D1A] font-sans selection:bg-[#164A83] selection:text-white overflow-x-clip flex flex-col">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      {/* ===================================================================
          SECTION 1: EXAM DISCOVERY HERO
         =================================================================== */}
      <section className="relative w-full bg-white dark:bg-[#060D1A] pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-16 lg:pb-20 overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
        {/* Subtle Architectural Grid Texture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-0 opacity-75 dark:opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(22, 74, 131, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 74, 131, 0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage: "radial-gradient(ellipse 85% 80% at 50% 45%, #000 50%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 50% 45%, #000 50%, transparent 100%)",
          }}
        />

        {/* Flowing Blue SVG Waves */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 640"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 w-full h-[82%] pointer-events-none select-none z-0"
        >
          <path
            d="M -120 500 C 220 430, 520 180, 900 240 C 1160 280, 1340 160, 1560 110"
            fill="none"
            stroke="#E5F3FC"
            strokeWidth="135"
            strokeLinecap="round"
            className="dark:opacity-[0.07]"
          />
          <path
            d="M 240 620 C 560 520, 840 360, 1200 410 C 1340 430, 1450 385, 1560 350"
            fill="none"
            stroke="#EDF7FD"
            strokeWidth="95"
            strokeLinecap="round"
            className="dark:opacity-[0.05]"
          />
          <path
            d="M -120 440 C 220 370, 520 120, 900 180 C 1160 220, 1340 100, 1560 50"
            fill="none"
            stroke="#164A83"
            strokeOpacity="0.11"
            strokeWidth="1.2"
          />
        </svg>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* LEFT: Heading, Description, Search & CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 dark:border-sky-400/20 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                EXAMBOOST TEST SERIES MARKETPLACE
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="text-[2.15rem] sm:text-5xl lg:text-[3.25rem] xl:text-[3.55rem] font-extrabold text-[#142B50] dark:text-white leading-[1.08] tracking-[-0.03em] mb-5"
              >
                Find Your Exam.{" "}
                <span className="text-[#FF7014] block sm:inline">Choose Your Path.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="text-[15.5px] sm:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed font-medium mb-7 max-w-xl"
              >
                Explore expertly designed test series and practice resources to move closer to your dream career.
              </motion.p>

              {/* Search Exams and Test Series */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="w-full max-w-[560px] mb-6"
              >
                <div className="relative flex items-center bg-white dark:bg-slate-900 border border-[#164A83]/20 dark:border-slate-700 focus-within:border-[#164A83] rounded-[16px] shadow-[0_14px_34px_-16px_rgba(15,34,73,0.2)] transition-colors">
                  <Search className="w-5 h-5 ml-4 text-[#164A83] dark:text-sky-300 shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    aria-label="Search exams and test series"
                    placeholder="Search exams and test series (e.g., SSC CGL, SBI PO)..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleCount(PAGE_SIZE);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        catalogueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className="flex-1 min-w-0 bg-transparent py-3.5 sm:py-4 px-3 text-sm sm:text-[15px] font-semibold text-[#142B50] dark:text-white placeholder:text-slate-400 placeholder:font-medium focus:outline-none"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="mr-2 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-[#142B50] hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  ) : (
                    <kbd className="hidden sm:inline-flex mr-2 items-center px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-500">
                      /
                    </kbd>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      catalogueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                    className="m-1.5 inline-flex items-center gap-1.5 bg-[#142B50] hover:bg-[#164A83] text-white font-bold text-xs sm:text-sm px-4 py-2.5 sm:py-3 rounded-[12px] transition-colors shrink-0"
                  >
                    <span>Find</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>

              {/* Discovery CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
              >
                <button
                  type="button"
                  onClick={() =>
                    catalogueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-sm sm:text-[15px] px-7 py-3.5 rounded-[12px] shadow-[0_12px_26px_-10px_rgba(255,112,20,0.65)] transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Test Series</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("all");
                    categoriesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900 hover:bg-[#E5F3FC] dark:hover:bg-slate-800 text-[#142B50] dark:text-white font-bold text-sm sm:text-[15px] px-6 py-3.5 rounded-[12px] border border-[#164A83]/20 dark:border-slate-700 transition-colors"
                >
                  <span>View All Exams</span>
                </button>
              </motion.div>
            </div>

            {/* RIGHT: 3D Books, Graduation Cap, Checklist Stickers & Light-Blue Wave */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="lg:col-span-6"
            >
              <ExamDiscovery3DScene />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SECTION 2: STICKY EXAM CATEGORY NAVIGATION
         =================================================================== */}
      <nav
        ref={categoriesRef}
        aria-label="Exam categories"
        className="sticky top-[64px] lg:top-[72px] z-30 bg-white/95 dark:bg-[#081529]/95 backdrop-blur-md border-b border-[#164A83]/12 dark:border-slate-800 shadow-[0_6px_20px_-14px_rgba(15,34,73,0.18)]"
      >
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px]">
          <div className="flex items-center justify-between gap-3 py-2.5">
            {/* Scrollable horizontal strip on mobile & tablet; primary items on desktop */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 flex-1"
              style={{ scrollbarWidth: "none" }}
            >
              {primaryCategories.map((cat) => {
                const Icon = cat.icon;
                const active = activeCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat.slug);
                      setVisibleCount(PAGE_SIZE);
                      catalogueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className={`relative shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-bold transition-colors ${
                      active
                        ? "text-white"
                        : "text-[#142B50] dark:text-slate-300 hover:bg-[#EDF7FD] dark:hover:bg-slate-800"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="sticky-cat-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#142B50] dark:bg-[#164A83] shadow-sm"
                      />
                    )}
                    <Icon
                      className={`relative z-10 w-3.5 h-3.5 ${
                        active ? "text-[#FF7014]" : "text-[#164A83] dark:text-sky-300"
                      }`}
                    />
                    <span className="relative z-10 whitespace-nowrap">{cat.label}</span>
                  </button>
                );
              })}

              {/* On mobile/tablet, show remaining categories inline in horizontal scroll too */}
              <div className="flex lg:hidden items-center gap-1.5 shrink-0">
                {overflowCategories.map((cat) => {
                  const Icon = cat.icon;
                  const active = activeCategory === cat.slug;
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.slug);
                        setVisibleCount(PAGE_SIZE);
                        catalogueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className={`relative shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                        active
                          ? "text-white bg-[#142B50]"
                          : "text-[#142B50] dark:text-slate-300 hover:bg-[#EDF7FD] dark:hover:bg-slate-800"
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 ${
                          active ? "text-[#FF7014]" : "text-[#164A83] dark:text-sky-300"
                        }`}
                      />
                      <span className="whitespace-nowrap">{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop "More" dropdown for extra categories */}
            <div ref={moreDropdownRef} className="relative hidden lg:block shrink-0">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-[13px] font-bold transition-colors ${
                  overflowCategories.some((c) => c.slug === activeCategory)
                    ? "bg-[#142B50] text-white border-[#142B50]"
                    : "bg-[#F4F9FE] dark:bg-slate-900 border-[#164A83]/18 dark:border-slate-700 text-[#142B50] dark:text-slate-200 hover:bg-[#E5F3FC]"
                }`}
              >
                <span>
                  {overflowCategories.find((c) => c.slug === activeCategory)?.label || "More Exams"}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${moreOpen ? "rotate-180" : ""}`}
                />
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-slate-900 border border-[#164A83]/18 dark:border-slate-700 shadow-xl p-2 z-50">
                  {overflowCategories.map((cat) => {
                    const Icon = cat.icon;
                    const active = activeCategory === cat.slug;
                    return (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => {
                          setActiveCategory(cat.slug);
                          setVisibleCount(PAGE_SIZE);
                          setMoreOpen(false);
                          catalogueRef.current?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                          active
                            ? "bg-[#142B50] text-white"
                            : "text-[#142B50] dark:text-slate-200 hover:bg-[#EDF7FD] dark:hover:bg-slate-800"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          <Icon
                            className="w-4 h-4"
                            style={{ color: active ? "#FF7014" : cat.accent }}
                          />
                          {cat.label}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ===================================================================
          SECTION 3 & 4: ALL TEST SERIES CATALOGUE + ADVANCED FILTERS
         =================================================================== */}
      <section
        id="test-series-catalogue"
        ref={catalogueRef}
        className="relative py-14 sm:py-18 lg:py-20 bg-[#F2F8FD] dark:bg-[#081529] scroll-mt-32 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-60 dark:opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(22, 74, 131, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 74, 131, 0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-[#164A83]/30 border border-[#164A83]/15 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                OFFICIAL TEST SERIES CATALOGUE
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em]">
                Explore Our <span className="text-[#FF7014]">Test Series</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium mt-2">
                Choose the right preparation package for your next examination.
              </p>
            </div>

            {/* Sort + Result Count + Mobile Filter Toggle */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowMobileFilters((v) => !v)}
                className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-[#164A83]/20 dark:border-slate-700 text-xs font-bold text-[#142B50] dark:text-white shadow-xs"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#FF7014]" />
                <span>Filters</span>
                {activeFilterChips.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#FF7014] text-white text-[10px]">
                    {activeFilterChips.length}
                  </span>
                )}
              </button>

              <div className="inline-flex items-center gap-2 bg-white dark:bg-slate-900 border border-[#164A83]/15 dark:border-slate-700 rounded-xl px-3 py-2 shadow-xs">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Sort:</span>
                <select
                  aria-label="Sort test series"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent text-xs sm:text-[13px] font-bold text-[#142B50] dark:text-white focus:outline-none cursor-pointer"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="newest">Newest</option>
                  {hasPopularityData && <option value="popularity">Popularity</option>}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* ADVANCED FILTER SIDEBAR (Desktop always visible; Mobile collapsible) */}
            <aside
              className={`lg:col-span-3 bg-white dark:bg-slate-900 rounded-[22px] border border-[#164A83]/15 dark:border-slate-800 p-5 shadow-[0_10px_28px_-14px_rgba(15,34,73,0.1)] space-y-5 ${
                showMobileFilters ? "block" : "hidden lg:block"
              }`}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#142B50] dark:text-white">
                  <Filter className="w-4 h-4 text-[#FF7014]" />
                  <span>Filter Packages</span>
                </div>
                {activeFilterChips.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="text-xs font-bold text-[#FF7014] hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Filter 1: Exam Category */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Exam Category
                </label>
                <select
                  aria-label="Filter by exam category"
                  value={activeCategory}
                  onChange={(e) => {
                    setActiveCategory(e.target.value as ExamCategorySlug);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F4F9FE] dark:bg-slate-800 border border-[#164A83]/15 dark:border-slate-700 text-xs font-bold text-[#142B50] dark:text-white focus:outline-none"
                >
                  {EXAM_CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter 2: Specific Examination */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Specific Examination
                </label>
                <select
                  aria-label="Filter by specific examination"
                  value={selectedExam}
                  onChange={(e) => {
                    setSelectedExam(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F4F9FE] dark:bg-slate-800 border border-[#164A83]/15 dark:border-slate-700 text-xs font-bold text-[#142B50] dark:text-white focus:outline-none"
                >
                  <option value="all">All Examinations</option>
                  {availableExams.map((ex) => (
                    <option key={ex} value={ex}>
                      {ex}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter 3: Price Range */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Price Range (₹)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: "all", label: "All Prices" },
                    { key: "under_500", label: "Under ₹500" },
                    { key: "500_1000", label: "₹500 – ₹1,000" },
                    { key: "above_1000", label: "Above ₹1,000" },
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => {
                        setPriceRange(opt.key as PriceRangeOption);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border text-center transition-colors ${
                        priceRange === opt.key
                          ? "bg-[#142B50] text-white border-[#142B50]"
                          : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#164A83]/40"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filter 4: Product Validity */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Product Validity
                </label>
                <select
                  aria-label="Filter by validity"
                  value={selectedValidity}
                  onChange={(e) => {
                    setSelectedValidity(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F4F9FE] dark:bg-slate-800 border border-[#164A83]/15 dark:border-slate-700 text-xs font-bold text-[#142B50] dark:text-white focus:outline-none"
                >
                  <option value="all">Any Validity</option>
                  {availableValidities.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                  <option value="unspecified">Validity not specified</option>
                </select>
              </div>

              {/* Filter 5: Product Type */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Product Type
                </label>
                <select
                  aria-label="Filter by product type"
                  value={selectedType}
                  onChange={(e) => {
                    setSelectedType(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F4F9FE] dark:bg-slate-800 border border-[#164A83]/15 dark:border-slate-700 text-xs font-bold text-[#142B50] dark:text-white focus:outline-none"
                >
                  <option value="all">All Package Types</option>
                  {availableTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter 6: Included Features */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Included Features
                </div>
                <div className="space-y-2">
                  {[
                    {
                      key: "free_demo",
                      label: "Free Demo Test Available",
                      enabled: hasAnyFreeDemo,
                    },
                    {
                      key: "sectional",
                      label: "Sectional / Subject Quizzes",
                      enabled: hasAnySectional,
                    },
                    {
                      key: "pyq",
                      label: "Previous Year Questions (PYQ)",
                      enabled: hasAnyPyq,
                    },
                  ].map((feat) => (
                    <label
                      key={feat.key}
                      className={`flex items-center justify-between gap-2 text-xs font-semibold ${
                        feat.enabled
                          ? "text-[#142B50] dark:text-slate-200 cursor-pointer"
                          : "text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          disabled={!feat.enabled}
                          checked={selectedFeatures.includes(feat.key)}
                          onChange={() => toggleFeature(feat.key)}
                          className="w-4 h-4 rounded border-slate-300 text-[#FF7014] focus:ring-[#FF7014]"
                        />
                        {feat.label}
                      </span>
                      {!feat.enabled && (
                        <span className="text-[10px] text-slate-400">None</span>
                      )}
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            {/* MAIN PRODUCT GRID */}
            <div className="lg:col-span-9 space-y-5">
              {/* Result Count & Active Filter Chips */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white/90 dark:bg-slate-900/80 rounded-2xl border border-[#164A83]/12 dark:border-slate-800 px-4 py-3">
                <div className="text-xs sm:text-sm font-bold text-[#142B50] dark:text-white">
                  Showing{" "}
                  <span className="text-[#FF7014]">
                    {paginatedProducts.length}
                  </span>{" "}
                  of {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "package" : "packages"}
                </div>

                {activeFilterChips.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {activeFilterChips.map((chip) => (
                      <button
                        key={chip.key}
                        type="button"
                        onClick={chip.clear}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#142B50] dark:text-sky-200 text-[11px] font-bold hover:bg-[#D6ECFC] transition-colors"
                      >
                        <span>{chip.label}</span>
                        <X className="w-3 h-3" />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="text-[11px] font-extrabold text-[#FF7014] hover:underline ml-1"
                    >
                      Clear all
                    </button>
                  </div>
                )}
              </div>

              {/* Loading Skeleton State */}
              {isLoadingCatalog && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {[1, 2, 3].map((s) => (
                    <div
                      key={s}
                      className="rounded-[22px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden animate-pulse"
                    >
                      <div className="h-40 bg-slate-200/70 dark:bg-slate-800" />
                      <div className="p-5 space-y-3">
                        <div className="h-5 w-3/4 bg-slate-200 dark:bg-slate-800 rounded" />
                        <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded" />
                        <div className="grid grid-cols-2 gap-2 pt-2">
                          <div className="h-12 bg-slate-100 dark:bg-slate-800 rounded-xl" />
                          <div className="h-12 bg-slate-100 dark:bg-slate-800 rounded-xl" />
                        </div>
                        <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl mt-4" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Catalog Error State */}
              {!isLoadingCatalog && catalogError && (
                <div className="rounded-[22px] bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 p-8 text-center space-y-3">
                  <h3 className="text-lg font-extrabold text-[#142B50] dark:text-white">
                    Unable to Load Test Series Catalog
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                    {catalogError}
                  </p>
                  <button
                    type="button"
                    onClick={loadCatalog}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#142B50] text-white text-xs font-bold"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retry Loading
                  </button>
                </div>
              )}

              {/* Empty Search / Category / Unavailable State */}
              {!isLoadingCatalog && !catalogError && filteredProducts.length === 0 && (
                <div className="rounded-[24px] bg-white dark:bg-slate-900 border border-dashed border-[#164A83]/25 dark:border-slate-700 p-8 sm:p-12 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center">
                    <Search className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#142B50] dark:text-white">
                    {activeCategory !== "all" && !searchQuery
                      ? `No published packages in ${activeCategoryMeta?.label || "this category"} yet`
                      : "No matching test series found"}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
                    {activeCategory !== "all" && activeCategoryMeta
                      ? `No active paid packages are currently listed for ${activeCategoryMeta.label} in the live catalog. You can explore the ${activeCategoryMeta.label} syllabus hub or clear filters to view all currently published test series.`
                      : "Try adjusting your search keywords or resetting active filters to browse all available test series."}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs font-bold shadow-sm transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Show All Available Packages
                    </button>
                    {activeCategory !== "all" &&
                      activeCategoryMeta &&
                      activeCategoryMeta.hubHref !== "/exams" && (
                        <Link
                          href={activeCategoryMeta.hubHref}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F4F9FE] dark:bg-slate-800 border border-[#164A83]/20 dark:border-slate-700 text-[#142B50] dark:text-white text-xs font-bold hover:bg-[#E5F3FC] transition-colors"
                        >
                          <span>Visit {activeCategoryMeta.label} Hub</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                  </div>
                </div>
              )}

              {/* 3-Col Desktop / 2-Col Tablet / 1-Col Mobile Product Grid */}
              {!isLoadingCatalog && !catalogError && paginatedProducts.length > 0 && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {paginatedProducts.map((product, idx) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        index={idx}
                        isOwned={isProductOwned(product.id)}
                        onViewDetails={openDetails}
                        onBuyNow={handleBuyNow}
                        onGoToDashboard={() => router.push("/dashboard?tab=purchases")}
                      />
                    ))}
                  </div>

                  {hasMore && (
                    <div className="flex flex-wrap justify-center gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                        className="px-7 py-3 rounded-xl bg-white dark:bg-slate-900 border border-[#164A83]/25 dark:border-slate-700 hover:border-[#FF7014] text-[#142B50] dark:text-white font-bold text-xs sm:text-sm shadow-sm transition-colors"
                      >
                        Load More Test Series ({filteredProducts.length - visibleCount} remaining)
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleCount(filteredProducts.length)}
                        className="px-5 py-3 rounded-xl bg-[#142B50] hover:bg-[#164A83] text-white font-bold text-xs sm:text-sm shadow-sm transition-colors"
                      >
                        Show All ({filteredProducts.length})
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <MarketplaceWaveDivider direction="toWhite" />

      {/* ===================================================================
          SECTION 5: PRODUCT PLAN COMPARISON
         =================================================================== */}
      <section className="relative py-16 sm:py-20 bg-white dark:bg-[#060D1A] overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
              PLAN &amp; PACKAGE COMPARISON
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em]">
              Compare <span className="text-[#FF7014]">Packages</span> Side by Side
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium mt-2.5">
              {multiPlanGroups.length > 0
                ? "Compare tiers within the same exam side by side based strictly on verified backend package data."
                : "Compare any two active packages from our live catalog on verified test counts, pricing, and included tests."}
            </p>
          </div>

          {activeMultiPlanGroup ? (
            /* Interactive Multi-Plan Exam Comparison */
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F4F9FE] dark:bg-slate-900 rounded-2xl border border-[#164A83]/15 dark:border-slate-800 p-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#164A83] dark:text-sky-300">
                    Select Exam to Compare Plans
                  </div>
                  <div className="text-sm font-extrabold text-[#142B50] dark:text-white mt-0.5">
                    {activeMultiPlanGroup[0]} ({activeMultiPlanGroup[1].length} Available Plans)
                  </div>
                </div>
                <select
                  aria-label="Select exam to compare plans"
                  value={activeMultiPlanGroup[0]}
                  onChange={(e) => setSelectedCompareExam(e.target.value)}
                  className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-[#164A83]/20 dark:border-slate-700 text-xs sm:text-sm font-bold text-[#142B50] dark:text-white focus:outline-none cursor-pointer"
                >
                  {multiPlanGroups.map(([exName, grp]) => (
                    <option key={exName} value={exName}>
                      {exName} ({grp.length} Plans)
                    </option>
                  ))}
                </select>
              </div>

              {(() => {
                const [examName, plans] = activeMultiPlanGroup;
                const sortedPlans = [...plans].sort((a, b) => a.sellingPrice - b.sellingPrice);
                return (
                  <div
                    key={examName}
                    className="rounded-[24px] border border-[#164A83]/18 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_14px_36px_-18px_rgba(15,34,73,0.16)] overflow-x-auto"
                  >
                    <div className="px-6 py-4 bg-[#142B50] text-white font-extrabold text-sm sm:text-base flex items-center justify-between">
                      <span>{examName} — Plan Comparison</span>
                      <span className="text-xs font-semibold text-sky-200">Verified Package Data</span>
                    </div>
                    <table className="w-full text-left border-collapse min-w-[640px]">
                      <thead>
                        <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-extrabold text-[#142B50] dark:text-white bg-[#F8FBFF] dark:bg-slate-800/40">
                          <th className="p-4 w-1/4">Feature / Metric</th>
                          {sortedPlans.map((plan) => (
                            <th key={plan.id} className="p-4">
                              <div className="flex flex-wrap items-center gap-2">
                                <span>{plan.planTier || plan.title}</span>
                                {plan.isBestValue && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FF7014] text-white text-[10px] font-extrabold">
                                    <Crown className="w-3 h-3" /> Best Value
                                  </span>
                                )}
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                        <tr>
                          <td className="p-4 font-bold text-[#142B50] dark:text-white">Package Title</td>
                          {sortedPlans.map((p) => (
                            <td key={p.id} className="p-4 font-bold text-[#142B50] dark:text-white">{p.title}</td>
                          ))}
                        </tr>
                        <tr>
                          <td className="p-4 font-bold text-[#142B50] dark:text-white">Full Mock Tests</td>
                          {sortedPlans.map((p) => (
                            <td key={p.id} className="p-4 font-bold">{p.fullLengthTestsCount} Full Mocks</td>
                          ))}
                        </tr>
                        <tr>
                          <td className="p-4 font-bold text-[#142B50] dark:text-white">Sectional / Topic Tests</td>
                          {sortedPlans.map((p) => (
                            <td key={p.id} className="p-4">
                              {p.sectionalTestsCount > 0 ? `${p.sectionalTestsCount} Tests` : "Not listed"}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="p-4 font-bold text-[#142B50] dark:text-white">Previous Year Questions</td>
                          {sortedPlans.map((p) => (
                            <td key={p.id} className="p-4">
                              {p.pyqIncluded
                                ? p.pyqCount
                                  ? `${p.pyqCount} PYQs Included`
                                  : "Included"
                                : "Not included"}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="p-4 font-bold text-[#142B50] dark:text-white">Key Highlights</td>
                          {sortedPlans.map((p) => (
                            <td key={p.id} className="p-4 text-xs leading-relaxed">
                              {p.features.length > 0 ? (
                                <ul className="space-y-1">
                                  {p.features.slice(0, 3).map((f) => (
                                    <li key={f} className="flex items-start gap-1.5">
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                      <span>{f}</span>
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                "See package details"
                              )}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="p-4 font-bold text-[#142B50] dark:text-white">Validity</td>
                          {sortedPlans.map((p) => (
                            <td key={p.id} className="p-4">{p.validity || "Not specified"}</td>
                          ))}
                        </tr>
                        <tr>
                          <td className="p-4 font-bold text-[#142B50] dark:text-white">Price</td>
                          {sortedPlans.map((p) => (
                            <td key={p.id} className="p-4">
                              <div className="flex items-baseline gap-2">
                                <span className="font-black text-lg text-[#142B50] dark:text-white">
                                  ₹{p.sellingPrice.toLocaleString("en-IN")}
                                </span>
                                {p.originalPrice && p.originalPrice > p.sellingPrice && (
                                  <span className="text-xs text-slate-400 line-through">
                                    ₹{p.originalPrice.toLocaleString("en-IN")}
                                  </span>
                                )}
                              </div>
                              {p.discountPercent !== null && p.discountPercent > 0 && (
                                <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-extrabold">
                                  Save {p.discountPercent}%
                                </span>
                              )}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="p-4" />
                          {sortedPlans.map((p) => (
                            <td key={p.id} className="p-4">
                              <div className="flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() => openDetails(p)}
                                  className="px-3 py-2 rounded-xl border border-[#164A83]/20 text-xs font-bold text-[#142B50] dark:text-white hover:bg-[#EDF7FD] dark:hover:bg-slate-800"
                                >
                                  Details
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    isProductOwned(p.id)
                                      ? router.push("/dashboard?tab=purchases")
                                      : handleBuyNow(p)
                                  }
                                  className="px-4 py-2 rounded-xl bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs font-bold transition-colors"
                                >
                                  {isProductOwned(p.id) ? "Open Access" : "Buy Now"}
                                </button>
                              </div>
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>
          ) : products.length >= 2 ? (
            /* Honest Side-by-Side Catalog Comparison when each exam has a single tier */
            <div className="max-w-4xl mx-auto rounded-[24px] border border-[#164A83]/18 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_14px_36px_-18px_rgba(15,34,73,0.16)] overflow-hidden">
              <div className="p-4 sm:p-5 bg-[#F4F9FE] dark:bg-slate-800/60 border-b border-[#164A83]/12 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[0, 1].map((slot) => (
                  <div key={slot} className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Compare Package {slot === 0 ? "A" : "B"}
                    </label>
                    <select
                      aria-label={`Select package ${slot === 0 ? "A" : "B"} to compare`}
                      value={compareIds[slot] ?? ""}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setCompareIds((prev) =>
                          slot === 0 ? [val, prev[1]] : [prev[0], val]
                        );
                      }}
                      className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-[#164A83]/15 dark:border-slate-700 text-xs font-bold text-[#142B50] dark:text-white"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title} (₹{p.sellingPrice.toLocaleString("en-IN")})
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-xs font-extrabold text-[#142B50] dark:text-white">
                      <th className="p-4 w-1/3">Catalog Attribute</th>
                      <th className="p-4">{comparedProductA?.title || "—"}</th>
                      <th className="p-4">{comparedProductB?.title || "—"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                    <tr>
                      <td className="p-4 font-bold text-[#142B50] dark:text-white">Category / Exam</td>
                      <td className="p-4">{comparedProductA?.categoryDisplay || "—"}</td>
                      <td className="p-4">{comparedProductB?.categoryDisplay || "—"}</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-[#142B50] dark:text-white">Total Tests</td>
                      <td className="p-4 font-bold">{comparedProductA ? `${comparedProductA.totalTests} Tests` : "—"}</td>
                      <td className="p-4 font-bold">{comparedProductB ? `${comparedProductB.totalTests} Tests` : "—"}</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-[#142B50] dark:text-white">Sectional / Quizzes</td>
                      <td className="p-4">
                        {comparedProductA
                          ? comparedProductA.sectionalTestsCount > 0
                            ? `${comparedProductA.sectionalTestsCount} Linked`
                            : "Not listed"
                          : "—"}
                      </td>
                      <td className="p-4">
                        {comparedProductB
                          ? comparedProductB.sectionalTestsCount > 0
                            ? `${comparedProductB.sectionalTestsCount} Linked`
                            : "Not listed"
                          : "—"}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-[#142B50] dark:text-white">Free Preview Tests</td>
                      <td className="p-4">
                        {comparedProductA
                          ? comparedProductA.freeTestsCount > 0
                            ? `${comparedProductA.freeTestsCount} Free`
                            : "None listed"
                          : "—"}
                      </td>
                      <td className="p-4">
                        {comparedProductB
                          ? comparedProductB.freeTestsCount > 0
                            ? `${comparedProductB.freeTestsCount} Free`
                            : "None listed"
                          : "—"}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-[#142B50] dark:text-white">Validity</td>
                      <td className="p-4">{comparedProductA?.validity || "Not specified"}</td>
                      <td className="p-4">{comparedProductB?.validity || "Not specified"}</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-[#142B50] dark:text-white">Selling Price</td>
                      <td className="p-4 font-black text-lg text-[#142B50] dark:text-white">
                        {comparedProductA ? `₹${comparedProductA.sellingPrice.toLocaleString("en-IN")}` : "—"}
                      </td>
                      <td className="p-4 font-black text-lg text-[#142B50] dark:text-white">
                        {comparedProductB ? `₹${comparedProductB.sellingPrice.toLocaleString("en-IN")}` : "—"}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-4" />
                      {[comparedProductA, comparedProductB].map((item, i) => (
                        <td key={i} className="p-4">
                          {item && (
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => openDetails(item)}
                                className="px-3 py-2 rounded-xl border border-[#164A83]/20 text-xs font-bold text-[#142B50] dark:text-white hover:bg-[#EDF7FD] dark:hover:bg-slate-800"
                              >
                                View Details
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  isProductOwned(item.id)
                                    ? router.push("/dashboard?tab=purchases")
                                    : handleBuyNow(item)
                                }
                                className="px-4 py-2 rounded-xl bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs font-bold"
                              >
                                {isProductOwned(item.id) ? "Open Access" : "Buy Now"}
                              </button>
                            </div>
                          )}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="max-w-xl mx-auto rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-sm text-slate-600 dark:text-slate-300">
              Plan comparison appears automatically when two or more active packages or tiers are published in the catalog.
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================
          SECTION 6: WHY CHOOSE EXAMBOOST? (SPLIT INTERACTIVE LAYOUT)
         =================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-[#F2F8FD] dark:bg-[#081529] overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 5 cols: Interactive Benefit List */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#164A83]/30 border border-[#164A83]/15 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF7014]" />
                  WHY EXAMBOOST
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em]">
                  More Than Just <span className="text-[#FF7014]">Mock Tests.</span>
                </h2>
              </div>

              <div className="space-y-3">
                {WHY_CHOOSE_BENEFITS.map((benefit, idx) => {
                  const Icon = benefit.icon;
                  const active = activeBenefitIdx === idx;
                  return (
                    <button
                      key={benefit.title}
                      type="button"
                      onClick={() => setActiveBenefitIdx(idx)}
                      className={`w-full text-left rounded-[18px] p-4 sm:p-5 border transition-all flex items-start gap-4 ${
                        active
                          ? "bg-white dark:bg-slate-900 border-[#164A83]/35 shadow-[0_14px_32px_-16px_rgba(15,34,73,0.2)]"
                          : "bg-white/60 dark:bg-slate-900/50 border-slate-200/80 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900"
                      }`}
                    >
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? "bg-[#FF7014] text-white"
                            : "bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
                          {benefit.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed mt-1">
                          {benefit.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 7 cols: Interactive Preview Showcase */}
            <div className="lg:col-span-7">
              <WhyChooseInteractiveGraphic activeIndex={activeBenefitIdx} />
            </div>
          </div>
        </div>
      </section>

      <MarketplaceWaveDivider direction="toWhite" />

      {/* ===================================================================
          SECTION 7: FAQ AND PURCHASE ASSISTANCE
         =================================================================== */}
      <section className="relative py-16 sm:py-20 bg-white dark:bg-[#060D1A] overflow-hidden border-b border-slate-200/70 dark:border-slate-800/70">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 cols: FAQ Accordion */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5F3FC] dark:bg-[#164A83]/25 border border-[#164A83]/15 text-[#164A83] dark:text-sky-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-3">
                  <HelpCircle className="w-3.5 h-3.5 text-[#FF7014]" />
                  PURCHASE ASSISTANCE
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em]">
                  Frequently Asked <span className="text-[#FF7014]">Questions</span>
                </h2>
              </div>

              <div className="space-y-3">
                {MARKETPLACE_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-[18px] border border-[#164A83]/14 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full p-5 text-left flex items-center justify-between gap-4 font-extrabold text-sm sm:text-base text-[#142B50] dark:text-white"
                      >
                        <span>{faq.q}</span>
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? "bg-[#FF7014] text-white"
                              : "bg-[#E5F3FC] dark:bg-slate-800 text-[#164A83] dark:text-sky-300"
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed space-y-2.5 border-t border-slate-100 dark:border-slate-800 pt-3">
                              <p>{faq.a}</p>
                              {faq.linkHref && faq.linkLabel && (
                                <Link
                                  href={faq.linkHref}
                                  className="inline-flex items-center gap-1 text-xs font-extrabold text-[#164A83] dark:text-sky-300 hover:text-[#FF7014]"
                                >
                                  <span>{faq.linkLabel}</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 5 cols: Customer Support Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="rounded-[24px] bg-gradient-to-br from-[#142B50] via-[#163A6B] to-[#0F2249] text-white p-6 sm:p-8 shadow-[0_24px_50px_-20px_rgba(15,34,73,0.45)] border border-white/10 space-y-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#FF7014] text-white flex items-center justify-center shrink-0">
                    <Headphones className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
                      Student Support Desk
                    </div>
                    <h3 className="text-xl font-extrabold">Need Help Choosing or Paying?</h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-sky-100/85 font-medium leading-relaxed">
                  Reach our support and billing team directly for test series guidance, payment confirmation, or account access queries.
                </p>

                <div className="space-y-3 text-xs sm:text-sm">
                  <a
                    href="mailto:support@examboost.in"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#FF9A52] shrink-0" />
                    <div>
                      <div className="font-bold">support@examboost.in</div>
                      <div className="text-[11px] text-sky-200">General &amp; account support</div>
                    </div>
                  </a>

                  <a
                    href="mailto:billing@examboost.com"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <div className="font-bold">billing@examboost.com</div>
                      <div className="text-[11px] text-sky-200">Payment &amp; refund escalation (48h window)</div>
                    </div>
                  </a>

                  <a
                    href="tel:18001234567"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-sky-300 shrink-0" />
                    <div>
                      <div className="font-bold">1800-123-4567 / +91 89299 89312</div>
                      <div className="text-[11px] text-sky-200">Mon – Sat: 9:00 AM to 8:00 PM</div>
                    </div>
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="flex-1 py-3 px-4 rounded-xl bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-xs sm:text-sm text-center transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <span>Contact Support</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/refund"
                    className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm text-center transition-colors"
                  >
                    Refund Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketplaceWaveDivider direction="toSoftBlue" />

      {/* ===================================================================
          SECTION 8: FINAL CTA BANNER
         =================================================================== */}
      <section className="relative py-14 sm:py-20 bg-gradient-to-b from-[#F2F8FD] via-[#E5F3FC] to-[#F2F8FD] dark:from-[#081529] dark:via-[#0D2140] dark:to-[#081529] overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1320px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#164A83]/35 border border-[#164A83]/15 text-[#164A83] dark:text-sky-200 text-[11px] font-bold tracking-[0.14em] uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#FF7014]" />
                START YOUR NEXT ATTEMPT
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold text-[#142B50] dark:text-white tracking-[-0.025em] leading-[1.1]">
                Your Next Attempt{" "}
                <span className="text-[#FF7014]">Starts Here.</span>
              </h2>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium leading-relaxed max-w-xl">
                Choose your test series, practice consistently and move closer to your goals.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    catalogueRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-sm sm:text-[15px] px-7 py-3.5 rounded-[12px] shadow-[0_12px_26px_-10px_rgba(255,112,20,0.65)] transition-all hover:-translate-y-0.5"
                >
                  <span>Explore Test Series</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  href="/free-mock-tests"
                  className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900 hover:bg-[#142B50] hover:text-white dark:hover:bg-[#164A83] text-[#142B50] dark:text-white font-bold text-sm sm:text-[15px] px-6 py-3.5 rounded-[12px] border border-[#164A83]/20 dark:border-slate-700 transition-colors"
                >
                  <span>Start Practicing</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MarketplaceRocket3DScene />
            </div>
          </div>
        </div>
      </section>

      <MarketplaceWaveDivider direction="toWhite" />

      {/* PRODUCT DETAILS MODAL */}
      <ProductDetailsModal
        product={detailProduct}
        isOwned={detailProduct ? isProductOwned(detailProduct.id) : false}
        onClose={closeDetails}
        onBuyNow={(prod) => {
          closeDetails();
          handleBuyNow(prod);
        }}
        onGoToDashboard={() => {
          closeDetails();
          router.push("/dashboard?tab=purchases");
        }}
      />

      {/* CHECKOUT & ORDER CONFIRMATION MODALS */}
      <CheckoutModals
        state={checkoutState}
        onClose={() => setCheckoutState({ stage: "idle" })}
        onConfirmPay={executeRazorpayCheckout}
        onRetry={executeRazorpayCheckout}
        onGoToDashboard={() => {
          setCheckoutState({ stage: "idle" });
          router.push("/dashboard?tab=purchases");
        }}
      />
    </div>
  );
}
