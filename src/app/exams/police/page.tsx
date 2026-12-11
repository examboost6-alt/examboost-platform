import type { Metadata } from "next";
import { fetchCategoryProducts } from "@/app/exams/components/fetchCategoryProducts";
import PoliceClient from "./PoliceClient";

export const metadata: Metadata = {
  title: "Police Recruitment Written Exam Test Series — SI & Constable CBT Mocks | ExamBoost",
  description:
    "Online CBT mock test series for Police Sub-Inspector (SI), Delhi Police Constable, State Police Constable, and Central Police written recruitment exams with bilingual Hindi/English practice.",
};

export default async function PoliceExamsPage() {
  const { products, initialError } = await fetchCategoryProducts("police");

  return (
    <PoliceClient
      initialProducts={products}
      initialError={initialError}
    />
  );
}
