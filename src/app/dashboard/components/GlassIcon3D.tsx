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
  styleMode?: "clay" | "glass" | "solid" | "soft";
}

const SOFT_VARIANT_CONFIG: Record<
  Icon3DVariant,
  { bg: string; border: string; text: string }
> = {
  blue: {
    bg: "bg-[#EFF6FF]",
    border: "border-[#DBEAFE]",
    text: "text-[#2563EB]",
  },
  indigo: {
    bg: "bg-[#EEF2FF]",
    border: "border-[#E0E7FF]",
    text: "text-[#4F46E5]",
  },
  cyan: {
    bg: "bg-[#ECFEFF]",
    border: "border-[#CFFAFE]",
    text: "text-[#0891B2]",
  },
  orange: {
    bg: "bg-[#FFF7ED]",
    border: "border-[#FFEDD5]",
    text: "text-[#EA580C]",
  },
  amber: {
    bg: "bg-[#FEFCE8]",
    border: "border-[#FEF08A]",
    text: "text-[#D97706]",
  },
  purple: {
    bg: "bg-[#FAF5FF]",
    border: "border-[#F3E8FF]",
    text: "text-[#9333EA]",
  },
  rose: {
    bg: "bg-[#FFF1F2]",
    border: "border-[#FFE4E6]",
    text: "text-[#E11D48]",
  },
  emerald: {
    bg: "bg-[#ECFDF5]",
    border: "border-[#D1FAE5]",
    text: "text-[#059669]",
  },
  slate: {
    bg: "bg-[#F8FAFC]",
    border: "border-[#E2E8F0]",
    text: "text-[#64748B]",
  },
};

const VARIANT_CONFIG: Record<
  Icon3DVariant,
  {
    gradient: string;
    border: string;
    shadow: string;
    iconColor: string;
    specular: string;
    glow: string;
  }
> = {
  blue: {
    gradient: "from-[#3B82F6] via-[#2563EB] to-[#1D4ED8]",
    border: "border-blue-300/40",
    shadow: "shadow-[0_6px_16px_-2px_rgba(37,99,235,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(15,23,42,0.2)]",
    iconColor: "text-white",
    specular: "from-white/90 to-white/10",
    glow: "bg-blue-400/20",
  },
  indigo: {
    gradient: "from-[#6366F1] via-[#4F46E5] to-[#4338CA]",
    border: "border-indigo-300/40",
    shadow: "shadow-[0_6px_16px_-2px_rgba(79,70,229,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(15,23,42,0.2)]",
    iconColor: "text-white",
    specular: "from-white/90 to-white/10",
    glow: "bg-indigo-400/20",
  },
  cyan: {
    gradient: "from-[#06B6D4] via-[#0891B2] to-[#0E7490]",
    border: "border-cyan-300/40",
    shadow: "shadow-[0_6px_16px_-2px_rgba(6,182,212,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(15,23,42,0.2)]",
    iconColor: "text-white",
    specular: "from-white/90 to-white/10",
    glow: "bg-cyan-400/20",
  },
  orange: {
    gradient: "from-[#FB923C] via-[#F97316] to-[#EA580C]",
    border: "border-orange-300/40",
    shadow: "shadow-[0_6px_16px_-2px_rgba(249,115,22,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(15,23,42,0.2)]",
    iconColor: "text-white",
    specular: "from-white/90 to-white/10",
    glow: "bg-orange-400/20",
  },
  amber: {
    gradient: "from-[#FBBF24] via-[#F59E0B] to-[#D97706]",
    border: "border-amber-200/50",
    shadow: "shadow-[0_6px_16px_-2px_rgba(245,158,11,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.9),inset_0_-2px_3px_rgba(15,23,42,0.18)]",
    iconColor: "text-white",
    specular: "from-white/95 to-white/10",
    glow: "bg-amber-300/20",
  },
  purple: {
    gradient: "from-[#A855F7] via-[#9333EA] to-[#7E22CE]",
    border: "border-purple-300/40",
    shadow: "shadow-[0_6px_16px_-2px_rgba(147,51,234,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(15,23,42,0.2)]",
    iconColor: "text-white",
    specular: "from-white/90 to-white/10",
    glow: "bg-purple-400/20",
  },
  rose: {
    gradient: "from-[#FB7185] via-[#F43F5E] to-[#E11D48]",
    border: "border-rose-300/40",
    shadow: "shadow-[0_6px_16px_-2px_rgba(244,63,94,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(15,23,42,0.2)]",
    iconColor: "text-white",
    specular: "from-white/90 to-white/10",
    glow: "bg-rose-400/20",
  },
  emerald: {
    gradient: "from-[#34D399] via-[#10B981] to-[#059669]",
    border: "border-emerald-300/40",
    shadow: "shadow-[0_6px_16px_-2px_rgba(16,185,129,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.85),inset_0_-2px_3px_rgba(15,23,42,0.2)]",
    iconColor: "text-white",
    specular: "from-white/90 to-white/10",
    glow: "bg-emerald-400/20",
  },
  slate: {
    gradient: "from-[#64748B] via-[#475569] to-[#334155]",
    border: "border-slate-400/40",
    shadow: "shadow-[0_6px_16px_-2px_rgba(71,85,105,0.38),inset_0_1.5px_2px_rgba(255,255,255,0.6),inset_0_-2px_3px_rgba(15,23,42,0.3)]",
    iconColor: "text-white",
    specular: "from-white/70 to-white/10",
    glow: "bg-slate-400/15",
  },
};

const SIZE_CONFIG: Record<
  Icon3DSize,
  { box: string; ico: string; spec: string; stroke: number }
> = {
  xs: { box: "w-7 h-7 rounded-lg", ico: "w-3.5 h-3.5", spec: "w-2.5 h-1 top-0.5 left-1", stroke: 2 },
  sm: { box: "w-8 h-8 rounded-xl", ico: "w-4 h-4", spec: "w-3 h-1 top-0.5 left-1.5", stroke: 2 },
  md: { box: "w-9 h-9 sm:w-10 sm:h-10 rounded-xl", ico: "w-4.5 h-4.5 sm:w-5 sm:h-5", spec: "w-3.5 h-1.5 top-1 left-2", stroke: 2 },
  lg: { box: "w-11 h-11 sm:w-12 sm:h-12 rounded-2xl", ico: "w-5.5 h-5.5 sm:w-6 sm:h-6", spec: "w-4 h-2 top-1 left-2.5", stroke: 2 },
  xl: { box: "w-14 h-14 rounded-2xl", ico: "w-7 h-7", spec: "w-5 h-2.5 top-1.5 left-3", stroke: 2.2 },
};

export function GlassIcon3D({
  icon: Icon,
  variant = "blue",
  size = "md",
  className = "",
  styleMode = "soft",
}: Icon3DProps) {
  const s = SIZE_CONFIG[size] || SIZE_CONFIG.md;

  if (styleMode === "clay") {
    const v = VARIANT_CONFIG[variant] || VARIANT_CONFIG.blue;
    return (
      <div
        className={`relative shrink-0 flex items-center justify-center bg-gradient-to-br ${v.gradient} border ${v.border} ${v.shadow} transition-all duration-200 group-hover:scale-105 group-hover:-translate-y-0.5 select-none ${s.box} ${className}`}
      >
        <span
          aria-hidden
          className={`absolute rounded-full bg-gradient-to-b ${v.specular} pointer-events-none ${s.spec}`}
        />
        <span
          aria-hidden
          className={`absolute inset-1 rounded-[inherit] pointer-events-none opacity-40 blur-[1px] ${v.glow}`}
        />
        <Icon
          className={`relative z-10 ${s.ico} ${v.iconColor} drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.25)]`}
          strokeWidth={s.stroke}
        />
      </div>
    );
  }

  // Exact soft flat rounded icon matching reference UI
  const sv = SOFT_VARIANT_CONFIG[variant] || SOFT_VARIANT_CONFIG.blue;
  return (
    <div
      className={`relative shrink-0 flex items-center justify-center ${sv.bg} border ${sv.border} select-none transition-transform duration-200 group-hover:scale-105 ${s.box} ${className}`}
    >
      <Icon className={`${s.ico} ${sv.text}`} strokeWidth={s.stroke} />
    </div>
  );
}

export default GlassIcon3D;
