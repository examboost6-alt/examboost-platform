import { NextRequest, NextResponse } from 'next/server';

export interface GeneratedQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  subject: string;
  chapter: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
}

const CPA_FALLBACK_BANK: Record<string, Array<Omit<GeneratedQuestion, 'id' | 'subject' | 'chapter'>>> = {
  FAR: [
    {
      question: 'Under ASC 606, when should an entity recognize revenue from a contract with a customer?',
      options: [
        'When cash is collected from the customer',
        'When the entity satisfies a performance obligation by transferring control of a promised good or service',
        'When the contract is signed by both parties',
        'At the end of the fiscal year regardless of delivery',
      ],
      correctAnswer: 1,
      explanation: 'ASC 606 requires revenue to be recognized when (or as) the entity satisfies a performance obligation by transferring control of a promised good or service to a customer.',
      difficulty: 'Easy',
    },
    {
      question: 'Under ASC 842, how does a lessee classify a lease that transfers ownership of the underlying asset to the lessee by the end of the lease term?',
      options: ['Operating lease', 'Finance lease', 'Short-term lease', 'Sales-type lease'],
      correctAnswer: 1,
      explanation: 'Under ASC 842, if a lease transfers ownership of the underlying asset to the lessee by the end of the lease term, the lessee must classify it as a finance lease.',
      difficulty: 'Moderate',
    },
    {
      question: 'In consolidated financial statements, how should unrealized profit in ending inventory resulting from an intercompany sale be treated?',
      options: [
        'Recognized immediately in consolidated net income',
        'Eliminated in full against consolidated cost of goods sold and ending inventory',
        'Deferred only to the extent of noncontrolling interest',
        'Recorded as other comprehensive income',
      ],
      correctAnswer: 1,
      explanation: 'Intercompany profits in ending inventory must be eliminated 100% in consolidation so inventory is stated at cost to the consolidated entity.',
      difficulty: 'Moderate',
    },
    {
      question: 'Under GASB standards, which measurement focus and basis of accounting are used by governmental funds?',
      options: [
        'Economic resources measurement focus and accrual basis',
        'Current financial resources measurement focus and modified accrual basis',
        'Economic resources measurement focus and cash basis',
        'Current financial resources measurement focus and full accrual basis',
      ],
      correctAnswer: 1,
      explanation: 'Governmental funds use the current financial resources measurement focus and the modified accrual basis of accounting.',
      difficulty: 'Hard',
    },
  ],
  AUD: [
    {
      question: 'Which component of the COSO Internal Control framework involves establishing the tone at the top and ethical values?',
      options: ['Risk Assessment', 'Control Environment', 'Monitoring Activities', 'Information and Communication'],
      correctAnswer: 1,
      explanation: 'The Control Environment sets the tone of an organization, influencing the control consciousness of its people and establishing integrity and ethical values.',
      difficulty: 'Easy',
    },
    {
      question: 'When inherent risk and control risk are assessed as high, what should the auditor do with detection risk?',
      options: [
        'Increase detection risk to reduce substantive testing',
        'Decrease detection risk by performing more effective substantive procedures',
        'Eliminate substantive testing entirely',
        'Keep detection risk unchanged',
      ],
      correctAnswer: 1,
      explanation: 'Audit Risk = IR × CR × DR. When IR and CR are high, the auditor must accept a lower detection risk (DR) by increasing the nature, timing, and extent of substantive tests.',
      difficulty: 'Moderate',
    },
    {
      question: 'Which type of engagement provides limited (negative) assurance on financial statements?',
      options: ['Audit', 'Review', 'Compilation', 'Preparation'],
      correctAnswer: 1,
      explanation: 'A review engagement under SSARS provides limited assurance (negative assurance) that no material modifications are needed.',
      difficulty: 'Easy',
    },
  ],
  REG: [
    {
      question: 'For a C-Corporation, what is the maximum charitable contribution deduction allowed in a tax year?',
      options: ['10% of taxable income before certain deductions', '25% of taxable income', '50% of AGI', 'Unlimited'],
      correctAnswer: 0,
      explanation: 'A C-Corporation is generally limited to deducting charitable contributions up to 10% of its taxable income computed before the charitable deduction, DRD, and carrybacks.',
      difficulty: 'Moderate',
    },
    {
      question: 'Under Section 1031 like-kind exchange rules, which type of property qualifies for tax-deferred treatment?',
      options: [
        'Inventory held for resale',
        'Real property held for productive use in a trade or business or for investment',
        'Publicly traded stocks and bonds',
        'Personal-use residence',
      ],
      correctAnswer: 1,
      explanation: 'Post-TCJA, Section 1031 like-kind exchange deferral applies exclusively to real property held for business or investment use.',
      difficulty: 'Easy',
    },
  ],
  'BAR / ISC / TCP': [
    {
      question: 'Which SOC report is designed for general use and reports on controls at a service organization relevant to security, availability, processing integrity, confidentiality, or privacy?',
      options: ['SOC 1 Type 1', 'SOC 2', 'SOC 3', 'SOC for Supply Chain'],
      correctAnswer: 2,
      explanation: 'SOC 3 is a general-use report on the Trust Services Criteria (security, availability, processing integrity, confidentiality, privacy) without restricted distribution.',
      difficulty: 'Moderate',
    },
    {
      question: 'In financial analysis, what does a declining Days Sales Outstanding (DSO) generally indicate?',
      options: [
        'Slower collection of accounts receivable',
        'Faster collection of accounts receivable and improved cash conversion',
        'Increasing inventory obsolescence',
        'Higher debt-to-equity ratio',
      ],
      correctAnswer: 1,
      explanation: 'A lower DSO means the company is collecting its receivables more quickly, improving liquidity and cash flow.',
      difficulty: 'Easy',
    },
  ],
};

function buildFallbackQuestions(
  examType: string,
  subject: string,
  chapters: string[],
  difficulty: string,
  count: number
): GeneratedQuestion[] {
  const pool = CPA_FALLBACK_BANK[subject] || CPA_FALLBACK_BANK['FAR'];
  const results: GeneratedQuestion[] = [];
  const targetDiff = difficulty === 'Mixed' ? null : (difficulty.replace('Focus on ', '') as 'Easy' | 'Moderate' | 'Hard');

  for (let i = 0; i < count; i++) {
    const base = pool[i % pool.length];
    const chapter = chapters[i % chapters.length] || subject;
    const diff = targetDiff || base.difficulty;
    const variantSuffix = i >= pool.length ? ` (Scenario ${Math.floor(i / pool.length) + 1})` : '';
    results.push({
      id: `ai-${Date.now()}-${i}`,
      question: `[${chapter}] ${base.question}${variantSuffix}`,
      options: [...base.options],
      correctAnswer: base.correctAnswer,
      explanation: base.explanation,
      subject,
      chapter,
      difficulty: diff,
    });
  }
  return results;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      examType = 'US CPA',
      subject = 'FAR',
      chapters = [],
      difficulty = 'Mixed',
      questionCount = 15,
    } = body;

    const count = Math.min(Math.max(Number(questionCount) || 15, 5), 60);
    const chapterList: string[] = Array.isArray(chapters) && chapters.length > 0 ? chapters : [subject];

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      const prompt = `Generate ${count} high-quality, non-repeating multiple-choice questions for ${examType} (${subject}).
Chapters to cover: ${chapterList.join(', ')}.
Difficulty: ${difficulty}.
Return ONLY a JSON array where each item has:
- "question": string
- "options": array of 4 strings
- "correctAnswer": integer 0-3
- "explanation": concise 1-2 sentence explanation
- "chapter": one of the provided chapters
- "difficulty": "Easy" | "Moderate" | "Hard"`;

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );

      if (geminiRes.ok) {
        const data = await geminiRes.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const formatted: GeneratedQuestion[] = parsed.slice(0, count).map((q: any, idx: number) => ({
              id: `ai-live-${Date.now()}-${idx}`,
              question: String(q.question || ''),
              options: Array.isArray(q.options) && q.options.length === 4 ? q.options.map(String) : ['Option A', 'Option B', 'Option C', 'Option D'],
              correctAnswer: typeof q.correctAnswer === 'number' ? q.correctAnswer : 0,
              explanation: String(q.explanation || 'Refer to official exam blueprint.'),
              subject,
              chapter: String(q.chapter || chapterList[idx % chapterList.length]),
              difficulty: ['Easy', 'Moderate', 'Hard'].includes(q.difficulty) ? q.difficulty : 'Moderate',
            }));
            return NextResponse.json({ source: 'gemini', questions: formatted });
          }
        }
      }
    }

    const fallback = buildFallbackQuestions(examType, subject, chapterList, difficulty, count);
    return NextResponse.json({ source: 'blueprint-engine', questions: fallback });
  } catch (error) {
    console.error('AI Generate Questions error:', error);
    return NextResponse.json({ error: 'Failed to generate questions' }, { status: 500 });
  }
}
