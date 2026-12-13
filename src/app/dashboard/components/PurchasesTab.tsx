"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  ShieldCheck,
  CheckCircle2,
  Download,
  ArrowRight,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";
import { useRouter } from "next/navigation";
import { downloadStudentReceiptPdf } from "@/lib/downloadReceiptClient";

interface PurchasesTabProps {
  examData: ExamData;
}

export default function PurchasesTab({ examData }: PurchasesTabProps) {
  const router = useRouter();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleDownloadInvoice = async (orderId: string) => {
    setDownloadingId(orderId);
    const res = await downloadStudentReceiptPdf(orderId);
    setDownloadingId(null);
    if (res.ok) {
      setDownloadedId(orderId);
      setTimeout(() => setDownloadedId(null), 3500);
    } else if (res.error) {
      alert(res.error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-5 shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <GlassIcon3D icon={ShoppingBag} variant="emerald" size="md" />
          <div>
            <h2 className="text-base font-extrabold text-[#142B50] dark:text-white">
              My Purchases &amp; Active Subscriptions
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Review your active exam passes, validity dates, and payment receipts.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => router.push("/pricing")}
          className="bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs font-extrabold px-4 py-2.5 rounded-[12px] transition-colors shadow-xs flex items-center justify-center gap-1.5 shrink-0"
        >
          Explore All Test Passes <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Purchases List */}
      {examData.purchases.length === 0 ? (
        <div className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-dashed border-slate-300 dark:border-slate-700 p-8 sm:p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 mx-auto flex items-center justify-center text-slate-400">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="text-base font-extrabold text-[#142B50] dark:text-white">
              No Active Purchases or Grants Yet
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your account does not have any active paid passes or ₹0 admin grants yet. Explore our live JEE, NEET UG, or US CPA series to unlock full mock access.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => router.push("/exams/us-cpa")}
              className="px-4 py-2 rounded-xl bg-[#142B50] hover:bg-[#164A83] text-white text-xs font-extrabold transition-colors"
            >
              US CPA Plans
            </button>
            <button
              type="button"
              onClick={() => router.push("/exams/engineering-entrance")}
              className="px-4 py-2 rounded-xl bg-[#FF7014] hover:bg-[#E8600A] text-white text-xs font-extrabold transition-colors"
            >
              JEE Main &amp; Advanced
            </button>
            <button
              type="button"
              onClick={() => router.push("/exams/medical-entrance")}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors"
            >
              NEET UG Plans
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {examData.purchases.map((pur) => (
          <div
            key={pur.id}
            className="bg-white dark:bg-slate-900/95 rounded-[20px] border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-[0_8px_24px_-12px_rgba(20,43,80,0.08)] flex flex-col justify-between"
          >
            {/* Top Bar */}
            <div className="bg-gradient-to-r from-[#142B50] to-[#164A83] p-4 text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <ShieldCheck className="w-5 h-5 text-[#FF7014] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-extrabold text-white truncate">
                    {pur.planName}
                  </p>
                  <p className="text-[10px] text-sky-200 mt-0.5 truncate">
                    Order ID: {pur.orderId}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 shrink-0">
                {pur.status}
              </span>
            </div>

            {/* Details */}
            <div className="p-4 sm:p-5 space-y-4 flex-1">
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-[14px] bg-[#F4F9FE] dark:bg-slate-800/80 border border-[#164A83]/12 dark:border-slate-700 text-xs">
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">
                    Amount Paid
                  </p>
                  <p className="text-sm font-black text-[#142B50] dark:text-white mt-0.5">
                    {pur.amount}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase">
                    Valid Until
                  </p>
                  <p className="text-xs font-extrabold text-[#164A83] dark:text-sky-300 mt-1">
                    {pur.validTill}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-extrabold text-[#142B50] dark:text-white mb-2">
                  Features Included:
                </p>
                <ul className="space-y-1.5">
                  {pur.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7014] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col min-[380px]:flex-row items-start min-[380px]:items-center justify-between gap-2">
                <span className="text-[11px] text-slate-400">
                  Purchased on {pur.purchaseDate}
                </span>
                <button
                  type="button"
                  onClick={() => handleDownloadInvoice(pur.orderId)}
                  disabled={downloadingId === pur.orderId}
                  className="text-xs font-extrabold text-[#164A83] dark:text-sky-300 hover:text-[#FF7014] flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[#E5F3FC]/75 dark:bg-[#164A83]/25 hover:bg-[#E5F3FC] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  {downloadingId === pur.orderId
                    ? "Preparing..."
                    : downloadedId === pur.orderId
                    ? "Receipt Ready"
                    : "Download Invoice"}
                </button>
              </div>
            </div>
          </div>
          ))}
        </div>
      )}
    </div>
  );
}
