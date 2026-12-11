import type { Metadata } from "next";
import { fetchCategoryProducts } from "../components/fetchCategoryProducts";
import UpscClient from "./UpscClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title:
    "UPSC & Civil Services Test Series | GS Prelims, CSAT, CDS & CAPF Mocks | ExamBoost",
  description:
    "Practice online mock tests for UPSC CSE Prelims (GS Paper-I & CSAT), UPSC Mains syllabus blocks, CDS, and CAPF on ExamBoost. Built for multi-statement pair-matching drills and 1/3rd negative-marking calibration.",
};

export default async function UpscCivilServicesPage() {
  const { products, initialError } = await fetchCategoryProducts("upsc");

  return (
    <UpscClient initialProducts={products} initialError={initialError} />
  );
}
