"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileText,
  Layers,
  Lock,
  Receipt,
  ShieldCheck,
  X,
} from "lucide-react";
import type { EntitledPackage, WorkspaceKey } from "@/lib/studentEntitlements";
import { type DashboardNavId, formatShortDate } from "../types";

interface MyTestSeriesViewProps {
  packages: EntitledPackage[];
  onOpenWorkspace: (workspaceKey: WorkspaceKey, targetTab?: DashboardNavId) => void;
}

export default function MyTestSeriesView({
  packages,
  onOpenWorkspace,
}: MyTestSeriesViewProps) {
  const [selectedOrderPkg, setSelectedOrderPkg] = useState<EntitledPackage | null>(null);

  const activePackages = packages.filter((p) => p.isActive);
  const expiredPackages = packages.filter((p) => !p.isActive);

  const renderPackageCard = (pkg: EntitledPackage) => {
    const isNeet = pkg.workspaceKey === "neet";
    const isElite = /elite|ultimate|pro/i.test(pkg.planTier);

    return (
      <div
        key={`${pkg.purchaseId}-${pkg.seriesId}`}
        className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xs transition-all hover:shadow-md"
      >
        {/* Clean visual package banner (No shopping prices or Buy Now buttons!) */}
        <div>
          <div
            className={`relative p-5 text-white ${
              isNeet
                ? "bg-gradient-to-r from-[#087C72] to-[#102C63]"
                : "bg-gradient-to-r from-[#102C63] to-[#1C4799]"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  {pkg.examName}
                </span>
                <h3 className="mt-2 text-lg font-black leading-snug">{pkg.title}</h3>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase ${
                  isElite
                    ? "bg-[#FF6B16] text-white"
                    : "bg-white text-[#102C63]"
                }`}
              >
                {pkg.planTier}
              </span>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-bold ${
                  pkg.isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-700"
                }`}
              >
                {pkg.isActive ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Active Access
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    Expired
                  </>
                )}
              </span>

              <span className="font-bold text-slate-600 dark:text-slate-400">
                {pkg.availableTestsCount > 0
                  ? `${pkg.availableTestsCount} Tests Available`
                  : "Custom AI & Mock Access"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#F6F8FC] dark:bg-slate-800/50 p-3.5 text-xs">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Purchase Date
                </p>
                <p className="mt-0.5 font-bold text-[#102C63] dark:text-white">
                  {formatShortDate(pkg.purchaseDate)}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Validity
                </p>
                <p className="mt-0.5 font-bold text-[#102C63] dark:text-white">
                  {pkg.validityLabel}
                </p>
              </div>
              {pkg.expiresAt && (
                <div className="col-span-2 border-t border-slate-200/70 pt-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Expiry Date
                  </p>
                  <p className="mt-0.5 font-bold text-slate-700 dark:text-slate-200">
                    {formatShortDate(pkg.expiresAt)}
                  </p>
                </div>
              )}
            </div>

            {/* Included Capabilities Summary */}
            <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
              {pkg.capabilities.allowMocks && (
                <span className="rounded-lg bg-[#EAF4FF] px-2.5 py-1 text-[#102C63]">
                  Mock Tests
                </span>
              )}
              {pkg.capabilities.allowPyqs && (
                <span className="rounded-lg bg-[#EAF7F4] px-2.5 py-1 text-[#087C72]">
                  PYQs Included
                </span>
              )}
              {pkg.capabilities.allowCustomBuilder && (
                <span className="rounded-lg bg-[#FFF3EB] px-2.5 py-1 text-[#C94E08]">
                  Custom Test ({pkg.capabilities.customBuilderMode})
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 p-4">
          <button
            type="button"
            disabled={!pkg.isActive}
            onClick={() =>
              onOpenWorkspace(
                pkg.workspaceKey === "general" ? "jee-main" : pkg.workspaceKey,
                "mocks"
              )
            }
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF6B16] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#EA5A08] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          >
            {pkg.isActive ? "View Test Series" : "Package Expired"}
            {pkg.isActive && <ArrowRight className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setSelectedOrderPkg(pkg)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Receipt className="h-3.5 w-3.5" />
            Details
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-black text-[#102C63] dark:text-white">
          My Test Series
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Your purchased test series packages, access status, and order details.
        </p>
      </div>

      {/* Active Packages */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
            Active Packages ({activePackages.length})
          </h3>
        </div>

        {activePackages.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <Layers className="mx-auto h-10 w-10 text-slate-400" />
            <p className="mt-3 text-sm font-extrabold text-[#102C63]">
              No Active Purchased Packages
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Active packages enrolled on your account will appear here immediately after
              verification.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {activePackages.map(renderPackageCard)}
          </div>
        )}
      </section>

      {/* Expired Packages (only shown if any exist) */}
      {expiredPackages.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
            Expired Packages ({expiredPackages.length})
          </h3>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 opacity-85">
            {expiredPackages.map(renderPackageCard)}
          </div>
        </section>
      )}

      {/* Package & Order Information Modal */}
      {selectedOrderPkg && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081529]/70 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedOrderPkg(null)}
              aria-label="Close package details"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#087C72]">
              <ShieldCheck className="h-4 w-4" />
              Verified Order Record
            </div>
            <h3 className="mt-2 text-xl font-black text-[#102C63]">
              {selectedOrderPkg.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {selectedOrderPkg.description}
            </p>

            <div className="mt-5 space-y-2.5 rounded-2xl bg-[#F6F8FC] p-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Order Reference</span>
                <span className="font-mono font-bold text-[#102C63]">
                  {selectedOrderPkg.orderId}
                </span>
              </div>
              {selectedOrderPkg.paymentId && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Payment ID</span>
                  <span className="font-mono font-bold text-[#102C63]">
                    {selectedOrderPkg.paymentId}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">Purchased On</span>
                <span className="font-bold text-[#102C63]">
                  {formatShortDate(selectedOrderPkg.purchaseDate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Plan Tier</span>
                <span className="font-bold text-[#102C63]">
                  {selectedOrderPkg.planTier}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Validity</span>
                <span className="font-bold text-[#102C63]">
                  {selectedOrderPkg.validityLabel}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Status</span>
                <span
                  className={`font-extrabold ${
                    selectedOrderPkg.isActive ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {selectedOrderPkg.isActive ? "Active" : "Expired"}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedOrderPkg(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
