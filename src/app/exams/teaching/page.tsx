import type { Metadata } from "next";
import { fetchCategoryProducts } from "@/app/exams/components/fetchCategoryProducts";
import TeachingClient from "./TeachingClient";

export const metadata: Metadata = {
  title: "Teaching Exam Test Series — CTET, DSSSB, KVS & State TET | ExamBoost",
  description:
    "Bilingual Hindi/English online mock test series for CTET Paper-I & Paper-II, DSSSB PRT/TGT/PGT, KVS, and State TET exams aligned with NCF and NEP 2020 Child Development & Pedagogy.",
};

export default async function TeachingExamsPage() {
  const { products, initialError } = await fetchCategoryProducts("teaching");

  return (
    <TeachingClient initialProducts={products} initialError={initialError} />
  );
}
