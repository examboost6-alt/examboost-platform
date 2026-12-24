"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Crown,
  Minus,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import {
  formatINR,
  type CategoryCatalogCheckoutController,
} from "../../components/useCategoryCatalogCheckout";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CPA_FAQS,
  EDITABLE_CPA_PLANS,
  EDITABLE_CPA_SECTION_PACKS,
  type EditableCpaPlanDefinition,
} from "./cpaData";

interface PricingSectionProps {
  checkout: CategoryCatalogCheckoutController;
}

interface FaqAndCtaSectionProps {
  onScrollTo: (id: string) => void;
}

/* ========================================================================= */
/* SECTION 2: PRICING PLANS (Bold Navy Band + Basic / Premium / Elite)       */
/* ========================================================================= */
export function PricingSection({ checkout }: PricingSectionProps) {
  const resolveCheckoutProduct = (
    plan: EditableCpaPlanDefinition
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
      category: "CPA / CMA / CIA / EA",
      categorySlug: "finance-accounting",
      categoryDisplay: "CPA / CMA / CIA / EA",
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
        plan.breakdown.find((b) => b.key === "full-mock")?.count || 6,
      sectionalTestsCount:
        (plan.breakdown.find((b) => b.key === "mcq-drill")?.count || 0) +
        (plan.breakdown.find((b) => b.key === "tbs-set")?.count || 0),
      freeTestsCount: 1,
      pyqIncluded: true,
      pyqCount:
        plan.breakdown.find((b) => b.key === "aicpa-released")?.count || 4,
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

  const getStepUpSummary = (plan: EditableCpaPlanDefinition) => {
    if (plan.tier === "basic") {
      return "Starter • 12 Months access to Core + Discipline MCQ/TBS banks";
    }
    if (plan.tier === "premium") {
      return "2× sets (50 tests) • 18 Months + ASC/IRC walkthroughs & Mistake Notebook";
    }
    return "80 sets • 24 Months + AI Custom CPA Builder (20 credits)";
  };

  return (
    <section
      id="pricing-plans"
      className="relative scroll-mt-20 overflow-hidden bg-[#142B50] py-16 text-white sm:py-22"
    >
      {/* Subtle Blueprint Grid on Navy */}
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
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-sky-200">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7014]" />
              One-Time Payment • Covers All 4 US CPA Exam Sections
            </div>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl">
              Choose Your <span className="text-[#FF7014]">US CPA</span> Plan.
            </h2>
            <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-300 sm:text-base">
              Start with <strong className="text-white">Basic (₹999)</strong>,
              upgrade to <strong className="text-white">Premium (₹1,999)</strong>{" "}
              for exhibit TBS walkthroughs &amp; Mistake Notebook, or{" "}
              <strong className="text-white">Elite (₹2,999)</strong> for 24-month
              access + AI Custom CPA Builder.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-2xl border border-sky-400/25 bg-[#0C1D38] px-4 py-3 text-xs font-bold text-sky-100">
            <Award className="h-4 w-4 text-[#FF7014]" />
            <span>FAR • AUD • REG + BAR / ISC / TCP (50% MCQ + 50% TBS)</span>
          </div>
        </div>

        {checkout.catalogError && (
          <div className="mt-6 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold text-sky-100">
            Catalog Notice: {checkout.catalogError}
          </div>
        )}

        {/* 3 Distinctly Styled Cards */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {EDITABLE_CPA_PLANS.map((plan, idx) => {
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

                  <p
                    className={`mt-2 text-xs font-semibold leading-relaxed ${
                      isElite ? "text-sky-200/90" : "text-slate-600"
                    }`}
                  >
                    {getStepUpSummary(plan)}
                  </p>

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
                        One-time • {plan.validityLabel.split("•")[0].trim()}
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
                        Sets
                      </div>
                    </div>
                  </div>

                  {/* 2x2 Breakdown */}
                  <div className="mt-4">
                    <p
                      className={`mb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                        isElite ? "text-sky-300/80" : "text-slate-400"
                      }`}
                    >
                      Included Sets ({plan.totalPapers} Total)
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

                  {/* Features Checklist */}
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
                          <span>Mistake Notebook &amp; Testlet Pacing</span>
                        </li>
                        <li className="flex items-start gap-2.5 font-medium text-slate-400">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                            <Minus className="h-2.5 w-2.5" />
                          </span>
                          <span>AI Custom CPA Builder (20 credits)</span>
                        </li>
                      </>
                    )}

                    {isPremium && (
                      <li className="flex items-start gap-2.5 font-medium text-slate-400">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                          <Minus className="h-2.5 w-2.5" />
                        </span>
                        <span>AI Custom CPA Builder (20 credits)</span>
                      </li>
                    )}
                  </ul>

                  {plan.aiCreditExplanation && (
                    <div className="mt-3.5 rounded-xl border border-[#FF7014]/35 bg-[#FF7014]/15 px-3 py-2 text-[11px] font-medium leading-relaxed text-orange-100">
                      <span className="inline-flex items-center gap-1 font-extrabold text-white">
                        <Cpu className="h-3.5 w-3.5 text-[#FF7014]" />
                        1 AI Credit:
                      </span>{" "}
                      Generates 1 customized CPA practice paper.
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
                      <span>View All {plan.totalPapers} Sets →</span>
                    </Link>
                    <Link
                      href={`/series/${plan.seriesId}`}
                      className={`inline-flex items-center justify-center gap-1 rounded-[10px] py-2 text-[11px] font-bold transition-colors ${
                        isElite
                          ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                          : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      }`}
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      <span>Free Demo</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="mt-10 overflow-hidden rounded-[20px] border border-sky-400/25 bg-[#0C1D38]/95">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-6 py-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-sky-300">
                One-Time Payment • All 4 AICPA Evolution Exam Sections
              </p>
              <h3 className="font-display text-base font-extrabold text-white sm:text-lg">
                US CPA Plan Comparison (Basic vs Premium vs Elite)
              </h3>
            </div>
            <span className="rounded-full bg-[#FF7014]/20 px-3 py-1 text-xs font-bold text-[#FFB07C]">
              25 / 50 / 80 Assessment Sets
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-extrabold uppercase tracking-wider text-slate-300">
                  <th className="px-6 py-3.5">US CPA Feature / Count</th>
                  <th className="px-4 py-3.5 text-white">BASIC (₹999)</th>
                  <th className="px-4 py-3.5 text-[#FFB07C]">PREMIUM (₹1,999)</th>
                  <th className="px-4 py-3.5 text-sky-300">ELITE (₹2,999)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 font-medium text-slate-200">
                <tr>
                  <td className="px-6 py-3 font-bold text-white">Access Validity</td>
                  <td className="px-4 py-3">12 Months</td>
                  <td className="px-4 py-3 font-bold text-white">18 Months</td>
                  <td className="px-4 py-3 font-bold text-sky-200">24 Months</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">Total Assessments</td>
                  <td className="px-4 py-3">25 Sets</td>
                  <td className="px-4 py-3 font-bold text-white">50 Sets</td>
                  <td className="px-4 py-3 font-bold text-sky-200">80 Sets</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">Blueprint MCQ Drills</td>
                  <td className="px-4 py-3">10</td>
                  <td className="px-4 py-3">20</td>
                  <td className="px-4 py-3">35</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">Task-Based Simulations (TBS)</td>
                  <td className="px-4 py-3">5</td>
                  <td className="px-4 py-3">12 (Multi-Exhibit)</td>
                  <td className="px-4 py-3">20 (Multi-Exhibit)</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">Full 4-Hr Prometric Mocks</td>
                  <td className="px-4 py-3">6</td>
                  <td className="px-4 py-3">12</td>
                  <td className="px-4 py-3">18</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">AICPA Released Sample Sets</td>
                  <td className="px-4 py-3">4</td>
                  <td className="px-4 py-3">6</td>
                  <td className="px-4 py-3">7</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">Authoritative Keys &amp; Analytics</td>
                  <td className="px-4 py-3 text-slate-300">Standard GAAP/IRC keys</td>
                  <td className="px-4 py-3 font-bold text-emerald-300">
                    ASC/GAAS Walkthroughs + Mistake Notebook + Pacing
                  </td>
                  <td className="px-4 py-3 font-bold text-emerald-300">
                    Everything in Premium + Remediation Drills
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">Study Planner, Labs &amp; Flashcards</td>
                  <td className="px-4 py-3 text-slate-300">Free Diagnostic + PDF Report</td>
                  <td className="px-4 py-3 font-bold text-emerald-300">
                    30-Day Planner + Heatmap + JE/TBS Labs + 1d–14d Flashcards
                  </td>
                  <td className="px-4 py-3 font-bold text-emerald-300">
                    Everything in Premium + Verified CPA AI Tutor + Leaderboard
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-bold text-white">AI Custom CPA Test Builder</td>
                  <td className="px-4 py-3 text-slate-400">Not Included</td>
                  <td className="px-4 py-3 text-slate-400">Not Included</td>
                  <td className="px-4 py-3 font-bold text-[#FF7014]">
                    20 AI Credits + Weak-Topic Remediation
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Section-Wise Purchase Option (FAR / AUD / REG / BAR / ISC / TCP ₹399–₹499) */}
        <div id="section-packs" className="mt-14 scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-sky-200">
                Single-Section Focus • ₹399 – ₹499
              </span>
              <h3 className="font-display mt-2.5 text-2xl font-extrabold text-white sm:text-3xl">
                Only Weak in One Section? Pick a{" "}
                <span className="text-[#FF7014]">Section-Wise Practice Pack</span>
              </h3>
              <p className="mt-1.5 max-w-2xl text-xs text-slate-300 sm:text-sm">
                6 months focused access for individual Core (FAR, AUD, REG — ₹499) or Discipline (BAR, ISC, TCP — ₹399) sections. Every pack includes the Free Diagnostic &amp; Downloadable Progress PDF.
              </p>
            </div>

            <Link
              href="/exams/us-cpa/readiness-assessment"
              className="inline-flex shrink-0 items-center gap-2 rounded-[12px] border border-[#FF7014] bg-[#FF7014]/15 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#FF7014]"
            >
              <span>Check Weakest Section Free</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EDITABLE_CPA_SECTION_PACKS.map((pack) => (
              <div
                key={pack.seriesId}
                className="flex flex-col justify-between rounded-[20px] border border-white/15 bg-[#0C1D38] p-5 text-white transition hover:border-[#FF7014]/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#164A83] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-sky-100">
                      {pack.sectionFocus} • {pack.totalPapers} Sets
                    </span>
                    <span className="text-[11px] font-bold text-slate-300">
                      6 Months
                    </span>
                  </div>

                  <h4 className="font-display mt-3 text-lg font-extrabold text-white">
                    {pack.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {pack.tagline}
                  </p>

                  <div className="mt-4 flex items-baseline gap-2 border-y border-white/10 py-3">
                    <span className="font-display text-3xl font-extrabold text-[#FF7014]">
                      {formatINR(pack.editablePriceInr)}
                    </span>
                    <span className="text-xs font-semibold line-through opacity-50">
                      {formatINR(pack.originalPriceInr)}
                    </span>
                    <span className="ml-auto text-[11px] font-bold text-emerald-300">
                      One-time
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-[11px] text-slate-200">
                    {pack.differencesHighlight.map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#FF7014]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  {checkout.isOwned(pack.dbSeriesId) ? (
                    <Link
                      href="/dashboard?tab=test-series"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Owned</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        checkout.handleBuyNow(resolveCheckoutProduct(pack))
                      }
                      className="flex-1 cursor-pointer rounded-xl bg-[#FF7014] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#E8600A]"
                    >
                      Unlock {pack.sectionFocus} • {formatINR(pack.editablePriceInr)}
                    </button>
                  )}

                  <Link
                    href={`/series/${pack.seriesId}`}
                    className="rounded-xl border border-white/20 bg-white/5 px-3 py-2.5 text-xs font-bold text-sky-200 hover:bg-white/15"
                  >
                    View Sets
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================= */
/* SECTION 8: FAQS AND FINAL CTA                                             */
/* ========================================================================= */
export function FaqAndCtaSection({ onScrollTo }: FaqAndCtaSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section
      id="cpa-faqs"
      className="scroll-mt-20 border-t border-slate-200/70 bg-[#E5F3FC] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#164A83]">
                Frequently Asked Questions
              </p>
              <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-3xl">
                Questions About US CPA, TBS &amp; Blueprints
              </h2>
              <p className="mt-3 text-sm font-medium leading-relaxed text-slate-700">
                Everything candidates should know before preparing for FAR, AUD,
                REG &amp; Discipline sections on ExamBoost.
              </p>

              <div className="mt-6 rounded-r-xl border-l-4 border-[#FF7014] bg-white/80 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#142B50]">
                  <ShieldCheck className="h-4 w-4 text-[#FF7014]" />
                  <span>AICPA Blueprint Aligned Practice</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Covers all 3 Core exams plus BAR, ISC &amp; TCP tracks with
                  balanced MCQ &amp; Task-Based Simulation preparation.
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#164A83]/15 border-y border-[#164A83]/15 lg:col-span-8">
            {CPA_FAQS.map((faq, idx) => {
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
                ExamBoost Global Finance Certifications
              </p>
              <h2 className="font-display mt-2 text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl lg:text-4xl">
                Ready to Cross{" "}
                <span className="text-[#FF7014]">75 Scaled</span> on Every CPA
                Section?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                Unlock FAR, AUD, REG + Discipline (BAR/ISC/TCP) practice packs
                starting at ₹999 one-time.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onScrollTo("pricing-plans")}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#FF7014] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#E8600A]"
              >
                <span>Explore CPA Plans</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                href="/series/mock-cpa-premium"
                className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#142B50]"
              >
                <PlayCircle className="h-4 w-4" />
                <span>Inspect CPA Package</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
