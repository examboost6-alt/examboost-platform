import type { Metadata } from "next";
import { fetchLiveTestSeriesCatalog, type CatalogSeriesProduct } from "@/lib/testSeriesCatalog";
import EngineeringClient from "./EngineeringClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "JEE Main & JEE Advanced Test Series | Engineering Entrance | ExamBoost",
  description:
    "Compare JEE Main (Premium & Elite) and JEE Advanced (Premium & Elite) AI-powered test series plans on ExamBoost. Practice chapter-wise tests and full-length mock examinations.",
};

const TARGET_TITLES = new Set([
  "jee main premium",
  "jee main elite",
  "jee advanced premium",
  "jee advanced elite",
]);

export default async function EngineeringEntrancePage() {
  let jeeProducts: CatalogSeriesProduct[] = [];
  let initialError: string | null = null;

  try {
    const catalog = await fetchLiveTestSeriesCatalog();
    jeeProducts = catalog.products.filter((product) => {
      const normalizedTitle = product.title.trim().toLowerCase();
      if (TARGET_TITLES.has(normalizedTitle)) return true;
      return /^jee\s*(main|advanced)\b/i.test(product.exam || "");
    });
  } catch (err: any) {
    initialError = err?.message || "Failed to load JEE test series catalog.";
  }

  return (
    <EngineeringClient
      initialProducts={jeeProducts}
      initialError={initialError}
    />
  );
}
