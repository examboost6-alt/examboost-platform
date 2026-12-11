import type { Metadata } from "next";
import { fetchCategoryProducts } from "@/app/exams/components/fetchCategoryProducts";
import MbaClient from "./MbaClient";

export const metadata: Metadata = {
  title: "MBA Entrance Test Series — CAT, XAT, NMAT, SNAP & CMAT | ExamBoost",
  description:
    "Online CBT mock test series for CAT, XAT, NMAT, SNAP, and CMAT featuring 40-minute sectional locks, TITA virtual numeric keypads, DILR set-selection diagnostics, and XAT Decision Making caselets.",
};

export default async function MbaExamsPage() {
  const { products, initialError } = await fetchCategoryProducts("mba");

  return <MbaClient initialProducts={products} initialError={initialError} />;
}
