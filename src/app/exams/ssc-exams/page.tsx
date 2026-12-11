import type { Metadata } from "next";
import { fetchCategoryProducts } from "../components/fetchCategoryProducts";
import SscClient from "./SscClient";

export const metadata: Metadata = {
  title: "SSC Online Test Series — CGL, CHSL, CPO & MTS CBE Mocks | ExamBoost",
  description:
    "Practice SSC CGL, CHSL, CPO, and MTS Tier-I & Tier-II online test series on a 1:1 TCS-iON replica interface with bilingual English/Hindi support and shift-normalized speed analytics.",
};

export default async function SscExamsPage() {
  const { products, initialError } = await fetchCategoryProducts("ssc");

  return <SscClient initialProducts={products} initialError={initialError} />;
}
