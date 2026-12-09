import type { Metadata } from "next";
import { fetchLiveTestSeriesCatalog, type CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import MedicalClient from "./MedicalClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "NEET UG Test Series | Medical Entrance Practice & Mocks | ExamBoost",
  description:
    "Prepare for NEET UG with AI-powered chapter-wise tests, Physics, Chemistry & Biology practice, and full-length mock examinations on ExamBoost.",
};

export default async function MedicalEntrancePage() {
  let medicalProducts: CatalogSeriesProduct[] = [];
  let initialError: string | null = null;

  try {
    const catalog = await fetchLiveTestSeriesCatalog();
    medicalProducts = catalog.products.filter(
      (product) =>
        product.categorySlug === "medical" ||
        /\b(neet|medical)\b/i.test(
          `${product.title} ${product.exam || ""} ${product.category || ""}`
        )
    );
  } catch (err: any) {
    initialError = err?.message || "Failed to load NEET test series catalog.";
  }

  return (
    <MedicalClient
      initialProducts={medicalProducts}
      initialError={initialError}
    />
  );
}
