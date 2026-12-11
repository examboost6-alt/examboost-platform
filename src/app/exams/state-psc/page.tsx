import type { Metadata } from "next";
import { fetchCategoryProducts } from "@/app/exams/components/fetchCategoryProducts";
import StatePscClient from "./StatePscClient";

export const metadata: Metadata = {
  title: "State PSC Test Series — UPPSC, BPSC, RPSC & MPSC Prelims Mocks | ExamBoost",
  description:
    "Online test series for State Public Service Commission Prelims examinations including UPPSC PCS, BPSC CCE, RPSC RAS, and MPSC Rajyaseva with State GK, National GS, CSAT, and bilingual practice.",
};

export default async function StatePscExamsPage() {
  const { products, initialError } = await fetchCategoryProducts("state-psc");

  return (
    <StatePscClient
      initialProducts={products}
      initialError={initialError}
    />
  );
}
