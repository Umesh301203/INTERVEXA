// Streams 9 - 18
const CURRICULUM_PART_2 = [
  {
    streamName: 'Mechanical Engineering',
    subjects: [
      {
        name: 'Thermodynamics & Fluid Mechanics',
        description: 'Laws of thermodynamics, heat engines, Bernoulli principle, and Reynolds number.',
        topics: ['Thermodynamic Cycles', 'Fluid Flow & Boundary Layers'],
        mcqs: [
          [0, 'easy', 'technical', 'Which law of thermodynamics defines the concept of entropy and limits heat engine efficiency?', ['Zeroth Law', 'First Law', 'Second Law', 'Third Law'], 2],
          [0, 'medium', 'technical', 'Which ideal cycle models spark-ignition internal combustion engines?', ['Rankine Cycle', 'Otto Cycle', 'Brayton Cycle', 'Carnot Cycle'], 1],
          [1, 'easy', 'technical', 'What dimensionless number predicts whether fluid flow in a pipe is laminar or turbulent?', ['Mach Number', 'Reynolds Number', 'Prandtl Number', 'Nusselt Number'], 1],
          [1, 'medium', 'technical', 'According to Bernoulli’s equation for incompressible steady flow, when fluid velocity increases along a streamline, what happens to static pressure?', ['Increases proportionally', 'Decreases', 'Remains constant always', 'Drops to absolute zero'], 1],
          [1, 'hard', 'technical', 'What causes cavitation in centrifugal pumps?', ['Excessive discharge head', 'Local static pressure dropping below the liquid’s vapor pressure at the impeller eye', 'High oil viscosity', 'Motor over-voltage'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between an open system and a closed system in thermodynamics.', 'A closed system (control mass) allows energy transfer across boundaries but no mass transfer. An open system (control volume) permits both mass and energy to cross boundaries, such as turbines or compressors.'],
          [1, 'medium', 'technical', 'Describe the difference between laminar and turbulent pipe flow.', 'Laminar flow (Re < ~2100) exhibits smooth, parallel fluid layers with parabolic velocity profiles. Turbulent flow (Re > ~4000) shows chaotic eddies, higher mixing, flatter velocity profiles, and greater friction losses.'],
          [0, 'hard', 'technical', 'Why can no real heat engine exceed the Carnot efficiency between two thermal reservoirs?', 'Irreversibilities such as friction, finite-temperature heat transfer, and unrestrained expansion generate entropy, reducing net work output below the idealized reversible Carnot limit.'],
        ],
      },
      {
        name: 'Strength of Materials & Manufacturing',
        description: 'Stress-strain behavior, bending moments, CNC machining, and tolerances.',
        topics: ['Stress, Strain & Bending', 'Manufacturing & Tolerances'],
        mcqs: [
          [0, 'easy', 'technical', 'Within the elastic limit, the ratio of linear stress to linear strain is known as:', ['Poisson Ratio', 'Young’s Modulus', 'Bulk Modulus', 'Shear Factor'], 1],
          [0, 'medium', 'technical', 'At which point along a simply supported beam under uniform load does maximum bending moment typically occur?', ['At the supports', 'Where shear force equals zero', 'Only at quarter span', 'At the neutral fiber edge'], 1],
          [1, 'easy', 'technical', 'Which manufacturing process pours molten metal into a mold cavity to form complex shapes?', ['Forging', 'Casting', 'Extrusion', 'Broaching'], 1],
          [1, 'medium', 'technical', 'Why does hot forging generally yield stronger mechanical parts than casting?', ['It melts metal twice', 'Plastic deformation refines grain structure and aligns grain flow along part geometry', 'It eliminates all tooling', 'It lowers density'], 1],
          [1, 'hard', 'technical', 'In GD&T, what does an interference fit ensure between a shaft and a hole?', ['Free rotation with clearance', 'The shaft diameter is always larger than the hole, creating tight press-fit assembly', 'Zero surface finish requirement', 'Loose sliding motion'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Distinguish between ductile and brittle materials using a stress-strain curve.', 'Ductile materials (like mild steel) undergo significant plastic deformation and necking after yielding before fracture. Brittle materials (like cast iron or glass) fracture shortly after the elastic limit with minimal plastic strain.'],
          [1, 'medium', 'technical', 'Why is Factor of Safety (FoS) applied in mechanical component design?', 'FoS accounts for uncertainties in material properties, unexpected peak loads, manufacturing tolerances, corrosion, and modeling simplifications so components operate safely below failure limits.'],
          [1, 'hard', 'technical', 'Compare additive manufacturing (3D printing) and subtractive CNC machining for production.', 'Additive manufacturing excels at complex internal geometries and low-volume prototypes with minimal material waste, while CNC machining provides tighter tolerances, superior surface finishes, isotropic strength, and lower per-unit cost at scale.'],
        ],
      },
    ],
  },
  {
    streamName: 'Civil Engineering',
    subjects: [
      {
        name: 'Structural Analysis & Concrete Design',
        description: 'Beam deflection, RCC design, water-cement ratio, and seismic detailing.',
        topics: ['Structural Mechanics & RCC', 'Concrete Mix & Durability'],
        mcqs: [
          [0, 'easy', 'technical', 'Why is steel reinforcement placed in the tension zone of a concrete beam?', ['Concrete is weak in compression', 'Concrete is strong in compression but weak in tension', 'Steel prevents curing', 'To reduce beam depth to zero'], 1],
          [0, 'medium', 'technical', 'What happens to concrete compressive strength when excess water is added beyond optimal workability?', ['Strength increases sharply', 'Strength decreases due to higher capillary porosity', 'Curing becomes instant', 'Steel corrosion stops'], 1],
          [1, 'easy', 'technical', 'Which field test measures the workability of fresh concrete?', ['Vicat Needle Test', 'Slump Cone Test', 'Los Angeles Abrasion Test', 'CBR Test'], 1],
          [0, 'medium', 'technical', 'What is the primary role of stirrups (transverse shear reinforcement) in an RCC beam?', ['Increase beam color uniformity', 'Resist diagonal tension/shear forces and hold longitudinal bars in position', 'Replace cement paste', 'Accelerate hydration'], 1],
          [0, 'hard', 'technical', 'Why are ductile detailing rules critical in seismic structural design?', ['To make buildings completely rigid', 'To allow plastic hinges to dissipate earthquake energy without brittle collapse', 'To eliminate foundations', 'To reduce slab thickness by half'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain why curing of concrete is essential after placement.', 'Curing maintains adequate moisture and temperature so cement hydration continues, allowing concrete to achieve target strength, impermeability, and crack resistance.'],
          [0, 'medium', 'technical', 'Differentiate between dead loads, live loads, and lateral loads in building design.', 'Dead loads are permanent self-weights of structure and fixtures; live loads are movable occupancy/furniture weights; lateral loads act horizontally from wind or seismic events.'],
          [1, 'hard', 'technical', 'What causes honeycombing in cast-in-situ concrete, and how do you prevent it on site?', 'Honeycombing results from poor vibration, congested reinforcement, or low workability leaving voids. Prevent it with proper mix grading, adequate cover/bar spacing, and systematic needle vibration.'],
        ],
      },
      {
        name: 'Geotechnical & Construction Management',
        description: 'Soil bearing capacity, foundations, CPM scheduling, and site safety.',
        topics: ['Soil Mechanics & Foundations', 'Project Planning & Site Control'],
        mcqs: [
          [0, 'easy', 'technical', 'Which foundation type is typically chosen when shallow soil strata have low bearing capacity under heavy loads?', ['Isolated Footing', 'Pile Foundation', 'Wall Footing', 'Brick Pier'], 1],
          [0, 'medium', 'technical', 'What does the Standard Penetration Test (SPT) N-value help engineers estimate?', ['Concrete slump', 'In-situ relative density and shear strength of granular soils', 'Bitumen viscosity', 'Roof wind uplift'], 1],
          [1, 'easy', 'technical', 'In Critical Path Method (CPM) scheduling, what is total float along the critical path?', ['Maximum', 'Zero', 'Negative infinity', 'Equal to project duration'], 1],
          [1, 'medium', 'technical', 'Why is soil compaction performed in layers before constructing roads or embankments?', ['To increase air voids', 'To reduce void ratio, increase shear strength, and minimize future settlement', 'To soften clay layers', 'To remove gravel'], 1],
          [1, 'hard', 'hr', 'How should a site engineer respond if a contractor proposes substituting a lower-grade material to save schedule time?', ['Approve verbally to stay fast', 'Reject unauthorized substitution, verify structural specs, and escalate through formal RFI/change control', 'Ignore site inspection', 'Delay payroll'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between consolidation and compaction in soil mechanics.', 'Compaction rapidly expels air from unsaturated soil using mechanical energy. Consolidation is the gradual expulsion of pore water from saturated cohesive soils under sustained load over time.'],
          [1, 'medium', 'technical', 'How does Critical Path Method (CPM) help construction project managers control delays?', 'CPM identifies the longest sequence of dependent activities with zero slack; monitoring and crashing critical activities prevents overall completion slippage.'],
          [1, 'medium', 'hr', 'Describe how you enforce safety compliance across subcontractors on an active construction site.', 'Conduct daily toolbox talks, enforce mandatory PPE and permit-to-work checks for high-risk tasks, document hazards immediately, and halt unsafe operations until corrected.'],
        ],
      },
    ],
  },
  {
    streamName: 'Electrical Engineering',
    subjects: [
      {
        name: 'Power Systems & Electrical Machines',
        description: 'Transformers, induction motors, power factor, and grid protection.',
        topics: ['Transformers & Motors', 'Power Transmission & Protection'],
        mcqs: [
          [0, 'easy', 'technical', 'Why are transformer cores constructed from thin laminated silicon steel sheets?', ['To increase copper resistance', 'To reduce eddy current losses and hysteresis loss', 'To store DC charge', 'To raise frequency'], 1],
          [0, 'medium', 'technical', 'What causes slip in a three-phase squirrel-cage induction motor?', ['Zero rotor resistance', 'Relative speed difference between stator rotating magnetic field and rotor needed to induce rotor current', 'Excessive line voltage', 'DC excitation'], 1],
          [1, 'easy', 'technical', 'Why is electrical power transmitted over long distances at very high voltages?', ['To reduce current for the same power, minimizing I²R line losses', 'To eliminate insulators', 'To increase line resistance', 'To convert AC to DC automatically'], 0],
          [1, 'medium', 'technical', 'How is lagging power factor typically corrected in industrial plants?', ['Adding series inductors', 'Connecting shunt capacitor banks across inductive loads', 'Lowering supply frequency', 'Removing circuit breakers'], 1],
          [1, 'hard', 'technical', 'What is the purpose of a Buchholz relay on large oil-immersed power transformers?', ['Measuring line frequency', 'Detecting incipient internal faults via gas accumulation or sudden oil surge', 'Synchronizing generators', 'Controlling tap voltage only'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain why a transformer cannot step up or step down steady DC voltage.', 'Transformers rely on Faraday’s law of electromagnetic induction, which requires a changing magnetic flux. Steady DC produces constant flux, inducing zero secondary EMF and risking core saturation and high primary current.'],
          [1, 'medium', 'technical', 'Why is low power factor undesirable for utilities and industrial consumers?', 'Low power factor increases apparent current (kVA) for the same active power (kW), causing higher I²R losses, voltage drops, and oversized transformers/cables.'],
          [1, 'hard', 'technical', 'Compare circuit breakers and fuses in high-voltage power system protection.', 'Fuses melt once and must be replaced, providing simple overcurrent interruption. Circuit breakers work with protective relays to detect complex faults, interrupt high fault currents safely via arc quenching, and reclose repeatedly.'],
        ],
      },
      {
        name: 'Control Systems & Circuits',
        description: 'Kirchhoff laws, PID control, stability, and frequency response.',
        topics: ['Circuit Analysis', 'Feedback & PID Control'],
        mcqs: [
          [0, 'easy', 'technical', 'Kirchhoff’s Current Law (KCL) is based on conservation of:', ['Energy', 'Charge', 'Momentum', 'Magnetic flux'], 1],
          [0, 'medium', 'technical', 'At resonance in a series RLC circuit, what is the phase angle between source voltage and current?', ['90 degrees', '45 degrees', '0 degrees (purely resistive)', '180 degrees'], 2],
          [1, 'easy', 'technical', 'Which PID term eliminates steady-state error for a step input?', ['Proportional (P)', 'Integral (I)', 'Derivative (D)', 'Feedforward gain'], 1],
          [1, 'medium', 'technical', 'In the s-plane, where must all closed-loop poles lie for a linear time-invariant system to be BIBO stable?', ['Right-half plane', 'Strictly in the open left-half plane', 'On the imaginary axis', 'At the origin'], 1],
          [1, 'hard', 'technical', 'What effect does excessive Derivative (D) gain have on a noisy sensor signal?', ['Eliminates all noise', 'Amplifies high-frequency measurement noise, causing actuator jitter', 'Removes integral windup', 'Doubles steady-state error'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'State Thevenin’s Theorem and explain why engineers use it.', 'Thevenin’s Theorem replaces any linear two-terminal network of sources and resistors with an equivalent voltage source Vth in series with resistance Rth, simplifying load-variation analysis.'],
          [1, 'medium', 'technical', 'Explain the roles of P, I, and D terms in a PID controller.', 'Proportional reacts to present error; Integral accumulates past error to remove steady-state offset; Derivative anticipates error rate of change to damp overshoot.'],
          [1, 'hard', 'technical', 'What is integral windup in control systems, and how is it prevented?', 'When an actuator saturates while error persists, the integral term keeps accumulating, causing large overshoot later. Prevent it with conditional integration (anti-windup clamping) or back-calculation.'],
        ],
      },
    ],
  },
  {
    streamName: 'Commerce',
    subjects: [
      {
        name: 'Financial Accounting',
        description: 'Double-entry bookkeeping, trial balance, financial statements, and depreciation.',
        topics: ['Accounting Principles & Ledgers', 'Financial Statements & Depreciation'],
        mcqs: [
          [0, 'easy', 'technical', 'Which accounting equation forms the foundation of the balance sheet?', ['Revenue - Expenses = Assets', 'Assets = Liabilities + Equity', 'Cash = Profit + Drawings', 'Assets + Liabilities = Capital'], 1],
          [0, 'medium', 'technical', 'Under the accrual concept, when should revenue be recognized?', ['Only when cash hits the bank', 'When it is earned and realizable, regardless of cash receipt timing', 'At fiscal year-end only', 'After tax audit'], 1],
          [1, 'easy', 'technical', 'Which financial statement summarizes a company’s revenues and expenses over a specific period?', ['Balance Sheet', 'Income Statement (Profit & Loss)', 'Cash Flow Statement', 'Trial Balance'], 1],
          [1, 'medium', 'technical', 'How does depreciation expense affect the Income Statement and Balance Sheet?', ['Increases cash flow directly', 'Reduces net profit on P&L and accumulates against fixed asset value on Balance Sheet', 'Increases shareholder equity', 'Eliminates tax liability completely'], 1],
          [0, 'hard', 'technical', 'Which error will NOT cause a Trial Balance to disagree?', ['Posting only one side of a journal entry', 'Error of complete omission of a transaction from both debit and credit', 'Wrong addition of a ledger balance', 'Posting debit amount on credit side'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the Golden Rules of Accounting for Personal, Real, and Nominal accounts.', 'Personal: Debit the receiver, Credit the giver. Real: Debit what comes in, Credit what goes out. Nominal: Debit all expenses and losses, Credit all incomes and gains.'],
          [1, 'medium', 'technical', 'Compare Straight-Line Method (SLM) and Written Down Value (WDV) depreciation.', 'SLM charges equal annual depreciation on original cost until scrap value. WDV applies a fixed percentage to the reducing book value each year, matching higher early-year asset productivity and rising later repairs.'],
          [1, 'hard', 'technical', 'Why can a profitable business still face a severe cash crunch?', 'Accrual profits include credit sales (accounts receivable), non-cash revenue, or heavy inventory/capex outflows that tie up cash even while net income appears positive.'],
        ],
      },
      {
        name: 'Business Economics',
        description: 'Demand-supply elasticity, cost curves, market structures, and pricing.',
        topics: ['Demand, Elasticity & Production', 'Market Structures & Pricing'],
        mcqs: [
          [0, 'easy', 'technical', 'If a 10% price increase causes quantity demanded to drop by 20%, demand is:', ['Inelastic', 'Unit elastic', 'Elastic (PED = -2)', 'Perfectly inelastic'], 2],
          [0, 'medium', 'technical', 'What does the Law of Diminishing Marginal Returns describe in short-run production?', ['Total output always drops to zero', 'Adding more of a variable input to fixed inputs eventually yields smaller marginal output additions', 'Long-run economies of scale', 'Zero fixed costs'], 1],
          [1, 'easy', 'technical', 'Which market structure features many sellers offering identical products with no individual pricing power?', ['Monopoly', 'Oligopoly', 'Perfect Competition', 'Monopolistic Competition'], 2],
          [1, 'medium', 'technical', 'In what market structure are firms mutually interdependent and prone to non-price competition?', ['Oligopoly', 'Perfect Competition', 'Pure Monopoly', 'Barter Market'], 0],
          [0, 'hard', 'technical', 'At what output level does a profit-maximizing firm produce when MR = MC (and MC is rising)?', ['Minimum average fixed cost', 'Profit-maximizing equilibrium output', 'Zero total revenue', 'Shutdown point'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Distinguish between a movement along a demand curve and a shift of the demand curve.', 'A change in the good’s own price causes movement along the same demand curve. Changes in non-price determinants (income, tastes, substitute prices, expectations) shift the entire demand curve.'],
          [1, 'medium', 'technical', 'Explain Price Elasticity of Demand and how businesses use it for pricing decisions.', 'PED measures percentage change in quantity demanded per 1% price change. Businesses raise prices cautiously on elastic goods (where revenue falls) and have greater pricing power on inelastic essentials.'],
          [1, 'hard', 'technical', 'Compare Monopoly and Monopolistic Competition in terms of product differentiation and long-run profits.', 'A monopoly has a single seller with high barriers and potential sustained economic profits. Monopolistic competition has many firms selling differentiated goods with low entry barriers, driving long-run economic profits toward zero.'],
        ],
      },
      {
        name: 'Corporate Accounting',
        description: 'Share capital, debentures, consolidation, and corporate financial reporting.',
        topics: ['Share Capital & Reserves', 'Amalgamation & Consolidated Statements'],
        mcqs: [
          [0, 'easy', 'technical', 'When shares are issued above their face value, the excess amount is credited to:', ['Share Capital', 'Securities Premium Reserve', 'General Reserve', 'Capital Redemption'], 1],
          [0, 'medium', 'technical', 'What is the maximum permissible discount on reissue of forfeited shares?', ['Face value of the share', 'Amount previously forfeited (paid-up) on those shares', '10% of authorized capital', 'Zero always'], 1],
          [1, 'easy', 'technical', 'What does Goodwill represent during a business acquisition?', ['Unpaid taxes', 'Excess purchase consideration paid over fair value of identifiable net assets acquired', 'Cash in hand', 'Short-term trade payables'], 1],
          [1, 'medium', 'technical', 'Why are intra-group sales and unrealized inventory profits eliminated in consolidated financial statements?', ['To hide revenue', 'To present the parent and subsidiaries as a single economic entity without double-counting', 'To reduce statutory audit fees', 'To increase goodwill'], 1],
          [0, 'hard', 'technical', 'Which reserve is created when preference shares are redeemed out of divisible profits?', ['Debenture Sinking Fund', 'Capital Redemption Reserve (CRR)', 'Revaluation Reserve', 'Provision for Doubtful Debts'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Differentiate between Equity Shares and Preference Shares.', 'Equity shareholders hold voting rights and residual claims on profits/assets. Preference shareholders receive priority fixed dividends and capital repayment upon winding up, generally without regular voting rights.'],
          [0, 'medium', 'technical', 'Explain Authorized, Issued, Subscribed, and Paid-up Share Capital.', 'Authorized is maximum charter limit; Issued is offered to investors; Subscribed is accepted by applicants; Paid-up is the actual cash/consideration received by the company.'],
          [1, 'hard', 'technical', 'What is Minority Interest (Non-Controlling Interest) in consolidated balance sheets?', 'Non-Controlling Interest represents the share of a subsidiary’s net assets and profits attributable to external shareholders rather than the parent company.'],
        ],
      },
      {
        name: 'Taxation',
        description: 'Direct and indirect taxes, GST input tax credit, and taxable income heads.',
        topics: ['Income Tax Fundamentals', 'GST & Input Tax Credit'],
        mcqs: [
          [0, 'easy', 'technical', 'Which of the following is an indirect tax levied on the supply of goods and services?', ['Corporate Income Tax', 'Goods and Services Tax (GST)', 'Capital Gains Tax', 'Wealth Tax'], 1],
          [0, 'medium', 'technical', 'Under Income Tax, income earned during the Previous Year is assessed and taxed in the:', ['Assessment Year', 'Calendar Year', 'Base Year', 'Audit Year'], 0],
          [1, 'easy', 'technical', 'What does Input Tax Credit (ITC) prevent under the GST regime?', ['Tax filing deadlines', 'Cascading ("tax on tax") across the supply chain', 'Customs duty', 'Audit trails'], 1],
          [0, 'medium', 'technical', 'Capital gains arising from selling a capital asset held beyond the statutory long-term holding threshold are classified as:', ['Short-Term Capital Gains', 'Long-Term Capital Gains', 'Business Perquisites', 'Exempt Dividends'], 1],
          [1, 'hard', 'technical', 'Why must a registered business match purchase invoices with supplier filings before claiming ITC?', ['To lower MRP', 'To verify tax has actually been remitted by the supplier and avoid credit disallowance', 'To avoid PAN registration', 'To convert CGST into Income Tax'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Distinguish between Direct Taxes and Indirect Taxes with examples.', 'Direct taxes (e.g., Income Tax) are levied directly on a person or entity’s income/wealth and cannot be shifted. Indirect taxes (e.g., GST) are levied on goods/services and collected from end consumers through intermediaries.'],
          [0, 'medium', 'technical', 'Explain the difference between Tax Evasion, Tax Avoidance, and Tax Planning.', 'Tax Planning legally uses exemptions and deductions encouraged by law; Tax Avoidance exploits legal loopholes against legislative intent; Tax Evasion illegally conceals income or inflates expenses.'],
          [1, 'hard', 'technical', 'Explain how the GST Input Tax Credit mechanism works from manufacturer to retailer.', 'Each registered business pays GST on inputs, charges GST on outputs, offsets eligible input tax paid against output tax liability, and remits only the net value-added tax to the government.'],
        ],
      },
      {
        name: 'Business Law',
        description: 'Contract essentials, breach remedies, Sale of Goods, and corporate governance.',
        topics: ['Contract Law Essentials', 'Corporate & Commercial Compliance'],
        mcqs: [
          [0, 'easy', 'technical', 'Which element is NOT essential for forming a legally enforceable contract?', ['Free consent', 'Lawful consideration', 'Notarized stamp paper for every verbal agreement', 'Competent parties'], 2],
          [0, 'medium', 'technical', 'An agreement induced by coercion or misrepresentation is generally:', ['Void ab initio', 'Voidable at the option of the aggrieved party', 'Automatically criminal', 'Valid without recourse'], 1],
          [1, 'easy', 'technical', 'What legal status does a registered company possess separate from its shareholders?', ['Partnership at will', 'Separate legal entity with perpetual succession', 'Sole proprietorship', 'Unincorporated trust'], 1],
          [0, 'medium', 'technical', 'Under contract law, what does "Quid Pro Quo" (consideration) mean?', ['Something in return of value exchanged between parties', 'A court injunction', 'Force majeure clause', 'Arbitration fee'], 0],
          [1, 'hard', 'technical', 'When may courts apply the doctrine of "Lifting the Corporate Veil"?', ['For routine annual filings', 'When corporate personality is misused for fraud, tax evasion, or improper conduct', 'Whenever profits decline', 'During dividend payout'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Compare a Void Agreement and a Voidable Contract.', 'A void agreement lacks legal enforceability from the beginning (e.g., unlawful object). A voidable contract is valid unless rescinded by the party whose consent was not free.'],
          [0, 'medium', 'technical', 'What remedies are available to an injured party upon breach of contract?', 'Remedies include compensatory damages, rescission of contract, suit for specific performance (where monetary damages are inadequate), injunction, and quantum meruit.'],
          [1, 'hard', 'technical', 'Explain the doctrine of Caveat Emptor and its key statutory exceptions.', 'Caveat Emptor means "let the buyer beware"—buyers must inspect goods before purchase. Exceptions arise when the buyer relies on the seller’s skill/judgment for a known purpose, goods fail implied merchantable quality, or fraud/misrepresentation occurs.'],
        ],
      },
    ],
  },
  {
    streamName: 'Accounting & Finance',
    subjects: [
      {
        name: 'Financial Statement Analysis & Valuation',
        description: 'Liquidity/profitability ratios, DCF valuation, WACC, and cash flow modeling.',
        topics: ['Ratio & Cash Flow Analysis', 'DCF & Capital Budgeting'],
        mcqs: [
          [0, 'easy', 'technical', 'Which ratio measures immediate short-term liquidity excluding inventory?', ['Current Ratio', 'Quick Ratio (Acid-Test)', 'Debt-to-Equity', 'Inventory Turnover'], 1],
          [0, 'medium', 'technical', 'Why is Free Cash Flow (FCF) preferred over Net Income in DCF valuation?', ['Net Income excludes tax', 'FCF reflects actual cash available to capital providers after capex and working capital needs', 'FCF ignores revenue', 'Net Income is illegal for valuation'], 1],
          [1, 'easy', 'technical', 'A capital project with a positive Net Present Value (NPV > 0) at the hurdle rate should generally be:', ['Rejected', 'Accepted because it generates returns exceeding the cost of capital', 'Delayed indefinitely', 'Ignored'], 1],
          [1, 'medium', 'technical', 'Why is debt often cheaper than equity in Weighted Average Cost of Capital (WACC)?', ['Debt has higher risk for lenders', 'Interest payments are tax-deductible (tax shield) and lenders hold senior claims', 'Equity requires no return', 'Debt never matures'], 1],
          [1, 'hard', 'technical', 'When comparing projects of unequal lifespans or mutually exclusive scales, which metric is more reliable than IRR?', ['Payback Period', 'Net Present Value (NPV)', 'Accounting Rate of Return', 'Gross Margin'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Walk through how the three financial statements link together.', 'Net Income from the Income Statement flows into Retained Earnings on the Balance Sheet and starts the Cash Flow Statement. Non-cash expenses and working capital changes adjust cash flows, and ending cash updates the Balance Sheet cash line.'],
          [1, 'medium', 'technical', 'Explain how you calculate Weighted Average Cost of Capital (WACC).', 'Weight the cost of equity and after-tax cost of debt by their market-value proportions in total firm capital: WACC = (E/V)*Ke + (D/V)*Kd*(1 - TaxRate).'],
          [1, 'hard', 'technical', 'What are the key limitations of relying solely on IRR when evaluating capital investments?', 'IRR assumes interim cash flows reinvest at the IRR itself, can produce multiple IRRs on non-conventional cash flows, and ignores project scale compared to NPV.'],
        ],
      },
      {
        name: 'Auditing & Internal Controls',
        description: 'Audit assertions, risk-based sampling, segregation of duties, and materiality.',
        topics: ['Audit Evidence & Assertions', 'Internal Controls & Risk'],
        mcqs: [
          [0, 'easy', 'technical', 'Which internal control principle prevents one employee from both initiating a payment and approving/reconciling it?', ['Job Rotation', 'Segregation of Duties', 'Materiality Threshold', 'Substantive Testing'], 1],
          [0, 'medium', 'technical', 'What does "materiality" mean in financial auditing?', ['Only physical inventory weight', 'Whether a misstatement could reasonably influence economic decisions of statement users', 'Auditor travel budget', 'Fixed asset depreciation'], 1],
          [1, 'easy', 'technical', 'Which audit evidence is generally considered more reliable?', ['Verbal management assurances alone', 'Independent third-party bank confirmations', 'Unnumbered handwritten notes', 'Draft spreadsheets'], 1],
          [1, 'medium', 'technical', 'What is the purpose of vouching in an audit?', ['Checking decorative office receipts', 'Verifying recorded accounting entries against authentic supporting source documents', 'Forecasting stock prices', 'Hiring staff'], 1],
          [1, 'hard', 'hr', 'How should an auditor handle pressure from a client manager to overlook an immaterial-looking recurring discrepancy?', ['Ignore it completely', 'Document the finding objectively, evaluate aggregate impact with other misstatements, and escalate via audit team channels', 'Delete the sample', 'Rewrite client invoices'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Distinguish between Internal Audit and External Statutory Audit.', 'Internal audit is an ongoing appraisal function helping management improve controls, risk, and operations. External audit is an independent examination expressing an opinion on whether financial statements present a true and fair view for shareholders and regulators.'],
          [1, 'medium', 'technical', 'Explain the components of Audit Risk (Inherent, Control, and Detection Risk).', 'Inherent risk is susceptibility to misstatement before controls; Control risk is failure of internal controls to prevent/detect it; Detection risk is the chance audit procedures miss a material misstatement.'],
          [1, 'medium', 'hr', 'Describe a situation where attention to detail helped you catch an inconsistency before it caused a bigger issue.', 'Explain the context, what anomaly stood out during verification, how you cross-checked source records, and how early detection prevented downstream errors.'],
        ],
      },
    ],
  },
  {
    streamName: 'Banking & Insurance',
    subjects: [
      {
        name: 'Banking Operations & Credit Risk',
        description: 'KYC/AML compliance, NPA management, CRR/SLR, and credit underwriting.',
        topics: ['Retail Banking & KYC/AML', 'Credit Appraisal & Risk Ratios'],
        mcqs: [
          [0, 'easy', 'technical', 'What is the primary purpose of Know Your Customer (KYC) and AML checks in banking?', ['Increasing marketing spam', 'Preventing identity fraud, money laundering, and illicit financing', 'Slowing down ATM withdrawals', 'Eliminating interest rates'], 1],
          [0, 'medium', 'technical', 'When is a bank loan typically classified as a Non-Performing Asset (NPA)?', ['One day after sanction', 'When principal or interest remains overdue beyond the regulatory threshold (commonly 90 days)', 'When a customer opens a savings account', 'When interest rates fall'], 1],
          [1, 'easy', 'technical', 'Which ratio assesses a corporate borrower’s ability to service annual debt principal and interest from operating cash flow?', ['Price-to-Book Ratio', 'Debt Service Coverage Ratio (DSCR)', 'Dividend Yield', 'Gross Margin'], 1],
          [0, 'medium', 'technical', 'What is the role of Cash Reserve Ratio (CRR) set by a central bank?', ['Setting branch opening hours', 'Requiring banks to hold a fraction of deposits with the central bank to manage liquidity and inflation', 'Insuring equity mutual funds', 'Approving credit card logos'], 1],
          [1, 'hard', 'technical', 'In the 5 Cs of Credit, what does "Collateral" represent?', ['Borrower’s moral reputation', 'Specific assets pledged by the borrower to secure the loan against default', 'Macroeconomic inflation', 'Bank branch size'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between Repo Rate and Reverse Repo Rate.', 'Repo Rate is the rate at which the central bank lends short-term funds to commercial banks against securities. Reverse Repo Rate is the rate at which the central bank absorbs excess liquidity from commercial banks.'],
          [1, 'medium', 'technical', 'Walk through the 5 Cs of Credit used when evaluating a business loan application.', 'Character (credit history/integrity), Capacity (cash flow & DSCR), Capital (borrower skin-in-the-game), Collateral (pledged security), and Conditions (loan purpose & industry outlook).'],
          [0, 'medium', 'hr', 'How do you handle a frustrated bank customer whose high-value transaction was temporarily flagged by compliance?', 'Acknowledge their urgency empathetically, explain that verification protects their account security, guide them clearly through required KYC steps, and provide realistic resolution timelines.'],
        ],
      },
      {
        name: 'Insurance Principles & Underwriting',
        description: 'Utmost good faith, indemnity, subrogation, and claims adjudication.',
        topics: ['Core Insurance Principles', 'Underwriting & Claims Processing'],
        mcqs: [
          [0, 'easy', 'technical', 'Which principle requires both insurer and applicant to disclose all material facts honestly?', ['Subrogation', 'Utmost Good Faith (Uberrimae Fidei)', 'Contribution', 'Proximate Cause'], 1],
          [0, 'medium', 'technical', 'What does the Principle of Indemnity ensure in general insurance?', ['Policyholders profit from a loss', 'Policyholders are compensated to restore their financial position prior to loss, not profit', 'Claims are paid twice', 'Premiums never change'], 1],
          [1, 'easy', 'technical', 'What is "moral hazard" in insurance underwriting?', ['Natural flood damage', 'Increased likelihood of risky behavior or inflated claims because a party is insured', 'Computer downtime', 'Actuarial software error'], 1],
          [0, 'medium', 'technical', 'Under the principle of Subrogation, after paying a claim caused by a negligent third party, the insurer gains the right to:', ['Cancel all policies nationwide', 'Step into the insured’s shoes to recover the payout from the responsible third party', 'Double the insured’s sum assured', 'Avoid future renewals'], 1],
          [1, 'hard', 'technical', 'How do deductibles and co-payments reduce insurance claim costs?', ['They eliminate policy documents', 'They share initial claim costs with policyholders, discouraging small/frivolous claims and moral hazard', 'They increase administrative fees', 'They remove underwriting'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain Insurable Interest and why it is required for a valid insurance contract.', 'Insurable interest means the policyholder suffers a genuine financial loss if the insured asset or life is harmed; without it, insurance would become speculative gambling.'],
          [1, 'medium', 'technical', 'Describe the role of an underwriter in evaluating risk before issuing a policy.', 'Underwriters assess hazard indicators, historical loss data, medical or property reports, and coverage limits to decide acceptance, exclusions, deductibles, and fair risk-adjusted premiums.'],
          [1, 'medium', 'hr', 'How would you empathetically decline an insurance claim that falls clearly under a policy exclusion?', 'Lead with empathy for their situation, cite the exact policy clause plainly without jargon, explain why it is excluded, and verify whether any alternate coverage or appeal options exist.'],
        ],
      },
    ],
  },
  {
    streamName: 'Business & Management',
    subjects: [
      {
        name: 'Strategic Management & Leadership',
        description: 'SWOT, Porter Five Forces, OKRs, change management, and decision making.',
        topics: ['Competitive Strategy & Frameworks', 'Leadership & Change Management'],
        mcqs: [
          [0, 'easy', 'technical', 'In a SWOT analysis, which two factors represent external environmental conditions?', ['Strengths & Weaknesses', 'Opportunities & Threats', 'Strengths & Threats', 'Weaknesses & Opportunities'], 1],
          [0, 'medium', 'technical', 'What are Porter’s Five Forces used to analyze?', ['Employee payroll taxes', 'Industry attractiveness and competitive intensity', 'Software memory leaks', 'Accounting depreciation'], 1],
          [1, 'easy', 'hr', 'Which leadership style focuses on inspiring shared vision and empowering team growth rather than micromanagement?', ['Autocratic', 'Transformational', 'Laissez-faire neglect', 'Coercive'], 1],
          [0, 'medium', 'technical', 'How do OKRs (Objectives and Key Results) align teams?', ['By hiding company goals', 'By pairing qualitative ambitious Objectives with measurable time-bound Key Results', 'By replacing salaries', 'By removing feedback loops'], 1],
          [1, 'hard', 'hr', 'When leading organizational change, what is the biggest cause of team resistance?', ['Too much communication', 'Unclear rationale, fear of uncertainty, and lack of stakeholder involvement', 'Clear training plans', 'Defined milestones'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain how Porter’s Generic Strategies distinguish Cost Leadership from Differentiation.', 'Cost Leadership targets the lowest industry cost structure via scale and operational efficiency. Differentiation delivers unique product value, brand, or service that commands a price premium.'],
          [1, 'medium', 'hr', 'Tell me about a time you resolved a disagreement between two team members with conflicting priorities.', 'Describe how you listened neutrally to both perspectives, aligned them around shared project goals and objective criteria, and facilitated an actionable compromise.'],
          [1, 'hard', 'technical', 'Why do well-crafted business strategies often fail during execution, and how do managers prevent it?', 'Execution fails when goals lack clear ownership, measurable KPIs, resource alignment, or regular review cadences. Prevent it by cascading OKRs, assigning owners, and tracking leading indicators weekly.'],
        ],
      },
      {
        name: 'Organizational Behavior & Project Management',
        description: 'Team dynamics, motivation theories, stakeholder alignment, and risk registers.',
        topics: ['Team Dynamics & Motivation', 'Project Scope, Risk & Stakeholders'],
        mcqs: [
          [0, 'easy', 'technical', 'In Tuckman’s stages of group development, which phase involves resolving initial conflicts and clarifying roles?', ['Forming', 'Storming', 'Performing', 'Adjourning'], 1],
          [0, 'medium', 'technical', 'According to Herzberg’s Two-Factor Theory, salary and working conditions act primarily as:', ['Motivators alone', 'Hygiene factors whose absence causes dissatisfaction', 'Leadership traits', 'Financial ratios'], 1],
          [1, 'easy', 'technical', 'What is "scope creep" in project management?', ['Finishing ahead of schedule', 'Uncontrolled expansion of project deliverables without corresponding time or budget adjustments', 'Reducing project budget', 'Delegating tasks clearly'], 1],
          [1, 'medium', 'technical', 'In a RACI matrix, how many individuals should ideally hold the "A" (Accountable) role for a single deliverable?', ['Zero', 'Exactly one', 'All team members', 'At least five'], 1],
          [1, 'hard', 'hr', 'If a critical project milestone is slipping two weeks before launch, what is the best management action?', ['Hide the delay until launch day', 'Surface the risk transparently with stakeholders, re-baseline scope/resources, and protect core quality', 'Skip QA testing', 'Blame junior members'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the RACI matrix and why it prevents confusion in cross-functional teams.', 'RACI defines who is Responsible (does work), Accountable (final owner), Consulted (provides input), and Informed (updated on progress) for each task, eliminating duplicated effort or dropped ownership.'],
          [1, 'medium', 'technical', 'How do you build and maintain a project Risk Register?', 'Identify potential schedule, technical, and resource risks early, score probability and impact, assign an owner, define mitigation/contingency actions, and review weekly.'],
          [0, 'medium', 'hr', 'How do you motivate a team during high-pressure deadlines without causing burnout?', 'Prioritize ruthlessly to remove low-value work, recognize progress publicly, keep communication calm and transparent, and protect recovery time once the milestone ships.'],
        ],
      },
    ],
  },
  {
    streamName: 'Marketing & Sales',
    subjects: [
      {
        name: 'Marketing Strategy & Consumer Behavior',
        description: 'STP segmentation, 4Ps/7Ps, brand equity, and buyer decision journeys.',
        topics: ['STP & Marketing Mix', 'Consumer Insights & Positioning'],
        mcqs: [
          [0, 'easy', 'technical', 'What does STP stand for in marketing strategy?', ['Sales, Tax, Profit', 'Segmentation, Targeting, Positioning', 'Strategy, Tactics, Pricing', 'Supply, Trade, Promotion'], 1],
          [0, 'medium', 'technical', 'Which element of the extended 7Ps service marketing mix addresses physical environment and tangible cues?', ['Process', 'Physical Evidence', 'Place', 'Promotion'], 1],
          [1, 'easy', 'technical', 'In the buyer decision process, what stage follows "Information Search"?', ['Need Recognition', 'Evaluation of Alternatives', 'Post-Purchase Behavior', 'Brand Advocacy'], 1],
          [0, 'medium', 'technical', 'Why should positioning statements focus on differentiated customer value rather than listing every feature?', ['Features never matter', 'Customers buy clear outcomes and memorable differentiation over competing options', 'Short copy lowers print cost', 'Competitors copy names'], 1],
          [1, 'hard', 'technical', 'What does Customer Lifetime Value (CLV) compared against Customer Acquisition Cost (CAC) measure?', ['Warehouse capacity', 'Long-term unit sustainability and profitability of customer acquisition', 'Website load speed', 'Employee turnover'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain how Segmentation, Targeting, and Positioning work together when launching a new product.', 'Segmentation divides a broad market into distinct buyer groups; Targeting selects the most attractive segments to serve; Positioning crafts the distinct value proposition in those customers’ minds.'],
          [1, 'medium', 'technical', 'How does B2B buying behavior differ from typical B2C consumer purchases?', 'B2B purchases involve longer cycles, multiple decision-makers (economic, technical, procurement), ROI justification, and relationship-driven post-sale support rather than impulse buying.'],
          [1, 'hard', 'technical', 'How would you diagnose a drop in repeat purchases despite strong first-time customer acquisition?', 'Inspect post-purchase onboarding, product quality/expectation gaps, support tickets, retention cohorts, and NPS feedback to distinguish product-fit friction from pricing or competitive switching.'],
        ],
      },
      {
        name: 'Consultative Sales & Pipeline Management',
        description: 'Discovery questioning, objection handling, CRM stages, and closing.',
        topics: ['Discovery & Objection Handling', 'Pipeline Metrics & Account Growth'],
        mcqs: [
          [0, 'easy', 'technical', 'What is the main goal of the discovery call in consultative selling?', ['Read a script fast', 'Uncover the prospect’s pain points, goals, budget, and decision process', 'Send an invoice immediately', 'Criticize competitors'], 1],
          [0, 'medium', 'hr', 'How should a sales representative respond to a prospect’s price objection?', ['Drop the price by 50% immediately', 'Acknowledge the concern, revisit quantified business value/ROI, and explore scope options', 'Argue with the buyer', 'End the call'], 1],
          [1, 'easy', 'technical', 'In sales CRM tracking, what does "Lead Qualification" prevent?', ['Customer renewals', 'Spending heavy sales effort on prospects lacking need, authority, or fit', 'Sending follow-up emails', 'Recording deal notes'], 1],
          [1, 'medium', 'technical', 'Which metric tracks the percentage of qualified opportunities that convert into closed-won deals?', ['Churn Rate', 'Win Rate (Conversion Rate)', 'Bounce Rate', 'Gross Debt'], 1],
          [0, 'hard', 'hr', 'When a prospect goes silent after receiving a proposal, what is an effective follow-up approach?', ['Send five identical "checking in" emails daily', 'Offer a concise value-added insight or ask whether priorities shifted so you can close or adjust clearly', 'Mark the deal won anyway', 'Complain to their manager'], 1],
        ],
        texts: [
          [0, 'easy', 'hr', 'Walk through how you structure a cold outreach or discovery call to build trust quickly.', 'Show preparation by referencing their business context, state a concise purpose, ask open-ended diagnostic questions, listen actively, and summarize clear next steps.'],
          [1, 'medium', 'technical', 'How do you forecast sales revenue accurately from an active CRM pipeline?', 'Weight opportunities by historical stage-conversion probability, validate close dates against concrete buyer milestones (legal/budget sign-off), and separate commit from upside deals.'],
          [0, 'medium', 'hr', 'Give an example of turning a customer objection into a constructive conversation.', 'Listen fully without interrupting, validate their concern, clarify the underlying issue (budget, risk, timing), and address it with evidence or a tailored pilot option.'],
        ],
      },
    ],
  },
  {
    streamName: 'Human Resources',
    subjects: [
      {
        name: 'Talent Acquisition & Structured Interviewing',
        description: 'Job analysis, competency-based hiring, bias reduction, and employer branding.',
        topics: ['Sourcing & Job Design', 'Structured & Behavioral Assessment'],
        mcqs: [
          [0, 'easy', 'hr', 'What is the purpose of a structured interview rubric with standardized questions?', ['Eliminate candidate conversation', 'Reduce interviewer bias and compare candidates consistently against job competencies', 'Make interviews longer', 'Skip technical screening'], 1],
          [0, 'medium', 'hr', 'In behavioral interviewing, what does the STAR framework stand for?', ['Skills, Training, Attitude, Results', 'Situation, Task, Action, Result', 'Strategy, Team, Analysis, Review', 'Scope, Time, Budget, Risk'], 1],
          [1, 'easy', 'hr', 'Which hiring bias occurs when an interviewer forms an overall impression based on one positive trait?', ['Halo Effect', 'Confirmation Bias', 'Contrast Effect', 'Recency Bias'], 0],
          [0, 'medium', 'technical', 'Which recruitment metric measures average days elapsed from job requisition approval to offer acceptance?', ['Cost per Hire', 'Time to Fill', 'Offer Acceptance Rate', 'Attrition Rate'], 1],
          [1, 'hard', 'hr', 'Why should "culture add" be prioritized over narrow "culture fit" during hiring?', ['Culture fit guarantees identical resumes', 'Culture add protects shared values while welcoming diverse perspectives and skills', 'Culture add skips background checks', 'It lowers onboarding speed'], 1],
        ],
        texts: [
          [0, 'easy', 'hr', 'Explain how you design an effective job description that attracts qualified candidates.', 'Partner with the hiring manager to define core outcomes for the first 6 months, separate must-have competencies from nice-to-haves, use inclusive language, and describe team context clearly.'],
          [1, 'medium', 'hr', 'How do you train hiring panels to minimize unconscious bias during interviews?', 'Use standardized competency scorecards, require independent written feedback before panel debriefs, probe specific past behaviors via STAR, and audit screening criteria regularly.'],
          [1, 'hard', 'hr', 'How would you address a high offer-decline rate from final-round candidates?', 'Analyze exit feedback from declined candidates, benchmark compensation/benefits, inspect interview speed and candidate experience, and align hiring managers on realistic role expectations early.'],
        ],
      },
      {
        name: 'Performance Management & Employee Relations',
        description: 'Appraisals, retention, conflict resolution, and workplace compliance.',
        topics: ['Performance & Retention', 'Employee Relations & Compliance'],
        mcqs: [
          [0, 'easy', 'hr', 'Why is continuous feedback more effective than a single annual performance appraisal?', ['It removes documentation', 'Timely coaching lets employees course-correct and grow throughout the year', 'It eliminates compensation reviews', 'Managers never meet'], 1],
          [0, 'medium', 'hr', 'What is the main objective of a Performance Improvement Plan (PIP)?', ['Immediate termination without notice', 'Providing clear expectations, measurable milestones, and support to help an employee succeed', 'Reducing base salary automatically', 'Avoiding manager conversations'], 1],
          [1, 'easy', 'hr', 'Which interview helps organizations understand root causes when valued employees resign?', ['Stay Interview', 'Exit Interview', 'Panel Interview', 'Case Interview'], 1],
          [1, 'medium', 'hr', 'When investigating an employee workplace grievance, what principle is essential?', ['Share rumors across departments', 'Confidentiality, impartiality, timely documentation, and listening to all parties', 'Side automatically with seniority', 'Skip written records'], 1],
          [0, 'hard', 'hr', 'How does a "Stay Interview" differ from an "Exit Interview"?', ['It happens after resignation', 'It proactively gathers feedback from current employees to boost retention before turnover occurs', 'It replaces onboarding', 'It applies only to interns'], 1],
        ],
        texts: [
          [0, 'easy', 'hr', 'What makes performance goals fair and motivating for employees?', 'Goals should be specific, measurable, aligned with team objectives, within the employee’s sphere of influence, and paired with regular check-ins and growth resources.'],
          [1, 'medium', 'hr', 'How do you handle a sensitive interpersonal conflict between an employee and their manager?', 'Listen privately to each party without judgment, separate facts from assumptions, assess policy/behavioral expectations, mediate constructive dialogue, and document agreed actions with follow-up.'],
          [0, 'hard', 'hr', 'If voluntary attrition spikes in one department over two quarters, what diagnostic steps would you take?', 'Segment attrition by tenure and performance level, review exit interviews, benchmark pay, assess manager load and onboarding quality, and run anonymous pulse surveys to pinpoint systemic drivers.'],
        ],
      },
    ],
  },
  {
    streamName: 'Economics',
    subjects: [
      {
        name: 'Macroeconomics & Monetary Policy',
        description: 'GDP measurement, inflation, fiscal deficits, and central bank policy tools.',
        topics: ['National Income & Inflation', 'Fiscal & Monetary Policy'],
        mcqs: [
          [0, 'easy', 'technical', 'What does Nominal GDP vs. Real GDP adjust for?', ['Population size', 'Price inflation using constant base-year prices', 'Exchange rates only', 'Government debt'], 1],
          [0, 'medium', 'technical', 'Which type of inflation is triggered when aggregate demand exceeds an economy’s productive capacity?', ['Cost-Push Inflation', 'Demand-Pull Inflation', 'Deflation', 'Hyper-savings'], 1],
          [1, 'easy', 'technical', 'During a recession, what does expansionary fiscal policy typically involve?', ['Raising income taxes and cutting public spending', 'Increasing government spending and/or cutting taxes to stimulate aggregate demand', 'Raising central bank reserve ratios', 'Freezing bank credit'], 1],
          [1, 'medium', 'technical', 'What is "stagflation"?', ['Rapid growth with zero inflation', 'Simultaneous high inflation, slow economic growth, and high unemployment', 'Negative interest rates with full employment', 'Budget surplus'], 1],
          [1, 'hard', 'technical', 'How does "crowding out" occur under large fiscal deficits?', ['Increased government borrowing drives up interest rates, dampening private investment', 'Private banks stop taking deposits', 'Exports double immediately', 'Tax revenues vanish'], 0],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the three methods used to measure Gross Domestic Product (GDP).', 'Production (value-added across sectors), Income (wages, rent, interest, and profits), and Expenditure (C + I + G + NX)—all theoretically yielding the same total output.'],
          [1, 'medium', 'technical', 'Explain the trade-offs a central bank faces when raising interest rates to fight inflation.', 'Higher rates cool borrowing, investment, and inflation expectations, but act with a lag and risk slowing GDP growth, raising unemployment, and increasing debt-service burdens.'],
          [1, 'hard', 'technical', 'Why can traditional monetary policy lose potency near the Zero Lower Bound (liquidity trap)?', 'When policy rates approach zero and expectations remain depressed, households and firms hoard cash rather than borrowing, making fiscal stimulus or unconventional quantitative easing necessary.'],
        ],
      },
      {
        name: 'Econometrics & Quantitative Analysis',
        description: 'OLS regression, multicollinearity, endogeneity, and time-series diagnostics.',
        topics: ['OLS Assumptions & Diagnostics', 'Causality & Time Series'],
        mcqs: [
          [0, 'easy', 'technical', 'In Ordinary Least Squares (OLS) regression, what does R-squared represent?', ['Slope of the line', 'Proportion of variance in the dependent variable explained by the model', 'Standard error of beta', 'Sample mean'], 1],
          [0, 'medium', 'technical', 'Which problem arises when two or more explanatory variables in a regression are highly linearly correlated?', ['Heteroskedasticity', 'Multicollinearity', 'Autocorrelation', 'Stationarity'], 1],
          [1, 'easy', 'technical', 'What causes Omitted Variable Bias in OLS estimates?', ['Using too many observations', 'Leaving out a determinant correlated with both an included regressor and the outcome', 'Normalizing variables', 'Having low p-values'], 1],
          [0, 'medium', 'technical', 'Which Gauss-Markov issue inflates standard errors without biasing OLS coefficients, requiring robust (White) standard errors?', ['Omitted variable bias', 'Heteroskedasticity', 'Simultaneity', 'Measurement error in X'], 1],
          [1, 'hard', 'technical', 'Why can regressing two non-stationary trending time series produce a "spurious regression"?', ['Time series have no variance', 'Shared time trends create artificially high R² and t-stats despite no true economic relationship', 'OLS forbids dates', 'Residuals equal zero'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'State the key Gauss-Markov assumptions under which OLS is BLUE.', 'Linearity in parameters, random sampling, no perfect multicollinearity, zero conditional mean of errors E(u|X)=0, and homoskedasticity (constant error variance).'],
          [1, 'medium', 'technical', 'Explain Instrumental Variables (IV) estimation and the two conditions for a valid instrument.', 'IV resolves endogeneity using an instrument Z that is relevant (strongly correlated with the endogenous regressor X) and satisfies the exclusion restriction (affects Y only through X, uncorrelated with error u).'],
          [1, 'hard', 'technical', 'How does Difference-in-Differences (DiD) estimate causal policy impact, and what assumption must hold?', 'DiD compares outcome changes over time between a treated group and an untreated control group, relying on the parallel trends assumption that both would have followed similar trajectories absent the policy.'],
        ],
      },
    ],
  },
];

module.exports = CURRICULUM_PART_2;
