import type { QuestionType } from './mockData';
import type { CpaSectionCode } from './cpaBlueprintConfig';

const ENTITIES = [
  'Northbridge Manufacturing Corp.',
  'Vanguard Logistics Inc.',
  'Meridian Precision Systems',
  'Cascade Biopharma Inc.',
  'Harborview Retail Holdings',
  'Crestline Aerospace Corp.',
  'Summit Industrial Partners',
  'Beacon Medical Devices Inc.',
  'Redwood Cloud Analytics',
  'Silveroak Capital Corp.',
  'Atlas Maritime Corp.',
  'Keystone Energy Group',
  'Ironwood Robotics Ltd.',
  'Pinnacle Semiconductor Inc.',
  'Broadleaf Logistics LLC',
  'Sterling Healthcare Systems',
  'Horizon Utility Partners',
  'Cedarbrook Financial Group',
  'Aether Avionics Corp.',
  'Granite Infrastructure Inc.',
  'Solstice CleanTech Holdings',
  'Lakeside Foods Enterprises',
  'Evergreen Freight Solutions',
];

function fmtUsd(n: number): string {
  const abs = Math.abs(Math.round(n));
  const str = abs.toLocaleString('en-US');
  return n < 0 ? `($${str})` : `$${str}`;
}

function makeMcq(
  subject: string,
  topic: string,
  formula: string,
  textEn: string,
  choices: [string, string, string, string],
  correctIdx: number,
  solutionEn: string,
  mistakeHintEn: string,
  diagramId?: string
): Omit<QuestionType, 'id'> {
  return {
    subject,
    type: 'MCQ',
    topic,
    formula,
    diagramId,
    textEn,
    textHi: textEn,
    options: choices.map((c, idx) => ({ id: idx + 1, textEn: c, textHi: c })),
    correctOption: correctIdx + 1,
    solutionEn,
    mistakeHintEn,
  };
}

function makeTbs(
  subject: string,
  topic: string,
  formula: string,
  textEn: string,
  correctAnswer: string,
  solutionEn: string,
  mistakeHintEn: string,
  diagramId?: string
): Omit<QuestionType, 'id'> {
  return {
    subject,
    type: 'Numerical',
    topic,
    formula,
    diagramId,
    textEn,
    textHi: textEn,
    correctAnswer,
    solutionEn,
    mistakeHintEn,
  };
}

/**
 * Generates deterministically varied, quantitatively exact, tough AICPA CPA Evolution MCQs
 * for any section (FAR, AUD, REG, BAR, TCP, ISC) so full 50–82 MCQ testlets have zero duplicate stubs.
 */
export function generateParametricCpaMcq(
  section: CpaSectionCode,
  seed: number,
  targetSubject: string
): Omit<QuestionType, 'id'> {
  const co = ENTITIES[seed % ENTITIES.length];

  if (section === 'FAR') {
    const kind = seed % 8;
    if (kind === 0) {
      // Bond Effective Interest Expense & Discount Amort
      const face = (3 + (seed % 6)) * 100000;
      const stated = 6;
      const yieldRate = 8;
      const bv = Math.round(face * (0.91 + ((seed % 5) * 0.01)));
      const intExp = Math.round(bv * (yieldRate / 200));
      const coupon = Math.round(face * (stated / 200));
      const endBv = bv + (intExp - coupon);
      const ans = `${fmtUsd(intExp)} expense; ${fmtUsd(endBv)} carrying value`;
      const wrong1 = `${fmtUsd(coupon)} expense; ${fmtUsd(endBv)} carrying value`;
      const wrong2 = `${fmtUsd(intExp)} expense; ${fmtUsd(bv - (intExp - coupon))} carrying value`;
      const wrong3 = `${fmtUsd(intExp * 2)} expense; ${fmtUsd(endBv)} carrying value`;
      const rot = seed % 4;
      const opts: [string, string, string, string] = [ans, wrong1, wrong2, wrong3];
      const correctIdx = (4 - rot) % 4;
      const shifted = opts.map((_, i) => opts[(i + rot) % 4]) as [string, string, string, string];
      return makeMcq(
        targetSubject,
        'Bonds Payable — Effective Interest Method',
        'Semiannual Interest Expense = Beg. Carrying Value × (Effective Yield ÷ 2)',
        `On January 1, ${co} issued ${fmtUsd(face)} of ${stated}% semiannual-coupon bonds for proceeds of ${fmtUsd(bv)} to yield an ${yieldRate}% annual market rate. Using the effective interest method, what is Interest Expense and Ending Bond Carrying Value on June 30?`,
        shifted,
        correctIdx,
        `Semiannual yield = ${yieldRate}% ÷ 2 = ${yieldRate / 2}%. June 30 Interest Expense = ${fmtUsd(bv)} × ${yieldRate / 2}% = ${fmtUsd(intExp)}. Cash paid = ${fmtUsd(face)} × ${stated / 2}% = ${fmtUsd(coupon)}. Discount amortization = ${fmtUsd(intExp - coupon)}, increasing Carrying Value to ${fmtUsd(endBv)}.`,
        'Multiply the effective semiannual rate by the beginning carrying value—never the stated rate or face value.'
      );
    }
    if (kind === 1) {
      // ASC 842 ROU Asset Bridge
      const pv = 160000 + (seed % 7) * 15000;
      const idc = 4000 + (seed % 4) * 1500;
      const prepay = 5000 + (seed % 3) * 2000;
      const incentive = 3000 + (seed % 4) * 1000;
      const legalIgnored = 2200;
      const rou = pv + idc + prepay - incentive;
      const choices: [string, string, string, string] = [
        fmtUsd(rou),
        fmtUsd(pv + idc + prepay + incentive),
        fmtUsd(pv + idc - incentive),
        fmtUsd(rou + legalIgnored),
      ];
      return makeMcq(
        targetSubject,
        'ASC 842 — Initial Right-of-Use Asset',
        'ROU Asset = PV Lease Liability + IDC + Prepayments − Lease Incentives',
        `At lease commencement, ${co} records a lease liability equal to ${fmtUsd(pv)} (PV of lease payments), pays ${fmtUsd(idc)} in broker commissions (IDC) and ${fmtUsd(prepay)} first-year prepayment at signing, and receives a ${fmtUsd(incentive)} cash leasehold incentive. Routine non-incremental legal review cost was ${fmtUsd(legalIgnored)}. What is the Initial ROU Asset?`,
        choices,
        0,
        `Initial ROU Asset = ${fmtUsd(pv)} + ${fmtUsd(idc)} IDC + ${fmtUsd(prepay)} Prepayment − ${fmtUsd(incentive)} Incentive = ${fmtUsd(rou)}. Non-incremental fixed legal costs are expensed immediately.`,
        'Lease incentives received REDUCE the ROU asset; fixed legal/admin review costs are expensed.'
      );
    }
    if (kind === 2) {
      // ASC 740 Multi-Rate Deferred Tax
      const gaapInc = 500000 + (seed % 6) * 40000;
      const muni = 20000 + (seed % 3) * 10000;
      const macrsExcess = 60000 + (seed % 4) * 15000;
      const warrantyExcess = 25000 + (seed % 3) * 5000;
      const curRate = 21;
      const futureRate = 25;
      const taxableInc = gaapInc - muni - macrsExcess + warrantyExcess;
      const curTax = Math.round(taxableInc * (curRate / 100));
      const netDeferredExp = Math.round((macrsExcess - warrantyExcess) * (futureRate / 100));
      const totalTaxExp = curTax + netDeferredExp;
      const wrongSameRate = curTax + Math.round((macrsExcess - warrantyExcess) * (curRate / 100));
      return makeMcq(
        targetSubject,
        'ASC 740 — Enacted Future Tax Rate & DTL/DTA',
        'Total Tax Expense = (Taxable Income × Current Rate) + ΔNet DTL (at Enacted Reversal Rate)',
        `${co} reports ${fmtUsd(gaapInc)} pre-tax GAAP income in Year 1. Differences include ${fmtUsd(muni)} municipal bond interest, ${fmtUsd(macrsExcess)} excess MACRS tax depreciation, and ${fmtUsd(warrantyExcess)} accrued warranty expense unpaid at year-end. Year 1 tax rate is ${curRate}%, while Congress already enacted a ${futureRate}% rate effective next year when all differences reverse. Compute Total Year 1 Income Tax Expense.`,
        [fmtUsd(wrongSameRate), fmtUsd(totalTaxExp), fmtUsd(curTax), fmtUsd(Math.round((gaapInc - muni) * (futureRate / 100)))],
        1,
        `Taxable Income = ${fmtUsd(gaapInc)} − ${fmtUsd(muni)} (Muni Perm) − ${fmtUsd(macrsExcess)} + ${fmtUsd(warrantyExcess)} = ${fmtUsd(taxableInc)}. Current Tax = ${fmtUsd(curTax)} (21%). Net Deferred Tax Expense (at enacted 25% reversal rate) = (${fmtUsd(macrsExcess)} − ${fmtUsd(warrantyExcess)}) × 25% = ${fmtUsd(netDeferredExp)}. Total = ${fmtUsd(totalTaxExp)}.`,
        'Always measure year-end DTA and DTL using the enacted future rate in effect when the difference reverses (25%).'
      );
    }
    if (kind === 3) {
      // Diluted EPS with Options + Pref Dividends
      const ni = 420000 + (seed % 5) * 35000;
      const prefDiv = 40000 + (seed % 3) * 10000;
      const waso = 100000;
      const opt = 20000;
      const strike = 18 + (seed % 3) * 2;
      const avgMkt = 25;
      const netIncShares = Math.round(opt - (opt * strike) / avgMkt);
      const diluted = ((ni - prefDiv) / (waso + netIncShares)).toFixed(2);
      const basic = ((ni - prefDiv) / waso).toFixed(2);
      const wrongNoPref = (ni / (waso + netIncShares)).toFixed(2);
      const wrongFullOpt = ((ni - prefDiv) / (waso + opt)).toFixed(2);
      return makeMcq(
        targetSubject,
        'ASC 260 — Diluted EPS (Treasury Stock Method)',
        'Diluted Shares = WASO + [Options − (Options × Strike ÷ Avg Market Price)]',
        `${co} earned Net Income of ${fmtUsd(ni)} with ${fmtUsd(prefDiv)} cumulative preferred dividends (undeclared this year). Common shares outstanding all year = 100,000, and 20,000 employee options exist exercisable at $${strike} (average market price $${avgMkt}). What is Diluted EPS?`,
        [`$${basic}`, `$${wrongNoPref}`, `$${diluted}`, `$${wrongFullOpt}`],
        2,
        `Cumulative preferred dividends (${fmtUsd(prefDiv)}) are deducted even if undeclared → Numerator = ${fmtUsd(ni - prefDiv)}. Proceeds = 20,000 × $${strike} = ${fmtUsd(opt * strike)}, repurchasing ${(opt * strike) / avgMkt} shares at $${avgMkt} avg price → +${netIncShares.toLocaleString()} incremental shares. Diluted EPS = ${fmtUsd(ni - prefDiv)} ÷ ${(waso + netIncShares).toLocaleString()} = $${diluted}.`,
        'Subtract cumulative preferred dividends regardless of declaration, and use the Treasury Stock Method net incremental shares.'
      );
    }
    if (kind === 4) {
      // ASC 606 Cost-to-Cost Construction Contract Loss vs Cumulative Profit
      const price = 6000000;
      const incurred = 1800000 + (seed % 4) * 300000;
      const estRem = 2400000 + (seed % 3) * 200000;
      const totCost = incurred + estRem;
      const pct = incurred / totCost;
      const gpTotal = price - totCost;
      const gpYr1 = Math.round(pct * gpTotal);
      const revYr1 = Math.round(pct * price);
      return makeMcq(
        targetSubject,
        'ASC 606 — Over-Time Construction Gross Profit',
        'Year 1 Gross Profit = (Costs Incurred ÷ Total Est. Cost) × (Contract Price − Total Est. Cost)',
        `${co} enters a fixed-price ${fmtUsd(price)} over-time engineering contract. In Year 1, costs incurred equal ${fmtUsd(incurred)} and estimated remaining costs to complete equal ${fmtUsd(estRem)}. Under the cost-to-cost input method, what is Gross Profit recognized in Year 1?`,
        [fmtUsd(revYr1), fmtUsd(gpYr1), fmtUsd(gpTotal), fmtUsd(Math.round((incurred / price) * gpTotal))],
        1,
        `Total estimated contract cost = ${fmtUsd(incurred)} + ${fmtUsd(estRem)} = ${fmtUsd(totCost)}. % Complete = ${(pct * 100).toFixed(2)}%. Total Estimated Gross Profit = ${fmtUsd(gpTotal)}. Year 1 Gross Profit = ${fmtUsd(gpYr1)}.`,
        'The question asks for Year 1 GROSS PROFIT (not Revenue), and % complete divides costs incurred by Total Estimated Cost.'
      );
    }
    if (kind === 5) {
      // Intercompany Inventory Profit Elimination
      const parentCost = 90000 + (seed % 4) * 15000;
      const transferPrice = 150000 + (seed % 4) * 25000;
      const unsoldPct = 20 + (seed % 3) * 10;
      const gpPct = (transferPrice - parentCost) / transferPrice;
      const unsoldEnding = transferPrice * (unsoldPct / 100);
      const elimUnrealized = Math.round(unsoldEnding * gpPct);
      const consolEnding = Math.round(unsoldEnding - elimUnrealized);
      return makeMcq(
        targetSubject,
        'ASC 810 — Intercompany Ending Inventory Elimination',
        'Unrealized Intercompany Profit = Unsold Inventory Remaining × Seller Gross Profit %',
        `${co} sold inventory costing ${fmtUsd(parentCost)} to its wholly owned subsidiary for ${fmtUsd(transferPrice)}. At year-end, the subsidiary still holds ${unsoldPct}% of that shipment unsold. What amount of unrealized profit is eliminated from Ending Inventory on the consolidated balance sheet?`,
        [fmtUsd(unsoldEnding), fmtUsd(consolEnding), fmtUsd(elimUnrealized), fmtUsd(transferPrice - parentCost)],
        2,
        `Seller Gross Margin % = (${fmtUsd(transferPrice)} − ${fmtUsd(parentCost)}) ÷ ${fmtUsd(transferPrice)} = ${(gpPct * 100).toFixed(1)}%. Unsold inventory on sub's books = ${unsoldPct}% × ${fmtUsd(transferPrice)} = ${fmtUsd(unsoldEnding)}. Unrealized profit eliminated = ${(gpPct * 100).toFixed(1)}% × ${fmtUsd(unsoldEnding)} = ${fmtUsd(elimUnrealized)}.`,
        'Eliminate ONLY the unrealized markup remaining in unsold ending inventory—leaving original historical cost on the balance sheet.'
      );
    }
    if (kind === 6) {
      // GASB Modified Accrual Property Tax 60-Day Rule
      const levy = 2000000 + (seed % 4) * 500000;
      const colCurr = Math.round(levy * 0.8);
      const col60 = Math.round(levy * 0.08);
      const colLater = Math.round(levy * 0.07);
      const rev = colCurr + col60;
      return makeMcq(
        targetSubject,
        'GASB — Modified Accrual 60-Day Revenue Rule',
        'Governmental Fund Tax Revenue = Year Collections + Collections Within 60 Days Post Year-End',
        `Oakmont City levied ${fmtUsd(levy)} of property taxes for Year 1. During Year 1, ${fmtUsd(colCurr)} was collected; ${fmtUsd(col60)} was collected in Jan–Feb Year 2 (within 60 days); ${fmtUsd(colLater)} was collected in June Year 2; and the remainder is uncollectible. What property tax revenue is recognized in the General Fund in Year 1?`,
        [fmtUsd(colCurr), fmtUsd(rev), fmtUsd(rev + colLater), fmtUsd(levy)],
        1,
        `Under Modified Accrual, property tax revenues must be measurable AND available (collected within current year or 60 days after year-end): ${fmtUsd(colCurr)} + ${fmtUsd(col60)} = ${fmtUsd(rev)}. Late Year 2 collections (${fmtUsd(colLater)}) are Deferred Inflows of Resources.`,
        'Government-wide full accrual recognizes net collectible levy, whereas General Fund Modified Accrual strictly applies the 60-day availability cutoff.'
      );
    }
    // CECL Allowance Roll-forward
    const begAll = 32000 + (seed % 5) * 4000;
    const writeOff = 41000 + (seed % 4) * 3000;
    const recovery = 6000 + (seed % 3) * 2000;
    const reqEnd = 45000 + (seed % 4) * 5000;
    const preAdjCr = begAll - writeOff + recovery;
    const badDebtExp = reqEnd - preAdjCr;
    return makeMcq(
      targetSubject,
      'ASC 326 (CECL) — Credit Loss Allowance Roll-Forward',
      'Credit Loss Expense = Required Ending Allowance − (Beg. Allowance − Write-Offs + Recoveries)',
      `${co} began Year 1 with an Allowance for Credit Losses of ${fmtUsd(begAll)} credit. During Year 1, the firm wrote off ${fmtUsd(writeOff)} of uncollectible accounts and recovered ${fmtUsd(recovery)} previously written off. Year-end CECL aging analysis indicates a required ending allowance of ${fmtUsd(reqEnd)}. What is Year 1 Credit Loss Expense?`,
      [fmtUsd(reqEnd), fmtUsd(badDebtExp), fmtUsd(badDebtExp - recovery), fmtUsd(reqEnd + writeOff - begAll)],
      1,
      `Pre-adjustment Allowance = ${fmtUsd(begAll)} − ${fmtUsd(writeOff)} + ${fmtUsd(recovery)} = ${fmtUsd(preAdjCr)}. Required adjustment to reach ${fmtUsd(reqEnd)} Credit = ${fmtUsd(reqEnd)} − (${fmtUsd(preAdjCr)}) = ${fmtUsd(badDebtExp)}.`,
      'Remember to add back recoveries AND carry negative/debit pre-adjustment balances properly when plugging Credit Loss Expense.'
    );
  }

  if (section === 'AUD') {
    const kind = seed % 5;
    if (kind === 0) {
      const pop = 2400000 + (seed % 4) * 400000;
      const interval = 60000;
      const bv = 15000 + (seed % 4) * 5000;
      const av = Math.round(bv * 0.6);
      const taint = (bv - av) / bv;
      const proj = Math.round(taint * interval);
      return makeMcq(
        targetSubject,
        'AU-C 530 — Monetary Unit Sampling (MUS) Projection',
        'Projected Misstatement (Item BV < Interval) = [(BV − AV) ÷ BV] × Sampling Interval',
        `While auditing ${fmtUsd(pop)} in Accounts Receivable using MUS with a ${fmtUsd(interval)} sampling interval, the auditor tests an invoice with Book Value ${fmtUsd(bv)} and Audited Value ${fmtUsd(av)}. What is the Projected Misstatement for this sample item?`,
        [fmtUsd(bv - av), fmtUsd(proj), fmtUsd(Math.round(proj * 1.5)), fmtUsd(interval - av)],
        1,
        `Because Book Value (${fmtUsd(bv)}) < Interval (${fmtUsd(interval)}), Tainting % = (${fmtUsd(bv)} − ${fmtUsd(av)}) ÷ ${fmtUsd(bv)} = ${(taint * 100).toFixed(0)}%. Projected Misstatement = ${(taint * 100).toFixed(0)}% × ${fmtUsd(interval)} = ${fmtUsd(proj)}.`,
        'Never multiply tainting % by the entire population or use raw difference (BV − AV) when BV < Sampling Interval.'
      );
    }
    if (kind === 1) {
      return makeMcq(
        targetSubject,
        'AU-C 705 — Modified Opinions Matrix',
        'Scope Limitation (Pervasive) → Disclaimer | GAAP Departure (Pervasive) → Adverse',
        `During the audit of ${co}, management refused to allow external confirmation of Accounts Receivable or physical inventory observation—together accounting for 68% of total assets—and alternative procedures were impossible. Which audit opinion is required?`,
        ['Adverse Opinion', 'Qualified ("Except for") Opinion', 'Disclaimer of Opinion', 'Unmodified with Emphasis-of-Matter'],
        2,
        'Inability to obtain sufficient appropriate audit evidence due to client-imposed restrictions affecting 68% of assets is a Material AND Pervasive Scope Limitation → Disclaimer of Opinion (and evaluate withdrawal).',
        'Client scope restrictions never produce an Adverse opinion—Adverse applies solely to pervasive known GAAP misstatements.'
      );
    }
    if (kind === 2) {
      return makeMcq(
        targetSubject,
        'Internal Control — Segregation of Duties (ARC)',
        'Segregate Authorization, Record-keeping, and Custody of Assets',
        `At ${co}, which duty assignment represents an incompatible Segregation of Duties control deficiency in the revenue-collection cycle?`,
        [
          'The credit manager approves customer credit limits while the IT admin maintains software permissions.',
          'The billing clerk prepares sales invoices while the warehouse supervisor signs shipping bills.',
          'The mailroom clerk who opens customer check remittances also posts credits in the Accounts Receivable subsidiary ledger.',
          'The internal auditor reconciles bank statements monthly and reports directly to the Audit Committee.',
        ],
        2,
        'Allowing the person with physical custody of incoming customer checks to record AR credits enables lapping/concealment of stolen cash (combining Custody + Recording).',
        'Check whether any single employee exercises two or more of Authorization, Custody, or Record-keeping.'
      );
    }
    if (kind === 3) {
      return makeMcq(
        targetSubject,
        'PCAOB AS 2201 — ICFR Integrated Audit',
        'Material Weakness = Reasonable possibility a material misstatement will not be prevented or detected timely',
        `Under PCAOB AS 2201, when evaluating identified control deficiencies in an issuer integrated audit, which scenario is an indicator of at least a Significant Deficiency and a strong indicator of a Material Weakness?`,
        [
          'Identification of fraud of any magnitude on the part of senior executive management.',
          'A $1,200 petty cash voucher lacking dual signatures on one holiday week.',
          'Hiring an external CPA firm to prepare statutory tax returns with Board pre-approval.',
          'Delaying quarterly internal IT user access reviews by three days without unauthorized access.',
        ],
        0,
        'PCAOB AS 2201 explicitly states that identification of fraud of any magnitude on the part of senior management is a strong indicator of a Material Weakness in ICFR.',
        'Senior management fraud overrides tone at the top regardless of dollar amount.'
      );
    }
    return makeMcq(
      targetSubject,
      'SSARS / SSAE — Attestation vs. Preparation/Compilation',
      'Preparation (No Report, No Independence) vs Review (Limited Assurance, Independence Required)',
      `A CPA is engaged by ${co} (a nonissuer) to perform a SSARS Review engagement on annual financial statements. Halfway through, the CPA inherits a 2% direct financial interest in ${co} via an estate trust. What is the impact on the Review engagement?`,
      [
        'Proceed with the Review and disclose lack of independence in the report.',
        'The CPA lacks independence and cannot issue a Review report (may downgrade to Compilation if disclosure requirements are met).',
        'Continue the Review since 2% is immaterial to the CPA’s net worth.',
        'Issue a Disclaimer of Opinion on the Review report.',
      ],
      1,
      'Any direct financial interest—regardless of materiality—impairs independence. Independence is mandatory for a Review (limited assurance) under SSARS and all Audits/Examinations, though permissible with disclosure in a Compilation.',
      'Direct financial interests NEVER have a materiality exception, and independence is strictly required for a Review.'
    );
  }

  if (section === 'REG' || section === 'TCP') {
    const kind = seed % 5;
    if (kind === 0) {
      const basis = 40000 + (seed % 4) * 10000;
      const debt = 65000 + (seed % 4) * 15000;
      const cashBoot = 10000 + (seed % 3) * 5000;
      const stockFmv = 90000;
      const gain = cashBoot + Math.max(0, debt - basis);
      return makeMcq(
        targetSubject,
        'IRC §351 & §357(c) — Corporate Formation Gain',
        'Recognized Gain = Cash Boot + Excess Liabilities Assumed Over Transferred Basis',
        `In a qualifying IRC §351 transaction (90% control), a shareholder transfers business equipment (FMV $180,000, Adjusted Basis ${fmtUsd(basis)}) subject to a valid business mortgage of ${fmtUsd(debt)} assumed by ${co}, receiving stock worth ${fmtUsd(stockFmv)} plus ${fmtUsd(cashBoot)} cash boot. What Gain is recognized by the shareholder?`,
        [fmtUsd(cashBoot), fmtUsd(Math.max(0, debt - basis)), fmtUsd(gain), '$0'],
        2,
        `Under §351(b), cash boot (${fmtUsd(cashBoot)}) is taxable. Additionally, under §357(c), whenever assumed liabilities (${fmtUsd(debt)}) exceed property basis (${fmtUsd(basis)}), the excess (${fmtUsd(debt - basis)}) triggers additional recognized gain → Total = ${fmtUsd(gain)}.`,
        'Check BOTH cash boot AND §357(c) excess debt over basis when computing corporate formation gain.'
      );
    }
    if (kind === 1) {
      const oldBasis = 140000 + (seed % 4) * 20000;
      const newFmv = 230000;
      const bootCash = 25000 + (seed % 3) * 5000;
      const realized = newFmv + bootCash - oldBasis;
      const recGain = Math.min(realized, bootCash);
      const newBasis = newFmv - (realized - recGain);
      return makeMcq(
        targetSubject,
        'IRC §1031 — Like-Kind Exchange Real Property',
        'Recognized Gain = Lesser of Realized Gain or Boot Received | New Basis = New FMV − Deferred Gain',
        `${co} exchanges commercial warehouse real estate (FMV $255,000, Adjusted Basis ${fmtUsd(oldBasis)}) for another commercial warehouse (FMV ${fmtUsd(newFmv)}) plus ${fmtUsd(bootCash)} cash boot. What are the Recognized Gain and Tax Basis of the new warehouse?`,
        [
          `${fmtUsd(recGain)} Gain; ${fmtUsd(newBasis)} Basis`,
          `${fmtUsd(realized)} Gain; ${fmtUsd(newFmv)} Basis`,
          `${fmtUsd(recGain)} Gain; ${fmtUsd(oldBasis)} Basis`,
          `$0 Gain; ${fmtUsd(oldBasis - bootCash)} Basis`,
        ],
        0,
        `Realized Gain = (${fmtUsd(newFmv)} + ${fmtUsd(bootCash)}) − ${fmtUsd(oldBasis)} = ${fmtUsd(realized)}. Recognized Gain = Lesser of Realized Gain (${fmtUsd(realized)}) or Cash Boot (${fmtUsd(bootCash)}) = ${fmtUsd(recGain)}. Deferred Gain = ${fmtUsd(realized - recGain)}. New Warehouse Basis = New FMV (${fmtUsd(newFmv)}) − Deferred Gain (${fmtUsd(realized - recGain)}) = ${fmtUsd(newBasis)}.`,
        'Remember: IRC §1031 applies strictly to REAL property held for trade/business/investment, and new basis = Old Basis + Gain Recognized − Boot Received.'
      );
    }
    if (kind === 2) {
      const cost = 100000 + (seed % 5) * 20000;
      const yr1 = Math.round(cost * 0.2);
      return makeMcq(
        targetSubject,
        'MACRS 5-Year Property — Half-Year Convention',
        '5-Yr MACRS Year 1 Rate (200% DB Half-Year) = 20.0%',
        `During July of Year 1 (no Q4 mid-quarter trigger), ${co} purchases and places in service ${fmtUsd(cost)} of new 5-year office computer hardware without taking §179 or bonus depreciation. Using regular MACRS (half-year convention), what is Year 1 cost recovery deduction?`,
        [fmtUsd(yr1), fmtUsd(cost * 0.4), fmtUsd(cost * 0.1), fmtUsd(cost * 0.1429)],
        0,
        `Under 5-year MACRS 200% Declining Balance (Half-Year Convention): Full rate = 2 ÷ 5 = 40%; Half-year in Year 1 = 40% × 0.5 = 20% → ${fmtUsd(cost)} × 20% = ${fmtUsd(yr1)}.`,
        '5-year MACRS always multiplies the double-declining rate (40%) by 50% in Year 1 (= 20%), regardless of July purchase month unless Q4 > 40% triggers Mid-Quarter.'
      );
    }
    if (kind === 3) {
      const begBasis = 40000 + (seed % 4) * 10000;
      const ordInc = 30000;
      const sec179 = 12000;
      const dist = 25000;
      const endBasis = begBasis + ordInc - dist - sec179;
      return makeMcq(
        targetSubject,
        'S-Corporation Stock Basis Ordering Rules',
        'Basis Order: (1) +Income Items, (2) −Distributions (AAA), (3) −Nondeductible, (4) −Loss/§179 Items',
        `A 100% S-Corporation shareholder begins the year with ${fmtUsd(begBasis)} stock basis. During the year, the S-Corp reports ${fmtUsd(ordInc)} ordinary business income, pays a ${fmtUsd(dist)} cash distribution, and passes through a ${fmtUsd(sec179)} §179 deduction. Assuming no debt basis, what is Ending Stock Basis?`,
        [fmtUsd(endBasis), fmtUsd(begBasis + ordInc - dist), fmtUsd(endBasis + sec179), fmtUsd(begBasis + ordInc)],
        0,
        `Stock Basis Ordering: Start ${fmtUsd(begBasis)} + ${fmtUsd(ordInc)} Ordinary Income = ${fmtUsd(begBasis + ordInc)} − ${fmtUsd(dist)} Distribution = ${fmtUsd(begBasis + ordInc - dist)} − ${fmtUsd(sec179)} §179 deduction = ${fmtUsd(endBasis)}. Since ${fmtUsd(begBasis + ordInc - dist)} exceeds ${fmtUsd(sec179)}, full §179 is deductible.`,
        'Always subtract Non-Dividend Distributions BEFORE Loss/Deduction items under the S-Corp ordering rules.'
      );
    }
    return makeMcq(
      targetSubject,
      'Circular 230 & Preparer Due Diligence',
      'Substantial Authority (>40%) vs Reasonable Basis (~20%+ Disclosed on Form 8275)',
      `A CPA tax preparer recommends an aggressive tax position on ${co}'s corporate return that has NOT been disclosed on Form 8275. Under IRC §6694 and Circular 230, what minimum standard must the undisclosed position satisfy to avoid preparer penalties (excluding tax shelters)?`,
      ['Not Frivolous Standard (~10%)', 'Reasonable Basis (~20%)', 'Substantial Authority Standard (~40%+)', 'Beyond a Reasonable Doubt (95%+)'],
      2,
      'Under IRC §6694(a), an UNDISCLOSED tax return position must have Substantial Authority (~40% likelihood of success). With proper Form 8275 disclosure, Reasonable Basis (~20%) suffices (while Tax Shelters/Reportable Transactions require More-Likely-Than-Not >50%).',
      'Distinguish Undisclosed (Substantial Authority ~40%) from Disclosed (Reasonable Basis ~20%) and Tax Shelters (MLTN >50%).'
    );
  }

  // BAR / ISC
  if (section === 'ISC') {
    const kind = seed % 3;
    if (kind === 0) {
      return makeMcq(
        targetSubject,
        'ISC — SOC 1 vs. SOC 2 vs. SOC 3 Reporting',
        'SOC 1 = User Entity ICFR | SOC 2 = Security/Availability/Privacy (Restricted) | SOC 3 = Public Seal',
        `${co} provides cloud ERP payroll processing to publicly traded audit clients. External auditors need assurance over controls affecting financial reporting accuracy over the full fiscal year. Which SOC engagement meets this need?`,
        ['SOC 1 Type II Report', 'SOC 1 Type I Report', 'SOC 2 Type II Report', 'SOC 3 General Distribution Report'],
        0,
        'SOC 1 addresses controls relevant to user entities’ Internal Control over Financial Reporting (ICFR). Type II tests operating effectiveness across the fiscal period (whereas Type I covers only design at a point in time).',
        'Do not pick SOC 2 when the question specifies financial reporting (ICFR) controls—choose SOC 1 Type II.'
      );
    }
    if (kind === 1) {
      const rtoMin = 60 + (seed % 4) * 30;
      const rpoMin = 15 + (seed % 3) * 15;
      return makeMcq(
        targetSubject,
        'ISC — Disaster Recovery (RTO vs. RPO)',
        'RPO = Maximum Acceptable Data Loss Window | RTO = Maximum Acceptable System Downtime',
        `${co}'s disaster recovery policy mandates an RPO of ${rpoMin} minutes and an RTO of ${rtoMin} minutes. Following a primary database server outage, what do these two metrics require?`,
        [
          `Backups must run at least every ${rpoMin} minutes, and live systems must be restored within ${rtoMin} minutes.`,
          `Live systems must restore within ${rpoMin} minutes, while backups run every ${rtoMin} minutes.`,
          `Both recovery and backup replication require ${rpoMin + rtoMin} minutes total downtime.`,
          `Cold site activation can wait up to ${rtoMin * 2} minutes if backups are off-site.`,
        ],
        0,
        `Recovery Point Objective (RPO = ${rpoMin} min) defines maximum tolerated data loss (backup frequency). Recovery Time Objective (RTO = ${rtoMin} min) defines maximum downtime until operational restoration.`,
        'RPO (Point) looks backward at Data/Backup frequency; RTO (Time) looks forward at Downtime recovery.'
      );
    }
    return makeMcq(
      targetSubject,
      'ISC — Role-Based Access Control (RBAC) & Zero Trust',
      'Least Privilege + Continuous Verification Beyond Network Perimeter',
      `During an information security review of ${co}, an engineer discovers that database administrators can modify production financial tables directly without ticket approval or change-management audit logs. Which ITGC control domain is primarily deficient?`,
      ['Change Management & Privileged Access Governance', 'Physical Environmental Controls', 'Input Completeness Edit Checks', 'Network Bandwidth Load Balancing'],
      0,
      'Unrestricted direct write access to production databases bypassing approved change tickets violates IT General Controls over Change Management and Privileged Logical Access.',
      'Direct production changes without approval/logging are classic Change Management + Logical Access ITGC failures.'
    );
  }

  // BAR (Business Analysis & Reporting)
  const wEq = 50 + (seed % 4) * 10;
  const wDebt = 100 - wEq;
  const ke = 10 + (seed % 3) * 2;
  const kdPre = 6;
  const tax = 25;
  const wacc = ((wEq / 100) * ke + (wDebt / 100) * kdPre * (1 - tax / 100)).toFixed(2);
  const waccNoShield = ((wEq / 100) * ke + (wDebt / 100) * kdPre).toFixed(2);
  return makeMcq(
    targetSubject,
    'BAR — WACC Capital Structure & Debt Tax Shield',
    'WACC = (% Equity × Cost of Equity) + [% Debt × Pre-Tax Debt Cost × (1 − Tax Rate)]',
    `${co} maintains a target capital structure of ${wEq}% common equity (cost = ${ke}%) and ${wDebt}% corporate debt (pre-tax yield = ${kdPre}%). At a ${tax}% marginal corporate tax rate, what is ${co}’s Weighted Average Cost of Capital (WACC)?`,
    [`${waccNoShield}%`, `${wacc}%`, `${((wEq / 100) * ke).toFixed(2)}%`, `${(ke + kdPre).toFixed(2)}%`],
    1,
    `After-tax cost of debt = ${kdPre}% × (1 − 0.${tax}) = ${(kdPre * (1 - tax / 100)).toFixed(2)}%. WACC = (${wEq}% × ${ke}%) + (${wDebt}% × ${(kdPre * (1 - tax / 100)).toFixed(2)}%) = ${wacc}%.`,
    'Never forget the corporate interest tax shield (1 − t) on the debt component of WACC!'
  );
}

/**
 * Generates tough exhibit-style & quantitative Task-Based Simulations (Numerical TBS)
 * across FAR, AUD, REG, BAR, TCP, ISC so every TBS Testlet 3–5 has exact numeric targets.
 */
export function generateParametricCpaTbs(
  section: CpaSectionCode,
  seed: number,
  targetSubject: string
): Omit<QuestionType, 'id'> {
  const s = Math.abs(seed);
  const co = ENTITIES[s % ENTITIES.length];
  const sAlt = Math.floor(s / 7);

  if (section === 'AUD') {
    const pop = 2400000 + (sAlt % 7) * 300000;
    const interval = 40000 + (s % 5) * 10000;
    const bv = 12000 + (sAlt % 5) * 4000;
    const av = Math.round(bv * 0.75);
    const taintPct = (bv - av) / bv;
    const proj = Math.round(taintPct * interval);
    return makeTbs(
      targetSubject,
      'TBS Exhibit — MUS Projected Misstatement Schedule',
      'Projected Misstatement = Tainting % × Sampling Interval',
      `Task-Based Simulation (AUD Exhibit): Auditing ${fmtUsd(pop)} Accounts Receivable of ${co} via Monetary Unit Sampling (interval = ${fmtUsd(interval)}), an audit item with Book Value ${fmtUsd(bv)} has Audited Value ${fmtUsd(av)}. Enter the exact dollar Projected Misstatement (whole dollars only, no commas) for this item before basic precision.`,
      String(proj),
      `Tainting % = (${fmtUsd(bv)} − ${fmtUsd(av)}) ÷ ${fmtUsd(bv)} = ${(taintPct * 100).toFixed(1)}%. Projected Misstatement = ${(taintPct * 100).toFixed(1)}% × ${fmtUsd(interval)} = ${fmtUsd(proj)}.`,
      'Remember to multiply tainting % by the sampling interval when item book value < interval.',
      'cpa-diag-auc705-matrix'
    );
  }

  if (section === 'REG' || section === 'TCP') {
    const fmv = 190000 + (sAlt % 5) * 20000;
    const basis = 45000 + (s % 6) * 5000;
    const debt = 80000 + (sAlt % 5) * 10000;
    const cash = 10000 + (s % 5) * 2500;
    const gain = cash + Math.max(0, debt - basis);
    return makeTbs(
      targetSubject,
      'TBS Exhibit — IRC §351 & §357(c) Boot Recognition',
      'Recognized Gain = Cash Boot + Excess Debt Over Basis',
      `Task-Based Simulation (${section} Exhibit): Reviewing ${co}'s corporate formation under §351 (95% control): Shareholder contributes equipment (FMV ${fmtUsd(fmv)}, Adjusted Basis ${fmtUsd(basis)}) with a ${fmtUsd(debt)} mortgage assumed by the corporation, receiving voting stock plus ${fmtUsd(cash)} cash boot. Enter exact Recognized Gain (whole dollars only, no commas).`,
      String(gain),
      `Cash boot = ${fmtUsd(cash)}. Under §357(c), liabilities assumed (${fmtUsd(debt)}) exceed property basis (${fmtUsd(basis)}) by ${fmtUsd(debt - basis)}. Total Recognized Gain = ${fmtUsd(cash)} + ${fmtUsd(debt - basis)} = ${fmtUsd(gain)}.`,
      'Add BOTH cash boot received and excess debt assumed over basis (§357(c)).',
      'cpa-diag-irc351-exchange'
    );
  }

  if (section === 'ISC') {
    const iscVar = s % 3;
    if (iscVar === 0) {
      const users = 350 + (s % 7) * 50;
      const hourlyCost = 65 + (sAlt % 4) * 10;
      const outageHours = 3 + ((s + sAlt) % 5);
      const totalLoss = users * hourlyCost * outageHours;
      return makeTbs(
        targetSubject,
        'TBS Exhibit — BIA Single Loss Expectancy & Outage Impact',
        'Business Impact Productivity Loss = Affected Users × Hourly Rate × Outage Hours',
        `Task-Based Simulation (ISC BIA Exhibit): A ransomware containment shutdown at ${co} halts operations for ${outageHours} hours across ${users} knowledge workers costing $${hourlyCost}/hr in lost productivity (no direct ransom paid; insurance deductible ignored). Enter total direct hourly productivity impact (whole dollars, no commas).`,
        String(totalLoss),
        `Total Outage Loss = ${users} users × $${hourlyCost}/hr × ${outageHours} hours = ${fmtUsd(totalLoss)}.`,
        'Check exact outage hours vs affected user count cleanly.',
        'cpa-diag-gasb-funds'
      );
    }
    if (iscVar === 1) {
      const targetDays = 30;
      const downtimeAllowedMins = 45 + (sAlt % 4) * 15;
      const actualDowntimeMins = 120 + (s % 5) * 30;
      const excessMins = actualDowntimeMins - downtimeAllowedMins;
      const creditRatePerMin = 150 + (sAlt % 3) * 50;
      const penalty = excessMins * creditRatePerMin;
      return makeTbs(
        targetSubject,
        'TBS Exhibit — SOC 2 Availability & Cloud SLA Penalty',
        'SLA Breach Credit = (Actual Downtime Mins − Permitted Downtime Mins) × Credit Rate',
        `Task-Based Simulation (ISC SOC 2 Exhibit): ${co}'s Cloud Vendor contract caps unscheduled ${targetDays}-day downtime at ${downtimeAllowedMins} minutes. Actual verified downtime was ${actualDowntimeMins} minutes, triggering $${creditRatePerMin}/minute SLA credits for excess downtime. Enter total SLA service credit owed (whole dollars, no commas).`,
        String(penalty),
        `Excess downtime = ${actualDowntimeMins} − ${downtimeAllowedMins} = ${excessMins} mins. Credit = ${excessMins} × $${creditRatePerMin} = ${fmtUsd(penalty)}.`,
        'Subtract permitted SLA downtime allowance before multiplying by the per-minute penalty rate.',
        'cpa-diag-coso-cube'
      );
    }
    const compromisedRecords = 12000 + (s % 5) * 4000;
    const notifyCostPerRec = 18 + (sAlt % 3) * 4;
    const fixedForensics = 85000 + (sAlt % 4) * 15000;
    const breachCost = compromisedRecords * notifyCostPerRec + fixedForensics;
    return makeTbs(
      targetSubject,
      'TBS Exhibit — Cybersecurity Breach Single Loss Expectancy (SLE)',
      'Total Breach Loss = (Records × Variable Notification/Monitoring Rate) + Fixed Forensics Cost',
      `Task-Based Simulation (ISC Risk Exhibit): ${co} suffers unauthorized PII exfiltration affecting ${compromisedRecords.toLocaleString('en-US')} customer records. Legal/credit monitoring costs $${notifyCostPerRec}/record and independent DFIR forensics cost ${fmtUsd(fixedForensics)}. Enter total Single Loss Expectancy (SLE) in whole dollars (no commas).`,
      String(breachCost),
      `Variable loss = ${compromisedRecords.toLocaleString('en-US')} × $${notifyCostPerRec} = ${fmtUsd(compromisedRecords * notifyCostPerRec)}. Plus fixed DFIR forensics ${fmtUsd(fixedForensics)} = ${fmtUsd(breachCost)}.`,
      'Add fixed digital forensics engagement fee to per-record notification & monitoring exposure.',
      'cpa-diag-coso-cube'
    );
  }

  // FAR / BAR Quantitative TBS
  const variant = s % 3;
  if (variant === 0) {
    const face = 500000 + (sAlt % 3) * 100000;
    const premium = 14000 + (s % 5) * 3000;
    const issueCosts = 4000 + (sAlt % 3) * 1000;
    const retirePct = 102 + (sAlt % 3);
    const pay = (face * retirePct) / 100;
    const carrying = face + premium - issueCosts;
    const loss = pay - carrying;
    return makeTbs(
      targetSubject,
      'TBS Exhibit — Early Bond Extinguishment Carrying Value Plug',
      'Gain/(Loss) = Net Carrying Value (Face + Unamort. Prem − Issue Costs) − Call Cash Paid',
      `Task-Based Simulation (${section}): On Dec 31, ${co} calls and retires ${fmtUsd(face)} of bonds at ${retirePct}% of face value. On the retirement date, Unamortized Premium is ${fmtUsd(premium)} and Unamortized Debt Issuance Costs (classified contra-liability under ASC 835-30) equal ${fmtUsd(issueCosts)}. Enter the exact Dollar LOSS on Extinguishment (positive number, whole dollars only, no commas).`,
      String(Math.abs(loss)),
      `Net Carrying Value = ${fmtUsd(face)} + ${fmtUsd(premium)} − ${fmtUsd(issueCosts)} = ${fmtUsd(carrying)}. Reacquisition Cash Paid = ${retirePct}% × ${fmtUsd(face)} = ${fmtUsd(pay)}. Loss = ${fmtUsd(pay)} − ${fmtUsd(carrying)} = ${fmtUsd(loss)}.`,
      'Deduct unamortized debt issuance costs from Bond Carrying Value before comparing to cash paid.',
      'cpa-diag-bond-amort'
    );
  }
  if (variant === 1) {
    const ni = 310000 + (s % 5) * 25000 + (sAlt % 3) * 5000;
    const depr = 42000 + (sAlt % 4) * 3000;
    const gain = 12000 + (s % 3) * 2000;
    const arInc = 20000 + (sAlt % 3) * 2000;
    const apInc = 15000 + (s % 3) * 1500;
    const cfo = ni + depr - gain - arInc + apInc;
    return makeTbs(
      targetSubject,
      'TBS Exhibit — ASC 230 Operating Cash Flow Bridge',
      'CFO = NI + Depr − Asset Sale Gain − ↑AR + ↑AP',
      `Task-Based Simulation (${section} Cash Flow): ${co} reports Net Income ${fmtUsd(ni)}, Depreciation Expense ${fmtUsd(depr)}, Gain on Equipment Sale ${fmtUsd(gain)}, Increase in AR ${fmtUsd(arInc)}, Increase in AP ${fmtUsd(apInc)}, and ${fmtUsd(20000)} Common Dividends Paid. Enter Net Cash Provided by Operating Activities (whole dollars, no commas).`,
      String(cfo),
      `Operating Cash Flow = ${fmtUsd(ni)} + ${fmtUsd(depr)} − ${fmtUsd(gain)} − ${fmtUsd(arInc)} + ${fmtUsd(apInc)} = ${fmtUsd(cfo)}. Dividends paid ($20,000) belong strictly to Financing.`,
      'Exclude Financing dividends paid ($20,000) and subtract gains / increases in AR.',
      'cpa-diag-cashflow-bridge'
    );
  }
  const pv = 200000 + (s % 5) * 20000 + (sAlt % 4) * 5000;
  const idc = 7000 + (sAlt % 3) * 1500;
  const inc = 4000 + (s % 3) * 1000;
  const rou = pv + idc - inc;
  return makeTbs(
    targetSubject,
    'TBS Exhibit — ASC 842 Initial ROU Asset Measurement',
    'Initial ROU Asset = Lease Liability PV + IDC − Lease Incentives Received',
    `Task-Based Simulation (${section} Lease Exhibit): ${co} signs a 6-year office lease with PV of future payments = ${fmtUsd(pv)}. At signing, ${co} pays ${fmtUsd(idc)} broker Initial Direct Costs and receives a ${fmtUsd(inc)} leasehold build-out incentive. Enter Initial ROU Asset (whole dollars, no commas).`,
    String(rou),
    `Initial ROU Asset = ${fmtUsd(pv)} + ${fmtUsd(idc)} − ${fmtUsd(inc)} = ${fmtUsd(rou)}.`,
    'Subtract lease incentives received from PV + Initial Direct Costs.',
    'cpa-diag-asc842-lease'
  );
}
