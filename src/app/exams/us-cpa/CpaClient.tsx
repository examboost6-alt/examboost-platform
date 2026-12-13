"use client";

import React from "react";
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
