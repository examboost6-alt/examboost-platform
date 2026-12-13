'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookText,
  CheckCircle2,
  ExternalLink,
  Mail,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LEGAL_ENTITY_INFO, type LegalSection } from '@/lib/legalDocuments';

interface HighlightPill {
  title: string;
  desc: string;
}

interface LegalDocumentPageProps {
  kind: 'terms' | 'privacy';
  badgeLabel: string;
  titleLine1: string;
  titleAccent: string;
  subtitle: string;
  sections: LegalSection[];
  highlights: HighlightPill[];
}

export default function LegalDocumentPage({
  kind,
  badgeLabel,
  titleLine1,
  titleAccent,
  subtitle,
  sections,
  highlights,
}: LegalDocumentPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sections;
    return sections.filter((sec) => {
      if (sec.title.toLowerCase().includes(q)) return true;
      if (sec.intro?.some((p) => p.toLowerCase().includes(q))) return true;
      if (sec.bullets?.some((b) => b.toLowerCase().includes(q))) return true;
      if (
        sec.subsections?.some(
          (sub) =>
            sub.heading?.toLowerCase().includes(q) ||
            sub.paragraphs?.some((p) => p.toLowerCase().includes(q)) ||
            sub.bullets?.some((b) => b.toLowerCase().includes(q))
        )
      ) {
        return true;
      }
      return false;
    });
  }, [sections, searchQuery]);

  const Icon = kind === 'terms' ? BookText : ShieldCheck;

  return (
    <div className="min-h-screen w-full bg-[#F4F8FD] dark:bg-[#020617] pt-20 md:pt-24 pb-20 font-sans">
      {/* Deep Navy Hero */}
      <section className="relative overflow-hidden bg-[#142B50] text-white border-b-4 border-[#FF7014]">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 20%, rgba(56, 189, 248, 0.35), transparent 45%), radial-gradient(circle at 85% 75%, rgba(255, 112, 20, 0.25), transparent 45%)',
          }}
        />
        <div className="relative container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-white/10 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-200 mb-5">
                <Icon className="h-3.5 w-3.5 text-[#FF7014]" />
                <span>{badgeLabel}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                {titleLine1}{' '}
                <span className="text-[#FF7014]">{titleAccent}</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg font-medium text-sky-100/90 leading-relaxed max-w-2xl">
                {subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-bold text-sky-100">
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5">
                  Effective Date: {LEGAL_ENTITY_INFO.effectiveDate}
                </span>
                <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5">
                  Last Updated: {LEGAL_ENTITY_INFO.lastUpdated}
                </span>
                <span className="rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-emerald-200">
                  {sections.length} Sections Covered
                </span>
              </div>
            </div>

            {/* Companion Policy Links */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              <Link
                href={kind === 'terms' ? '/privacy-policy' : '/terms'}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-[#142B50] shadow-sm hover:bg-sky-50 transition-colors"
              >
                <span>
                  {kind === 'terms'
                    ? 'Read Privacy Policy'
                    : 'Read Terms & Conditions'}
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#FF7014]" />
              </Link>
              <Link
                href="/refund"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-white/20 transition-colors"
              >
                <span>Refund &amp; Cancellation Policy</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Highlight Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm p-4"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-200 mb-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FF7014] shrink-0" />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-sky-50/90 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-10 lg:py-14">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Sidebar */}
          <aside className="lg:w-80 shrink-0">
            <div className="lg:sticky lg:top-28 space-y-5">
              {/* Filter Search */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 shadow-sm">
                <label
                  htmlFor="legal-search"
                  className="block text-[11px] font-extrabold uppercase tracking-wider text-[#164A83] dark:text-sky-300 mb-2"
                >
                  Search Clauses
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="legal-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. refund, AI, DPDP, grievance..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 pl-9 pr-3 py-2 text-xs font-medium text-[#142B50] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#164A83]"
                  />
                </div>
              </div>

              {/* Scrollable Table of Contents */}
              <div className="hidden lg:block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-4 shadow-sm">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#142B50] dark:text-white mb-3 px-2">
                  Table of Contents ({sections.length})
                </h2>
                <nav className="max-h-[420px] overflow-y-auto pr-1 space-y-0.5">
                  {sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="block rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-[#EDF7FD] dark:hover:bg-slate-800 hover:text-[#142B50] dark:hover:text-white transition-colors"
                    >
                      <span className="font-extrabold text-[#FF7014] mr-1.5">
                        {sec.number}.
                      </span>
                      {sec.title}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Official Entity & Support Card */}
              <div className="rounded-2xl border border-[#164A83]/20 dark:border-sky-400/20 bg-[#EDF7FD] dark:bg-[#0F172A] p-5 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#142B50] dark:text-sky-300">
                  <Sparkles className="h-4 w-4 text-[#FF7014]" />
                  <span>Grievance &amp; Support Desk</span>
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>{LEGAL_ENTITY_INFO.grievanceOfficerName}</strong>
                  <br />
                  {LEGAL_ENTITY_INFO.operatedBy}
                </p>
                <div className="space-y-1.5 pt-1 text-xs font-bold text-[#142B50] dark:text-white">
                  <a
                    href={`mailto:${LEGAL_ENTITY_INFO.supportEmail}`}
                    className="flex items-center gap-2 hover:text-[#FF7014] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#164A83] dark:text-sky-400 shrink-0" />
                    <span>{LEGAL_ENTITY_INFO.supportEmail}</span>
                  </a>
                  <a
                    href={`tel:${LEGAL_ENTITY_INFO.phone}`}
                    className="flex items-center gap-2 hover:text-[#FF7014] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#164A83] dark:text-sky-400 shrink-0" />
                    <span>{LEGAL_ENTITY_INFO.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Document Body */}
          <div className="flex-1 min-w-0 space-y-5">
            {/* Document Metadata Header Box */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-5 sm:p-6 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    Website &amp; Platform
                  </span>
                  <span className="font-bold text-[#142B50] dark:text-white">
                    {LEGAL_ENTITY_INFO.websiteUrl}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    Operated By
                  </span>
                  <span className="font-bold text-[#142B50] dark:text-white">
                    {LEGAL_ENTITY_INFO.operatedBy}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    Official Email &amp; Grievance Desk
                  </span>
                  <a
                    href={`mailto:${LEGAL_ENTITY_INFO.supportEmail}`}
                    className="font-bold text-[#164A83] dark:text-sky-300 hover:underline"
                  >
                    {LEGAL_ENTITY_INFO.supportEmail}
                  </a>
                </div>
                <div>
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    Telephone Helpline
                  </span>
                  <span className="font-bold text-[#142B50] dark:text-white">
                    {LEGAL_ENTITY_INFO.phone}
                  </span>
                </div>
              </div>
            </div>

            {filteredSections.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-10 text-center">
                <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                  No sections matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-3 text-xs font-extrabold text-[#FF7014] hover:underline cursor-pointer"
                >
                  Clear search filter
                </button>
              </div>
            ) : (
              filteredSections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] p-6 sm:p-8 shadow-sm"
                >
                  <div className="flex items-start gap-3 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <span className="inline-flex h-7 min-w-[28px] px-2 items-center justify-center rounded-lg bg-[#EDF7FD] dark:bg-[#164A83]/30 text-xs font-black text-[#142B50] dark:text-sky-300 shrink-0">
                      {sec.number}
                    </span>
                    <h2 className="text-base sm:text-lg font-black tracking-tight text-[#142B50] dark:text-white">
                      {sec.title}
                    </h2>
                  </div>

                  <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {sec.intro?.map((para, i) => (
                      <p key={i} className="font-medium">
                        {para}
                      </p>
                    ))}

                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="space-y-2">
                        {sec.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#FF7014] shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.subsections?.map((sub, sIdx) => (
                      <div key={sIdx} className="pt-2 space-y-2">
                        {sub.heading && (
                          <h3 className="text-sm font-extrabold text-[#164A83] dark:text-sky-300">
                            {sub.heading}
                          </h3>
                        )}
                        {sub.paragraphs?.map((p, pIdx) => (
                          <p key={pIdx} className="font-medium">
                            {p}
                          </p>
                        ))}
                        {sub.bullets && sub.bullets.length > 0 && (
                          <ul className="space-y-1.5 pl-1">
                            {sub.bullets.map((b, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#164A83] dark:bg-sky-400 shrink-0" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              ))
            )}

            <div className="rounded-2xl bg-[#142B50] p-6 sm:p-8 text-white text-center space-y-2">
              <p className="text-sm font-extrabold tracking-wide">
                {LEGAL_ENTITY_INFO.tagline}
              </p>
              <p className="text-xs text-sky-200">
                Questions about this policy? Write to{' '}
                <a
                  href={`mailto:${LEGAL_ENTITY_INFO.supportEmail}`}
                  className="font-bold text-[#FF7014] underline"
                >
                  {LEGAL_ENTITY_INFO.supportEmail}
                </a>{' '}
                or call {LEGAL_ENTITY_INFO.phone}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
