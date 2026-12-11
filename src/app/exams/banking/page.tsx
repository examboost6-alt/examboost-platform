import type { Metadata } from "next";
import { fetchCategoryProducts } from "../components/fetchCategoryProducts";
import BankingClient from "./BankingClient";

export const metadata: Metadata = {
  title: "Banking Online Test Series — IBPS, SBI PO & Clerk Mocks | ExamBoost",
  description:
    "Prepare for IBPS PO, SBI PO, IBPS Clerk, SBI Clerk, and RBI examinations with strict 20-minute sectional timer lockouts, Mains Data Interpretation simulations, and puzzle time-sink analytics.",
};

export default async function BankingExamsPage() {
  const { products, initialError } = await fetchCategoryProducts("banking");

  return (
    <BankingClient initialProducts={products} initialError={initialError} />
  );
}
