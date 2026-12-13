export const ch01 = {
  num: 1,
  area: "AICPA Area I — Conceptual Framework & Financial Statements",
  weight: "15–20% Core Foundation",
  title: "Conceptual Framework, Financial Statements & Adjusting Entries",
  subtitle: "SFAC No. 8 Qualitative Characteristics, Multi-Step Income Statement, OCI (PUFI), T-Accounts & Accrual Mechanics",
  objectives: [
    "Apply SFAC No. 8 fundamental qualities (Relevance and Faithful Representation) and enhancing characteristics.",
    "Prepare a Multi-Step Income Statement separating Gross Margin, Operating Income, and Income Before Taxes.",
    "Distinguish Net Income from Other Comprehensive Income (OCI) items using the PUFI framework (ASC 220).",
    "Analyze normal debit/credit balances, T-account endings, accrual/deferral adjustments, and capitalization errors.",
  ],
  bodyHtml: `
    <h2 class="sec-head">1.1 FASB Conceptual Framework (SFAC No. 8)</h2>
    <p>
      The Financial Accounting Standards Board (FASB) Conceptual Framework establishes the foundation for U.S. Generally Accepted Accounting Principles (<strong>US GAAP</strong>). Under Statement of Financial Accounting Concepts (SFAC) No. 8, the primary objective of general-purpose financial reporting is to provide financial information useful to existing and potential investors, lenders, and other creditors in making resource-allocation decisions.
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th style="width:24%">Hierarchy Tier</th>
          <th style="width:26%">Characteristic</th>
          <th style="width:50%">Key Components &amp; Exam Application</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Fundamental</strong></td>
          <td>Relevance</td>
          <td>Information capable of making a difference in decisions: <strong>Predictive Value</strong>, <strong>Confirmatory Value</strong>, and entity-specific <strong>Materiality</strong>.</td>
        </tr>
        <tr>
          <td><strong>Fundamental</strong></td>
          <td>Faithful Representation</td>
          <td>Information reflects economic substance over legal form: <strong>Completeness</strong>, <strong>Neutrality</strong> (free from bias), and <strong>Freedom from Error</strong>.</td>
        </tr>
        <tr>
          <td><strong>Enhancing</strong></td>
          <td>VCUT</td>
          <td><strong>V</strong>erifiability, <strong>C</strong>omparability (including Consistency), <strong>U</strong>nderstandability, and <strong>T</strong>imeliness.</td>
        </tr>
        <tr>
          <td><strong>Constraint</strong></td>
          <td>Cost-Benefit</td>
          <td>The benefits of reporting financial information must justify the costs incurred to provide and use it.</td>
        </tr>
      </tbody>
    </table>

    <div class="callout callout-trap">
      <div class="callout-title">CPA Exam Trap: Fundamental vs. Enhancing Characteristics</div>
      Never confuse <strong>Materiality</strong> (an entity-specific aspect of <em>Relevance</em>) with Verifiability or Timeliness (<em>Enhancing</em> characteristics). Likewise, <strong>Conservatism</strong> is no longer listed as a qualitative characteristic under SFAC No. 8 because bias conflicts with Neutrality.
    </div>

    <h2 class="sec-head">1.2 Multi-Step Income Statement &amp; Other Comprehensive Income</h2>
    <p>
      Unlike a single-step income statement that groups all revenues together and subtracts all expenses in one block, a <strong>Multi-Step Income Statement</strong> isolates core operating performance from non-operating financing and investing activities. This distinction is heavily tested in both FAR and BAR simulations.
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th>Line Item / Subtotal</th>
          <th>Illustrative Formula</th>
          <th class="num">Example ($)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Net Sales / Operating Revenue</td>
          <td>Gross Sales − Returns, Allowances &amp; Discounts</td>
          <td class="num">$800,000</td>
        </tr>
        <tr>
          <td>Less: Cost of Goods Sold (COGS)</td>
          <td>Beginning Inventory + Purchases − Ending Inventory</td>
          <td class="num">(400,000)</td>
        </tr>
        <tr>
          <td><strong>Gross Margin (Gross Profit)</strong></td>
          <td><strong>Revenue − Cost of Goods Sold</strong></td>
          <td class="num"><strong>$400,000</strong></td>
        </tr>
        <tr>
          <td>Less: Selling, General &amp; Admin (SG&amp;A)</td>
          <td>Salaries, Rent, Marketing, Depreciation Expense</td>
          <td class="num">(250,000)</td>
        </tr>
        <tr>
          <td><strong>Operating Income (EBIT)</strong></td>
          <td><strong>Gross Margin − Operating Expenses</strong></td>
          <td class="num"><strong>$150,000</strong></td>
        </tr>
        <tr>
          <td>Non-Operating Items (Net)</td>
          <td>Interest Income (+) − Interest Expense (−) ± Disposal Gain/Loss</td>
          <td class="num">(25,000)</td>
        </tr>
        <tr>
          <td><strong>Income Before Taxes (EBT)</strong></td>
          <td><strong>Operating Income ± Non-Operating Items</strong></td>
          <td class="num"><strong>$125,000</strong></td>
        </tr>
        <tr>
          <td>Less: Income Tax Expense (20%)</td>
          <td>Current + Deferred Tax Expense (ASC 740)</td>
          <td class="num">(25,000)</td>
        </tr>
        <tr>
          <td><strong>Net Income (Continuing Operations)</strong></td>
          <td><em>Note: Discontinued Operations reported net of tax below this line</em></td>
          <td class="num"><strong>$100,000</strong></td>
        </tr>
      </tbody>
    </table>

    <div class="callout callout-rule">
      <div class="callout-title">ASC 220 Comprehensive Income — The "PUFI" Mnemonic</div>
      <strong>Comprehensive Income = Net Income + Other Comprehensive Income (OCI)</strong>. Four primary items bypass the Income Statement and flow directly into OCI (net of tax), accumulating in Stockholders' Equity as AOCI:
      <ul class="compact" style="margin-top:4pt;">
        <li><strong>P</strong> — <strong>Pension</strong> adjustments (prior service cost &amp; actuarial gains/losses not yet amortized)</li>
        <li><strong>U</strong> — <strong>Unrealized</strong> holding gains/losses on <strong>Available-for-Sale (AFS) Debt Securities</strong></li>
        <li><strong>F</strong> — <strong>Foreign</strong> currency translation adjustments (Current Rate Method) &amp; certain hedge gains/losses</li>
        <li><strong>I</strong> — <strong>Instrument-specific credit risk</strong> changes on liabilities measured at Fair Value Option</li>
      </ul>
      <em>Critical note:</em> Unrealized gains/losses on Equity Securities (FVTPL) and Trading Debt Securities go directly to <strong>Net Income</strong>, never OCI.
    </div>

    <h2 class="sec-head">1.3 Double-Entry Mechanics, T-Accounts &amp; DEAD CLIC</h2>
    <p>
      Every accounting transaction preserves the fundamental accounting equation:
      <strong>Assets = Liabilities + Stockholders' Equity</strong>. To master T-accounts, journal entries, and error analysis under pressure, apply the <strong>DEAD CLIC</strong> rule for normal balances.
    </p>

    <div class="diagram-card">
      <div class="diagram-caption">Figure 1.1 — Double-Entry Accounting Equation &amp; Normal Balance Blueprint (DEAD CLIC)</div>
      <svg viewBox="0 0 640 165" style="width:100%;height:auto;" aria-hidden="true">
        <rect x="12" y="14" width="295" height="136" rx="8" fill="#EDF7FD" stroke="#164A83" stroke-width="1.4"/>
        <text x="159" y="36" text-anchor="middle" font-size="11.5" font-weight="800" fill="#142B50">NORMAL DEBIT BALANCES (DEAD)</text>
        <line x1="28" y1="45" x2="291" y2="45" stroke="#164A83" stroke-width="1"/>
        <text x="30" y="66" font-size="10.5" font-weight="700" fill="#164A83">D — Dividends / Draws</text>
        <text x="30" y="88" font-size="10.5" font-weight="700" fill="#164A83">E — Expenses (Rent, COGS, Depreciation)</text>
        <text x="30" y="110" font-size="10.5" font-weight="700" fill="#164A83">A — Assets (Cash, AR, Inventory, PP&amp;E)</text>
        <text x="30" y="132" font-size="10.5" font-weight="700" fill="#FF7014">D — Contra-Liabilities / Losses</text>

        <rect x="333" y="14" width="295" height="136" rx="8" fill="#FFF7ED" stroke="#FF7014" stroke-width="1.4"/>
        <text x="480" y="36" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9A3412">NORMAL CREDIT BALANCES (CLIC)</text>
        <line x1="349" y1="45" x2="612" y2="45" stroke="#FF7014" stroke-width="1"/>
        <text x="351" y="66" font-size="10.5" font-weight="700" fill="#9A3412">C — Common Stock / Capital (Equity)</text>
        <text x="351" y="88" font-size="10.5" font-weight="700" fill="#9A3412">L — Liabilities (AP, Notes, Unearned Rev.)</text>
        <text x="351" y="110" font-size="10.5" font-weight="700" fill="#9A3412">I — Income / Revenue / Retained Earnings</text>
        <text x="351" y="132" font-size="10.5" font-weight="700" fill="#164A83">C — Contra-Assets (Accum. Depr., ADA)</text>
      </svg>
    </div>

    <div class="t-account-wrap">
      <div class="t-account">
        <div class="t-account-title">Accounts Payable (Normal Credit)</div>
        <div class="t-account-cols">
          <div class="t-col-dr">
            <div><strong>Debit (−)</strong></div>
            <div>Oct 10: $15,000</div>
            <div>Dec 05: $5,000</div>
            <div style="margin-top:6pt;color:#64748B;">Tot Dr: $20,000</div>
          </div>
          <div class="t-col-cr">
            <div><strong>Credit (+)</strong></div>
            <div>Beg Bal: $50,000</div>
            <div>Nov 12: $20,000</div>
            <div style="margin-top:6pt;color:#142B50;"><strong>End Cr: $50,000</strong></div>
          </div>
        </div>
      </div>
      <div class="t-account">
        <div class="t-account-title">Accumulated Depreciation (Contra-Asset Cr)</div>
        <div class="t-account-cols">
          <div class="t-col-dr">
            <div><strong>Debit (−)</strong></div>
            <div>Disposals: $0</div>
          </div>
          <div class="t-col-cr">
            <div><strong>Credit (+)</strong></div>
            <div>Yrs 1–8 ($25k/yr):</div>
            <div><strong>$200,000 Cr</strong></div>
            <div style="color:#64748B;">(Beg. of Year 9)</div>
          </div>
        </div>
      </div>
    </div>

    <h2 class="sec-head">1.4 Adjusting Entries &amp; Capitalization Error Impact</h2>
    <p>
      Under accrual-basis accounting, revenues are recognized when performance obligations are satisfied and expenses when incurred—regardless of cash timing. Adjusting entries fall into two groups: <strong>Accruals</strong> (cash occurs <em>after</em> recognition) and <strong>Deferrals</strong> (cash occurs <em>before</em> recognition).
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th>Adjustment Type</th>
          <th>Journal Entry</th>
          <th>Financial Statement Effect</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Accrued Revenue (Earned, Cash Pending)</td>
          <td>DR Accounts Receivable<br/><span class="je-credit">CR Service Revenue</span></td>
          <td>Assets ↑, Revenue ↑, <strong>Net Income ↑</strong>, Equity ↑</td>
        </tr>
        <tr>
          <td>Accrued Expense (Incurred, Unpaid)</td>
          <td>DR Salaries / Interest Expense<br/><span class="je-credit">CR Accrued Liabilities Payable</span></td>
          <td>Liabilities ↑, Expenses ↑, <strong>Net Income ↓</strong>, Equity ↓</td>
        </tr>
        <tr>
          <td>Deferred Expense Adjustment (Prepaid Used)</td>
          <td>DR Insurance / Rent Expense<br/><span class="je-credit">CR Prepaid Asset</span></td>
          <td>Assets ↓, Expenses ↑, <strong>Net Income ↓</strong></td>
        </tr>
        <tr>
          <td>Deferred Revenue Earned (Contract Liability)</td>
          <td>DR Unearned Revenue<br/><span class="je-credit">CR Sales / Service Revenue</span></td>
          <td>Liabilities ↓, Revenue ↑, <strong>Net Income ↑</strong></td>
        </tr>
      </tbody>
    </table>

    <div class="callout callout-example">
      <div class="callout-title">Worked Example: Cost Incorrectly Capitalized Instead of Expensed</div>
      Suppose a firm pays $18,000 for routine machine maintenance (should be DR Repairs Expense / CR Cash), but mistakenly records DR Equipment $18,000 / CR Cash $18,000. At year-end (before depreciation):
      <strong>(1) Expenses are understated</strong> by $18,000 → <strong>Net Income is overstated</strong> by $18,000.<br/>
      <strong>(2) Equipment (Assets) is overstated</strong> by $18,000.<br/>
      <strong>(3) Retained Earnings (Owners' Equity) is overstated</strong> by $18,000. <em>Result: Both Assets and Equity are overstated!</em>
    </div>
  `,
  mcqs: [
    {
      id: 1,
      topic: "Income Statement & Operating Income",
      stem: "For the year ended 20X4, Crestline Inc. reported revenue of $800,000, cost of goods sold of $400,000, operating expenses of $250,000, and interest expense of $25,000. What was operating income?",
      options: ["A. $150,000", "B. $400,000", "C. $125,000", "D. $375,000"],
      correct: "A",
      solution: "Gross margin = $800,000 − $400,000 = $400,000. Operating income = $400,000 − $250,000 = $150,000. Interest expense ($25,000) is non-operating and deducted after operating income."
    },
    {
      id: 2,
      topic: "Accrual Adjusting Entries",
      stem: "When a company records an adjusting entry for accrued revenue at year-end, what is the immediate impact on net income and total assets?",
      options: ["A. Assets unchanged; Net income increases", "B. Both Assets and Net income increase", "C. Assets decrease; Net income unchanged", "D. Liabilities increase; Net income decreases"],
      correct: "B",
      solution: "Recording accrued revenue debits Accounts Receivable (+Assets) and credits Revenue (+Net Income)."
    },
    {
      id: 3,
      topic: "Capitalization vs. Expense Error",
      stem: "When a period repair cost is incorrectly capitalized as an asset rather than expensed in Year 1 (ignoring depreciation), what is the balance sheet effect at the end of Year 1?",
      options: ["A. Assets understated; Equity understated", "B. Assets understated; Equity overstated", "C. Assets overstated; Equity understated", "D. Assets overstated; Equity overstated"],
      correct: "D",
      solution: "Capitalizing keeps the item on the balance sheet (+Assets overstated) and omits the expense (+Net Income overstated → +Retained Earnings/Equity overstated)."
    },
    {
      id: 4,
      topic: "Dividends & Statement Impact",
      stem: "Given the entry: DR Dividends $20,000 / CR Cash $20,000, what is the effect on the company's income statement?",
      options: ["A. Net income decreases by $20,000", "B. Operating expenses increase by $20,000", "C. No effect on net income", "D. Other comprehensive income decreases by $20,000"],
      correct: "C",
      solution: "Dividends are distributions of Retained Earnings to shareholders, not expenses. They reduce Equity and Cash (Financing outflow) with zero effect on Net Income."
    },
    {
      id: 5,
      topic: "SFAC No. 8 Framework",
      stem: "Under FASB SFAC No. 8, which pair consists strictly of the two fundamental qualitative characteristics of useful financial information?",
      options: ["A. Comparability and Verifiability", "B. Relevance and Faithful Representation", "C. Materiality and Conservatism", "D. Timeliness and Neutrality"],
      correct: "B",
      solution: "SFAC No. 8 defines Relevance and Faithful Representation as the two fundamental qualitative characteristics; VCUT (Verifiability, Comparability, Understandability, Timeliness) are enhancing characteristics."
    }
  ],
  tbs: {
    title: "TBS-01: Multi-Step Income Statement & Balance Sheet Equation Bridge",
    prompt: "Evergreen Corp. reports total assets of $7,500,000 and stockholders' equity of $4,000,000 at Dec 31. During the year, it recorded Revenue $650,000, COGS $250,000, SG&A $180,000, Interest Expense $20,000, and Unrealized Gain on AFS Debt Securities (net of tax) of $35,000. Compute: (1) Total Liabilities, (2) Gross Margin, (3) Operating Income, and (4) Total Comprehensive Income (ignore tax on pre-tax net income for item 4—assume tax expense is $40,000).",
    solution: [
      "1. Total Liabilities = Assets ($7,500,000) − Equity ($4,000,000) = $3,500,000.",
      "2. Gross Margin = Revenue ($650,000) − COGS ($250,000) = $400,000.",
      "3. Operating Income = Gross Margin ($400,000) − SG&A ($180,000) = $220,000 (Interest Expense excluded).",
      "4. Net Income = ($220,000 − $20,000 Interest) − $40,000 Tax = $160,000. Comprehensive Income = $160,000 + $35,000 (AFS Debt OCI) = $195,000."
    ]
  }
};
