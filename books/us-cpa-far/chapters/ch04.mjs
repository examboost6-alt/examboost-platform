export const ch04 = {
  num: 4,
  area: "AICPA Areas II & III — Liabilities, Contingencies & Debt",
  weight: "10–15% Core Liabilities",
  title: "Current Liabilities, Contingencies (ASC 450) & Bonds Payable",
  subtitle: "Warranties, Loss Contingencies, Type I vs. Type II Subsequent Events, Bond Premiums/Discounts & Effective Interest",
  objectives: [
    "Account for current liabilities, compensated absences, warranties, and asset retirement obligations (AROs).",
    "Apply ASC 450 accrual vs. disclosure thresholds (Probable, Reasonably Possible, Remote) and Subsequent Events (ASC 855).",
    "Calculate bond issue prices using present value factors and build Effective Interest amortization schedules.",
    "Record bond issuances between interest dates and gains/losses on early debt extinguishment.",
  ],
  bodyHtml: `
    <h2 class="sec-head">4.1 Contingencies (ASC 450) &amp; Subsequent Events (ASC 855)</h2>
    <p>
      Under <strong>ASC 450</strong>, accounting treatment depends asymmetrically on whether a contingency represents a potential <em>Loss</em> or a potential <em>Gain</em> (conservatism applies strictly to gain recognition).
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:24%">Likelihood Tier</th>
          <th style="width:38%">Loss Contingency Treatment</th>
          <th style="width:38%">Gain Contingency Treatment</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Probable</strong> &amp; Reasonably Estimable</td>
          <td><strong>Accrue</strong> Liability + Expense (DR Loss / CR Liability) and disclose.</td>
          <td><strong>Do NOT accrue</strong> until realized; disclose carefully without misleading claims.</td>
        </tr>
        <tr>
          <td><strong>Probable</strong>, Not Estimable / <strong>Reasonably Possible</strong></td>
          <td><strong>Disclose only</strong> in footnotes (nature + range estimate); NO journal entry.</td>
          <td>Disclose only if probability is very high (avoid premature income).</td>
        </tr>
        <tr>
          <td><strong>Remote</strong></td>
          <td>Do NOT accrue and do NOT disclose (<em>except certain third-party debt guarantees</em>).</td>
          <td>Ignore completely.</td>
        </tr>
      </tbody>
    </table>

    <div class="callout callout-rule">
      <div class="callout-title">Estimation Range Rule (US GAAP vs. IFRS)</div>
      If a loss is probable and falls within a range (e.g., $200,000 to $500,000) where one figure is the best estimate, accrue the <strong>best estimate</strong>. If <em>no amount within the range is a better estimate than any other</em>, US GAAP requires accruing the <strong>minimum amount ($200,000)</strong> and disclosing the additional $300,000 exposure.
    </div>

    <p>
      <strong>Subsequent Events (ASC 855):</strong> Events occurring after the Balance Sheet date but before financial statements are issued (public filers) or available to be issued (private entities):
      <br/>• <strong>Recognized (Type I):</strong> Conditions <em>already existed</em> at the Balance Sheet date (e.g., settlement of a pre-year-end lawsuit or customer bankruptcy after prolonged decline) → <strong>Adjust financial statements</strong>.<br/>
      • <strong>Non-Recognized (Type II):</strong> Conditions <em>arose after</em> the Balance Sheet date (e.g., post-year-end factory fire, stock issuance, or merger) → <strong>Footnote disclosure only</strong> (no adjustment).
    </p>

    <h2 class="sec-head">4.2 Bonds Payable &amp; Effective Interest Amortization (ASC 835)</h2>
    <p>
      A bond's cash coupon payment always equals <strong>Face Value × Stated (Coupon) Rate</strong>, whereas true economic Interest Expense equals <strong>Beginning Carrying Value × Effective (Market) Yield</strong>.
    </p>
    <ul class="compact">
      <li><strong>Market Rate &gt; Stated Rate → Issued at a DISCOUNT</strong> (Proceeds &lt; Face Value; Carrying Value increases toward Face).</li>
      <li><strong>Market Rate = Stated Rate → Issued at PAR</strong> (Proceeds = Face Value).</li>
      <li><strong>Market Rate &lt; Stated Rate → Issued at a PREMIUM</strong> (Proceeds &gt; Face Value; Carrying Value decreases toward Face).</li>
    </ul>

    <div class="diagram-card">
      <div class="diagram-caption">Figure 4.1 — Bond Carrying Value Convergence Under Effective Interest Method</div>
      <svg viewBox="0 0 640 140" style="width:100%;height:auto;" aria-hidden="true">
        <line x1="60" y1="70" x2="590" y2="70" stroke="#142B50" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="64" y="64" font-size="9" font-weight="800" fill="#142B50">Par / Face Value ($100,000)</text>
        <path d="M 60 22 Q 300 32 585 69" fill="none" stroke="#164A83" stroke-width="2.5"/>
        <text x="72" y="22" font-size="9" font-weight="700" fill="#164A83">Premium Bond (Market Yield &lt; Stated Rate) → BV amortizes DOWN to Par</text>
        <path d="M 60 118 Q 300 108 585 71" fill="none" stroke="#FF7014" stroke-width="2.5"/>
        <text x="72" y="128" font-size="9" font-weight="700" fill="#C2410C">Discount Bond (Market Yield &gt; Stated Rate) → BV accretes UP to Par</text>
        <circle cx="585" cy="70" r="4" fill="#142B50"/>
        <text x="585" y="88" text-anchor="end" font-size="8.5" font-weight="700" fill="#142B50">Maturity Date (BV = Par)</text>
      </svg>
    </div>

    <div class="callout callout-example">
      <div class="callout-title">Worked Effective Interest Walkthrough (Semiannual Bond)</div>
      Harbor Co. issues $100,000, 8% bonds (semiannual coupon = $4,000) on Jan 1 to yield <strong>10% market rate</strong> (5% semiannual) for proceeds of <strong>$92,278</strong>.<br/>
      <strong>Period 1 (June 30):</strong><br/>
      • Interest Expense = $92,278 × 5% = <strong>$4,614</strong> (DR Interest Expense)<br/>
      • Cash Paid = $100,000 × 4% = <strong>$4,000</strong> (CR Cash)<br/>
      • Discount Amortization = $4,614 − $4,000 = <strong>$614</strong> (CR Discount on Bonds Payable)<br/>
      • Ending Carrying Value = $92,278 + $614 = <strong>$92,892</strong>.
    </div>

    <div class="callout callout-trap">
      <div class="callout-title">CPA Exam Trap: Bond Issuance Costs (ASC 835-30)</div>
      Under current US GAAP, <strong>Debt Issuance Costs</strong> (underwriting, legal printing fees) are presented on the balance sheet as a <strong>direct deduction from the carrying amount of the debt liability</strong> (just like a bond discount), NOT as a separate deferred asset! They increase the effective interest rate over the bond's life.
    </div>
  `,
  mcqs: [
    {
      id: 1,
      topic: "Bonds Payable Effective Interest",
      stem: "On Jan 1, Year 1, Crest Corp. issued $100,000, 6% annual-coupon bonds for $104,212 to yield 5%. Using the effective interest method, what is Interest Expense for Year 1 and Ending Carrying Value at Dec 31, Year 1?",
      options: ["A. $6,000 expense; $103,423 BV", "B. $5,211 expense; $103,423 BV", "C. $5,211 expense; $105,001 BV", "D. $6,000 expense; $104,212 BV"],
      correct: "B",
      solution: "Interest Expense = Beginning BV ($104,212) × Effective Rate (5%) = $5,211. Cash Coupon = $100,000 × 6% = $6,000. Premium Amortization = $6,000 − $5,211 = $789. Ending BV = $104,212 − $789 = $103,423."
    },
    {
      id: 2,
      topic: "Loss Contingencies (ASC 450)",
      stem: "A company is the defendant in a patent lawsuit. Legal counsel advises that an unfavorable judgment is probable and estimates damages anywhere between $300,000 and $900,000, with no point within the range better than any other. What amount should be accrued on Dec 31?",
      options: ["A. $0 (disclose only)", "B. $300,000", "C. $600,000", "D. $900,000"],
      correct: "B",
      solution: "Under US GAAP (ASC 450), when a probable loss falls in a range and all points are equally likely, accrue the minimum ($300,000) and disclose the remaining exposure ($600,000)."
    },
    {
      id: 3,
      topic: "Subsequent Events (ASC 855)",
      stem: "After Dec 31 balance sheet date (before issuance), a company's main manufacturing warehouse burns down in an accidental fire on Jan 18. How should this event be treated in the Dec 31 financial statements?",
      options: ["A. Adjust Dec 31 asset carrying value down to $0", "B. Accrue an estimated loss contingency as of Dec 31", "C. Disclose in footnotes only as a Non-Recognized (Type II) event", "D. Ignore until next year's statements"],
      correct: "C",
      solution: "A post-year-end fire represents a condition that did not exist on Dec 31. It is a Type II Non-Recognized subsequent event requiring footnote disclosure if material, with zero adjustment to Dec 31 balances."
    },
    {
      id: 4,
      topic: "Bonds Issued Between Interest Dates",
      stem: "On April 1, a company issues $200,000 of 6% bonds dated Jan 1 at par plus accrued interest. Interest pays semiannually on Jan 1 and July 1. How much total cash does the issuer receive on April 1?",
      options: ["A. $200,000", "B. $203,000", "C. $206,000", "D. $197,000"],
      correct: "B",
      solution: "3 months accrued interest (Jan–Mar) = $200,000 × 6% × (3/12) = $3,000. Total Cash Received = $200,000 + $3,000 = $203,000 (the buyer receives the full $6,000 coupon on July 1)."
    },
    {
      id: 5,
      topic: "Early Debt Extinguishment",
      stem: "Bonds with a face value of $500,000 and an unamortized premium of $14,000 (plus unamortized debt issuance costs of $4,000) are retired early by paying $505,000 cash. What gain or loss is recognized?",
      options: ["A. $5,000 gain", "B. $5,000 loss", "C. $9,000 gain", "D. $1,000 gain"],
      correct: "A",
      solution: "Net Carrying Value = Face ($500,000) + Unamortized Premium ($14,000) − Unamortized Issuance Costs ($4,000) = $510,000. Extinguishing a $510,000 carrying liability for $505,000 yields a $5,000 Gain."
    }
  ],
  tbs: {
    title: "TBS-04: Warranty Accrual & Bond Extinguishment Schedule",
    prompt: "Atlas Tools offers a 2-year warranty on drills sold in Year 1. Year 1 sales = $2,000,000; expected warranty repair cost = 3% of sales; actual Year 1 warranty cash repairs paid = $24,000. On Dec 31, Year 1, Atlas also retires $400,000 face value bonds (carrying unamortized discount of $18,000) at 98 (98% of face). Compute: (1) Year 1 Warranty Expense, (2) Dec 31 Warranty Liability, and (3) Extinguishment Gain or Loss.",
    solution: [
      "1. Warranty Expense (Matching principle) = 3% × $2,000,000 = $60,000.",
      "2. Ending Warranty Liability = $60,000 accrued − $24,000 actual paid = $36,000.",
      "3. Reacquisition Price = 98% × $400,000 = $392,000. Net Carrying Value = $400,000 − $18,000 Discount = $382,000. Paying $392,000 to settle a $382,000 liability yields a $10,000 Loss on Extinguishment."
    ]
  }
};
