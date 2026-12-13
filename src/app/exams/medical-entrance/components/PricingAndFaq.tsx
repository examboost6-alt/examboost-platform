"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Crown,
  Minus,
  PlayCircle,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  formatINR,
  type CategoryCatalogCheckoutController,
} from "../../components/useCategoryCatalogCheckout";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  EDITABLE_MEDICAL_PLANS,
  MEDICAL_FAQS,
  type EditableMedicalPlanDefinition,
} from "./medicalData";

interface PricingSectionProps {
  checkout: CategoryCatalogCheckoutController;
}

interface FaqAndCtaSectionProps {
  onScrollTo: (id: string) => void;
}

/* ========================================================================= */
/* SECTION 2: PRICING PLANS (Bold Navy Band + Distinct Basic/Premium/Elite)  */
/* ========================================================================= */
export function PricingSection({ checkout }: PricingSectionProps) {
  const resolveCheckoutProduct = (
    plan: EditableMedicalPlanDefinition
  ): CatalogSeriesProduct => {
    const liveMatch = checkout.products.find(
      (p) => Number(p.id) === Number(plan.dbSeriesId)
    );
    if (liveMatch) {
      return {
        ...liveMatch,
        title: plan.title,
        exam: plan.examLabel,
        examDisplay: plan.examLabel,
        sellingPrice: plan.editablePriceInr,
        originalPrice: plan.originalPriceInr,
        totalTests: plan.totalPapers,
        validity: plan.validityLabel,
        features: plan.features,
      };
    }

    return {
      id: plan.dbSeriesId,
      title: plan.title,
      description: plan.tagline,
      category: "Medical",
      categorySlug: "medical",
      categoryDisplay: "Medical",
      exam: plan.examLabel,
      examDisplay: plan.examLabel,
      sellingPrice: plan.editablePriceInr,
      originalPrice: plan.originalPriceInr,
      discountPercent: Math.round(
        ((plan.originalPriceInr - plan.editablePriceInr) /
          plan.originalPriceInr) *
          100
      ),
      totalTests: plan.totalPapers,
      fullLengthTestsCount:
        plan.breakdown.find((b) => b.key === "full-mock")?.count || 5,
      sectionalTestsCount:
        (plan.breakdown.find((b) => b.key === "chapter")?.count || 0) +
        (plan.breakdown.find((b) => b.key === "part-syllabus")?.count || 0),
      freeTestsCount: 1,
      pyqIncluded: true,
      pyqCount: plan.breakdown.find((b) => b.key === "pyq")?.count || 5,
      validity: plan.validityLabel,
      planTier: plan.name,
      isBestValue: plan.tier === "premium",
      features: plan.features,
      thumbnailUrl: null,
      createdAt: new Date().toISOString(),
      enrollmentCount: 0,
      tests: [],
      productType: plan.badgeText || `${plan.name} Plan`,
      hasMissingPricingMeta: false,
    };
  };

  const getStepUpSummary = (plan: EditableMedicalPlanDefinition) => {
    if (plan.tier === "basic") {
      return "Starter • Core NCERT chapters, 5 full mocks & actual PYQs";
    }
    if (plan.tier === "premium") {
      return "2× papers (50 tests) • Step-by-step NCERT keys & Mistake Notebook";
    }
    return "80 papers • Everything in Premium + AI Custom NCERT Builder (20 credits)";
  };

  return (
    <section
      id="pricing-plans"
      className="relative scroll-mt-20 overflow-hidden bg-[#142B50] py-16 text-white sm:py-22"
    >
      {/* Subtle Clinical Grid on Navy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-sky-200">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7014]" />
              One-Time Payment • Valid Till NEET UG 2027 Cycle
            </div>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
              Choose Your <span className="text-[#FF7014]">NEET UG</span> Plan.
            </h2>
            <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-300 sm:text-base">
              Pick <strong className="text-white">Basic (₹699)</strong> to
              start, <strong className="text-white">Premium (₹1,199)</strong> for
              2× papers + Mistake Notebook, or{" "}
              <strong className="text-white">Elite (₹1,799)</strong> for 80
              papers + AI Custom NCERT Builder.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-2xl border border-sky-400/25 bg-[#0C1D38] px-4 py-3 text-xs font-bold text-sky-100">
            <Stethoscope className="h-4 w-4 text-[#FF7014]" />
            <span>
              Physics • Chemistry • Botany • Zoology (180Q / 720 Marks)
            </span>
          </div>
        </div>

        {checkout.catalogError && (
          <div className="mt-6 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold text-sky-100">
            Catalog Notice: {checkout.catalogError}
          </div>
        )}

        {/* 3 Distinctly Styled Cards */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {EDITABLE_MEDICAL_PLANS.map((plan, idx) => {
            const isBasic = plan.tier === "basic";
            const isPremium = plan.tier === "premium";
            const isElite = plan.tier === "elite";

            return (
              <motion.div
                key={plan.seriesId}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={`flex h-full flex-col justify-between overflow-hidden rounded-[22px] transition-transform duration-200 hover:-translate-y-0.5 ${
                  isPremium
                    ? "border-2 border-[#FF7014] bg-white text-[#142B50] shadow-xl lg:-mt-2 lg:mb-2"
                    : isElite
                      ? "border border-sky-400/50 bg-[#0B1B34] text-white shadow-lg"
                      : "border border-slate-200 bg-white text-[#142B50]"
                }`}
              >
                <div className="p-6 sm:p-7">
                  {/* Tier Header + Badge */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                          isElite ? "text-sky-300/80" : "text-slate-400"
                        }`}
                      >
                        {plan.examLabel}
                      </span>
                      <h3
                        className={`font-display text-xl font-extrabold ${
                          isElite ? "text-white" : "text-[#142B50]"
                        }`}
                      >
                        {plan.name}
                      </h3>
                    </div>

                    {plan.badgeText && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white ${
                          isElite
                            ? "bg-[#164A83]"
                            : isPremium
                              ? "bg-[#FF7014]"
                              : "bg-slate-700"
                        }`}
                      >
                        {isElite && (
                          <Crown className="h-3 w-3 text-[#FF7014]" />
                        )}
                        {plan.badgeText}
                      </span>
                    )}
                  </div>

                  {/* Quick Summary */}
                  <p
                    className={`mt-2 text-xs font-semibold leading-relaxed ${
                      isElite ? "text-sky-200/90" : "text-slate-600"
                    }`}
                  >
                    {getStepUpSummary(plan)}
                  </p>

                  {/* Price + Paper Count Pill */}
                  <div
                    className={`mt-4 flex items-end justify-between gap-2 border-b pb-4 ${
                      isElite ? "border-white/15" : "border-slate-100"
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-4xl font-extrabold">
                          {formatINR(plan.editablePriceInr)}
                        </span>
                        <span className="text-sm font-semibold line-through opacity-50">
                          {formatINR(plan.originalPriceInr)}
                        </span>
                      </div>
                      <p
                        className={`mt-1 inline-flex items-center gap-1 text-[11px] font-semibold ${
                          isElite ? "text-sky-200/80" : "text-slate-500"
                        }`}
                      >
                        <CalendarClock className="h-3.5 w-3.5 text-[#FF7014]" />
                        One-time • Till 2027 cycle
                      </p>
                    </div>

                    <div
                      className={`rounded-xl px-3.5 py-2 text-right ${
                        isElite
                          ? "border border-sky-400/30 bg-[#164A83]/60 text-white"
                          : isPremium
                            ? "border border-orange-200 bg-orange-50 text-[#C2410C]"
                            : "bg-[#E5F3FC] text-[#142B50]"
                      }`}
                    >
                      <div className="font-display text-lg font-black leading-none">
                        {plan.totalPapers}
                      </div>
                      <div className="mt-0.5 text-[10px] font-bold uppercase tracking-wider opacity-85">
                        Papers
                      </div>
                    </div>
                  </div>

                  {/* Clean 2x2 Paper Split Grid */}
                  <div className="mt-4">
                    <p
                      className={`mb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                        isElite ? "text-sky-300/80" : "text-slate-400"
                      }`}
                    >
                      Included Papers ({plan.totalPapers} Total)
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {plan.breakdown.map((row) => (
                        <div
                          key={row.key}
                          className={`rounded-xl border px-3 py-2 ${
                            isElite
                              ? "border-white/10 bg-white/5"
                              : "border-slate-100 bg-[#F8FBFF]"
                          }`}
                        >
                          <div
                            className={`text-[11px] font-medium ${
                              isElite ? "text-slate-300" : "text-slate-500"
                            }`}
                          >
                            {row.label}
                          </div>
                          <div
                            className={`mt-0.5 font-display text-sm font-extrabold ${
                              isElite ? "text-white" : "text-[#142B50]"
                            }`}
                          >
                            {row.count}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Clean Checklist */}
                  <ul className="mt-5 space-y-2 text-xs">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 font-medium"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            isElite || isPremium
                              ? "bg-[#FF7014] text-white"
                              : "bg-[#E5F3FC] text-[#164A83]"
                          }`}
                        >
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span className={isElite ? "text-slate-200" : ""}>
                          {feat}
                        </span>
                      </li>
                    ))}

                    {isBasic && (
                      <>
                        <li className="flex items-start gap-2.5 font-medium text-slate-400">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                            <Minus className="h-2.5 w-2.5" />
                          </span>
                          <span>Mistake Notebook &amp; Speed Analytics</span>
                        </li>
                        <li className="flex items-start gap-2.5 font-medium text-slate-400">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                            <Minus className="h-2.5 w-2.5" />
                          </span>
                          <span>AI Custom NCERT Builder (20 credits)</span>
                        </li>
                      </>
                    )}

                    {isPremium && (
                      <li className="flex items-start gap-2.5 font-medium text-slate-400">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                          <Minus className="h-2.5 w-2.5" />
                        </span>
                        <span>AI Custom NCERT Builder (20 credits)</span>
                      </li>
                    )}
                  </ul>

                  {plan.aiCreditExplanation && (
                    <div className="mt-3.5 rounded-xl border border-[#FF7014]/35 bg-[#FF7014]/15 px-3 py-2 text-[11px] font-medium leading-relaxed text-orange-100">
                      <span className="inline-flex items-center gap-1 font-extrabold text-white">
                        <Cpu className="h-3.5 w-3.5 text-[#FF7014]" />
                        1 AI Credit:
                      </span>{" "}
                      Generates 1 customized NCERT practice test paper.
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="space-y-2 px-6 pb-6 sm:px-7 sm:pb-7">
                  {checkout.isOwned(plan.dbSeriesId) ? (
                    <Link
                      href="/dashboard?tab=test-series"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-emerald-600 px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Owned • Go to Dashboard</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        checkout.handleBuyNow(resolveCheckoutProduct(plan))
                      }
                      className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition-colors ${
                        isPremium || isElite
                          ? "bg-[#FF7014] hover:bg-[#E8600A]"
                          : "bg-[#142B50] hover:bg-[#164A83]"
                      }`}
                    >
                      <span>
                        Unlock {plan.name} • {formatINR(plan.editablePriceInr)}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}

                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    <Link
                      href={`/series/${plan.seriesId}`}
                      className={`inline-flex items-center justify-center gap-1 rounded-[10px] py-2 text-[11px] font-bold transition-colors ${
                        isElite
                          ? "bg-white/10 text-sky-200 hover:bg-white/15"
                          : "bg-[#F4F8FD] text-[#142B50] hover:bg-[#E5F3FC]"
                      }`}
                    >
                      <span>View All {plan.totalPapers} Papers →</span>
                    </Link>
                    <Link
                      href={`/test/${plan.freeMockTestId}/instructions`}
                      className={`inline-flex items-center justify-center gap-1 rounded-[10px] py-2 text-[11px] font-bold transition-colors ${
                        isElite
                          ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                          : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      }`}
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      <span>Free Mock</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Dark-Navy Comparison Chart */}
        <div className="mt-10 overflow-hidden rounded-[20px] border border-sky-400/25 bg-[#0C1D38]/95">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-6 py-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-sky-300">
                One-Time Payment • Valid Till NEET UG 2027 Cycle
              </p>
              <h3 className="font-display text-base font-extrabold text-white sm:text-lg">
                NEET UG Plan Comparison (Basic vs Premium vs Elite)
              </h3>
            </div>
            <span className="rounded-full bg-[#FF7014]/20 px-3 py-1 text-xs font-bold text-[#FFB07C]">
              25 / 50 / 80 Test Papers
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-extrabold uppercase tracking-wider text-slate-300">
                  <th className="px-6 py-3.5">NEET UG Feature / Count</th>
                  <th className="px-4 py-3.5 text-white">BASIC (₹699)</th>
                  <th className="px-4 py-3.5 text-[#FFB07C]">PREMIUM (₹1,199)</th>
                  <th className="px-4 py-3.5 text-sky-300">ELITE (₹1,799)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 font-medium text-slate-200">
                <tr>
                  <td className="px-6 py-3 font-bold text-white">
                    Total Test Papers
                  </td>
                  <td className="px-4 py-3">25 Test Papers</td>
                  <td className="px-4 py-3 font-bold text-white">
                    50 Test Papers
                  </td>
                  <td className="px-4 py-3 font-bold text-sky-200">
                    80 Test Papers
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">
                    Chapter-wise tests (NCERT)
                  </td>
                  <td className="px-4 py-3">10</td>
                  <td className="px-4 py-3">25</td>
                  <td className="px-4 py-3">45</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">
                    Part syllabus tests
                  </td>
                  <td className="px-4 py-3">5</td>
                  <td className="px-4 py-3">10</td>
                  <td className="px-4 py-3">15</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">
                    Full-length mock tests (180 Qs)
                  </td>
                  <td className="px-4 py-3">5</td>
                  <td className="px-4 py-3">10</td>
                  <td className="px-4 py-3">15</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">
                    Previous year papers (Actual PYQs)
                  </td>
                  <td className="px-4 py-3">5</td>
                  <td className="px-4 py-3">5</td>
                  <td className="px-4 py-3">5</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">
                    NCERT Solutions &amp; Analytics
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    Standard explanations &amp; basic score
                  </td>
                  <td className="px-4 py-3 font-bold text-emerald-300">
                    Step-by-step NCERT + Mistake Notebook + Speed Analytics
                  </td>
                  <td className="px-4 py-3 font-bold text-emerald-300">
                    Everything in Premium + Weak-Topic Tests
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">
                    AI Custom NCERT Test Builder
                  </td>
                  <td className="px-4 py-3 text-slate-400">Not Included</td>
                  <td className="px-4 py-3 text-slate-400">Not Included</td>
                  <td className="px-4 py-3 font-bold text-[#FF7014]">
                    20 AI Credits (1 credit = 1 custom test)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================= */
/* SECTION 8: FAQS AND FINAL CTA (Soft Sky Band + Clean Divider Accordion)   */
/* ========================================================================= */
export function FaqAndCtaSection({ onScrollTo }: FaqAndCtaSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section
      id="medical-faqs"
      className="scroll-mt-20 border-t border-slate-200/70 bg-[#E5F3FC] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Sticky Intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#164A83]">
                Frequently Asked Questions
              </p>
              <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-3xl">
                Questions About NEET Tests, NCERT &amp; Plans
              </h2>
              <p className="mt-3 text-sm font-medium leading-relaxed text-slate-700">
                Everything you should know before starting your NEET UG
                preparation on ExamBoost.
              </p>

              <div className="mt-6 rounded-r-xl border-l-4 border-[#FF7014] bg-white/80 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#142B50]">
                  <ShieldCheck className="h-4 w-4 text-[#FF7014]" />
                  <span>Latest 180-Q NEET Pattern &amp; Actual PYQs</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Every mock test aligns with Class 11 &amp; 12 NCERT across
                  Botany, Zoology, Physics, and Chemistry — valid till the 2027
                  exam cycle.
                </p>
              </div>
            </div>
          </div>

          {/* Right Open Divider-Style Accordion */}
          <div className="divide-y divide-[#164A83]/15 border-y border-[#164A83]/15 lg:col-span-8">
            {MEDICAL_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="font-display text-sm font-extrabold text-[#142B50] sm:text-base">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#164A83] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#FF7014]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <p className="pb-4 pr-8 text-xs font-medium leading-relaxed text-slate-700 sm:text-sm">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Final CTA Banner */}
        <div className="mt-14 rounded-[22px] bg-[#142B50] p-7 text-white shadow-sm sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-200">
                ExamBoost Medical Entrance
              </p>
              <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl lg:text-4xl">
                Your MBBS Dream Deserves a{" "}
                <span className="text-[#FF7014]">Smarter</span> Test System.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                Test your readiness with a free 180-question NEET mock or unlock
                25 to 80 NEET UG tests starting at ₹699 (valid till 2027 cycle).
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onScrollTo("pricing-plans")}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#FF7014] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#E8600A]"
              >
                <span>Explore NEET Plans</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                href="/test/mock-med-1-test-1/instructions"
                className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#142B50]"
              >
                <PlayCircle className="h-4 w-4" />
                <span>Start Free NEET Mock</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
