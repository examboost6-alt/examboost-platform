"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  Dna,
  FileCheck2,
  FlaskConical,
  Layers,
  Leaf,
  Microscope,
  Stethoscope,
} from "lucide-react";

interface MedicalHeroSectionProps {
  onExploreSeries: () => void;
  onExploreBuilder: () => void;
}

const SUBJECTS_STRIP = [
  { label: "PHYSICS", icon: Atom },
  { label: "CHEMISTRY", icon: FlaskConical },
  { label: "BOTANY", icon: Leaf },
  { label: "ZOOLOGY", icon: Dna },
];

export default function MedicalHeroSection({
  onExploreSeries,
  onExploreBuilder,
}: MedicalHeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#A9D9B8] bg-[#F8FCF9] pt-24 pb-12 sm:pt-28 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Asymmetric Two-Column Hero (52% Left / 48% Right) */}
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-10 xl:gap-12">
          {/* LEFT COLUMN (52%): Clinical Editorial Copy, CTAs & Trust Indicators */}
          <div className="w-full lg:w-[52%]">
            {/* Eyebrow */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A9D9B8] bg-[#FFFFFF] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#167B58] shadow-xs">
                <Stethoscope className="h-3.5 w-3.5 text-[#167B58]" />
                MEDICAL ENTRANCE • NEET UG
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="mt-5 text-[2.15rem] font-black tracking-[-0.03em] text-[#172B25] sm:text-5xl lg:text-[3.3rem] lg:leading-[1.09]">
              Your NEET Journey.
              <br />
              Your{" "}
              <span className="relative inline-block text-[#167B58]">
                White Coat
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-[4px] bg-[#A9D9B8]"
                />
              </span>
              .
              <br />
              Your Future.
            </h1>

            {/* Supporting Description */}
            <p className="mt-5 max-w-[540px] text-base font-medium leading-relaxed text-[#172B25]/80 sm:text-[1.05rem]">
              Prepare with clinical precision through NCERT Class 11 &amp; 12
              line-by-line chapter drills, on-demand custom test generation, and
              full-length 200-minute NEET mock examinations across Physics,
              Chemistry, Botany, and Zoology.
            </p>

            {/* Primary & Secondary Solid CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreSeries}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#167B58] bg-[#167B58] px-6 py-3.5 text-sm font-bold text-[#FFFFFF] shadow-xs transition-colors hover:bg-[#172B25] hover:border-[#172B25] sm:w-auto cursor-pointer"
              >
                <span>Explore NEET Test Series</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreBuilder}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#A9D9B8] bg-[#FFFFFF] px-6 py-3.5 text-sm font-bold text-[#172B25] shadow-xs transition-colors hover:border-[#167B58] hover:bg-[#DDF4E9] hover:text-[#167B58] sm:w-auto cursor-pointer"
              >
                Custom NCERT Test Builder
              </button>
            </div>

            {/* 3 Compact Trust Indicators */}
            <div className="mt-8 grid max-w-[560px] grid-cols-1 gap-2.5 sm:grid-cols-3">
              {[
                {
                  icon: Dna,
                  label: "Physics, Chemistry & Biology",
                },
                {
                  icon: BookOpen,
                  label: "NCERT Class 11 & 12",
                },
                {
                  icon: FileCheck2,
                  label: "Chapter-wise & Full Mock Tests",
                },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-[#A9D9B8] bg-[#FFFFFF] px-3 py-2.5 shadow-xs"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DDF4E9] text-[#167B58]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[11.5px] font-bold leading-snug text-[#172B25]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN (48%): SOLID ARCHITECTURAL PORTRAIT STAGE + 3 CLINICAL CARDS */}
          <div className="relative w-full lg:w-[48%]">
            <div className="relative mx-auto max-w-[540px] sm:px-5 lg:px-3">
              <div className="relative mx-auto flex items-end justify-center pt-4">
                {/* Solid Fresh Mint & White Bordered Architectural Stage */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-5 bottom-0 top-6 rounded-t-[150px] rounded-b-[24px] border-2 border-[#A9D9B8] bg-[#DDF4E9] sm:inset-x-9"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-8 bottom-3 top-10 rounded-t-[136px] rounded-b-[18px] border border-[#A9D9B8] bg-[#FFFFFF] sm:inset-x-12"
                />

                {/* Portrait Photograph */}
                <div className="relative z-10 w-[84%] overflow-hidden rounded-t-[128px] rounded-b-[18px] border border-[#A9D9B8] bg-[#FFFFFF] sm:w-[78%]">
                  <Image
                    src="/medical-entrance/neet-girl-cutout.jpg"
                    alt="NEET UG medical aspirant wearing a clean white coat with an NCERT Biology textbook"
                    width={820}
                    height={980}
                    priority
                    sizes="(max-width: 768px) 84vw, 430px"
                    className="h-[330px] w-full select-none object-cover object-top sm:h-[410px] lg:h-[445px]"
                  />
                </div>

                {/* STATIC / HOVER-ELEVATED CARD 1: NEET Practice Report — Biology Accuracy */}
                <div className="absolute left-0 top-10 z-20 hidden w-[212px] rounded-2xl border border-[#A9D9B8] bg-[#FFFFFF] p-3.5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 sm:block lg:-left-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#167B58]">
                      NEET Practice Report
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#167B58]" />
                  </div>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="text-xs font-extrabold text-[#172B25]">
                      Biology Accuracy
                    </span>
                    <span className="text-[11px] font-bold text-[#167B58]">
                      Botany + Zoology
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full border border-[#A9D9B8] bg-[#DDF4E9]">
                    <div className="h-full w-5/6 bg-[#167B58]" />
                  </div>
                </div>

                {/* STATIC / HOVER-ELEVATED CARD 2: NCERT Aligned Class 11 & 12 */}
                <div className="absolute right-0 top-14 z-20 hidden items-center gap-2.5 rounded-2xl border border-[#A9D9B8] bg-[#FFFFFF] px-3.5 py-2.5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 sm:flex lg:-right-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#167B58] text-[#FFFFFF]">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold leading-tight text-[#172B25]">
                      NCERT Aligned
                    </p>
                    <p className="mt-0.5 text-[11px] font-bold text-[#167B58]">
                      Class 11 &amp; 12
                    </p>
                  </div>
                </div>

                {/* STATIC / HOVER-ELEVATED CARD 3: Core Subjects */}
                <div className="absolute bottom-6 left-0 z-20 hidden rounded-2xl border border-[#A9D9B8] bg-[#FFFFFF] px-3.5 py-3 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 sm:block lg:-left-2">
                  <p className="mb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#172B25]/70">
                    Core Subjects: Physics · Chemistry · Biology
                  </p>
                  <div className="flex items-center gap-2">
                    {[
                      { name: "Physics", icon: Atom },
                      { name: "Chemistry", icon: FlaskConical },
                      { name: "Biology", icon: Microscope },
                    ].map(({ name, icon: Icon }) => (
                      <div
                        key={name}
                        className="flex items-center gap-1.5 rounded-lg border border-[#A9D9B8] bg-[#F8FCF9] px-2 py-1"
                      >
                        <Icon className="h-3.5 w-3.5 text-[#167B58]" />
                        <span className="text-[11px] font-bold text-[#172B25]">
                          {name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile (<sm) Clean Stacked Dashboard Cards */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:hidden">
                <div className="rounded-xl border border-[#A9D9B8] bg-[#FFFFFF] p-3.5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#167B58]">
                      NEET Practice Report — Biology Accuracy
                    </span>
                    <span className="text-[11px] font-bold text-[#172B25]">
                      Botany &amp; Zoology
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DDF4E9]">
                    <div className="h-full w-5/6 bg-[#167B58]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="flex items-center gap-2 rounded-xl border border-[#A9D9B8] bg-[#FFFFFF] px-3 py-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#167B58] text-[#FFFFFF]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-extrabold leading-tight text-[#172B25]">
                        NCERT Aligned
                      </p>
                      <p className="text-[10px] font-bold text-[#167B58]">
                        Class 11 &amp; 12
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center rounded-xl border border-[#A9D9B8] bg-[#FFFFFF] px-3 py-2.5">
                    <p className="text-[10px] font-extrabold text-[#172B25]">
                      Core Subjects
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold text-[#167B58]">
                      Physics · Chemistry · Biology
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Strip: PHYSICS | CHEMISTRY | BOTANY | ZOOLOGY */}
        <div className="mt-10 rounded-2xl border border-[#A9D9B8] bg-[#FFFFFF] px-4 py-3.5 shadow-xs sm:mt-12 sm:px-6 sm:py-4">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-5">
              {SUBJECTS_STRIP.map(({ label, icon: Icon }, idx) => (
                <React.Fragment key={label}>
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.1em] text-[#172B25]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#DDF4E9] text-[#167B58]">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span>{label}</span>
                  </div>
                  {idx < SUBJECTS_STRIP.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-4 w-px bg-[#A9D9B8] sm:inline-block"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>

            <p className="inline-flex items-center gap-2 text-xs font-bold text-[#167B58] sm:text-[13px]">
              <Layers className="h-3.5 w-3.5 shrink-0" />
              <span>One focused platform for your NEET practice.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
