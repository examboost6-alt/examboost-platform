import {
  Atom,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  Compass,
  GraduationCap,
  Landmark,
  Layers,
  Presentation,
  Scale,
  Shield,
  Stethoscope,
  Train,
  type LucideIcon,
} from "lucide-react";
import type { ExamCategorySlug } from "@/lib/testSeriesCatalog";

export interface CategoryNavMeta {
  slug: ExamCategorySlug;
  label: string;
  shortLabel: string;
  icon: LucideIcon;
  hubHref: string;
  accent: string;
  description: string;
}

export const EXAM_CATEGORIES: CategoryNavMeta[] = [
  {
    slug: "all",
    label: "All Exams",
    shortLabel: "All Exams",
    icon: Layers,
    hubHref: "/exams",
    accent: "#164A83",
    description: "Browse all active test series packages across competitive examinations.",
  },
  {
    slug: "engineering",
    label: "Engineering (JEE)",
    shortLabel: "Engineering (JEE)",
    icon: Atom,
    hubHref: "/exams/engineering-entrance",
    accent: "#164A83",
    description: "JEE Main, JEE Advanced, BITSAT, VITEEE & State Engineering mock tests.",
  },
  {
    slug: "medical",
    label: "Medical (NEET)",
    shortLabel: "Medical (NEET)",
    icon: Stethoscope,
    hubHref: "/exams/medical-entrance",
    accent: "#E11D48",
    description: "NEET UG, AIIMS Nursing, JIPMER & AFMC NCERT-aligned mock tests.",
  },
  {
    slug: "upsc",
    label: "UPSC",
    shortLabel: "UPSC",
    icon: Landmark,
    hubHref: "/exams/upsc-civil-services",
    accent: "#0F766E",
    description: "UPSC CSE Prelims, Mains, CDS & CAPF structured test series.",
  },
  {
    slug: "ssc",
    label: "SSC",
    shortLabel: "SSC",
    icon: Building2,
    hubHref: "/exams/ssc-exams",
    accent: "#FF7014",
    description: "SSC CGL, CHSL, MTS & CPO mock tests on TCS iON interface.",
  },
  {
    slug: "banking",
    label: "Banking",
    shortLabel: "Banking",
    icon: Briefcase,
    hubHref: "/exams/banking",
    accent: "#4F46E5",
    description: "IBPS PO, SBI PO, IBPS Clerk & SBI Clerk Prelims + Mains mocks.",
  },
  {
    slug: "railways",
    label: "Railways",
    shortLabel: "Railways",
    icon: Train,
    hubHref: "/exams/railways",
    accent: "#0891B2",
    description: "RRB NTPC, Group D & ALP bilingual computer-based test series.",
  },
  {
    slug: "state-psc",
    label: "State PSC",
    shortLabel: "State PSC",
    icon: BookOpen,
    hubHref: "/exams/state-psc",
    accent: "#0D9488",
    description: "UPPSC, BPSC, RPSC RAS & MPSC Prelims and Mains packages.",
  },
  {
    slug: "police",
    label: "Police",
    shortLabel: "Police",
    icon: Shield,
    hubHref: "/exams/police",
    accent: "#DC2626",
    description: "State Police Constable, SI & Delhi Police mock tests.",
  },
  {
    slug: "law",
    label: "Law",
    shortLabel: "Law",
    icon: Scale,
    hubHref: "/exams/law",
    accent: "#475569",
    description: "CLAT UG, AILET & Law entrance passage-based practice mocks.",
  },
  {
    slug: "mba",
    label: "MBA",
    shortLabel: "MBA",
    icon: Presentation,
    hubHref: "/exams/mba",
    accent: "#0284C7",
    description: "CAT, XAT, NMAT & SNAP adaptive test series and percentile tools.",
  },
  {
    slug: "teaching",
    label: "Teaching",
    shortLabel: "Teaching",
    icon: GraduationCap,
    hubHref: "/exams/teaching",
    accent: "#059669",
    description: "CTET, KVS, DSSSB & State TET bilingual pedagogy mocks.",
  },
  {
    slug: "cuet",
    label: "CUET",
    shortLabel: "CUET",
    icon: Compass,
    hubHref: "/exams/cuet",
    accent: "#7C3AED",
    description: "CUET UG & PG NCERT domain tests and General Test simulations.",
  },
  {
    slug: "finance-accounting",
    label: "CPA / CMA / CIA / EA",
    shortLabel: "CPA / CMA / CIA / EA",
    icon: Calculator,
    hubHref: "/exams?category=finance-accounting",
    accent: "#0F766E",
    description: "US CPA, US CMA, CIA & IRS Enrolled Agent (EA) simulation test series.",
  },
];

export const CATEGORY_MAP = new Map(EXAM_CATEGORIES.map((c) => [c.slug, c]));

export interface MarketplaceFaqItem {
  q: string;
  a: string;
  linkLabel?: string;
  linkHref?: string;
}

/* Sourced directly from ExamBoost's /faq, /refund, /contact, and Footer pages */
export const MARKETPLACE_FAQS: MarketplaceFaqItem[] = [
  {
    q: "How can I purchase a test series?",
    a: "Click 'Buy Now' on any active test series card or inside its View Details panel. Sign in to your ExamBoost account if prompted, review your order summary, and complete payment securely via Razorpay using UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, or Wallets.",
  },
  {
    q: "How will I receive access after payment?",
    a: "Once Razorpay payment is verified on our servers, access to the purchased test series is granted immediately to your signed-in student account and appears in your Student Dashboard under My Test Series and My Purchases.",
  },
  {
    q: "How long is the package valid?",
    a: "Validity depends on the specific test series package shown on the product card and product details view. If a package does not specify a fixed expiry date in the catalog, please check your Student Dashboard or contact support@examboost.in before purchasing.",
  },
  {
    q: "Can I attempt tests on mobile?",
    a: "Yes. ExamBoost's web platform is responsive across Android and iOS smartphones, tablets, and desktops. Note that simultaneous logins on multiple devices are restricted to prevent account sharing.",
  },
  {
    q: "What happens if my payment fails?",
    a: "If a transaction fails at the gateway but the amount is deducted from your bank, payment gateways typically auto-reverse funds within 5–7 days. If it does not reverse, email billing@examboost.com with your Transaction ID within 48 hours and our billing team will escalate it.",
    linkLabel: "Read Refund & Payment Policy",
    linkHref: "/refund",
  },
  {
    q: "What is the refund policy?",
    a: "All test series are digital educational products and are non-refundable once activated or accessed (including starting a test or viewing solutions). Refunds are only considered within 48 hours of purchase for verified duplicate payments, failed deductions, or unprovisioned access.",
    linkLabel: "View Full Refund Policy",
    linkHref: "/refund",
  },
  {
    q: "How can I contact support?",
    a: "You can reach ExamBoost Student Support via email at support@examboost.in (or billing@examboost.com for payment queries), call our helpline at 1800-123-4567 / +91 89299 89312 (Mon–Sat, 9:00 AM to 8:00 PM), or send a message through our Contact page.",
    linkLabel: "Open Support Page",
    linkHref: "/contact",
  },
];
