export const ch03 = {
  num: 3,
  area: "AICPA Area II — Non-Current Operating Assets",
  weight: "10–15% Core Assets",
  title: "PP&E, Intangibles, Interest Capitalization & Impairment",
  subtitle: "Capitalized Costs, Depreciation Methods, Nonmonetary Exchanges, R&D (ASC 730) & Goodwill Impairment (ASC 350)",
  objectives: [
    "Determine historical cost of Land, Buildings, and Machinery including basket purchases and site prep.",
    "Calculate Avoidable Interest capitalization under ASC 835-20 on self-constructed qualifying assets.",
    "Compute Straight-Line, Double-Declining Balance, and Units-of-Production depreciation & gains/losses on disposal.",
    "Execute US GAAP Two-Step Recoverability & Fair Value Impairment tests for PP&E vs. Goodwill.",
  ],
  bodyHtml: `
    <h2 class="sec-head">3.1 Historical Cost of Property, Plant &amp; Equipment (ASC 360)</h2>
    <p>
      Fixed assets are recorded at historical cost, including all ordinary and necessary expenditures to acquire the asset and ready it for its intended use. When buying multiple assets for a single lump sum (<strong>Basket Purchase</strong>), allocate total cost strictly in proportion to relative <strong>Fair Values</strong>.
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:24%">Asset Category</th>
          <th style="width:48%">Costs Included in Asset Basis</th>
          <th style="width:28%">Costs Excluded / Separate</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Land</strong> (Not Depreciated)</td>
          <td>Purchase price, closing/title fees, surveying, clearing, grading, draining, and old building demolition <strong>net of scrap proceeds</strong>.</td>
          <td>Fences, parking lots, sidewalks, lighting (classified as <strong>Land Improvements</strong> &amp; depreciated).</td>
        </tr>
        <tr>
          <td><strong>Building</strong></td>
          <td>Contract price or construction materials/labor, architect permits, excavation, and avoidable construction interest.</td>
          <td>General administrative overhead (unallocated) and abnormal waste/strikes.</td>
        </tr>
        <tr>
          <td><strong>Machinery</strong></td>
          <td>Invoice price, freight-in, transit insurance, installation, calibration, and initial trial testing costs.</td>
          <td>Post-readiness staff training and routine maintenance after installation.</td>
        </tr>
      </tbody>
    </table>

    <h2 class="sec-head">3.2 Capitalization of Interest (ASC 835-20)</h2>
    <p>
      For discrete self-constructed assets built for a firm's own use (or discrete real estate projects), interest incurred during the active construction period must be capitalized. The amount capitalized equals the <strong>Lesser of Actual Interest Incurred or Avoidable Interest</strong>.
    </p>
    <div class="callout callout-rule">
      <div class="callout-title">ASC 835-20 Avoidable Interest Calculation Steps</div>
      1. Compute <strong>Weighted-Average Accumulated Expenditures (WAAE)</strong> = Σ (Expenditure × Fraction of Year Outstanding).<br/>
      2. Apply the <strong>Specific Construction Borrowing Rate</strong> to WAAE up to the construction loan principal.<br/>
      3. Apply the <strong>Weighted-Average General Debt Rate</strong> to any remaining WAAE above specific construction debt.<br/>
      4. Compare Avoidable Interest vs. Total Actual Interest → <strong>Capitalize the LOWER figure</strong> (credit Interest Expense).
    </div>

    <h2 class="sec-head">3.3 Depreciation Methods &amp; Disposals</h2>
    <table class="data-table">
      <thead>
        <tr>
          <th>Method</th>
          <th>Annual Expense Formula</th>
          <th>Exam Key Rule</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Straight-Line (SL)</strong></td>
          <td>(Cost − Salvage Value) / Useful Life</td>
          <td>Equal expense each full year; prorate partial years by months.</td>
        </tr>
        <tr>
          <td><strong>Double-Declining Balance (DDB)</strong></td>
          <td>(2 / Useful Life) × <strong>Beginning Book Value</strong></td>
          <td><strong>Ignore salvage value</strong> in early years, but never depreciate BV below Salvage Value.</td>
        </tr>
        <tr>
          <td><strong>Sum-of-the-Years'-Digits (SYD)</strong></td>
          <td>(Remaining Life / SYD) × (Cost − Salvage)</td>
          <td>SYD = N(N + 1) / 2. Uses depreciable base (Cost − Salvage).</td>
        </tr>
        <tr>
          <td><strong>Units of Production</strong></td>
          <td>[(Cost − Salvage) / Total Est. Units] × Actual Units</td>
          <td>Variable expense tied strictly to physical output or machine hours.</td>
        </tr>
      </tbody>
    </table>

    <h2 class="sec-head">3.4 Intangible Assets, R&amp;D &amp; Impairment Testing</h2>
    <p>
      Under <strong>ASC 730</strong>, all internal Research &amp; Development costs are <strong>expensed as incurred</strong> unless materials/equipment have alternative future uses. For external-sale software, expense until <strong>Technological Feasibility</strong> is reached, then capitalize coding/testing until release; for internal-use software, expense preliminary stage, capitalize application development, and expense post-implementation training.
    </p>

    <div class="diagram-card">
      <div class="diagram-caption">Figure 3.1 — US GAAP Impairment Test Comparison: Definite-Lived PP&amp;E (ASC 360) vs. Goodwill (ASC 350)</div>
      <svg viewBox="0 0 640 155" style="width:100%;height:auto;" aria-hidden="true">
        <rect x="12" y="14" width="295" height="128" rx="8" fill="#EDF7FD" stroke="#164A83" stroke-width="1.4"/>
        <text x="159" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#142B50">DEFINITE-LIVED PP&amp;E &amp; INTANGIBLES</text>
        <text x="26" y="56" font-size="9.5" font-weight="700" fill="#164A83">Step 1 (Recoverability Test):</text>
        <text x="26" y="71" font-size="9" fill="#334155">Is Undiscounted Future Cash Flows &lt; Carrying Value?</text>
        <text x="26" y="92" font-size="9.5" font-weight="700" fill="#FF7014">Step 2 (Loss Measurement):</text>
        <text x="26" y="107" font-size="9" fill="#334155">Impairment Loss = Carrying Value − Fair Value (PV)</text>
        <text x="26" y="127" font-size="8.5" font-weight="700" fill="#64748B">Held-for-Use Reversal: PROHIBITED under US GAAP</text>

        <rect x="333" y="14" width="295" height="128" rx="8" fill="#FFF7ED" stroke="#FF7014" stroke-width="1.4"/>
        <text x="480" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9A3412">GOODWILL &amp; INDEFINITE INTANGIBLES</text>
        <text x="347" y="56" font-size="9.5" font-weight="700" fill="#9A3412">Reporting Unit Level (Annual + Trigger):</text>
        <text x="347" y="71" font-size="9" fill="#334155">Optional Qualitative ("Step 0") assessment first.</text>
        <text x="347" y="92" font-size="9.5" font-weight="700" fill="#142B50">Quantitative One-Step Test:</text>
        <text x="347" y="107" font-size="9" fill="#334155">Loss = Carrying Value of Unit − Fair Value of Unit</text>
        <text x="347" y="127" font-size="8.5" font-weight="700" fill="#64748B">(Capped at total Goodwill assigned to Reporting Unit)</text>
      </svg>
    </div>
  `,
  mcqs: [
    {
      id: 1,
      topic: "Depreciation & Accumulated Depreciation",
      stem: "A company recognized $25,000 of straight-line depreciation expense in each of the first eight years of an equipment's 10-year useful life. What is the balance of Accumulated Depreciation at the beginning of Year 9?",
      options: ["A. $200,000 debit", "B. $225,000 credit", "C. $175,000 credit", "D. $200,000 credit"],
      correct: "D",
      solution: "Over Years 1–8, total depreciation = 8 × $25,000 = $200,000. Accumulated Depreciation is a contra-asset account with a normal credit balance."
    },
    {
      id: 2,
      topic: "Double-Declining Balance Depreciation",
      stem: "On Jan 1, Year 1, Apex Corp. buys machinery for $100,000 with a $10,000 salvage value and 5-year life using Double-Declining Balance. What is Year 2 depreciation expense?",
      options: ["A. $40,000", "B. $24,000", "C. $21,600", "D. $36,000"],
      correct: "B",
      solution: "DDB Rate = 2 / 5 = 40%. Year 1 Depr = 40% × $100,000 (ignore salvage!) = $40,000 → End Y1 BV = $60,000. Year 2 Depr = 40% × $60,000 = $24,000."
    },
    {
      id: 3,
      topic: "ASC 360 PP&E Impairment",
      stem: "Equipment held for use has a carrying value of $420,000, undiscounted future cash flows of $450,000, and fair value (discounted cash flows) of $380,000. What impairment loss is recognized under US GAAP?",
      options: ["A. $0", "B. $40,000", "C. $70,000", "D. $30,000"],
      correct: "A",
      solution: "Under Step 1 (Recoverability Test), Undiscounted Future Cash Flows ($450,000) exceed Carrying Value ($420,000). The asset passes recoverability, so $0 impairment loss is recorded."
    },
    {
      id: 4,
      topic: "Interest Capitalization (ASC 835-20)",
      stem: "During self-construction of a warehouse, a company had WAAE of $500,000, a specific 8% construction loan of $300,000, and general debt averaging 10%. Actual total interest incurred was $60,000. How much interest is capitalized?",
      options: ["A. $60,000", "B. $44,000", "C. $40,000", "D. $24,000"],
      correct: "B",
      solution: "Avoidable Interest = ($300,000 × 8%) + ($200,000 remaining WAAE × 10%) = $24,000 + $20,000 = $44,000. Lower of Avoidable ($44,000) and Actual ($60,000) = $44,000 capitalized."
    },
    {
      id: 5,
      topic: "Research & Development (ASC 730)",
      stem: "How should a company account for $120,000 paid for laboratory research salaries and $90,000 paid for special testing equipment that has NO alternative future use?",
      options: ["A. Expense $120,000; Capitalize $90,000", "B. Capitalize all $210,000", "C. Expense all $210,000 as R&D", "D. Capitalize $120,000; Expense $90,000"],
      correct: "C",
      solution: "Under ASC 730, R&D equipment that has no alternative future use beyond the specific project must be expensed immediately along with R&D salaries ($210,000 total expense)."
    }
  ],
  tbs: {
    title: "TBS-03: Land/Building Cost Allocation & Nonmonetary Exchange",
    prompt: "Beacon Manufacturing buys land with an existing dilapidated warehouse for $500,000 cash. Legal closing fees are $12,000. Beacon demolishes the old warehouse for $35,000 and sells salvaged steel for $8,000. Beacon builds a new factory (construction $800,000, architect fee $28,000) and installs a paved parking lot ($45,000). Separately, Beacon exchanges an old delivery truck (Cost $80,000, Accum. Depr. $52,000, Fair Value $34,000) plus $16,000 cash for a new forklift in an exchange WITH commercial substance. Compute: (1) Capitalized Land Cost, (2) Capitalized Building Cost, (3) Land Improvements, and (4) Forklift Cost & Disposal Gain.",
    solution: [
      "1. Land Cost = $500,000 + $12,000 closing + $35,000 demolition − $8,000 salvage = $539,000 (not depreciated).",
      "2. Building Cost = $800,000 construction + $28,000 architect = $828,000.",
      "3. Land Improvements = $45,000 (paved parking lot, depreciated separately over improvement life).",
      "4. Truck BV = $80,000 − $52,000 = $28,000. Fair Value Given = $34,000 Truck + $16,000 Cash = $50,000 New Forklift Cost. Recognized Gain = $34,000 FV − $28,000 BV = $6,000."
    ]
  }
};
