/**
 * Priority 2 – Option A Minimum-Coverage Batch (125 Questions, +14 Topics, 0 New Subjects)
 *
 * Non-HR P2 Streams (6 streams x 2 subjects x [+3 MCQ, +5 Text] = +96 Qs -> 16M/16T per stream):
 * - Accounting & Finance
 * - Banking & Insurance
 * - Business & Management
 * - Digital Marketing & SEO
 * - Economics
 * - Government & Competitive Exams
 *
 * Human Resources (1 stream x 2 subjects = +14 MCQ, +15 Text = +29 Qs, all 'technical' Domain Core):
 * - Elevates HR stream from 1 techMcq/0 techText to 15 techMcq/15 techText (24M/21T total),
 *   so Domain/Subject Core, HR/Behavioral, and Mixed all have >= 15 questions cleanly.
 */

module.exports = [
  {
    streamName: 'Accounting & Finance',
    subjects: [
      {
        name: 'Financial Statement Analysis & Valuation',
        topics: [
          {
            name: 'Working Capital & Corporate Treasury',
            description: 'Cash conversion cycle, liquidity ratios, capital structure, and cost of capital.',
          },
        ],
        mcqs: [
          ['Ratio & Cash Flow Analysis', 'easy', 'technical', 'Which financial statement reconciles net income with operating, investing, and financing cash movements?', ['Balance Sheet', 'Statement of Changes in Equity', 'Cash Flow Statement', 'Trial Balance'], 2],
          ['DCF & Capital Budgeting', 'medium', 'technical', 'In Discounted Cash Flow (DCF) valuation, which cash flow metric matches Enterprise Value rather than Equity Value alone?', ['Levered Net Income', 'Unlevered Free Cash Flow (FCFF)', 'Gross Revenue', 'Dividends Paid'], 1],
          ['Working Capital & Corporate Treasury', 'hard', 'technical', 'If Inventory Days = 45, Receivable Days = 35, and Payable Days = 30, what is the Cash Conversion Cycle?', ['50 days', '20 days', '110 days', '40 days'], 0],
        ],
        texts: [
          ['Ratio & Cash Flow Analysis', 'easy', 'technical', 'Why can a profitable company with rising Net Income still face a severe cash crunch?', 'Accrual revenue is recorded when earned rather than collected; surging accounts receivable, heavy inventory buildup, capital expenditures, or debt repayments can consume cash faster than accounting profit arrives.'],
          ['DCF & Capital Budgeting', 'medium', 'technical', 'Explain WACC (Weighted Average Cost of Capital) and why interest tax shields lower the after-tax cost of debt.', 'WACC blends the required return of equity and after-tax cost of debt weighted by market-value capital structure. Because interest expense is generally tax-deductible, net cost of debt equals r_d × (1 - tax rate).'],
          ['DCF & Capital Budgeting', 'hard', 'technical', 'Compare NPV (Net Present Value) and IRR (Internal Rate of Return) when ranking mutually exclusive projects.', 'NPV measures absolute dollar value added at the firm’s cost of capital and handles non-conventional cash flows cleanly. IRR gives a percentage hurdle sensitive to scale differences and multiple sign reversals, making NPV superior for mutually exclusive choices.'],
          ['Working Capital & Corporate Treasury', 'medium', 'technical', 'Compare Current Ratio and Quick (Acid-Test) Ratio when evaluating short-term liquidity.', 'Current Ratio divides total current assets by current liabilities. Quick Ratio strips out inventory (and prepaids), revealing whether near-cash assets and receivables alone cover immediate obligations.'],
          ['Ratio & Cash Flow Analysis', 'easy', 'hr', 'How do you explain an unexpected quarterly working-capital cash drop clearly to non-finance operations leads?', 'Connect the variance directly to concrete operational drivers they control—such as slower customer collections, higher safety-stock purchasing, or early supplier payments—and align on simple receivable/inventory targets.'],
        ],
      },
      {
        name: 'Auditing & Internal Controls',
        topics: [
          {
            name: 'SOX, Fraud Prevention & Audit Reporting',
            description: 'Segregation of duties, audit opinions, materiality thresholds, and fraud triangle.',
          },
        ],
        mcqs: [
          ['Audit Evidence & Assertions', 'easy', 'technical', 'Which financial statement assertion confirms that recorded assets and liabilities genuinely exist at the balance sheet date?', ['Completeness', 'Cutoff', 'Presentation', 'Existence'], 3],
          ['Internal Controls & Risk', 'medium', 'technical', 'Why is Segregation of Duties a foundational internal control in accounts payable?', ['To eliminate bank reconciliations', 'To bypass external audits', 'Splitting authorization, custody, and recordkeeping prevents one person from both committing and concealing fraud', 'To double invoice volume'], 2],
          ['SOX, Fraud Prevention & Audit Reporting', 'hard', 'technical', 'When financial statements contain a material misstatement that is NOT pervasive across the overall statements, which opinion does an auditor issue?', ['Adverse Opinion', 'Qualified Opinion', 'Unqualified Clean Opinion', 'Disclaimer of Opinion'], 1],
        ],
        texts: [
          ['Audit Evidence & Assertions', 'easy', 'technical', 'Compare Vouching and Tracing in substantive audit testing.', 'Vouching selects recorded journal entries backward to supporting source documents (invoices/receipts) to test Existence/Occurrence. Tracing follows source shipping/receiving documents forward into ledger entries to test Completeness.'],
          ['Internal Controls & Risk', 'medium', 'technical', 'Explain Preventive, Detective, and Corrective internal controls with one practical example each.', 'Preventive controls stop errors upfront (e.g., dual-signature approval limits). Detective controls spot issues afterward (monthly bank reconciliations). Corrective controls fix exceptions and prevent recurrence (journal adjustment workflow + access tightening).'],
          ['SOX, Fraud Prevention & Audit Reporting', 'medium', 'technical', 'Outline the three elements of the Fraud Triangle and how internal controls target Opportunity.', 'The Fraud Triangle comprises Pressure, Rationalization, and Opportunity. Strong approvals, reconciliation reviews, access logs, and mandatory vacations primarily restrict Opportunity.'],
          ['Audit Evidence & Assertions', 'hard', 'technical', 'How do external auditors determine Performance Materiality versus Overall Materiality?', 'Overall materiality sets the threshold at which misstatements could influence financial-statement users (e.g., % of pre-tax income). Performance materiality is set lower to provide a safety buffer against undetected aggregate misstatements across accounts.'],
          ['SOX, Fraud Prevention & Audit Reporting', 'medium', 'hr', 'How should an auditor handle client pushback when an internal control weakness needs escalation to the audit committee?', 'Remain objective, support findings with specific sampled evidence and risk impact rather than personal blame, give management fair opportunity to verify facts, and escalate unresolved material deficiencies transparently per standards.'],
        ],
      },
    ],
  },
  {
    streamName: 'Banking & Insurance',
    subjects: [
      {
        name: 'Banking Operations & Credit Risk',
        topics: [
          {
            name: 'Treasury, ALM & Digital Banking',
            description: 'Net interest margin, liquidity ratios, NPA classification, and payment rails.',
          },
        ],
        mcqs: [
          ['Retail Banking & KYC/AML', 'easy', 'technical', 'What is the primary regulatory purpose of Customer Due Diligence (CDD) and KYC onboarding checks?', ['Verify customer identity and detect money laundering, fraud, and sanctions risk', 'Increase branch footfall', 'Replace credit bureaus', 'Eliminate transaction fees'], 0],
          ['Credit Appraisal & Risk Ratios', 'medium', 'technical', 'Which metric measures whether a borrower’s net operating income comfortably covers scheduled principal and interest debt payments?', ['Inventory Turnover', 'Price-to-Sales Ratio', 'Gross Margin', 'Debt Service Coverage Ratio (DSCR)'], 3],
          ['Treasury, ALM & Digital Banking', 'hard', 'technical', 'In bank Asset-Liability Management (ALM), what creates interest rate risk when funding 20-year fixed mortgages using 3-month deposits?', ['Excess ATM cash', 'Foreign currency rounding only', 'Maturity and repricing mismatch if short-term deposit rates rise faster than fixed loan yields', 'Zero reserve requirements'], 2],
        ],
        texts: [
          ['Retail Banking & KYC/AML', 'easy', 'technical', 'Distinguish between KYC (Know Your Customer) and ongoing AML transaction monitoring.', 'KYC verifies customer identity, beneficial ownership, and risk profile at onboarding and periodic refreshes. Ongoing AML monitoring continuously screens live transactions for structuring, unusual velocity, or high-risk counterparties to file Suspicious Activity Reports.'],
          ['Credit Appraisal & Risk Ratios', 'medium', 'technical', 'Explain the 5 Cs of Credit used in commercial loan underwriting.', 'Character (credit history & integrity), Capacity (DSCR & cash flow ability to repay), Capital (owner skin-in-the-game equity), Collateral (pledged security coverage), and Conditions (industry, macro environment, loan covenants).'],
          ['Treasury, ALM & Digital Banking', 'medium', 'technical', 'What is Net Interest Margin (NIM) and why does Credit Cost (provisions for NPAs) matter alongside it?', 'NIM measures interest earned on loans/investments minus interest paid on deposits divided by average earning assets. High NIM achieved via risky subprime lending can be wiped out by surging credit losses/NPA provisions.'],
          ['Credit Appraisal & Risk Ratios', 'hard', 'technical', 'Compare Expected Loss (EL = PD × LGD × EAD) components in Basel credit risk modeling.', 'PD is Probability of Default; LGD is Loss Given Default (1 minus recovery rate after collateral); EAD is Exposure at Default (drawn balance plus expected undrawn credit-line drawdown).'],
          ['Retail Banking & KYC/AML', 'easy', 'hr', 'How do you handle a frustrated premium banking customer who refuses to submit updated KYC verification documents?', 'Empathize calmly, explain clearly that regulatory KYC protects their own account security against fraud rather than targeting them, and offer the fastest seamless upload/branch verification steps.'],
        ],
      },
      {
        name: 'Insurance Principles & Underwriting',
        topics: [
          {
            name: 'Reinsurance, Solvency & Fraud Detection',
            description: 'Risk transfer treaties, solvency margin, claims reserving, and fraud red flags.',
          },
        ],
        mcqs: [
          ['Core Insurance Principles', 'easy', 'technical', 'Which principle ensures an insured policyholder cannot profit from a loss beyond restoring their actual financial position?', ['Subrogation only', 'Indemnity', 'Proximate Cause', 'Moral Hazard'], 1],
          ['Underwriting & Claims Processing', 'medium', 'technical', 'Why do health and auto policies include Deductibles and Co-payments?', ['Share initial loss with policyholders to reduce small nuisance claims and moral hazard', 'Double agent commissions', 'Skip underwriting review', 'Eliminate policy contracts'], 0],
          ['Reinsurance, Solvency & Fraud Detection', 'hard', 'technical', 'What does IBNR (Incurred But Not Reported) reserve account for on an insurer’s balance sheet?', ['Reinsurer dividends', 'Future marketing budgets', 'Office rent arrears', 'Estimated claim liabilities for covered events that already occurred before reporting to the insurer'], 3],
        ],
        texts: [
          ['Core Insurance Principles', 'easy', 'technical', 'Explain Adverse Selection and Moral Hazard in insurance with one brief example each.', 'Adverse selection occurs when higher-risk individuals disproportionately buy cover unless underwriters price risk accurately. Moral hazard occurs when coverage reduces a policyholder’s incentive to avoid loss (e.g., neglecting fire alarms once insured).'],
          ['Underwriting & Claims Processing', 'medium', 'technical', 'Explain how Subrogation works after an auto insurer settles a not-at-fault policyholder’s claim.', 'Once the insurer indemnifies its customer promptly, Subrogation transfers legal recovery rights so the insurer can recover paid damages from the negligent at-fault driver or their insurer, keeping premiums fairer.'],
          ['Reinsurance, Solvency & Fraud Detection', 'medium', 'technical', 'Compare Proportional (Quota Share) and Non-Proportional (Excess of Loss) reinsurance.', 'Under Quota Share, the primary insurer cedes a fixed percentage of every risk, premium, and claim. Under Excess of Loss, the reinsurer pays only when a single catastrophic claim or aggregate loss exceeds an agreed retention threshold.'],
          ['Underwriting & Claims Processing', 'hard', 'technical', 'What operational controls help claims adjusters detect suspicious insurance fraud without delaying genuine claimants?', 'Use automated red-flag scoring (recent policy inception prior to large loss, mismatched documentation, duplicate billing patterns) alongside fast-track straight-through settlement for clean low-risk claims, escalating flagged files discreetly for investigation.'],
          ['Core Insurance Principles', 'medium', 'hr', 'How do you deliver a fair claims denial to an anxious customer while preserving empathy and trust?', 'Lead with clear plain-language explanation referencing the exact policy term and facts reviewed, express genuine empathy for their situation without defensiveness, and clearly explain any appeal or grievance review options available.'],
        ],
      },
    ],
  },
  {
    streamName: 'Business & Management',
    subjects: [
      {
        name: 'Strategic Management & Leadership',
        topics: [
          {
            name: 'Operations Execution & OKR Alignment',
            description: 'Balanced scorecard, OKRs, M&A integration, and strategic trade-offs.',
          },
        ],
        mcqs: [
          ['Competitive Strategy & Frameworks', 'easy', 'technical', 'In Porter’s Five Forces, what factor lowers industry profitability when switching costs for customers are near zero?', ['Patent monopolies', 'Strict capital barriers', 'High Buyer Bargaining Power', 'High supplier loyalty'], 2],
          ['Leadership & Change Management', 'medium', 'technical', 'In Kotter’s 8-Step Change Model, what typically follows establishing a sense of urgency and forming a guiding coalition?', ['Skipping pilot feedback', 'Developing and communicating a clear strategic vision for change', 'Freezing budgets indefinitely', 'Firing middle managers'], 1],
          ['Operations Execution & OKR Alignment', 'hard', 'technical', 'How do Effective Objectives and Key Results (OKRs) prevent teams from merely listing daily tasks?', ['Objectives define qualitative inspiring outcomes while Key Results measure verifiable quantitative impact', 'Teams set 25 objectives each', 'Objectives forbid metrics', 'OKRs match payroll salary directly'], 0],
        ],
        texts: [
          ['Competitive Strategy & Frameworks', 'easy', 'technical', 'Compare Cost Leadership and Differentiation under Porter’s Generic Strategies with real trade-offs.', 'Cost Leadership targets lowest operating cost via scale and process efficiency to price profitably low. Differentiation invests in unique product quality, brand, or service experience commanding price premiums—getting "stuck in the middle" fails both.'],
          ['Operations Execution & OKR Alignment', 'medium', 'technical', 'What is the Balanced Scorecard, and why does it track four perspectives instead of Profit alone?', 'It pairs Financial outcomes with Customer satisfaction, Internal Process efficiency, and Learning & Growth capability so short-term profit cuts (like slashing R&D or training) do not erode future competitiveness silently.'],
          ['Competitive Strategy & Frameworks', 'hard', 'technical', 'Why do many corporate acquisitions fail to realize projected synergy value post-close?', 'Overpaying during bidding wars, overestimating cross-sell revenue synergies, underestimating IT/operational integration friction, cultural clashes, and losing key talent during uncertainty.'],
          ['Leadership & Change Management', 'medium', 'hr', 'How do you lead a team through an unpopular strategic pivot mandated by upper leadership?', 'Listen openly to team concerns without dismissing them, explain the underlying market rationale honestly, co-design transition milestones the team controls, and support affected members visibly.'],
          ['Operations Execution & OKR Alignment', 'easy', 'hr', 'Describe a situation where you had to say no to a good initiative to protect focus on top strategic priorities.', 'Outline the competing initiatives, how you evaluated expected impact versus limited team bandwidth transparently, communicated the trade-off cleanly to stakeholders, and delivered the core commitment on time.'],
        ],
      },
      {
        name: 'Organizational Behavior & Project Management',
        topics: [
          {
            name: 'Conflict Resolution, RACI & Governance',
            description: 'Role clarity matrices, Tuckman group stages, escalation paths, and stakeholder governance.',
          },
        ],
        mcqs: [
          ['Team Dynamics & Motivation', 'easy', 'technical', 'In Tuckman’s group development model, which stage precedes Norming when team members clarify roles and resolve initial disagreements?', ['Adjourning', 'Performing', 'Delegating', 'Storming'], 3],
          ['Project Scope, Risk & Stakeholders', 'medium', 'technical', 'In a Critical Path Method (CPM) project schedule, what is true of activities on the critical path?', ['They can be skipped safely', 'They run after launch', 'They have zero float/slack—any delay pushes back the overall project finish date', 'They always cost zero'], 2],
          ['Conflict Resolution, RACI & Governance', 'hard', 'technical', 'Within a RACI responsibility matrix, how many individuals should hold the "Accountable" (A) role for a single deliverable?', ['Every team intern', 'Exactly one clear final owner', 'Zero', 'At least four'], 1],
        ],
        texts: [
          ['Team Dynamics & Motivation', 'easy', 'technical', 'Compare Herzberg’s Hygiene Factors and Motivators in employee job satisfaction.', 'Hygiene factors (fair base pay, safe workspace, clear policies) prevent dissatisfaction when adequate but rarely drive sustained inspiration alone; Motivators (meaningful work, autonomy, recognition, growth) actively elevate engagement and effort.'],
          ['Project Scope, Risk & Stakeholders', 'medium', 'technical', 'How do you build a Stakeholder Power-Interest Grid to tailor communication cadence?', 'Map stakeholders across Power vs Interest: Manage Closely (high/high—frequent alignment), Keep Satisfied (high power/low interest—concise executive summaries), Keep Informed (low/high—updates & feedback), and Monitor lightly (low/low).'],
          ['Conflict Resolution, RACI & Governance', 'medium', 'technical', 'How does Earned Value Management (CPI and SPI) detect project trouble earlier than spend tracking alone?', 'Comparing Earned Value against Planned Value (SPI < 1 = behind schedule) and Actual Cost (CPI < 1 = over budget) exposes when a project looks under budget only because planned work has stalled.'],
          ['Conflict Resolution, RACI & Governance', 'hard', 'hr', 'Two high-performing senior team leads clash repeatedly over ownership boundaries on a cross-functional launch. How do you mediate?', 'Meet jointly around shared project goals, map exact deliverables in a RACI matrix with one clear Accountable owner per item, agree explicit handoff checkpoints and escalation rules, and keep follow-up neutral.'],
          ['Team Dynamics & Motivation', 'medium', 'hr', 'How do you rebuild psychological safety and morale on a team right after a missed milestone?', 'Avoid public finger-pointing, conduct a blameless retrospective focusing on process/dependency gaps, celebrate genuine effort made, adjust next-sprint workload realistically, and model calm ownership.'],
        ],
      },
    ],
  },
  {
    streamName: 'Digital Marketing & SEO',
    subjects: [
      {
        name: 'Search Engine Optimization (SEO)',
        topics: [
          {
            name: 'Core Web Vitals, Schema & Local/E-Commerce SEO',
            description: 'LCP/INP/CLS performance signals, JSON-LD structured data, internal linking, and site migrations.',
          },
        ],
        mcqs: [
          ['On-Page & Technical SEO', 'easy', 'technical', 'Which HTML link attribute / tag tells search engines which URL represents the preferred master version of duplicate pages?', ['rel="canonical"', 'meta keywords', 'robots=index', 'alt="main"'], 0],
          ['Search Intent & Authority', 'medium', 'technical', 'If a user searches "compare CRM pricing plans" before buying, which search intent tier does this query primarily represent?', ['Purely Local', 'Post-purchase support', 'Navigational', 'Commercial Investigation'], 3],
          ['Core Web Vitals, Schema & Local/E-Commerce SEO', 'hard', 'technical', 'When permanently consolidating `/old-guide` into `/new-guide`, which HTTP redirect preserves accumulated link equity most effectively?', ['Meta refresh 10s', '302 Temporary Redirect', '301 Permanent Redirect', '404 Not Found'], 2],
        ],
        texts: [
          ['On-Page & Technical SEO', 'easy', 'technical', 'Compare `robots.txt` Disallow versus `meta robots noindex` when managing thin or private pages.', 'robots.txt blocks search bots from crawling a URL (saving crawl budget, though previously linked URLs can still appear indexed without snippet). Meta noindex explicitly prevents a crawled page from appearing in search results.'],
          ['Core Web Vitals, Schema & Local/E-Commerce SEO', 'medium', 'technical', 'Explain the three Google Core Web Vitals metrics (LCP, INP, CLS) and what each measures for UX.', 'LCP (Largest Contentful Paint) measures main content loading speed; INP (Interaction to Next Paint) measures responsiveness to user taps/clicks; CLS (Cumulative Layout Shift) measures unexpected visual jumping during load.'],
          ['Search Intent & Authority', 'medium', 'technical', 'How does Topic Cluster + Pillar Page internal linking strengthen organic topical authority?', 'A comprehensive Pillar page covers the broad core subject and links bi-directionally via descriptive anchor text to deep cluster sub-articles, clarifying semantic hierarchy for crawlers and guiding users smoothly.'],
          ['Core Web Vitals, Schema & Local/E-Commerce SEO', 'hard', 'technical', 'Outline a high-risk URL migration SEO checklist to avoid losing organic traffic during a domain or redesign launch.', 'Crawl existing URLs and benchmark rankings/traffic first, build a 1:1 301 redirect map avoiding redirect chains, retain title/H1/structured data/canonical parity on staging, unblock staging robots on go-live, submit fresh XML sitemaps, and monitor 404s/indexation daily.'],
          ['Search Intent & Authority', 'easy', 'hr', 'How do you explain to a sales lead why quality SEO takes 3–6 months rather than producing overnight #1 rankings?', 'Walk through crawl/indexing lag, authority/backlink earning timelines, and quick-win milestones (technical fixes, low-competition commercial pages, conversion lifts) tracked monthly alongside short-term paid search bridges.'],
        ],
      },
      {
        name: 'Performance Marketing & Web Analytics',
        topics: [
          {
            name: 'CRO, Landing Pages & Privacy-Safe Tracking',
            description: 'Conversion rate optimization, incrementality testing, UTM hygiene, and server-side events.',
          },
        ],
        mcqs: [
          ['Paid Campaigns & ROAS', 'easy', 'technical', 'If a campaign spends $2,000 in ad spend and generates $8,000 in attributed revenue, what is the ROAS?', ['2.0x', '4.0x', '0.25x', '6.0x'], 1],
          ['Funnel Analytics & Attribution', 'medium', 'technical', 'What problem does inconsistent UTM parameter naming (e.g., `facebook` vs `Facebook` vs `fb_paid`) cause in web analytics?', ['Fragments campaign attribution reporting across separate buckets unless normalized', 'Breaks TLS certificates', 'Doubles CPC bids', 'Deletes browser cookies'], 0],
          ['CRO, Landing Pages & Privacy-Safe Tracking', 'hard', 'technical', 'Why can high Return On Ad Spend (ROAS) on branded search ads look misleading without incrementality testing?', ['CTR exceeds 100%', 'Paid clicks cost negative dollars', 'Search engines ignore conversions', 'Branded search often captures high-intent customers who would have clicked the top organic result for free anyway'], 3],
        ],
        texts: [
          ['Paid Campaigns & ROAS', 'easy', 'technical', 'Differentiate CTR, CPC, CPA, and ROAS across a paid acquisition funnel.', 'CTR measures ad engagement (clicks/impressions); CPC tracks cost per click; CPA tracks total ad spend per completed conversion/lead; ROAS measures gross attributed revenue divided by ad spend.'],
          ['Funnel Analytics & Attribution', 'medium', 'technical', 'Compare Last-Click Attribution and Data-Driven / Multi-Touch Attribution when evaluating top-of-funnel campaigns.', 'Last-Click credits 100% of conversions to the final touchpoint (commonly branded search or retargeting), starving awareness channels. Multi-touch/data-driven models distribute fractional credit across discovery, consideration, and closing touches.'],
          ['CRO, Landing Pages & Privacy-Safe Tracking', 'medium', 'technical', 'What high-impact elements would you inspect first on a high-spend landing page with 20% CTR but <0.5% conversion rate?', 'Check message match between ad copy and hero headline, page load speed on mobile, above-the-fold clarity of value prop and CTA, form friction/unnecessary fields, and social proof or trust signals near the form.'],
          ['CRO, Landing Pages & Privacy-Safe Tracking', 'hard', 'technical', 'How do geo-holdout or PSA incrementality experiments measure true causal lift beyond platform-reported conversions?', 'Randomly withhold ads in matched geographic test/holdout markets over several weeks and compare actual total conversions/revenue between exposed and unexposed regions, isolating true incremental lift from organic baseline demand.'],
          ['Paid Campaigns & ROAS', 'medium', 'hr', 'A client or manager wants to pause top-of-funnel brand campaigns because Last-Click ROAS looks lower than retargeting. How do you respond?', 'Show how retargeting depends on fresh upper-funnel traffic volume, illustrate assisted-conversion paths and CPA trends when prospecting pauses, and propose a small controlled test instead of cutting pipeline blindly.'],
        ],
      },
    ],
  },
  {
    streamName: 'Economics',
    subjects: [
      {
        name: 'Macroeconomics & Monetary Policy',
        topics: [
          {
            name: 'Exchange Rates, Trade & Growth Cycles',
            description: 'Balance of payments, fiscal multipliers, stagflation, and central bank transmission.',
          },
        ],
        mcqs: [
          ['National Income & Inflation', 'easy', 'technical', 'Why does Real GDP reflect living-standard output growth more accurately than Nominal GDP?', ['Nominal GDP excludes exports', 'Real GDP includes stock prices', 'Real GDP adjusts output for inflation using constant base-year prices', 'Nominal GDP ignores services'], 2],
          ['Fiscal & Monetary Policy', 'medium', 'technical', 'During high demand-pull inflation, how does a central bank typically apply contractionary monetary policy?', ['Cuts income tax rates to zero', 'Raises policy interest rates and tightens liquidity to cool borrowing and aggregate demand', 'Bans bank deposits', 'Prints extra currency'], 1],
          ['Exchange Rates, Trade & Growth Cycles', 'hard', 'technical', 'Under an open economy’s Impossible Trinity (Trilemma), which three policies cannot coexist simultaneously?', ['Fixed exchange rate, free capital mobility, and independent monetary policy', 'GDP, CPI, unemployment data', 'Low tariffs, balanced budget, exports', 'Progressive tax, central bank, VAT'], 0],
        ],
        texts: [
          ['National Income & Inflation', 'easy', 'technical', 'Distinguish between Demand-Pull Inflation and Cost-Push (Supply-Shock) Inflation.', 'Demand-pull inflation occurs when aggregate spending outpaces productive capacity ("too much money chasing too few goods"). Cost-push inflation arises from sharp input cost shocks (energy, freight, supply chains) raising prices even while output slows.'],
          ['Fiscal & Monetary Policy', 'medium', 'technical', 'Explain Fiscal Multiplier and "Crowding Out" in government stimulus policy.', 'The fiscal multiplier measures how much total GDP rises per dollar of deficit-financed public spending/tax cuts via induced consumption. Crowding out occurs if heavy government borrowing drives up market interest rates, dampening private business investment.'],
          ['Exchange Rates, Trade & Growth Cycles', 'medium', 'technical', 'How do central bank policy rate hikes affect exchange rates, domestic inflation, and exporters?', 'Higher rates slow domestic credit/demand (cooling inflation) and attract foreign yield-seeking capital inflows (appreciating the domestic currency), which lowers import inflation while making domestic exports relatively pricier abroad.'],
          ['National Income & Inflation', 'hard', 'technical', 'Explain why Stagflation (high inflation paired with stagnant growth and rising unemployment) poses a dilemma for central banks.', 'Cutting rates to support jobs worsens already-high inflation, while raising rates to break inflation expectations deepens recession and unemployment—requiring careful supply-side reforms and anchored inflation credibility.'],
          ['Fiscal & Monetary Policy', 'easy', 'hr', 'How do you communicate complex macroeconomic forecast revisions clearly to business executives making hiring/pricing budgets?', 'Focus on concrete scenario bands (interest rate range, demand sensitivity, input cost risk) tied to direct company levers rather than abstract equations, and highlight key leading indicators to watch quarterly.'],
        ],
      },
      {
        name: 'Econometrics & Quantitative Analysis',
        topics: [
          {
            name: 'Panel Data, Instrumental Variables & Forecasting',
            description: 'Fixed effects, DiD, IV validity, ARIMA stationarity, and out-of-sample evaluation.',
          },
        ],
        mcqs: [
          ['OLS Assumptions & Diagnostics', 'easy', 'technical', 'Which consequence does Heteroskedasticity cause on standard OLS regression estimates if left uncorrected?', ['Coefficients become biased always', 'R-squared exceeds 2.0', 'Sample size shrinks', 'OLS coefficients remain unbiased, but standard errors/p-values become unreliable unless robust SEs are used'], 3],
          ['Causality & Time Series', 'medium', 'technical', 'What critical assumption must hold for a Difference-in-Differences (DiD) policy evaluation to be causally valid?', ['Normal income distribution', 'Zero control covariates', 'Parallel Trends: absent treatment, treated and control groups would have followed similar trend paths', 'Equal pre-period sample size'], 2],
          ['Panel Data, Instrumental Variables & Forecasting', 'hard', 'technical', 'Which two core conditions define a valid Instrumental Variable (IV) `Z` for an endogenous regressor `X`?', ['Z equals lagged Y always', 'Relevance (Z correlates strongly with X) and Exclusion Restriction (Z affects Y strictly through X, uncorrelated with error)', 'High R-squared and zero mean', 'Categorical coding only'], 1],
        ],
        texts: [
          ['OLS Assumptions & Diagnostics', 'easy', 'technical', 'Explain Omitted Variable Bias (OVB) and the two conditions under which it biases an OLS coefficient.', 'OVB distorts a variable’s estimated effect whenever an excluded factor (like ability in a schooling-vs-wage model) both genuinely affects the outcome Y AND correlates with the included regressor X.'],
          ['Panel Data, Instrumental Variables & Forecasting', 'medium', 'technical', 'How do Fixed Effects panel models eliminate bias from time-invariant unobserved entity traits?', 'By demeaning or including entity dummies, Fixed Effects exploit strictly within-unit variation over time (e.g., before/after within the same firm or state), canceling out unobserved constant attributes like geography or baseline culture.'],
          ['Causality & Time Series', 'medium', 'technical', 'Why must non-stationary trending time series be checked (e.g., via ADF test) or differenced before fitting standard regressions?', 'Regressing two unrelated trending series (both growing steadily over time) often produces fake high R-squared and significant t-stats purely from shared drift—known as Spurious Regression.'],
          ['Panel Data, Instrumental Variables & Forecasting', 'hard', 'technical', 'Why are rolling/expanding time-series cross-validation windows mandatory instead of standard random k-fold CV when evaluating econometric forecasts?', 'Random k-fold leaks future timestamps into past training folds, giving unrealistically optimistic forecast accuracy. Expanding-window backtesting strictly trains on t <= T to predict T+h, mimicking real-world forecasting.'],
          ['Causality & Time Series', 'medium', 'hr', 'How do you explain the difference between statistical significance and economic/practical significance to policy or product partners?', 'Show both confidence intervals and real-world magnitude: with 1M rows a tiny 0.02% difference can yield p < 0.001 yet be too small operationally to justify rollout costs.'],
        ],
      },
    ],
  },
  {
    streamName: 'Government & Competitive Exams',
    subjects: [
      {
        name: 'Polity, Governance & Current Affairs',
        topics: [
          {
            name: 'Public Institutions, Welfare & Regulatory Reforms',
            description: 'Transparency (RTI/social audit), digital public infrastructure, cooperative federalism, and accountability.',
          },
        ],
        mcqs: [
          ['Constitutional Institutions & Federalism', 'easy', 'technical', 'Which body recommends the vertical and horizontal sharing formula of central tax revenues between the Union and States in India?', ['Finance Commission', 'Election Commission', 'Supreme Court', 'SEBI'], 0],
          ['Public Policy & Interview Articulation', 'medium', 'technical', 'Why is Direct Benefit Transfer (DBT) linked with digital identity and bank accounts widely used in welfare delivery?', ['Replaces healthcare', 'Increases paper cash logistics', 'Eliminates Parliament oversight', 'Reduces middlemen leakages and ghost beneficiaries while speeding funds directly to verified recipients'], 3],
          ['Public Institutions, Welfare & Regulatory Reforms', 'hard', 'technical', 'What distinguishes Social Audit (such as under MGNREGA) from conventional departmental financial audit?', ['It ignores ground outputs', 'Social audit happens behind closed doors', 'Citizens and local beneficiaries verify physical works, muster rolls, and expenditure openly in public gram sabhas', 'Only private corporations run social audits'], 2],
        ],
        texts: [
          ['Constitutional Institutions & Federalism', 'easy', 'technical', 'Explain Cooperative Federalism versus Competitive Federalism with practical governance examples.', 'Cooperative federalism aligns Union and States jointly on shared national goals (e.g., GST Council, disaster coordination). Competitive federalism encourages states to innovate and improve governance benchmarks/ease-of-doing-business rankings constructively.'],
          ['Public Policy & Interview Articulation', 'medium', 'technical', 'How does Citizen’s Charter paired with Right to Information (RTI) strengthen administrative accountability?', 'Citizen’s Charters publish explicit service timelines, standards, and grievance officers upfront, while RTI empowers citizens to inspect records and reasons for delays—shifting governance toward measurable transparency.'],
          ['Public Institutions, Welfare & Regulatory Reforms', 'medium', 'technical', 'Discuss two key benefits and two implementation safeguards of Digital Public Infrastructure (DPI) in public service delivery.', 'Benefits include rapid low-cost inclusion at scale and verifiable real-time delivery. Safeguards require strong data-protection/privacy laws, offline/assisted fallbacks for populations lacking connectivity/biometrics, and accessible local grievance redressal.'],
          ['Constitutional Institutions & Federalism', 'hard', 'technical', 'Why is strengthening capacity and own-source revenue at local self-government bodies (Panchayats/Municipalities) critical for urban and rural outcomes?', 'While constitutional amendments devolved functions to third-tier local bodies, unfunded mandates limit delivery; empowering local planning, municipal finance, and trained staff improves last-mile water, sanitation, and primary services.'],
          ['Public Policy & Interview Articulation', 'medium', 'hr', 'In a civil services or regulatory interview panel, how do you express a balanced stance on a polarizing public policy debate?', 'Acknowledge constitutional principles and genuine stakeholder perspectives fairly on both sides, anchor your reasoning in verified evidence rather than slogans, and conclude with a pragmatic, inclusive reform path.'],
        ],
      },
      {
        name: 'General Studies & Analytical Essay',
        topics: [
          {
            name: 'Socio-Economic Policy & Balanced Argumentation',
            description: 'PESTLE structured essays, sustainable development trade-offs, and ethical case dilemmas.',
          },
        ],
        mcqs: [
          ['Structured Issue Analysis', 'easy', 'technical', 'Which framework helps ensure an analytical GS essay covers Political, Economic, Social, Technological, Legal, and Environmental dimensions systematically?', ['SWOT only', 'PESTLE Framework', 'FIFO Queue', 'FIFO Accounting'], 1],
          ['Administrative Ethics & Case Studies', 'medium', 'technical', 'In administrative ethics, what constitutes a "Conflict of Interest" for a public procurement official?', ['Participating in a tender decision where a close relative’s firm stands to gain financially without recusal', 'Requesting two price quotes', 'Auditing past contracts', 'Reviewing vendor bids systematically'], 0],
          ['Socio-Economic Policy & Balanced Argumentation', 'hard', 'technical', 'Why do sustainable development frameworks stress "Just Transition" alongside rapid clean-energy decarbonization?', ['To privatize courts', 'To delay climate action forever', 'To remove emission targets', 'To pair green-energy shifts with worker reskilling and regional economic support for coal/legacy-industry communities'], 3],
        ],
        texts: [
          ['Structured Issue Analysis', 'easy', 'technical', 'Outline a crisp 4-part structure for writing a high-scoring 1,000-word analytical essay under exam time limits.', 'Open with an engaging hook/context + clear thesis; organize balanced multi-dimensional body paragraphs (historical/causes, multi-stakeholder impacts across PESTLE); evaluate challenges and counter-arguments fairly; close with pragmatic forward-looking solutions connecting back to the opening theme.'],
          ['Socio-Economic Policy & Balanced Argumentation', 'medium', 'technical', 'Analyze India’s Demographic Dividend: what investments turn a young working-age bulge into sustained economic growth?', 'Marketable vocational/STEM skills aligned with industry demand, quality foundational schooling and healthcare, formal-sector job creation including manufacturing/services, and higher female labor-force participation supported by safe transport and childcare.'],
          ['Administrative Ethics & Case Studies', 'medium', 'technical', 'Distinguish between Legal Compliance and Ethical Integrity in public administration with a quick example.', 'Legal compliance satisfies the minimal letter of rules/statutes; ethical integrity upholds fairness, empathy, and public spirit even when discretion exists—for instance, proactively helping an illiterate pension applicant gather missing paperwork rather than dismissing them on technicalities.'],
          ['Socio-Economic Policy & Balanced Argumentation', 'hard', 'technical', 'Evaluate the trade-off between short-term agricultural input subsidies and long-term capital investment in rural infrastructure.', 'Input subsidies offer immediate farmer relief but can distort cropping/water patterns (excess groundwater/urea) and strain fiscal space; shifting gradually toward targeted income support + cold storage, rural roads, irrigation efficiency, and R&D yields durable productivity.'],
          ['Administrative Ethics & Case Studies', 'hard', 'hr', 'Case Study: You are an officer ordered verbally by a superior to award emergency relief supplies to an ineligible politically connected contractor. How do you act?', 'Stay polite yet firm on rule of law: request written lawful justification while citing transparent procurement norms, ensure verified eligible beneficiaries receive urgent relief via clean alternate channels without delay, document facts objectively, and escalate through formal integrity mechanisms if pressured unlawfully.'],
        ],
      },
    ],
  },
  {
    streamName: 'Human Resources',
    subjects: [
      {
        name: 'Talent Acquisition & Structured Interviewing',
        topics: [
          {
            name: 'HR Metrics, Compliance & Employer Branding',
            description: 'Funnel conversion metrics, offer yield, fair hiring compliance, and ATS workflows.',
          },
        ],
        mcqs: [
          ['Sourcing & Job Design', 'easy', 'technical', 'Which metric calculates total recruiting costs (agency fees, job boards, recruiter time) divided by total hires completed?', ['Offer Acceptance Rate', 'Time to Productivity', 'Cost per Hire', 'Regrettable Attrition'], 2],
          ['Structured & Behavioral Assessment', 'medium', 'technical', 'What makes a Structured Interview Rubric substantially more predictive and fairer than unstructured chats?', ['Grading solely on school prestige', 'Evaluating every candidate against identical job-relevant competencies and anchored scoring scales', 'Skipping interview notes', 'Asking candidates unrelated brainteasers'], 1],
          ['HR Metrics, Compliance & Employer Branding', 'hard', 'technical', 'If 200 applicants apply, 40 pass phone screens, 10 reach final loops, and 4 accept offers, what is the Offer Acceptance Rate if 5 offers were extended?', ['80%', '40%', '50%', '20%'], 0],
          ['Sourcing & Job Design', 'medium', 'technical', 'In Boolean sourcing strings (`("Node.js" OR "Express") AND "MongoDB" NOT "Intern"`), what does `NOT "Intern"` accomplish?', ['Highlights intern resumes first', 'Deletes ATS records', 'Translates resumes', 'Excludes profiles matching internship roles to narrow results to target experience'], 3],
          ['Structured & Behavioral Assessment', 'hard', 'technical', 'Which cognitive bias occurs when an interviewer lets one standout trait (like shared alma mater) distort ratings across all unrelated competencies?', ['Contrast Error', 'Central Tendency', 'Halo Effect', 'Recency Effect'], 2],
          ['HR Metrics, Compliance & Employer Branding', 'easy', 'technical', 'Distinguish between Quality of Hire and Time to Fill in recruitment analytics.', ['Time to Fill counts exits', 'Time to Fill measures speed of closing a requisition; Quality of Hire evaluates new-hire performance, ramp speed, and retention post-joining', 'Both measure salary bands', 'Quality of Hire tracks ad clicks'], 1],
          ['HR Metrics, Compliance & Employer Branding', 'medium', 'technical', 'Why should job descriptions audit required qualifications carefully before posting (separating strict must-haves from nice-to-haves)?', ['Inflated wishlist requirements deter qualified diverse candidates unnecessarily and distort screening rubrics', 'To double page length', 'ATS systems ban bullet lists', 'To hide compensation bands'], 0],
        ],
        texts: [
          ['Sourcing & Job Design', 'easy', 'technical', 'Compare Passive Candidate Sourcing and Inbound Applicant Screening across cost, conversion speed, and role fit.', 'Inbound applicants apply actively and fill high-volume/entry roles faster at lower marginal cost. Passive sourcing targets specialized/senior talent not actively browsing job boards, taking higher outreach effort while raising niche technical/leadership caliber.'],
          ['Structured & Behavioral Assessment', 'medium', 'technical', 'Explain how an HR partner conducts a hiring-manager Intake Calibration meeting before opening a new role.', 'Align on top 3–4 90-day outcomes, separate strict non-negotiable skills from coachable traits, define compensation band and sourcing channels, assign clear rubric competencies per panelist, and agree turnaround SLAs to avoid mid-search drift.'],
          ['HR Metrics, Compliance & Employer Branding', 'medium', 'technical', 'Compare Time to Fill versus Time to Hire, and explain what each tells recruiting operations.', 'Time to Fill runs from requisition approval until offer acceptance (measuring total business vacancy time including sourcing). Time to Hire measures from candidate application/entry to offer acceptance (measuring pipeline speed and candidate experience).'],
          ['Structured & Behavioral Assessment', 'hard', 'technical', 'How do you identify and reduce Halo, Similarity, and Recency biases across multi-interviewer hiring panels?', 'Train interviewers on anchored scoring rubrics, require independent written scorecards submitted BEFORE panel debriefs (preventing groupthink), distribute competencies across interviewers, and audit score distributions across groups periodically.'],
          ['HR Metrics, Compliance & Employer Branding', 'hard', 'technical', 'What recruiting funnel diagnostics would you examine if Time to Hire doubled and Offer Acceptance Rate fell from 85% to 55%?', 'Slice stage-to-stage drop-offs and turnaround time per step (hm resume review, scheduling lag, late comp alignment), review decline reasons (compensation gap, slow process, unclear role expectations, interviewer experience), and benchmark bands against market.'],
          ['Sourcing & Job Design', 'medium', 'technical', 'Explain Equal Employment Opportunity (EEO) / non-discriminatory interviewing boundaries regarding illegal personal questions.', 'Interview questions must stay strictly job-related—never probing age, marital/family plans, religion, disability status, or protected background; assess availability, work authorization, and core role requirements uniformly for all candidates.'],
          ['HR Metrics, Compliance & Employer Branding', 'easy', 'technical', 'What key candidate-experience touchpoints define strong Employer Branding regardless of hiring outcome?', 'Clear timeline expectations upfront, prepared interviewers, timely status updates instead of ghosting, accessible interview accommodations, and respectful transparent closure feedback when permitted.'],
          ['Structured & Behavioral Assessment', 'medium', 'technical', 'Compare Work Sample / Practical Case Assessments versus abstract personality tests for predicting job success.', 'Work-sample tests mirror actual on-the-job tasks cleanly with strong predictive validity and high candidate fairness perception, whereas unvalidated personality quizzes often suffer lower job-relevance and poorer candidate experience.'],
        ],
      },
      {
        name: 'Performance Management & Employee Relations',
        topics: [
          {
            name: 'Compensation, HRIS & Workplace Policy',
            description: 'Compa-ratio, salary bands, attrition analytics, labor compliance, and HRIS workflows.',
          },
        ],
        mcqs: [
          ['Compensation, HRIS & Workplace Policy', 'easy', 'technical', 'What does a Compa-Ratio of 0.90 indicate for an employee’s base salary relative to their pay-band midpoint?', ['90% above maximum band', 'Zero variable bonus', '10% above the midpoint', '10% below the pay-band midpoint'], 3],
          ['Performance & Retention', 'medium', 'technical', 'Which metric distinguishes losing critical high performers from losing easily replaceable or low-performing departures?', ['Offer Yield', 'Headcount Ratio', 'Regrettable vs Non-Regrettable Attrition', 'Total Payroll Tax'], 2],
          ['Employee Relations & Compliance', 'hard', 'technical', 'Why must progressive disciplinary and Performance Improvement Plan (PIP) documentation remain objective and fact-based?', ['To lengthen HR files arbitrarily', 'Concrete measurable examples, agreed milestones, and dated check-ins ensure fairness, coaching clarity, and legal defensibility', 'To eliminate manager coaching', 'PIPs replace onboarding'], 1],
          ['Compensation, HRIS & Workplace Policy', 'easy', 'technical', 'In HRIS data management, what does Employee Self-Service (ESS) allow staff to handle directly?', ['Updating personal contact info, downloading payslips, and submitting leave/expense requests securely', 'Deleting audit trails', 'Approving stock splits', 'Editing executive pay globally'], 0],
          ['Performance & Retention', 'medium', 'technical', 'During a 9-Box talent calibration grid review, what two axes are employees typically plotted across?', ['Base Salary and Bonus', 'Age and Tenure', 'Commute Distance and Department', 'Current Performance and Future Potential'], 3],
          ['Employee Relations & Compliance', 'medium', 'technical', 'What is the purpose of a formal Grievance Redressal / Whistleblower channel with anti-retaliation protections?', ['Discourage employee feedback', 'Automate overtime deductions', 'Provide a safe confidential mechanism to report harassment, safety hazards, or policy breaches early for fair investigation', 'Bypass labor laws'], 2],
          ['Compensation, HRIS & Workplace Policy', 'hard', 'technical', 'What creates Pay Compression in an organization’s compensation structure?', ['Annual merit budgets exceeding 10%', 'Rising external hiring salaries causing new hires to earn nearly as much as—or more than—tenured experienced employees in the same band', 'Equal midpoint adjustments', 'All interns receiving free lunch'], 1],
        ],
        texts: [
          ['Compensation, HRIS & Workplace Policy', 'easy', 'technical', 'Explain Compa-Ratio and Range Penetration in compensation band design.', 'Compa-Ratio = Base Salary / Band Midpoint (1.00 = paid at market target midpoint). Range Penetration = (Salary - Band Min) / (Band Max - Band Min), showing how far an employee has progressed within the full band width.'],
          ['Performance & Retention', 'medium', 'technical', 'Compare Annual Backward-Looking Appraisals versus Continuous Performance Check-ins paired with OKRs.', 'Annual-only reviews suffer recency bias and catch misalignment months too late. Continuous quarterly/monthly check-ins separate developmental coaching from compensation decisions, provide timely course corrections, and keep OKRs transparent.'],
          ['Employee Relations & Compliance', 'medium', 'technical', 'Outline essential steps for conducting a fair, impartial workplace misconduct or harassment investigation.', 'Ensure immediate interim safety/separation without prejudgment, maintain strict confidentiality (need-to-know), preserve documentary/digital evidence, interview complainant, respondent, and neutral witnesses objectively, apply consistent policy findings, and protect against retaliation.'],
          ['Performance & Retention', 'hard', 'technical', 'How do HR analysts compute Voluntary Attrition Rate accurately and conduct root-cause driver analysis?', 'Voluntary Attrition Rate = (Voluntary Exits in Period / Average Headcount in Period) × 100. Segment by tenure (<1 yr onboarding failure vs 2–4 yr growth/comp ceiling), department/manager, performance rating, and exit-interview + stay-interview themes before proposing interventions.'],
          ['Compensation, HRIS & Workplace Policy', 'medium', 'technical', 'Differentiate Fixed Base Pay, Short-Term Variable Incentives (STI), and Long-Term Incentives (LTI / Equity) in total rewards.', 'Base pay provides predictable market stability for day-to-day role value; STI (annual bonuses/commissions) rewards yearly measurable milestones; LTI (RSUs/options/deferred cash) aligns senior/key talent with multi-year company growth and retention.'],
          ['Employee Relations & Compliance', 'easy', 'technical', 'Explain the statutory and operational goals of structured Employee Onboarding over the first 90 days.', 'Complete statutory compliance/documentation/access setup on Day 1 cleanly, clarify 30-60-90 day expectations and cultural norms, pair a peer buddy, and collect early check-in feedback—dramatically lowering 90-day early attrition.'],
          ['Performance & Retention', 'hard', 'technical', 'Compare Exit Interviews and Stay Interviews—what unique insight does each provide for retention planning?', 'Exit interviews reveal concrete triggers behind past departures once people leave, though sometimes guarded. Stay interviews proactively ask current high performers what motivates them and what friction risks pulling them away while managers can still act.'],
        ],
      },
    ],
  },
];
