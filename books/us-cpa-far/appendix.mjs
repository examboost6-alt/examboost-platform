export function renderAppendix(chapters) {
  const answerGrid = chapters
    .map(
      (ch) => `
      <tr>
        <td><strong>Ch ${ch.num}:</strong> ${ch.title.split("&")[0].trim()}</td>
        <td>${ch.mcqs.map((m) => `Q${m.id}: <strong>${m.correct}</strong>`).join(" &nbsp;|&nbsp; ")}</td>
      </tr>
    `
    )
    .join("");

  return `
    <section id="appendix-a" class="page-break">
      <div class="chapter-header">
        <div class="chapter-meta-row">
          <span class="chapter-badge">MASTER REFERENCE APPENDIX</span>
          <span class="chapter-weight">High-Yield Revision Sheet</span>
        </div>
        <h1 class="chapter-title">FASB ASC Directory, Mnemonics &amp; Formula Sheet</h1>
        <p class="chapter-subtitle">One-glance final revision sheets before sitting for your US CPA FAR examination.</p>
      </div>

      <h2 class="sec-head">Appendix A: Essential FASB ASC &amp; GASB Pronouncements</h2>
      <table class="data-table">
        <thead>
          <tr>
            <th style="width:20%">Standard Code</th>
            <th style="width:32%">Topic</th>
            <th style="width:48%">Core Exam Rule to Remember</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>ASC 220</strong></td><td>Comprehensive Income</td><td>OCI items = <strong>PUFI</strong> (Pensions, Unrealized AFS Debt, Foreign Translation, Instrument credit risk).</td></tr>
          <tr><td><strong>ASC 230</strong></td><td>Statement of Cash Flows</td><td>Indirect Operating: NI + Non-Cash Exp − Gains + Losses − ΔCA + ΔCL.</td></tr>
          <tr><td><strong>ASC 250</strong></td><td>Accounting Changes &amp; Errors</td><td>Principle = Retrospective; Estimate (incl. depr method) = Prospective; Error = Restatement.</td></tr>
          <tr><td><strong>ASC 260</strong></td><td>Earnings Per Share</td><td>Basic = (NI − Pref Div)/WASO; Diluted applies Treasury Stock &amp; If-Converted (never anti-dilutive).</td></tr>
          <tr><td><strong>ASC 326</strong></td><td>Credit Losses (CECL)</td><td>Lifetime expected loss allowance on Day 1; Write-off has $0 impact on Net AR.</td></tr>
          <tr><td><strong>ASC 330</strong></td><td>Inventory</td><td>FIFO/Weighted Avg = Lower of Cost or NRV; LIFO/Retail = Lower of Cost or Market (Floor–Ceiling).</td></tr>
          <tr><td><strong>ASC 350 / 360</strong></td><td>Goodwill &amp; PP&amp;E Impairment</td><td>PP&amp;E = Step 1 Undiscounted Cash Flows, Step 2 BV − FV; Goodwill = Unit BV − Unit FV.</td></tr>
          <tr><td><strong>ASC 450 / 855</strong></td><td>Contingencies &amp; Sub. Events</td><td>Accrue probable + estimable losses (minimum if flat range); Type I adjusts, Type II discloses.</td></tr>
          <tr><td><strong>ASC 606</strong></td><td>Revenue Recognition</td><td>5 Steps; allocate bundled transaction price using relative Standalone Selling Price (SSP).</td></tr>
          <tr><td><strong>ASC 730 / 350-40</strong></td><td>R&amp;D &amp; Software</td><td>Expense internal R&amp;D; capitalize external software after Technological Feasibility.</td></tr>
          <tr><td><strong>ASC 740</strong></td><td>Income Taxes</td><td>Noncurrent DTA/DTL at enacted future rates; Valuation Allowance if &gt;50% not realized.</td></tr>
          <tr><td><strong>ASC 805</strong></td><td>Consolidations</td><td><strong>CAR IN BIG</strong> eliminates Sub equity, steps up FV, recognizes 100% NCI &amp; Goodwill; expense M&amp;A fees.</td></tr>
          <tr><td><strong>ASC 835-20</strong></td><td>Interest Capitalization</td><td>Capitalize lesser of Actual Interest or Avoidable Interest using WAAE.</td></tr>
          <tr><td><strong>ASC 842</strong></td><td>Leases</td><td>OWNES = Finance Lease; Initial ROU = PV Liability + IDC + Prepay − Incentives.</td></tr>
          <tr><td><strong>ASC 958 / GASB</strong></td><td>NFP &amp; Governmental</td><td>NFP: 2 Net Asset classes; Govt: GRaSPP (Modified Accrual), SE &amp; CIPPOE (Full Accrual).</td></tr>
        </tbody>
      </table>

      <h2 class="sec-head">Appendix B: Essential CPA Financial Formulas &amp; Master Answer Key</h2>
      <table class="data-table">
        <thead>
          <tr>
            <th>Metric / Ratio</th>
            <th>Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Gross Margin &amp; Operating Income</strong></td><td>Gross Margin = Sales − COGS; Operating Income = Gross Margin − SG&amp;A (exclude Interest Expense)</td></tr>
          <tr><td><strong>Current &amp; Quick Ratio</strong></td><td>Current = CA / CL; Quick = (Cash + Marketable Sec + Net AR) / CL</td></tr>
          <tr><td><strong>Accounts Receivable Turnover</strong></td><td>Net Credit Sales / Average Net AR (DSO = 365 / AR Turnover)</td></tr>
          <tr><td><strong>Inventory Turnover</strong></td><td>Cost of Goods Sold / Average Inventory (Days in Inventory = 365 / Inv Turnover)</td></tr>
          <tr><td><strong>Bond Effective Interest</strong></td><td>Interest Expense = Beginning Carrying Value × Effective Yield (Cash = Face × Stated Rate)</td></tr>
          <tr><td><strong>Weighted Average Cost of Capital</strong></td><td>WACC = (% Equity × Cost of Equity) + [% Debt × Pre-Tax Yield × (1 − Tax Rate)]</td></tr>
        </tbody>
      </table>

      <h3 class="sub-head">Master MCQ Answer Key (Chapters 1–8 • 40 Questions)</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th style="width:45%">Chapter</th>
            <th style="width:55%">Correct Options</th>
          </tr>
        </thead>
        <tbody>
          ${answerGrid}
        </tbody>
      </table>
    </section>
  `;
}
