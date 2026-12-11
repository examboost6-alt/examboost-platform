"use client";

import React from "react";

export type Icon3DVariant =
  | "blue"
  | "indigo"
  | "cyan"
  | "orange"
  | "amber"
  | "purple"
  | "rose"
  | "emerald"
  | "slate";

export type Icon3DSize = "xs" | "sm" | "md" | "lg" | "xl";

interface Icon3DProps {
  icon: React.ElementType;
  variant?: Icon3DVariant;
  size?: Icon3DSize;
  className?: string;
  styleMode?: "glow" | "clay" | "glass" | "solid" | "soft";
}

const SOFT_VARIANT_CONFIG: Record<
  Icon3DVariant,
  { bg: string; border: string; text: string }
> = {
  blue: {
    bg: "bg-[#E5F3FC] dark:bg-[#164A83]/30",
    border: "border-[#164A83]/15 dark:border-sky-400/20",
    text: "text-[#164A83] dark:text-sky-300",
  },
  indigo: {
    bg: "bg-[#EEF2FF] dark:bg-indigo-500/15",
    border: "border-[#4F46E5]/15 dark:border-indigo-400/25",
    text: "text-[#4F46E5] dark:text-indigo-300",
  },
  cyan: {
    bg: "bg-[#ECFEFF] dark:bg-cyan-500/15",
    border: "border-[#0891B2]/15 dark:border-cyan-400/25",
    text: "text-[#0891B2] dark:text-cyan-300",
  },
  orange: {
    bg: "bg-[#FFF1E6] dark:bg-[#FF7014]/20",
    border: "border-[#FF7014]/20 dark:border-[#FF7014]/30",
    text: "text-[#FF7014] dark:text-orange-300",
  },
  amber: {
    bg: "bg-[#FEFCE8] dark:bg-amber-500/15",
    border: "border-amber-300/50 dark:border-amber-400/25",
    text: "text-amber-600 dark:text-amber-300",
  },
  purple: {
    bg: "bg-[#FAF5FF] dark:bg-purple-500/15",
    border: "border-purple-200 dark:border-purple-400/25",
    text: "text-purple-600 dark:text-purple-300",
  },
  rose: {
    bg: "bg-[#FFF1F2] dark:bg-rose-500/15",
    border: "border-rose-200 dark:border-rose-400/25",
    text: "text-rose-600 dark:text-rose-300",
  },
  emerald: {
    bg: "bg-[#ECFDF5] dark:bg-emerald-500/15",
    border: "border-emerald-200 dark:border-emerald-400/25",
    text: "text-emerald-600 dark:text-emerald-300",
  },
  slate: {
    bg: "bg-[#F4F9FE] dark:bg-slate-800",
    border: "border-[#164A83]/12 dark:border-slate-700",
    text: "text-[#142B50] dark:text-slate-200",
  },
};

const GLOW_VARIANT_CONFIG: Record<
  Icon3DVariant,
  {
    gradient: string;
    border: string;
    shadow: string;
    halo: string;
  }
> = {
  blue: {
    gradient: "from-[#38BDF8] via-[#2563EB] to-[#1D4ED8]",
    border: "border-sky-300/50",
    shadow:
      "shadow-[0_6px_18px_-3px_rgba(37,99,235,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.75)]",
    halo: "bg-sky-400/35",
  },
  indigo: {
    gradient: "from-[#818CF8] via-[#4F46E5] to-[#3730A3]",
    border: "border-indigo-300/50",
    shadow:
      "shadow-[0_6px_18px_-3px_rgba(79,70,229,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.75)]",
    halo: "bg-indigo-400/35",
  },
  cyan: {
    gradient: "from-[#22D3EE] via-[#06B6D4] to-[#0284C7]",
    border: "border-cyan-200/55",
    shadow:
      "shadow-[0_6px_18px_-3px_rgba(6,182,212,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.8)]",
    halo: "bg-cyan-400/35",
  },
  orange: {
    gradient: "from-[#FF9F43] via-[#FF7014] to-[#EA580C]",
    border: "border-orange-200/60",
    shadow:
      "shadow-[0_6px_20px_-3px_rgba(255,112,20,0.6),inset_0_1px_1.5px_rgba(255,255,255,0.8)]",
    halo: "bg-[#FF7014]/35",
  },
  amber: {
    gradient: "from-[#FCD34D] via-[#F59E0B] to-[#D97706]",
    border: "border-amber-200/60",
    shadow:
      "shadow-[0_6px_18px_-3px_rgba(245,158,11,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.85)]",
    halo: "bg-amber-400/35",
  },
  purple: {
    gradient: "from-[#C084FC] via-[#9333EA] to-[#6D28D9]",
    border: "border-purple-200/50",
    shadow:
      "shadow-[0_6px_18px_-3px_rgba(147,51,234,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.75)]",
    halo: "bg-purple-400/35",
  },
  rose: {
    gradient: "from-[#FDA4AF] via-[#F43F5E] to-[#E11D48]",
    border: "border-rose-200/50",
    shadow:
      "shadow-[0_6px_18px_-3px_rgba(244,63,94,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.75)]",
    halo: "bg-rose-400/35",
  },
  emerald: {
    gradient: "from-[#34D399] via-[#10B981] to-[#059669]",
    border: "border-emerald-200/55",
    shadow:
      "shadow-[0_6px_18px_-3px_rgba(16,185,129,0.55),inset_0_1px_1.5px_rgba(255,255,255,0.8)]",
    halo: "bg-emerald-400/35",
  },
  slate: {
    gradient: "from-[#334155] via-[#1E293B] to-[#0F172A]",
    border: "border-slate-400/40",
    shadow:
      "shadow-[0_6px_18px_-3px_rgba(15,23,42,0.45),inset_0_1px_1.5px_rgba(255,255,255,0.55)]",
    halo: "bg-slate-400/25",
  },
};

const SIZE_CONFIG: Record<
  Icon3DSize,
  { box: string; ico: string; stroke: number }
> = {
  xs: { box: "w-7 h-7 rounded-[9px]", ico: "w-3.5 h-3.5", stroke: 2.2 },
  sm: { box: "w-9 h-9 rounded-[11px]", ico: "w-4 h-4", stroke: 2.2 },
  md: {
    box: "w-10 h-10 sm:w-11 sm:h-11 rounded-[13px]",
    ico: "w-5 h-5",
    stroke: 2.2,
  },
  lg: {
    box: "w-12 h-12 rounded-[14px]",
    ico: "w-6 h-6",
    stroke: 2.2,
  },
  xl: { box: "w-14 h-14 rounded-[16px]", ico: "w-7 h-7", stroke: 2.3 },
};

export function GlassIcon3D({
  icon: Icon,
  variant = "blue",
  size = "md",
  className = "",
  styleMode = "glow",
}: Icon3DProps) {
  const s = SIZE_CONFIG[size] || SIZE_CONFIG.md;

  if (styleMode === "soft") {
    const sv = SOFT_VARIANT_CONFIG[variant] || SOFT_VARIANT_CONFIG.blue;
    return (
      <div
        className={`relative shrink-0 flex items-center justify-center ${sv.bg} border ${sv.border} select-none transition-transform duration-200 group-hover:scale-105 ${s.box} ${className}`}
      >
        <Icon className={`${s.ico} ${sv.text}`} strokeWidth={s.stroke} />
      </div>
    );
  }

  const v = GLOW_VARIANT_CONFIG[variant] || GLOW_VARIANT_CONFIG.blue;
  return (
    <div className={`relative shrink-0 inline-flex items-center justify-center ${className}`}>
      {/* Subtle outer colored glow halo */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-[14px] blur-[8px] opacity-65 pointer-events-none transition-opacity duration-200 group-hover:opacity-95 ${v.halo}`}
      />
      <div
        className={`relative flex items-center justify-center bg-gradient-to-br ${v.gradient} border ${v.border} ${v.shadow} transition-all duration-200 group-hover:scale-105 group-hover:-translate-y-0.5 select-none ${s.box}`}
      >
        <Icon
          className={`relative z-10 ${s.ico} text-white drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.28)]`}
          strokeWidth={s.stroke}
        />
      </div>
    </div>
  );
}

export default GlassIcon3D;
