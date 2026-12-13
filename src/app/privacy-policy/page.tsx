import type { Metadata } from 'next';
import LegalDocumentPage from '@/components/LegalDocumentPage';
import { PRIVACY_SECTIONS } from '@/lib/legalDocuments';

export const metadata: Metadata = {
  title: 'Privacy Policy & Personal Data Protection Notice - ExamBoost',
  description:
    'Read ExamBoost Privacy Policy & Personal Data Protection Notice compliant with Indian DPDP Act 2023 principles.',
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      kind="privacy"
      badgeLabel="DPDP Act 2023 • Personal Data Notice"
      titleLine1="ExamBoost"
      titleAccent="Privacy Policy"
      subtitle="This Privacy Policy & Personal Data Protection Notice explains how ExamBoost collects, processes, protects, and deletes personal data when you register, purchase test series, or attempt mock assessments."
      sections={PRIVACY_SECTIONS}
      highlights={[
        {
          title: 'Zero Card / UPI Credential Storage',
          desc: 'Card numbers, CVV, and UPI PINs are handled exclusively by PCI-DSS compliant payment gateways (such as Razorpay).',
        },
        {
          title: 'Never Sold to Third Parties',
          desc: 'Student contact details and test histories are strictly used for delivering your tests and PDF receipts — never sold to marketers.',
        },
        {
          title: 'Access & Deletion Rights',
          desc: 'Request data access, correction, consent withdrawal, or account deletion anytime via info@examboost.in.',
        },
      ]}
    />
  );
}
