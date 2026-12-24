"use client";

import React from "react";
import Link from "next/link";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  useCategoryCatalogCheckout,
} from "../components/useCategoryCatalogCheckout";
import { CpaSectionsMatrix, HeroSection } from "./components/HeroAndCategories";
import { FaqAndCtaSection, PricingSection } from "./components/PricingAndFaq";
import {
  ExplanationsSection,
  PracticeSystemSection,
} from "./components/PracticeAndExplanations";
import {
  AiBuilderSection,
  AnalyticsSection,
} from "./components/AiBuilderAndAnalytics";

interface CpaClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError?: string | null;
}

const CPA_PREMIUM_TOOLKIT = [
  { title: "CPA Readiness Score", desc: "Per-section FAR/AUD/REG/Discipline score & 75+ target projection." },
  { title: "Blueprint Heatmap", desc: "Green / Yellow / Red AICPA topic mastery map across every unit." },
  { title: "Smart Flashcards (1d–14d)", desc: "Auto-flashcards from wrong answers with 1d, 3d, 7d, 14d reminders." },
  { title: "4-Part Explain My Answer", desc: "Why right, why each distractor fails, ASC/IRC rule & exam trap." },
  { title: "Personalized Study Planner", desc: "Enter exam date for daily chapter targets, mocks & 30-day planner." },
  { title: "Mock vs Mock Comparison", desc: "Compare Mock 1 vs Mock 2 vs Mock 3 on score, accuracy & time." },
  { title: "Journal Entry Practice Lab", desc: "Interactive Dr/Cr builder with live balance check & rule feedback." },
  { title: "TBS Practice Lab", desc: "Multi-exhibit simulations with built-in Excel Spreadsheet & Tape Calc." },
  { title: "Global Student Leaderboard", desc: "Weekly section-wise rankings with privacy controls & display alias." },
  { title: "Verified CPA AI Tutor", desc: "Concept Q&A & examples strictly grounded in ExamBoost CPA content." },
  { title: "Performance Certificates", desc: "Shareable ExamBoost-issued section readiness & completion summaries." },
  { title: "Downloadable Progress PDF", desc: "One-click PDF report with scores, heatmap, mistakes & next actions." },
];

export default function CpaClient({
  initialProducts,
  initialError = null,
}: CpaClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "finance-accounting",
    routePath: "/exams/us-cpa",
    accentColor: "#164A83",
    initialProducts,
    initialError,
  });

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-white text-[#142B50] selection:bg-[#164A83] selection:text-white [font-family:var(--font-inter-local),sans-serif] [&_.font-display]:[font-family:var(--font-jakarta),sans-serif]"
    >
      <CategoryCheckoutShell controller={checkout} />

      {/* 1. Hero */}
      <HeroSection onScrollTo={checkout.scrollToSection} />

      {/* 1.5 Free Readiness Diagnostic & 12-Feature CPA Suite Banner */}
      <section className="border-b border-slate-200 bg-[#F4F8FD] py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-[22px] bg-[#142B50] p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#FF7014] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                Free Diagnostic • No Payment Needed
              </span>
              <h2 className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
                Take the Free CPA Exam Readiness Assessment
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Get instant FAR, AUD, REG &amp; Discipline (BAR/ISC/TCP) scores out of 100, your Weakest 10 Topics, Recommended Study Hours &amp; a Personalized Preparation Roadmap.
              </p>
            </div>
            <Link
              href="/exams/us-cpa/readiness-assessment"
              className="inline-flex shrink-0 items-center justify-center rounded-[12px] bg-[#FF7014] px-6 py-3.5 text-sm font-extrabold text-white hover:bg-[#E8600A]"
            >
              Start Free Assessment →
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CPA_PREMIUM_TOOLKIT.map((feat, i) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF7014]">
                  Feature {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-1 text-sm font-extrabold text-[#142B50]">
                  {feat.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Pricing Plans (Deep Navy Band) */}
      <PricingSection checkout={checkout} />

      {/* 3. AICPA Evolution Exam Matrix (FAR, AUD, REG + BAR, ISC, TCP) */}
      <CpaSectionsMatrix products={checkout.products} />

      {/* 4. Prometric-Style MCQ & TBS Practice System */}
      <PracticeSystemSection />

      {/* 5. Authoritative ASC / GAAS / IRC Explanations */}
      <ExplanationsSection />

      {/* 6. AI Custom CPA Test Builder — Elite */}
      <AiBuilderSection
        onScrollToPlans={() => checkout.scrollToSection("pricing-plans")}
      />

      {/* 7. Scaled Score Analytics */}
      <AnalyticsSection />

      {/* 8. FAQs and Final CTA */}
      <FaqAndCtaSection onScrollTo={checkout.scrollToSection} />
    </div>
  );
}
