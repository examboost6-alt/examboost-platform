export const ch02 = {
  num: 2,
  area: "AICPA Areas II & III — Working Capital & Revenue Recognition",
  weight: "15–20% High-Yield",
  title: "Cash, Receivables, Inventory & Revenue Recognition (ASC 606)",
  subtitle: "Bank Reconciliations, CECL Credit Losses (ASC 326), FIFO/LIFO Inventory & the 5-Step ASC 606 Model",
  objectives: [
    "Prepare a two-column Bank Reconciliation adjusting both Bank and Book balances to True Cash.",
    "Calculate Credit Loss Expense and ending Allowance using the ASC 326 (CECL) model.",
    "Compare FIFO, LIFO, and Weighted-Average inventory valuation alongside Lower of Cost or NRV.",
    "Execute the 5-step ASC 606 revenue model including standalone selling price (SSP) allocation.",
  ],
  bodyHtml: `
    <h2 class="sec-head">2.1 Cash, Cash Equivalents &amp; Bank Reconciliation</h2>
    <p>
      <strong>Cash Equivalents</strong> are short-term, highly liquid investments with original maturities of <strong>3 months (90 days) or less</strong> from the date of acquisition (not from the balance sheet date) that are readily convertible to known amounts of cash (e.g., 60-day Treasury bills, commercial paper). Restricted cash held for long-term bond sinking funds must be classified separately from unrestricted Cash.
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:50%">Bank Side Adjustments (Per Bank Statement)</th>
          <th style="width:50%">Book Side Adjustments (Per General Ledger)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <strong>(+) Deposits in Transit</strong> (recorded in books, not yet cleared bank)<br/>
            <strong>(−) Outstanding Checks</strong> (issued in books, not yet cleared)<br/>
            <strong>(±) Bank Errors</strong> (bank misposted another customer's check)
          </td>
          <td>
            <strong>(+) Notes / Interest Collected</strong> by bank directly<br/>
            <strong>(−) Bank Service Charges &amp; NSF Checks</strong> (bounced checks)<br/>
            <strong>(±) Book Recording Errors</strong> (e.g., transposition error)
          </td>
        </tr>
        <tr>
          <td><strong>= Adjusted True Bank Balance</strong></td>
          <td><strong>= Adjusted True Book Balance (Reported on B/S)</strong></td>
        </tr>
      </tbody>
    </table>

    <div class="callout callout-trap">
      <div class="callout-title">CPA Exam Trap: Journal Entries from Bank Reconciliation</div>
      Only <strong>Book-side</strong> adjusting items require journal entries! Deposits in transit and outstanding checks are timing differences already recorded on the company's books and never receive a journal entry.
    </div>

    <h2 class="sec-head">2.2 Accounts Receivable &amp; CECL (ASC 326)</h2>
    <p>
      Under <strong>ASC 326 (Current Expected Credit Losses — CECL)</strong>, entities recognize an allowance for lifetime expected credit losses upon initial recognition of trade receivables, rather than waiting for an incurred loss trigger. Receivables are presented on the Balance Sheet at <strong>Net Realizable Value (NRV = Gross AR − Allowance for Credit Losses)</strong>.
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th>Event</th>
          <th>Journal Entry</th>
          <th>Effect on Net AR (NRV)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Year-End Credit Loss Accrual</td>
          <td>DR Credit Loss Expense<br/><span class="je-credit">CR Allowance for Credit Losses</span></td>
          <td><strong>Decreases</strong> Net AR &amp; Net Income</td>
        </tr>
        <tr>
          <td>Write-Off of Specific Uncollectible Account</td>
          <td>DR Allowance for Credit Losses<br/><span class="je-credit">CR Accounts Receivable</span></td>
          <td><strong>NO EFFECT</strong> (Gross AR ↓ &amp; Allowance ↓ equally)</td>
        </tr>
        <tr>
          <td>Recovery of Previously Written-Off Account</td>
          <td>1) DR AR / CR Allowance (reverse write-off)<br/>2) DR Cash / CR AR</td>
          <td><strong>NO EFFECT</strong> on Income; Cash ↑, Net AR ↓</td>
        </tr>
      </tbody>
    </table>

    <h2 class="sec-head">2.3 Inventory Cost Flows &amp; Lower of Cost or NRV (ASC 330)</h2>
    <p>
      Inventory includes all costs necessary to bring goods to condition and location for sale (invoice price + freight-in + insurance in transit − purchase returns/discounts). Period selling costs and abnormal idle facility costs are expensed immediately.
    </p>
    <ul class="compact">
      <li><strong>FIFO (First-In, First-Out):</strong> Ending inventory reflects newest costs (closest to replacement cost); COGS reflects oldest costs. During rising prices, FIFO produces <strong>Higher Net Income</strong> and <strong>Higher Ending Inventory</strong>.</li>
      <li><strong>LIFO (Last-In, First-Out — US GAAP only, prohibited under IFRS):</strong> COGS reflects newest costs; produces lower taxable income during inflation.</li>
      <li><strong>Valuation Rule (ASC 330):</strong> Inventory using <em>FIFO or Weighted Average</em> is valued at <strong>Lower of Cost or Net Realizable Value (LCNRV)</strong>, where NRV = Selling Price − Costs to Complete &amp; Sell. Inventory using <em>LIFO or Retail</em> is valued at Lower of Cost or Market (Market = Replacement Cost bounded by Ceiling [NRV] and Floor [NRV − Normal Profit Margin]).</li>
    </ul>

    <h2 class="sec-head">2.4 Revenue Recognition — ASC 606 Five-Step Model</h2>
    <p>
      ASC 606 establishes a single principles-based framework for recognizing revenue from contracts with customers when (or as) control transfers.
    </p>

    <div class="diagram-card">
      <div class="diagram-caption">Figure 2.1 — ASC 606 Five-Step Revenue Recognition Pipeline</div>
      <svg viewBox="0 0 650 96" style="width:100%;height:auto;" aria-hidden="true">
        <rect x="6" y="14" width="116" height="68" rx="6" fill="#142B50"/>
        <text x="64" y="34" text-anchor="middle" font-size="9" font-weight="800" fill="#FF7014">STEP 1</text>
        <text x="64" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">Identify</text>
        <text x="64" y="63" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">Contract</text>

        <rect x="136" y="14" width="116" height="68" rx="6" fill="#164A83"/>
        <text x="194" y="34" text-anchor="middle" font-size="9" font-weight="800" fill="#38BDF8">STEP 2</text>
        <text x="194" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">Distinct</text>
        <text x="194" y="63" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">Obligations</text>

        <rect x="266" y="14" width="116" height="68" rx="6" fill="#164A83"/>
        <text x="324" y="34" text-anchor="middle" font-size="9" font-weight="800" fill="#38BDF8">STEP 3</text>
        <text x="324" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">Determine</text>
        <text x="324" y="63" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">Trans. Price</text>

        <rect x="396" y="14" width="116" height="68" rx="6" fill="#164A83"/>
        <text x="454" y="34" text-anchor="middle" font-size="9" font-weight="800" fill="#38BDF8">STEP 4</text>
        <text x="454" y="50" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">Allocate via</text>
        <text x="454" y="63" text-anchor="middle" font-size="9" font-weight="700" fill="#FFF">Relative SSP</text>

        <rect x="526" y="14" width="116" height="68" rx="6" fill="#FF7014"/>
        <text x="584" y="34" text-anchor="middle" font-size="9" font-weight="800" fill="#142B50">STEP 5</text>
        <text x="584" y="50" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">Recognize</text>
        <text x="584" y="63" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">On Control</text>
      </svg>
    </div>

    <div class="callout callout-example">
      <div class="callout-title">Worked TBS Example: Standalone Selling Price (SSP) Bundle Allocation</div>
      A software vendor sells an Enterprise License ($100,000 SSP) plus 12-Month Cloud Support ($20,000 SSP) for a combined bundled price of <strong>$108,000</strong>. License transfers on Day 1; Support transfers ratably over 12 months.<br/>
      <strong>Total SSP</strong> = $100,000 + $20,000 = $120,000.<br/>
      <strong>License Allocation</strong> = ($100k / $120k) × $108,000 = <strong>$90,000</strong> (Recognized immediately Day 1).<br/>
      <strong>Support Allocation</strong> = ($20k / $120k) × $108,000 = <strong>$18,000</strong> (Deferred as Contract Liability, recognized $1,500/month).
    </div>
  `,
  mcqs: [
    {
      id: 1,
      topic: "Cash & Bank Reconciliation",
      stem: "A bank statement shows a balance of $48,200. Outstanding checks total $6,500, deposits in transit equal $4,100, and the bank collected a $1,200 note receivable not yet recorded on the company's books. What is the true adjusted cash balance?",
      options: ["A. $45,800", "B. $47,000", "C. $50,600", "D. $44,600"],
      correct: "A",
      solution: "Adjusted Bank Balance = Bank Balance ($48,200) + Deposits in Transit ($4,100) − Outstanding Checks ($6,500) = $45,800. The $1,200 note goes on the Book side, not the Bank side."
    },
    {
      id: 2,
      topic: "Accounts Receivable & Write-Offs",
      stem: "When a company using the allowance method (ASC 326) writes off a specific $4,500 customer account as uncollectible, what is the immediate impact on Net Realizable Value (NRV) of accounts receivable and Net Income?",
      options: ["A. Both decrease by $4,500", "B. NRV unchanged; Net Income decreases by $4,500", "C. Both remain unchanged", "D. NRV decreases; Net Income unchanged"],
      correct: "C",
      solution: "DR Allowance for Credit Losses $4,500 / CR Accounts Receivable $4,500 reduces Gross AR and the contra-asset Allowance equally, leaving Net AR (NRV) and Net Income completely unchanged."
    },
    {
      id: 3,
      topic: "Inventory Valuation (ASC 330)",
      stem: "An item valued under FIFO has a historical cost of $62, selling price of $70, estimated completion & disposal cost of $12, and normal profit margin of $8. What carrying amount should be reported?",
      options: ["A. $62", "B. $58", "C. $50", "D. $70"],
      correct: "B",
      solution: "Under FIFO, inventory is measured at Lower of Cost or NRV. NRV = Selling Price ($70) − Disposal Costs ($12) = $58. Since $58 < Cost ($62), write down to $58."
    },
    {
      id: 4,
      topic: "ASC 606 Over-Time Revenue",
      stem: "A contractor has a fixed-price contract for $5,000,000. In Year 1, costs incurred are $1,600,000 and estimated remaining costs to complete are $2,400,000. Using cost-to-cost input method, how much revenue is recognized in Year 1?",
      options: ["A. $1,600,000", "B. $2,000,000", "C. $2,400,000", "D. $3,333,333"],
      correct: "B",
      solution: "Total estimated cost = $1,600,000 + $2,400,000 = $4,000,000. % Complete = $1.6M / $4.0M = 40%. Year 1 Revenue = 40% × $5,000,000 = $2,000,000."
    },
    {
      id: 5,
      topic: "Consignment Inventory",
      stem: "Company A ships $30,000 of inventory on consignment to Retailer B and pays $1,500 freight-out to deliver it. At year-end, Retailer B has sold 40% of the goods. How much inventory remains on Company A's balance sheet?",
      options: ["A. $18,000", "B. $18,900", "C. $12,600", "D. $0 (Retailer B reports it)"],
      correct: "B",
      solution: "Consignor (Company A) retains legal title until sold. Freight to consignee is inventoriable cost ($30,000 + $1,500 = $31,500). 60% unsold remains in Company A's ending inventory: 60% × $31,500 = $18,900."
    }
  ],
  tbs: {
    title: "TBS-02: CECL Allowance Roll-Forward & ASC 606 Contract Liability",
    prompt: "At Jan 1, NovaTech had Gross AR of $400,000 and Allowance for Credit Losses of $18,000 Cr. During the year: credit sales = $1,200,000, cash collections = $1,050,000, specific write-offs = $22,000, recovery of prior write-off = $4,000. Year-end aging requires an ending Allowance of $24,000. Additionally, NovaTech collected $108,000 upfront on Oct 1 for a bundled machine ($100k SSP, delivered Oct 1) + 12-month maintenance ($20k SSP). Compute: (1) Year-End Credit Loss Expense, (2) Year-End Net AR, and (3) Total Revenue recognized in Q4.",
    solution: [
      "1. Pre-adjustment Allowance balance = $18,000 Cr − $22,000 write-off + $4,000 recovery = $0. Required ending Allowance = $24,000 Cr → Credit Loss Expense = $24,000.",
      "2. Ending Gross AR = $400,000 + $1,200,000 − $1,050,000 − $22,000 = $528,000 (recovery debits AR then cash, net $0). Ending Net AR = $528,000 − $24,000 = $504,000.",
      "3. ASC 606 Allocation: Machine = $90,000 (recognized Oct 1). Maintenance = $18,000 × (3/12 months Oct–Dec) = $4,500. Total Q4 Revenue = $94,500."
    ]
  }
};
