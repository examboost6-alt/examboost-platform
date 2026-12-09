"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, FileCheck2, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  FLOWING BLUE WAVE SECTION DIVIDERS                                        */
/* -------------------------------------------------------------------------- */

export function MarketplaceWaveDivider({
  direction = "toSoftBlue",
}: {
  direction?: "toSoftBlue" | "toWhite";
}) {
  const toSoft = direction === "toSoftBlue";
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none select-none pointer-events-none -mt-px -mb-px ${
        toSoft ? "bg-white dark:bg-[#060D1A]" : "bg-[#F2F8FD] dark:bg-[#081529]"
      }`}
    >
      <svg
        viewBox="0 0 1440 84"
        preserveAspectRatio="none"
        className="relative block w-full h-10 sm:h-14 lg:h-16"
      >
        <path
          d="M0,36 C280,82 580,6 920,42 C1160,68 1320,22 1440,34 L1440,85 L0,85 Z"
          className={toSoft ? "fill-[#D6ECFC]/55 dark:fill-[#164A83]/20" : "fill-white/60 dark:fill-[#060D1A]/60"}
        />
        <path
          d="M0,50 C340,12 660,80 1000,38 C1210,14 1350,54 1440,44 L1440,85 L0,85 Z"
          className={toSoft ? "fill-[#F2F8FD] dark:fill-[#081529]" : "fill-white dark:fill-[#060D1A]"}
        />
        <path
          d="M0,50 C340,12 660,80 1000,38 C1210,14 1350,54 1440,44"
          fill="none"
          stroke="#164A83"
          strokeOpacity="0.12"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SECTION 1: 3D BOOKS + GRADUATION CAP + FLOATING CHECKLIST STICKERS      */
/* -------------------------------------------------------------------------- */

export function ExamDiscovery3DScene() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[540px] aspect-[1.08/1] flex items-center justify-center select-none">
      {/* Flowing Light-Blue Wave Backdrop */}
      <svg
        viewBox="0 0 540 500"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          <linearGradient id="disc-wave-bg" x1="40" y1="40" x2="500" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E5F3FC" />
            <stop offset="55%" stopColor="#F0F8FE" />
            <stop offset="100%" stopColor="#D8EEFC" />
          </linearGradient>
          <linearGradient id="disc-navy" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E4D8C" />
            <stop offset="100%" stopColor="#0F2249" />
          </linearGradient>
          <linearGradient id="disc-blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2F79C6" />
            <stop offset="100%" stopColor="#164A83" />
          </linearGradient>
          <linearGradient id="disc-orange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF8D3B" />
            <stop offset="100%" stopColor="#E55B04" />
          </linearGradient>
          <filter id="disc-shadow" x="-15%" y="-10%" width="130%" height="135%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#0F2249" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Soft organic sky-blue wave contour */}
        <path
          d="M 56 260 C 48 130, 146 44, 280 54 C 412 64, 492 146, 488 268 C 484 390, 410 456, 272 454 C 134 452, 64 388, 56 260 Z"
          fill="url(#disc-wave-bg)"
          className="dark:opacity-20"
        />
        <path
          d="M 24 316 C 122 250, 210 356, 336 286 C 420 240, 476 264, 518 232"
          stroke="#1A5EA1"
          strokeOpacity="0.14"
          strokeWidth="2"
          strokeDasharray="6 7"
        />
        <path
          d="M 32 346 C 148 294, 240 398, 376 322 C 446 284, 494 294, 526 266"
          stroke="#CBE8FB"
          strokeWidth="28"
          strokeLinecap="round"
          strokeOpacity="0.7"
          className="dark:opacity-15"
        />

        {/* Decorative Floating Curved Arrow (Top-Left) */}
        <path
          d="M 74 128 C 72 86, 110 66, 148 76"
          stroke="#FF7014"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray="5 5"
        />
        <path
          d="M 139 66 L 152 77 L 137 86"
          stroke="#FF7014"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 3D STACK OF EDUCATIONAL BOOKS */}
        <g filter="url(#disc-shadow)">
          {/* Ground shadow */}
          <ellipse cx="268" cy="396" rx="146" ry="22" fill="#142B50" fillOpacity="0.13" />

          {/* Bottom Book (Large Navy Hardcover) */}
          <g transform="translate(110, 302)">
            {/* Bottom spine/lip */}
            <path d="M 10 46 L 260 46 L 288 26 L 288 64 L 260 84 L 10 84 C 2 84, 0 74, 0 65 C 0 56, 2 46, 10 46 Z" fill="#0A1835" />
            {/* Pages block */}
            <path d="M 14 48 L 258 48 L 282 30 L 282 60 L 258 78 L 14 78 C 8 78, 8 48, 14 48 Z" fill="#F8FAFC" />
            <path d="M 22 57 L 252 57 M 22 66 L 248 66" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Top cover */}
            <path d="M 8 42 L 258 42 L 292 18 L 52 18 L 8 42 Z" fill="url(#disc-navy)" />
            <path d="M 18 42 L 54 22 L 280 22" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" />
            {/* Spine rounded cap */}
            <path d="M 8 42 C 0 42, 0 84, 10 84 L 24 84 L 24 42 Z" fill="#163D73" />
          </g>

          {/* Middle Book (Brand Blue Edition) */}
          <g transform="translate(128, 240)">
            <path d="M 10 44 L 236 44 L 262 24 L 262 58 L 236 78 L 10 78 C 2 78, 0 68, 0 61 C 0 52, 2 44, 10 44 Z" fill="#103663" />
            <path d="M 14 46 L 234 46 L 256 29 L 256 54 L 234 72 L 14 72 C 8 72, 8 46, 14 46 Z" fill="#FFFFFF" />
            <path d="M 20 55 L 228 55 M 20 63 L 224 63" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M 8 40 L 236 40 L 266 16 L 46 16 L 8 40 Z" fill="url(#disc-blue)" />
            <path d="M 8 40 C 0 40, 0 78, 10 78 L 22 78 L 22 40 Z" fill="#2364AA" />
            {/* Orange ribbon bookmark */}
            <path d="M 204 42 L 204 94 L 214 86 L 224 94 L 224 42 Z" fill="url(#disc-orange)" />
          </g>

          {/* Top Book (Light Blue + Navy Accent) */}
          <g transform="translate(148, 182)">
            <path d="M 10 42 L 210 42 L 234 24 L 234 54 L 210 72 L 10 72 C 2 72, 0 64, 0 57 C 0 50, 2 42, 10 42 Z" fill="#142B50" />
            <path d="M 14 44 L 208 44 L 228 29 L 228 50 L 208 66 L 14 66 C 8 66, 8 44, 14 44 Z" fill="#F1F5F9" />
            <path d="M 8 38 L 210 38 L 238 16 L 42 16 L 8 38 Z" fill="#FFFFFF" stroke="#164A83" strokeWidth="2" />
            <path d="M 8 38 C 0 38, 0 72, 10 72 L 22 72 L 22 38 Z" fill="#164A83" />
            {/* Cover emblem */}
            <rect x="64" y="23" width="110" height="7" rx="3.5" fill="#E5F3FC" />
          </g>

          {/* 3D GRADUATION CAP PERCHED ON TOP */}
          <g transform="translate(184, 92) rotate(-6 90 60)">
            {/* Cap crown */}
            <path d="M 46 58 L 46 92 C 46 105, 134 105, 134 92 L 134 58 Z" fill="#0F2249" />
            <ellipse cx="90" cy="92" rx="44" ry="12" fill="#0A1835" />
            {/* Mortarboard diamond */}
            <path d="M 90 14 L 184 48 L 90 82 L -4 48 Z" fill="#164A83" stroke="#0F2249" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M 90 18 L 176 48 L 90 78 L 4 48 Z" fill="url(#disc-navy)" />
            {/* Center button */}
            <ellipse cx="90" cy="48" rx="7" ry="4.5" fill="#FF7014" />
            {/* Tassel cord & drop */}
            <path d="M 90 48 C 122 50, 148 64, 152 92" fill="none" stroke="#FF7014" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="152" cy="94" r="4.5" fill="#FFB070" />
            <path d="M 147 97 L 157 97 L 160 116 L 144 116 Z" fill="url(#disc-orange)" />
          </g>
        </g>
      </svg>

      {/* Floating Checklist Sticker 1 (Top Right) */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-1 sm:right-2 top-6 sm:top-10 bg-white dark:bg-slate-900 rounded-2xl border border-[#164A83]/18 dark:border-slate-700 shadow-[0_14px_30px_-12px_rgba(20,43,80,0.22)] px-3.5 py-2.5 flex items-center gap-2.5 z-10"
      >
        <span className="w-8 h-8 rounded-xl bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-4 h-4 text-[#FF7014]" />
        </span>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Exam Ready</div>
          <div className="text-xs font-extrabold text-[#142B50] dark:text-white">Real CBT Pattern</div>
        </div>
      </motion.div>

      {/* Floating Checklist Sticker 2 (Bottom Left) */}
      <motion.div
        animate={reduce ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute left-0 sm:left-2 bottom-10 sm:bottom-14 bg-white dark:bg-slate-900 rounded-2xl border border-[#164A83]/18 dark:border-slate-700 shadow-[0_14px_30px_-12px_rgba(20,43,80,0.22)] px-3.5 py-2.5 flex items-center gap-2.5 z-10"
      >
        <span className="w-8 h-8 rounded-xl bg-[#FFF1E6] dark:bg-[#FF7014]/20 text-[#FF7014] flex items-center justify-center shrink-0">
          <FileCheck2 className="w-4 h-4" />
        </span>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Included</div>
          <div className="text-xs font-extrabold text-[#142B50] dark:text-white">Verified Solutions</div>
        </div>
      </motion.div>

      {/* Floating Checklist Sticker 3 (Bottom Right) */}
      <motion.div
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
        className="hidden sm:flex absolute right-4 bottom-6 bg-[#142B50] text-white rounded-2xl border border-white/10 shadow-[0_16px_32px_-12px_rgba(15,34,73,0.45)] px-3.5 py-2.5 items-center gap-2.5 z-10"
      >
        <span className="w-7 h-7 rounded-lg bg-[#FF7014] text-white flex items-center justify-center shrink-0">
          <ShieldCheck className="w-4 h-4" />
        </span>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-sky-200">Secure Access</div>
          <div className="text-xs font-extrabold">Instant Unlock</div>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SECTION 6: INTERACTIVE SPLIT VISUAL FOR "MORE THAN JUST MOCK TESTS."      */
/* -------------------------------------------------------------------------- */

export function WhyChooseInteractiveGraphic({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="relative rounded-[24px] bg-gradient-to-br from-[#F2F8FD] via-white to-[#E5F3FC] dark:from-slate-900 dark:via-[#0B1730] dark:to-slate-900 border border-[#164A83]/18 dark:border-slate-800 p-5 sm:p-7 shadow-[0_20px_50px_-22px_rgba(20,43,80,0.22)] overflow-hidden">
      {/* Subtle architectural grid inside showcase */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60 dark:opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(22, 74, 131, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 74, 131, 0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10">
        {activeIndex === 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-[#142B50] text-white rounded-2xl px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-extrabold tracking-wide">CBT Examination Simulator</span>
              </div>
              <span className="text-xs font-mono font-bold bg-white/10 px-2.5 py-1 rounded-lg">02:58:14</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
              <div className="sm:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-700 p-4 space-y-3 shadow-xs">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#164A83] dark:text-sky-300">
                  <span>Question 14 • Section A</span>
                  <span className="px-2 py-0.5 rounded bg-[#E5F3FC] dark:bg-[#164A83]/30">+4 / -1 Marking</span>
                </div>
                <div className="h-3 w-11/12 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="h-3 w-8/12 rounded bg-slate-100 dark:bg-slate-800" />
                <div className="space-y-2 pt-2">
                  {["Option A", "Option B (Selected)", "Option C", "Option D"].map((opt, idx) => (
                    <div
                      key={opt}
                      className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between ${
                        idx === 1
                          ? "border-[#FF7014] bg-[#FFF4EC] dark:bg-[#FF7014]/15 text-[#142B50] dark:text-white"
                          : "border-slate-200 dark:border-slate-700 text-slate-500"
                      }`}
                    >
                      <span>{opt}</span>
                      {idx === 1 && <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7014]" />}
                    </div>
                  ))}
                </div>
              </div>
              <div className="sm:col-span-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-700 p-4 shadow-xs">
                <div className="text-[11px] font-extrabold text-[#142B50] dark:text-white mb-2.5">Question Palette</div>
                <div className="grid grid-cols-4 gap-1.5 mb-3">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                    <span
                      key={n}
                      className={`h-7 rounded-lg text-[11px] font-extrabold flex items-center justify-center ${
                        n <= 5
                          ? "bg-emerald-500 text-white"
                          : n === 6 || n === 9
                            ? "bg-[#FF7014] text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {n}
                    </span>
                  ))}
                </div>
                <div className="space-y-1 text-[10px] font-bold text-slate-500">
                  <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Answered</div>
                  <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#FF7014]" /> Marked for Review</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeIndex === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#164A83] dark:text-sky-300">Post-Test Telemetry</div>
                <div className="text-base font-extrabold text-[#142B50] dark:text-white">Sectional Accuracy &amp; Speed</div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <TrendingUp className="w-3.5 h-3.5" /> Diagnostic View
              </span>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-700 p-4 space-y-3.5">
              {[
                { label: "Quantitative Aptitude", pct: 84, color: "bg-[#164A83]" },
                { label: "General Intelligence & Reasoning", pct: 91, color: "bg-emerald-500" },
                { label: "English Comprehension", pct: 78, color: "bg-[#FF7014]" },
                { label: "General Awareness", pct: 68, color: "bg-sky-500" },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-[#142B50] dark:text-slate-200">
                    <span>{bar.label}</span>
                    <span>{bar.pct}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${bar.pct}%` }}
                      transition={{ duration: 0.6 }}
                      className={`h-full rounded-full ${bar.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { k: "Accuracy", v: "Attempt vs Correct" },
                { k: "Time / Q", v: "Speed Tracking" },
                { k: "Mistake Log", v: "Focused Review" },
              ].map((item) => (
                <div key={item.k} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-700 p-3 text-center">
                  <div className="text-xs font-extrabold text-[#142B50] dark:text-white">{item.k}</div>
                  <div className="text-[10px] font-semibold text-slate-500 mt-0.5">{item.v}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeIndex === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#164A83] dark:text-sky-300">Structured Coverage</div>
                <div className="text-base font-extrabold text-[#142B50] dark:text-white">Full Mocks + Focused Drills</div>
              </div>
              <Sparkles className="w-5 h-5 text-[#FF7014]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { title: "Full-Length Mock Tests", sub: "Complete syllabus timed simulation" },
                { title: "Subject & Topic Quizzes", sub: "Targeted speed & concept drills" },
                { title: "Exam Pattern Alignment", sub: "Negative marking & section timers" },
                { title: "Desktop & Mobile Ready", sub: "Synced attempts across devices" },
              ].map((box) => (
                <div key={box.title} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-700 p-4 flex items-start gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#E5F3FC] dark:bg-[#164A83]/30 text-[#164A83] dark:text-sky-300 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#FF7014]" />
                  </span>
                  <div>
                    <div className="text-xs font-extrabold text-[#142B50] dark:text-white">{box.title}</div>
                    <div className="text-[11px] font-medium text-slate-500 mt-0.5">{box.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeIndex === 3 && (
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-700 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#142B50] dark:text-white">Step-by-Step Explanation</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold">Verified Answer</span>
              </div>
              <div className="p-3 rounded-xl bg-[#F4F9FE] dark:bg-slate-800/80 border border-[#164A83]/12 text-xs text-slate-700 dark:text-slate-200 font-medium space-y-1.5">
                <div className="font-extrabold text-[#164A83] dark:text-sky-300">Concept &amp; Method:</div>
                <p className="leading-relaxed">Review the exact formula, elimination steps, and shortcut method right after submitting each mock test.</p>
              </div>
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 pt-1">
                <span>Instant post-test key</span>
                <span className="text-[#FF7014]">Available on all attempts</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SECTION 8: FINAL CTA 3D ROCKET & EDUCATIONAL SCENE                        */
/* -------------------------------------------------------------------------- */

export function MarketplaceRocket3DScene() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[380px] aspect-square flex items-center justify-center select-none">
      <svg viewBox="0 0 360 360" fill="none" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="mkt-rocket-body" x1="130" y1="70" x2="230" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#D6ECFC" />
          </linearGradient>
          <linearGradient id="mkt-rocket-nose" x1="150" y1="50" x2="210" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9647" />
            <stop offset="100%" stopColor="#E55B04" />
          </linearGradient>
          <linearGradient id="mkt-rocket-flame" x1="180" y1="230" x2="180" y2="305" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="55%" stopColor="#FF7014" />
            <stop offset="100%" stopColor="#FF7014" stopOpacity="0" />
          </linearGradient>
          <filter id="mkt-rocket-shadow" x="60" y="30" width="240" height="280" filterUnits="userSpaceOnUse">
            <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#0F2249" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* Orbital dashed tracks */}
        <circle cx="180" cy="180" r="144" stroke="#164A83" strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="6 8" />
        <circle cx="180" cy="180" r="108" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" />

        {/* Small floating book emblem (top left) */}
        <g transform="translate(46, 86) rotate(-12)">
          <rect x="0" y="0" width="44" height="34" rx="8" fill="#FFFFFF" stroke="#164A83" strokeWidth="2" />
          <path d="M 22 4 V 30" stroke="#164A83" strokeWidth="1.5" />
          <path d="M 7 11 H 17 M 7 18 H 16 M 27 11 H 37 M 27 18 H 35" stroke="#FF7014" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Small trophy badge (bottom right) */}
        <g transform="translate(264, 214) rotate(8)">
          <rect x="0" y="0" width="46" height="46" rx="13" fill="#142B50" />
          <path d="M 15 14 H 31 V 21 C 31 25.5 27.5 29 23 29 C 18.5 29 15 25.5 15 21 V 14 Z" fill="#FF7014" />
          <path d="M 23 29 V 34 M 18 34 H 28" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Rocket group */}
        <motion.g
          filter="url(#mkt-rocket-shadow)"
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Exhaust flame */}
          <path d="M 164 236 C 168 272, 174 294, 180 304 C 186 294, 192 272, 196 236 Z" fill="url(#mkt-rocket-flame)" />
          {/* Left & Right 3D Fins */}
          <path d="M 140 192 L 108 228 L 140 226 Z" fill="#164A83" />
          <path d="M 220 192 L 252 228 L 220 226 Z" fill="#0F2249" />
          {/* Main fuselage */}
          <path
            d="M 180 54 C 216 96, 224 166, 214 228 L 146 228 C 136 166, 144 96, 180 54 Z"
            fill="url(#mkt-rocket-body)"
            stroke="#164A83"
            strokeWidth="2.2"
          />
          {/* Orange nose cone */}
          <path d="M 180 54 C 198 76, 208 98, 212 118 L 148 118 C 152 98, 162 76, 180 54 Z" fill="url(#mkt-rocket-nose)" />
          {/* Porthole window */}
          <circle cx="180" cy="156" r="21" fill="#142B50" />
          <circle cx="180" cy="156" r="14" fill="#38BDF8" />
          <circle cx="175" cy="151" r="4.5" fill="#FFFFFF" fillOpacity="0.85" />
          {/* Thruster nozzle */}
          <rect x="160" y="226" width="40" height="12" rx="4" fill="#142B50" />
        </motion.g>
      </svg>
    </div>
  );
}
