"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Eye,
  FileCheck2,
  FileText,
  Layers,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import { CATEGORY_MAP } from "./examsMeta";

interface ProductCardProps {
  product: CatalogSeriesProduct;
  index: number;
  isOwned: boolean;
  onViewDetails: (product: CatalogSeriesProduct) => void;
  onBuyNow: (product: CatalogSeriesProduct) => void;
  onGoToDashboard: () => void;
}

export default function ProductCard({
  product,
  index,
  isOwned,
  onViewDetails,
  onBuyNow,
  onGoToDashboard,
}: ProductCardProps) {
  const catMeta = CATEGORY_MAP.get(
    product.categorySlug === "other" ? "all" : product.categorySlug
  );
  const Icon = catMeta?.icon || BookOpen;
  const accent = catMeta?.accent || "#164A83";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      className="group relative h-full flex flex-col bg-white dark:bg-slate-900 rounded-[22px] border border-[#164A83]/15 dark:border-slate-800 hover:border-[#164A83]/40 dark:hover:border-sky-400/40 shadow-[0_10px_28px_-14px_rgba(15,34,73,0.12)] hover:shadow-[0_22px_44px_-16px_rgba(15,34,73,0.22)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      {/* Top hover bar */}
      <div
        className="absolute inset-x-0 top-0 h-[3px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-20"
        style={{ background: `linear-gradient(90deg, ${accent}, #FF7014)` }}
      />

      {/* Exam-specific Visual Header / Thumbnail */}
      <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-[#EDF7FD] via-[#E5F3FC] to-[#F8FBFF] dark:from-[#0C1D3A] dark:via-[#11274D] dark:to-slate-900 border-b border-[#164A83]/10 dark:border-slate-800 shrink-0">
        {product.thumbnailUrl ? (
          <img
            src={product.thumbnailUrl}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="relative w-full h-full p-5 flex flex-col justify-between overflow-hidden">
            {/* Subtle grid & wave lines inside card header */}
            <svg
              viewBox="0 0 360 160"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-60 dark:opacity-20"
            >
              <path
                d="M -20 130 C 60 90, 140 140, 230 85 C 290 50, 335 70, 380 40"
                stroke="#164A83"
                strokeOpacity="0.16"
                strokeWidth="2"
              />
              <circle cx="310" cy="36" r="46" fill="#FFFFFF" fillOpacity="0.55" />
            </svg>

            <div className="relative z-10 flex items-start justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 dark:bg-slate-900/90 border border-[#164A83]/15 dark:border-slate-700 text-[11px] font-extrabold text-[#142B50] dark:text-sky-200 shadow-xs">
                <Icon className="w-3.5 h-3.5" style={{ color: accent }} />
                {product.categoryDisplay}
              </span>

              {product.discountPercent !== null && product.discountPercent > 0 ? (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FF7014] text-white text-[11px] font-extrabold shadow-xs">
                  {product.discountPercent}% OFF
                </span>
              ) : isOwned ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold shadow-xs">
                  <CheckCircle2 className="w-3 h-3" /> Enrolled
                </span>
              ) : product.freeTestsCount > 0 ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                  <Sparkles className="w-3 h-3" /> {product.freeTestsCount} Free Demo
                </span>
              ) : null}
            </div>

            <div className="relative z-10 flex items-end justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-11 h-11 rounded-2xl bg-white dark:bg-slate-900 border border-[#164A83]/15 dark:border-slate-700 shadow-sm flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                  style={{ color: accent }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Target Exam
                  </div>
                  <div className="text-xs font-extrabold text-[#142B50] dark:text-white">
                    {product.examDisplay}
                  </div>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-lg bg-[#142B50] text-white text-[11px] font-extrabold">
                {product.totalTests} Tests
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="mb-3">
          <h3 className="text-lg sm:text-[1.18rem] font-extrabold text-[#142B50] dark:text-white leading-snug tracking-tight group-hover:text-[#164A83] dark:group-hover:text-sky-300 transition-colors line-clamp-2">
            {product.title}
          </h3>
          {product.description && (
            <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed mt-1.5 line-clamp-2">
              {product.description}
            </p>
          )}
        </div>

        {/* Key Verified Package Metrics */}
        <div className="grid grid-cols-2 gap-2 my-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-2 rounded-xl bg-[#F4F9FE] dark:bg-slate-800/70 px-3 py-2 border border-[#164A83]/10 dark:border-slate-700/60">
            <FileText className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 leading-none">
                Full Mocks
              </div>
              <div className="font-extrabold text-[#142B50] dark:text-white mt-0.5 truncate">
                {product.fullLengthTestsCount} {product.fullLengthTestsCount === 1 ? "Test" : "Tests"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-[#F4F9FE] dark:bg-slate-800/70 px-3 py-2 border border-[#164A83]/10 dark:border-slate-700/60">
            <Layers className="w-3.5 h-3.5 text-[#FF7014] shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 leading-none">
                Sectional / Quiz
              </div>
              <div className="font-extrabold text-[#142B50] dark:text-white mt-0.5 truncate">
                {product.sectionalTestsCount > 0
                  ? `${product.sectionalTestsCount} Linked`
                  : "Not listed"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 px-3 py-2 border border-slate-200/70 dark:border-slate-800">
            <CalendarClock className="w-3.5 h-3.5 text-[#164A83] dark:text-sky-300 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 leading-none">
                Validity
              </div>
              <div className="font-bold text-[#142B50] dark:text-slate-200 mt-0.5 truncate">
                {product.validity || "See details"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 px-3 py-2 border border-slate-200/70 dark:border-slate-800">
            <FileCheck2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 leading-none">
                PYQ Access
              </div>
              <div className="font-bold text-[#142B50] dark:text-slate-200 mt-0.5 truncate">
                {product.pyqIncluded
                  ? product.pyqCount
                    ? `${product.pyqCount} PYQs`
                    : "Included"
                  : "Not specified"}
              </div>
            </div>
          </div>
        </div>

        {/* Pricing + CTA Footer */}
        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3.5">
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Package Price
              </div>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-black text-[#142B50] dark:text-white">
                  ₹{product.sellingPrice.toLocaleString("en-IN")}
                </span>
                {product.originalPrice !== null &&
                  product.originalPrice > product.sellingPrice && (
                    <span className="text-sm font-bold text-slate-400 line-through">
                      ₹{product.originalPrice.toLocaleString("en-IN")}
                    </span>
                  )}
              </div>
            </div>

            {product.discountPercent !== null && product.discountPercent > 0 ? (
              <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-full">
                Save {product.discountPercent}%
              </span>
            ) : (
              <span className="text-[11px] font-bold text-[#164A83] dark:text-sky-300 bg-[#E5F3FC] dark:bg-[#164A83]/25 px-2.5 py-1 rounded-full">
                {product.productType}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="w-full py-2.5 px-3 rounded-[12px] border border-[#164A83]/20 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-[#EDF7FD] dark:hover:bg-slate-700 text-[#142B50] dark:text-white font-bold text-xs sm:text-[13px] transition-colors flex items-center justify-center gap-1.5"
            >
              <Eye className="w-4 h-4 text-[#164A83] dark:text-sky-300 shrink-0" />
              <span>View Details</span>
            </button>

            {isOwned ? (
              <button
                type="button"
                onClick={onGoToDashboard}
                className="w-full py-2.5 px-3 rounded-[12px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-[13px] shadow-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Open Access</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onBuyNow(product)}
                className="w-full py-2.5 px-3 rounded-[12px] bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-xs sm:text-[13px] shadow-[0_10px_22px_-10px_rgba(255,112,20,0.7)] transition-all flex items-center justify-center gap-1.5"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span>Buy Now</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
