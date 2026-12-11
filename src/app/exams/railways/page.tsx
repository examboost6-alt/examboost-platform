import type { Metadata } from "next";
import { fetchCategoryProducts } from "../components/fetchCategoryProducts";
import RailwaysClient from "./RailwaysClient";

export const metadata: Metadata = {
  title: "Railways RRB Online Test Series — NTPC, ALP & Group D CBT Mocks | ExamBoost",
  description:
    "Prepare for RRB NTPC CBT-1 & CBT-2, RRB ALP, and RRB Group D computer-based tests with NCERT Class 9–10 General Science drills, bilingual English/Hindi interface, and 1/3rd negative-marking analytics.",
};

export default async function RailwaysExamsPage() {
  const { products, initialError } = await fetchCategoryProducts("railways");

  return (
    <RailwaysClient initialProducts={products} initialError={initialError} />
  );
}
