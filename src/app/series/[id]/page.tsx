"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { getSupabaseClient } from "@/lib/supabaseClient";
import {
  ENGINEERING_PLAN_BY_SERIES_ID,
  ENGINEERING_PLAN_SPECS,
  ORDERED_ENGINEERING_PLANS,
  ORDERED_JEE_ADVANCED_PLANS,
  ORDERED_JEE_MAIN_PLANS,
  resolveEngineeringSeriesId,
  type EngineeringPlanSpec,
} from "@/lib/engineeringPlans";
import {
  MEDICAL_PLAN_BY_SERIES_ID,
  MEDICAL_PLAN_SPECS,
  ORDERED_MEDICAL_PLANS,
  resolveMedicalSeriesId,
  type MedicalPlanSpec,
} from "@/lib/medicalPlans";
import {
  CPA_PLAN_BY_SERIES_ID,
  ORDERED_CPA_PLANS,
  ORDERED_CPA_SECTION_PACKS,
  resolveCpaSeriesId,
  type CpaPlanSpec,
} from "@/lib/cpaPlans";
import { getCpaPaperConfig } from "@/app/test/[testId]/cpaBlueprintConfig";
import { InstallAppInlineButton } from "@/components/PwaInstallManager";
type SeriesPlanSpec = EngineeringPlanSpec | MedicalPlanSpec | CpaPlanSpec;
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Cpu,
  Download,
  FileCheck2,
  HelpCircle,
  Lock,
  MailCheck,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { downloadStudentReceiptPdf } from "@/lib/downloadReceiptClient";

interface SeriesTierOption {
  id: string;
  label: string;
  badge?: string;
  price: number;
  originalPrice: number;
  highlight: string;
  extraFeatures: string[];
}

interface MockSeriesConfig {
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
  tiers?: SeriesTierOption[];
  planSpec?: SeriesPlanSpec;
}

const buildPlanMockEntry = (spec: SeriesPlanSpec): MockSeriesConfig => ({
  title: spec.title,
  exam: spec.examLabel,
  price: spec.priceInr,
  originalPrice: spec.originalPriceInr,
  description: `${spec.headlineCountText} (${spec.billingLabel} • ${spec.validityLabel}). ${spec.tagline}`,
  features: spec.features,
  testCount: spec.totalPapers,
  imageUrl: "",
  rating: 4.9,
  ratingCount: spec.badgeText || "Verified",
  planSpec: spec,
});

const getAnyPlanSpec = (id: string): SeriesPlanSpec | undefined =>
  CPA_PLAN_BY_SERIES_ID[id] ||
  MEDICAL_PLAN_BY_SERIES_ID[id] ||
  ENGINEERING_PLAN_BY_SERIES_ID[id];

const MOCK_DB: Record<string, MockSeriesConfig> = {
  "mock-eng-main-basic": buildPlanMockEntry(ENGINEERING_PLAN_SPECS.basic),
  "mock-eng-main-premium": buildPlanMockEntry(ENGINEERING_PLAN_SPECS.premium),
  "mock-eng-main-elite": buildPlanMockEntry(ENGINEERING_PLAN_SPECS.elite),
  "mock-eng-adv-basic": buildPlanMockEntry(ORDERED_JEE_ADVANCED_PLANS[0]),
  "mock-eng-adv-premium": buildPlanMockEntry(ORDERED_JEE_ADVANCED_PLANS[1]),
  "mock-eng-adv-elite": buildPlanMockEntry(ORDERED_JEE_ADVANCED_PLANS[2]),
  "mock-eng-basic": buildPlanMockEntry(ENGINEERING_PLAN_SPECS.basic),
  "mock-eng-premium": buildPlanMockEntry(ENGINEERING_PLAN_SPECS.premium),
  "mock-eng-elite": buildPlanMockEntry(ENGINEERING_PLAN_SPECS.elite),
  "mock-eng-1": buildPlanMockEntry(ENGINEERING_PLAN_SPECS.premium),
  "mock-eng-2": buildPlanMockEntry(ORDERED_JEE_ADVANCED_PLANS[1]),
  "mock-med-neet-basic": buildPlanMockEntry(ORDERED_MEDICAL_PLANS[0]),
  "mock-med-neet-premium": buildPlanMockEntry(ORDERED_MEDICAL_PLANS[1]),
  "mock-med-neet-elite": buildPlanMockEntry(ORDERED_MEDICAL_PLANS[2]),
  "mock-med-basic": buildPlanMockEntry(ORDERED_MEDICAL_PLANS[0]),
  "mock-med-premium": buildPlanMockEntry(ORDERED_MEDICAL_PLANS[1]),
  "mock-med-elite": buildPlanMockEntry(ORDERED_MEDICAL_PLANS[2]),
  "mock-med-1": buildPlanMockEntry(ORDERED_MEDICAL_PLANS[1]),
  "67": buildPlanMockEntry(ORDERED_MEDICAL_PLANS[0]),
  "68": buildPlanMockEntry(ORDERED_MEDICAL_PLANS[1]),
  "69": buildPlanMockEntry(ORDERED_MEDICAL_PLANS[2]),
  "mock-cpa-basic": buildPlanMockEntry(ORDERED_CPA_PLANS[0]),
  "mock-cpa-premium": buildPlanMockEntry(ORDERED_CPA_PLANS[1]),
  "mock-cpa-elite": buildPlanMockEntry(ORDERED_CPA_PLANS[2]),
  "us-cpa-basic": buildPlanMockEntry(ORDERED_CPA_PLANS[0]),
  "us-cpa-premium": buildPlanMockEntry(ORDERED_CPA_PLANS[1]),
  "us-cpa-elite": buildPlanMockEntry(ORDERED_CPA_PLANS[2]),
  "70": buildPlanMockEntry(ORDERED_CPA_PLANS[0]),
  "55": buildPlanMockEntry(ORDERED_CPA_PLANS[1]),
  "56": buildPlanMockEntry(ORDERED_CPA_PLANS[2]),
  "mock-cpa-far-pack": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[0]),
  "mock-cpa-aud-pack": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[1]),
  "mock-cpa-reg-pack": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[2]),
  "mock-cpa-bar-pack": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[3]),
  "mock-cpa-isc-pack": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[4]),
  "mock-cpa-tcp-pack": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[5]),
  "71": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[0]),
  "72": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[1]),
  "73": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[2]),
  "74": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[3]),
  "75": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[4]),
  "76": buildPlanMockEntry(ORDERED_CPA_SECTION_PACKS[5]),
};

const SERIES_FAQS = [
  {
    q: "Is Test 01 really free without creating an account?",
    a: "Yes. Click 'Start Free Mock' to launch Test 01 directly inside our real CBT exam interface with full timer, question palette, and instant post-test solutions—no login or card required.",
  },
  {
    q: "What is the difference between Basic (₹499), Premium (₹999), and Elite (₹1,499)?",
    a: "All six products (3 JEE Main plans + 3 JEE Advanced plans) are one-time purchases valid till the 2027 exam cycle. Basic includes 20 papers with standard explanations and basic score analysis. Premium includes 40 papers plus step-by-step solutions, Mistake Notebook, and time management analytics. Elite includes 60 papers plus the AI Custom Test Builder with 20 AI custom test credits (1 credit generates 1 customized practice test).",
  },
  {
    q: "How are JEE Advanced Paper 1 and Paper 2 structured?",
    a: "For JEE Advanced, every complete full-length mock session pairs Paper 1 and Paper 2 together: Basic provides 6 full-length papers (3 complete Paper 1 + Paper 2 sessions), Premium provides 12 full-length papers (6 complete sessions), and Elite provides 20 full-length papers (10 complete sessions). All PYQs are actual previous-year papers.",
  },
  {
    q: "Are video lectures or recorded classes included?",
    a: "No. ExamBoost is strictly an online test series, PYQ, and analytics platform—focused completely on exam-accurate CBT practice and clear step-by-step written solutions.",
  },
  {
    q: "How many times can I reattempt the mock tests?",
    a: "Once unlocked, you get unlimited reattempts across all tests in your series until the 2027 examination cycle ends, with updated accuracy and timing breakdowns on each attempt.",
  },
];

const MEDICAL_SERIES_FAQS = [
  {
    q: "Is Test 01 really free without creating an account?",
    a: "Yes. Click 'Start Free Mock' to launch Test 01 (180 Questions · 720 Marks NTA NEET pattern) inside our exam interface—no login or card required.",
  },
  {
    q: "What is the difference between NEET UG Basic (₹699), Premium (₹1,199), and Elite (₹1,799)?",
    a: "All three plans are one-time purchases valid till the NEET UG 2027 exam cycle. Basic (₹699) includes 25 papers (10 Chapter + 5 Part + 5 Full 180Q Mocks + 5 Actual PYQs). Premium (₹1,199) doubles the bank to 50 papers with step-by-step NCERT solutions, Mistake Notebook, and speed analytics. Elite (₹1,799) gives 80 papers plus the AI Custom NCERT Test Builder with 20 AI custom test credits.",
  },
  {
    q: "Are Statement-I/II and Assertion-Reason biology questions included?",
    a: "Yes. Questions strictly align with NCERT Class 11 & 12 across Physics, Chemistry, Botany, and Zoology, including Statement-I/II, Assertion-Reason, Match-the-Column, and NCERT diagram items.",
  },
  {
    q: "Are video lectures or recorded classes included?",
    a: "No. ExamBoost is strictly an online test series, PYQ, and analytics platform—focused completely on exam-accurate practice and clear step-by-step written solutions.",
  },
  {
    q: "How many times can I reattempt the mock tests?",
    a: "Once unlocked, you get unlimited reattempts across all tests in your series until the NEET UG 2027 examination cycle ends.",
  },
];

const CPA_SERIES_FAQS = [
  {
    q: "Do these US CPA packs cover Core + Discipline sections under AICPA CPA Evolution?",
    a: "Yes. Every US CPA tier (Basic ₹999, Premium ₹1,999, Elite ₹2,999) covers Core FAR, AUD, and REG plus full practice sets across BAR, ISC, and TCP discipline tracks.",
  },
  {
    q: "What is the difference between US CPA Basic (₹999), Premium (₹1,999), and Elite (₹2,999)?",
    a: "Basic (₹999 • 12 Months) includes 25 assessments (10 MCQ drills + 5 TBS sets + 6 4-Hr mocks + 4 AICPA released sets). Premium (₹1,999 • 18 Months) doubles this to 50 assessments with ASC/GAAS/IRC walkthroughs, Mistake Notebook, and Testlet 1–5 pacing analytics. Elite (₹2,999 • 24 Months) gives 80 assessments plus AI Custom CPA Test Builder with 20 AI custom test credits.",
  },
  {
    q: "Are Task-Based Simulations (TBS) included alongside MCQs?",
    a: "Yes. All full-length mocks and dedicated TBS sets mirror the 50% MCQ + 50% TBS AICPA scoring calibration, covering multi-exhibit computations, audit opinions, and tax basis worksheets.",
  },
  {
    q: "How many times can I reattempt the simulated CPA exams?",
    a: "Unlimited reattempts across all assessments in your pack during your 12, 18, or 24-month validity window.",
  },
];

export default function SeriesPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const seriesId = (params.id as string) || "mock-eng-1";

  const [dbCourseData, setDbCourseData] = useState<MockSeriesConfig | null>(
    null
  );
  const [isNumericDbId] = useState(() => /^\d+$/.test(seriesId));

  const courseData: MockSeriesConfig = dbCourseData ||
    MOCK_DB[seriesId] || {
      title: isNumericDbId
        ? "Loading Test Series..."
        : "Premium Mock Test Series",
      exam: "Preparation",
      price: isNumericDbId ? 0 : 799,
      originalPrice: isNumericDbId ? 0 : 1499,
      description:
        "Full-length mock tests designed by subject experts with real CBT exam simulation and written solutions.",
      features: [
        "Full-Length Examination Mocks",
        "Detailed Step-by-Step Written Solutions",
        "Subject & Chapter Accuracy Analytics",
        "Unlimited Re-attempts",
      ],
      imageUrl: "",
      testCount: 0,
      rating: 4.8,
      ratingCount: "Verified",
    };

  const [selectedTierId, setSelectedTierId] = useState<string>("premium");
  const [activeTab, setActiveTab] = useState<"tests" | "syllabus">("tests");
  const [testFilter, setTestFilter] = useState<string>("all");
  const [sectionFilter, setSectionFilter] = useState<string>("ALL");
  const [showAllTests, setShowAllTests] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isClient, setIsClient] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [userEmail, setUserEmail] = useState<string>("");
  const [checkoutModal, setCheckoutModal] = useState<
    | { stage: "idle" }
    | { stage: "summary" }
    | { stage: "processing" }
    | {
        stage: "success";
        orderId: string;
        paymentId: string;
        amountPaid: number;
        emailSent?: boolean;
        emailTo?: string;
      }
    | { stage: "error"; message: string }
  >({ stage: "idle" });
  const [isDownloadingReceipt, setIsDownloadingReceipt] = useState(false);
  const [receiptDownloadError, setReceiptDownloadError] = useState("");

  useEffect(() => {
    if (courseData.tiers && courseData.tiers.length > 0) {
      const hasCurrent = courseData.tiers.some((t) => t.id === selectedTierId);
      if (!hasCurrent) {
        setSelectedTierId(courseData.tiers[0].id);
      }
    }
  }, [courseData.tiers, selectedTierId]);

  const activeTier =
    courseData.tiers?.find((t) => t.id === selectedTierId) ||
    courseData.tiers?.[0] ||
    null;

  const activePrice = activeTier ? activeTier.price : courseData.price;
  const activeOriginalPrice = activeTier
    ? activeTier.originalPrice
    : courseData.originalPrice;
  const activeFeatures = activeTier
    ? activeTier.extraFeatures
    : courseData.features;

  useEffect(() => {
    setIsClient(true);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    if (isNumericDbId) {
      fetch("/api/test-series", { cache: "no-store" })
        .then((r) => r.json())
        .then((json) => {
          if (!json?.success || !Array.isArray(json.products)) return;
          const match = json.products.find(
            (p: any) => String(p.id) === seriesId
          );
          if (match) {
            setDbCourseData({
              title: match.title,
              exam:
                match.examDisplay || match.categoryDisplay || "Competitive Exam",
              price: Number(match.sellingPrice),
              originalPrice:
                match.originalPrice !== null ? Number(match.originalPrice) : 0,
              description:
                match.description || "Official ExamBoost test series package.",
              features: match.features?.length
                ? match.features
                : [
                    `${match.totalTests} Tests Included`,
                    "Instant Account Unlock on Purchase",
                  ],
              testCount: Number(match.totalTests || 0),
              imageUrl: match.thumbnailUrl || "",
              rating: 4.9,
              ratingCount: match.planTier || "Verified",
              planSpec: getAnyPlanSpec(seriesId),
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
        setUserEmail(auth.session.user.email || "");
        const numExtracted = String(seriesId).replace(/[^0-9]/g, "");
        const resolvedDbId =
          resolveCpaSeriesId(seriesId) ??
          resolveMedicalSeriesId(seriesId) ??
          resolveEngineeringSeriesId(seriesId) ??
          getAnyPlanSpec(seriesId)?.dbSeriesId ??
          (numExtracted ? parseInt(numExtracted, 10) : -1);

        const { data: purchases } = await supabase
          .from("purchases")
          .select("id")
          .eq("user_id", auth.session.user.id)
          .eq("status", "success")
          .in("series_id", [0, resolvedDbId]);

        if (purchases && purchases.length > 0) {
          setIsPurchased(true);
        } else if (searchParams?.get("buy") === "1") {
          setCheckoutModal({ stage: "summary" });
        }
      }
    };
    checkPurchase();
  }, [seriesId, isNumericDbId, searchParams]);

  const initiatePayment = () => {
    if (!userId) {
      setShowLoginModal(true);
      return;
    }
    setCheckoutModal({ stage: "summary" });
  };

  const executePurchaseFlow = async () => {
    if (!userId) {
      setShowLoginModal(true);
      return;
    }
    setIsCheckoutLoading(true);
    setCheckoutModal({ stage: "processing" });

    try {
      const supabase = getSupabaseClient();
      const sessionRes = supabase ? await supabase.auth.getSession() : null;
      const accessToken = sessionRes?.data?.session?.access_token;
      if (!accessToken) {
        setIsCheckoutLoading(false);
        setCheckoutModal({ stage: "idle" });
        setShowLoginModal(true);
        return;
      }

      const targetSeriesPayload = isNumericDbId
        ? { seriesId: Number(seriesId), currency: "INR" }
        : planSpec?.dbSeriesId
          ? { seriesId: planSpec.dbSeriesId, currency: "INR" }
          : {
              amount: activePrice,
              courseId: activeTier ? `${seriesId}-${activeTier.id}` : seriesId,
            };

      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(targetSeriesPayload),
      });
      const orderData = await orderRes.json();

      if (orderData?.code === "ALREADY_PURCHASED") {
        setIsPurchased(true);
        setIsCheckoutLoading(false);
        setCheckoutModal({
          stage: "success",
          orderId: "EXISTING",
          paymentId: "ACTIVE",
          amountPaid: activePrice,
        });
        return;
      }

      const shouldUseSandbox =
        (!orderRes.ok && orderData?.code === "GATEWAY_UNCONFIGURED") ||
        orderData?.sandboxAvailable ||
        !process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

      if (shouldUseSandbox) {
        const completeRes = await fetch("/api/checkout/complete", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            seriesId: planSpec?.dbSeriesId ?? (isNumericDbId ? Number(seriesId) : seriesId),
          }),
        });
        const completeJson = await completeRes.json();
        if (!completeRes.ok || !completeJson?.success) {
          setCheckoutModal({
            stage: "error",
            message: completeJson?.error || "Could not complete purchase.",
          });
          setIsCheckoutLoading(false);
          return;
        }
        setIsPurchased(true);
        setIsCheckoutLoading(false);
        setReceiptDownloadError("");
        setCheckoutModal({
          stage: "success",
          orderId: completeJson.purchase?.order_id || "ORD-CONFIRMED",
          paymentId: completeJson.purchase?.payment_id || "PAY-CONFIRMED",
          amountPaid: Number(completeJson.product?.priceInr ?? activePrice),
          emailSent: Boolean(completeJson.emailReceipt?.sent),
          emailTo: completeJson.emailReceipt?.to || userEmail || undefined,
        });
        return;
      }

      if (!orderData.success || !orderData.order) {
        setCheckoutModal({
          stage: "error",
          message: orderData.error || "Order creation failed.",
        });
        setIsCheckoutLoading(false);
        return;
      }

      if (typeof window === "undefined" || !(window as any).Razorpay) {
        setCheckoutModal({
          stage: "error",
          message: "Payment script failed to load. Please refresh and try again.",
        });
        setIsCheckoutLoading(false);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "ExamBoost",
        description: activeTier
          ? `${courseData.title} (${activeTier.label})`
          : courseData.title,
        order_id: orderData.order.id,
        handler: async function (response: any) {
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              userId: userId,
              seriesId:
                planSpec?.dbSeriesId ?? (isNumericDbId ? Number(seriesId) : seriesId),
              amount: activePrice,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyData.success) {
            setIsPurchased(true);
            setReceiptDownloadError("");
            setCheckoutModal({
              stage: "success",
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              amountPaid: activePrice,
              emailSent: Boolean(verifyData.emailReceipt?.sent),
              emailTo: verifyData.emailReceipt?.to || userEmail || undefined,
            });
          } else {
            setCheckoutModal({
              stage: "error",
              message: `Payment verification failed: ${verifyData.error}`,
            });
          }
          setIsCheckoutLoading(false);
        },
        prefill: {
          name: "Student",
          email: userEmail || "student@examboost.in",
          contact: "9999999999",
        },
        theme: { color: "#164A83" },
        modal: {
          ondismiss: function () {
            setIsCheckoutLoading(false);
            setCheckoutModal({ stage: "idle" });
          },
        },
      };

      const rzp1 = new (window as any).Razorpay(options);
      rzp1.on("payment.failed", function (response: any) {
        setCheckoutModal({
          stage: "error",
          message: "Payment Failed: " + response.error.description,
        });
        setIsCheckoutLoading(false);
      });
      rzp1.open();
    } catch (error: any) {
      console.error("Payment Error:", error);
      setCheckoutModal({
        stage: "error",
        message: error?.message || "Something went wrong during checkout.",
      });
      setIsCheckoutLoading(false);
    }
  };

  const startTestDirectly = (testId: string) => {
    router.push(`/test/${testId}/instructions`);
  };

  const planSpec = getAnyPlanSpec(seriesId) || courseData.planSpec;

  interface GeneratedSeriesTest {
    id: string;
    number: number;
    categoryKey: string;
    categoryLabel: string;
    title: string;
    questions: number;
    marks: number;
    duration: string;
    isFree: boolean;
    isLocked: boolean;
    freePaperNote?: string;
    sessionNumber?: number;
    paperNumber?: 1 | 2;
  }

  const tests: GeneratedSeriesTest[] = (() => {
    if (planSpec) {
      const list: GeneratedSeriesTest[] = [];
      let globalIdx = 0;
      const isAdv = planSpec.examTrack === "jee-advanced";

      // Order Full-length mocks first so Paper 01 / Session 01 Free Mock appears right at top
      const orderedCats = [...planSpec.breakdown].sort((a, b) => {
        if (a.key === "full-mock") return -1;
        if (b.key === "full-mock") return 1;
        return 0;
      });

      orderedCats.forEach((cat) => {
        for (let i = 1; i <= cat.count; i++) {
          globalIdx++;
          const isCpa = planSpec.examTrack === "us-cpa";
          const isNeet = planSpec.examTrack === "neet-ug";
          const isAdvPairedFullMock = isAdv && cat.key === "full-mock";
          const sessionNum = isAdvPairedFullMock ? Math.ceil(i / 2) : undefined;
          const paperNum: 1 | 2 | undefined = isAdvPairedFullMock
            ? i % 2 === 1
              ? 1
              : 2
            : undefined;

          const isFreeDemo = isAdvPairedFullMock
            ? i <= 2
            : cat.key === "full-mock" && i === 1;
          const isPartial =
            cat.key === "chapter" ||
            cat.key === "part-syllabus" ||
            cat.key === "mcq-drill" ||
            cat.key === "tbs-set";

          const testId = isFreeDemo
            ? isAdv
              ? `mock-eng-2-test-${i}`
              : planSpec.freeMockTestId
            : `${planSpec.seriesId}-test-${globalIdx}`;

          const cpaSpec = isCpa ? getCpaPaperConfig(testId) : null;

          const catTitle = isCpa && cpaSpec
            ? cpaSpec.paperTitle.replace(/^US CPA (Basic|Premium|Elite|[A-Z]{3} Pack) — /, "")
            : cat.key === "full-mock"
              ? isAdv
                ? `JEE Advanced Mock Session ${String(sessionNum).padStart(2, "0")} — Paper ${paperNum}`
                : isNeet
                  ? `NEET UG Full-Length Mock ${String(i).padStart(2, "0")}`
                  : `JEE Main Full-Length Mock ${String(i).padStart(2, "0")}`
              : cat.key === "chapter"
                ? `${planSpec.examLabel} Chapter-wise Test ${String(i).padStart(2, "0")}`
                : cat.key === "part-syllabus"
                  ? `${planSpec.examLabel} Part-Syllabus Test ${String(i).padStart(2, "0")}`
                  : `Actual ${planSpec.examLabel} PYQ Paper ${String(i).padStart(2, "0")}`;

          const questionsCount = isCpa && cpaSpec
            ? cpaSpec.totalQuestions
            : isNeet
              ? isPartial
                ? 45
                : 180
              : isPartial
                ? 30
                : isAdv
                  ? 54
                  : 75;
          const marksCount = isCpa && cpaSpec
            ? cpaSpec.maxScaledScore
            : isNeet
              ? isPartial
                ? 180
                : 720
              : isPartial
                ? 120
                : isAdv
                  ? 180
                  : 300;
          const durationText = isCpa && cpaSpec
            ? `${cpaSpec.durationMinutes} Mins`
            : isNeet
              ? isPartial
                ? "45 Mins"
                : "180 Mins"
              : isPartial
                ? "60 Mins"
                : "180 Mins";

          list.push({
            id: testId,
            number: globalIdx,
            categoryKey: cat.key,
            categoryLabel: cat.label,
            title: isFreeDemo ? `${catTitle} • Free Trial` : catTitle,
            questions: questionsCount,
            marks: marksCount,
            duration: durationText,
            isFree: isFreeDemo,
            isLocked: isFreeDemo ? false : !isPurchased,
            freePaperNote: isFreeDemo
              ? isAdv
                ? "Paper 1 + Paper 2 Free Session"
                : planSpec.freeMockSetLabel
              : cat.key === "pyq"
                ? "Actual Previous Year Paper"
                : cat.key === "aicpa-released"
                  ? "AICPA Blueprint Released Set"
                  : undefined,
            sessionNumber: sessionNum,
            paperNumber: paperNum,
          });
        }
      });
      return list;
    }

    return Array.from({ length: courseData.testCount }).map((_, i) => ({
      id: `${seriesId}-test-${i + 1}`,
      number: i + 1,
      categoryKey: "full-mock",
      categoryLabel: "Full-length mocks",
      title: `${courseData.exam === "Engineering" ? "JEE" : courseData.exam} Full Mock Test ${String(i + 1).padStart(2, "0")}`,
      questions:
        courseData.exam === "Medical"
          ? 180
          : courseData.exam === "Engineering"
            ? 75
            : 100,
      marks:
        courseData.exam === "Medical"
          ? 720
          : courseData.exam === "Engineering"
            ? 300
            : 100,
      duration: "180 Mins",
      isFree: i === 0,
      isLocked: i === 0 ? false : !isPurchased,
    }));
  })();

  const isJeeAdvancedSeries = /advanced/i.test(
    `${courseData.title} ${courseData.exam}`
  );
  const isMedicalSeries = /neet|medical/i.test(
    `${courseData.title} ${courseData.exam}`
  );
  const isCpaSeries = /us\s*cpa|\bcpa\b|far\s+practice|aud\s+practice|reg\s+practice|bar\s+practice|isc\s+practice|tcp\s+practice/i.test(
    `${courseData.title} ${courseData.exam}`
  );

  const visibleTests = tests.filter((t) => {
    if (testFilter === "free" && !t.isFree) return false;
    if (testFilter !== "all" && testFilter !== "free" && t.categoryKey !== testFilter) {
      return false;
    }
    if (isCpaSeries && sectionFilter !== "ALL") {
      if (!t.title.toUpperCase().includes(sectionFilter)) return false;
    }
    return true;
  });
  const discountPercent =
    activeOriginalPrice && activeOriginalPrice > activePrice
      ? Math.round(
          ((activeOriginalPrice - activePrice) / activeOriginalPrice) * 100
        )
      : 0;

  const freeDiagnosticTestId = planSpec
    ? planSpec.freeMockTestId
    : isCpaSeries
      ? "mock-cpa-1-test-1"
      : isMedicalSeries
        ? "mock-med-1-test-1"
        : isJeeAdvancedSeries
          ? "mock-eng-2-test-1"
          : "mock-eng-1-test-1";
  const freeSeriesPageHref = isMedicalSeries
    ? "/series/mock-med-1"
    : isJeeAdvancedSeries
      ? "/series/mock-eng-2"
      : "/series/mock-eng-1";
  const hasFixedTests = tests.length > 0;

  if (!isClient) return null;

  return (
    <>
      <div
        className="min-h-screen w-full overflow-x-clip bg-[#F4F8FD] pt-16 pb-28 text-[#142B50] [font-family:var(--font-inter-series),sans-serif] md:pt-20 lg:pb-0 [&_.font-display]:[font-family:var(--font-jakarta-series),sans-serif]"
      >
        <script src="https://checkout.razorpay.com/v1/checkout.js" async />

        {/* =============================================================== */}
        {/* DEEP NAVY HERO BAND (Rich Contrast + Clear Plan Switcher)       */}
        {/* =============================================================== */}
        <section className="relative overflow-hidden bg-[#142B50] py-8 text-white sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-300"
            >
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <Link
                href={
                  isCpaSeries
                    ? "/exams/us-cpa"
                    : isMedicalSeries
                      ? "/exams/medical-entrance"
                      : "/exams/engineering-entrance"
                }
                className="hover:text-white"
              >
                {isCpaSeries ? "US CPA" : `${courseData.exam} Entrance`}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-white">{courseData.title}</span>
            </nav>

            {/* Quick Plan Switcher Bar for Basic / Premium / Elite */}
            {planSpec && (
              <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#0C1D38]/90 p-2.5">
                <span className="px-2 text-[11px] font-extrabold uppercase tracking-wider text-sky-200">
                  {planSpec.examLabel}:
                </span>
                {(planSpec.examTrack === "us-cpa"
                  ? ("isSectionPack" in planSpec && planSpec.isSectionPack ? ORDERED_CPA_SECTION_PACKS : ORDERED_CPA_PLANS)
                  : planSpec.examTrack === "neet-ug"
                    ? ORDERED_MEDICAL_PLANS
                    : planSpec.examTrack === "jee-advanced"
                      ? ORDERED_JEE_ADVANCED_PLANS
                      : ORDERED_JEE_MAIN_PLANS
                ).map((p) => {
                  const isCurrent = p.seriesId === planSpec.seriesId;
                  return (
                    <Link
                      key={p.seriesId}
                      href={`/series/${p.seriesId}`}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                        isCurrent
                          ? "bg-[#FF7014] text-white shadow-xs"
                          : "bg-white/5 text-slate-200 hover:bg-white/15 hover:text-white"
                      }`}
                    >
                      <span>{p.name}</span>
                      <span className={isCurrent ? "text-orange-100" : "text-sky-300"}>
                        • ₹{p.priceInr.toLocaleString("en-IN")} ({p.totalPapers})
                      </span>
                    </Link>
                  );
                })}
                {planSpec.examTrack === "us-cpa" ? (
                  <Link
                    href="/exams/us-cpa#pricing-plans"
                    className="ml-auto inline-flex items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-white hover:text-[#142B50]"
                  >
                    <span>Compare US CPA Plans</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : planSpec.examTrack === "neet-ug" ? (
                  <Link
                    href="/exams/medical-entrance#pricing-plans"
                    className="ml-auto inline-flex items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-white hover:text-[#142B50]"
                  >
                    <span>Compare NEET Plans</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <Link
                    href={`/series/${
                      planSpec.examTrack === "jee-advanced"
                        ? ORDERED_JEE_MAIN_PLANS[1].seriesId
                        : ORDERED_JEE_ADVANCED_PLANS[1].seriesId
                    }`}
                    className="ml-auto inline-flex items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-white hover:text-[#142B50]"
                  >
                    <span>
                      Switch to{" "}
                      {planSpec.examTrack === "jee-advanced"
                        ? "JEE Main"
                        : "JEE Advanced"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            )}

            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF7014]" />
                    {planSpec ? planSpec.validityLabel : `${courseData.exam} 2027`}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 text-[11px] font-bold text-emerald-300">
                    <PlayCircle className="h-3.5 w-3.5" />
                    Test 01 Free Demo
                  </span>
                </div>

                <h1 className="font-display mt-3.5 text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]">
                  {courseData.title}
                </h1>

                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-300 sm:text-base">
                  {courseData.description}
                </p>

                {/* Primary Hero CTAs */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() =>
                      startTestDirectly(
                        tests[0] ? tests[0].id : freeDiagnosticTestId
                      )
                    }
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#FF7014] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,112,20,0.65)] transition-colors hover:bg-[#E8600A]"
                  >
                    <PlayCircle className="h-4 w-4" />
                    <span>
                      {tests[0]
                        ? "Start Free Mock (Test 01)"
                        : "Start Free Diagnostic Mock"}
                    </span>
                  </button>

                  {!isPurchased && (
                    <button
                      type="button"
                      onClick={initiatePayment}
                      disabled={isCheckoutLoading}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#142B50] disabled:opacity-60"
                    >
                      <Lock className="h-4 w-4 text-[#FF7014]" />
                      <span>Unlock Full Series • ₹{activePrice}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Clean Glass Package Summary Card on Right */}
              <div className="w-full rounded-[20px] border border-white/15 bg-[#0B1B34]/95 p-5 shadow-lg lg:w-[390px] lg:shrink-0">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-sky-300">
                    Package Overview
                  </span>
                  <span className="rounded-full bg-[#FF7014] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white">
                    {planSpec ? planSpec.badgeText : "Verified"}
                  </span>
                </div>

                {planSpec ? (
                  <>
                    <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                      {planSpec.breakdown.map((b) => (
                        <div
                          key={b.key}
                          className="rounded-xl border border-white/10 bg-white/5 px-3 py-2"
                        >
                          <p className="text-[11px] font-medium text-slate-300">
                            {b.label}
                          </p>
                          <p className="mt-0.5 font-display text-base font-extrabold text-white">
                            {b.count}
                            {b.key === "full-mock" &&
                              planSpec.examTrack === "jee-advanced" && (
                                <span className="ml-1 text-[10px] font-semibold text-sky-300">
                                  ({b.count / 2} sessions)
                                </span>
                              )}
                          </p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2 text-xs font-bold">
                      <span className="text-sky-200">Total Included</span>
                      <span className="text-[#FF7014]">
                        {planSpec.headlineCountText}
                        {planSpec.hasAiBuilder ? " + 20 AI Credits" : ""}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                    {[
                      { icon: PlayCircle, title: "Test 01 Free", sub: "No login needed" },
                      { icon: FileCheck2, title: "Real NTA CBT", sub: "+4 / -1 marking" },
                      { icon: BookOpen, title: "Written Solutions", sub: "Step-by-step keys" },
                      { icon: BarChart3, title: "Rank & Analytics", sub: "Subject accuracy" },
                    ].map(({ icon: Icon, title, sub }) => (
                      <div
                        key={title}
                        className="rounded-xl border border-white/10 bg-white/5 p-3"
                      >
                        <Icon className="h-4 w-4 text-[#FF7014]" />
                        <p className="mt-1.5 text-xs font-extrabold text-white">{title}</p>
                        <p className="mt-0.5 text-[11px] text-slate-300">{sub}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* MAIN CONTENT: LEFT TESTS / SYLLABUS + RIGHT STICKY BUY CARD     */}
        {/* =============================================================== */}
        <main className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col items-start gap-8 lg:flex-row">
            {/* LEFT COLUMN (7/12): Free Trial Card, Mock Tests & Syllabus */}
            <div className="w-full lg:w-7/12">
              {/* Structured Tabs + Organized Filter Toolbar */}
              <div className="mb-6 space-y-3">
                {/* Row 1: Primary Tabs + Count */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab("tests")}
                      className={`cursor-pointer rounded-[10px] px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                        activeTab === "tests"
                          ? "bg-[#142B50] text-white shadow-2xs"
                          : "text-slate-600 hover:text-[#142B50]"
                      }`}
                    >
                      {courseData.testCount > 0
                        ? `Mock Tests (${courseData.testCount})`
                        : "Free Trial & AI Tests"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("syllabus")}
                      className={`cursor-pointer rounded-[10px] px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                        activeTab === "syllabus"
                          ? "bg-[#142B50] text-white shadow-2xs"
                          : "text-slate-600 hover:text-[#142B50]"
                      }`}
                    >
                      Syllabus &amp; Pattern
                    </button>
                  </div>

                  {activeTab === "tests" && hasFixedTests && (
                    <span className="text-xs font-bold text-slate-500">
                      Showing <strong className="text-[#142B50]">{visibleTests.length}</strong> of {tests.length} assessments
                    </span>
                  )}
                </div>

                {/* Row 2: Clean Structured Category Grid */}
                {activeTab === "tests" && hasFixedTests && (
                  <div className="rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-2xs space-y-2.5">
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      <button
                        type="button"
                        onClick={() => {
                          setTestFilter("all");
                          setShowAllTests(false);
                        }}
                        className={`flex cursor-pointer items-center justify-between gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                          testFilter === "all"
                            ? "bg-[#142B50] text-white"
                            : "bg-[#F8FBFF] text-slate-700 hover:bg-[#EDF7FD]"
                        }`}
                      >
                        <span className="truncate">All Sets</span>
                        <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${testFilter === "all" ? "bg-white/20 text-white" : "bg-white text-[#142B50]"}`}>
                          {tests.length}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setTestFilter("free")}
                        className={`flex cursor-pointer items-center justify-between gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                          testFilter === "free"
                            ? "bg-emerald-600 text-white"
                            : "bg-emerald-50/80 text-emerald-800 hover:bg-emerald-100"
                        }`}
                      >
                        <span className="truncate">Free Demo</span>
                        <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${testFilter === "free" ? "bg-white/20 text-white" : "bg-white text-emerald-700"}`}>
                          {tests.filter((t) => t.isFree).length}
                        </span>
                      </button>

                      {planSpec &&
                        [...planSpec.breakdown]
                          .sort((a, b) => (a.key === "full-mock" ? -1 : b.key === "full-mock" ? 1 : 0))
                          .map((cat) => {
                            const shortLabel =
                              cat.key === "full-mock"
                                ? isCpaSeries
                                  ? "4-Hr Mocks"
                                  : "Full Mocks"
                                : cat.key === "mcq-drill"
                                  ? "MCQ Drills"
                                  : cat.key === "tbs-set"
                                    ? "TBS Sets"
                                    : cat.key === "aicpa-released"
                                      ? "AICPA Sets"
                                      : cat.key === "chapter"
                                        ? "Chapters"
                                        : cat.key === "part-syllabus"
                                          ? "Part Tests"
                                          : cat.key === "pyq"
                                            ? "PYQ Papers"
                                            : cat.label;
                            const active = testFilter === cat.key;
                            return (
                              <button
                                key={cat.key}
                                type="button"
                                onClick={() => setTestFilter(cat.key)}
                                className={`flex cursor-pointer items-center justify-between gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                                  active
                                    ? "bg-[#164A83] text-white"
                                    : "bg-[#F8FBFF] text-slate-700 hover:bg-[#EDF7FD]"
                                }`}
                              >
                                <span className="truncate">{shortLabel}</span>
                                <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${active ? "bg-white/20 text-white" : "bg-white text-[#142B50]"}`}>
                                  {cat.count}
                                </span>
                              </button>
                            );
                          })}
                    </div>

                    {/* Row 3 (CPA only): Section Pills */}
                    {isCpaSeries && !(planSpec && "isSectionPack" in planSpec && planSpec.isSectionPack) && (
                      <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2">
                        <span className="px-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                          Section:
                        </span>
                        {["ALL", "FAR", "AUD", "REG", "BAR", "ISC", "TCP"].map((sec) => {
                          const active = sectionFilter === sec;
                          return (
                            <button
                              key={sec}
                              type="button"
                              onClick={() => setSectionFilter(sec)}
                              className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition ${
                                active
                                  ? "bg-[#FF7014] text-white"
                                  : "bg-slate-100 text-[#142B50] hover:bg-[#EDF7FD]"
                              }`}
                            >
                              {sec === "ALL" ? "All Sections" : sec}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* TAB 1: TESTS */}
              {activeTab === "tests" && (
                <div className="space-y-3.5">
                  {planSpec?.sessionNote && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#164A83]/20 bg-[#142B50] px-4 py-3 text-xs font-semibold text-white">
                      <span>{planSpec.sessionNote}</span>
                      <span className="rounded-full bg-[#FF7014] px-2.5 py-0.5 text-[10px] font-extrabold uppercase">
                        Paper 1 + Paper 2 Paired
                      </span>
                    </div>
                  )}
                  {!hasFixedTests && (
                    <div className="space-y-4 rounded-[18px] border border-emerald-500/40 bg-[#F4FBF7] p-6">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                            100% Free Sample Test
                          </span>
                          <h3 className="font-display mt-2 text-lg font-extrabold text-[#142B50]">
                            Try Free {courseData.exam} Diagnostic Mock Test
                          </h3>
                          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                            Experience the real NTA CBT test interface right
                            away before unlocking this series.
                          </p>
                        </div>
                        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                          <button
                            type="button"
                            onClick={() =>
                              startTestDirectly(freeDiagnosticTestId)
                            }
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 sm:text-sm"
                          >
                            <PlayCircle className="h-4 w-4" />
                            <span>Start Free Mock</span>
                          </button>
                          <Link
                            href={freeSeriesPageHref}
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#142B50] hover:border-[#164A83]"
                          >
                            <span>View Series</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>

                      {isPurchased && (
                        <div className="flex flex-col justify-between gap-3 border-t border-emerald-200/70 pt-4 sm:flex-row sm:items-center">
                          <p className="text-xs text-slate-600">
                            <strong className="text-[#142B50]">
                              AI Custom Test Builder:
                            </strong>{" "}
                            Create chapter-wise Physics, Chemistry &amp; Maths
                            practice papers.
                          </p>
                          <Link
                            href={`/series/${seriesId}/ai-generator`}
                            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#142B50] px-4 py-2 text-xs font-bold text-white hover:bg-[#164A83]"
                          >
                            <span>Open AI Generator</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>
                  )}

                  {(() => {
                    const pairedAdvSessions: {
                      sessionNumber: number;
                      paper1: GeneratedSeriesTest;
                      paper2?: GeneratedSeriesTest;
                    }[] = [];
                    const nonPairedTests: GeneratedSeriesTest[] = [];

                    if (planSpec?.examTrack === "jee-advanced") {
                      const advFull = visibleTests.filter(
                        (t) => t.categoryKey === "full-mock" && t.sessionNumber
                      );
                      const seenSessions = new Set<number>();
                      for (const t of advFull) {
                        const sn = t.sessionNumber!;
                        if (seenSessions.has(sn)) continue;
                        seenSessions.add(sn);
                        const p1 =
                          advFull.find(
                            (x) => x.sessionNumber === sn && x.paperNumber === 1
                          ) || t;
                        const p2 = advFull.find(
                          (x) => x.sessionNumber === sn && x.paperNumber === 2
                        );
                        pairedAdvSessions.push({
                          sessionNumber: sn,
                          paper1: p1,
                          paper2: p2,
                        });
                      }
                      visibleTests
                        .filter(
                          (t) => !(t.categoryKey === "full-mock" && t.sessionNumber)
                        )
                        .forEach((t) => nonPairedTests.push(t));
                    } else {
                      nonPairedTests.push(...visibleTests);
                    }

                    return (
                      <>
                        {pairedAdvSessions.map((sess) => {
                          const isFreeSession = sess.paper1.isFree;
                          return (
                            <div
                              key={`adv-session-${sess.sessionNumber}`}
                              className={`rounded-[18px] border p-4 sm:p-5 transition-all ${
                                isFreeSession
                                  ? "border-emerald-500/60 bg-[#F4FBF7] shadow-xs"
                                  : "border-[#164A83]/25 bg-[#F8FBFF]"
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3 mb-3">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="rounded-lg bg-[#142B50] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                                    Mock Session{" "}
                                    {String(sess.sessionNumber).padStart(2, "0")}
                                  </span>
                                  <h3 className="font-display text-sm font-extrabold text-[#142B50] sm:text-base">
                                    JEE Advanced Complete Mock Session{" "}
                                    {String(sess.sessionNumber).padStart(2, "0")}{" "}
                                    (Paper 1 + Paper 2)
                                  </h3>
                                  {isFreeSession && (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                                      100% Free Session
                                    </span>
                                  )}
                                </div>
                                <span className="text-[11px] font-bold text-[#164A83]">
                                  2 Individual Papers • 6 Hours Total
                                </span>
                              </div>

                              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                {[sess.paper1, sess.paper2]
                                  .filter(Boolean)
                                  .map((paper) => {
                                    const p = paper!;
                                    return (
                                      <div
                                        key={p.id}
                                        className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                                      >
                                        <div>
                                          <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-extrabold text-[#164A83]">
                                              Paper {p.paperNumber}
                                            </span>
                                            <span className="text-[11px] font-semibold text-slate-500">
                                              {p.questions} Qs • {p.marks} Marks •{" "}
                                              {p.duration}
                                            </span>
                                          </div>
                                          <p className="mt-1 text-xs font-bold text-[#142B50]">
                                            {p.title}
                                          </p>
                                        </div>
                                        <div>
                                          {p.isFree ? (
                                            <button
                                              type="button"
                                              onClick={() =>
                                                startTestDirectly(p.id)
                                              }
                                              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                                            >
                                              <PlayCircle className="h-3.5 w-3.5" />
                                              <span>
                                                Start Paper {p.paperNumber}{" "}
                                                (Free)
                                              </span>
                                            </button>
                                          ) : isPurchased ? (
                                            <button
                                              type="button"
                                              onClick={() =>
                                                startTestDirectly(p.id)
                                              }
                                              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#164A83] px-4 py-2 text-xs font-bold text-white hover:bg-[#142B50]"
                                            >
                                              <PlayCircle className="h-3.5 w-3.5" />
                                              <span>
                                                Start Paper {p.paperNumber}
                                              </span>
                                            </button>
                                          ) : (
                                            <button
                                              type="button"
                                              onClick={initiatePayment}
                                              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FBFF] px-4 py-2 text-xs font-bold text-[#142B50] hover:border-[#164A83] hover:bg-[#E5F3FC]"
                                            >
                                              <Lock className="h-3.5 w-3.5 text-[#FF7014]" />
                                              <span>
                                                Unlock Paper {p.paperNumber}
                                              </span>
                                            </button>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                              </div>
                            </div>
                          );
                        })}

                        {(testFilter === "all" && !showAllTests
                          ? nonPairedTests.slice(0, 8)
                          : nonPairedTests
                        ).map((test) => {
                          const cpaSecCode = isCpaSeries
                            ? ["FAR", "AUD", "REG", "BAR", "ISC", "TCP"].find((s) =>
                                test.title.toUpperCase().includes(s)
                              ) || "CPA"
                            : null;
                          const catShortLabel =
                            test.categoryKey === "full-mock"
                              ? isCpaSeries
                                ? "4-Hr Prometric Mock"
                                : "Full Mock"
                              : test.categoryKey === "mcq-drill"
                                ? "Blueprint MCQ Drill"
                                : test.categoryKey === "tbs-set"
                                  ? "Exhibit TBS Set"
                                  : test.categoryKey === "aicpa-released"
                                    ? "AICPA Released"
                                    : test.categoryKey === "pyq"
                                      ? "Actual PYQ"
                                      : test.categoryLabel;
                          const cleanTitle = test.title.replace(
                            /\s*•\s*Free Trial$/i,
                            ""
                          );
                          const catBadgeStyle = test.isFree
                            ? "bg-emerald-600 text-white"
                            : test.categoryKey === "full-mock"
                              ? "bg-[#142B50] text-white"
                              : test.categoryKey === "tbs-set"
                                ? "bg-[#FF7014] text-white"
                                : test.categoryKey === "aicpa-released"
                                  ? "bg-[#164A83] text-white"
                                  : test.categoryKey === "pyq"
                                    ? "bg-[#FF7014] text-white"
                                    : "bg-[#E5F3FC] text-[#142B50]";
                          return (
                          <div
                            key={test.id}
                            className={`flex flex-col justify-between gap-4 rounded-[16px] border p-4 transition-all sm:flex-row sm:items-center sm:px-5 sm:py-4 ${
                              test.isFree
                                ? "border-emerald-500/60 bg-[#F4FBF7] shadow-xs"
                                : "border-slate-200/90 bg-white hover:border-[#164A83]/45 shadow-2xs"
                            }`}
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-4">
                              <div
                                className={`flex h-[52px] w-[52px] shrink-0 flex-col items-center justify-center rounded-xl font-bold ${catBadgeStyle}`}
                              >
                                <span className="text-[9px] font-extrabold uppercase tracking-wider opacity-90">
                                  {cpaSecCode || (test.categoryKey === "pyq" ? "PYQ" : "TEST")}
                                </span>
                                <span className="mt-0.5 text-base font-extrabold leading-none">
                                  {String(test.number).padStart(2, "0")}
                                </span>
                              </div>

                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#164A83]">
                                    {catShortLabel}
                                  </span>
                                  {test.isFree && (
                                    <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-emerald-800">
                                      100% Free Demo
                                    </span>
                                  )}
                                </div>

                                <h3 className="font-display truncate text-sm font-extrabold text-[#142B50] sm:text-[15px]">
                                  {cleanTitle}
                                </h3>

                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-500">
                                  <span className="inline-flex items-center gap-1">
                                    <HelpCircle className="h-3.5 w-3.5 text-[#164A83]" />
                                    {test.questions} Qs
                                  </span>
                                  <span className="text-slate-300">•</span>
                                  <span className="inline-flex items-center gap-1">
                                    <Award className="h-3.5 w-3.5 text-[#FF7014]" />
                                    {isCpaSeries ? "0–99 Scale (Pass 75)" : `${test.marks} Marks`}
                                  </span>
                                  <span className="text-slate-300">•</span>
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                                    {test.duration}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="shrink-0 sm:w-[162px]">
                              {test.isFree ? (
                                <button
                                  type="button"
                                  onClick={() => startTestDirectly(test.id)}
                                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-emerald-700"
                                >
                                  <PlayCircle className="h-4 w-4 shrink-0" />
                                  <span>Start Free Mock</span>
                                </button>
                              ) : isPurchased ? (
                                <button
                                  type="button"
                                  onClick={() => startTestDirectly(test.id)}
                                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#164A83] px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#142B50]"
                                >
                                  <PlayCircle className="h-4 w-4 shrink-0" />
                                  <span>Start Test</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={initiatePayment}
                                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FBFF] px-4 py-2.5 text-xs font-extrabold text-[#142B50] transition-colors hover:border-[#164A83] hover:bg-[#E5F3FC]"
                                >
                                  <Lock className="h-3.5 w-3.5 text-[#FF7014]" />
                                  <span>Unlock Test</span>
                                </button>
                              )}
                            </div>
                          </div>
                          );
                        })}

                        {testFilter === "all" && nonPairedTests.length > 8 && (
                          <div className="pt-2 text-center">
                            <button
                              type="button"
                              onClick={() => setShowAllTests((prev) => !prev)}
                              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#164A83]/25 bg-white px-5 py-2.5 text-xs font-extrabold text-[#142B50] shadow-xs transition-colors hover:bg-[#142B50] hover:text-white"
                            >
                              <span>
                                {showAllTests
                                  ? "Show Fewer Tests"
                                  : `Show All ${nonPairedTests.length + pairedAdvSessions.length * 2} Papers in This Plan`}
                              </span>
                              <ChevronDown
                                className={`h-4 w-4 transition-transform ${
                                  showAllTests ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
              )}

              {/* TAB 2: SYLLABUS & PATTERN */}
              {activeTab === "syllabus" && (
                <div className="space-y-5">
                  <div className="rounded-[18px] border border-slate-200 bg-white p-6">
                    <h3 className="font-display text-lg font-extrabold text-[#142B50]">
                      Exam Pattern (
                      {isCpaSeries
                        ? "4 Hours / Section • 0–99 Scale (Pass: 75)"
                        : isMedicalSeries
                          ? "180 Questions • 720 Marks"
                          : `${tests[0]?.questions || 75} Questions • ${tests[0]?.marks || 300} Marks`}
                      )
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {isCpaSeries
                        ? "Under AICPA CPA Evolution, candidates complete 3 Core sections (FAR, AUD, REG) plus 1 Discipline (BAR, ISC, or TCP). Each section combines 50% MCQs and 50% Task-Based Simulations (TBS) across 5 timed Testlets."
                        : isMedicalSeries
                          ? "Each full-length NEET UG paper follows the latest NTA structure—180 compulsory questions across Physics, Chemistry, Botany, and Zoology (45 questions each) with +4 / -1 marking in 180 minutes."
                          : "Each paper mirrors the latest NTA CBT structure—20 Single-Choice MCQs and 5 Numerical Value questions per subject with +4 / -1 marking."}
                    </p>

                    <div
                      className={`mt-5 grid grid-cols-1 gap-3 ${
                        isMedicalSeries || isCpaSeries ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
                      }`}
                    >
                      {(isCpaSeries
                        ? [
                            {
                              sub: "FAR (Core)",
                              detail: "50 MCQs + 7 TBS • 4 Hrs",
                              focus: "FASB ASC, US GAAP, Leases (ASC 842), Govt & NFP",
                            },
                            {
                              sub: "AUD (Core)",
                              detail: "78 MCQs + 7 TBS • 4 Hrs",
                              focus: "GAAS, PCAOB Audits, Risk Assessment & Opinions",
                            },
                            {
                              sub: "REG (Core)",
                              detail: "72 MCQs + 8 TBS • 4 Hrs",
                              focus: "US Federal Individual & Entity Tax, IRC & Ethics",
                            },
                            {
                              sub: "BAR / ISC / TCP",
                              detail: "1 Discipline • 4 Hrs",
                              focus: "Technical Accounting, SOC IT Controls, or Tax Planning",
                            },
                          ]
                        : isMedicalSeries
                          ? [
                              {
                                sub: "Physics",
                                detail: "45 Questions • 180 Marks",
                                focus: "Mechanics, Electrostatics, Optics & Modern Physics",
                              },
                              {
                                sub: "Chemistry",
                                detail: "45 Questions • 180 Marks",
                                focus: "Physical, Organic & NCERT Inorganic",
                              },
                              {
                                sub: "Botany",
                                detail: "45 Questions • 180 Marks",
                                focus: "Genetics, Plant Physiology, Cell Biology & Ecology",
                              },
                              {
                                sub: "Zoology",
                                detail: "45 Questions • 180 Marks",
                                focus: "Human Physiology, Reproduction, Biotech & Health",
                              },
                            ]
                          : [
                              {
                                sub: "Physics",
                                detail: "25 Questions • 100 Marks",
                                focus: "Mechanics, Electrodynamics, Optics & Modern Physics",
                              },
                              {
                                sub: "Chemistry",
                                detail: "25 Questions • 100 Marks",
                                focus: "Physical, Organic & NCERT Inorganic",
                              },
                              {
                                sub: "Mathematics",
                                detail: "25 Questions • 100 Marks",
                                focus: "Calculus, Algebra, Coordinate & Vectors",
                              },
                            ]
                      ).map((item) => (
                        <div
                          key={item.sub}
                          className="rounded-xl bg-[#F4F8FD] p-4"
                        >
                          <p className="font-display text-sm font-extrabold text-[#142B50]">
                            {item.sub}
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-[#164A83]">
                            {item.detail}
                          </p>
                          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                            {item.focus}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[18px] border border-slate-200 bg-[#EDF7FD] p-6">
                    <h3 className="font-display text-base font-extrabold text-[#142B50]">
                      Updated 2027 Syllabus &amp; Actual PYQs
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      All mock papers follow the latest applicable syllabus and
                      exam pattern with access valid till the 2027 cycle.
                      Previous year papers are authentic past exam papers—not
                      newly generated mocks.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN (5/12): STICKY ENROLLMENT & TIER CARD */}
            <div className="w-full lg:sticky lg:top-24 lg:w-5/12">
              <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_14px_34px_-16px_rgba(20,43,80,0.16)]">
                {/* Bright Sky-Blue Studio Header so Dark Hoodie Boy Cutout Pops Clearly */}
                {planSpec ? (
                  <div className="relative overflow-hidden border-b border-[#164A83]/15 border-t-4 border-t-[#142B50] bg-gradient-to-br from-[#E5F3FC] via-[#EDF7FD] to-[#D8EEFC] px-5 pt-5 text-[#142B50] sm:px-6 sm:pt-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2 bottom-0 h-40 w-40 rounded-full bg-white/75 blur-xl"
                    />
                    <div className="relative z-10 flex items-end justify-between gap-2">
                      <div className="min-w-0 flex-1 pb-5 sm:pb-6">
                        <span className="inline-block rounded-full bg-[#FF7014] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-2xs">
                          {planSpec.badgeText}
                        </span>
                        <p className="mt-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#164A83]">
                          {planSpec.examLabel} • {planSpec.name}
                        </p>
                        <h3 className="font-display mt-1 text-xl font-extrabold leading-tight text-[#142B50] sm:text-2xl">
                          {planSpec.title}
                        </h3>
                        <p className="mt-1.5 text-xs font-semibold leading-relaxed text-slate-600">
                          {planSpec.headlineCountText} • {planSpec.validityLabel}
                        </p>
                      </div>

                      <div className="relative h-40 w-36 shrink-0 self-end sm:h-48 sm:w-44">
                        <img
                          src={
                            planSpec.examTrack === "us-cpa"
                              ? "/exams-page/hero-girl-cutout.png"
                              : planSpec.examTrack === "neet-ug"
                                ? "/medical-entrance/neet-series-boy.png"
                                : planSpec.examTrack === "jee-advanced"
                                  ? "/engineering-entrance/jee-advanced-boy.png"
                                  : "/engineering-entrance/jee-mains-boy.png"
                          }
                          alt={
                            planSpec.examTrack === "us-cpa"
                              ? "US CPA candidate"
                              : planSpec.examTrack === "neet-ug"
                                ? "NEET UG student"
                                : planSpec.examTrack === "jee-advanced"
                                  ? "JEE Advanced student"
                                  : "JEE Main student"
                          }
                          className="h-full w-full object-contain object-bottom drop-shadow-[0_10px_18px_rgba(20,43,80,0.18)]"
                        />
                      </div>
                    </div>
                  </div>
                ) : courseData.imageUrl ? (
                  <div className="relative w-full overflow-hidden border-b border-slate-100 bg-[#0F2249]">
                    <img
                      src={courseData.imageUrl}
                      alt={courseData.title}
                      className="block h-auto max-h-56 w-full object-contain"
                    />
                  </div>
                ) : null}

                <div className="p-5 sm:p-6">
                  {/* Plan Tier Selector (₹799 lowest -> ₹1,499 highest on Engineering series) */}
                  {courseData.tiers && courseData.tiers.length > 0 && (
                    <div className="mb-5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Select Plan Tier
                      </p>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {courseData.tiers.map((tier) => {
                          const selected = tier.id === activeTier?.id;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setSelectedTierId(tier.id)}
                              className={`flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border p-2.5 text-left transition-all ${
                                selected
                                  ? "border-[#FF7014] bg-orange-50/70 shadow-xs"
                                  : "border-slate-200 bg-[#F8FBFF] hover:border-[#164A83]/40"
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-1">
                                <span className="text-[11px] font-extrabold text-[#142B50]">
                                  {tier.label}
                                </span>
                                {tier.badge && (
                                  <span className="rounded bg-[#142B50] px-1.5 py-0.5 text-[8px] font-bold leading-none text-white">
                                    {tier.badge}
                                  </span>
                                )}
                              </div>
                              <p className="mt-1.5 font-display text-sm font-extrabold text-[#164A83]">
                                ₹{tier.price.toLocaleString("en-IN")}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Active Price Box */}
                  <div className="rounded-xl bg-[#F4F8FD] p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-3xl font-extrabold text-[#142B50]">
                          ₹{activePrice.toLocaleString("en-IN")}
                        </span>
                        {activeOriginalPrice > activePrice && (
                          <span className="text-sm font-bold text-slate-400 line-through">
                            ₹{activeOriginalPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                      {discountPercent > 0 && (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                          Save {discountPercent}%
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      {activeTier
                        ? activeTier.highlight
                        : planSpec
                          ? `${planSpec.headlineCountText} (${planSpec.billingLabel})`
                          : courseData.testCount > 0
                            ? `Full access to all ${courseData.testCount} Mock Tests with written solutions`
                            : "Full access with written solutions & analytics"}
                    </p>
                  </div>

                  {/* Primary & Free Trial CTAs */}
                  <div className="mt-5 space-y-2.5">
                    {isPurchased ? (
                      <Link
                        href="/dashboard?tab=test-series"
                        className="flex w-full items-center justify-center gap-2 rounded-[12px] bg-emerald-600 px-4 py-3.5 text-sm font-bold text-white hover:bg-emerald-700"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Enrolled • Open in Dashboard</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={initiatePayment}
                        disabled={isCheckoutLoading}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#FF7014] px-4 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,112,20,0.55)] transition-colors hover:bg-[#E8600A] disabled:opacity-60"
                      >
                        {isCheckoutLoading ? (
                          <span>Processing...</span>
                        ) : (
                          <>
                            <Lock className="h-4 w-4" />
                            <span>
                              Buy {activeTier ? `${activeTier.label} ` : ""}Now
                              • ₹{activePrice.toLocaleString("en-IN")}
                            </span>
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        startTestDirectly(
                          tests[0] ? tests[0].id : freeDiagnosticTestId
                        )
                      }
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#142B50] transition-colors hover:border-[#164A83] hover:bg-[#EDF7FD]"
                    >
                      <PlayCircle className="h-4 w-4 text-emerald-600" />
                      <span>Try Test 01 Free (No Login Needed)</span>
                    </button>
                  </div>

                  {/* What You Get */}
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Included in This Plan
                    </p>
                    <ul className="mt-3 space-y-2.5 text-xs font-medium text-[#142B50]">
                      {activeFeatures.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E5F3FC] text-[#164A83]">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {(activeTier?.id === "elite" || planSpec?.hasAiBuilder) && (
                      <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#142B50] p-3.5 text-xs text-white">
                        <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7014]" />
                        <span>
                          {planSpec?.aiCreditExplanation
                            ? `20 AI custom test credits included — ${planSpec.aiCreditExplanation}`
                            : "Includes AI Custom Test Builder with 20 AI custom test credits (1 credit generates 1 customized practice test)."}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Trust Footer */}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#164A83]" />
                      Razorpay Secured
                    </span>
                    <span className="flex items-center gap-1">
                      <Sparkles className="h-3.5 w-3.5 text-[#FF7014]" />
                      Instant Access
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* CLEAN SKY-TINTED FAQ SECTION                                    */}
          {/* =============================================================== */}
        </main>

        <section className="border-t border-[#164A83]/15 bg-[#E5F3FC] py-12 sm:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#FF7014]">
                  Common Questions
                </p>
                <h2 className="font-display mt-1.5 text-2xl font-extrabold text-[#142B50] sm:text-3xl">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="mt-8 divide-y divide-[#164A83]/15 border-y border-[#164A83]/15">
                {(isCpaSeries ? CPA_SERIES_FAQS : isMedicalSeries ? MEDICAL_SERIES_FAQS : SERIES_FAQS).map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                      >
                        <span className="font-display text-sm font-extrabold text-[#142B50] sm:text-base">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#164A83] transition-transform ${
                            isOpen ? "rotate-180 text-[#FF7014]" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 pr-6 text-xs leading-relaxed font-medium text-slate-700 sm:text-sm">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Sticky Bottom Bar */}
        <div className="fixed right-0 bottom-0 left-0 z-50 flex items-center justify-between gap-2.5 border-t border-slate-200 bg-white/95 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lg backdrop-blur-md lg:hidden">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-lg font-extrabold text-[#142B50]">
                ₹{activePrice.toLocaleString("en-IN")}
              </span>
              {activeOriginalPrice > activePrice && (
                <span className="text-xs text-slate-400 line-through">
                  ₹{activeOriginalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <span className="block truncate text-[10px] font-bold text-emerald-700">
              {activeTier ? `${activeTier.label} Plan` : "Full Series"} •{" "}
              {discountPercent > 0 ? `${discountPercent}% OFF` : "Instant Access"}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() =>
                startTestDirectly(tests[0] ? tests[0].id : freeDiagnosticTestId)
              }
              className="cursor-pointer rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold whitespace-nowrap text-white"
            >
              Start Free
            </button>

            {!isPurchased && (
              <button
                type="button"
                onClick={initiatePayment}
                disabled={isCheckoutLoading}
                className="cursor-pointer rounded-xl bg-[#FF7014] px-4 py-2 text-xs font-bold whitespace-nowrap text-white shadow-sm hover:bg-[#E8600A]"
              >
                {isCheckoutLoading
                  ? "Wait..."
                  : `Buy ₹${activePrice.toLocaleString("en-IN")}`}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Login Modal when purchasing while signed out */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div
            className="absolute inset-0 cursor-pointer"
            onClick={() => setShowLoginModal(false)}
          />
          <div className="relative z-10 w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 cursor-pointer rounded-lg p-1.5 text-slate-400 hover:text-[#142B50]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#164A83]/15 bg-[#E5F3FC] text-[#164A83]">
              <Lock className="h-6 w-6" />
            </div>

            <h3 className="font-display mb-1 text-lg font-extrabold text-[#142B50]">
              Please Sign In to Enroll
            </h3>
            <p className="mb-5 text-xs text-slate-600">
              Sign in to unlock {courseData.title} (₹
              {activePrice.toLocaleString("en-IN")}) in your Student Dashboard.
            </p>

            <button
              type="button"
              onClick={() =>
                router.push(
                  `/login?redirect=${encodeURIComponent(`/series/${seriesId}?buy=1`)}`
                )
              }
              className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#FF7014] py-3 text-xs font-bold text-white transition-colors hover:bg-[#E8600A]"
            >
              <span>Sign In / Create Account</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Checkout Modal (Order Summary -> Processing -> Verified Success / Error) */}
      {checkoutModal.stage !== "idle" && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
        >
          <div
            className="absolute inset-0"
            onClick={() => {
              if (checkoutModal.stage !== "processing") {
                setCheckoutModal({ stage: "idle" });
              }
            }}
          />
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            {checkoutModal.stage !== "processing" && (
              <button
                type="button"
                onClick={() => setCheckoutModal({ stage: "idle" })}
                className="absolute top-4 right-4 cursor-pointer rounded-lg p-1.5 text-slate-400 hover:text-[#142B50]"
                aria-label="Close checkout dialog"
              >
                <X className="h-5 w-5" />
              </button>
            )}

            {checkoutModal.stage === "summary" && (
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#164A83]">
                    Order Summary
                  </p>
                  <h3 className="font-display mt-0.5 text-xl font-extrabold text-[#142B50]">
                    Complete Your Enrollment
                  </h3>
                </div>

                <div className="space-y-2 rounded-2xl border border-[#164A83]/15 bg-[#F4F8FD] p-4 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-extrabold text-[#142B50] text-sm">
                      {courseData.title}
                    </span>
                    <span className="shrink-0 font-black text-lg text-[#142B50]">
                      ₹{activePrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600 pt-2 border-t border-slate-200/80">
                    <span>Account</span>
                    <span className="font-bold text-[#142B50] truncate max-w-[200px]">
                      {userEmail || "Authenticated Student"}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Included Tests</span>
                    <span className="font-bold text-[#142B50]">
                      {courseData.testCount} Papers
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={executePurchaseFlow}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF7014] py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#E8600A]"
                >
                  <Lock className="h-4 w-4" />
                  <span>Pay ₹{activePrice.toLocaleString("en-IN")} &amp; Unlock Now</span>
                </button>
                <p className="text-center text-[11px] leading-relaxed text-slate-500">
                  By completing payment, you agree to ExamBoost&apos;s{" "}
                  <a
                    href="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#164A83] underline"
                  >
                    Terms &amp; Conditions
                  </a>{" "}
                  and{" "}
                  <a
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#164A83] underline"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>
            )}

            {checkoutModal.stage === "processing" && (
              <div className="py-10 text-center space-y-3">
                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-3 border-[#FF7014] border-t-transparent" />
                <p className="font-display text-base font-extrabold text-[#142B50]">
                  Confirming Order &amp; Unlocking Tests...
                </p>
                <p className="text-xs text-slate-500">
                  Recording your verified purchase in Student &amp; Admin dashboards.
                </p>
              </div>
            )}

            {checkoutModal.stage === "success" && (
              <div className="space-y-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-[#142B50]">
                    Purchase Successful!
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {courseData.title} (₹
                    {checkoutModal.amountPaid.toLocaleString("en-IN")}) is now active
                    on your account.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-[11px] font-medium text-slate-600 space-y-1">
                  <div className="flex justify-between">
                    <span>Order ID:</span>
                    <span className="font-mono font-bold text-[#142B50]">
                      {checkoutModal.orderId}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment ID:</span>
                    <span className="font-mono font-bold text-[#142B50]">
                      {checkoutModal.paymentId}
                    </span>
                  </div>
                </div>
                {checkoutModal.emailSent && checkoutModal.emailTo && (
                  <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-left text-[11px] font-medium text-emerald-900">
                    <MailCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span>
                      Official PDF receipt &amp; plan breakdown sent to{" "}
                      <strong className="font-bold">{checkoutModal.emailTo}</strong>.
                    </span>
                  </div>
                )}
                {checkoutModal.orderId && checkoutModal.orderId !== "EXISTING" && (
                  <div>
                    <button
                      type="button"
                      disabled={isDownloadingReceipt}
                      onClick={async () => {
                        setIsDownloadingReceipt(true);
                        setReceiptDownloadError("");
                        const res = await downloadStudentReceiptPdf(
                          checkoutModal.orderId
                        );
                        setIsDownloadingReceipt(false);
                        if (!res.ok) {
                          setReceiptDownloadError(
                            res.error || "Could not download PDF receipt."
                          );
                        }
                      }}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#142B50]/20 bg-slate-50 py-2.5 text-xs font-extrabold text-[#142B50] transition hover:bg-slate-100 disabled:opacity-60"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>
                        {isDownloadingReceipt
                          ? "Preparing PDF Receipt..."
                          : "Download Official PDF Receipt"}
                      </span>
                    </button>
                    {receiptDownloadError && (
                      <p className="mt-1.5 text-[11px] font-semibold text-rose-600">
                        {receiptDownloadError}
                      </p>
                    )}
                  </div>
                )}
                <InstallAppInlineButton label="Download Student App (Laptop & Phone)" />
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Link
                    href="/dashboard?tab=test-series&welcome=app"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#142B50] py-3 text-xs font-extrabold text-white hover:bg-[#164A83]"
                  >
                    <span>Open Student Dashboard</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setCheckoutModal({ stage: "idle" })}
                    className="cursor-pointer rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-[#142B50] hover:bg-slate-50"
                  >
                    Stay Here
                  </button>
                </div>
              </div>
            )}

            {checkoutModal.stage === "error" && (
              <div className="space-y-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
                  <X className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#142B50]">
                    Checkout Notice
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {checkoutModal.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={executePurchaseFlow}
                  className="w-full cursor-pointer rounded-xl bg-[#FF7014] py-3 text-xs font-extrabold text-white hover:bg-[#E8600A]"
                >
                  Retry Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
