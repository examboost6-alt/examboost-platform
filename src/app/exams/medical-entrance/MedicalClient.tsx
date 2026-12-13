"use client";

import React from "react";
import type { CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import {
  CategoryCheckoutShell,
  useCategoryCatalogCheckout,
} from "../components/useCategoryCatalogCheckout";
import {
  HeroSection,
  MedicalCategoriesSection,
} from "./components/HeroAndCategories";
import { FaqAndCtaSection, PricingSection } from "./components/PricingAndFaq";
import {
  ExplanationsSection,
  PracticeSystemSection,
} from "./components/PracticeAndExplanations";
import {
  AiBuilderSection,
  AnalyticsSection,
} from "./components/AiBuilderAndAnalytics";

interface MedicalClientProps {
  initialProducts: CatalogSeriesProduct[];
  initialError?: string | null;
}

export default function MedicalClient({
  initialProducts,
  initialError = null,
}: MedicalClientProps) {
  const checkout = useCategoryCatalogCheckout({
    categorySlug: "medical",
    routePath: "/exams/medical-entrance",
    accentColor: "#164A83",
    initialProducts,
    initialError,
  });

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-white text-[#142B50] selection:bg-[#164A83] selection:text-white [font-family:var(--font-inter-local),sans-serif] [&_.font-display]:[font-family:var(--font-jakarta),sans-serif]"
    >
      <CategoryCheckoutShell controller={checkout} />

      {/* 1. Hero (White Studio Stage + Future Doctor Cutout) */}
      <HeroSection onScrollTo={checkout.scrollToSection} />

      {/* 2. Pricing Plans right after Hero (Bold Navy #142B50 conversion band) */}
      <PricingSection checkout={checkout} />

      {/* 3. Medical Exam Tracks (NEET UG Flagship + Allied Medical Hubs) */}
      <MedicalCategoriesSection products={checkout.products} />

      {/* 4. Complete NEET Practice System (Soft Sky #EDF7FD + Interactive Mock Window) */}
      <PracticeSystemSection />

      {/* 5. Detailed NCERT Solutions & Mistake Notebook */}
      <ExplanationsSection />

      {/* 6. AI Custom NCERT Test Builder — Elite (#F4F7FB + Navy Blueprint) */}
      <AiBuilderSection
        onScrollToPlans={() => checkout.scrollToSection("pricing-plans")}
      />

      {/* 7. Performance Analytics (Out of 720 Score Growth + Recharts) */}
      <AnalyticsSection />

      {/* 8. FAQs and Final CTA */}
      <FaqAndCtaSection onScrollTo={checkout.scrollToSection} />
    </div>
  );
}
