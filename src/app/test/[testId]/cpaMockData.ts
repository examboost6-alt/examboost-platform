import type { QuestionType } from './mockData';
import { getCpaPaperConfig, type CpaSectionCode } from './cpaBlueprintConfig';
import {
  generateParametricCpaMcq,
  generateParametricCpaTbs,
} from './cpaParametricBank';

export const cpaSubjectsList = ['T1: MCQ', 'T2: MCQ', 'T3: TBS', 'T4: TBS', 'T5: TBS'];

export function getCpaSubjectsForTest(testId: string): string[] {
  return getCpaPaperConfig(testId).testlets.map((t) => t.shortLabel);
}

/**
 * Curated AICPA CPA Evolution Question Bank covering:
 * - Financial Accounting Foundations & FAR (Income Statement, Cash Flows, T-Accounts, Journal Entries, ASC 606, ASC 842, Bonds)
 * - Auditing & Attestation (AUD: AU-C 705 Opinions, Internal Controls, COSO, Sampling, Independence)
 * - Taxation & Regulation (REG: IRC §351, Property §1031, Individual/Entity Tax, Circular 230, Contracts)
 * - Disciplines (BAR, ISC, TCP)
 */
export const CPA_QUESTION_BANK: Omit<QuestionType, 'id'>[] = [
  // =========================================================================
  // FAR — FINANCIAL ACCOUNTING & REPORTING
  // =========================================================================
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Income Statement & Operating Income',
    formula: 'Operating Income = Revenue − COGS − Operating Expenses (Excludes Interest Expense)',
    textEn:
      'For the year ended 20X4, Crestline Merchandising Inc. reported revenue of $800,000, cost of goods sold of $400,000, operating expenses of $250,000, and interest expense of $25,000. What was operating income for the year ended 20X4?',
    textHi:
      'For the year ended 20X4, Crestline Merchandising Inc. reported revenue of $800,000, cost of goods sold of $400,000, operating expenses of $250,000, and interest expense of $25,000. What was operating income for the year ended 20X4?',
    options: [
      { id: 0, textEn: '$150,000', textHi: '$150,000' },
      { id: 1, textEn: '$400,000', textHi: '$400,000' },
      { id: 2, textEn: '$125,000', textHi: '$125,000' },
      { id: 3, textEn: '$375,000', textHi: '$375,000' },
    ],
    correctOption: 0,
    solutionEn:
      'Gross margin = Revenue ($800,000) − Cost of goods sold ($400,000) = $400,000. Subtracting operating expenses ($250,000) yields Operating Income = $150,000. Interest expense ($25,000) is a non-operating financing expense deducted after operating income.',
    mistakeHintEn:
      'Subtracting interest expense ($25,000) produces $125,000 (income before taxes), not operating income.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Statement of Cash Flows — Operating',
    formula: 'Operating Cash Flows: Supplier Inventory Payments, Cash Sales, Interest Paid/Received (US GAAP)',
    textEn:
      'Which cash flow item is classified as an operating activity on a U.S. GAAP statement of cash flows?',
    textHi:
      'Which cash flow item is classified as an operating activity on a U.S. GAAP statement of cash flows?',
    options: [
      { id: 0, textEn: 'Cash received from issuing long-term bonds', textHi: 'Cash received from issuing long-term bonds' },
      { id: 1, textEn: 'Cash paid for common stock dividends', textHi: 'Cash paid for common stock dividends' },
      { id: 2, textEn: 'Cash paid to acquire manufacturing equipment', textHi: 'Cash paid to acquire manufacturing equipment' },
      { id: 3, textEn: 'Cash paid to inventory suppliers', textHi: 'Cash paid to inventory suppliers' },
    ],
    correctOption: 3,
    solutionEn:
      'Cash paid to suppliers for inventory/merchandise directly relates to core revenue-producing operations (Operating Activity). Issuing bonds and paying dividends are Financing; buying equipment is Investing.',
    mistakeHintEn:
      'Acquiring long-lived property/equipment is an Investing outflow, not an Operating cash flow.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Accrual Basis Adjusting Entries',
    formula: 'DR Accrued Revenue (Asset) / CR Service Revenue ⇒ Revenue↑ ⇒ Net Income↑',
    textEn:
      'When a company records an adjusting entry for accrued revenue earned but not yet billed at year-end, what is the immediate impact on net income?',
    textHi:
      'When a company records an adjusting entry for accrued revenue earned but not yet billed at year-end, what is the immediate impact on net income?',
    options: [
      { id: 0, textEn: 'Net income increases.', textHi: 'Net income increases.' },
      { id: 1, textEn: 'Net income equals ending accounts receivable.', textHi: 'Net income equals ending accounts receivable.' },
      { id: 2, textEn: 'Net income remains unchanged.', textHi: 'Net income remains unchanged.' },
      { id: 3, textEn: 'Net income decreases.', textHi: 'Net income decreases.' },
    ],
    correctOption: 0,
    solutionEn:
      'Accruing earned revenue requires debiting Accounts Receivable / Accrued Revenue (Asset↑) and crediting Revenue (Revenue↑). Because Net Income = Revenues − Expenses, increasing Revenue directly increases Net Income.',
    mistakeHintEn:
      'Accrual accounting recognizes revenue when performance obligations are satisfied—not when cash is later collected.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Journal Entries & Financial Statement Effects',
    formula: 'Assets = Liabilities + Equity (Rent Expense reduces Equity/Net Income; Cash Credit reduces Assets)',
    textEn:
      'How does the following journal entry impact the basic financial statements?\nDR Rent Expense $3,000\nCR Cash $3,000',
    textHi:
      'How does the following journal entry impact the basic financial statements?\nDR Rent Expense $3,000\nCR Cash $3,000',
    options: [
      { id: 0, textEn: 'Assets increase, and net income increases.', textHi: 'Assets increase, and net income increases.' },
      { id: 1, textEn: 'Liabilities increase, and net income decreases.', textHi: 'Liabilities increase, and net income decreases.' },
      { id: 2, textEn: 'Assets decrease, and net income is unchanged.', textHi: 'Assets decrease, and net income is unchanged.' },
      { id: 3, textEn: 'Assets decrease, and net income decreases.', textHi: 'Assets decrease, and net income decreases.' },
    ],
    correctOption: 3,
    solutionEn:
      'Crediting Cash ($3,000) reduces an Asset account by $3,000. Debiting Rent Expense ($3,000) increases expenses, decreasing Net Income (and therefore Retained Earnings) by $3,000.',
    mistakeHintEn:
      'Cash payment involves no liability change here—Cash decreases directly on the balance sheet while Rent Expense lowers net income.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Capital Expenditure vs Expense Errors',
    formula: 'Capitalizing an Expense ⇒ Asset↑ (Overstated) & Expense↓ ⇒ Net Income↑ ⇒ Equity↑ (Overstated)',
    textEn:
      'When a routine repair cost is erroneously capitalized as an asset instead of being expensed immediately, what is the resulting effect on the year-end balance sheet?',
    textHi:
      'When a routine repair cost is erroneously capitalized as an asset instead of being expensed immediately, what is the resulting effect on the year-end balance sheet?',
    options: [
      { id: 0, textEn: "Assets are understated, and owners' equity is understated.", textHi: "Assets are understated, and owners' equity is understated." },
      { id: 1, textEn: "Assets are understated, and owners' equity is overstated.", textHi: "Assets are understated, and owners' equity is overstated." },
      { id: 2, textEn: "Assets are overstated, and owners' equity is understated.", textHi: "Assets are overstated, and owners' equity is understated." },
      { id: 3, textEn: "Assets are overstated, and owners' equity is overstated.", textHi: "Assets are overstated, and owners' equity is overstated." },
    ],
    correctOption: 3,
    solutionEn:
      'Recording the cost as Property/Asset leaves Assets too high (overstated). Simultaneously, omitting the repair expense leaves Net Income and Retained Earnings (Owners’ Equity) overstated.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Statement of Cash Flows & Financing Entries',
    formula: 'DR Dividends / CR Cash ⇒ Financing Cash Outflow (Direct reduction of Retained Earnings)',
    textEn:
      'Given the journal entry below, which economic transaction occurred?\nDR Dividends $20,000\nCR Cash $20,000',
    textHi:
      'Given the journal entry below, which economic transaction occurred?\nDR Dividends $20,000\nCR Cash $20,000',
    options: [
      { id: 0, textEn: 'The company issued common stock for $20,000 cash.', textHi: 'The company issued common stock for $20,000 cash.' },
      { id: 1, textEn: 'The company paid $20,000 for operating expenses.', textHi: 'The company paid $20,000 for operating expenses.' },
      { id: 2, textEn: 'The company purchased an investment for $20,000.', textHi: 'The company purchased an investment for $20,000.' },
      { id: 3, textEn: 'The company declared and paid a $20,000 cash dividend.', textHi: 'The company declared and paid a $20,000 cash dividend.' },
    ],
    correctOption: 3,
    solutionEn:
      'Debiting Dividends and crediting Cash records the declaration and immediate payment of a $20,000 cash dividend to stockholders.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'T-Accounts & General Ledger Balances',
    formula: 'Ending Credit Balance (AP) = Beginning Credit + Credits − Debits',
    textEn:
      'An Accounts Payable T-account shows: Credit side: Beg. Bal. $50,000 and Nov. 12 $20,000; Debit side: Oct. 10 $15,000 and Dec. 5 $5,000. What is the ending balance of Accounts Payable?',
    textHi:
      'An Accounts Payable T-account shows: Credit side: Beg. Bal. $50,000 and Nov. 12 $20,000; Debit side: Oct. 10 $15,000 and Dec. 5 $5,000. What is the ending balance of Accounts Payable?',
    options: [
      { id: 0, textEn: '$50,000 debit', textHi: '$50,000 debit' },
      { id: 1, textEn: '$70,000 credit', textHi: '$70,000 credit' },
      { id: 2, textEn: '$50,000 credit', textHi: '$50,000 credit' },
      { id: 3, textEn: '$90,000 credit', textHi: '$90,000 credit' },
    ],
    correctOption: 2,
    solutionEn:
      'Total Credits = $50,000 + $20,000 = $70,000. Total Debits = $15,000 + $5,000 = $20,000. Since Credits exceed Debits by $50,000 (matching normal credit balance of Accounts Payable), Ending Balance = $50,000 credit.',
    mistakeHintEn:
      'Liabilities like Accounts Payable carry a normal CREDIT balance—always double-check debit vs credit side excess.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Accounting Equation & Balance Sheet',
    formula: 'Assets = Liabilities + Owners’ Equity',
    textEn:
      'On December 31, 20X1, Evergreen Horizon Co. reports $7.5 million in total assets and $4.0 million in total owners’ equity. What total liabilities does the company report on December 31, 20X1?',
    textHi:
      'On December 31, 20X1, Evergreen Horizon Co. reports $7.5 million in total assets and $4.0 million in total owners’ equity. What total liabilities does the company report on December 31, 20X1?',
    options: [
      { id: 0, textEn: '$3.5 million', textHi: '$3.5 million' },
      { id: 1, textEn: '$7.5 million', textHi: '$7.5 million' },
      { id: 2, textEn: '$4.0 million', textHi: '$4.0 million' },
      { id: 3, textEn: '$11.5 million', textHi: '$11.5 million' },
    ],
    correctOption: 0,
    solutionEn:
      'Using Assets = Liabilities + Owners’ Equity: $7.5M = Liabilities + $4.0M ⇒ Liabilities = $7.5M − $4.0M = $3.5 million.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Multi-Statement Transaction Impact',
    formula: 'Interest Cash Received: Cash↑ (Asset) | Interest Income↑ (NI) | Operating Inflow↑',
    textEn:
      'Which transaction simultaneously increases total assets, increases net income, and increases cash flows from operating activities?',
    textHi:
      'Which transaction simultaneously increases total assets, increases net income, and increases cash flows from operating activities?',
    options: [
      { id: 0, textEn: 'Cash paid for shareholder dividends', textHi: 'Cash paid for shareholder dividends' },
      { id: 1, textEn: 'Cash received from issuing common stock', textHi: 'Cash received from issuing common stock' },
      { id: 2, textEn: 'Cash paid to purchase merchandise inventory', textHi: 'Cash paid to purchase merchandise inventory' },
      { id: 3, textEn: 'Cash received from interest earned on a note receivable', textHi: 'Cash received from interest earned on a note receivable' },
    ],
    correctOption: 3,
    solutionEn:
      'Receiving cash for earned interest increases Cash (Assets↑), increases Interest Revenue/Net Income (NI↑), and is classified under U.S. GAAP as an Operating Cash Inflow.',
    mistakeHintEn:
      'Issuing stock is a Financing inflow with zero net income impact; paying for inventory swaps Cash for Inventory (neutral total assets) with an operating cash outflow.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Statement of Cash Flows — Financing Activities',
    formula: 'Net Financing CF = +Stock Issued +Debt Borrowed −Dividends Paid −Treasury Stock',
    textEn:
      'During the period, a firm reported:\n• Cash received from issuing common stock: $200,000\n• Cash paid for loan interest: $25,000\n• Cash received from sale of land: $100,000\n• Cash received from issuing a note payable: $150,000\n• Cash paid for dividends: $50,000\n• Cash paid to inventory suppliers: $250,000\nWhat net cash flows provided by financing activities should be reported?',
    textHi:
      'During the period, a firm reported cash flows including $200,000 stock issuance, $25,000 interest paid, $100,000 land sale, $150,000 note payable issued, $50,000 dividends paid, and $250,000 supplier payments. What is net cash provided by financing activities?',
    options: [
      { id: 0, textEn: '$275,000', textHi: '$275,000' },
      { id: 1, textEn: '$350,000', textHi: '$350,000' },
      { id: 2, textEn: '$300,000', textHi: '$300,000' },
      { id: 3, textEn: '$400,000', textHi: '$400,000' },
    ],
    correctOption: 2,
    solutionEn:
      'Financing flows include Stock Issuance (+$200,000) + Note Payable Issued (+$150,000) − Dividends Paid ($50,000) = $300,000. Interest paid and supplier payments are Operating; sale of land is Investing.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Gross Margin Computation',
    formula: 'Gross Margin = Net Sales Revenue − Cost of Goods Sold',
    textEn:
      'For 20X5, a company reported revenue of $650,000, cost of goods sold of $250,000, operating expenses of $180,000, and interest expense of $20,000. What was gross margin for 20X5?',
    textHi:
      'For 20X5, a company reported revenue of $650,000, cost of goods sold of $250,000, operating expenses of $180,000, and interest expense of $20,000. What was gross margin for 20X5?',
    options: [
      { id: 0, textEn: '$220,000', textHi: '$220,000' },
      { id: 1, textEn: '$380,000', textHi: '$380,000' },
      { id: 2, textEn: '$400,000', textHi: '$400,000' },
      { id: 3, textEn: '$200,000', textHi: '$200,000' },
    ],
    correctOption: 2,
    solutionEn:
      'Gross Margin = Revenue ($650,000) − Cost of Goods Sold ($250,000) = $400,000. Operating expenses and interest are deducted below Gross Margin.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Depreciation & Non-Cash Cash Flow Rules',
    formula: 'Depreciation is a Non-Cash Allocation ⇒ Direct Cash Flow Effect = $0',
    textEn:
      'A company records $22,000 of depreciation expense during the year. What is the direct effect of this entry on cash flows?',
    textHi:
      'A company records $22,000 of depreciation expense during the year. What is the direct effect of this entry on cash flows?',
    options: [
      { id: 0, textEn: 'It has no direct effect on cash flows.', textHi: 'It has no direct effect on cash flows.' },
      { id: 1, textEn: 'It directly reduces operating cash outflows.', textHi: 'It directly reduces operating cash outflows.' },
      { id: 2, textEn: 'It increases financing cash flows.', textHi: 'It increases financing cash flows.' },
      { id: 3, textEn: 'It decreases investing cash flows.', textHi: 'It decreases investing cash flows.' },
    ],
    correctOption: 0,
    solutionEn:
      'Depreciation (DR Depreciation Expense / CR Accumulated Depreciation) involves zero cash movement. Under the indirect method, it is added back to Net Income solely to reverse the non-cash deduction.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Dividends & Net Income Relationship',
    formula: 'Dividends = Equity Distribution (Retained Earnings↓), NOT an Income Statement Expense',
    textEn:
      'When a corporation declares and pays cash dividends to its shareholders, what is the effect on net income?',
    textHi:
      'When a corporation declares and pays cash dividends to its shareholders, what is the effect on net income?',
    options: [
      { id: 0, textEn: 'Dividends always equal net income', textHi: 'Dividends always equal net income' },
      { id: 1, textEn: 'Increases net income', textHi: 'Increases net income' },
      { id: 2, textEn: 'No effect on net income', textHi: 'No effect on net income' },
      { id: 3, textEn: 'Decreases net income', textHi: 'Decreases net income' },
    ],
    correctOption: 2,
    solutionEn:
      'Cash dividends reduce Retained Earnings directly on the Statement of Stockholders’ Equity and have zero impact on Net Income.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Accumulated Depreciation Balance',
    formula: 'Accumulated Depreciation = Contra-Asset (Normal Credit Balance)',
    textEn:
      'A machine incurred straight-line depreciation expense of $25,000 per year for each of its first 8 years of useful life. What is the balance of Accumulated Depreciation at the beginning of Year 9?',
    textHi:
      'A machine incurred straight-line depreciation expense of $25,000 per year for each of its first 8 years of useful life. What is the balance of Accumulated Depreciation at the beginning of Year 9?',
    options: [
      { id: 0, textEn: '$200,000 debit', textHi: '$200,000 debit' },
      { id: 1, textEn: '$225,000 credit', textHi: '$225,000 credit' },
      { id: 2, textEn: '$175,000 credit', textHi: '$175,000 credit' },
      { id: 3, textEn: '$200,000 credit', textHi: '$200,000 credit' },
    ],
    correctOption: 3,
    solutionEn:
      'After 8 full years, cumulative depreciation = 8 × $25,000 = $200,000. Because Accumulated Depreciation is a contra-asset account, it carries a normal credit balance ($200,000 credit).',
    mistakeHintEn:
      'Count all 8 completed years (Beginning of Year 9 = End of Year 8), and remember contra-assets carry credit balances.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Normal Balances & Debits/Credits',
    formula: 'Assets & Expenses = Normal Debit | Liabilities, Equity & Revenues = Normal Credit',
    textEn: 'What is the accounting effect of posting a debit entry to an asset account?',
    textHi: 'What is the accounting effect of posting a debit entry to an asset account?',
    options: [
      { id: 0, textEn: 'Revenue increases.', textHi: 'Revenue increases.' },
      { id: 1, textEn: 'A liability increases.', textHi: 'A liability increases.' },
      { id: 2, textEn: 'The asset decreases.', textHi: 'The asset decreases.' },
      { id: 3, textEn: 'The asset increases.', textHi: 'The asset increases.' },
    ],
    correctOption: 3,
    solutionEn:
      'Asset accounts have a normal debit balance; therefore, debiting an asset increases its balance.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Indirect Cash Flows — Working Capital Adjustments',
    formula: 'Indirect Method: Increase in Non-Cash Current Asset ⇒ Subtract from Net Income',
    textEn:
      'When preparing a statement of cash flows using the indirect method, which item is subtracted from net income in the operating activities section?',
    textHi:
      'When preparing a statement of cash flows using the indirect method, which item is subtracted from net income in the operating activities section?',
    options: [
      { id: 0, textEn: 'Increase in accounts payable', textHi: 'Increase in accounts payable' },
      { id: 1, textEn: 'Loss on sale of equipment', textHi: 'Loss on sale of equipment' },
      { id: 2, textEn: 'Depreciation expense', textHi: 'Depreciation expense' },
      { id: 3, textEn: 'Increase in prepaid insurance', textHi: 'Increase in prepaid insurance' },
    ],
    correctOption: 3,
    solutionEn:
      'An increase in a current operating asset such as Prepaid Insurance means more cash was paid upfront than expensed during the period, so the increase is subtracted from Net Income.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'ASC 842 — Initial ROU Asset Measurement',
    formula: 'ROU Asset = Lease Liability + Prepaid Lease + Direct Costs − Lease Incentives',
    textEn:
      'Under ASC 842, a lessee signs a 5-year finance lease (PV of lease payments = $79,854), pays $3,000 initial direct costs, and receives a $1,500 lease incentive at commencement. What is the initial Right-of-Use (ROU) asset?',
    textHi:
      'Under ASC 842, a lessee signs a 5-year finance lease (PV of lease payments = $79,854), pays $3,000 initial direct costs, and receives a $1,500 lease incentive at commencement. What is the initial Right-of-Use (ROU) asset?',
    options: [
      { id: 0, textEn: '$81,354', textHi: '$81,354' },
      { id: 1, textEn: '$79,854', textHi: '$79,854' },
      { id: 2, textEn: '$82,854', textHi: '$82,854' },
      { id: 3, textEn: '$78,354', textHi: '$78,354' },
    ],
    correctOption: 0,
    solutionEn:
      'Initial ROU Asset = Lease Liability ($79,854) + Initial Direct Costs ($3,000) − Lease Incentives Received ($1,500) = $81,354.',
  },
  {
    subject: 'FAR',
    type: 'Numerical',
    topic: 'ASC 606 — Standalone Selling Price Allocation (TBS Computation)',
    formula: 'Allocated Price = Contract Total × (Obligation SSP / Sum of SSPs)',
    textEn:
      'TBS Exhibit Summary: Apex Corp. enters a $120,000 contract to deliver Hardware (Standalone Selling Price $90,000) and 12-Month Support (SSP $60,000). Both are distinct performance obligations. Enter the dollar amount allocated to Hardware on delivery (numeric, no $ sign).',
    textHi:
      'TBS Exhibit Summary: Apex Corp. enters a $120,000 contract to deliver Hardware (Standalone Selling Price $90,000) and 12-Month Support (SSP $60,000). Both are distinct performance obligations. Enter the dollar amount allocated to Hardware on delivery (numeric, no $ sign).',
    correctAnswer: '72000',
    solutionEn:
      'Total SSP = $90,000 + $60,000 = $150,000. Hardware share = $90,000 / $150,000 = 60%. Allocated transaction price = 60% × $120,000 = $72,000.',
  },
  {
    subject: 'FAR',
    type: 'Numerical',
    topic: 'Bonds Payable — Straight-Line / Effective Interest Expense',
    formula: 'Semiannual Cash Interest = Face × (Stated Rate / 2); Carrying × (Market Rate / 2)',
    textEn:
      'TBS Computation: On Jan 1, Year 1, a company issues $500,000 face-value, 6% bonds (interest paid Jan 1 & Jul 1) at a discount for $460,000 to yield 8%. Calculate the interest expense recognized for the first 6 months ended June 30, Year 1 under the effective-interest method.',
    textHi:
      'TBS Computation: On Jan 1, Year 1, a company issues $500,000 face-value, 6% bonds (interest paid Jan 1 & Jul 1) at a discount for $460,000 to yield 8%. Calculate the interest expense recognized for the first 6 months ended June 30, Year 1 under the effective-interest method.',
    correctAnswer: '18400',
    solutionEn:
      'Effective Interest Expense = Carrying Value ($460,000) × (Effective Annual Rate 8% / 2) = $460,000 × 4% = $18,400. (Cash paid = $500,000 × 3% = $15,000; discount amortized = $3,400.)',
  },

  // =========================================================================
  // AUD — AUDITING & ATTESTATION
  // =========================================================================
  {
    subject: 'AUD',
    type: 'MCQ',
    topic: 'AU-C 705 — Modified Opinions Matrix',
    formula: 'Material + Pervasive GAAP Departure ⇒ Adverse Opinion',
    textEn:
      'During the audit of a nonissuer, the auditor discovers a GAAP departure in inventory costing that is both material and pervasive across the financial statements. Management refuses to adjust. Which audit opinion should be issued?',
    textHi:
      'During the audit of a nonissuer, the auditor discovers a GAAP departure in inventory costing that is both material and pervasive across the financial statements. Management refuses to adjust. Which audit opinion should be issued?',
    options: [
      { id: 0, textEn: 'Adverse Opinion', textHi: 'Adverse Opinion' },
      { id: 1, textEn: 'Qualified Opinion', textHi: 'Qualified Opinion' },
      { id: 2, textEn: 'Disclaimer of Opinion', textHi: 'Disclaimer of Opinion' },
      { id: 3, textEn: 'Unmodified Opinion with Emphasis-of-Matter', textHi: 'Unmodified Opinion with Emphasis-of-Matter' },
    ],
    correctOption: 0,
    solutionEn:
      'Under AU-C 705, a known GAAP misstatement that is both material and pervasive requires an Adverse Opinion. Disclaimer applies to pervasive scope limitations (lack of evidence).',
  },
  {
    subject: 'AUD',
    type: 'MCQ',
    topic: 'Internal Control — Segregation of Duties (ARC)',
    formula: 'Segregate Authorization, Recordkeeping & Custody across separate employees',
    textEn:
      'To achieve effective segregation of duties in the payroll and revenue cycles, which three functions must be separated among different employees?',
    textHi:
      'To achieve effective segregation of duties in the payroll and revenue cycles, which three functions must be separated among different employees?',
    options: [
      { id: 0, textEn: 'Authorization, Recording, and Custody of assets', textHi: 'Authorization, Recording, and Custody of assets' },
      { id: 1, textEn: 'Billing, Shipping, and Marketing', textHi: 'Billing, Shipping, and Marketing' },
      { id: 2, textEn: 'Budgeting, Tax Filing, and Audit Planning', textHi: 'Budgeting, Tax Filing, and Audit Planning' },
      { id: 3, textEn: 'Hiring, Onboarding, and Exit Interviews', textHi: 'Hiring, Onboarding, and Exit Interviews' },
    ],
    correctOption: 0,
    solutionEn:
      'Classic internal control framework requires separating Authorization (approving transactions), Recording (general ledger entry), and Custody (physical access to cash/inventory/checks).',
  },
  {
    subject: 'AUD',
    type: 'MCQ',
    topic: 'Audit Risk Model',
    formula: 'Audit Risk = Inherent Risk × Control Risk × Detection Risk',
    textEn:
      'When an auditor lowers the assessed level of control risk (after tests of controls demonstrate strong operating effectiveness), what is the impact on acceptable detection risk and substantive testing?',
    textHi:
      'When an auditor lowers the assessed level of control risk (after tests of controls demonstrate strong operating effectiveness), what is the impact on acceptable detection risk and substantive testing?',
    options: [
      { id: 0, textEn: 'Acceptable detection risk increases; less intensive substantive testing is required.', textHi: 'Acceptable detection risk increases; less intensive substantive testing is required.' },
      { id: 1, textEn: 'Acceptable detection risk decreases; more substantive testing is required.', textHi: 'Acceptable detection risk decreases; more substantive testing is required.' },
      { id: 2, textEn: 'Inherent risk automatically drops to zero.', textHi: 'Inherent risk automatically drops to zero.' },
      { id: 3, textEn: 'All substantive procedures can be eliminated.', textHi: 'All substantive procedures can be eliminated.' },
    ],
    correctOption: 0,
    solutionEn:
      'Because AR = IR × CR × DR, lower Control Risk (CR↓) allows higher acceptable Detection Risk (DR↑), enabling smaller sample sizes or less year-end substantive testing (though substantive testing for material classes is never eliminated completely).',
  },
  {
    subject: 'AUD',
    type: 'MCQ',
    topic: 'AICPA Code of Professional Conduct — Independence',
    formula: 'Direct Financial Interest in an Attest Client ALWAYS impairs independence (regardless of materiality)',
    textEn:
      'A newly hired staff accountant on the San Diego office audit team (a covered member on an attest engagement) purchases 10 shares of common stock in the audit client worth $250. Does this impair AICPA independence?',
    textHi:
      'A newly hired staff accountant on the San Diego office audit team (a covered member on an attest engagement) purchases 10 shares of common stock in the audit client worth $250. Does this impair AICPA independence?',
    options: [
      { id: 0, textEn: 'Yes — any direct financial interest by a covered member impairs independence regardless of materiality.', textHi: 'Yes — any direct financial interest by a covered member impairs independence regardless of materiality.' },
      { id: 1, textEn: 'No — the $250 amount is immaterial to the accountant’s net worth.', textHi: 'No — the $250 amount is immaterial to the accountant’s net worth.' },
      { id: 2, textEn: 'No — unless the accountant is an Audit Partner.', textHi: 'No — unless the accountant is an Audit Partner.' },
      { id: 3, textEn: 'Only if the shares exceed 5% of total shares.', textHi: 'Only if the shares exceed 5% of total shares.' },
    ],
    correctOption: 0,
    solutionEn:
      'Under the AICPA Independence Rule, ANY direct financial interest in an attest client held by a covered member impairs independence, no matter how immaterial the dollar amount.',
  },
  {
    subject: 'AUD',
    type: 'MCQ',
    topic: 'Assertions & Substantive Vouching vs Tracing',
    formula: 'Vouching (Ledger → Source) tests Existence/Occurrence | Tracing (Source → Ledger) tests Completeness',
    textEn:
      'An auditor selects recorded sales invoices from the sales journal and vouches them back to customer shipping bills of lading. Which assertion is primarily tested?',
    textHi:
      'An auditor selects recorded sales invoices from the sales journal and vouches them back to customer shipping bills of lading. Which assertion is primarily tested?',
    options: [
      { id: 0, textEn: 'Occurrence / Existence', textHi: 'Occurrence / Existence' },
      { id: 1, textEn: 'Completeness', textHi: 'Completeness' },
      { id: 2, textEn: 'Valuation and Allocation', textHi: 'Valuation and Allocation' },
      { id: 3, textEn: 'Understandability and Classification', textHi: 'Understandability and Classification' },
    ],
    correctOption: 0,
    solutionEn:
      'Working backward from recorded accounting entries (Sales Journal) to underlying physical source evidence (Bills of Lading) is VOUCHING, which detects overstatements and verifies Occurrence/Existence.',
  },

  // =========================================================================
  // REG — TAXATION & REGULATION
  // =========================================================================
  {
    subject: 'REG',
    type: 'Numerical',
    topic: 'IRC §351 — Corporate Formation Boot Gain',
    formula: 'Recognized Gain = min(Realized Gain, Cash/FMV Boot Received)',
    textEn:
      'TBS Computation: Maya transfers equipment (FMV $100,000, adjusted basis $40,000) to newly formed Delta Corp. in exchange for 90% voting stock ($85,000) plus $15,000 cash. Under IRC §351(b), calculate Maya’s recognized gain in USD (numeric, no $ sign).',
    textHi:
      'TBS Computation: Maya transfers equipment (FMV $100,000, adjusted basis $40,000) to newly formed Delta Corp. in exchange for 90% voting stock ($85,000) plus $15,000 cash. Under IRC §351(b), calculate Maya’s recognized gain in USD (numeric, no $ sign).',
    correctAnswer: '15000',
    solutionEn:
      'Control test (≥80%) is met since Maya owns 90%. Realized Gain = $100,000 − $40,000 = $60,000. Under IRC §351(b), Recognized Gain = Lesser of Realized Gain ($60,000) or Boot Received ($15,000) = $15,000.',
  },
  {
    subject: 'REG',
    type: 'MCQ',
    topic: 'Individual Tax — Charitable Contribution Deduction Floor/Ceiling',
    formula: 'Qualified Cash Gifts to Public Charities generally capped at 60% of AGI',
    textEn:
      'An individual taxpayer with Adjusted Gross Income (AGI) of $100,000 donates $70,000 in cash to a qualified 501(c)(3) public charity and itemizes deductions. Ignoring temporary law changes, what is the maximum charitable contribution deduction allowed in the current year?',
    textHi:
      'An individual taxpayer with Adjusted Gross Income (AGI) of $100,000 donates $70,000 in cash to a qualified 501(c)(3) public charity and itemizes deductions. What is the maximum charitable deduction allowed in the current year?',
    options: [
      { id: 0, textEn: '$60,000 (with $10,000 carried forward 5 years)', textHi: '$60,000 (with $10,000 carried forward 5 years)' },
      { id: 1, textEn: '$70,000 full deduction', textHi: '$70,000 full deduction' },
      { id: 2, textEn: '$30,000', textHi: '$30,000' },
      { id: 3, textEn: '$50,000', textHi: '$50,000' },
    ],
    correctOption: 0,
    solutionEn:
      'Cash contributions to public charities are limited to 60% of AGI ($100,000 × 60% = $60,000). The excess $10,000 carries forward up to 5 years.',
  },
  {
    subject: 'REG',
    type: 'MCQ',
    topic: 'IRC §1031 — Like-Kind Exchanges',
    formula: 'Qualified Real Property held for Trade/Business/Investment qualifies; Inventory & Stocks excluded',
    textEn:
      'Which asset exchange qualifies for nonrecognition treatment as a like-kind exchange under IRC §1031?',
    textHi:
      'Which asset exchange qualifies for nonrecognition treatment as a like-kind exchange under IRC §1031?',
    options: [
      { id: 0, textEn: 'Commercial warehouse building exchanged for raw investment land', textHi: 'Commercial warehouse building exchanged for raw investment land' },
      { id: 1, textEn: 'Delivery trucks exchanged for heavy forklifts', textHi: 'Delivery trucks exchanged for heavy forklifts' },
      { id: 2, textEn: 'Common stock of Apple exchanged for common stock of Microsoft', textHi: 'Common stock of Apple exchanged for common stock of Microsoft' },
      { id: 3, textEn: 'Retail merchandise inventory swapped with another dealer', textHi: 'Retail merchandise inventory swapped with another dealer' },
    ],
    correctOption: 0,
    solutionEn:
      'Since TCJA, IRC §1031 nonrecognition applies exclusively to real property held for productive use in a trade/business or investment (such as improved commercial buildings exchanged for unimproved US real estate). Personal property, securities, and inventory are excluded.',
  },
  {
    subject: 'REG',
    type: 'MCQ',
    topic: 'Circular 230 — Tax Preparer Ethics',
    formula: 'Practitioner must promptly advise client of known noncompliance or error',
    textEn:
      'While reviewing a client’s prior-year tax return, a CPA discovers that the client omitted $40,000 of taxable freelance income. Under Treasury Department Circular 230, what must the CPA do?',
    textHi:
      'While reviewing a client’s prior-year tax return, a CPA discovers that the client omitted $40,000 of taxable freelance income. Under Treasury Department Circular 230, what must the CPA do?',
    options: [
      { id: 0, textEn: 'Promptly advise the client of the omission and recommend corrective action (filing an amended return).', textHi: 'Promptly advise the client of the omission and recommend corrective action (filing an amended return).' },
      { id: 1, textEn: 'Unilaterally file an amended return and notify the IRS immediately.', textHi: 'Unilaterally file an amended return and notify the IRS immediately.' },
      { id: 2, textEn: 'Ignore the error if the client promises not to repeat it next year.', textHi: 'Ignore the error if the client promises not to repeat it next year.' },
      { id: 3, textEn: 'Offset the prior error silently on the current year return.', textHi: 'Offset the prior error silently on the current year return.' },
    ],
    correctOption: 0,
    solutionEn:
      'Under Circular 230 (§10.21), a practitioner must promptly advise the client of noncompliance or error and explain the consequences/corrective action, without unilaterally reporting confidential client matters to the IRS.',
  },
  {
    subject: 'REG',
    type: 'MCQ',
    topic: 'Partnership Basis Ordering Rules',
    formula: 'Ending Basis = Beg Basis + Share of Income + Debt Increase − Distributions − Losses (≥ 0)',
    textEn:
      'Jordan starts Year 1 with an outside tax basis of $30,000 in ABC Partnership. During Year 1, ABC allocates $18,000 of ordinary income and distributes $12,000 cash to Jordan, with no partnership debt changes. What is Jordan’s ending outside basis?',
    textHi:
      'Jordan starts Year 1 with an outside tax basis of $30,000 in ABC Partnership. During Year 1, ABC allocates $18,000 of ordinary income and distributes $12,000 cash to Jordan. What is Jordan’s ending outside basis?',
    options: [
      { id: 0, textEn: '$36,000', textHi: '$36,000' },
      { id: 1, textEn: '$48,000', textHi: '$48,000' },
      { id: 2, textEn: '$18,000', textHi: '$18,000' },
      { id: 3, textEn: '$24,000', textHi: '$24,000' },
    ],
    correctOption: 0,
    solutionEn:
      'Partnership basis increases first for income ($30,000 + $18,000 = $48,000), then decreases for distributions ($48,000 − $12,000 = $36,000).',
  },

  // =========================================================================
  // DISCIPLINE — BAR / ISC / TCP
  // =========================================================================
  {
    subject: 'Discipline',
    type: 'Numerical',
    topic: 'BAR — Break-Even Units Computation',
    formula: 'Break-Even Units = Fixed Costs / (Selling Price per Unit − Variable Cost per Unit)',
    textEn:
      'BAR TBS Calculation: A manufacturing division has annual fixed overhead of $420,000. Product sells for $85 per unit and incurs $50 variable cost per unit. Calculate the break-even sales volume in units.',
    textHi:
      'BAR TBS Calculation: A manufacturing division has annual fixed overhead of $420,000. Product sells for $85 per unit and incurs $50 variable cost per unit. Calculate the break-even sales volume in units.',
    correctAnswer: '12000',
    solutionEn:
      'Contribution Margin per unit = $85 − $50 = $35. Break-Even Units = $420,000 / $35 = 12,000 units.',
  },
  {
    subject: 'Discipline',
    type: 'MCQ',
    topic: 'ISC — SOC 1 vs SOC 2 Reporting Controls',
    formula: 'SOC 1 = ICFR (Financial Reporting Controls) | SOC 2 = Trust Services Criteria (Security/Availability)',
    textEn:
      'A payroll SaaS provider is asked by user entities’ financial statement auditors for a report covering controls relevant to user entities’ Internal Control over Financial Reporting (ICFR). Which report is most appropriate?',
    textHi:
      'A payroll SaaS provider is asked by user entities’ financial statement auditors for a report covering controls relevant to user entities’ Internal Control over Financial Reporting (ICFR). Which report is most appropriate?',
    options: [
      { id: 0, textEn: 'SOC 1 Type II Report', textHi: 'SOC 1 Type II Report' },
      { id: 1, textEn: 'SOC 3 General Use Report', textHi: 'SOC 3 General Use Report' },
      { id: 2, textEn: 'SOC 2 Privacy Only Report', textHi: 'SOC 2 Privacy Only Report' },
      { id: 3, textEn: 'ISO 27001 Marketing Seal', textHi: 'ISO 27001 Marketing Seal' },
    ],
    correctOption: 0,
    solutionEn:
      'SOC 1 specifically addresses service organization controls relevant to user entities’ Internal Control over Financial Reporting (ICFR). Type II additionally tests operating effectiveness over a period.',
  },
  {
    subject: 'Discipline',
    type: 'MCQ',
    topic: 'TCP — S-Corporation vs C-Corporation Distribution Rules',
    formula: 'S-Corp AAA Distributions are Tax-Free up to Stock Basis (No Double Tax)',
    textEn:
      'Which entity attribute distinguishes an S-Corporation from a C-Corporation regarding federal income taxation of profits?',
    textHi:
      'Which entity attribute distinguishes an S-Corporation from a C-Corporation regarding federal income taxation of profits?',
    options: [
      { id: 0, textEn: 'S-Corporations generally pass income and losses directly through to shareholders’ K-1s, avoiding entity-level corporate tax.', textHi: 'S-Corporations generally pass income and losses directly through to shareholders’ K-1s, avoiding entity-level corporate tax.' },
      { id: 1, textEn: 'S-Corporations may issue unlimited preferred stock classes to nonresident aliens.', textHi: 'S-Corporations may issue unlimited preferred stock classes to nonresident aliens.' },
      { id: 2, textEn: 'S-Corporations pay a mandatory 21% federal entity tax before distributions.', textHi: 'S-Corporations pay a mandatory 21% federal entity tax before distributions.' },
      { id: 3, textEn: 'S-Corporations cannot deduct officer reasonable compensation.', textHi: 'S-Corporations cannot deduct officer reasonable compensation.' },
    ],
    correctOption: 0,
    solutionEn:
      'Under Subchapter S, ordinary business income flows through on Schedule K-1 to shareholders based on daily stock ownership percentages, avoiding double taxation.',
  },
  {
    subject: 'Discipline',
    type: 'MCQ',
    topic: 'BAR — Weighted Average Cost of Capital (WACC)',
    formula: 'WACC = (wₑ × rₑ) + (w_d × r_d × (1 − Tax Rate))',
    textEn:
      'A company finances operations with 60% equity (cost of equity = 12%) and 40% debt (pre-tax cost of debt = 5%). If the corporate marginal tax rate is 20%, what is the company’s WACC?',
    textHi:
      'A company finances operations with 60% equity (cost of equity = 12%) and 40% debt (pre-tax cost of debt = 5%). If the corporate marginal tax rate is 20%, what is the company’s WACC?',
    options: [
      { id: 0, textEn: '8.8%', textHi: '8.8%' },
      { id: 1, textEn: '9.2%', textHi: '9.2%' },
      { id: 2, textEn: '7.2%', textHi: '7.2%' },
      { id: 3, textEn: '10.0%', textHi: '10.0%' },
    ],
    correctOption: 0,
    solutionEn:
      'After-tax cost of debt = 5% × (1 − 0.20) = 4.0%. WACC = (0.60 × 12%) + (0.40 × 4.0%) = 7.2% + 1.6% = 8.8%.',
  },
  // =========================================================================
  // HARDEST PROMETRIC VISUAL EXHIBIT & DIAGRAM QUESTIONS (MCQ + TBS)
  // =========================================================================
  {
    subject: 'FAR',
    type: 'MCQ',
    diagramId: 'cpa-diag-taccount-ap',
    topic: 'T-Accounts & General Ledger Exhibits',
    formula: 'Ending Credit Balance = Beginning Cr + Credit Purchases − Debit Payments/Returns',
    textEn:
      'Refer to Exhibit 1 (General Ledger T-Account: Accounts Payable). Based on all postings shown in the ledger exhibit, what is the adjusted ending balance of Accounts Payable at December 31?',
    textHi:
      'Refer to Exhibit 1 (General Ledger T-Account: Accounts Payable). Based on all postings shown in the ledger exhibit, what is the adjusted ending balance of Accounts Payable at December 31?',
    options: [
      { id: 0, textEn: '$50,000 Credit Balance', textHi: '$50,000 Credit Balance' },
      { id: 1, textEn: '$50,000 Debit Balance', textHi: '$50,000 Debit Balance' },
      { id: 2, textEn: '$70,000 Credit Balance', textHi: '$70,000 Credit Balance' },
      { id: 3, textEn: '$30,000 Credit Balance', textHi: '$30,000 Credit Balance' },
    ],
    correctOption: 0,
    solutionEn:
      'Accounts Payable has a normal credit balance. Total Credits = $50,000 Beg Bal + $20,000 Nov 12 Credit Invoice = $70,000. Total Debits = $15,000 Oct 10 + $5,000 Dec 05 = $20,000. Net Ending Balance = $70,000 − $20,000 = $50,000 Credit.',
    mistakeHintEn:
      'Accounts Payable is a liability (normal credit balance), so excess credits remain a Credit balance—never Debit.',
  },
  {
    subject: 'FAR',
    type: 'Numerical',
    diagramId: 'cpa-diag-asc842-lease',
    topic: 'ASC 842 — Initial ROU Asset Measurement (Hard TBS)',
    formula: 'Initial ROU Asset = PV Lease Liability + Initial Direct Costs + Prepayments − Lease Incentives',
    textEn:
      'Task-Based Simulation (Exhibit): Review the ASC 842 Lease Commencement Bridge diagram above. Ignoring property tax reimbursements by the lessor ($4,200) and unrelated already-excluded legal fees, enter the exact dollar amount (numbers only, no commas) of the Initial Right-of-Use (ROU) Asset capitalized on Day 1.',
    textHi:
      'Task-Based Simulation (Exhibit): Review the ASC 842 Lease Commencement Bridge diagram above. Ignoring property tax reimbursements by the lessor ($4,200) and unrelated already-excluded legal fees, enter the exact dollar amount (numbers only, no commas) of the Initial Right-of-Use (ROU) Asset capitalized on Day 1.',
    correctAnswer: '190000',
    solutionEn:
      'Initial ROU Asset = PV Lease Liability ($186,400) + Initial Direct Cost & Prepayment ($11,600) − Lease Incentive Received ($8,000) = $190,000. Executory property taxes ($4,200) paid by the lessor do not enter the initial ROU asset.',
    mistakeHintEn:
      'Remember to SUBTRACT lease incentives received ($8,000) and exclude lessor-paid property taxes ($4,200).',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    diagramId: 'cpa-diag-asc606-bundle',
    topic: 'ASC 606 — Bundled Multi-Obligation Revenue (Hard Exhibit)',
    formula: 'Point-in-Time Q4 Rev = Allocated Hardware + Allocated Calibration + Earned Oct–Dec Cloud Telemetry (3/12)',
    textEn:
      'Examine the ASC 606 Multi-Obligation Contract Exhibit ($270,000 upfront cash collected Oct 1 for $300,000 total SSP). Assuming calendar year-end December 31 and straight-line cloud telemetry over 12 months, how much TOTAL revenue is recognized in the calendar year ended December 31?',
    textHi:
      'Examine the ASC 606 Multi-Obligation Contract Exhibit ($270,000 upfront cash collected Oct 1 for $300,000 total SSP). Assuming calendar year-end December 31 and straight-line cloud telemetry over 12 months, how much TOTAL revenue is recognized in the calendar year ended December 31?',
    options: [
      { id: 0, textEn: '$216,000', textHi: '$216,000' },
      { id: 1, textEn: '$229,500', textHi: '$229,500' },
      { id: 2, textEn: '$243,000', textHi: '$243,000' },
      { id: 3, textEn: '$270,000', textHi: '$270,000' },
    ],
    correctOption: 1,
    solutionEn:
      'Transaction price is 90% of SSP ($270k / $300k). Hardware (Oct 1) = 90% × $210,000 = $189,000. Calibration (Oct 1) = 90% × $30,000 = $27,000. Cloud Telemetry = 90% × $60,000 = $54,000 annual; 3 months (Oct–Dec) = $54,000 × (3/12) = $13,500. Total Year-End Revenue = $189,000 + $27,000 + $13,500 = $229,500.',
    mistakeHintEn:
      'Total Hardware + Calibration ($216,000) omits the 3 months earned on the Cloud Telemetry obligation ($13,500) from Oct 1 to Dec 31.',
  },
  {
    subject: 'FAR',
    type: 'Numerical',
    diagramId: 'cpa-diag-bond-amort',
    topic: 'Bonds Payable — Effective Interest Carrying Value (Hard Exhibit)',
    formula: 'Jun 30 Ending BV = Jan 1 Proceeds + (Jan 1 Proceeds × Semi-Annual Effective Yield − Semi-Annual Cash Coupon)',
    textEn:
      'Task-Based Simulation (Exhibit): Using the Bond Effective Interest Schedule exhibit ($500,000 face, 6% stated rate paying $15,000 semiannually, issued Jan 1 for $462,380 to yield 8% annual market rate = 4% semiannually), enter the exact whole-dollar Carrying Value on June 30 after the first interest payment (round to nearest dollar, no commas).',
    textHi:
      'Task-Based Simulation (Exhibit): Using the Bond Effective Interest Schedule exhibit ($500,000 face, 6% stated rate paying $15,000 semiannually, issued Jan 1 for $462,380 to yield 8% annual market rate = 4% semiannually), enter the exact whole-dollar Carrying Value on June 30 after the first interest payment (round to nearest dollar, no commas).',
    correctAnswer: '465875',
    solutionEn:
      'Period 1 Interest Expense = $462,380 × 4% (semiannual yield) = $18,495.20 (rounded $18,495). Cash Coupon Paid = $15,000. Discount Amortization = $18,495 − $15,000 = $3,495. Jun 30 Ending Carrying Value = $462,380 + $3,495 = $465,875.',
    mistakeHintEn:
      'Remember to use the semiannual effective yield (4%), not the annual 8% rate, on the Jan 1 carrying value ($462,380).',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    diagramId: 'cpa-diag-cashflow-bridge',
    topic: 'ASC 230 — Multi-Adjustment Indirect Operating Cash Flows (Hard)',
    formula: 'CFO = Net Income + Depr + Disc. Amort − Gain − ↑AR − ↑Prepaid + ↑AP − ↓Unearned',
    textEn:
      'Using all comparative figures in the Indirect Cash Flow Reconciliation Exhibit ($240,000 GAAP Net Income; excludes Financing dividends), what is Net Cash Provided by Operating Activities under ASC 230?',
    textHi:
      'Using all comparative figures in the Indirect Cash Flow Reconciliation Exhibit ($240,000 GAAP Net Income; excludes Financing dividends), what is Net Cash Provided by Operating Activities under ASC 230?',
    options: [
      { id: 0, textEn: '$245,000', textHi: '$245,000' },
      { id: 1, textEn: '$215,000', textHi: '$215,000' },
      { id: 2, textEn: '$273,000', textHi: '$273,000' },
      { id: 3, textEn: '$259,000', textHi: '$259,000' },
    ],
    correctOption: 0,
    solutionEn:
      'CFO = $240,000 (NI) − $14,000 (Gain) + $38,000 (Depr) + $6,000 (Bond Disc Amort) − $28,000 (↑AR) − $9,000 (↑Prepaid) + $19,000 (↑AP) − $7,000 (↓Unearned) = $245,000. Cash dividends paid ($30,000) belong strictly to Financing.',
    mistakeHintEn:
      '$215,000 erroneously deducts Financing cash dividends ($30,000) from Operating Cash Flows.',
  },
  {
    subject: 'FAR',
    type: 'Numerical',
    diagramId: 'cpa-diag-consolidation-carinbig',
    topic: 'ASC 805 — Consolidation Goodwill & CAR IN BIG (Hard TBS)',
    formula: 'Goodwill = (Parent Price + NCI FV) − (Sub Book Equity + Asset FV Step-Ups)',
    textEn:
      'Task-Based Simulation (Exhibit): Analyze the ASC 805 Acquisition Structure Exhibit ($960k Parent 80% cash + $240k NCI 20% FV, $50k banker advisory fees, $820k Sub BV + $140k PP&E Step-Up + $90k Unrecorded Brand Intangible). Enter the exact Goodwill (dollars only, no commas) recognized on the Consolidated Balance Sheet at acquisition.',
    textHi:
      'Task-Based Simulation (Exhibit): Analyze the ASC 805 Acquisition Structure Exhibit ($960k Parent 80% cash + $240k NCI 20% FV, $50k banker advisory fees, $820k Sub BV + $140k PP&E Step-Up + $90k Unrecorded Brand Intangible). Enter the exact Goodwill (dollars only, no commas) recognized on the Consolidated Balance Sheet at acquisition.',
    correctAnswer: '150000',
    solutionEn:
      'Implied 100% Consideration = $960,000 + $240,000 = $1,200,000. Net Identifiable Assets Fair Value = $820,000 BV + $140,000 PP&E Step-Up + $90,000 Identifiable Brand = $1,050,000. Goodwill = $1,200,000 − $1,050,000 = $150,000. Direct M&A advisory fees ($50,000) are expensed immediately under ASC 805.',
    mistakeHintEn:
      'Do not capitalize the $50,000 banker advisory fees, and remember to recognize the $90,000 identifiable brand intangible separately from Goodwill.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    diagramId: 'cpa-diag-deferred-tax',
    topic: 'ASC 740 — Multi-Rate Deferred Tax Expense & Liability (Hard)',
    formula: 'Current Tax Payable = Taxable Income × Current 21% | Net Deferred = (DTL − DTA) × Reversal 25%',
    textEn:
      'Refer to the ASC 740 Book-to-Tax Reconciliation Exhibit ($600,000 GAAP income; current rate 21%; enacted Year 2 rate 25% when all temporary differences reverse). Ignoring Valuation Allowances, what is Total GAAP Income Tax Expense for Year 1?',
    textHi:
      'Refer to the ASC 740 Book-to-Tax Reconciliation Exhibit ($600,000 GAAP income; current rate 21%; enacted Year 2 rate 25% when all temporary differences reverse). Ignoring Valuation Allowances, what is Total GAAP Income Tax Expense for Year 1?',
    options: [
      { id: 0, textEn: '$111,300', textHi: '$111,300' },
      { id: 1, textEn: '$119,700', textHi: '$119,700' },
      { id: 2, textEn: '$121,300', textHi: '$121,300' },
      { id: 3, textEn: '$132,500', textHi: '$132,500' },
    ],
    correctOption: 2,
    solutionEn:
      'Taxable Income = $600,000 − $30,000 (Muni Perm) − $80,000 (MACRS excess) + $40,000 (Warranty) = $530,000. Current Tax = $530,000 × 21% = $111,300. Year-End Net DTL (measured at 25% reversal rate) = ($80,000 × 25% = $20,000 DTL) − ($40,000 × 25% = $10,000 DTA) = +$10,000 Net Deferred Tax Expense. Total Tax Expense = $111,300 + $10,000 = $121,300.',
    mistakeHintEn:
      '$119,700 mistakenly measures Year 1 DTA/DTL using the current 21% rate instead of the 25% enacted rate in effect during Year 2 reversal.',
  },
  {
    subject: 'AUD',
    type: 'MCQ',
    diagramId: 'cpa-diag-auc705-matrix',
    topic: 'AU-C 705 — Pervasive GAAP Departure vs. Scope Limitation (Hard)',
    formula: 'Pervasive GAAP Misstatement = Adverse | Pervasive Scope Limitation = Disclaimer',
    textEn:
      'Using the AU-C 705 Decision Flowchart Exhibit: During an audit of a nonissuer, an inventory fire destroyed 65% of physical warehouse records, leaving the auditor unable to obtain sufficient appropriate audit evidence for Inventory and Cost of Goods Sold (representing 62% of total assets). Management refuses to adjust or reconstruct records. Which opinion must the auditor issue?',
    textHi:
      'Using the AU-C 705 Decision Flowchart Exhibit: During an audit of a nonissuer, an inventory fire destroyed 65% of physical warehouse records, leaving the auditor unable to obtain sufficient appropriate audit evidence for Inventory and Cost of Goods Sold (representing 62% of total assets). Management refuses to adjust or reconstruct records. Which opinion must the auditor issue?',
    options: [
      { id: 0, textEn: 'Adverse Opinion', textHi: 'Adverse Opinion' },
      { id: 1, textEn: 'Disclaimer of Opinion', textHi: 'Disclaimer of Opinion' },
      { id: 2, textEn: 'Qualified Opinion ("Except for")', textHi: 'Qualified Opinion ("Except for")' },
      { id: 3, textEn: 'Unmodified with Going-Concern Paragraph', textHi: 'Unmodified with Going-Concern Paragraph' },
    ],
    correctOption: 1,
    solutionEn:
      'Destroyed accounting records prevent obtaining sufficient evidence → Scope Limitation (not a known GAAP departure). Because Inventory and COGS affect 62% of total assets and permeate income/working capital, it is BOTH material AND pervasive → Disclaimer of Opinion.',
    mistakeHintEn:
      'An Adverse opinion is strictly for pervasive GAAP misstatements, whereas a pervasive Scope Limitation requires a Disclaimer.',
  },
  {
    subject: 'REG',
    type: 'Numerical',
    diagramId: 'cpa-diag-irc351-exchange',
    topic: 'IRC §351 & §357(c) — Corporate Formation Gain Recognition (Hard)',
    formula: 'Recognized Gain = Cash Boot Received + Excess of Liabilities Assumed Over Shareholder Tax Basis',
    textEn:
      'Task-Based Simulation (Exhibit): Examine the IRC §351 Transfer & §357(c) Debt Relief Exhibit (Asset FMV $150k, Basis $45k, Mortgage Assumed $65k, Stock FMV $75k, Cash Boot $10k, Control 90%). Assuming a valid business purpose, enter the exact total Recognized Gain (dollars only, no commas) reported by the shareholder.',
    textHi:
      'Task-Based Simulation (Exhibit): Examine the IRC §351 Transfer & §357(c) Debt Relief Exhibit (Asset FMV $150k, Basis $45k, Mortgage Assumed $65k, Stock FMV $75k, Cash Boot $10k, Control 90%). Assuming a valid business purpose, enter the exact total Recognized Gain (dollars only, no commas) reported by the shareholder.',
    correctAnswer: '30000',
    solutionEn:
      'Control (90% ≥ 80%) qualifies under §351. Realized Gain = ($75k Stock + $10k Cash + $65k Debt Relief) − $45k Basis = $105,000. Two sources of gain recognition apply: (1) Cash boot received = $10,000 (§351(b)), AND (2) Excess liability assumed over adjusted basis = $65,000 − $45,000 = $20,000 (§357(c)). Total Recognized Gain = $10,000 + $20,000 = $30,000.',
    mistakeHintEn:
      'Under IRC §357(c), whenever assumed debt ($65k) exceeds transferred property basis ($45k), that excess ($20k) triggers additional taxable gain on top of any cash boot ($10k).',
  },
  {
    subject: 'Discipline',
    type: 'Numerical',
    diagramId: 'cpa-diag-gasb-funds',
    topic: 'BAR / GASB — Government-Wide Net Position Reconciliation (Hard)',
    formula: 'Net Position = Fund Bal + Net Cap Assets + Unavailable Def. Inflows + Internal Service NP − LT Debt',
    textEn:
      'Task-Based Simulation (Exhibit): Review the GASB CAN CPAS RIDE Reconciliation Exhibit above. Calculate Governmental Activities Net Position on the Government-Wide Statement of Net Position (exclude proprietary Water Utility Enterprise Fund). Enter exact dollar figure without commas.',
    textHi:
      'Task-Based Simulation (Exhibit): Review the GASB CAN CPAS RIDE Reconciliation Exhibit above. Calculate Governmental Activities Net Position on the Government-Wide Statement of Net Position (exclude proprietary Water Utility Enterprise Fund). Enter exact dollar figure without commas.',
    correctAnswer: '10200000',
    solutionEn:
      'Governmental Activities Net Position = $5,400,000 (Fund Balance) + $8,200,000 (Net Capital Assets) + $180,000 (Unavailable Tax Revenue added back under Full Accrual) + $320,000 (Internal Service Fund consolidated with Governmental) − $3,900,000 (General Obligation Debt & Accrued Interest) = $10,200,000. Enterprise Water Fund ($1.5M) reports in Business-Type Activities.',
    mistakeHintEn:
      'Do NOT include the Enterprise Fund ($1.5M) in Governmental Activities, and do remember to ADD back unavailable 60-day deferred inflows ($180,000).',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Diluted EPS — Convertible Bonds & Treasury Stock Combo (Hard)',
    formula: 'Diluted EPS = (NI − Pref Div + After-Tax Bond Int) / (WASO + Net Options + Converted Bond Shares)',
    textEn:
      'Delta Corp. had 100,000 common shares outstanding all year, Net Income of $440,000 (20% tax rate), $60,000 cumulative preferred dividends (undeclared), 10,000 stock options (strike $20, avg market $25), and $1,000,000 of 5% convertible bonds (convertible into 25,000 common shares). What is Diluted EPS?',
    textHi:
      'Delta Corp. had 100,000 common shares outstanding all year, Net Income of $440,000 (20% tax rate), $60,000 cumulative preferred dividends (undeclared), 10,000 stock options (strike $20, avg market $25), and $1,000,000 of 5% convertible bonds (convertible into 25,000 common shares). What is Diluted EPS?',
    options: [
      { id: 0, textEn: '$3.80', textHi: '$3.80' },
      { id: 1, textEn: '$3.31', textHi: '$3.31' },
      { id: 2, textEn: '$3.36', textHi: '$3.36' },
      { id: 3, textEn: '$3.78', textHi: '$3.78' },
    ],
    correctOption: 1,
    solutionEn:
      'Basic EPS = ($440,000 − $60,000) / 100,000 = $3.80. Step 1 Options (most dilutive): +[10,000 − ($200k/$25)] = +2,000 shares → $380,000 / 102,000 = $3.73. Step 2 Convertible Bonds: Incremental = [$1M × 5% × (1−0.20)] / 25,000 = $40,000 / 25,000 = $1.60 (< $3.73, dilutive!). Final Diluted EPS = ($380,000 + $40,000) / (100,000 + 2,000 + 25,000) = $420,000 / 127,000 = $3.307 → $3.31.',
  },
  {
    subject: 'FAR',
    type: 'MCQ',
    topic: 'Accounting Changes & Restatements (ASC 250 — Hard)',
    formula: 'FIFO → Weighted Avg = Retrospective | SL/DDB Switch = Prospective | Prior Error = Restatement',
    textEn:
      'In Year 3, Meridian Co. switched from Double-Declining Balance to Straight-Line depreciation on existing fleet vehicles (resulting in $28,000 lower depreciation for Year 3) and also discovered that Year 1 ending inventory had been overstated by $40,000. How are these two items reported under ASC 250?',
    textHi:
      'In Year 3, Meridian Co. switched from Double-Declining Balance to Straight-Line depreciation on existing fleet vehicles (resulting in $28,000 lower depreciation for Year 3) and also discovered that Year 1 ending inventory had been overstated by $40,000. How are these two items reported under ASC 250?',
    options: [
      { id: 0, textEn: 'Both adjusted retrospectively to Year 3 Beginning Retained Earnings', textHi: 'Both adjusted retrospectively to Year 3 Beginning Retained Earnings' },
      { id: 1, textEn: 'Depreciation switch: Prospective; Inventory error: Restatement of Beginning RE (if comparative Years 1–2 affected)', textHi: 'Depreciation switch: Prospective; Inventory error: Restatement of Beginning RE (if comparative Years 1–2 affected)' },
      { id: 2, textEn: 'Depreciation switch: Cumulative catch-up in Net Income; Inventory error: Prospective', textHi: 'Depreciation switch: Cumulative catch-up in Net Income; Inventory error: Prospective' },
      { id: 3, textEn: 'Both accounted for prospectively in Year 3 and future years', textHi: 'Both accounted for prospectively in Year 3 and future years' },
    ],
    correctOption: 1,
    solutionEn:
      'Under ASC 250, a change in depreciation method is a Change in Accounting Estimate effected by a change in principle → Prospective. An inventory misstatement in Year 1 is an Error Correction → Prior-Period Restatement.',
  },
  {
    subject: 'AUD',
    type: 'MCQ',
    topic: 'Audit Sampling — Monetary Unit Sampling Upper Misstatement Limit (Hard)',
    formula: 'Tolerable Misstatement Compare: Total Projected Misstatement + Allowance for Sampling Risk vs Tolerable',
    textEn:
      'In Monetary Unit Sampling (MUS) of a $2,000,000 receivable population with a $90,000 Tolerable Misstatement and $50,000 sampling interval, an auditor finds a single account with a book value of $25,000 and audited value of $15,000. Using a 3.0 reliability factor for basic precision and a 1.75 incremental expansion factor, what is the Projected Misstatement (before basic precision) for this item?',
    textHi:
      'In Monetary Unit Sampling (MUS) of a $2,000,000 receivable population with a $90,000 Tolerable Misstatement and $50,000 sampling interval, an auditor finds a single account with a book value of $25,000 and audited value of $15,000. Using a 3.0 reliability factor for basic precision and a 1.75 incremental expansion factor, what is the Projected Misstatement (before basic precision) for this item?',
    options: [
      { id: 0, textEn: '$10,000', textHi: '$10,000' },
      { id: 1, textEn: '$20,000', textHi: '$20,000' },
      { id: 2, textEn: '$35,000', textHi: '$35,000' },
      { id: 3, textEn: '$40,000', textHi: '$40,000' },
    ],
    correctOption: 1,
    solutionEn:
      'Because Book Value ($25,000) < Sampling Interval ($50,000), compute the Tainting % = ($25,000 − $15,000) / $25,000 = 40%. Projected Misstatement = Tainting % (40%) × Sampling Interval ($50,000) = $20,000.',
  },
  {
    subject: 'REG',
    type: 'MCQ',
    topic: 'Partnership Liquidating Distribution & Outside Basis (Hard)',
    formula: 'Hot Assets (§751) vs Liquidating Basis Recovery: Substituted Outside Basis Assigned to Distributed Property',
    textEn:
      'Elena has an outside tax basis of $50,000 in her partnership interest. In a complete liquidating distribution (no §751 hot assets), she receives $18,000 cash and equipment with an inside partnership basis of $42,000 (FMV $60,000). What is Elena’s recognized gain/loss and her tax basis in the equipment?',
    textHi:
      'Elena has an outside tax basis of $50,000 in her partnership interest. In a complete liquidating distribution (no §751 hot assets), she receives $18,000 cash and equipment with an inside partnership basis of $42,000 (FMV $60,000). What is Elena’s recognized gain/loss and her tax basis in the equipment?',
    options: [
      { id: 0, textEn: '$0 Gain; Equipment basis = $32,000', textHi: '$0 Gain; Equipment basis = $32,000' },
      { id: 1, textEn: '$0 Gain; Equipment basis = $42,000', textHi: '$0 Gain; Equipment basis = $42,000' },
      { id: 2, textEn: '$10,000 Gain; Equipment basis = $42,000', textHi: '$10,000 Gain; Equipment basis = $42,000' },
      { id: 3, textEn: '$0 Gain; Equipment basis = $60,000', textHi: '$0 Gain; Equipment basis = $60,000' },
    ],
    correctOption: 0,
    solutionEn:
      'In a complete liquidation, cash received ($18,000) does not exceed outside basis ($50,000), so $0 gain/loss is recognized. The remaining outside basis ($50,000 − $18,000 = $32,000) absorbs the substituted basis of the equipment (even though inside basis was $42,000) so Elena’s ending partnership interest basis hits zero.',
  },
];

function hashTestSeed(str: string): number {
  let h = 17;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) % 100000;
  }
  return h;
}

function matchesCpaSection(qSubject: string, targetSec: CpaSectionCode): boolean {
  if (targetSec === 'FAR') return qSubject === 'FAR';
  if (targetSec === 'AUD') return qSubject === 'AUD';
  if (targetSec === 'REG') return qSubject === 'REG';
  return qSubject === 'Discipline' || qSubject === 'FAR' || qSubject === 'REG';
}

export function getCpaMockQuestions(testId: string): QuestionType[] {
  const cfg = getCpaPaperConfig(testId);
  const paperIdxMatch = cfg.paperTitle.match(/(\d+)\s*$/);
  const numMatch = testId.toLowerCase().match(/test-(\d+)/);
  const gIdx = paperIdxMatch
    ? Math.max(1, parseInt(paperIdxMatch[1], 10))
    : numMatch
      ? Math.max(1, parseInt(numMatch[1], 10))
      : 1;
  // Normalize seed by paperKind + section + local index so Basic/Premium share Elite's first N papers identically
  const canonicalSeedKey = `cpa-${cfg.paperKind}-${cfg.sectionCode}-${gIdx}`;
  const seedBase = hashTestSeed(canonicalSeedKey);

  // Normalize static curated bank to 1-based option IDs
  const normalizedStatic = CPA_QUESTION_BANK.map((q) => ({
    ...q,
    options: q.options?.map((opt, oIdx) => ({
      ...opt,
      id: oIdx + 1,
    })),
    correctOption:
      typeof q.correctOption === 'number' ? q.correctOption + 1 : undefined,
  }));

  // Partition static pool by matching CPA section + prioritize Visual Exhibit/Diagram items
  const sectionStaticMcqs = normalizedStatic.filter(
    (q) => q.type === 'MCQ' && matchesCpaSection(q.subject, cfg.sectionCode)
  );
  const sectionStaticTbs = normalizedStatic.filter(
    (q) => q.type === 'Numerical' && matchesCpaSection(q.subject, cfg.sectionCode)
  );

  // Sort diagrams first, then deterministically shift/rotate per test index so all 80 tests differ from Q1 onward!
  sectionStaticMcqs.sort((a, b) => (b.diagramId ? 1 : 0) - (a.diagramId ? 1 : 0));
  sectionStaticTbs.sort((a, b) => (b.diagramId ? 1 : 0) - (a.diagramId ? 1 : 0));

  if (gIdx === 1 && testId.toLowerCase().includes('basic') && sectionStaticMcqs.length > 0) {
    const opIncIdx = sectionStaticMcqs.findIndex((q) =>
      q.topic?.includes('Operating Income')
    );
    if (opIncIdx > 0) {
      const [opQ] = sectionStaticMcqs.splice(opIncIdx, 1);
      sectionStaticMcqs.unshift(opQ);
    }
  } else if (gIdx > 1 && sectionStaticMcqs.length > 1) {
    const shift = ((gIdx - 1) * 7 + Math.floor((gIdx - 1) / 3)) % sectionStaticMcqs.length;
    sectionStaticMcqs.push(...sectionStaticMcqs.splice(0, shift));
  }

  if (gIdx > 1 && sectionStaticTbs.length > 1) {
    const tShift = ((gIdx - 1) * 3 + Math.floor((gIdx - 1) / 2)) % sectionStaticTbs.length;
    sectionStaticTbs.push(...sectionStaticTbs.splice(0, tShift));
  }

  const finalQuestions: QuestionType[] = [];
  let mcqCursor = 0;
  let tbsCursor = 0;
  let globalQId = 1;

  cfg.testlets.forEach((testlet, tIdx) => {
    for (let k = 0; k < testlet.count; k++) {
      let picked: Omit<QuestionType, 'id'>;
      // Inject fresh seeded parametric questions across Test 2..80 so all 80 tests differ cleanly from Q1 onward
      const preferParametric =
        gIdx > 1 &&
        ((k === 0 && (tIdx === 0 || gIdx % 2 === 1)) ||
          (k + gIdx) % 2 === 0 ||
          mcqCursor >= sectionStaticMcqs.length);
      if (testlet.itemType === 'MCQ') {
        if (!preferParametric && mcqCursor < sectionStaticMcqs.length) {
          picked = {
            ...sectionStaticMcqs[mcqCursor],
            subject: testlet.shortLabel,
          };
          mcqCursor++;
        } else {
          picked = generateParametricCpaMcq(
            cfg.sectionCode,
            seedBase + gIdx * 1009 + tIdx * 97 + k * 37 + mcqCursor,
            testlet.shortLabel
          );
          mcqCursor++;
        }
      } else {
        const tbsParametric =
          gIdx > 1 &&
          (k === 0 || (k + gIdx) % 2 === 0 || tbsCursor >= sectionStaticTbs.length);
        if (!tbsParametric && tbsCursor < sectionStaticTbs.length) {
          picked = {
            ...sectionStaticTbs[tbsCursor],
            subject: testlet.shortLabel,
          };
          tbsCursor++;
        } else {
          picked = generateParametricCpaTbs(
            cfg.sectionCode,
            seedBase + gIdx * 1307 + tIdx * 131 + k * 41 + tbsCursor,
            testlet.shortLabel
          );
          tbsCursor++;
        }
      }

      finalQuestions.push({
        ...picked,
        id: globalQId++,
      });
    }
  });

  return finalQuestions;
}
