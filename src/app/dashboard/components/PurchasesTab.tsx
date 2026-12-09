"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  ShieldCheck,
  CheckCircle2,
  Download,
  ArrowRight,
  Layers,
} from "lucide-react";
import { GlassIcon3D } from "./GlassIcon3D";
import type { LiveDashboardModel } from "../liveAdapter";
import type { EntitledPackage } from "@/lib/studentEntitlements";
import { type StudentProfileData, formatShortDate } from "../types";

interface PurchasesTabProps {
  model: LiveDashboardModel;
  profile: StudentProfileData;
}

export default function PurchasesTab({ model, profile }: PurchasesTabProps) {
  const router = useRouter();
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownloadInvoice = (pkg: EntitledPackage) => {
    const id = String(pkg.orderId || pkg.purchaseId);
    setDownloadingId(id);
    try {
      const receiptHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>ExamBoost Receipt - ${id}</title>
<style>
  body { font-family: Arial, sans-serif; color: #0f172a; padding: 32px; max-width: 680px; margin: auto; }
  .header { border-bottom: 2px solid #102C63; padding-bottom: 16px; display: flex; justify-content: space-between; align-items: center; }
  .brand { font-size: 22px; font-weight: 800; color: #102C63; }
  .badge { background: #ECFDF5; color: #047857; padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }
  table { width: 100%; border-collapse: collapse; margin-top: 24px; }
  th, td { border-bottom: 1px solid #e2e8f0; padding: 12px 8px; text-align: left; font-size: 14px; }
  th { color: #64748b; font-size: 12px; text-transform: uppercase; }
  .footer { margin-top: 28px; font-size: 12px; color: #64748b; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">ExamBoost</div>
      <div style="font-size:12px;color:#64748b;">Official Digital Test Series Receipt</div>
    </div>
    <span class="badge">PAID &amp; VERIFIED</span>
  </div>
  <table>
    <tr><th>Order Reference</th><td>${pkg.orderId}</td></tr>
    ${pkg.paymentId ? `<tr><th>Razorpay Payment ID</th><td>${pkg.paymentId}</td></tr>` : ""}
    <tr><th>Student Name</th><td>${profile.fullName}</td></tr>
    <tr><th>Student Email</th><td>${profile.email}</td></tr>
    <tr><th>Package Name</th><td>${pkg.title} (${pkg.planTier})</td></tr>
    <tr><th>Exam Stream</th><td>${pkg.examName}</td></tr>
    <tr><th>Purchase Date</th><td>${formatShortDate(pkg.purchaseDate)}</td></tr>
    <tr><th>Validity</th><td>${pkg.validityLabel}</td></tr>
    <tr><th>Amount Paid</th><td><strong>₹${pkg.amountPaid.toLocaleString("en-IN")}</strong></td></tr>
  </table>
  <p class="footer">For billing assistance contact billing@examboost.com · https://www.examboost.in</p>
</body>
</html>`;

      const blob = new Blob([receiptHtml], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ExamBoost-Receipt-${id}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } finally {
      setTimeout(() => setDownloadingId(null), 400);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <GlassIcon3D icon={ShoppingBag} variant="emerald" size="md" />
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              My Purchases &amp; Active Subscriptions
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Verified Razorpay orders, validity status, and downloadable official receipts.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => router.push("/exams")}
          className="bg-[#1A5EA1] hover:bg-[#144D86] text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
        >
          Explore All Test Series <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {model.packages.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
          <Layers className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-bold text-slate-900">
            No Purchased Packages Yet
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Any test series package purchased on ExamBoost will appear here with order
            details and instant receipt download.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {model.packages.map((pkg) => {
            const downloadKey = String(pkg.orderId || pkg.purchaseId);
            return (
              <div
                key={`live-${pkg.purchaseId}`}
                className="bg-white rounded-2xl border border-emerald-200 overflow-hidden shadow-xs flex flex-col justify-between"
              >
                <div className="bg-[#0F2249] p-4 text-white flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-white truncate">
                        {pkg.title}
                      </p>
                      <p className="text-[10px] text-slate-300 mt-0.5 truncate">
                        Order ID: {pkg.orderId}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-black px-2.5 py-0.5 rounded-full shrink-0 uppercase ${
                      pkg.isActive
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-rose-500 text-white"
                    }`}
                  >
                    {pkg.isActive ? "Active" : "Expired"}
                  </span>
                </div>

                <div className="p-5 space-y-4 flex-1">
                  <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <div>
                      <p className="text-[10px] text-slate-400">Amount Paid</p>
                      <p className="text-sm font-black text-slate-900 mt-0.5">
                        ₹{pkg.amountPaid.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400">Validity</p>
                      <p className="text-xs font-bold text-slate-800 mt-1">
                        {pkg.validityLabel}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Plan Tier: {pkg.planTier}</span>
                    </li>
                    {pkg.availableTestsCount > 0 && (
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{pkg.availableTestsCount} Tests Included</span>
                      </li>
                    )}
                    {pkg.expiresAt && (
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Expires: {formatShortDate(pkg.expiresAt)}</span>
                      </li>
                    )}
                  </ul>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-400">
                      Purchased on {formatShortDate(pkg.purchaseDate)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDownloadInvoice(pkg)}
                      disabled={downloadingId === downloadKey}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {downloadingId === downloadKey
                        ? "Generating..."
                        : "Download Receipt"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
