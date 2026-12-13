export const ch08 = {
  num: 8,
  area: "AICPA Area IV — Governmental (GASB) & Not-for-Profit (ASC 958)",
  weight: "10–15% Must-Score",
  title: "Governmental Accounting (GASB) & Not-for-Profits (ASC 958)",
  subtitle: "GRaSPP / SE / CIPPOE Fund Categories, Budgetary & Encumbrance Entries, CAN CPAS RIDE Reconciliation & NFP Donor Restrictions",
  objectives: [
    "Identify the 11 fund types across Governmental (GRaSPP), Proprietary (SE), and Fiduciary (CIPPOE) groups with exact basis & focus.",
    "Record budgetary appropriations, encumbrances, and expenditure transactions in the General Fund.",
    "Reconcile Modified Accrual Governmental Fund Balances to Government-Wide Full Accrual Net Position (CAN CPAS RIDE).",
    "Classify Not-for-Profit Net Assets (With vs. Without Donor Restrictions), Conditional Promises, and Functional Expenses (ASC 958).",
  ],
  bodyHtml: `
    <h2 class="sec-head">8.1 Governmental Fund Architecture (GRaSPP / SE / CIPPOE)</h2>
    <p>
      State and local governmental entities follow GASB standards and organize finances into three distinct fund categories, each governed by its own <strong>Measurement Focus</strong> and <strong>Basis of Accounting</strong>.
    </p>

    <div class="diagram-card">
      <div class="diagram-caption">Figure 8.1 — GASB Fund Accounting Matrix (Focus &amp; Basis of Accounting)</div>
      <svg viewBox="0 0 640 132" style="width:100%;height:auto;" aria-hidden="true">
        <rect x="8" y="14" width="218" height="106" rx="7" fill="#EDF7FD" stroke="#164A83" stroke-width="1.3"/>
        <text x="117" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#142B50">GOVERNMENTAL (GRaSPP)</text>
        <text x="117" y="49" text-anchor="middle" font-size="8.2" font-weight="800" fill="#FF7014">Modified Accrual • Current Fin. Res.</text>
        <text x="18" y="68" font-size="8.3" fill="#334155"><tspan font-weight="800">G</tspan>eneral Fund • <tspan font-weight="800">R</tspan>evenue (Special)</text>
        <text x="18" y="83" font-size="8.3" fill="#334155"><tspan font-weight="800">S</tspan>ervice (Debt) • <tspan font-weight="800">P</tspan>rojects (Capital)</text>
        <text x="18" y="98" font-size="8.3" fill="#334155"><tspan font-weight="800">P</tspan>ermanent Fund (Income spendable)</text>

        <rect x="236" y="14" width="192" height="106" rx="7" fill="#FFF7ED" stroke="#FF7014" stroke-width="1.3"/>
        <text x="332" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9A3412">PROPRIETARY (SE)</text>
        <text x="332" y="49" text-anchor="middle" font-size="8.2" font-weight="800" fill="#164A83">Full Accrual • Economic Resources</text>
        <text x="246" y="70" font-size="8.3" fill="#334155"><tspan font-weight="800">I / S</tspan> — Internal Service Fund</text>
        <text x="246" y="86" font-size="8.1" fill="#64748B">(Motor pool, IT billed to agencies)</text>
        <text x="246" y="103" font-size="8.3" fill="#334155"><tspan font-weight="800">E</tspan> — Enterprise Fund (Water, Airport)</text>

        <rect x="438" y="14" width="194" height="106" rx="7" fill="#142B50"/>
        <text x="535" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#38BDF8">FIDUCIARY (CIPPOE)</text>
        <text x="535" y="49" text-anchor="middle" font-size="8.2" font-weight="800" fill="#FF7014">Full Accrual • Economic Resources</text>
        <text x="448" y="69" font-size="8.3" fill="#E2E8F0"><tspan font-weight="800">C</tspan>ustodial • <tspan font-weight="800">I</tspan>nvestment Trust</text>
        <text x="448" y="85" font-size="8.3" fill="#E2E8F0"><tspan font-weight="800">P</tspan>rivate-Purpose Trust</text>
        <text x="448" y="101" font-size="8.3" fill="#E2E8F0"><tspan font-weight="800">P</tspan>ension &amp; <tspan font-weight="800">O</tspan>PEB <tspan font-weight="800">E</tspan>mployee Trust</text>
      </svg>
    </div>

    <div class="callout callout-rule">
      <div class="callout-title">Modified Accrual (GRaSPP) High-Yield Rules</div>
      1. <strong>Revenues</strong> are recognized when <strong>Measurable and Available</strong> (collected within current period or <strong>60 days</strong> after year-end for property taxes).<br/>
      2. <strong>Expenditures</strong> (NOT expenses) are recorded when liability is incurred—<strong>including capital asset purchases and debt principal repayments!</strong><br/>
      3. General Fund carries <strong>NO Capital Assets</strong> and <strong>NO Long-Term Bonds Payable</strong> on its fund balance sheet; those are added back in the <strong>Government-Wide Statements</strong> (Full Accrual).
    </div>

    <h2 class="sec-head">8.2 Budgetary Accounting, Encumbrances &amp; Reconciliations</h2>
    <table class="data-table">
      <thead>
        <tr>
          <th>Event</th>
          <th>General Fund Journal Entry (Modified Accrual)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Adopt Annual Budget (Estimated Rev $500k &gt; Approp. $480k)</td>
          <td>DR Estimated Revenues Control $500,000<br/><span class="je-credit">CR Appropriations Control $480,000</span><br/><span class="je-credit">CR Budgetary Fund Balance $20,000</span></td>
        </tr>
        <tr>
          <td>Issue Purchase Order ($15,000)</td>
          <td>DR Encumbrances Control $15,000<br/><span class="je-credit">CR Fund Balance — Reserved/Committed for Encumbrances $15,000</span></td>
        </tr>
        <tr>
          <td>Receive Goods &amp; Invoice ($14,800)</td>
          <td>1) Reverse PO: DR Budgetary Encumbrances Reserve $15,000 / CR Encumbrances $15,000<br/>2) Record Voucher: DR Expenditures $14,800 / CR Vouchers Payable $14,800</td>
        </tr>
      </tbody>
    </table>

    <p>
      <strong>Government-Wide Reconciliation (CAN CPAS RIDE):</strong> To convert <em>Governmental Fund Balances</em> to <em>Governmental Activities Net Position</em>: <strong>(+)</strong> Capital Assets net of Accum. Depr., <strong>(+)</strong> Assets/Revenues deferred as "unavailable" (&gt;60 days), <strong>(+)</strong> Internal Service Fund Net Position, <strong>(−)</strong> Noncurrent Debt &amp; Accrued Interest Payable (B bonds, OPEB/Pensions).
    </p>

    <h2 class="sec-head">8.3 Not-for-Profit Accounting (ASC 958)</h2>
    <p>
      Nonprofit organizations prepare three required statements: <strong>Statement of Financial Position</strong>, <strong>Statement of Activities</strong>, and <strong>Statement of Cash Flows</strong> (plus Functional Expense matrix classification separating <em>Program Services</em> from <em>Supporting Services</em> like Management &amp; Fundraising).
    </p>
    <ul class="compact">
      <li><strong>Two Net Asset Classes (ASC 958):</strong> (1) <strong>Net Assets Without Donor Restrictions</strong> (includes board-designated internal funds!) and (2) <strong>Net Assets With Donor Restrictions</strong> (purpose, time, or perpetual endowments).</li>
      <li><strong>Reclassifications:</strong> When donor restrictions are satisfied (or time elapses), cash spent first reduces <em>With Donor Restrictions</em> via <strong>Net Assets Released from Restrictions</strong>; expenses are ALWAYS reported under <strong>Without Donor Restrictions</strong>.</li>
      <li><strong>Donated Services:</strong> Recognize as Contribution Revenue &amp; Expense ONLY if they <strong>(S)</strong> create/enhance nonfinancial assets OR require <strong>(S)</strong> specialized skills provided by professionals that would otherwise need to be purchased (<strong>CPA, Attorney, Architect, Nurse</strong>).</li>
    </ul>
  `,
  mcqs: [
    {
      id: 1,
      topic: "GASB Fund Classification",
      stem: "A city operates a municipal electric utility funded primarily through user charges to external residents. Which fund and accounting basis should be used?",
      options: ["A. Special Revenue Fund — Modified Accrual", "B. Internal Service Fund — Full Accrual", "C. Enterprise Fund — Full Accrual", "D. General Fund — Modified Accrual"],
      correct: "C",
      solution: "Services provided primarily to external public users for user fees are reported in an Enterprise Fund (Proprietary SE group) using Full Accrual & Economic Resources measurement focus."
    },
    {
      id: 2,
      topic: "Modified Accrual 60-Day Rule",
      stem: "Oak City levied $1,000,000 of property taxes for Year 1. By Dec 31, Year 1, $850,000 was collected. An additional $90,000 is collected in Jan–Feb Year 2 (within 60 days), $40,000 is collected in May Year 2, and $20,000 is estimated uncollectible. What property tax revenue is recognized in the General Fund for Year 1?",
      options: ["A. $850,000", "B. $940,000", "C. $980,000", "D. $1,000,000"],
      correct: "B",
      solution: "Under Modified Accrual, property tax revenue is recognized only if collected during Year 1 ($850,000) or within 60 days after year-end ($90,000) = $940,000. The $40,000 collected after 60 days is Deferred Inflow of Resources."
    },
    {
      id: 3,
      topic: "Government-Wide Net Position Reconciliation",
      stem: "At year-end, a city's Governmental Funds report combined Fund Balances of $4,000,000. General Capital Assets cost $6,500,000 (Accum. Depr. $1,500,000), General Obligation Bonds Payable total $2,200,000, and Deferred Inflows for >60-day property taxes equal $150,000. What is Government-Wide Net Position (ignore Internal Service Funds)?",
      options: ["A. $6,950,000", "B. $6,650,000", "C. $8,450,000", "D. $6,800,000"],
      correct: "A",
      solution: "Net Position = Fund Balances ($4,000,000) + Net Capital Assets ($6,500,000 − $1,500,000 = $5,000,000) − Noncurrent Bonds ($2,200,000) + Unavailable 60-day Tax Revenue ($150,000) = $6,950,000."
    },
    {
      id: 4,
      topic: "Not-for-Profit Donated Services",
      stem: "During Year 1, a certified CPA performs free annual financial audit work for a local NFP charity (normal value $12,000), and college students donate 400 hours stuffing fundraising envelopes (value $6,000). How much Contributed Services Revenue does the NFP recognize?",
      options: ["A. $0", "B. $6,000", "C. $12,000", "D. $18,000"],
      correct: "C",
      solution: "Under ASC 958, donated services are recognized only if they require specialized skills held by professionals that the NFP would otherwise purchase ($12,000 CPA audit). General volunteer envelope stuffing is NOT recognized."
    },
    {
      id: 5,
      topic: "NFP Board-Designated Funds",
      stem: "An NFP's Board of Directors votes to set aside $250,000 of unrestricted cash exclusively for a future scholarship endowment. Where is this $250,000 reported?",
      options: ["A. Net Assets With Donor Restrictions", "B. Net Assets Without Donor Restrictions", "C. Deferred Revenue Liability", "D. Fiduciary Custodial Fund"],
      correct: "B",
      solution: "Only EXTERNAL donors can create Donor Restrictions! Internal Board designations remain strictly inside Net Assets Without Donor Restrictions (disclosed in notes/line items)."
    }
  ],
  tbs: {
    title: "TBS-08: NFP Net Assets Classification & General Fund Capital Outlay",
    prompt: "Part A: Hope Charity starts Year 1 with $100,000 Without Donor Restrictions and $40,000 With Donor Restrictions (earmarked for medical supplies). During Year 1: receives $300,000 unrestricted cash donations, receives a $50,000 pledge restricted for Year 2 operations, and spends $35,000 buying and distributing the restricted medical supplies. Compute Year 1-end Without & With Donor Restrictions balances.\nPart B: Maple City's General Fund buys a $120,000 fire truck for cash. State the entry in the General Fund vs. Government-Wide Statements.",
    solution: [
      "Part A: With Donor Restrictions = $40,000 Beg + $50,000 Time-Restricted Year 2 Pledge − $35,000 Released on Medical Supplies = $55,000. Without Donor Restrictions = $100,000 Beg + $300,000 Unrestricted Donations + $35,000 Released − $35,000 Medical Supplies Expense = $400,000.",
      "Part B: General Fund (Modified Accrual) debits Expenditures — Capital Outlay $120,000 / credits Cash $120,000. Government-Wide Statements (Full Accrual) reverse Expenditures and record DR Equipment $120,000 / CR Cash (then depreciate over useful life)."
    ]
  }
};
