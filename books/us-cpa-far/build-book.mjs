import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { BOOK_CONFIG } from "./book.config.mjs";
import { renderFrontmatter } from "./frontmatter.mjs";
import { renderAppendix } from "./appendix.mjs";
import { ch01 } from "./chapters/ch01.mjs";
import { ch02 } from "./chapters/ch02.mjs";
import { ch03 } from "./chapters/ch03.mjs";
import { ch04 } from "./chapters/ch04.mjs";
import { ch05 } from "./chapters/ch05.mjs";
import { ch06 } from "./chapters/ch06.mjs";
import { ch07 } from "./chapters/ch07.mjs";
import { ch08 } from "./chapters/ch08.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);

function toDataUri(filePath, mime) {
  if (!fs.existsSync(filePath)) return "";
  const b64 = fs.readFileSync(filePath).toString("base64");
  return `data:${mime};base64,${b64}`;
}

function renderChapter(ch) {
  const objectivesHtml = ch.objectives
    .map((o) => `<li>${o}</li>`)
    .join("");

  const mcqsHtml = ch.mcqs
    .map(
      (q) => `
      <div class="q-card">
        <div class="q-header">
          <span>Question ${ch.num}.${q.id}</span>
          <span>${q.topic}</span>
        </div>
        <div class="q-stem">${q.stem}</div>
        <div class="q-options">
          ${q.options.map((opt) => `<div>${opt}</div>`).join("")}
        </div>
      </div>
    `
    )
    .join("");

  const solutionsHtml = ch.mcqs
    .map(
      (q) => `
      <div class="solution-block">
        <strong>Q${ch.num}.${q.id} (${q.correct}):</strong> ${q.solution}
      </div>
    `
    )
    .join("");

  const tbsSolutionsHtml = ch.tbs.solution
    .map((line) => `<div style="margin-bottom:3pt;">${line}</div>`)
    .join("");

  return `
    <article id="chapter-${ch.num}" class="page-break">
      <div class="chapter-header">
        <div class="chapter-meta-row">
          <span class="chapter-badge">CHAPTER ${ch.num}  •  ${ch.area}</span>
          <span class="chapter-weight">Blueprint Weight: ${ch.weight}</span>
        </div>
        <h1 class="chapter-title">${ch.title}</h1>
        <p class="chapter-subtitle">${ch.subtitle}</p>
      </div>

      <div class="objectives-box">
        <div class="objectives-title">AICPA Learning Objectives</div>
        <ul>${objectivesHtml}</ul>
      </div>

      ${ch.bodyHtml}

      <div class="practice-banner">
        Chapter ${ch.num} Exam Practice: Multiple-Choice &amp; Task-Based Simulation
      </div>

      ${mcqsHtml}

      <div class="tbs-card">
        <span class="tbs-tag">Task-Based Simulation</span>
        <div style="font-weight:800;font-size:10pt;color:#142B50;margin-bottom:4pt;">
          ${ch.tbs.title}
        </div>
        <div style="font-size:9pt;line-height:1.5;color:#1E293B;white-space:pre-line;">${ch.tbs.prompt}</div>
      </div>

      <h3 class="sub-head">Chapter ${ch.num} Step-by-Step Solutions &amp; Authoritative Keys</h3>
      ${solutionsHtml}
      <div class="solution-block" style="border-left-color:#164A83;background:#EDF7FD;">
        <strong style="color:#142B50;">${ch.tbs.title} — Solution:</strong>
        <div style="margin-top:4pt;">${tbsSolutionsHtml}</div>
      </div>
    </article>
  `;
}

async function buildBook() {
  const chapters = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08];
  const cssPath = path.join(__dirname, "styles", "book.css");
  const cssContent = fs.readFileSync(cssPath, "utf8");

  const coverDataUri = toDataUri(
    path.join(__dirname, "assets", "cover-art.jpg"),
    "image/jpeg"
  );
  const whiteLogoDataUri = toDataUri(
    path.join(__dirname, "assets", "logo-white.png"),
    "image/png"
  );

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${BOOK_CONFIG.title}</title>
  <style>${cssContent}</style>
</head>
<body>
  ${renderFrontmatter(chapters, coverDataUri, whiteLogoDataUri)}
  ${chapters.map(renderChapter).join("\n")}
  ${renderAppendix(chapters)}
</body>
</html>`;

  const outDir = path.join(__dirname, "output");
  fs.mkdirSync(outDir, { recursive: true });

  const htmlOutPath = path.join(outDir, "ExamBoost-US-CPA-FAR-Book.html");
  const pdfOutPath = path.join(
    outDir,
    "ExamBoost-US-CPA-FAR-Core-Textbook-2027.pdf"
  );

  fs.writeFileSync(htmlOutPath, html, "utf8");
  console.log("Wrote HTML manuscript:", htmlOutPath);

  const puppeteer = require(
    path.join("D:", "examboost", "node_modules", "puppeteer")
  );
  const chromePaths = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  const executablePath = chromePaths.find((p) => fs.existsSync(p));
  if (!executablePath) {
    throw new Error("No Chrome or Edge executable found for PDF compilation.");
  }

  const browser = await puppeteer.launch({
    executablePath,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    await page.pdf({
      path: pdfOutPath,
      format: "Letter",
      printBackground: true,
      preferCSSPageSize: true,
    });
  } finally {
    await browser.close();
  }

  const stats = fs.statSync(pdfOutPath);
  console.log(
    `Compiled PDF successfully: ${pdfOutPath} (${(stats.size / 1024).toFixed(1)} KB)`
  );
}

buildBook().catch((err) => {
  console.error("Failed to build book:", err);
  process.exit(1);
});
