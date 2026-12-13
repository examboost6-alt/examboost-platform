"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Crown, PlayCircle } from "lucide-react";
import { ORDERED_MEDICAL_PLANS } from "@/lib/medicalPlans";

export default function MedicalTestSeriesCards({
  examName = "NEET UG",
}: {
  examName?: string;
}) {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
      {ORDERED_MEDICAL_PLANS.map((plan) => {
        const isPremium = plan.key === "premium";
        const isElite = plan.key === "elite";
        return (
          <div
            key={plan.seriesId}
            className={`flex flex-col justify-between overflow-hidden rounded-[22px] p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-0.5 ${
              isPremium
                ? "border-2 border-[#FF7014] bg-white text-[#142B50] shadow-xl"
                : isElite
                  ? "border border-sky-400/40 bg-[#142B50] text-white shadow-lg"
                  : "border border-slate-200 bg-white text-[#142B50]"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                      isElite ? "text-sky-300" : "text-slate-400"
                    }`}
                  >
                    {examName}
                  </span>
                  <h3 className="text-xl font-extrabold">{plan.title}</h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase text-white ${
                    isElite
                      ? "bg-[#164A83]"
                      : isPremium
                        ? "bg-[#FF7014]"
                        : "bg-slate-700"
                  }`}
                >
                  {isElite && <Crown className="h-3 w-3 text-[#FF7014]" />}
                  {plan.badgeText}
                </span>
              </div>

              <div
                className={`mt-4 flex items-baseline justify-between border-b pb-4 ${
                  isElite ? "border-white/15" : "border-slate-100"
                }`}
              >
                <div>
                  <span className="text-3xl font-black">
                    ₹{plan.priceInr.toLocaleString("en-IN")}
                  </span>
                  <span className="ml-2 text-xs line-through opacity-50">
                    ₹{plan.originalPriceInr.toLocaleString("en-IN")}
                  </span>
                  <p className="mt-1 text-[11px] opacity-75">
                    One-time • {plan.validityLabel}
                  </p>
                </div>
                <span
                  className={`rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                    isElite
                      ? "bg-white/10 text-sky-200"
                      : "bg-[#E5F3FC] text-[#142B50]"
                  }`}
                >
                  {plan.totalPapers} Papers
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                {plan.breakdown.map((b) => (
                  <div
                    key={b.key}
                    className={`rounded-xl border px-3 py-2 ${
                      isElite
                        ? "border-white/10 bg-white/5"
                        : "border-slate-100 bg-[#F8FBFF]"
                    }`}
                  >
                    <span className="block text-[10px] opacity-75">
                      {b.label}
                    </span>
                    <span className="font-extrabold">{b.count}</span>
                  </div>
                ))}
              </div>

              <ul className="mt-4 space-y-2 text-xs">
                {plan.features.slice(0, 5).map((f) => (
                  <li key={f} className="flex items-start gap-2 font-medium">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FF7014] text-white">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className={isElite ? "text-slate-200" : ""}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-2">
              <Link
                href={`/series/${plan.seriesId}?buy=1`}
                className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold text-white transition ${
                  isPremium || isElite
                    ? "bg-[#FF7014] hover:bg-[#E8600A]"
                    : "bg-[#142B50] hover:bg-[#164A83]"
                }`}
              >
                <span>
                  Unlock {plan.name} • ₹{plan.priceInr.toLocaleString("en-IN")}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={`/series/${plan.seriesId}`}
                  className={`flex items-center justify-center rounded-lg py-2 text-[11px] font-bold ${
                    isElite
                      ? "bg-white/10 text-sky-200 hover:bg-white/15"
                      : "bg-[#F4F8FD] text-[#142B50] hover:bg-[#E5F3FC]"
                  }`}
                >
                  View Details
                </Link>
                <Link
                  href={`/test/${plan.freeMockTestId}/instructions`}
                  className="flex items-center justify-center gap-1 rounded-lg bg-emerald-50 py-2 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100"
                >
                  <PlayCircle className="h-3.5 w-3.5" />
                  <span>Free Mock</span>
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
