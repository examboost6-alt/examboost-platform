export const ch07 = {
  num: 7,
  area: "AICPA Areas I & II — Cash Flows, Investments & Consolidations",
  weight: "15–18% Heavy TBS",
  title: "Statement of Cash Flows (ASC 230) & Consolidations (ASC 805)",
  subtitle: "Indirect & Direct Operating Cash Flows, Debt/Equity Investments, Acquisition Elimination (CAR IN BIG) & Foreign Currency",
  objectives: [
    "Reconcile Net Income to Operating Cash Flows under the Indirect Method (non-cash add-backs, gains/losses, working capital).",
    "Classify Operating, Investing, Financing, and Non-Cash Supplemental activities accurately under US GAAP.",
    "Distinguish Equity Securities (FVTPL), AFS/HTM Debt Securities, and the Equity Method (20–50% influence).",
    "Execute ASC 805 acquisition-date Goodwill/NCI measurement and the CAR IN BIG consolidation elimination entry.",
  ],
  bodyHtml: `
    <h2 class="sec-head">7.1 Statement of Cash Flows — Indirect Operating Method (ASC 230)</h2>
    <p>
      Over 95% of US GAAP companies report Operating Cash Flows using the <strong>Indirect Method</strong>, starting with Net Income and reversing accrual non-cash and non-operating items.
    </p>

    <div class="diagram-card">
      <div class="diagram-caption">Figure 7.1 — Indirect Operating Cash Flow Reconciliation Rules</div>
      <svg viewBox="0 0 640 128" style="width:100%;height:auto;" aria-hidden="true">
        <rect x="8" y="14" width="142" height="98" rx="7" fill="#142B50"/>
        <text x="79" y="40" text-anchor="middle" font-size="10" font-weight="800" fill="#FF7014">START WITH</text>
        <text x="79" y="59" text-anchor="middle" font-size="11" font-weight="800" fill="#FFF">NET INCOME</text>
        <text x="79" y="82" text-anchor="middle" font-size="8" fill="#CBD5E1">Include Interest Paid &amp;</text>
        <text x="79" y="95" text-anchor="middle" font-size="8" fill="#CBD5E1">Interest/Div Rec'd (GAAP)</text>

        <rect x="164" y="14" width="224" height="98" rx="7" fill="#EDF7FD" stroke="#164A83" stroke-width="1.3"/>
        <text x="276" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#142B50">NON-CASH &amp; INVESTING REVERSALS</text>
        <text x="174" y="54" font-size="8.6" font-weight="700" fill="#065F46">(+) Depreciation, Amortization &amp; Bond Disc. Amort.</text>
        <text x="174" y="71" font-size="8.6" font-weight="700" fill="#065F46">(+) Losses on Sale of PP&amp;E / Equity Method Loss</text>
        <text x="174" y="88" font-size="8.6" font-weight="700" fill="#C2410C">(−) Gains on Sale of PP&amp;E / Bond Prem. Amort.</text>
        <text x="174" y="103" font-size="8.2" fill="#475569">(−) Undistributed Equity Method Earnings</text>

        <rect x="402" y="14" width="230" height="98" rx="7" fill="#FFF7ED" stroke="#FF7014" stroke-width="1.3"/>
        <text x="517" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9A3412">WORKING CAPITAL (CURRENT A / L)</text>
        <text x="412" y="55" font-size="8.6" font-weight="700" fill="#C2410C">(−) Increase in Current Asset (AR, Inv, Prepaid)</text>
        <text x="412" y="72" font-size="8.6" font-weight="700" fill="#065F46">(+) Decrease in Current Asset</text>
        <text x="412" y="89" font-size="8.6" font-weight="700" fill="#065F46">(+) Increase in Current Liability (AP, Wages Pay.)</text>
        <text x="412" y="104" font-size="8.6" font-weight="700" fill="#C2410C">(−) Decrease in Current Liability</text>
      </svg>
    </div>

    <div class="callout callout-rule">
      <div class="callout-title">Activity Classification Quick Check (US GAAP vs. Non-Cash)</div>
      • <strong>Operating:</strong> Collections from customers, supplier inventory payments, interest paid, interest &amp; dividends received.<br/>
      • <strong>Investing:</strong> Buying/selling PP&amp;E (full cash proceeds, not just gain!), acquiring HTM/AFS securities, lending principal to others.<br/>
      • <strong>Financing:</strong> Issuing stock, buying Treasury Stock, paying cash dividends, issuing or repaying debt principal, finance lease principal.<br/>
      • <strong>Supplemental Non-Cash:</strong> Buying a building by issuing a mortgage note or common stock (disclosed separately at bottom!).
    </div>

    <h2 class="sec-head">7.2 Investments &amp; Consolidated Financial Statements (ASC 805)</h2>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width:24%">Category</th>
          <th style="width:32%">Balance Sheet Measurement</th>
          <th style="width:44%">Unrealized Gain/Loss &amp; Income Treatment</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Debt — Held-to-Maturity (HTM)</strong></td>
          <td>Amortized Cost (intent &amp; ability to hold)</td>
          <td>No unrealized gains/losses; Interest Income to Net Income.</td>
        </tr>
        <tr>
          <td><strong>Debt — Available-for-Sale (AFS)</strong></td>
          <td>Fair Value</td>
          <td>Unrealized G/L → <strong>OCI</strong>; Interest &amp; Realized G/L → <strong>Net Income</strong>.</td>
        </tr>
        <tr>
          <td><strong>Debt — Trading &amp; All Equity (&lt;20%)</strong></td>
          <td>Fair Value</td>
          <td>Unrealized &amp; Realized G/L + Interest/Dividends → <strong>Net Income</strong>.</td>
        </tr>
        <tr>
          <td><strong>Equity Method (20–50% Influence)</strong></td>
          <td>Cost + % Net Income − % Dividends − Excess Amort.</td>
          <td>Share of Investee NI → Net Income; Cash Dividends REDUCE Investment account!</td>
        </tr>
      </tbody>
    </table>

    <h3 class="sub-head">ASC 805 Acquisition Method &amp; CAR IN BIG Eliminating Entry</h3>
    <p>
      When a Parent acquires <strong>&gt; 50% voting control</strong> of a Subsidiary, consolidate 100% of Subsidiary assets and liabilities at acquisition-date <strong>Fair Value</strong>. Expense all direct acquisition legal/advisory fees immediately; debit stock-issuance registration fees to APIC. Record the acquisition-date eliminating entry using <strong>CAR IN BIG</strong>:
    </p>
    <table class="data-table">
      <thead>
        <tr>
          <th>Account Eliminated / Created</th>
          <th style="width:16%">Dr / Cr</th>
          <th>Consolidation Rule</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>C</strong>ommon Stock (Subsidiary)</td><td>Debit</td><td>Eliminate 100% of Sub equity</td></tr>
        <tr><td><strong>A</strong>PIC (Subsidiary)</td><td>Debit</td><td>Eliminate 100% of Sub APIC</td></tr>
        <tr><td><strong>R</strong>etained Earnings (Subsidiary)</td><td>Debit</td><td>Eliminate 100% of Sub pre-acquisition RE</td></tr>
        <tr><td><strong>IN</strong>vestment in Subsidiary (Parent)</td><td class="je-credit">Credit</td><td>Eliminate Parent's investment carrying amount</td></tr>
        <tr><td><strong>N</strong>oncontrolling Interest (NCI)</td><td class="je-credit">Credit</td><td>Credit Fair Value of Noncontrolling % share (100% − Parent %)</td></tr>
        <tr><td><strong>B</strong>alance Sheet Fair Value Adjustments + <strong>I</strong>dentifiable Intangibles + <strong>G</strong>oodwill</td><td>Debit</td><td>Step up Sub assets to Fair Value; plug excess acquisition price + NCI FV over Net Identifiable Assets FV into <strong>Goodwill</strong> (if bargain purchase &lt; FV, credit Gain in Net Income!)</td></tr>
      </tbody>
    </table>
  `,
  mcqs: [
    {
      id: 1,
      topic: "Statement of Cash Flows — Financing Activities",
      stem: "A company had the following cash transactions: Issued common stock $200,000; Paid loan interest $25,000; Sold land $100,000; Issued note payable $150,000; Paid cash dividends $50,000; Paid inventory suppliers $250,000. What is net cash provided by Financing Activities?",
      options: ["A. $275,000", "B. $350,000", "C. $300,000", "D. $400,000"],
      correct: "C",
      solution: "Financing = +$200,000 (Common Stock) + $150,000 (Note Payable) − $50,000 (Dividends) = $300,000. Interest paid and supplier payments are Operating; land sale is Investing."
    },
    {
      id: 2,
      topic: "Indirect Cash Flows — Depreciation & Current Assets",
      stem: "When preparing the Operating section using the indirect method, which of the following is SUBTRACTED from Net Income?",
      options: ["A. Depreciation expense of $22,000", "B. Loss on sale of equipment of $8,000", "C. Increase in Accounts Payable of $14,000", "D. Increase in Prepaid Insurance of $9,000"],
      correct: "D",
      solution: "Increases in non-cash current assets (such as Prepaid Insurance or Inventory) represent cash outflows not yet deducted in Net Income, so they are subtracted. Depreciation, losses, and increases in AP are added back."
    },
    {
      id: 3,
      topic: "Equity Method Investment (20–50%)",
      stem: "Parent Co. purchases 30% of Associate Co. on Jan 1 for $300,000 (fair value equals book value). During Year 1, Associate earns $100,000 Net Income and declares/pays $40,000 cash dividends. What is Parent's Dec 31 Investment balance?",
      options: ["A. $330,000", "B. $318,000", "C. $300,000", "D. $342,000"],
      correct: "B",
      solution: "Under Equity Method: $300,000 Cost + 30%($100,000 NI = +$30,000) − 30%($40,000 Div = −$12,000) = $318,000."
    },
    {
      id: 4,
      topic: "ASC 805 Acquisition & Transaction Costs",
      stem: "Pinnacle Corp. acquires 80% of Summit Inc. for $880,000 cash when the fair value of Summit's 20% noncontrolling interest is $220,000. Summit's net identifiable assets have a book value of $700,000 and fair value of $950,000. Pinnacle also pays $45,000 in investment banker acquisition fees. How much Goodwill is recorded?",
      options: ["A. $150,000", "B. $195,000", "C. $400,000", "D. $120,000"],
      correct: "A",
      solution: "Implied Total 100% Fair Value = $880,000 (Parent 80%) + $220,000 (NCI 20%) = $1,100,000. Goodwill = $1,100,000 − $950,000 (Net Identifiable Assets FV) = $150,000. Banker fees ($45,000) are expensed immediately, never capitalized."
    },
    {
      id: 5,
      topic: "Foreign Currency Translation vs. Remeasurement",
      stem: "When translating a self-contained foreign subsidiary's statements from its functional currency (EUR) into the parent's reporting currency (USD) using the Current Rate Method, where does the translation adjustment go?",
      options: ["A. Net Income (Foreign Exchange Gain/Loss)", "B. Other Comprehensive Income (OCI)", "C. Cost of Goods Sold", "D. Retained Earnings directly"],
      correct: "B",
      solution: "Translation (Functional Currency → Reporting Currency via Current Rate Method) puts translation adjustments in OCI (PUFI). Remeasurement (Books → Functional Currency via Temporal Method) puts gains/losses directly into Net Income."
    }
  ],
  tbs: {
    title: "TBS-07: Indirect Operating Cash Flow & Intercompany Inventory Elimination",
    prompt: "Part A: Summit Co. reports Net Income of $185,000, Depreciation Expense $42,000, Gain on Sale of Equipment $11,000, AR increased by $16,000, Inventory decreased by $9,000, and AP increased by $13,000. Compute Net Operating Cash Flow.\nPart B: Parent owns 100% of Sub and sold inventory costing $60,000 to Sub for $100,000 during the year. At Dec 31, Sub still holds 25% of that inventory unsold. Compute the Consolidated COGS and Ending Inventory adjustments.",
    solution: [
      "Part A: Operating Cash Flow = $185,000 NI + $42,000 Depr − $11,000 Gain − $16,000 (↑AR) + $9,000 (↓Inv) + $13,000 (↑AP) = $222,000.",
      "Part B: Total Intercompany Sales eliminated = DR Sales $100,000 / CR COGS $100,000. Gross Profit % = ($100k − $60k) / $100k = 40%. Unsold Ending Inventory on Sub's books = 25% × $100,000 = $25,000. Unrealized Gross Profit inside Ending Inventory = 40% × $25,000 = $10,000 → DR COGS $10,000 / CR Ending Inventory $10,000 (net consolidated Inventory = $15,000 historical cost)."
    ]
  }
};
