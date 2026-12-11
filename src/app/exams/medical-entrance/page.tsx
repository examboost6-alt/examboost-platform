import type { Metadata } from "next";
import { fetchCategoryProducts } from "../components/fetchCategoryProducts";
import MedicalClient from "./MedicalClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title:
    "NEET UG & Medical Entrance Test Series | NCERT Chapter Drills & Full Mocks | ExamBoost",
  description:
    "Prepare for NEET UG, AIIMS Nursing, JIPMER, and AFMC with NCERT Class 11 & 12 chapter-wise tests, Physics, Chemistry, Botany & Zoology statement drills, and full-length mock exams on ExamBoost.",
};

export default async function MedicalEntrancePage() {
  const { products, initialError } = await fetchCategoryProducts("medical");

  return (
    <MedicalClient
      initialProducts={products}
      initialError={initialError}
    />
  );
}
