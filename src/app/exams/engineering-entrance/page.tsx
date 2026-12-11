import type { Metadata } from "next";
import { fetchCategoryProducts } from "../components/fetchCategoryProducts";
import EngineeringClient from "./EngineeringClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title:
    "Engineering Entrance Test Series | JEE Main, JEE Advanced & BITSAT CBT Mocks | ExamBoost",
  description:
    "Practice online CBT mock tests and chapter-wise drills for JEE Main, JEE Advanced, BITSAT, VITEEE, SRMJEEE, and State CETs on ExamBoost. Built for numerical precision, negative-marking discipline, and post-test telemetry.",
};

export default async function EngineeringEntrancePage() {
  const { products, initialError } = await fetchCategoryProducts("engineering");

  return (
    <EngineeringClient
      initialProducts={products}
      initialError={initialError}
    />
  );
}
