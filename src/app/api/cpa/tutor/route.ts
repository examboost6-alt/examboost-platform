import { NextRequest, NextResponse } from "next/server";
import { CPA_VERIFIED_KNOWLEDGE_BASE } from "@/lib/cpaFeatures";

export const dynamic = "force-dynamic";

const ALLOWED_CPA_HINTS = [
  "cpa",
  "far",
  "aud",
  "reg",
  "bar",
  "isc",
  "tcp",
  "asc",
  "gaap",
  "gaas",
  "pcaob",
  "irc",
  "lease",
  "rou",
  "bond",
  "goodwill",
  "consolidation",
  "deferred tax",
  "dta",
  "dtl",
  "revenue",
  "cash flow",
  "eps",
  "gasb",
  "cecl",
  "audit",
  "opinion",
  "adverse",
  "disclaimer",
  "qualified",
  "coso",
  "sampling",
  "mus",
  "independence",
  "ssars",
  "ssae",
  "351",
  "357",
  "1031",
  "macrs",
  "s-corp",
  "partnership",
  "basis",
  "circular 230",
  "wacc",
  "break-even",
  "soc 1",
  "soc 2",
  "rto",
  "rpo",
  "rbac",
  "journal",
  "debit",
  "credit",
  "tbs",
  "blueprint",
  "depreciation",
  "inventory",
  "receivable",
  "equity",
  "dividend",
  "tax",
];

function isTopicWithinVerifiedCpaScope(question: string): boolean {
  const lower = question.toLowerCase();
  return ALLOWED_CPA_HINTS.some((kw) => lower.includes(kw));
}

function findBestVerifiedTopic(question: string) {
  const lower = question.toLowerCase();
  let best = CPA_VERIFIED_KNOWLEDGE_BASE[0];
  let bestScore = 0;

  for (const entry of CPA_VERIFIED_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) score += 2;
    }
    if (lower.includes(entry.section.toLowerCase())) score += 1;
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return bestScore > 0 ? best : null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const question = String(body?.question || "").trim();
    const section = String(body?.section || "ALL").trim();
    const askExample = Boolean(body?.askExample);

    if (!question || question.length < 3) {
      return NextResponse.json(
        { success: false, error: "Please enter a US CPA concept question." },
        { status: 400 }
      );
    }

    if (!isTopicWithinVerifiedCpaScope(question)) {
      return NextResponse.json({
        success: true,
        verifiedScopeOnly: true,
        source: "guardrail",
        answer: {
          title: "Restricted to Verified ExamBoost US CPA Course Content",
          section: "AICPA Blueprint Guardrail",
          steps: [
            "ExamBoost CPA AI Tutor only answers questions grounded in our verified US CPA Blueprint modules: FAR (ASC 606, ASC 842, ASC 835 Bonds, ASC 805 Consolidations, ASC 740 Taxes, GASB, CECL), AUD (AU-C 705, COSO, MUS Sampling, Independence), REG (IRC §351/§357(c), §1031, Entity Basis, Circular 230), and Disciplines (BAR WACC/GASB, ISC SOC/RTO-RPO, TCP Tax Planning).",
            "Try asking about a specific standard or rule — for example: 'Explain ASC 842 ROU Asset with an example' or 'Difference between Adverse and Disclaimer opinion under AU-C 705'.",
          ],
          example: null,
          trap: null,
        },
      });
    }

    const matchedEntry = findBestVerifiedTopic(question);
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      const verifiedContext = CPA_VERIFIED_KNOWLEDGE_BASE.map(
        (k) =>
          `[${k.section}] ${k.title}\nRule: ${k.explanation}\nExample: ${k.example}\nTrap: ${k.trap}`
      ).join("\n\n");

      const prompt = `You are the ExamBoost US CPA AI Tutor.
STRICT GUARDRAIL: Answer ONLY using verified AICPA US CPA Evolution course concepts (FAR, AUD, REG, BAR, ISC, TCP) grounded in the verified ExamBoost course notes below. Do NOT invent unverified external citations or answer off-topic queries.
Student section focus: ${section}
Student question: ${question}
Include a concrete numerical/scenario example: ${askExample ? "YES" : "If helpful"}

Verified ExamBoost Course Notes:
${verifiedContext}

Return ONLY valid JSON with this exact shape:
{
  "title": "short authoritative topic heading",
  "section": "FAR | AUD | REG | BAR | ISC | TCP",
  "steps": ["Step 1 ...", "Step 2 ...", "Step 3 ..."],
  "example": "concise worked numerical or audit/tax scenario",
  "trap": "common CPA exam trap to avoid"
}`;

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" },
          }),
        }
      );

      if (geminiRes.ok) {
        const data = await geminiRes.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText);
          if (parsed?.title && Array.isArray(parsed?.steps)) {
            return NextResponse.json({
              success: true,
              verifiedScopeOnly: true,
              source: "gemini-verified",
              answer: {
                title: String(parsed.title),
                section: String(parsed.section || section),
                steps: parsed.steps.map(String),
                example: parsed.example ? String(parsed.example) : null,
                trap: parsed.trap ? String(parsed.trap) : null,
              },
            });
          }
        }
      }
    }

    const fallback = matchedEntry || CPA_VERIFIED_KNOWLEDGE_BASE[0];
    return NextResponse.json({
      success: true,
      verifiedScopeOnly: true,
      source: "verified-course-bank",
      answer: {
        title: fallback.title,
        section: fallback.section,
        steps: [
          `Step 1 — Core Authoritative Rule: ${fallback.explanation}`,
          `Step 2 — Exam Application: Map the facts in your question directly against ${fallback.title} before selecting an option or computing TBS figures.`,
          ...(askExample ? [`Step 3 — Worked Example: ${fallback.example}`] : []),
        ],
        example: fallback.example,
        trap: fallback.trap,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || "CPA AI Tutor request failed." },
      { status: 500 }
    );
  }
}
