"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileText,
  HelpCircle,
  Layers,
  Lock,
  PlayCircle,
  ShieldCheck,
  ShoppingBag,
  X,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import { MARKETPLACE_FAQS } from "./examsMeta";

interface ProductDetailsModalProps {
  product: CatalogSeriesProduct | null;
  isOwned: boolean;
  onClose: () => void;
  onBuyNow: (product: CatalogSeriesProduct) => void;
  onGoToDashboard: () => void;
}

export default function ProductDetailsModal({
  product,
  isOwned,
  onClose,
  onBuyNow,
  onGoToDashboard,
}: ProductDetailsModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = prevOverflow;
    };
  }, [product, onClose]);

  if (!product) return null;

  const relevantFaqs = MARKETPLACE_FAQS.slice(0, 4);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4 lg:p-6 bg-[#081529]/70 backdrop-blur-sm"
    >
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      <div className="relative z-10 w-full max-w-5xl max-h-[94dvh] sm:max-h-[90vh] bg-white dark:bg-slate-900 rounded-t-[26px] sm:rounded-[26px] border border-[#164A83]/20 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-8 py-5 bg-gradient-to-r from-[#142B50] via-[#164A83] to-[#142B50] text-white flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[11px] font-extrabold uppercase tracking-wider text-sky-100">
                {product.categoryDisplay}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FF7014] text-white text-[11px] font-extrabold">
                {product.examDisplay}
              </span>
              {isOwned && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-extrabold">
                  <CheckCircle2 className="w-3 h-3" /> Active in Dashboard
                </span>
              )}
            </div>
            <h2
              id="product-detail-title"
              className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug"
            >
              {product.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left 7 cols: Description, Breakdown, Included Tests, FAQs */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#164A83] dark:text-sky-300 mb-2">
                  Package Overview
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  {product.description ||
                    "Official ExamBoost test series package managed in our live catalog."}
                </p>
              </div>

              {/* Spec Summary Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-2xl bg-[#F4F9FE] dark:bg-slate-800/70 border border-[#164A83]/12 dark:border-slate-700 p-3.5">
                  <FileText className="w-4 h-4 text-[#164A83] dark:text-sky-300 mb-1.5" />
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Full-Length Tests
                  </div>
                  <div className="text-sm font-extrabold text-[#142B50] dark:text-white mt-0.5">
                    {product.fullLengthTestsCount}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F4F9FE] dark:bg-slate-800/70 border border-[#164A83]/12 dark:border-slate-700 p-3.5">
                  <Layers className="w-4 h-4 text-[#FF7014] mb-1.5" />
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Sectional / Quiz
                  </div>
                  <div className="text-sm font-extrabold text-[#142B50] dark:text-white mt-0.5">
                    {product.sectionalTestsCount > 0 ? product.sectionalTestsCount : "Not listed"}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F4F9FE] dark:bg-slate-800/70 border border-[#164A83]/12 dark:border-slate-700 p-3.5">
                  <FileCheck2 className="w-4 h-4 text-emerald-600 mb-1.5" />
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    PYQ Coverage
                  </div>
                  <div className="text-sm font-extrabold text-[#142B50] dark:text-white mt-0.5">
                    {product.pyqIncluded
                      ? product.pyqCount
                        ? `${product.pyqCount} Papers`
                        : "Included"
                      : "Not specified"}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F4F9FE] dark:bg-slate-800/70 border border-[#164A83]/12 dark:border-slate-700 p-3.5">
                  <CalendarClock className="w-4 h-4 text-[#164A83] dark:text-sky-300 mb-1.5" />
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Validity
                  </div>
                  <div className="text-sm font-extrabold text-[#142B50] dark:text-white mt-0.5">
                    {product.validity || "Not specified"}
                  </div>
                </div>
              </div>

              {/* Linked Tests from Supabase `tests` table */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
                    Published Tests in This Series ({product.tests.length} linked / {product.totalTests} total)
                  </h3>
                </div>

                {product.tests.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                    Individual test schedules are managed in your Student Dashboard after enrollment. Total package capacity: {product.totalTests} tests.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {product.tests.map((test) => {
                      const canAttempt = test.isFree || isOwned;
                      return (
                        <div
                          key={test.id}
                          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-extrabold text-[#142B50] dark:text-white">
                                {test.title}
                              </span>
                              <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-[#164A83] dark:text-sky-300">
                                {test.type}
                              </span>
                              {test.isFree && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                                  Free Preview
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1">
                              {test.totalQuestions !== null && (
                                <span>{test.totalQuestions} Questions</span>
                              )}
                              {test.durationMinutes !== null && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3" /> {test.durationMinutes} Mins
                                </span>
                              )}
                            </div>
                          </div>

                          {canAttempt ? (
                            <Link
                              href={`/test/${test.id}/instructions`}
                              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 transition-colors"
                            >
                              <PlayCircle className="w-3.5 h-3.5" />
                              {test.isFree && !isOwned ? "Try Free" : "Start Test"}
                            </Link>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold shrink-0">
                              <Lock className="w-3.5 h-3.5" /> Locked
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Feature breakdown (only verified items) */}
              {product.features.length > 0 && (
                <div>
                  <h3 className="text-base font-extrabold text-[#142B50] dark:text-white mb-2.5">
                    Included Package Highlights
                  </h3>
                  <ul className="space-y-2">
                    {product.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Relevant FAQs */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-extrabold text-[#142B50] dark:text-white flex items-center gap-2 mb-3">
                  <HelpCircle className="w-4 h-4 text-[#FF7014]" /> Purchase &amp; Access FAQs
                </h3>
                <div className="space-y-2.5">
                  {relevantFaqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="rounded-xl bg-[#F8FBFF] dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 p-3.5"
                    >
                      <div className="text-xs font-extrabold text-[#142B50] dark:text-white mb-1">
                        {faq.q}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 cols: Sticky Desktop Purchase Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-0">
              <div className="rounded-[22px] bg-[#F4F9FE] dark:bg-slate-800/70 border border-[#164A83]/18 dark:border-slate-700 p-5 sm:p-6 space-y-5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#164A83] dark:text-sky-300">
                    Official Package Pricing
                  </div>
                  <div className="flex items-baseline gap-2.5 mt-1">
                    <span className="text-3xl sm:text-4xl font-black text-[#142B50] dark:text-white">
                      ₹{product.sellingPrice.toLocaleString("en-IN")}
                    </span>
                    {product.originalPrice !== null &&
                      product.originalPrice > product.sellingPrice && (
                        <span className="text-base font-bold text-slate-400 line-through">
                          ₹{product.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                  </div>
                  {product.discountPercent !== null && product.discountPercent > 0 && (
                    <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                      You Save {product.discountPercent}%
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-200 border-y border-[#164A83]/12 dark:border-slate-700 py-4">
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Package ID</span>
                    <span className="font-bold">#{product.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Total Tests</span>
                    <span className="font-bold">{product.totalTests} Tests</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Validity</span>
                    <span className="font-bold">{product.validity || "Not specified in catalog"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Delivery</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400">
                      Instant Account Unlock
                    </span>
                  </div>
                </div>

                {isOwned ? (
                  <button
                    type="button"
                    onClick={onGoToDashboard}
                    className="w-full py-3.5 px-5 rounded-[14px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Already Purchased • Open Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onBuyNow(product)}
                    className="w-full py-3.5 px-5 rounded-[14px] bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-sm shadow-[0_12px_26px_-10px_rgba(255,112,20,0.75)] transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Buy Now • ₹{product.sellingPrice.toLocaleString("en-IN")}</span>
                  </button>
                )}

                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400 pt-1">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-[#164A83] dark:text-sky-300" />
                    Razorpay Verified Checkout
                  </span>
                  <Link href="/refund" className="underline hover:text-[#FF7014]">
                    Refund Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Mobile Purchase CTA Bar */}
        <div className="lg:hidden px-4 py-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div>
            <div className="text-lg font-black text-[#142B50] dark:text-white leading-none">
              ₹{product.sellingPrice.toLocaleString("en-IN")}
            </div>
            <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
              {product.totalTests} Tests
            </div>
          </div>

          {isOwned ? (
            <button
              type="button"
              onClick={onGoToDashboard}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5"
            >
              <span>Open Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onBuyNow(product)}
              className="px-6 py-2.5 rounded-xl bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-xs shadow-md flex items-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Buy Now</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
