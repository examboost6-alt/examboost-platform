export interface LegalSubSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  intro?: string[];
  bullets?: string[];
  subsections?: LegalSubSection[];
}

export const LEGAL_ENTITY_INFO = {
  brandName: 'ExamBoost',
  tagline: 'ExamBoost – Learn, Practise, Perform.',
  websiteUrl: 'https://www.examboost.in',
  termsUrl: 'https://www.examboost.in/terms',
  privacyUrl: 'https://www.examboost.in/privacy-policy',
  refundUrl: 'https://www.examboost.in/refund',
  operatedBy:
    'ExamBoost (Independent Online Educational & Digital Assessment Platform — India)',
  operationalOffice:
    'Digital Operations Desk, India (Correspondence & support handled electronically via info@examboost.in; Tel: +91-11-4058-1354)',
  supportEmail: 'info@examboost.in',
  privacyEmail: 'info@examboost.in',
  grievanceOfficerName: 'Harsh Budhauliya (Designated Grievance & Privacy Officer)',
  grievanceEmail: 'info@examboost.in',
  phone: '+91-11-4058-1354',
  lastUpdated: '13 December 2026',
  effectiveDate: '13 December 2026',
} as const;

export const EMAIL_LEGAL_SUMMARY_POINTS: string[] = [
  'Digital Final-Sale Policy: Once digital access is activated on your Student Dashboard, purchases are generally final and non-refundable for change-of-mind or non-usage, subject to mandatory Indian consumer-protection laws (duplicate payments or verified unresolved material access failures remain eligible for review).',
  'Single-User Licence: Purchased test series access is strictly personal, non-transferable, and limited to one student account during its stated access validity. Credential sharing, bulk scraping, recording, or commercial redistribution will result in suspension/termination.',
  'Educational & Practice Purpose: Mock test scores, percentile estimates, AIR predictions, and AI-assisted study outputs are indicative practice analytics only and do not guarantee official examination rankings, cutoffs, admissions, or certifications.',
  'Data Privacy (DPDP Act 2023): We collect only essential account, billing reference, and test-performance analytics. Sensitive card/UPI credentials are handled directly by PCI-DSS compliant payment gateways (e.g. Razorpay). You may write to info@examboost.in for access, correction, or deletion requests.',
  'Support & Grievance Redressal: Grievances are acknowledged within 48 hours and addressed within one month via info@examboost.in or +91-11-4058-1354.',
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'terms-1',
    number: '1',
    title: 'INTRODUCTION, PURPOSE AND ACCEPTANCE',
    subsections: [
      {
        heading: '1.1 Introduction',
        paragraphs: [
          'Welcome to ExamBoost ("ExamBoost", "Company", "we", "our" or "us"). ExamBoost operates as an online educational preparation and digital assessment platform offering examination-oriented practice resources, test series, mock examinations, question banks and related digital educational services.',
        ],
      },
      {
        heading: '1.2 Purpose of These Terms',
        paragraphs: ['These Terms & Conditions establish the rules governing:'],
        bullets: [
          'Website access and browsing.',
          'Account creation and registration.',
          'Purchase of digital educational products.',
          'Online payment transactions.',
          'Student dashboard access.',
          'Test series and examination practice.',
          'Digital content usage.',
          'Customer responsibilities.',
          'Cancellation and refund requests.',
          'Technical support and grievance resolution.',
          'Intellectual property and platform security.',
          'Suspension and termination of accounts.',
        ],
      },
      {
        heading: '1.3 Acceptance',
        paragraphs: [
          'By visiting, browsing, registering, purchasing, accessing or using any ExamBoost service, you acknowledge that you have read and understood these Terms.',
        ],
      },
      {
        heading: '1.4 Electronic Acceptance',
        paragraphs: ['Acceptance may be recorded through:'],
        bullets: [
          'Selecting an appropriate acceptance checkbox.',
          'Clicking an expressly labelled purchase or confirmation button.',
          'Completing an online registration process.',
          'Making a purchase after being provided access to these Terms.',
          'Continuing to use a service after accepting applicable updated Terms, where legally permissible.',
        ],
      },
      {
        heading: '1.5 Voluntary Agreement',
        paragraphs: [
          'Users must not proceed with registration or purchase if they disagree with the applicable conditions.',
        ],
      },
      {
        heading: '1.6 Applicable Documents',
        paragraphs: ['These Terms must be read together with:'],
        bullets: [
          'Privacy Policy (https://www.examboost.in/privacy-policy).',
          'Refund and Cancellation Policy (https://www.examboost.in/refund).',
          'Individual Product Description.',
          'Payment and Billing Information.',
          'Product-Specific Conditions.',
          'Any written purchase confirmation.',
        ],
      },
    ],
  },
  {
    id: 'terms-2',
    number: '2',
    title: 'DEFINITIONS AND INTERPRETATION',
    intro: ['For these Terms:'],
    bullets: [
      '2.1 Platform Operator / Company: Refers to ExamBoost, operated as an online digital educational platform at https://www.examboost.in.',
      '2.2 Website: Refers to https://www.examboost.in and associated authorised subdomains.',
      '2.3 Platform: Includes the website, student dashboard, software, applications, databases and digital services operated by ExamBoost.',
      '2.4 User: Any individual visiting or accessing the platform.',
      '2.5 Customer: Any individual purchasing a product or service from ExamBoost.',
      '2.6 Student: An individual using purchased educational products.',
      '2.7 Purchaser: The person making the payment, whether for personal use or on behalf of another student.',
      '2.8 Digital Product: Any online test series, mock test, question bank, assessment package, practice resource or other digitally delivered product.',
      '2.9 Product Activation: The point at which purchased access is enabled, credentials are issued, digital resources are provisioned or the purchased service is otherwise made available.',
      '2.10 Access Validity: The specific duration during which a purchased product can be used.',
      '2.11 Order: A purchase request submitted through an authorised ExamBoost purchasing channel.',
      '2.12 Payment Confirmation: Confirmation of successful payment by the payment gateway, bank or authorised payment provider.',
      '2.13 Third-Party Provider: An external organisation providing payment processing, hosting, examination services, software or other independent services.',
      '2.14 Business Day: A working day, excluding applicable public holidays, unless a different calculation is required by law.',
    ],
  },
  {
    id: 'terms-3',
    number: '3',
    title: 'SCOPE OF PRODUCTS AND EDUCATIONAL SERVICES',
    intro: [
      'ExamBoost may introduce, operate, modify or discontinue educational products across different examination categories.',
    ],
    subsections: [
      {
        heading: '3.1 Professional and International Certifications',
        paragraphs: ['Products may include preparation resources for:'],
        bullets: [
          'US Certified Public Accountant (US CPA).',
          'US Certified Management Accountant (US CMA).',
          'US Certified Internal Auditor (US CIA).',
          'Enrolled Agent (EA).',
          'Association of Chartered Certified Accountants (ACCA).',
          'Other international professional certifications.',
        ],
      },
      {
        heading: '3.2 Indian Competitive Examinations',
        paragraphs: ['Products may include:'],
        bullets: [
          'JEE Main.',
          'JEE Advanced.',
          'NEET UG.',
          'CUET.',
          'UPSC.',
          'SSC.',
          'Banking examinations.',
          'Railway examinations.',
          'State Public Service Commission examinations.',
          'Police examinations.',
          'Law entrance examinations.',
          'MBA entrance examinations.',
          'Teaching examinations.',
          'Other entrance and competitive examinations.',
        ],
      },
      {
        heading: '3.3 Digital Educational Features',
        paragraphs: ['Depending on the purchased product, features may include:'],
        bullets: [
          'Full-length mock examinations.',
          'Chapter-wise practice tests.',
          'Subject-wise assessments.',
          'Previous-year questions (PYQs).',
          'Topic-wise question banks.',
          'Examination-specific practice modules.',
          'Timed assessments.',
          'Performance analytics.',
          'Answer explanations.',
          'Result reports.',
          'Question review and bookmarking.',
          'Progress tracking.',
          'AI-assisted practice features.',
          'Additional digital learning resources.',
        ],
      },
      {
        heading: '3.4 Product-Specific Availability',
        paragraphs: [
          'Every product may have different features, limitations, access durations and examination coverage.',
        ],
      },
      {
        heading: '3.5 No Automatic Inclusion',
        paragraphs: [
          'Purchasing one product does not automatically provide access to another examination, certification, subscription or product category.',
        ],
      },
      {
        heading: '3.6 No Assumed Coaching Services',
        paragraphs: ['Unless expressly mentioned in the purchased product description, a test-series purchase does not include:'],
        bullets: [
          'Live classroom teaching.',
          'Recorded video lectures.',
          'Personal tutoring.',
          'Faculty interaction.',
          'Individual mentoring.',
          'Guaranteed doubt-clearing sessions.',
          'Offline classroom access.',
          'Printed textbooks.',
          'Physical study materials.',
          'Examination registration services.',
        ],
      },
      {
        heading: '3.7 Product Description Prevails',
        paragraphs: [
          "The actual features promised in the applicable product description and written purchase confirmation will determine the customer's entitlement.",
        ],
      },
    ],
  },
  {
    id: 'terms-4',
    number: '4',
    title: 'ELIGIBILITY AND USER REGISTRATION',
    bullets: [
      '4.1 Eligibility: Users must have the legal capacity to enter into a binding agreement under applicable Indian law.',
      '4.2 Minor Users: Students below the age of 18 must use the platform and complete purchases with the involvement and appropriate consent of a parent or legal guardian.',
      '4.3 Registration Information: Users may be required to provide Full legal name, Registered email address, Mobile number, Date of birth (where required), Examination category, Relevant account information, and Billing information (where applicable).',
      '4.4 Accuracy of Information: Users are responsible for ensuring that registration information is accurate and current.',
      '4.5 Incorrect Information: ExamBoost may request clarification or verification where submitted details appear incomplete, inconsistent or suspicious.',
      '4.6 Account Ownership: The registered account is intended for the authorised student or purchaser identified during registration.',
      '4.7 Multiple Accounts: Creating multiple accounts to exploit discounts, free trials, promotional offers or access restrictions is prohibited.',
      '4.8 Account Verification: ExamBoost may undertake reasonable identity, transaction or account verification for security and fraud prevention.',
    ],
  },
  {
    id: 'terms-5',
    number: '5',
    title: 'ACCOUNT SECURITY AND LOGIN RESPONSIBILITIES',
    bullets: [
      '5.1 Confidentiality: Users must keep their login credentials confidential.',
      '5.2 Password Protection: Users should create strong passwords, avoid sharing passwords, avoid using publicly accessible devices without signing out, update compromised credentials, and protect registered email and mobile accounts.',
      '5.3 Unauthorised Access: Any suspected account compromise must be reported immediately to customer support at info@examboost.in.',
      '5.4 Account Sharing: Sharing login credentials with friends, relatives, classmates, coaching centres or other individuals is prohibited unless expressly authorised.',
      '5.5 Commercial Distribution: Selling, renting, leasing, transferring or commercially distributing account access is prohibited.',
      '5.6 Security Monitoring: ExamBoost may monitor reasonable technical indicators of suspicious account activity, including unusual login patterns and attempts to bypass access restrictions, subject to applicable privacy laws.',
      '5.7 Security Restrictions: Where reasonable security concerns arise, ExamBoost may temporarily restrict account access while investigating the issue.',
      '5.8 User Responsibility: Users remain responsible for activities conducted through their accounts, subject to applicable law and the circumstances of unauthorised access.',
    ],
  },
  {
    id: 'terms-6',
    number: '6',
    title: 'PRODUCT INFORMATION AND PRE-PURCHASE DISCLOSURES',
    subsections: [
      {
        heading: '6.1 Review Before Purchase',
        paragraphs: ['Customers must carefully review the product information before completing payment.'],
      },
      {
        heading: '6.2 Information to Verify',
        paragraphs: ['Customers should check:'],
        bullets: [
          'Product title.',
          'Examination category.',
          'Course or test-series package.',
          'Examination coverage.',
          'Number of available tests, where specified.',
          'Subject and chapter coverage.',
          'Product validity.',
          'Activation conditions.',
          'Available features.',
          'Applicable limitations.',
          'Total payable amount.',
          'Taxes, if applicable.',
          'Promotional conditions.',
          'Technical requirements.',
          'Renewal conditions, if applicable.',
        ],
      },
      {
        heading: '6.3–6.7 Responsibility, Clarifications & Accuracy',
        bullets: [
          '6.3 Product Comparison: Different packages may offer different levels of access and features.',
          '6.4 Customer Responsibility: Customers must select the product that matches their intended examination and preparation requirements.',
          '6.5 Pre-Purchase Clarification: Customers may contact support (info@examboost.in) before purchasing if a material product feature or condition is unclear.',
          '6.6 No Verbal Modification: A sales conversation or informal communication does not automatically modify published product conditions. Any special commitment must be confirmed in writing by an authorised ExamBoost representative.',
          '6.7 Misrepresentation: ExamBoost will not intentionally misrepresent product features, pricing, examination coverage or included services.',
        ],
      },
    ],
  },
  {
    id: 'terms-7',
    number: '7',
    title: 'ORDER PLACEMENT AND PURCHASE CONFIRMATION',
    bullets: [
      '7.1 Order Submission: A customer may place an order through the authorised website purchasing system or another officially communicated purchase channel.',
      '7.2 Order Verification: Orders may be subject to payment verification, product availability, transaction validation, fraud screening, account verification, and technical confirmation.',
      '7.3 Successful Purchase: An order will generally be considered confirmed after successful payment verification and acceptance by the authorised purchasing system.',
      '7.4 Order Acknowledgement: An order confirmation and PDF receipt may be provided through registered email, dashboard notification or another available communication channel.',
      '7.5 Incorrect Order Details: Customers should immediately report incorrect email addresses, mobile numbers, product selections or billing details.',
      '7.6 Order Rejection: ExamBoost may reject or investigate an order where there is reasonable evidence of fraud, payment manipulation, technical error or unauthorised activity, subject to applicable refund and consumer-protection obligations.',
      '7.7 Order Records: Customers should retain transaction IDs, PDF receipts, invoices, order confirmations and payment references.',
    ],
  },
  {
    id: 'terms-8',
    number: '8',
    title: 'PRICING, TAXES, DISCOUNTS AND PROMOTIONAL OFFERS',
    bullets: [
      '8.1 Product Pricing: Prices will be displayed on the applicable product page or communicated through an authorised sales channel.',
      '8.2 Applicable Taxes: Prices displayed are represented transparently; applicable taxes (if and when applicable under prevailing tax thresholds and Indian tax laws) will be clearly disclosed at checkout and on the receipt.',
      '8.3 Price Changes: ExamBoost may revise future product prices without affecting already confirmed purchases, subject to applicable law and contractual commitments.',
      '8.4 Promotional Offers: Promotional offers may be subject to limited availability, specific validity dates, examination categories, eligible customer groups, minimum purchase conditions, unique promotional codes, non-combinability with other offers, and product-specific restrictions.',
      '8.5 Discount Eligibility: Customers must satisfy the conditions specified for the relevant discount.',
      '8.6 Misuse of Offers: Fraudulent use of promotional codes, referral offers, employee discounts or special pricing is prohibited.',
      '8.7 Expiry: Expired promotional codes cannot automatically be reinstated.',
      '8.8 Price Errors: Where a genuine technical or clerical pricing error occurs, ExamBoost may investigate the order and communicate an appropriate resolution before proceeding, subject to applicable law.',
      '8.9 No False Discount Claims: Displayed discounts and promotional comparisons will be represented accurately and in compliance with applicable advertising and e-commerce rules.',
    ],
  },
  {
    id: 'terms-9',
    number: '9',
    title: 'PAYMENT TERMS AND TRANSACTION SECURITY',
    bullets: [
      '9.1 Authorised Payment Methods: Payments must be made through the authorised payment methods displayed on the website (such as Razorpay checkout) or officially communicated by ExamBoost.',
      '9.2 Payment Methods: Available methods may include UPI, Debit cards, Credit cards, Net banking, Approved payment gateways, and Other authorised digital payment methods.',
      '9.3 Payment Verification: Activation may remain pending until the transaction is verified.',
      '9.4 Failed Transactions: If a payment fails but an amount is debited, the customer should contact the payment provider and ExamBoost (info@examboost.in) with the transaction reference.',
      '9.5 Duplicate Payments: Duplicate successful payments for the same order will be investigated and handled according to the applicable refund process.',
      '9.6 Unauthorised Payments: Customers must not pay through unofficial links or personal accounts belonging to individuals claiming to represent ExamBoost.',
      '9.7 Payment Proof: ExamBoost may request Transaction reference, UTR number, Order ID, Payment screenshot, Bank transaction details, and Other reasonable supporting evidence.',
      '9.8 Fraud Prevention: Suspicious transactions may be temporarily held for verification.',
      '9.9 Chargebacks: Customers should contact ExamBoost regarding genuine payment or delivery issues. Nothing in these Terms prevents customers from exercising legitimate bank dispute or payment-provider rights.',
      '9.10 Fraudulent Chargebacks: Knowingly submitting false payment disputes or fabricated transaction claims is prohibited and may be investigated.',
    ],
  },
  {
    id: 'terms-10',
    number: '10',
    title: 'PRODUCT ACTIVATION AND DELIVERY',
    bullets: [
      '10.1 Digital Delivery: Purchased digital products are delivered exclusively online through Student dashboard activation, Registered email confirmation with PDF receipt, Login credentials, Digital access links, and Automated account provisioning.',
      '10.2 Activation Time: Activation may be automatic upon verified payment or manual in special support-assisted cases.',
      '10.3 Activation Communication: Customers receive confirmation after successful activation via their registered email and dashboard.',
      '10.4 Incorrect Credentials: Customers must report login or credential errors promptly.',
      '10.5 Non-Delivery: If payment is successful but access is not provided within the communicated timeframe, the customer should contact info@examboost.in for investigation and immediate resolution.',
      '10.6 Delivery Evidence: ExamBoost may maintain reasonable records of payment confirmation, account activation, access provisioning and delivery communications.',
      '10.7 Product Availability: Digital delivery does not require physical shipment unless a product expressly includes physical materials.',
    ],
  },
  {
    id: 'terms-11',
    number: '11',
    title: 'PRODUCT VALIDITY, ACCESS PERIOD AND EXPIRATION',
    bullets: [
      '11.1 Validity Period: Each product has a specified access duration (for example, till the respective 2027 examination cycle as stated on the package).',
      '11.2 Commencement: The validity period may begin from the activation date or another clearly disclosed date.',
      '11.3 Expiration: Access automatically expires after the specified validity period.',
      '11.4 No Automatic Extension: Expired access does not automatically create an entitlement to Free renewal, Additional validity, Refund, Complimentary upgrades, or Continued access.',
      '11.5 Extension Requests: Extension requests may be considered individually, subject to product conditions and written approval.',
      '11.6 Examination Postponement: Changes in official examination dates do not automatically extend the validity of a purchased product.',
      '11.7 Examination Cancellation: Cancellation, postponement or modification of an external examination does not automatically entitle a customer to a refund or extension, subject to the advertised product commitments and applicable law.',
      '11.8 Product-Specific Validity: The validity of one purchased product does not extend to other products.',
    ],
  },
  {
    id: 'terms-12',
    number: '12',
    title: 'STRICT CANCELLATION, REFUND, RETURN AND EXCHANGE POLICY',
    subsections: [
      {
        heading: '12.1–12.2 Nature of Digital Products & General Final-Sale Policy',
        paragraphs: [
          'ExamBoost primarily provides digital educational resources that are activated and provisioned electronically without physical delivery. Once a digital product has been activated, access credentials have been issued, test content has been made available or the purchased service has been provisioned, the purchase will generally be treated as final.',
        ],
      },
      {
        heading: '12.3 No Change-of-Mind Refund',
        paragraphs: [
          'Subject to applicable law, a customer will not ordinarily be entitled to cancel an activated purchase or obtain a refund merely because:',
        ],
        bullets: [
          'The customer changes their mind or loses interest.',
          'The customer changes their career plans or selects another examination.',
          'The customer decides not to prepare or does not have sufficient time.',
          'The customer finds another educational provider or independently stops studying.',
          'The customer does not use the purchased product or fails to complete the syllabus.',
          'The customer does not achieve a desired score, rank, percentile, or fails an external examination.',
          'The customer purchases a different product after activation or is dissatisfied with personal study progress.',
        ],
      },
      {
        heading: '12.4–12.19 Exceptions, Deficiencies, Duplicate Payments & Statutory Rights',
        bullets: [
          '12.4 Wrong Product Selection: Customers are responsible for reviewing the product description before payment. However, where a product is materially different from what was advertised or agreed, applicable legal remedies remain available.',
          '12.5 Non-Usage: Not logging into the dashboard or not attempting tests does not, by itself, mean digital access was not delivered.',
          '12.6 Partial Usage: Where a product has been activated and partially used, a change-of-mind request does not qualify for a refund, subject to applicable law.',
          '12.7 Pre-Activation Cancellation: Requests received before activation may be reviewed based on order status, payment settlement, provisioning status, promotional conditions, lawful processing costs, and consumer-protection requirements.',
          '12.8 Duplicate Payments: Verified duplicate payments for the same order will be refunded.',
          '12.9 Non-Delivery & 12.10 Material Product Deficiency: If payment was received and access was not delivered or a verified material mismatch attributable to ExamBoost remains unresolved, ExamBoost will investigate and provide access restoration, replacement, or refund as required by law.',
          '12.11 Technical Access Failure & 12.12 Unauthorised Transaction: Reported technical issues will be investigated first; unauthorised payment claims will be coordinated with the payment gateway.',
          '12.13–12.15 Approval & Processing: Approved refunds are processed via the original payment method within timelines governed by the bank/payment gateway (typically 5–7 business days).',
          '12.16 Non-Refundable Circumstances: Personal dissatisfaction unrelated to a product deficiency, user-side internet/device issues, expiry of validity, or misplacement of login credentials do not independently qualify for a refund.',
          '12.17–12.19 Statutory Rights & Communication: Nothing in this policy excludes any mandatory consumer right under Indian law. Decisions are communicated to the registered email address.',
        ],
      },
    ],
  },
  {
    id: 'terms-13',
    number: '13',
    title: 'PRODUCT-SPECIFIC CONDITIONS: US CPA, US CMA, US CIA, EA AND ACCA',
    bullets: [
      '13.1 Certification Preparation: Professional certification products are intended solely to support preparation.',
      '13.2 Examination Authority: The relevant certification authority independently determines eligibility, registration, fees, schedules, exam centres, passing criteria, and policies.',
      '13.3 Independent Verification: Students must independently verify all official certification requirements before registration.',
      '13.4–13.5 No Certification Guarantee: Purchasing a preparation product does not make a student a certified professional and ExamBoost does not guarantee passing, licensing, membership, employment, salary, promotion, or immigration benefits.',
      '13.6–13.9 Fees, Syllabi & Ownership: External examination fees are not included unless stated in writing. External syllabus changes may affect materials; official third-party materials remain subject to their respective owners.',
    ],
  },
  {
    id: 'terms-14',
    number: '14',
    title: 'PRODUCT-SPECIFIC CONDITIONS: JEE, NEET, CUET AND OTHER INDIAN EXAMINATIONS',
    bullets: [
      '14.1 Examination Preparation: These products are intended for examination practice and preparation.',
      '14.2 Mock Test Structure: Depending on the package, mock tests may include full-syllabus tests, paper-pair sessions (such as JEE Advanced Paper 1 + Paper 2 sessions), subject-wise tests, chapter-wise tests, part-syllabus tests, and actual previous-year questions (PYQs).',
      '14.3 Question Formats: Question formats may include single/multiple-choice, numerical value, assertion-reason, or other exam-aligned formats.',
      '14.4–14.5 Official Pattern Changes & Procedures: Official examination authorities (such as NTA, IITs, UPSC, SSC, etc.) may revise syllabi, marking schemes, or schedules independently.',
      '14.6–14.8 Indicative Practice Scores & Package Scope: Practice scores, AIR estimates, and percentile predictions are indicative practice tools and not official examination results. Access is limited to the purchased package unless stated otherwise.',
    ],
  },
  {
    id: 'terms-15',
    number: '15',
    title: 'TEST SERIES, MOCK TESTS AND ASSESSMENT RULES',
    bullets: [
      '15.1 Personal Use: Test series are intended strictly for individual educational use.',
      '15.2 Attempt & Time Restrictions: Tests may have specified attempt limits, timers, or release schedules.',
      '15.3–15.6 Timed Execution & Interruptions: Users are responsible for stable internet/device power during timed tests. Where supported, tests auto-submit when the timer expires.',
      '15.7 Answer Changes: Answer modifications may not be possible after final submission.',
      '15.8–15.12 Availability, Analytics, Error Reporting & Non-Official Rank: Rankings and comparative analytics are internal educational indicators and not official national rankings. Users can report suspected question/key errors for academic review.',
    ],
  },
  {
    id: 'terms-16',
    number: '16',
    title: 'EDUCATIONAL CONTENT, QUESTION BANKS AND ACCURACY',
    bullets: [
      '16.1–16.2 Content Quality & Sources: ExamBoost makes reasonable efforts to maintain high-quality, exam-relevant content developed internally or sourced through authorised channels.',
      '16.3–16.6 Errors & Corrections: Occasional typographical, answer-key, formatting, or display errors may occur. Users may report errors with the question ID/number to info@examboost.in for academic verification and correction within a reasonable timeframe.',
      '16.7–16.8 No Exhaustiveness or Replication Guarantee: No mock test or question bank guarantees exact replication of future official examination papers.',
    ],
  },
  {
    id: 'terms-17',
    number: '17',
    title: 'AI-ASSISTED FEATURES AND AUTOMATED TECHNOLOGY',
    bullets: [
      '17.1 AI Availability: Select packages (such as Elite tiers) include AI-assisted tools such as custom test builders or automated insights.',
      '17.2–17.3 AI Outputs & Verification: AI-generated explanations, questions, and recommendations may occasionally be inaccurate or incomplete and should be independently verified against standard textbooks and official exam syllabi.',
      '17.4–17.5 Usage Limits & Fair Use: AI features may operate with credit-based allowances and fair-usage protections. Automated bots, scraping, or attempts to bypass AI limits are prohibited.',
      '17.6–17.9 Service Availability & Disclaimers: AI functionality may rely on third-party infrastructure and may be updated for operational or security reasons; material changes affecting paid features will honour existing commitments. AI outputs do not constitute official examination, legal, financial, or professional advice.',
    ],
  },
  {
    id: 'terms-18',
    number: '18',
    title: 'INTELLECTUAL PROPERTY AND OWNERSHIP RIGHTS',
    bullets: [
      '18.1–18.2 Protected Materials: ExamBoost and its licensors retain ownership rights in the website design, brand identity, logos, graphics, original questions, written solutions, test structures, software, source code, dashboard interface, analytics reports, and documentation.',
      '18.3–18.4 Limited Licence & No Ownership Transfer: Purchase grants a limited, personal, non-exclusive, non-transferable licence to access the purchased product during its validity period. No underlying IP ownership is transferred.',
      '18.5 Prohibited Activities: Users must not reproduce, redistribute, sell, upload publicly, screen-record/share restricted test papers or paid answer keys, scrape databases, reverse-engineer software, train competing commercial models/products on restricted ExamBoost materials, or remove ownership notices.',
      '18.6–18.7 Third-Party Rights & Enforcement: Third-party exam names and trademarks belong to their respective authorities. Verified IP violations may lead to account termination and lawful enforcement.',
    ],
  },
  {
    id: 'terms-19',
    number: '19',
    title: 'PROHIBITED ACTIVITIES AND PLATFORM MISUSE',
    bullets: [
      '19.1 Account Misuse: Credential sharing, account selling, unauthorised subscription transfers, or unauthorised account access.',
      '19.2 Technical Misuse: Attempting hacking, malware injection, vulnerability exploitation, auth bypass, API request manipulation, server disruption, or automated scraping.',
      '19.3 Assessment Misuse: Manipulating test results, exploiting system defects, leaking paid answer keys, or falsifying reports.',
      '19.4 Commercial Misuse: Reselling digital products or operating unauthorised competing services using ExamBoost content.',
      '19.5 Fraudulent Conduct: Fabricated payment evidence, promo-code abuse, fake identities, or knowingly false disputes.',
      '19.6 Abusive Conduct: Harassing or threatening support staff, or impersonating ExamBoost representatives.',
      '19.7 Enforcement: ExamBoost may investigate suspected misuse and take proportionate technical and legal action.',
    ],
  },
  {
    id: 'terms-20',
    number: '20',
    title: 'ACCOUNT SUSPENSION, RESTRICTION AND TERMINATION',
    bullets: [
      '20.1 Grounds for Restriction: Fraudulent activity, unauthorised access, account sharing, payment manipulation, IP infringement, cybersecurity threats, or material breach of these Terms.',
      '20.2–20.3 Temporary Suspension & Notice: Temporary restrictions may be applied while investigating security/compliance issues, with reasonable notice and opportunity to respond where practicable.',
      '20.4–20.5 Permanent Termination & Review: Serious or repeated violations may lead to permanent termination. Users may request a review at info@examboost.in if they believe a restriction was a false positive.',
      '20.6–20.7 Financial & Surviving Obligations: Any post-termination adjustment is assessed under applicable law. Confidentiality, IP, payment, and dispute provisions survive termination.',
    ],
  },
  {
    id: 'terms-21',
    number: '21',
    title: 'PLATFORM AVAILABILITY AND TECHNICAL REQUIREMENTS',
    bullets: [
      '21.1–21.2 Availability & Maintenance: ExamBoost aims to maintain reliable 24/7 digital access but may experience scheduled maintenance, server/hosting updates, payment gateway downtime, or external network disruptions.',
      '21.3–21.5 User Device Requirements: Users must maintain an updated modern browser, compatible device, reliable internet connection, and updated OS. ExamBoost is not liable for issues solely caused by user-side devices or poor internet connectivity.',
      '21.6–21.8 Support & Restoration: Users may report persistent technical bugs to info@examboost.in with screenshots and Order ID. ExamBoost will make reasonable efforts to restore service or provide lawful remedies where a verified material failure prevents paid access.',
    ],
  },
  {
    id: 'terms-22',
    number: '22',
    title: 'THIRD-PARTY SERVICES AND EXTERNAL LINKS',
    bullets: [
      '22.1 External Providers: ExamBoost integrates reputable third-party services for payment processing (e.g., Razorpay), cloud hosting/database (e.g., Supabase/Vercel), email/SMS delivery, analytics, and AI tools.',
      '22.2–22.4 External Websites: Links to official exam authorities or third-party resources operate under their own separate terms and privacy policies.',
      '22.5–22.6 Third-Party Outages & No Endorsement: External hyperlinks do not imply official affiliation with examination bodies unless explicitly stated.',
    ],
  },
  {
    id: 'terms-23',
    number: '23',
    title: 'PRIVACY, PERSONAL DATA AND COMMUNICATIONS',
    bullets: [
      '23.1–23.3 Collection & Purpose: ExamBoost collects limited personal data (name, email, phone, order/payment references, test analytics, technical logs) strictly for account provisioning, payment verification, performance reporting, customer support, security, and legal compliance.',
      '23.4 Payment Security: Card numbers, CVV, UPI PINs, and net-banking passwords are processed directly by authorised PCI-DSS payment gateways and are never stored by ExamBoost.',
      '23.5–23.10 Privacy Policy & Rights: All personal data is governed by our Privacy Policy (https://www.examboost.in/privacy-policy) and applicable Indian data-protection law (including the Digital Personal Data Protection Act, 2023). Nothing grants ExamBoost unrestricted ownership over user data.',
    ],
  },
  {
    id: 'terms-24',
    number: '24',
    title: 'STUDENT PERFORMANCE, RESULTS AND NO GUARANTEE',
    bullets: [
      '24.1 Educational Purpose: ExamBoost is strictly a practice and assessment platform.',
      '24.2 No Guaranteed Results: ExamBoost does not guarantee any examination score, percentile, All India Rank (AIR), cutoff qualification, college admission, professional certification, employment, or salary.',
      '24.3–24.5 Individual Performance & Indicative Scores: Outcomes depend on individual preparation, revision, and actual exam-day conditions. Mock analytics are purely educational indicators.',
      '24.6–24.8 Independent Decisions: Students remain solely responsible for their academic, exam registration, and career decisions.',
    ],
  },
  {
    id: 'terms-25',
    number: '25',
    title: 'ADVERTISEMENTS, TESTIMONIALS AND PROMOTIONAL REPRESENTATIONS',
    bullets: [
      '25.1–25.2 Accuracy: Marketing descriptions accurately reflect actual package inclusions.',
      '25.3–25.4 Testimonials: Any reviews or student stories represent individual experiences and do not promise identical outcomes for other students.',
      '25.5–25.6 Offers & Third-Party Trademarks: Official exam names (JEE Main, JEE Advanced, NEET, UPSC, SSC, etc.) are used purely to identify target examinations and do not imply official endorsement by NTA, IITs, or government agencies.',
    ],
  },
  {
    id: 'terms-26',
    number: '26',
    title: 'CUSTOMER SUPPORT AND COMMUNICATION',
    bullets: [
      '26.1 Support Channels: Email info@examboost.in, official Contact form (https://www.examboost.in/contact), or Telephone +91-11-4058-1354.',
      '26.2 Required Details: Please include Registered name, Registered email, Order ID, Payment reference, and Issue description.',
      '26.3–26.6 Response, Limits & Records: Response times depend on query complexity. Support cannot alter official external examination outcomes. Written email confirmations govern specific resolutions.',
    ],
  },
  {
    id: 'terms-27',
    number: '27',
    title: 'GRIEVANCE REDRESSAL MECHANISM',
    subsections: [
      {
        heading: '27.1 Designated Grievance Officer',
        bullets: [
          `Grievance Officer: ${LEGAL_ENTITY_INFO.grievanceOfficerName}`,
          `Dedicated Email: ${LEGAL_ENTITY_INFO.grievanceEmail}`,
          `Telephone: ${LEGAL_ENTITY_INFO.phone}`,
          `Operational Mode & Correspondence: ${LEGAL_ENTITY_INFO.operationalOffice}`,
        ],
      },
      {
        heading: '27.2–27.8 Complaint Procedure, SLA & Consumer Forums',
        bullets: [
          '27.2 Eligible Complaints: Payment discrepancies, delayed activation, missing access, technical defects, refund reviews, or privacy grievances.',
          '27.3–27.5 Timelines: Grievances are acknowledged within 48 hours and resolved within applicable statutory timeframes (ordinarily within one month of receipt under India Consumer Protection (E-Commerce) Rules).',
          '27.6–27.8 Investigation & Statutory Forums: Nothing prevents a customer from approaching the National Consumer Helpline or a competent Consumer Commission.',
        ],
      },
    ],
  },
  {
    id: 'terms-28',
    number: '28',
    title: 'LIMITATION OF LIABILITY',
    bullets: [
      '28.1 Applicable Law: Limitations below apply strictly to the maximum extent permitted under Indian law.',
      '28.2 Indirect Losses: ExamBoost is not liable for indirect, incidental, or consequential losses lawfully excludable.',
      '28.3–28.6 External Authorities, Study Outcomes & Third-Party Failures: ExamBoost is not responsible for external exam authority decisions, personal study results, user-side device/network failures, or external outages beyond reasonable control.',
      '28.7–28.8 Non-Excludable Rights: Nothing excludes liability for fraud, wilful misconduct, gross negligence, or mandatory statutory consumer rights that cannot lawfully be excluded.',
    ],
  },
  {
    id: 'terms-29',
    number: '29',
    title: 'INDEMNIFICATION',
    bullets: [
      '29.1–29.2 User Responsibility: Users remain responsible for losses and reasonable legal costs directly resulting from their own unlawful conduct, payment fraud, intentional IP infringement, commercial piracy, or deliberate security attacks against ExamBoost.',
      '29.3–29.4 Fair Scope: Users are never required to indemnify ExamBoost for losses caused by ExamBoost’s own negligence or statutory breach.',
    ],
  },
  {
    id: 'terms-30',
    number: '30',
    title: 'FORCE MAJEURE AND UNCONTROLLABLE EVENTS',
    bullets: [
      '30.1–30.2 Events Beyond Control: ExamBoost is not liable for delays caused by natural disasters, government orders, power grid failures, widespread internet infrastructure outages, third-party cloud/payment-network outages, or public emergencies.',
      '30.3–30.5 Communication & Restoration: Reasonable efforts will be made to notify affected users and restore service promptly.',
    ],
  },
  {
    id: 'terms-31',
    number: '31',
    title: 'MODIFICATIONS TO PRODUCTS AND SERVICES',
    bullets: [
      '31.1–31.3 Platform Updates: ExamBoost continuously improves software, fixes reported question typos, updates solutions, and adds syllabus-aligned tests.',
      '31.4–31.6 Paid Feature Protection: Changes will not arbitrarily remove material paid deliverables already promised to active subscribers without appropriate alternative arrangements under applicable law.',
    ],
  },
  {
    id: 'terms-32',
    number: '32',
    title: 'AMENDMENTS TO THESE TERMS',
    bullets: [
      '32.1–32.3 Updates & Effective Date: ExamBoost may revise these Terms to reflect legal updates, new exam categories, or security needs, updating the Last Updated date upon publication on https://www.examboost.in/terms.',
      '32.4–32.6 Non-Retroactive Protection: Updates do not retrospectively strip existing confirmed purchase rights except where required by law.',
    ],
  },
  {
    id: 'terms-33',
    number: '33',
    title: 'GOVERNING LAW AND DISPUTE RESOLUTION',
    bullets: [
      '33.1 Governing Law: These Terms are governed by and construed in accordance with the laws of India.',
      '33.2–33.4 Good-Faith Resolution: Customers are encouraged to first contact support (info@examboost.in) for rapid resolution or good-faith mediation.',
      '33.5–33.8 Consumer Commissions & Statutory Rights: Nothing waives a consumer’s statutory right to approach a competent Consumer Commission or lawful court under Indian consumer-protection laws.',
    ],
  },
  {
    id: 'terms-34',
    number: '34',
    title: 'GENERAL LEGAL PROVISIONS',
    bullets: [
      '34.1 Severability: If any clause is held unenforceable, remaining clauses continue in full force.',
      '34.2 Entire Agreement: These Terms, the Privacy Policy, Refund Policy, product page disclosures, and purchase receipt/confirmation form the complete agreement.',
      '34.3 Order of Interpretation: Specific written purchase commitments prevail over general statements in the event of conflict.',
      '34.4–34.11 No Waiver, Relationship, Electronic Records & Survival: Electronic purchase records, email receipts, and logs serve as valid records under the Information Technology Act, 2000. English is the controlling version.',
    ],
  },
  {
    id: 'terms-35',
    number: '35',
    title: 'CONTACT INFORMATION AND FINAL ACKNOWLEDGEMENT',
    subsections: [
      {
        heading: 'Official Contact Details',
        bullets: [
          `Brand / Platform: ${LEGAL_ENTITY_INFO.brandName} (${LEGAL_ENTITY_INFO.websiteUrl})`,
          `Operated By: ${LEGAL_ENTITY_INFO.operatedBy}`,
          `Customer Support & Legal Email: ${LEGAL_ENTITY_INFO.supportEmail}`,
          `Telephone: ${LEGAL_ENTITY_INFO.phone}`,
          `Grievance Officer: ${LEGAL_ENTITY_INFO.grievanceOfficerName}`,
        ],
      },
      {
        heading: 'Final User Acknowledgement',
        paragraphs: [
          'By registering, purchasing or using ExamBoost services, the customer acknowledges that:',
        ],
        bullets: [
          'They have had an opportunity to review the applicable Terms & Conditions and Privacy Policy.',
          'They understand the product description, test counts, and validity period.',
          'They understand the digital delivery process and final-sale cancellation/refund conditions.',
          'They understand that practice scores and analytics do not guarantee official examination success.',
          'They agree not to share credentials or redistribute paid digital content.',
          'They understand that mandatory statutory consumer rights under Indian law remain unaffected.',
        ],
      },
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'privacy-1',
    number: '1',
    title: 'INTRODUCTION AND PURPOSE OF THIS PRIVACY POLICY',
    subsections: [
      {
        heading: '1.1 Introduction',
        paragraphs: [
          'Welcome to ExamBoost ("ExamBoost", "we", "our" or "us"). ExamBoost operates as an online educational preparation and digital assessment platform offering examination-oriented practice resources, online test series, mock examinations, question banks, performance analytics and related digital educational services.',
          'This Privacy Policy explains how ExamBoost collects, receives, stores, processes, uses, shares, protects and manages personal information when individuals visit https://www.examboost.in, register an account, purchase products, access student dashboards or communicate with us.',
        ],
      },
      {
        heading: '1.2 Purpose of This Policy',
        paragraphs: ['This Privacy Policy establishes transparency regarding:'],
        bullets: [
          'Personal information submitted during registration and account management.',
          'Purchaser, order, and payment transaction references.',
          'Examination attempts, answer logs, and AI/performance analytics.',
          'Website usage, essential cookies, and security logs.',
          'Third-party payment, hosting, and email service providers.',
          'Information retention, deletion requests, children’s data protection, breach management, and grievance procedures.',
        ],
      },
      {
        heading: '1.3–1.6 Scope, Consent & Related Policies',
        bullets: [
          '1.3 Scope: Applies to website visitors, registered users, students, customers, parents/guardians purchasing for minors, and anyone contacting ExamBoost support.',
          '1.4 Acceptance: By accessing or using our platform, users acknowledge having had an opportunity to review this Policy. Where legally required under Indian law, affirmative consent is requested.',
          '1.5 Separate Consent: Accepting general website terms does not automatically grant consent for optional marketing or non-essential cookies.',
          '1.6 Related Policies: Read together with ExamBoost Terms & Conditions (/terms) and Refund Policy (/refund).',
        ],
      },
    ],
  },
  {
    id: 'privacy-2',
    number: '2',
    title: 'DEFINITIONS AND INTERPRETATION',
    bullets: [
      '2.1 Personal Data: Information about an identifiable individual covered by applicable Indian data-protection legislation.',
      '2.2–2.5 User / Student / Customer / Purchaser: Individuals visiting the site, preparing using test series, or completing payment.',
      '2.6 Account Information & 2.7 Processing: Login credentials, preferences, and automated/manual operations performed on data.',
      '2.8 Data Principal: The individual to whom personal data relates under the Digital Personal Data Protection Act, 2023 (DPDP Act).',
      '2.9 Data Fiduciary & 2.10 Data Processor: ExamBoost determines purpose/means of processing as Data Fiduciary; authorised infrastructure/payment partners act as Data Processors where applicable.',
      '2.11–2.14 Third-Party Providers, Cookies, Student Dashboard & Applicable Laws: Includes Indian IT Act, DPDP Act 2023, and Consumer Protection (E-Commerce) Rules.',
    ],
  },
  {
    id: 'privacy-3',
    number: '3',
    title: 'CATEGORIES OF PERSONAL INFORMATION WE MAY COLLECT',
    subsections: [
      {
        heading: '3.1–3.3 Identity, Contact & Account Data',
        bullets: [
          'Identity & Contact: Full name, registered email address, mobile number (where provided), parent/guardian contact where required, and support correspondence.',
          'Account Data: Unique User ID, encrypted password hashes, OAuth authentication tokens (e.g., Google Sign-In if used), registration date, and login security logs.',
        ],
      },
      {
        heading: '3.4–3.5 Educational & Academic Performance Information',
        bullets: [
          'Target exam category (e.g., JEE Main, JEE Advanced, NEET, UPSC, SSC), enrolled test series, test attempts, selected answers, time spent per question, accuracy percentage, chapter-wise analysis, and mistake-notebook records.',
        ],
      },
      {
        heading: '3.6–3.9 Transaction, Billing, Technical & Support Data',
        bullets: [
          'Transactions: Order ID, Payment ID, purchased series ID/name, amount paid, timestamps, payment status, PDF receipt records, and refund correspondence.',
          'Technical & Communications: IP address, browser/OS category, session tokens, error diagnostics, emails to info@examboost.in, and contact form messages.',
        ],
      },
      {
        heading: '3.10–3.11 Uploaded & Optional Data',
        bullets: [
          'Any voluntary survey feedback or support screenshots submitted by the user. Providing optional feedback is not mandatory unless stated.',
        ],
      },
    ],
  },
  {
    id: 'privacy-4',
    number: '4',
    title: 'HOW WE COLLECT PERSONAL INFORMATION',
    bullets: [
      '4.1 Direct Collection: Account signup, onboarding preferences, purchasing a test series, submitting the contact form, or emailing support.',
      '4.2 Automatic Collection: Essential session tokens, technical request logs, and anti-abuse monitoring during website interaction.',
      '4.3 Payment Gateways: Verified order/payment status received from authorised payment processors such as Razorpay.',
      '4.4–4.6 Third-Party Authentication & Support Channels: OAuth sign-in details (when chosen by user) and official support emails/calls.',
    ],
  },
  {
    id: 'privacy-5',
    number: '5',
    title: 'PURPOSES FOR WHICH WE PROCESS PERSONAL INFORMATION',
    bullets: [
      '5.1–5.5 Core Account & Order Operations: Account creation, authentication, instant digital test series activation, order verification, duplicate payment detection, and issuing PDF receipts.',
      '5.6–5.8 Educational Delivery & Support: Delivering CBT mock tests, calculating percentile/AIR practice analytics, Mistake Notebook generation, and answering customer support tickets.',
      '5.9–5.12 Improvement, Security & Compliance: Fixing bugs, preventing simultaneous credential-sharing abuse, fulfilling taxation/accounting records, and sending essential order/security emails.',
      '5.13–5.15 Marketing, AI Tools & Disputes: Processing selected chapters/topics for AI Custom Test generation (Elite plans), sending optional updates where permitted, and resolving payment disputes.',
    ],
  },
  {
    id: 'privacy-6',
    number: '6',
    title: 'LAWFUL BASIS AND CONSENT FOR DATA PROCESSING',
    bullets: [
      '6.1 Applicable Law: ExamBoost handles personal data in accordance with the Digital Personal Data Protection Act, 2023 (DPDP Act) and applicable Indian IT Rules.',
      '6.2–6.4 Informed Consent: Users give clear affirmative consent at registration and checkout with clear notice of data categories and purposes.',
      '6.5–6.6 Withdrawal of Consent: Users may withdraw optional consent anytime by writing to info@examboost.in. Note that essential account/payment data is required to continue providing active test-series access.',
      '6.7–6.8 Legal Retention: Necessary transaction logs may be retained to satisfy statutory tax, accounting, or dispute obligations.',
    ],
  },
  {
    id: 'privacy-7',
    number: '7',
    title: 'STUDENT ACCOUNTS AND DASHBOARD INFORMATION',
    bullets: [
      '7.1–7.5 Dashboard Provisioning: Accounts store enrolled test series, test attempt history, and diagnostic analytics so students can track improvement across mock sessions.',
      '7.6–7.8 Security, Closure & Ownership: Simultaneous suspicious login patterns may be monitored to protect against account sharing. Account closure/deletion can be requested via info@examboost.in.',
    ],
  },
  {
    id: 'privacy-8',
    number: '8',
    title: 'PAYMENT INFORMATION AND FINANCIAL DATA',
    bullets: [
      '8.1–8.2 Gateway Processing: Payments are processed through authorised RBI/PCI-DSS compliant payment gateways (such as Razorpay). ExamBoost stores only non-sensitive Order IDs, Payment IDs, amounts, status, and receipt details.',
      '8.3 Sensitive Credentials Never Stored: Card numbers, CVV codes, UPI PINs, and net-banking passwords are entered directly on the gateway and are never collected or stored by ExamBoost.',
      '8.4–8.10 Verification, Refunds & Safety: Transaction references verify activation and refund eligibility. Never share your OTP, UPI PIN, CVV, or password with anyone claiming to represent ExamBoost.',
    ],
  },
  {
    id: 'privacy-9',
    number: '9',
    title: 'COOKIES AND SIMILAR TECHNOLOGIES',
    bullets: [
      '9.1–9.4 Essential & Preference Cookies: Used to keep your login session active during CBT mock tests, maintain dark/light preferences, and enforce security checks.',
      '9.5–9.6 Analytics & Optional Cookies: Where analytics tools operate, they measure aggregate technical performance and page stability without selling user profiles.',
      '9.7–9.10 Browser Controls: You can clear or restrict cookies in your browser settings, though disabling essential session cookies will prevent login and test-saving functionality.',
    ],
  },
  {
    id: 'privacy-10',
    number: '10',
    title: 'AI TECHNOLOGIES AND AUTOMATED PROCESSING',
    bullets: [
      '10.1–10.3 AI Practice Features: AI Custom Test Builders process selected subjects, chapters, difficulty levels, and question counts solely to assemble personalised practice papers.',
      '10.4–10.5 Third-Party AI Infrastructure & Hygiene: Users should avoid entering passwords, bank details, or unnecessary personal IDs into AI input prompts.',
      '10.6–10.9 Outputs & Modifications: AI outputs are strictly educational practice tools and do not determine official university admissions or statutory outcomes.',
    ],
  },
  {
    id: 'privacy-11',
    number: '11',
    title: 'THIRD-PARTY SERVICE PROVIDERS AND DATA SHARING',
    bullets: [
      '11.1–11.4 Necessary Operational Sharing: Limited data is shared strictly as needed with infrastructure partners—cloud database/auth providers (e.g., Supabase), hosting providers, payment gateways (e.g., Razorpay), and transactional email delivery providers (SMTP/Gmail/Resend) for sending purchase PDF receipts.',
      '11.5–11.6 Provider Obligations: Third-party providers operate under strict security controls and their respective privacy frameworks.',
      '11.7 No Sale of Personal Data: ExamBoost NEVER sells student emails, phone numbers, or personal profiles to commercial data brokers or spam lists.',
      '11.8–11.10 Lawful Disclosures: Information is shared outside operational partners only when legally compelled by valid court orders or regulatory authorities.',
    ],
  },
  {
    id: 'privacy-12',
    number: '12',
    title: 'MARKETING, PROMOTIONAL AND SERVICE COMMUNICATIONS',
    bullets: [
      '12.1 Essential Service Emails: Transactional receipts, PDF invoices, password resets, payment confirmations, and security alerts are delivered automatically.',
      '12.2–12.6 Optional Promotional Updates & Opt-Out: Users can opt out of optional promotional emails anytime via unsubscribe links or by emailing info@examboost.in.',
    ],
  },
  {
    id: 'privacy-13',
    number: '13',
    title: 'DATA STORAGE, SECURITY AND PROTECTION',
    bullets: [
      '13.1–13.6 Technical Safeguards: HTTPS/TLS encryption in transit, row-level database access controls, hashed passwords via managed authentication, role-restricted admin access, and gateway-isolated payment processing.',
      '13.7–13.10 Breach Protocol & User Duty: In the event of any verified data breach, ExamBoost will investigate, contain, remediate, and notify affected users and the Data Protection Board/authorities as mandated by Indian law. Users must protect their own passwords and email accounts.',
    ],
  },
  {
    id: 'privacy-14',
    number: '14',
    title: 'DATA RETENTION AND DELETION',
    bullets: [
      '14.1–14.6 Purpose-Based Retention: Active accounts and mock test histories remain available while your account is active so you can review performance. Billing/invoice records are retained as needed for Indian taxation, audit, and dispute resolution.',
      '14.7–14.12 Deletion Process & Anonymisation: You may request account/data deletion at info@examboost.in. After identity verification, eligible personal data is deleted or irreversibly anonymised, subject only to mandatory statutory tax/legal record retention.',
    ],
  },
  {
    id: 'privacy-15',
    number: '15',
    title: "CHILDREN'S PRIVACY AND MINOR USERS",
    bullets: [
      '15.1–15.5 Parental Involvement: Many JEE/NEET/CUET aspirants are under 18. Minor students should register and complete paid purchases under parent/legal guardian supervision and verifiable consent.',
      '15.6 Child Protection Commitment (DPDP Act): ExamBoost does not engage in harmful behavioural tracking or targeted third-party behavioural advertising directed at minor students.',
      '15.7–15.9 Guardian Requests: Parents or guardians may contact info@examboost.in at any time to review, update, or request deletion of a minor’s account.',
    ],
  },
  {
    id: 'privacy-16',
    number: '16',
    title: 'INTERNATIONAL DATA TRANSFERS',
    bullets: [
      '16.1–16.6 Cloud Infrastructure: Cloud authentication, database, hosting, or email providers may utilise servers located in India or compliant international regions in accordance with Indian DPDP Act rules and contractual security safeguards.',
    ],
  },
  {
    id: 'privacy-17',
    number: '17',
    title: 'USER PRIVACY RIGHTS AND REQUESTS',
    intro: ['Under Indian data-protection law (including the DPDP Act, 2023), Data Principals have rights to:'],
    bullets: [
      '17.1 Right to Access: Obtain a summary of personal data processed and processing activities.',
      '17.2–17.4 Right to Correction, Completion & Updating: Rectify inaccurate profile details.',
      '17.5 Right to Erasure: Request deletion of personal data no longer legally required.',
      '17.6 Right to Withdraw Consent: Revoke optional consent.',
      '17.7–17.9 Grievance Redressal, Nomination & Authority Complaint: Escalate complaints via our Grievance Officer (info@examboost.in) or nominate an individual / approach the Data Protection Board of India.',
      '17.10–17.13 Identity Verification & Timelines: Reasonable verification is required before executing data requests to prevent impersonation.',
    ],
  },
  {
    id: 'privacy-18',
    number: '18',
    title: 'ACCOUNT CLOSURE AND PERSONAL DATA DELETION REQUESTS',
    bullets: [
      '18.1–18.4 Impact of Closure: Requesting account closure via info@examboost.in will permanently disable login and remove access to active test series and saved test histories.',
      '18.5–18.8 Mandatory Financial Records: Minimal payment/order records necessary for tax compliance or active chargeback disputes are retained solely for legal duration.',
    ],
  },
  {
    id: 'privacy-19',
    number: '19',
    title: 'THIRD-PARTY WEBSITES AND EXTERNAL LINKS',
    bullets: [
      '19.1–19.6 External Links: ExamBoost may link to official NTA/IIT/UPSC portals or payment gateways. Those external domains operate independently under their own privacy policies.',
    ],
  },
  {
    id: 'privacy-20',
    number: '20',
    title: 'DATA SHARING WITH PARENTS, GUARDIANS AND AUTHORISED PERSONS',
    bullets: [
      '20.1–20.6 Controlled Access: Student data is not shared with unrelated third parties. Where a parent/guardian purchases a plan for a minor student, order/activation status may be shared with the verified purchaser/guardian.',
    ],
  },
  {
    id: 'privacy-21',
    number: '21',
    title: 'INFORMATION SHARING WITH GOVERNMENT AND LEGAL AUTHORITIES',
    bullets: [
      '21.1–21.6 Valid Legal Orders: ExamBoost discloses data only in response to valid court orders, statutory notices, cyber-fraud investigations, or legal compliance obligations, strictly limited to what is lawfully required.',
    ],
  },
  {
    id: 'privacy-22',
    number: '22',
    title: 'PERSONAL DATA BREACHES AND INCIDENT MANAGEMENT',
    bullets: [
      '22.1–22.8 Incident Response: Suspected security incidents undergo immediate assessment, access containment, credential resets, and statutory notification to affected users and authorities where required by law.',
    ],
  },
  {
    id: 'privacy-23',
    number: '23',
    title: 'DATA ACCURACY AND USER RESPONSIBILITIES',
    bullets: [
      '23.1–23.7 Users are responsible for providing accurate email/contact details (so PDF receipts and test alerts deliver properly), protecting account credentials, and promptly reporting any suspicious account activity.',
    ],
  },
  {
    id: 'privacy-24',
    number: '24',
    title: 'CONFIDENTIALITY AND INTERNAL ACCESS CONTROL',
    bullets: [
      '24.1–24.6 Administrative access to student/order databases is strictly restricted, authenticated, and logged for operational support and security auditing only.',
    ],
  },
  {
    id: 'privacy-25',
    number: '25',
    title: 'PRIVACY POLICY FOR BUSINESS AND OPERATIONAL COMMUNICATIONS',
    bullets: [
      '25.1–25.5 Emails and contact-form messages sent to info@examboost.in are processed solely to resolve support/business enquiries and maintain compliance records.',
    ],
  },
  {
    id: 'privacy-26',
    number: '26',
    title: 'CHANGES AND UPDATES TO THIS PRIVACY POLICY',
    bullets: [
      '26.1–26.7 Material updates are published on https://www.examboost.in/privacy-policy with an updated effective date. Separate consent is requested whenever legally required.',
    ],
  },
  {
    id: 'privacy-27',
    number: '27',
    title: 'GRIEVANCE REDRESSAL AND PRIVACY COMPLAINTS',
    subsections: [
      {
        heading: '27.1–27.2 Designated Privacy & Grievance Officer',
        bullets: [
          `Officer / Contact: ${LEGAL_ENTITY_INFO.grievanceOfficerName}`,
          `Privacy & Grievance Email: ${LEGAL_ENTITY_INFO.privacyEmail}`,
          `Telephone: ${LEGAL_ENTITY_INFO.phone}`,
          `Operational Model: ${LEGAL_ENTITY_INFO.operationalOffice}`,
        ],
      },
      {
        heading: '27.3–27.9 Filing Complaints & Statutory Timelines',
        bullets: [
          '27.3–27.5 Include your Full Name, Registered Email, Order ID (if applicable), and concise description when writing to info@examboost.in.',
          '27.6–27.9 Complaints are acknowledged within 48 hours and resolved within applicable Indian statutory timelines. Users retain full statutory rights to approach the Data Protection Board of India or consumer forums.',
        ],
      },
    ],
  },
  {
    id: 'privacy-28',
    number: '28',
    title: 'LIMITATION OF PRIVACY-RELATED RESPONSIBILITY',
    bullets: [
      '28.1–28.7 Applied strictly to the extent permitted by law. ExamBoost is not liable for independent external websites or user-side credential leaks caused by weak/shared passwords, while preserving all mandatory statutory privacy protections.',
    ],
  },
  {
    id: 'privacy-29',
    number: '29',
    title: 'GOVERNING LAW AND JURISDICTION',
    bullets: [
      '29.1–29.6 Governed by the laws of India, including the Digital Personal Data Protection Act, 2023 and applicable rules. Mandatory statutory rights cannot be waived.',
    ],
  },
  {
    id: 'privacy-30',
    number: '30',
    title: 'GENERAL PROVISIONS',
    bullets: [
      '30.1–30.7 Severability, DPDP-consistent interpretation, no unrestricted ownership over user data, supplementary relationship with Terms & Conditions, English controlling text, and survival of legal/audit retention clauses.',
    ],
  },
  {
    id: 'privacy-31',
    number: '31',
    title: 'CONTACT INFORMATION',
    bullets: [
      `Official Website: ${LEGAL_ENTITY_INFO.websiteUrl}`,
      `General Support & Privacy Email: ${LEGAL_ENTITY_INFO.supportEmail}`,
      `Telephone: ${LEGAL_ENTITY_INFO.phone}`,
      `Operated By: ${LEGAL_ENTITY_INFO.operatedBy}`,
      `Privacy & Grievance Officer: ${LEGAL_ENTITY_INFO.grievanceOfficerName}`,
    ],
  },
  {
    id: 'privacy-32',
    number: '32',
    title: 'FINAL PRIVACY ACKNOWLEDGEMENT',
    intro: ['By accessing or using ExamBoost services, users acknowledge that:'],
    bullets: [
      'They have been provided an opportunity to review this Privacy Policy.',
      'They understand what account, payment-reference, and exam-performance information is processed.',
      'They understand sensitive payment card/UPI credentials are handled only by authorised payment gateways.',
      'They understand that ExamBoost does not sell personal student data and respects applicable DPDP Act 2023 rights.',
      'They understand how to contact info@examboost.in for access, correction, deletion, or grievance redressal.',
    ],
  },
];
