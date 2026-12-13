"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpenCheck,
  ChevronRight,
  ArrowRight,
  LineChart,
  MonitorCheck,
  PlayCircle,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import HomeSectionBackdrop from "@/components/HomeSectionBackdrop";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import { MEDICAL_EXAM_CATEGORIES } from "./medicalData";

interface HeroSectionProps {
  onScrollTo: (sectionId: string) => void;
}

interface MedicalCategoriesSectionProps {
  products: CatalogSeriesProduct[];
}

function MedicalTrackVisual({ id }: { id: string }) {
  if (id === "neet-ug") {
    return (
      <div className="flex h-32 items-center justify-between overflow-hidden rounded-xl bg-white/85 px-5">
        <div className="space-y-1">
          <span className="inline-block rounded-md bg-[#E5F3FC] px-2.5 py-0.5 text-[11px] font-bold text-[#164A83]">
            NTA 720 Marks • +4 / -1
          </span>
          <p className="font-display text-sm font-extrabold text-[#142B50]">
            Phy • Chem • Botany • Zoology
          </p>
          <p className="text-xs font-medium text-slate-500">
            180 Compulsory NCERT Questions • 180 Mins
          </p>
        </div>
        <svg viewBox="0 0 120 84" className="h-20 w-24 shrink-0" aria-hidden="true">
          <path
            d="M 16 46 H 38 L 46 22 L 56 66 L 66 16 L 74 52 L 82 46 H 104"
            fill="none"
            stroke="#164A83"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="66" cy="16" r="4" fill="#FF7014" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-32 items-center justify-between overflow-hidden rounded-xl bg-white/85 px-5">
      <div className="space-y-1">
        <span className="inline-block rounded-md bg-[#142B50] px-2.5 py-0.5 text-[11px] font-bold text-white">
          Biology 360 / 360 Target
        </span>
        <p className="font-display text-sm font-extrabold text-[#142B50]">
          Statement &amp; Assertion-Reason
        </p>
        <p className="text-xs font-medium text-slate-500">
          Line-by-line Class 11 &amp; 12 NCERT drills
        </p>
      </div>
      <svg viewBox="0 0 120 84" className="h-20 w-24 shrink-0" aria-hidden="true">
        <path
          d="M 26 16 C 46 34, 74 50, 94 68"
          fill="none"
          stroke="#164A83"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M 94 16 C 74 34, 46 50, 26 68"
          fill="none"
          stroke="#FF7014"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line x1="36" y1="26" x2="84" y2="26" stroke="#94A3B8" strokeWidth="1.8" />
        <line x1="48" y1="42" x2="72" y2="42" stroke="#142B50" strokeWidth="2" />
        <line x1="36" y1="58" x2="84" y2="58" stroke="#94A3B8" strokeWidth="1.8" />
      </svg>
    </div>
  );
}

/* ========================================================================= */
/* SECTION 1: HERO (Homepage-Matched Studio Stage, Doctor Cutout & Stickers) */
/* ========================================================================= */
export function HeroSection({ onScrollTo }: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden border-b border-slate-200/70 bg-white pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
      <HomeSectionBackdrop variant="a" />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-8 xl:gap-12">
          {/* LEFT COLUMN (~48%) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex w-full flex-col items-start text-left lg:w-[48%]"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#164A83]/15 bg-[#E5F3FC] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#164A83]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7014]" />
              <span>NEET UG Medical Entrance • 2027 Cycle</span>
            </div>

            <h1 className="font-display mt-5 text-[2.2rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#142B50] sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
              Prepare for <span className="text-[#FF7014]">NEET.</span>
              <br />
              Claim Your{" "}
              <span className="text-[#FF7014]">White Coat.</span>
            </h1>

            <p className="mt-5 max-w-[520px] text-[15px] font-medium leading-relaxed text-slate-600 sm:text-base xl:text-[1.075rem]">
              Master NCERT Class 11 &amp; 12 across Physics, Chemistry, Botany
              and Zoology with 180-question NEET mocks, actual previous-year
              papers, Mistake Notebook, and chapter analytics — starting at ₹699.
            </p>

            {/* Hero CTAs */}
            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => onScrollTo("pricing-plans")}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-[#FF7014] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(255,112,20,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E8600A] hover:shadow-[0_14px_28px_-10px_rgba(255,112,20,0.7)] sm:w-auto xl:text-[15px]"
              >
                <span>Explore NEET Plans</span>
                <ChevronRight className="h-4 w-4" />
              </button>

              <Link
                href="/test/mock-med-1-test-1/instructions"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-[#142B50] transition-all duration-200 hover:border-[#164A83]/35 hover:bg-[#E5F3FC] sm:w-auto xl:text-[15px]"
              >
                <PlayCircle className="h-4 w-4 text-[#164A83]" />
                <span>Try Free NEET Mock</span>
              </Link>
            </div>

            {/* Clean Academic Pillars */}
            <div className="mt-8 flex w-full flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-slate-200/80 pt-5 text-xs font-semibold text-[#142B50]">
              <span className="inline-flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-[#E5F3FC] text-[#164A83]">
                  <MonitorCheck className="h-3.5 w-3.5" />
                </span>
                180Q / 720-Mark NTA Simulator
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-[#E5F3FC] text-[#FF7014]">
                  <BookOpenCheck className="h-3.5 w-3.5" />
                </span>
                NCERT Line-by-Line &amp; PYQs
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-[#E5F3FC] text-[#164A83]">
                  <LineChart className="h-3.5 w-3.5" />
                </span>
                Botany &amp; Zoology Analytics
              </span>
            </div>
          </motion.div>

          {/* RIGHT COLUMN (~52%): Studio Stage + Curly Arrow + Orbit Sticker + Doctor Cutout */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="relative w-full pt-2 pb-2 lg:w-[52%] lg:px-2 xl:px-4"
          >
            <div className="relative mx-auto flex max-w-[440px] items-end justify-center pt-5 sm:max-w-[520px] sm:pt-7 xl:max-w-[570px]">
              {/* Soft Curved Sky-Blue Arch Backdrop */}
              <div className="absolute inset-x-3 top-6 bottom-0 -z-10 rounded-t-[130px] rounded-b-[22px] border border-[#164A83]/10 bg-gradient-to-b from-[#E5F3FC] via-[#EDF7FD] to-white sm:inset-x-8 sm:top-9 sm:rounded-t-[170px]" />

              {/* Sticker 1: Homepage Looped Curly Arrow */}
              <svg
                className="pointer-events-none absolute top-14 left-0 z-20 h-14 w-14 select-none text-[#142B50] sm:top-18 sm:left-2 sm:h-22 sm:w-22 xl:h-24 xl:w-24"
                viewBox="0 0 120 110"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 22 96 C 48 86, 68 62, 62 42 C 56 24, 28 28, 30 46 C 32 64, 72 56, 102 22"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 86 24 L 103 21 L 100 38"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Sticker 2: Orbit "Target AIIMS & MBBS 2027" */}
              <div
                className="pointer-events-none absolute top-4 right-0 z-20 origin-top-right -rotate-10 scale-[0.84] select-none sm:top-8 sm:right-2 sm:scale-100"
                aria-hidden="true"
              >
                <div className="relative flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2.5">
                  <svg
                    className="absolute inset-0 h-full w-full overflow-visible"
                    viewBox="0 0 160 90"
                    fill="none"
                  >
                    <ellipse
                      cx="80"
                      cy="45"
                      rx="56"
                      ry="38"
                      transform="rotate(-24 80 45)"
                      stroke="#FACC15"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M 62 4 L 65.5 13 L 74 16.5 L 65.5 20 L 62 29 L 58.5 20 L 50 16.5 L 58.5 13 Z"
                      fill="#FACC15"
                    />
                  </svg>

                  <div className="relative z-10 rounded-[16px] border border-slate-200/90 bg-white px-3.5 py-2 text-center leading-[1.12] shadow-[0_8px_20px_-4px_rgba(20,43,80,0.16)]">
                    <div className="text-[11px] font-extrabold tracking-tight text-[#142B50] sm:text-[13px]">
                      Target AIIMS
                    </div>
                    <div className="text-[11px] font-extrabold tracking-tight text-[#FF7014] sm:text-[13px]">
                      &amp; MBBS 2027
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Medical Score Focus Pill (Bottom Left) */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute bottom-10 left-1 z-20 hidden rounded-2xl border border-[#164A83]/15 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_28px_-10px_rgba(20,43,80,0.2)] backdrop-blur-xs sm:block lg:left-0"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E5F3FC] font-display text-xs font-black text-[#164A83]">
                    <Stethoscope className="h-4 w-4 text-[#164A83]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold text-[#142B50]">
                      660+ / 720 Target
                    </p>
                    <p className="text-[10px] font-semibold text-slate-500">
                      PCB • +4 / -1 NEET
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Plans Badge (Bottom Right) */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute right-1 bottom-12 z-20 hidden rounded-2xl border border-orange-200 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_28px_-10px_rgba(20,43,80,0.2)] backdrop-blur-xs sm:block lg:right-0"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#FF7014]" />
                  <div>
                    <p className="text-[11px] font-extrabold text-[#142B50]">
                      From ₹699
                    </p>
                    <p className="text-[10px] font-semibold text-slate-500">
                      25 to 80 NEET Papers
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Future Doctor Transparent Cutout */}
              <Image
                src="/medical-entrance/future-doctor-hero.png"
                alt="Future Doctor medical aspirant in white lab coat holding a NEET Preparation textbook"
                width={743}
                height={1089}
                priority
                sizes="(max-width: 1024px) 100vw, 500px"
                className="relative z-10 h-[360px] w-auto select-none object-contain object-bottom drop-shadow-[0_14px_24px_rgba(20,43,80,0.14)] sm:h-[430px] lg:h-[465px]"
              />

              {/* Grounded Desk Horizon Line */}
              <div className="absolute inset-x-2 bottom-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#164A83]/25 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================= */
/* SECTION 3: MEDICAL EXAM TRACKS & SUB-CATEGORIES                           */
/* ========================================================================= */
export function MedicalCategoriesSection({
  products,
}: MedicalCategoriesSectionProps) {
  const neetMaxCount = products
    .filter((p) => /neet/i.test(p.title))
    .reduce((acc, p) => Math.max(acc, p.totalTests), 0);

  const primaryTracks = MEDICAL_EXAM_CATEGORIES.filter((c) => c.featured);
  const secondaryTracks = MEDICAL_EXAM_CATEGORIES.filter((c) => !c.featured);

  return (
    <section
      id="exam-categories"
      className="scroll-mt-20 border-b border-slate-200/70 bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#FF7014]">
              Medical Entrance Architecture
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-[-0.025em] text-[#142B50] sm:text-4xl">
              Built Around NEET UG &amp; Clinical Precision
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium text-slate-600">
            NEET UG is the unified gateway for MBBS, BDS, AIIMS &amp; JIPMER
            seats—backed by NCERT line-by-line mastery across all 4 subjects.
          </p>
        </div>

        {/* Top 2 Editorial Panels */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {primaryTracks.map((exam) => (
            <div
              key={exam.id}
              className="flex flex-col justify-between rounded-[22px] bg-[#EDF7FD] p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-7"
            >
              <div>
                <MedicalTrackVisual id={exam.id} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-extrabold text-[#142B50]">
                    {exam.name}
                  </h3>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#164A83]">
                    {exam.id === "neet-ug" && neetMaxCount > 0
                      ? `Up to ${neetMaxCount} Tests`
                      : exam.testAvailabilityLabel}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {exam.subtitle}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#164A83]/15 pt-4">
                <span className="text-xs font-semibold text-[#142B50]/80">
                  {exam.subjects}
                </span>
                <Link
                  href={exam.href}
                  className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#142B50] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#FF7014]"
                >
                  <span>Explore NEET Track</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom 3 Allied / Specialized Medical Hubs */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
          {secondaryTracks.map((exam) => (
            <div
              key={exam.id}
              className="flex flex-col justify-between py-6 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#164A83]">
                    <Stethoscope className="h-4 w-4 text-[#FF7014]" />
                    {exam.code}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    {exam.testAvailabilityLabel}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-xl font-extrabold text-[#142B50]">
                  {exam.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {exam.subtitle}
                </p>
                <p className="mt-2.5 text-xs font-semibold text-slate-500">
                  Subjects: <span className="text-[#142B50]">{exam.subjects}</span>
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <Link
                  href={exam.href}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#164A83] transition-colors hover:text-[#FF7014]"
                >
                  <span>View Syllabus &amp; Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
