"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  ShieldCheck,
  CheckCircle2,
  Download,
  Calendar,
  CreditCard,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import { ExamData } from "../dashboardData";
import { useRouter } from "next/navigation";

interface PurchasesTabProps {
  examData: ExamData;
  livePurchases?: any[];
}

export default function PurchasesTab({ examData, livePurchases = [] }: PurchasesTabProps) {
  const router = useRouter();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownloadInvoice = (id: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      alert(`Invoice for Order #${id} generated successfully!`);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <GlassIcon3D icon={ShoppingBag} variant="emerald" size="md" />
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              My Purchases & Active Subscriptions
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Review your active exam passes, validity dates, and download
              official GST payment receipts.
            </p>
          </div>
        </div>

        <button
          onClick={() => router.push("/exams")}
          className="bg-[#1A5EA1] hover:bg-[#144D86] text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
        >
          Explore All Test Passes <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Live Verified Purchases from Supabase */}
      {livePurchases.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">
              Verified Account Purchases ({livePurchases.length})
            </h3>
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
              Active Access
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {livePurchases.map((pur: any) => {
              const title =
                pur.series_id === 0
                  ? "ExamBoost All-Access Pass"
                  : pur.series?.title || `Test Series #${pur.series_id}`;
              const purchaseDate = pur.created_at
                ? new Date(pur.created_at).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : "Recent";
              const totalTests = pur.series?.total_tests || (pur.tests?.length ?? 0);
              return (
                <div
                  key={`live-${pur.id}`}
                  className="bg-white rounded-2xl border border-emerald-200 overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <div className="bg-[#0F2249] p-4 text-white flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-white truncate">{title}</p>
                        <p className="text-[10px] text-slate-300 mt-0.5 truncate">
                          Order ID: {pur.order_id}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 shrink-0 uppercase">
                      {pur.status || "Active"}
                    </span>
                  </div>

                  <div className="p-5 space-y-4 flex-1">
                    <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                      <div>
                        <p className="text-[10px] text-slate-400">Amount Paid</p>
                        <p className="text-sm font-black text-slate-900 mt-0.5">
                          ₹{Number(pur.amount || 0).toLocaleString("en-IN")}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400">Included Tests</p>
                        <p className="text-xs font-bold text-slate-800 mt-1">
                          {pur.series_id === 0 ? "All Active Series" : `${totalTests} Tests`}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-400">
                        Purchased on {purchaseDate}
                      </span>
                      <button
                        onClick={() => handleDownloadInvoice(String(pur.order_id || pur.id))}
                        disabled={downloadingId === String(pur.order_id || pur.id)}
                        className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {downloadingId === String(pur.order_id || pur.id)
                          ? "Generating..."
                          : "Download Receipt"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Purchases List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {examData.purchases.map((pur) => (
          <div
            key={pur.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between"
          >
            {/* Top Bar */}
            <div className="bg-slate-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="text-xs font-extrabold text-white">
                    {pur.planName}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Order ID: {pur.orderId}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950">
                {pur.status}
              </span>
            </div>

            {/* Details */}
            <div className="p-5 space-y-4 flex-1">
              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <p className="text-[10px] text-slate-400">Amount Paid</p>
                  <p className="text-sm font-black text-slate-900 mt-0.5">
                    {pur.amount}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">Valid Until</p>
                  <p className="text-xs font-bold text-slate-800 mt-1">
                    {pur.validTill}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-800 mb-2">
                  Features Included:
                </p>
                <ul className="space-y-1.5">
                  {pur.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-xs text-slate-600"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  Purchased on {pur.purchaseDate}
                </span>
                <button
                  onClick={() => handleDownloadInvoice(pur.orderId)}
                  disabled={downloadingId === pur.orderId}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  {downloadingId === pur.orderId
                    ? "Generating..."
                    : "Download Invoice"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
