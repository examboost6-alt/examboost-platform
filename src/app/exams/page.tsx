import React from 'react';
import ExamsClient from './ExamsClient';

export const metadata = {
    title: 'All Exams — Mock Tests for JEE, NEET, UPSC, SSC, Banking & More | ExamBoost',
    description:
        'Browse 12 exam categories and 50+ competitive exams. Real-pattern CBT mock tests, previous year papers and AI analytics for JEE, NEET, UPSC, SSC, Banking, Railways, State PSC and more.',
};

export default function ExamsListingPage() {
    return <ExamsClient />;
}
