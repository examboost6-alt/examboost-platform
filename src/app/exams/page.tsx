import React from 'react';
import ExamsClient from './ExamsClient';
import { fetchLiveTestSeriesCatalog } from '@/lib/testSeriesCatalog';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
    title: 'All Exams & Test Series Marketplace — JEE, NEET, UPSC, SSC, Banking & More | ExamBoost',
    description:
        'Explore and purchase official ExamBoost test series across JEE, NEET, UPSC, SSC, Banking, Railways, State PSC, Police, Law, MBA, Teaching and CUET.',
};

export default async function ExamsListingPage() {
    let initialCatalog = null;
    let initialError: string | null = null;

    try {
        initialCatalog = await fetchLiveTestSeriesCatalog();
    } catch (err: any) {
        initialError = err?.message || 'Unable to fetch test series catalog.';
    }

    return <ExamsClient initialCatalog={initialCatalog} initialError={initialError} />;
}
