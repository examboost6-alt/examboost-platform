"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Loader2,
  Lock,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  X,
} from "lucide-react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import { downloadStudentReceiptPdf } from "@/lib/downloadReceiptClient";
import { InstallAppInlineButton } from "@/components/PwaInstallManager";

export type CheckoutFlowState =
  | { stage: "idle" }
  | { stage: "summary"; product: CatalogSeriesProduct; userEmail: string }
  | { stage: "creating_order"; product: CatalogSeriesProduct }
  | { stage: "gateway_open"; product: CatalogSeriesProduct }
  | { stage: "verifying"; product: CatalogSeriesProduct }
  | {
      stage: "success";
      product: CatalogSeriesProduct;
      orderId: string;
      paymentId: string;
      amountPaid: number;
      alreadyVerified?: boolean;
      emailSent?: boolean;
      emailTo?: string;
    }
  | {
      stage: "pending";
      product: CatalogSeriesProduct;
      message: string;
    }
  | {
      stage: "already_purchased";
      product: CatalogSeriesProduct;
    }
  | {
      stage: "error";
      product: CatalogSeriesProduct;
      code: string;
      message: string;
    };

interface CheckoutModalsProps {
  state: CheckoutFlowState;
  onClose: () => void;
  onConfirmPay: (product: CatalogSeriesProduct) => void;
  onRetry: (product: CatalogSeriesProduct) => void;
  onGoToDashboard: () => void;
}

export default function CheckoutModals({
  state,
  onClose,
  onConfirmPay,
  onRetry,
  onGoToDashboard,
}: CheckoutModalsProps) {
  if (state.stage === "idle") return null;

  const isBusy =
    state.stage === "creating_order" ||
    state.stage === "gateway_open" ||
    state.stage === "verifying";

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#081529]/75 backdrop-blur-sm"
    >
      <div
        className="absolute inset-0"
        onClick={() => {
          if (!isBusy) onClose();
        }}
      />

      <div className="relative z-10 w-full max-w-md bg-white dark:bg-slate-900 rounded-[24px] border border-[#164A83]/20 dark:border-slate-800 shadow-2xl overflow-hidden">
        {!isBusy && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout dialog"
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-[#142B50] dark:hover:text-white flex items-center justify-center transition-colors z-10"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* 1. ORDER SUMMARY */}
        {state.stage === "summary" && (
          <div className="p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#164A83] dark:text-sky-300">
                  Order Summary
                </div>
                <h3 className="text-lg font-extrabold text-[#142B50] dark:text-white leading-tight">
                  Confirm Your Package
                </h3>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F4F9FE] dark:bg-slate-800/70 border border-[#164A83]/15 dark:border-slate-700 p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold text-[#FF7014] uppercase">
                    {state.product.categoryDisplay}
                  </div>
                  <div className="text-sm font-extrabold text-[#142B50] dark:text-white mt-0.5">
                    {state.product.title}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-lg font-black text-[#142B50] dark:text-white">
                    ₹{state.product.sellingPrice.toLocaleString("en-IN")}
                  </div>
                  {state.product.originalPrice && (
                    <div className="text-xs font-bold text-slate-400 line-through">
                      ₹{state.product.originalPrice.toLocaleString("en-IN")}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2.5 border-t border-[#164A83]/12 dark:border-slate-700 text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
                <div className="flex justify-between">
                  <span>Account</span>
                  <span className="font-bold text-[#142B50] dark:text-white truncate max-w-[200px]">
                    {state.userEmail}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Total Tests</span>
                  <span className="font-bold">{state.product.totalTests} Tests</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Payable</span>
                  <span className="font-black text-[#142B50] dark:text-white">
                    ₹{state.product.sellingPrice.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onConfirmPay(state.product)}
              className="w-full py-3.5 px-5 rounded-[14px] bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-sm shadow-[0_12px_26px_-10px_rgba(255,112,20,0.75)] transition-all flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>Proceed to Pay ₹{state.product.sellingPrice.toLocaleString("en-IN")}</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Server-verified pricing • Secured by Razorpay</span>
            </div>
            <p className="text-center text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              By completing payment, you agree to ExamBoost&apos;s{" "}
              <a
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#164A83] dark:text-sky-300 underline"
              >
                Terms &amp; Conditions
              </a>{" "}
              and{" "}
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#164A83] dark:text-sky-300 underline"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>
        )}

        {/* 2. BUSY STATES */}
        {isBusy && (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center">
              <Loader2 className="w-7 h-7 animate-spin" />
            </div>
            <h3 className="text-lg font-extrabold text-[#142B50] dark:text-white">
              {state.stage === "creating_order"
                ? "Validating Order & Price..."
                : state.stage === "gateway_open"
                  ? "Complete Payment in Razorpay"
                  : "Verifying Payment Securely..."}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {state.stage === "creating_order"
                ? "Confirming package pricing and availability with ExamBoost servers."
                : state.stage === "gateway_open"
                  ? "Please do not refresh or close this tab while the payment window is active."
                  : "Confirming transaction signature and amount with Razorpay before unlocking access."}
            </p>
          </div>
        )}

        {/* 3. ORDER SUCCESS */}
        {state.stage === "success" && (
          <div className="p-6 sm:p-7 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold uppercase tracking-wider mb-2">
                {state.alreadyVerified ? "Order Confirmed" : "Payment Verified"}
              </span>
              <h3 className="text-xl font-extrabold text-[#142B50] dark:text-white">
                Package Unlocked Successfully!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                <strong>{state.product.title}</strong> is now active on your student account.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 text-left text-xs space-y-2">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Order ID</span>
                <span className="font-mono font-bold text-[#142B50] dark:text-white truncate max-w-[200px]">
                  {state.orderId}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Payment ID</span>
                <span className="font-mono font-bold text-[#142B50] dark:text-white truncate max-w-[200px]">
                  {state.paymentId}
                </span>
              </div>
              <div className="flex justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                <span className="text-slate-500">Amount Paid</span>
                <span className="font-black text-emerald-700 dark:text-emerald-400">
                  ₹{state.amountPaid.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {state.emailSent && state.emailTo && (
                <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800">
                  <MailCheck className="h-4 w-4 shrink-0" />
                  <span className="truncate">
                    PDF receipt &amp; plan details sent to {state.emailTo}
                  </span>
                </div>
              )}

              <InstallAppInlineButton label="Download Student App (Laptop & Phone)" />

              <button
                type="button"
                onClick={() => downloadStudentReceiptPdf(state.orderId)}
                className="w-full py-3 px-5 rounded-[14px] border border-[#164A83]/25 bg-[#EDF7FD] hover:bg-[#E5F3FC] text-[#142B50] font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#FF7014]" />
                <span>Download Official PDF Receipt</span>
              </button>

              <button
                type="button"
                onClick={onGoToDashboard}
                className="w-full py-3.5 px-5 rounded-[14px] bg-[#142B50] hover:bg-[#164A83] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Open My Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-[12px] text-xs font-bold text-slate-500 hover:text-[#142B50] dark:hover:text-white"
              >
                Continue Browsing Marketplace
              </button>
            </div>
          </div>
        )}

        {/* 4. PENDING PAYMENT */}
        {state.stage === "pending" && (
          <div className="p-6 sm:p-7 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#142B50] dark:text-white">
                Payment Confirmation Pending
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                {state.message}
              </p>
            </div>
            <div className="space-y-2">
              <Link
                href="/contact"
                className="block w-full py-3 rounded-[12px] bg-[#142B50] text-white font-bold text-xs"
              >
                Contact Billing Support
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 text-xs font-bold text-slate-500"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* 5. ALREADY PURCHASED */}
        {state.stage === "already_purchased" && (
          <div className="p-6 sm:p-7 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#142B50] dark:text-white">
                Already Purchased
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                You already have active access to <strong>{state.product.title}</strong> on your account.
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToDashboard}
              className="w-full py-3.5 rounded-[14px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2"
            >
              <span>Go to Student Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 6. ERROR / FAILED / CANCELLED */}
        {state.stage === "error" && (
          <div className="p-6 sm:p-7 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px] font-extrabold uppercase tracking-wider mb-2">
                {state.code.replace(/_/g, " ")}
              </span>
              <h3 className="text-lg font-extrabold text-[#142B50] dark:text-white">
                {state.code === "PAYMENT_CANCELLED"
                  ? "Payment Cancelled"
                  : "Unable to Complete Purchase"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                {state.message}
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              {state.code !== "GATEWAY_UNCONFIGURED" && (
                <button
                  type="button"
                  onClick={() => onRetry(state.product)}
                  className="w-full py-3 rounded-[12px] bg-[#FF7014] hover:bg-[#E8600A] text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>
              )}
              <Link
                href="/contact"
                className="w-full py-2.5 rounded-[12px] border border-slate-200 dark:border-slate-700 text-[#142B50] dark:text-slate-200 font-bold text-xs"
              >
                Need Help? Contact Support
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
