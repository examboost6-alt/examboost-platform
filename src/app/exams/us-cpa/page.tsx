import type { Metadata } from "next";
import { fetchCategoryProducts } from "../components/fetchCategoryProducts";
import CpaClient from "./CpaClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title:
    "US CPA Exam Test Series (FAR, AUD, REG + BAR / ISC / TCP) | ExamBoost",
  description:
    "Prepare for the AICPA US CPA exam with Blueprint MCQ drills, multi-exhibit Task-Based Simulations (TBS), 4-hour Prometric mock exams, and ASC/IRC walkthroughs on ExamBoost.",
};

export default async function UsCpaPage() {
  const { products, initialError } =
    await fetchCategoryProducts("finance-accounting");

  return (
    <CpaClient initialProducts={products} initialError={initialError} />
  );
}
