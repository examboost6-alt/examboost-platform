import { NextResponse } from "next/server";
import {
  authenticateStudentRequest,
  extractWorkspaceMeta,
  loadStudentEntitlementsFromDb,
} from "@/lib/studentWorkspaceStore";
import { buildLiveCpaDashboardData } from "@/app/dashboard/liveWorkspaceAdapter";
import {
  buildMockComparison,
  categorizeCpaMistake,
  computeBlueprintHeatmap,
  computeCpaReadinessSummary,
  type CpaDisciplineChoice,
} from "@/lib/cpaFeatures";

export const dynamic = "force-dynamic";

async function loadPdfDocumentClass(): Promise<any> {
  const mod: any = await import("pdfkit");
  return mod?.default || mod;
}

function asciiSafe(input: string): string {
  return String(input || "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function pdfEsc(str: string): string {
  return asciiSafe(str)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function buildFallbackReportPdf(lines: string[]): Buffer {
  const safeLines = lines.slice(0, 48);
  const ops: string[] = [
    "0.078 0.169 0.314 rg",
    "0 760 595 82 re f",
    "1 0.439 0.078 rg",
    "0 755 595 5 re f",
    "BT /F2 17 Tf 1 1 1 rg 42 798 Td (EXAMBOOST US CPA PROGRESS REPORT) Tj ET",
    "BT /F1 9.5 Tf 0.118 0.161 0.231 rg 42 726 Td 14 TL",
  ];
  for (const line of safeLines) {
    ops.push(`(${pdfEsc(line.slice(0, 92))}) Tj T*`);
  }
  ops.push("ET");
  const stream = ops.join("\n");
  const objs = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  ];
  let body = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const o of objs) {
    offsets.push(Buffer.byteLength(body, "utf8"));
    body += o;
  }
  const xref = Buffer.byteLength(body, "utf8");
  body += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objs.length; i++) {
    body += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  body += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(body, "utf8");
}

export async function GET(req: Request) {
  const auth = await authenticateStudentRequest(req);
  if (!auth.ok) {
    return NextResponse.json(
      { success: false, error: auth.error },
      { status: auth.status }
    );
  }

  try {
    const { packages, workspaces } = await loadStudentEntitlementsFromDb(
      auth.supabase,
      auth.user.id
    );
    const meta = extractWorkspaceMeta(auth.user) as any;
    const cpaState = meta.cpaState || {};
    const discipline: CpaDisciplineChoice =
      cpaState.selectedDiscipline === "ISC" || cpaState.selectedDiscipline === "TCP"
        ? cpaState.selectedDiscipline
        : "BAR";

    const liveCpa = buildLiveCpaDashboardData({
      packages,
      workspaces,
      testAttempts: meta.testAttempts || [],
      bookmarks: meta.bookmarks || [],
      inProgressTests: meta.inProgressTests || {},
    });

    const examData =
      liveCpa ||
      (await import("@/app/dashboard/liveWorkspaceAdapter")).DEFAULT_CPA_EXAM_DATA;

    const readiness = computeCpaReadinessSummary(
      examData,
      discipline,
      cpaState.diagnosticResult || null
    );
    const heatmap = computeBlueprintHeatmap(examData, discipline);
    const mockHistory = buildMockComparison(meta.testAttempts || []);

    const studentName = asciiSafe(
      auth.user.user_metadata?.full_name ||
        auth.user.email?.split("@")[0] ||
        "Candidate"
    );
    const studentEmail = asciiSafe(auth.user.email || "");
    const generatedDate = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    let pdfBuffer: Buffer;
    try {
      const PDFDocument = await loadPdfDocumentClass();
      pdfBuffer = await new Promise<Buffer>((resolve, reject) => {
        const doc = new PDFDocument({ size: "A4", margin: 40 });
        const chunks: Buffer[] = [];
        doc.on("data", (c: Buffer) => chunks.push(c));
        doc.on("end", () => resolve(Buffer.concat(chunks)));
        doc.on("error", reject);

        // Header banner
        doc.rect(0, 0, 595, 86).fill("#142B50");
        doc.rect(0, 86, 595, 5).fill("#FF7014");
        doc
          .fillColor("#FFFFFF")
          .font("Helvetica-Bold")
          .fontSize(18)
          .text("EXAMBOOST — US CPA PROGRESS REPORT", 40, 26);
        doc
          .fillColor("#BAE6FD")
          .font("Helvetica")
          .fontSize(9.5)
          .text(
            `Candidate: ${studentName} (${studentEmail})  |  Discipline: ${discipline}  |  Generated: ${generatedDate}`,
            40,
            52
          );

        let y = 108;

        // Overall Readiness Summary Box
        doc.rect(40, y, 515, 54).fillAndStroke("#EDF7FD", "#CBD5E1");
        doc
          .fillColor("#142B50")
          .font("Helvetica-Bold")
          .fontSize(11)
          .text(
            `Overall CPA Readiness: ${readiness.overallReadiness}%   |   Projected Scaled Score: ${readiness.projectedScaledScore} / 99 (Target: 75)`,
            52,
            y + 12
          );
        doc
          .fillColor("#164A83")
          .font("Helvetica")
          .fontSize(9.5)
          .text(readiness.passProbabilityLabel, 52, y + 31);
        y += 72;

        // Section-wise Scores
        doc
          .fillColor("#142B50")
          .font("Helvetica-Bold")
          .fontSize(11)
          .text("1. Section-Wise Readiness & Progress", 40, y);
        y += 18;
        for (const sec of readiness.sections) {
          doc
            .fillColor("#1E293B")
            .font("Helvetica-Bold")
            .fontSize(9.5)
            .text(
              `${sec.section} (${asciiSafe(sec.label)})`,
              48,
              y
            );
          doc
            .fillColor("#164A83")
            .font("Helvetica")
            .fontSize(9)
            .text(
              `Readiness: ${sec.readinessScore}%  |  Projected: ${sec.projectedScaled}/99  |  Mocks Done: ${sec.assessmentsDone}/${sec.targetAssessments}  |  ${sec.status}`,
              310,
              y,
              { width: 245, align: "right" }
            );
          y += 18;
        }

        y += 10;
        doc
          .fillColor("#142B50")
          .font("Helvetica-Bold")
          .fontSize(11)
          .text("2. AICPA Blueprint Topic Coverage (Heatmap)", 40, y);
        y += 18;

        for (const h of heatmap.slice(0, 12)) {
          if (y > 740) break;
          const badge =
            h.status === "green"
              ? "GREEN (>=75%)"
              : h.status === "yellow"
                ? "YELLOW (55-74%)"
                : h.status === "red"
                  ? "RED (<55%)"
                  : "UNTESTED";
          doc
            .fillColor("#334155")
            .font("Helvetica")
            .fontSize(8.8)
            .text(`[${h.section}] ${asciiSafe(h.topic)} (${h.weightPct})`, 48, y);
          doc
            .fillColor(
              h.status === "green"
                ? "#047857"
                : h.status === "red"
                  ? "#BE123C"
                  : "#B45309"
            )
            .font("Helvetica-Bold")
            .fontSize(8.5)
            .text(
              h.accuracy !== null ? `${h.accuracy}% — ${badge}` : badge,
              370,
              y,
              { width: 185, align: "right" }
            );
          y += 15;
        }

        y += 10;
        if (y < 690) {
          doc
            .fillColor("#142B50")
            .font("Helvetica-Bold")
            .fontSize(11)
            .text("3. Mock History & Mistake Breakdown", 40, y);
          y += 16;

          if (mockHistory.length === 0) {
            doc
              .fillColor("#64748B")
              .font("Helvetica")
              .fontSize(9)
              .text("No full CPA mock attempts recorded yet. Start Test 01 or the Free Readiness Diagnostic.", 48, y);
            y += 16;
          } else {
            for (const m of mockHistory.slice(-5)) {
              if (y > 730) break;
              doc
                .fillColor("#1E293B")
                .font("Helvetica")
                .fontSize(8.8)
                .text(
                  `${asciiSafe(m.testTitle)} — Score: ${m.score}/99 | Acc: ${m.accuracy}% | Time: ${m.timeTakenMinutes}m | Unanswered: ${m.unattempted}`,
                  48,
                  y
                );
              y += 14;
            }
          }

          y += 8;
          const mistakes = examData.mistakes.slice(0, 4);
          if (mistakes.length > 0 && y < 740) {
            doc
              .fillColor("#142B50")
              .font("Helvetica-Bold")
              .fontSize(10)
              .text("Top Mistake Categories & Next Actions:", 40, y);
            y += 15;
            for (const mk of mistakes) {
              if (y > 760) break;
              const cat = categorizeCpaMistake(mk.question, mk.topic, "MCQ", mk.studentAnswer);
              doc
                .fillColor("#9A3412")
                .font("Helvetica")
                .fontSize(8.5)
                .text(`- [${cat}] ${asciiSafe(mk.subject)}: ${asciiSafe(mk.topic)}`, 48, y);
              y += 13;
            }
          }
        }

        doc
          .fillColor("#64748B")
          .font("Helvetica")
          .fontSize(8)
          .text(
            "ExamBoost Online Exams (www.examboost.in) — Practice Progress Report. Not an official AICPA/NASBA score notice.",
            40,
            795,
            { align: "center", width: 515 }
          );

        doc.end();
      });
    } catch {
      const lines = [
        `Candidate: ${studentName} (${studentEmail})`,
        `Discipline: ${discipline} | Generated: ${generatedDate}`,
        `Overall Readiness: ${readiness.overallReadiness}% | Projected Score: ${readiness.projectedScaledScore}/99`,
        "",
        "Section Scores:",
        ...readiness.sections.map(
          (s) =>
            `- ${s.section}: ${s.readinessScore}% readiness (Projected ${s.projectedScaled}/99, ${s.assessmentsDone}/${s.targetAssessments} mocks)`
        ),
        "",
        "Recommended Focus Areas:",
        ...(readiness.weakAreas.length > 0
          ? readiness.weakAreas
              .slice(0, 6)
              .map((w) => `- [${w.section}] ${w.topic}: ${w.accuracy ?? 0}%`)
          : ["- Complete diagnostic assessment & Mock 01 to populate weak topics."]),
      ];
      pdfBuffer = buildFallbackReportPdf(lines);
    }

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="ExamBoost-CPA-Progress-Report.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || "Failed to generate CPA PDF report." },
      { status: 500 }
    );
  }
}
