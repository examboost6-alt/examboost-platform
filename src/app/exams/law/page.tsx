import type { Metadata } from "next";
import { fetchCategoryProducts } from "@/app/exams/components/fetchCategoryProducts";
import LawClient from "./LawClient";

export const metadata: Metadata = {
  title: "Law Entrance Test Series — CLAT, AILET, MH CET Law & SLAT Mocks | ExamBoost",
  description:
    "Online passage-based mock test series for CLAT UG, AILET, MH CET Law (3-Yr & 5-Yr), and SLAT with Legal Reasoning caselets, reading speed WPM diagnostics, and detailed legal rationales.",
};

export default async function LawExamsPage() {
  const { products, initialError } = await fetchCategoryProducts("law");

  return (
    <LawClient
      initialProducts={products}
      initialError={initialError}
    />
  );
}
