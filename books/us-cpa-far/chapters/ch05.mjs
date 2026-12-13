export const ch05 = {
  num: 5,
  area: "AICPA Area III — Leases & Deferred Income Taxes",
  weight: "15–20% TBS Priority",
  title: "Leases (ASC 842) & Income Taxes (ASC 740)",
  subtitle: "OWNES Classification Criteria, ROU Asset Bridge, Operating vs. Finance Expense Patterns, DTA/DTL & Valuation Allowance",
  objectives: [
    "Classify Lessee leases as Finance vs. Operating under the five ASC 842 OWNES criteria.",
    "Measure Initial Lease Liability and Right-of-Use (ROU) Asset (including IDC, prepayments, and incentives).",
    "Contrast Year 1 Income Statement expense patterns between Finance Leases (front-loaded) and Operating Leases (straight-line).",
    "Calculate Current Tax Payable, Deferred Tax Assets/Liabilities (DTA/DTL), Valuation Allowances, and Total Tax Expense under ASC 740.",
  ],
  bodyHtml: `
    <h2 class="sec-head">5.1 Lessee Lease Classification — The OWNES Criteria (ASC 842)</h2>
    <p>
      Under ASC 842, virtually all leases &gt; 12 months require recognizing both a <strong>Right-of-Use (ROU) Asset</strong> and a <strong>Lease Liability</strong> on the lessee's Balance Sheet. If <strong>ANY ONE</strong> of the five <strong>OWNES</strong> conditions holds at commencement, the lessee classifies the lease as a <strong>Finance Lease</strong> (otherwise, <strong>Operating Lease</strong>):
    </p>
    <ul class="compact">
      <li><strong>O</strong> — <strong>Ownership</strong> transfers to the lessee by the end of the lease term.</li>
      <li><strong>W</strong> — <strong>Written Purchase Option</strong> that the lessee is reasonably certain to exercise.</li>
      <li><strong>N</strong> — <strong>Net Present Value (PV)</strong> of lease payments + guaranteed residual equals or exceeds <strong>Substantially All (~90%+)</strong> of the asset's Fair Value.</li>
      <li><strong>E</strong> — <strong>Economic Life</strong> threshold: lease term covers a <strong>Major Part (~75%+)</strong> of the underlying asset's remaining economic life.</li>
      <li><strong>S</strong> — <strong>Specialized Asset</strong> with no alternative use to the lessor at the end of the term.</li>
    </ul>

    <h2 class="sec-head">5.2 Initial ROU Asset Bridge &amp; Subsequent Expense Mechanics</h2>

    <div class="diagram-card">
      <div class="diagram-caption">Figure 5.1 — ASC 842 Initial ROU Asset Measurement Formula</div>
      <svg viewBox="0 0 640 96" style="width:100%;height:auto;" aria-hidden="true">
        <rect x="8" y="16" width="142" height="50" rx="6" fill="#EDF7FD" stroke="#164A83" stroke-width="1.3"/>
        <text x="79" y="37" text-anchor="middle" font-size="9" font-weight="700" fill="#142B50">Initial Lease Liability</text>
        <text x="79" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#164A83">PV of Payments ($79,854)</text>
        <text x="160" y="45" font-size="14" font-weight="800" fill="#142B50">+</text>

        <rect x="174" y="16" width="136" height="50" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/>
        <text x="242" y="37" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">Initial Direct Costs</text>
        <text x="242" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#142B50">+ Prepayments ($3,000)</text>
        <text x="320" y="45" font-size="14" font-weight="800" fill="#E11D48">−</text>

        <rect x="334" y="16" width="128" height="50" rx="6" fill="#FFF7ED" stroke="#FF7014" stroke-width="1.2"/>
        <text x="398" y="37" text-anchor="middle" font-size="9" font-weight="700" fill="#9A3412">Lease Incentives Rec'd</text>
        <text x="398" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FF7014">($1,500)</text>
        <text x="472" y="45" font-size="14" font-weight="800" fill="#142B50">=</text>

        <rect x="486" y="16" width="144" height="50" rx="6" fill="#142B50"/>
        <text x="558" y="37" text-anchor="middle" font-size="9" font-weight="700" fill="#38BDF8">INITIAL ROU ASSET</text>
        <text x="558" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFF">$81,354</text>
      </svg>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:26%">Comparison Feature</th>
          <th style="width:37%">Finance Lease (Lessee)</th>
          <th style="width:37%">Operating Lease (Lessee)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Income Statement Expense</strong></td>
          <td><strong>Two separate expenses:</strong> Interest Expense (Effective Interest on Liability) + Amortization Expense (Straight-Line on ROU Asset) → <em>Front-loaded total expense</em>.</td>
          <td><strong>Single combined straight-line Lease Expense</strong> = (Total Cash Payments − Incentives + IDC) / Lease Term. ROU Asset amortization is the "plug" (Lease Exp − Interest).</td>
        </tr>
        <tr>
          <td><strong>ROU Amortization Period</strong></td>
          <td>If <strong>O</strong>wnership transfers or <strong>W</strong>ritten option reasonably certain → Useful Life; otherwise → <strong>Shorter of Lease Term or Useful Life</strong>.</td>
          <td>Always over the Lease Term (single straight-line pattern).</td>
        </tr>
        <tr>
          <td><strong>Statement of Cash Flows</strong></td>
          <td>Interest portion = <strong>Operating</strong>; Principal portion = <strong>Financing outflow</strong>.</td>
          <td>Full lease payment = <strong>Operating outflow</strong>.</td>
        </tr>
      </tbody>
    </table>

    <h2 class="sec-head">5.3 Income Taxes (ASC 740) — Deferred Assets &amp; Liabilities</h2>
    <p>
      Book Income (US GAAP) often differs from Taxable Income (IRS Tax Return). Only <strong>Temporary Differences</strong> reverse over time and create Deferred Tax Assets (DTA) or Deferred Tax Liabilities (DTL). <strong>Permanent Differences</strong> (municipal bond interest, 50% meals disallowance, officer life insurance premiums, tax fines) affect ONLY the current effective tax rate and never create deferred taxes.
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th>Temporary Difference Pattern</th>
          <th>Current Book vs. Tax Impact</th>
          <th>Future Tax Impact → Result</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Accelerated Tax Depr. (MACRS) &gt; Book SL Depr.<br/>Installment Sales recognized on Book first</td>
          <td>Book Income &gt; Taxable Income<br/><em>(Pay LESS tax now)</em></td>
          <td>Future Taxable Amounts → <strong>Deferred Tax Liability (DTL)</strong></td>
        </tr>
        <tr>
          <td>Warranty Accrual (Book first, Cash deduct later)<br/>Unearned Revenue taxed upon cash receipt<br/>Credit Loss Allowance (Book first)</td>
          <td>Taxable Income &gt; Book Income<br/><em>(Pay MORE tax now)</em></td>
          <td>Future Deductible Amounts → <strong>Deferred Tax Asset (DTA)</strong></td>
        </tr>
      </tbody>
    </table>

    <div class="callout callout-trap">
      <div class="callout-title">CPA Exam Traps: ASC 740 Rates, Valuation Allowance &amp; Classification</div>
      1. <strong>Enacted Tax Rates:</strong> Measure ending DTA/DTL using the <strong>enacted future tax rate</strong> in effect when the temporary difference reverses—never proposed rates.<br/>
      2. <strong>Valuation Allowance:</strong> Reduce DTA via a contra-asset Valuation Allowance if it is <strong>more likely than not (&gt; 50%)</strong> that some portion will not be realized (DR Income Tax Expense / CR Valuation Allowance).<br/>
      3. <strong>Balance Sheet Classification:</strong> Under US GAAP, ALL DTAs and DTLs are classified strictly as <strong>Noncurrent</strong> (never split current vs. noncurrent) and netted by tax jurisdiction.
    </div>
  `,
  mcqs: [
    {
      id: 1,
      topic: "ASC 842 Initial ROU Asset",
      stem: "A lessee enters a 5-year lease with PV of future payments equal to $79,854. At commencement, the lessee pays $3,000 in initial direct costs to a broker and receives a $1,500 cash lease incentive from the lessor. What is the initial ROU Asset?",
      options: ["A. $78,354", "B. $79,854", "C. $81,354", "D. $82,854"],
      correct: "C",
      solution: "Initial ROU Asset = Initial Lease Liability ($79,854) + Initial Direct Costs ($3,000) − Lease Incentives Received ($1,500) = $81,354."
    },
    {
      id: 2,
      topic: "Finance Lease Amortization Life",
      stem: "A 4-year lease transfers legal ownership of equipment (6-year economic life) to the lessee at lease-end. Initial ROU Asset is $120,000 with $0 salvage. What is annual ROU amortization?",
      options: ["A. $30,000 per year", "B. $20,000 per year", "C. Depends on effective yield", "D. $15,000 per year"],
      correct: "B",
      solution: "When Ownership transfers (O) or a purchase option (W) is reasonably certain, depreciate the Finance Lease ROU Asset over the asset's economic useful life ($120,000 / 6 years = $20,000/yr), not the 4-year lease term."
    },
    {
      id: 3,
      topic: "ASC 740 DTL vs. DTA",
      stem: "Which item creates a Deferred Tax Asset (DTA) at year-end?",
      options: ["A. Municipal bond interest earned", "B. Accelerated MACRS depreciation exceeding book SL depreciation", "C. Cash rent collected in advance, taxable now but deferred on GAAP books", "D. Accrued fine paid to regulatory agency"],
      correct: "C",
      solution: "Prepaid rent collected in advance is taxed upon cash receipt (Taxable Income > Book Income today), creating a future deductible amount when earned on GAAP books → DTA. Muni interest and fines are permanent differences."
    },
    {
      id: 4,
      topic: "ASC 740 Tax Rate Change",
      stem: "Oak Corp. has a $200,000 temporary difference from accelerated depreciation at Year 1-end when the enacted tax rate was 21%. Before Dec 31, Congress enacts a new 25% corporate rate effective in Year 3 when the entire difference reverses. What ending DTL should Oak report?",
      options: ["A. $42,000", "B. $50,000", "C. $46,000", "D. $0"],
      correct: "B",
      solution: "DTA/DTL balances are always remeasured using the newly enacted tax rate applicable to the reversal year: $200,000 × 25% = $50,000."
    },
    {
      id: 5,
      topic: "Operating Lease Statement of Cash Flows",
      stem: "Under ASC 842, where are cash lease payments for an Operating Lease classified on the lessee's Statement of Cash Flows?",
      options: ["A. Operating cash outflow (entire payment)", "B. Financing cash outflow (principal) & Operating (interest)", "C. Investing cash outflow", "D. Non-cash supplemental disclosure only"],
      correct: "A",
      solution: "Entire Operating Lease payments are Operating cash outflows. Only Finance Lease principal payments are classified under Financing activities."
    }
  ],
  tbs: {
    title: "TBS-05: Year 1 Deferred Income Tax & Valuation Allowance Schedule",
    prompt: "Pine Corp. earned $500,000 pre-tax GAAP income in Year 1 (its first year). Included in GAAP income were: (a) $20,000 tax-exempt municipal bond interest, (b) $60,000 GAAP Warranty Expense (only $15,000 paid in cash/deductible this year), and (c) Tax Depreciation exceeded Book Depreciation by $75,000. Enacted tax rate is 20%. Management estimates it is 60% likely that 40% of its DTA will NOT be realized. Compute: (1) Year 1 Taxable Income, (2) Current Tax Expense (Payable), (3) Gross DTA & Gross DTL, (4) Ending Valuation Allowance, and (5) Total GAAP Income Tax Expense.",
    solution: [
      "1. Taxable Income = $500,000 − $20,000 (Perm. Muni Interest) + $45,000 (Net Warranty Excess Book Exp = $60k − $15k) − $75,000 (Excess Tax Depr) = $450,000.",
      "2. Current Tax Expense (Payable) = $450,000 × 20% = $90,000.",
      "3. Gross DTA = $45,000 Warranty Temp Diff × 20% = $9,000. Gross DTL = $75,000 Depr Temp Diff × 20% = $15,000.",
      "4. Valuation Allowance (>50% likely not realized on 40%) = 40% × $9,000 = $3,600 Cr.",
      "5. Net Deferred Tax Expense = ΔDTL (+$15,000) − ΔNet DTA (+$5,400) = +$9,600. Total Income Tax Expense = $90,000 Current + $9,600 Deferred = $99,600. (Check: Effective rate on $480k taxable GAAP = 20% × $480k + $3,600 VA = $99,600!)"
    ]
  }
};
