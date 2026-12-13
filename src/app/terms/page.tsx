import type { Metadata } from 'next';
import LegalDocumentPage from '@/components/LegalDocumentPage';
import { TERMS_SECTIONS } from '@/lib/legalDocuments';

export const metadata: Metadata = {
  title: 'Terms & Conditions, Terms of Use & Purchase Policy - ExamBoost',
  description:
    'Read ExamBoost Terms & Conditions, Digital Product Purchase Policy, Access Rules, and Grievance Redressal mechanism.',
};

export default function TermsPage() {
  return (
    <LegalDocumentPage
      kind="terms"
      badgeLabel="Legal Agreement • Digital Product Policy"
      titleLine1="Terms &"
      titleAccent="Conditions"
      subtitle="These Terms & Conditions, Terms of Use & Digital Product Purchase Policy govern access to ExamBoost, student dashboard accounts, test series purchases, AI practice features, and grievance redressal."
      sections={TERMS_SECTIONS}
      highlights={[
        {
          title: 'Single-User Digital Licence',
          desc: 'Access is activated on your personal Student Dashboard for one user only during the stated package validity.',
        },
        {
          title: 'Digital Final-Sale Policy',
          desc: 'Activated digital test series are final-sale, with clear exceptions for duplicate payments or verified unresolved technical defects.',
        },
        {
          title: 'Practice Indicators Only',
          desc: 'Mock scores, predicted percentiles, and AIR estimates support preparation and do not guarantee official examination outcomes.',
        },
      ]}
    />
  );
}
