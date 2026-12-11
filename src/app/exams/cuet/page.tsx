import type { Metadata } from "next";
import { fetchCategoryProducts } from "@/app/exams/components/fetchCategoryProducts";
import CuetClient from "./CuetClient";

export const metadata: Metadata = {
  title: "CUET UG Online Test Series — Domains, Languages & General Test | ExamBoost",
  description:
    "NCERT Class 12 aligned online CBT mock test series for CUET UG across Science, Commerce, and Humanities Domain Subjects, Section I Languages, and Section III General Test.",
};

export default async function CuetExamsPage() {
  const { products, initialError } = await fetchCategoryProducts("cuet");

  return <CuetClient initialProducts={products} initialError={initialError} />;
}
