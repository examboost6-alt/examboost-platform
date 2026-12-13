export const ch06 = {
  num: 6,
  area: "AICPA Areas I & III — Equity, EPS & Accounting Changes",
  weight: "10–12% Core Equity",
  title: "Stockholders' Equity, EPS & Accounting Changes (ASC 250)",
  subtitle: "Dividends, Treasury Stock, Share-Based Compensation (ASC 718), Basic & Diluted EPS, and Restatements",
  objectives: [
    "Account for common/preferred stock issuances, cumulative preferred dividends in arrears, and small vs. large stock dividends.",
    "Record Treasury Stock purchases and reissuances under the Cost Method without impacting Net Income.",
    "Calculate Weighted-Average Common Shares Outstanding (WASO), Basic EPS, and Diluted EPS using the Treasury Stock & If-Converted methods.",
    "Distinguish Retrospective application, Prospective application, and Prior-Period Restatements under ASC 250.",
  ],
  bodyHtml: `
    <h2 class="sec-head">6.1 Dividends, Splits &amp; Treasury Stock (Cost Method)</h2>
    <p>
      Cash dividends reduce Retained Earnings on the <strong>Declaration Date</strong> (DR Retained Earnings / CR Dividends Payable), never on the Date of Record or Payment Date. Note the critical distinction between small and large stock dividends:
    </p>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:26%">Equity Action</th>
          <th style="width:37%">Valuation &amp; Retained Earnings Hit</th>
          <th style="width:37%">Effect on Total Stockholders' Equity</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Small Stock Dividend (&lt; 20–25%)</strong></td>
          <td>Capitalize Retained Earnings at <strong>Fair Market Value</strong> on declaration date.</td>
          <td><strong>NO CHANGE</strong> (shifts RE → Common Stock &amp; APIC)</td>
        </tr>
        <tr>
          <td><strong>Large Stock Dividend (&gt; 20–25%)</strong></td>
          <td>Capitalize Retained Earnings at <strong>Par / Stated Value</strong>.</td>
          <td><strong>NO CHANGE</strong> (shifts RE → Common Stock)</td>
        </tr>
        <tr>
          <td><strong>Stock Split</strong> (e.g., 2-for-1)</td>
          <td>No journal entry; double shares, halve par value per share.</td>
          <td><strong>NO CHANGE</strong>; adjust EPS retroactively</td>
        </tr>
        <tr>
          <td><strong>Treasury Stock Purchase (Cost)</strong></td>
          <td>DR Treasury Stock (at <em>cost paid</em>) / CR Cash.</td>
          <td><strong>DECREASES Total Equity</strong> (contra-equity)</td>
        </tr>
      </tbody>
    </table>

    <div class="callout callout-trap">
      <div class="callout-title">CPA Exam Trap: Zero Income Statement Impact on Treasury Stock</div>
      A corporation can <strong>NEVER recognize an Income Statement gain or loss</strong> from buying, reissuing, or retiring its own Treasury Stock! Reissuing Treasury Stock above cost credits <strong>APIC — Treasury Stock</strong>. Reissuing below cost debits APIC — Treasury Stock first (to the extent of prior credit balance), and any remaining shortfall debits <strong>Retained Earnings</strong>.
    </div>

    <h2 class="sec-head">6.2 Earnings Per Share — Basic &amp; Diluted EPS (ASC 260)</h2>
    <p>
      <strong>Basic EPS = (Net Income − Preferred Dividends) / Weighted-Average Common Shares Outstanding (WASO)</strong>. Subtract cumulative preferred dividends for the current year <em>whether declared or not</em>; subtract noncumulative preferred dividends <em>only if declared</em>. Always apply stock dividends and stock splits retroactively to the beginning of the earliest period presented!
    </p>

    <div class="diagram-card">
      <div class="diagram-caption">Figure 6.1 — Diluted EPS Decision Engine (Anti-Dilution Filter)</div>
      <svg viewBox="0 0 640 120" style="width:100%;height:auto;" aria-hidden="true">
        <rect x="10" y="14" width="196" height="92" rx="7" fill="#EDF7FD" stroke="#164A83" stroke-width="1.3"/>
        <text x="108" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#142B50">OPTIONS &amp; WARRANTS</text>
        <text x="108" y="51" text-anchor="middle" font-size="8.8" font-weight="700" fill="#164A83">Treasury Stock Method</text>
        <text x="20" y="70" font-size="8.3" fill="#334155">1. Dilutive ONLY if Strike &lt; Avg Mkt Price</text>
        <text x="20" y="85" font-size="8.3" fill="#334155">2. Proceeds = Options × Exercise Price</text>
        <text x="20" y="100" font-size="8.3" font-weight="700" fill="#142B50">3. Net Shares = Opt − (Proceeds / Avg Price)</text>

        <rect x="222" y="14" width="196" height="92" rx="7" fill="#FFF7ED" stroke="#FF7014" stroke-width="1.3"/>
        <text x="320" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9A3412">CONVERTIBLE DEBT / PS</text>
        <text x="320" y="51" text-anchor="middle" font-size="8.8" font-weight="700" fill="#C2410C">If-Converted Method (Jan 1)</text>
        <text x="232" y="70" font-size="8.3" fill="#334155">1. Bonds: Add After-Tax Interest to Num.</text>
        <text x="232" y="85" font-size="8.3" fill="#334155">2. Pref Stock: Add Pref Div back to Num.</text>
        <text x="232" y="100" font-size="8.3" font-weight="700" fill="#9A3412">3. Include ONLY if Incremental EPS &lt; Basic</text>

        <rect x="434" y="14" width="196" height="92" rx="7" fill="#142B50"/>
        <text x="532" y="38" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FF7014">ANTI-DILUTION RULE</text>
        <text x="532" y="60" text-anchor="middle" font-size="8.8" fill="#E2E8F0">NEVER include securities that</text>
        <text x="532" y="75" text-anchor="middle" font-size="8.8" fill="#E2E8F0">INCREASE EPS (or reduce loss/sh).</text>
        <text x="532" y="96" text-anchor="middle" font-size="8.3" font-weight="700" fill="#38BDF8">If Net Loss → Diluted EPS = Basic</text>
      </svg>
    </div>

    <h2 class="sec-head">6.3 Accounting Changes &amp; Error Corrections (ASC 250)</h2>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:26%">ASC 250 Category</th>
          <th style="width:42%">Examples</th>
          <th style="width:32%">Accounting Treatment</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Change in Accounting Principle</strong></td>
          <td>FIFO → Weighted Avg (note: change TO LIFO if impractical uses prospective)</td>
          <td><strong>Retrospective Application</strong> (adjust Beginning Retained Earnings of earliest year shown).</td>
        </tr>
        <tr>
          <td><strong>Change in Accounting Estimate</strong></td>
          <td>Useful life/salvage revision, change in depreciation method (SL → DDB), CECL %, warranty rate</td>
          <td><strong>Prospective</strong> (current and future periods only; never restate prior years).</td>
        </tr>
        <tr>
          <td><strong>Error Correction</strong></td>
          <td>Math mistake, failing to accrue/defer, wrong GAAP principle, capitalizing an expense</td>
          <td><strong>Restatement</strong> (Prior-Period Adjustment directly to Beginning Retained Earnings, net of tax).</td>
        </tr>
      </tbody>
    </table>
  `,
  mcqs: [
    {
      id: 1,
      topic: "Diluted EPS — Treasury Stock Method",
      stem: "A firm has 100,000 common shares outstanding all year and 10,000 stock options exercisable at $20 per share. Average market price during the year was $25 per share. How many incremental diluted shares are added?",
      options: ["A. 10,000 shares", "B. 8,000 shares", "C. 2,000 shares", "D. 0 shares (anti-dilutive)"],
      correct: "C",
      solution: "Proceeds = 10,000 × $20 = $200,000. Repurchased shares at avg price = $200,000 / $25 = 8,000 shares. Incremental Shares = 10,000 − 8,000 = 2,000."
    },
    {
      id: 2,
      topic: "Stock Splits & Weighted-Average Shares",
      stem: "Jan 1: 50,000 shares outstanding. July 1: Issued 20,000 new shares for cash. Oct 1: Declared a 2-for-1 stock split. What is the Weighted-Average Common Shares (WASO) for EPS?",
      options: ["A. 120,000 shares", "B. 60,000 shares", "C. 140,000 shares", "D. 100,000 shares"],
      correct: "A",
      solution: "Jan 1 shares: 50,000 × 2 (split) × (12/12) = 100,000. July 1 shares: 20,000 × 2 (split) × (6/12) = 20,000. WASO = 120,000 shares."
    },
    {
      id: 3,
      topic: "Treasury Stock Cost Method",
      stem: "Vanguard Corp. repurchased 1,000 shares of its $1 par common stock for $25/share. Later it reissued 600 treasury shares at $29/share, and then reissued the remaining 400 treasury shares at $21/share. What is the ending balance in Retained Earnings impact from these treasury transactions?",
      options: ["A. $0", "B. ($1,600) debit", "C. +$800 credit", "D. ($800) debit"],
      correct: "A",
      solution: "First reissue creates APIC-Treasury Stock credit of 600 × ($29 − $25) = $2,400 Cr. Second reissue shortfall of 400 × ($25 − $21) = $1,600 is absorbed completely by the $2,400 APIC-Treasury Stock balance, leaving $800 in APIC-TS and $0 impact on Retained Earnings."
    },
    {
      id: 4,
      topic: "ASC 250 Change in Depreciation Method",
      stem: "In Year 3, a company switches from Double-Declining Balance to Straight-Line depreciation on existing machinery. How is this change accounted for under US GAAP?",
      options: ["A. Retrospective restatement of Years 1–2", "B. Cumulative catch-up in Year 3 Retained Earnings", "C. Prospectively as a change in accounting estimate effected by a change in principle", "D. Extraordinary loss on Income Statement"],
      correct: "C",
      solution: "A change in depreciation, amortization, or depletion method is treated as a Change in Accounting Estimate effected by a change in principle → accounted for Prospectively."
    },
    {
      id: 5,
      topic: "Small vs. Large Stock Dividend",
      stem: "A company with 100,000 shares ($2 par, market price $18) declares a 10% stock dividend. What happens to Total Stockholders' Equity and Retained Earnings?",
      options: ["A. Total Equity decreases $180,000", "B. Retained Earnings decreases $20,000; Total Equity unchanged", "C. Retained Earnings decreases $180,000; Total Equity unchanged", "D. Retained Earnings decreases $180,000; Total Equity decreases $180,000"],
      correct: "C",
      solution: "A 10% stock dividend (<20–25%) is a small stock dividend measured at Fair Market Value (10,000 × $18 = $180,000 transferred from Retained Earnings to Common Stock + APIC). Total Equity does not change."
    }
  ],
  tbs: {
    title: "TBS-06: Basic & Diluted EPS Computation",
    prompt: "Delta Inc. reports Net Income of $440,000 (tax rate = 20%). Delta has 100,000 common shares outstanding all year, plus: (a) 10,000 shares of $100 par, 6% CUMULATIVE preferred stock (NOT declared this year), and (b) $1,000,000 of 5% convertible bonds issued at par, convertible into 25,000 common shares. Compute: (1) Basic EPS, (2) Incremental EPS of the Convertible Bonds (test for dilution), and (3) Diluted EPS.",
    solution: [
      "1. Cumulative Preferred Dividend (subtract even if undeclared) = 10,000 × $100 × 6% = $60,000. Basic EPS = ($440,000 − $60,000) / 100,000 = $380,000 / 100,000 = $3.80.",
      "2. Convertible Bonds After-Tax Interest = $1,000,000 × 5% × (1 − 0.20) = $40,000. Incremental EPS = $40,000 / 25,000 shares = $1.60. Since $1.60 < $3.80 Basic EPS, the bonds ARE DILUTIVE.",
      "3. Diluted EPS = ($380,000 + $40,000) / (100,000 + 25,000) = $420,000 / 125,000 = $3.36."
    ]
  }
};
