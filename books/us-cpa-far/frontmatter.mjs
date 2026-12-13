import { BOOK_CONFIG } from "./book.config.mjs";

export function renderFrontmatter(chapters, coverDataUri, whiteLogoDataUri) {
  const tocItems = chapters
    .map(
      (ch) => `
      <li class="toc-item">
        <div class="toc-left">
          <div class="toc-ch-num">Chapter ${ch.num}  •  ${ch.area}</div>
          <div class="toc-ch-title"><a href="#chapter-${ch.num}" style="color:inherit;text-decoration:none;">${ch.title}</a></div>
          <div class="toc-ch-sub">${ch.subtitle}</div>
        </div>
        <div class="toc-right">${ch.weight}</div>
      </li>
    `
    )
    .join("");

  return `
    <!-- PAGE 1: CUSTOM PRINT COVER -->
    <section class="cover-page">
      ${coverDataUri ? `<img class="cover-art-bg" src="${coverDataUri}" alt="Cover Graphic" />` : ""}
      <div class="cover-scrim"></div>
      <div class="cover-inner">
        <div class="cover-topbar">
          ${whiteLogoDataUri ? `<img class="cover-logo" src="${whiteLogoDataUri}" alt="ExamBoost" />` : `<strong style="font-size:15pt;">EXAMBOOST</strong>`}
          <span class="cover-badge">2027 CPA EVOLUTION EDITION</span>
        </div>

        <div class="cover-hero">
          <div class="cover-kicker">${BOOK_CONFIG.blueprintAlignment}</div>
          <div class="cover-section-pill">CORE SECTION: FAR  •  75 PASSING STANDARD</div>
          <h1 class="cover-title">
            US CPA Core Textbook:<br/>
            <span>Financial Accounting &amp; Reporting</span>
          </h1>
          <p class="cover-subtitle">
            Complete 8-Chapter Authoritative Study Guide featuring FASB ASC &amp; GASB Deep Dives,
            Journal Entries, T-Accounts, Visual Concept Diagrams, Prometric-Grade MCQs &amp; Task-Based Simulations.
          </p>

          <div class="cover-feature-grid">
            <div class="cover-feature-card">
              <div class="cover-feature-title">8 Blueprint Chapters</div>
              <div class="cover-feature-text">Conceptual Framework to ASC 842 Leases, ASC 606 Revenue, Consolidations &amp; GASB</div>
            </div>
            <div class="cover-feature-card">
              <div class="cover-feature-title">40 Exam MCQs + 8 TBS</div>
              <div class="cover-feature-text">Step-by-step authoritative answer keys &amp; classic Prometric distractor alerts</div>
            </div>
            <div class="cover-feature-card">
              <div class="cover-feature-title">Visual Learning Tools</div>
              <div class="cover-feature-text">Accounting T-accounts, double-entry tables &amp; conceptual SVG decision trees</div>
            </div>
            <div class="cover-feature-card">
              <div class="cover-feature-title">Paired Digital Practice</div>
              <div class="cover-feature-text">Compatible with ExamBoost CBT Excel Spreadsheet &amp; Tape Calculator mocks</div>
            </div>
          </div>
        </div>

        <div class="cover-footer">
          <div>
            <strong>${BOOK_CONFIG.publisher}</strong>
            <span>${BOOK_CONFIG.website}  •  ${BOOK_CONFIG.supportEmail}</span>
          </div>
          <div style="text-align:right;">
            <strong>Section Code: FAR</strong>
            <span>Print &amp; Digital Master Edition</span>
          </div>
        </div>
      </div>
    </section>

    <!-- PAGE 2: COPYRIGHT, EXAM ARCHITECTURE & HOW TO STUDY -->
    <section class="frontmatter-section page-break">
      <h1 class="h1-editorial">Edition Notice &amp; AICPA Blueprint Structure</h1>
      <p>
        <strong>Title:</strong> ${BOOK_CONFIG.title}<br/>
        <strong>Edition:</strong> ${BOOK_CONFIG.edition}<br/>
        <strong>Published By:</strong> ${BOOK_CONFIG.publisher} (${BOOK_CONFIG.website})<br/>
        <strong>Support:</strong> ${BOOK_CONFIG.supportEmail}
      </p>
      <p style="font-size:8.6pt;color:#64748B;">
        Copyright &copy; ${BOOK_CONFIG.year} ExamBoost. All rights reserved. Designed strictly for US CPA examination candidates under the AICPA CPA Evolution model. FASB Accounting Standards Codification (ASC) and Governmental Accounting Standards Board (GASB) principles are summarized for educational preparation; candidates should always verify authoritative updates prior to sitting.
      </p>

      <h2 class="sec-head">AICPA CPA Evolution FAR Exam Blueprint Overview</h2>
      <p>
        Under the AICPA CPA Evolution model, every candidate passes three mandatory Core sections—<strong>FAR</strong> (Financial Accounting &amp; Reporting), <strong>AUD</strong> (Auditing &amp; Attestation), and <strong>REG</strong> (Taxation &amp; Regulation)—plus one chosen Discipline (<strong>BAR</strong>, <strong>ISC</strong>, or <strong>TCP</strong>). Each 4-hour exam contains <strong>50% Multiple-Choice Questions (MCQs)</strong> and <strong>50% Task-Based Simulations (TBSs)</strong> scored on a <strong>0–99 scaled scale</strong> (75 required to pass, zero negative marking).
      </p>

      <table class="data-table">
        <thead>
          <tr>
            <th>AICPA FAR Blueprint Area</th>
            <th>Core Scope</th>
            <th class="num">Exam Weight</th>
            <th>Mapped Textbook Chapters</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Area I</strong> — Financial Reporting</td>
            <td>SFAC No. 8, Financial Statements, Cash Flows, Consolidations, Equity</td>
            <td class="num">25–35%</td>
            <td>Chapters 1, 6, 7</td>
          </tr>
          <tr>
            <td><strong>Area II</strong> — Balance Sheet Accounts</td>
            <td>Cash, AR/CECL, Inventory, PP&amp;E, Intangibles, Liabilities, Bonds</td>
            <td class="num">30–40%</td>
            <td>Chapters 2, 3, 4, 7</td>
          </tr>
          <tr>
            <td><strong>Area III</strong> — Select Transactions</td>
            <td>ASC 606 Revenue, ASC 842 Leases, ASC 740 Income Taxes, ASC 450, ASC 250</td>
            <td class="num">25–35%</td>
            <td>Chapters 2, 4, 5, 6</td>
          </tr>
          <tr>
            <td><strong>Area IV</strong> — Governmental &amp; NFP</td>
            <td>GASB Fund Types (GRaSPP/SE/CIPPOE), Modified Accrual, ASC 958 NFP</td>
            <td class="num">10–15%</td>
            <td>Chapter 8</td>
          </tr>
        </tbody>
      </table>

      <div class="callout callout-rule">
        <div class="callout-title">Pairing This Textbook With ExamBoost Prometric Simulators</div>
        After finishing each chapter's 5 MCQs and Task-Based Simulation, log in to <strong>${BOOK_CONFIG.website}</strong> to practice timed mock exams equipped with our built-in <strong>Excel Formula Spreadsheet</strong> (supporting <code>=SUM()</code>, <code>=PV()</code>, <code>=FV()</code>, and amortization tables) and <strong>Floating Accounting Tape Calculator</strong>.
      </div>
    </section>

    <!-- PAGE 3: TABLE OF CONTENTS -->
    <section class="frontmatter-section page-break">
      <h1 class="h1-editorial">Table of Contents</h1>
      <p style="color:#64748B;font-size:9.2pt;">
        Organized sequentially across 8 comprehensive units covering 100% of US CPA FAR Core Blueprint Areas I–IV.
      </p>
      <ul class="toc-list">
        ${tocItems}
        <li class="toc-item">
          <div class="toc-left">
            <div class="toc-ch-num">Master Reference</div>
            <div class="toc-ch-title"><a href="#appendix-a" style="color:inherit;text-decoration:none;">Appendix A &amp; B: High-Yield ASC Codification Directory &amp; Formula Sheet</a></div>
            <div class="toc-ch-sub">Essential FASB ASC Standards, Mnemonics (PUFI, DEAD CLIC, OWNES, CAR IN BIG, GRaSPP) &amp; Financial Ratios</div>
          </div>
          <div class="toc-right">Quick Review</div>
        </li>
      </ul>
    </section>
  `;
}
