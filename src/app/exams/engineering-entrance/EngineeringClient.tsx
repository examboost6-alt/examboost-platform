"use client";

import React from "react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  useCategoryCatalogCheckout,
} from "../components/useCategoryCatalogCheckout";
import { ExamCategoriesSection, HeroSection } from "./components/HeroAndCategories";
import { FaqAndCtaSection, PricingSection } from "./components/PricingAndFaq";
import {
  ExplanationsSection,
  PracticeSystemSection,
} from "./components/PracticeAndExplanations";
import {
  AiBuilderSection,
  AnalyticsSection,
} from "./components/AiBuilderAndAnalytics";

interface EngineeringClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError?: string | null;
}

export default function EngineeringClient({
  initialProducts,
  initialError = null,
}: EngineeringClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "engineering",
    routePath: "/exams/engineering-entrance",
    accentColor: "#164A83",
    initialProducts,
    initialError,
  });

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-white text-[#142B50] selection:bg-[#164A83] selection:text-white [font-family:var(--font-inter-local),sans-serif] [&_.font-display]:[font-family:var(--font-jakarta),sans-serif]"
    >
      <CategoryCheckoutShell controller={checkout} />

      {/* 1. Hero (White open editorial) */}
      <HeroSection onScrollTo={checkout.scrollToSection} />

      {/* 2. Pricing Plans right after Hero (Bold Navy #142B50 conversion band) */}
      <PricingSection checkout={checkout} />

      {/* 3. Engineering Exam Categories (White tinted split + divider columns) */}
      <ExamCategoriesSection products={checkout.products} />

      {/* 4. Complete Test Practice System (Soft Sky #EDF7FD + CBT window) */}
      <PracticeSystemSection />

      {/* 5. Detailed Question Explanations (White solution book split + strip) */}
      <ExplanationsSection />

      {/* 6. AI Custom Test Builder — Elite (Slate #F4F7FB + Navy summary) */}
      <AiBuilderSection
        onScrollToPlans={() => checkout.scrollToSection("pricing-plans")}
      />

      {/* 7. Performance Analytics (White open KPI strip + Recharts) */}
      <AnalyticsSection />

      {/* 8. FAQs and Final CTA (Sky #E5F3FC divider accordion + Navy CTA) */}
      <FaqAndCtaSection onScrollTo={checkout.scrollToSection} />
    </div>
  );
}
