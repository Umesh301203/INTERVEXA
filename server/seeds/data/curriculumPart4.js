// Streams 33 - 45
const CURRICULUM_PART_4 = [
  {
    streamName: 'Aviation & Tourism',
    subjects: [
      {
        name: 'Airline Operations & Aviation Safety',
        description: 'Cabin safety procedures, turnaround efficiency, CRM, and regulatory compliance.',
        topics: ['Cabin Safety & Emergency Readiness', 'Airport Turnaround & CRM'],
        mcqs: [
          [0, 'easy', 'technical', 'What does CRM stand for in aviation safety and crew operations?', ['Customer Revenue Management', 'Crew Resource Management', 'Cabin Repair Manual', 'Cargo Route Mapping'], 1],
          [0, 'medium', 'technical', 'Why do cabin crew conduct pre-takeoff compliance checks (seatbelts, tray tables, window shades, aisle clearance)?', ['For cabin photography', 'To ensure unobstructed rapid evacuation and minimize injury risk during critical flight phases', 'To count meals', 'To test Wi-Fi'], 1],
          [1, 'easy', 'technical', 'What is "aircraft turnaround time"?', ['Total flight duration', 'Time between aircraft arrival at the gate and departure for its next leg', 'Pilot training hours', 'Baggage carousel speed'], 1],
          [0, 'medium', 'technical', 'In aviation, why are lithium-ion spare batteries restricted to carry-on baggage rather than checked cargo?', ['They are heavy', 'Thermal runaway fires can be detected and extinguished promptly inside the accessible cabin', 'Checked bins lack oxygen', 'They expire at altitude'], 1],
          [1, 'hard', 'hr', 'How should cabin crew manage a nervous passenger experiencing severe flight anxiety before takeoff?', ['Ignore them until cruising', 'Speak calmly and reassuringly, explain normal sounds/procedures gently, offer water/breathing guidance, and check in periodically', 'Move them to the galley standing up', 'Tell them turbulence is dangerous'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the purpose of Crew Resource Management (CRM) in preventing aviation incidents.', 'CRM trains pilots, cabin crew, and dispatchers in clear assertive communication, shared situational awareness, workload distribution, and non-punitive error checking so authority gradients never silence safety concerns.'],
          [1, 'medium', 'technical', 'What key operational teams must coordinate tightly to achieve an on-time aircraft turnaround?', 'Ramp ground handling, baggage loading, cabin cleaning, catering, fueling, maintenance checks, and gate boarding agents working against a synchronized timeline.'],
          [0, 'medium', 'hr', 'Describe how you stay composed and authoritative if an uncooperative passenger refuses a mandatory safety instruction.', 'Stay calm and respectful, explain the safety regulation clearly without escalating emotionally, give firm polite options, and follow crew escalation protocols with the purser/flight deck if non-compliance persists.'],
        ],
      },
      {
        name: 'Tourism Planning & Travel Operations',
        description: 'Itinerary design, GDS reservations, sustainable tourism, and travel advisories.',
        topics: ['Itinerary Design & GDS Basics', 'Sustainable Tourism & Client Care'],
        mcqs: [
          [0, 'easy', 'technical', 'What does GDS stand for in airline and travel booking operations?', ['General Destination Guide', 'Global Distribution System', 'Guest Discount Schedule', 'Geographic Data Service'], 1],
          [0, 'medium', 'technical', 'Why is building realistic buffer time between connecting flights and tours vital in itinerary planning?', ['To waste traveler budget', 'To absorb immigration queues, traffic, or weather delays without cascading missed bookings', 'To inflate hotel nights', 'To avoid travel insurance'], 1],
          [1, 'easy', 'technical', 'What defines "sustainable tourism"?', ['Banning all flights', 'Balancing visitor enjoyment with environmental conservation, cultural respect, and local economic benefit', 'Building mega-resorts everywhere', 'Ignoring local communities'], 1],
          [0, 'medium', 'technical', 'What information must travel consultants verify before issuing international tickets?', ['Passenger favorite color', 'Passport validity (often 6+ months), transit/destination visa rules, and baggage allowances', 'Hotel pillow count', 'Airport café menus'], 1],
          [1, 'hard', 'hr', 'If a traveler’s destination hotel unexpectedly cancels due to maintenance on arrival day, how should a travel coordinator respond?', ['Tell the client to book themselves', 'Immediately secure a comparable or upgraded nearby property, cover transfer coordination, and notify the client proactively with solutions', 'Blame the airline', 'Wait until Monday'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'What factors do you consider when designing a 7-day multi-city itinerary for a family vs. a corporate executive?', 'Consider pacing, transit fatigue, accommodation proximity, accessibility/kid-friendly breaks for families versus reliable Wi-Fi, airport proximity, and tight meeting buffers for corporate travelers.'],
          [1, 'medium', 'technical', 'Explain how seasonality and yield management shape hotel and airline pricing in tourism.', 'Demand spikes during holidays/peak weather allow dynamic upward pricing to maximize yield, while off-peak shoulder periods use promotional packages to sustain occupancy.'],
          [1, 'medium', 'hr', 'How do you handle a client requesting an unrealistic budget for a peak-season luxury destination?', 'Present transparent market rates, explain trade-offs clearly, and propose smart alternatives such as shoulder-season dates, nearby boutique stays, or prioritized experiences.'],
        ],
      },
    ],
  },
  {
    streamName: 'Architecture & Planning',
    subjects: [
      {
        name: 'Architectural Design & Sustainable Spaces',
        description: 'Passive cooling, daylighting, circulation, spatial proportion, and green codes.',
        topics: ['Spatial Design & Circulation', 'Passive & Sustainable Architecture'],
        mcqs: [
          [0, 'easy', 'technical', 'What is the primary benefit of passive solar and cross-ventilation design in buildings?', ['Increased concrete weight', 'Lowering mechanical cooling/heating energy demand through orientation, shading, and airflow', 'Eliminating windows', 'Raising glare'], 1],
          [0, 'medium', 'technical', 'In site planning, what does Floor Area Ratio (FAR / FSI) govern?', ['Paint color', 'Total permissible built-up floor area relative to the total plot area', 'Roof slope angle', 'Door handle height'], 1],
          [1, 'easy', 'technical', 'Why are exterior sun-shading devices (louvers, overhangs) oriented differently on east/west facades vs. south facades?', ['Only for aesthetic symmetry', 'Low-angle morning/evening sun on east/west facades requires vertical/adjustable shading, unlike high noon sun', 'South walls receive no sunlight anywhere', 'Cost reduction only'], 1],
          [0, 'medium', 'technical', 'What distinguishes universal/accessible architectural design?', ['Narrow spiral stairs everywhere', 'Designing entrances, ramps, corridors, and restrooms usable comfortably by people of all abilities', 'Removing signage', 'Using glossy slippery floors'], 1],
          [1, 'hard', 'technical', 'How does Thermal Mass contribute to comfort in hot-arid climates?', ['It generates electricity directly', 'Dense materials absorb daytime heat slowly and release it at night when ventilated with cool air', 'It reflects 100% of sound', 'It replaces structural columns'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the relationship between Form, Function, and Context in architectural design.', 'Function addresses human needs and spatial circulation; Form expresses structural clarity and aesthetics; Context anchors the building respectfully in local climate, topography, culture, and urban fabric.'],
          [1, 'medium', 'technical', 'Describe three passive strategies to improve indoor thermal comfort and daylighting without increasing HVAC load.', 'Optimize building orientation along east-west axis, place shaded clerestories/light shelves for glare-free daylight, and design operable stack/cross-ventilation openings.'],
          [0, 'medium', 'hr', 'How do you respond constructively when a client rejects a design concept during a portfolio or studio review?', 'Listen to the client’s underlying functional or budget concerns, separate personal attachment from design intent, clarify reasoning objectively, and iterate toward a stronger synthesis.'],
        ],
      },
      {
        name: 'Urban Planning & Building Construction',
        description: 'Zoning, transit-oriented development, waterproofing, and structural systems.',
        topics: ['Urban Zoning & Mobility', 'Building Materials & Detailing'],
        mcqs: [
          [0, 'easy', 'technical', 'What does Transit-Oriented Development (TOD) promote in urban planning?', ['Car-only cul-de-sacs', 'Compact, mixed-use, walkable neighborhoods clustered around high-capacity public transit stops', 'Single-use industrial sprawl', 'Zero sidewalks'], 1],
          [0, 'medium', 'technical', 'Why is mixed-use zoning increasingly favored over rigid single-use Euclidean zoning?', ['It eliminates parks', 'It reduces long commute trips, activates streets across hours, and supports vibrant local economies', 'It bans apartments', 'It increases highway congestion'], 1],
          [1, 'easy', 'technical', 'Where are expansion joints placed in large building structures?', ['Only inside interior furniture', 'At planned structural intervals to accommodate thermal expansion/contraction and differential movement safely', 'Under window glass', 'Around light switches'], 1],
          [1, 'medium', 'technical', 'What causes dampness and efflorescence on masonry walls if detailing is neglected?', ['Excessive daylight', 'Capillary moisture ingress without damp-proof courses (DPC) or proper flashing/drainage', 'High ceiling height', 'LED lighting'], 1],
          [0, 'hard', 'technical', 'How do sponge-city / permeable pavement interventions mitigate urban flooding?', ['By speeding runoff directly into rivers', 'By capturing, infiltrating, and delaying stormwater locally to recharge groundwater and relieve drains', 'By sealing all soil with asphalt', 'By shrinking tree pits'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between a Load-Bearing structure and an RCC Framed structure.', 'Load-bearing walls transfer roof and floor loads directly to foundations, limiting openings and height. Framed structures transfer loads through beams and columns, enabling taller buildings and flexible interior partitions.'],
          [1, 'medium', 'technical', 'Why are waterproofing and thermal insulation critical detailing steps in flat roof construction?', 'Poor roof slope, ponding, and missing vapor/waterproof membranes cause leaks, rebar corrosion, and severe indoor heat gain.'],
          [0, 'hard', 'technical', 'What principles guide equitable, pedestrian-first street design in growing cities?', 'Continuous shaded barrier-free sidewalks, safe signalized crossings, dedicated cycling lanes, calmed vehicle speeds, and accessible public transit integration.'],
        ],
      },
    ],
  },
  {
    streamName: 'General Aptitude & Reasoning',
    subjects: [
      {
        name: 'Quantitative Aptitude',
        description: 'Percentages, ratios, profit-loss, time-speed-distance, work, and probability.',
        topics: ['Arithmetic & Ratios', 'Time, Speed, Work & Probability'],
        mcqs: [
          [0, 'easy', 'technical', 'If a product’s price increases by 25% and then decreases by 20%, what is the net percentage change?', ['5% increase', '0% (no change)', '5% decrease', '10% increase'], 1],
          [0, 'medium', 'technical', 'A sum invested at simple interest doubles in 8 years. What is the annual rate of interest?', ['10%', '12.5%', '15%', '8%'], 1],
          [1, 'easy', 'technical', 'A can finish a task in 10 days and B in 15 days. Working together, how many days will they take?', ['5 days', '6 days', '8 days', '12.5 days'], 1],
          [1, 'medium', 'technical', 'A train 150 m long passes a pole in 10 seconds. What is its speed in km/h?', ['45 km/h', '54 km/h', '60 km/h', '36 km/h'], 1],
          [1, 'hard', 'technical', 'Two fair six-sided dice are rolled simultaneously. What is the probability that the sum is 9?', ['1/12', '1/9', '1/6', '5/36'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Show step-by-step how to find the cost price if selling an item for $540 yields a 20% profit.', 'Selling Price = 120% of Cost Price (1.20 × CP). Therefore CP = 540 / 1.20 = $450. Check: 20% of 450 is 90; 450 + 90 = 540.'],
          [1, 'medium', 'technical', 'Explain why average speed for equal distances at speeds v1 and v2 is the harmonic mean, not the arithmetic mean.', 'Because time = distance / speed, the slower leg takes proportionally longer time. Total distance 2d divided by total time (d/v1 + d/v2) simplifies to 2*v1*v2 / (v1 + v2).'],
          [1, 'hard', 'technical', 'Compare Permutations and Combinations with a concise real-world placement test example.', 'Permutations count arrangements where order matters (e.g., assigning 1st, 2nd, 3rd prizes from 10 finalists: 10P3). Combinations count selections where order does not matter (e.g., choosing a 3-person committee from 10 people: 10C3).'],
        ],
      },
      {
        name: 'Logical & Verbal Reasoning',
        description: 'Syllogisms, seating arrangements, data sufficiency, and reading comprehension.',
        topics: ['Deductive Logic & Puzzles', 'Verbal & Data Interpretation'],
        mcqs: [
          [0, 'easy', 'technical', 'All laptops are devices. Some devices are portable. Which conclusion definitely follows?', ['All laptops are portable', 'Some portable items are devices', 'No laptops are portable', 'All devices are laptops'], 1],
          [0, 'medium', 'technical', 'In a row of 25 students facing north, Priya is 9th from the left. What is her position from the right?', ['16th', '17th', '15th', '18th'], 1],
          [1, 'easy', 'technical', 'What does Data Sufficiency ask you to determine?', ['The exact numerical answer only', 'Whether the given statements provide enough information to uniquely answer the question', 'Grammar errors', 'Alphabetical order'], 1],
          [0, 'medium', 'technical', 'Find the next number in the series: 3, 7, 15, 31, 63, ?', ['95', '127', '125', '129'], 1],
          [1, 'hard', 'technical', 'If a statement reads "Only if you submit before Friday will your application be reviewed," which condition is true?', ['Submitting before Friday guarantees selection', 'If your application was reviewed, you must have submitted before Friday', 'Submitting Saturday gets reviewed', 'No one submitted'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain your systematic method for solving circular seating arrangement puzzles quickly without errors.', 'Start with the most restrictive fixed clue (such as facing center/outside and exact left/right neighbor), draw a clean circle diagram, branch carefully only when two cases remain, and eliminate branches contradicting later clues.'],
          [1, 'medium', 'technical', 'How do you identify the main idea versus supporting details in a dense reading comprehension passage?', 'Focus on the author’s central claim across opening/closing paragraphs and transition shifts ("however", "therefore"), distinguishing broad thesis statements from specific examples or statistics.'],
          [1, 'medium', 'technical', 'Why should you avoid assuming converse statements ("If A then B" implies "If B then A") in logical deduction?', 'An implication A -> B only guarantees B when A holds (and ~A when ~B holds via contrapositive); B could occur due to other causes even when A is false.'],
        ],
      },
    ],
  },
  {
    streamName: 'Digital Marketing & SEO',
    subjects: [
      {
        name: 'Search Engine Optimization (SEO)',
        description: 'Technical crawling, on-page intent, Core Web Vitals, and ethical link building.',
        topics: ['On-Page & Technical SEO', 'Search Intent & Authority'],
        mcqs: [
          [0, 'easy', 'technical', 'Which HTML element strongly communicates a page’s primary topic in search engine result snippets?', ['<meta charset>', '<title> tag', '<br> tag', '<footer> tag'], 1],
          [0, 'medium', 'technical', 'What is the purpose of a rel="canonical" tag?', ['Blocking Googlebot completely', 'Indicating the preferred master URL to consolidate ranking signals across duplicate/parameterized URLs', 'Compressing PNG images', 'Increasing bounce rate'], 1],
          [1, 'easy', 'technical', 'Which file guides search engine crawlers on which site paths should or should not be crawled?', ['sitemap.css', 'robots.txt', 'package.json', 'manifest.ico'], 1],
          [0, 'medium', 'technical', 'What do Core Web Vitals (LCP, INP, CLS) measure?', ['Backlink count', 'Real-user page loading speed, interactivity responsiveness, and visual layout stability', 'Keyword density %', 'Email open rates'], 1],
          [1, 'hard', 'technical', 'Why does matching Search Intent (informational vs. transactional) matter more than repeating exact-match keywords?', ['Search engines ban long words', 'Search engines rank pages that satisfy what the user actually wants to accomplish, reducing pogo-sticking', 'Keywords no longer appear in HTML', 'Title tags are invisible'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Distinguish between On-Page SEO, Technical SEO, and Off-Page SEO.', 'On-page optimizes content, headings, intent, and internal links; Technical optimizes crawlability, indexing, site speed, mobile friendliness, and structured data; Off-page builds external authority through earned backlinks and brand mentions.'],
          [0, 'medium', 'technical', 'How do you audit a website whose organic traffic suddenly dropped by 40%?', 'Check Google Search Console for manual actions, indexing/robots.txt blocks, canonical errors, core algorithm update dates, page-level traffic losses by query, and Core Web Vitals regressions.'],
          [1, 'hard', 'technical', 'Explain why buying bulk spammy backlinks harms long-term SEO.', 'Search engines detect unnatural link schemes and either ignore the links or apply manual/algorithmic penalties that strip organic rankings, whereas earning relevant editorial links builds durable authority.'],
        ],
      },
      {
        name: 'Performance Marketing & Web Analytics',
        description: 'PPC bidding, ROAS, attribution models, conversion rate optimization, and funnels.',
        topics: ['Paid Campaigns & ROAS', 'Funnel Analytics & Attribution'],
        mcqs: [
          [0, 'easy', 'technical', 'How is CTR (Click-Through Rate) calculated?', ['Conversions / Cost', '(Clicks / Impressions) × 100', 'Revenue / Clicks', 'Impressions / Bounce Rate'], 1],
          [0, 'medium', 'technical', 'What does ROAS (Return on Ad Spend) measure?', ['Website uptime', 'Gross revenue generated per dollar spent on advertising', 'Organic ranking position', 'Email unsubscribe rate'], 1],
          [1, 'easy', 'technical', 'Why do marketers append UTM parameters to campaign destination URLs?', ['To encrypt passwords', 'To track traffic source, medium, and campaign accurately inside web analytics', 'To speed up DNS', 'To block ad blockers'], 1],
          [0, 'medium', 'technical', 'In Google Ads / PPC auctions, why does a higher Quality Score lower your Cost Per Click?', ['Platforms reward relevant ads and landing pages with better ad rank at lower bid cost', 'It disables competitors', 'It removes conversion tracking', 'It skips ad review'], 0],
          [1, 'hard', 'technical', 'Why can Last-Click Attribution undervalue top-of-funnel awareness campaigns?', ['It gives 100% credit to the final touchpoint before conversion while ignoring earlier discovery touches', 'It deletes checkout pages', 'It tracks only mobile users', 'It multiplies ROAS by 10'], 0],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain CPC, CPA, and ROAS and when you optimize for each.', 'CPC tracks cost per click (traffic efficiency); CPA tracks cost per acquisition/lead; ROAS tracks revenue return per ad dollar—essential when order values vary across products.'],
          [1, 'medium', 'technical', 'How would you improve a paid landing page that gets high ad CTR but very low form conversion rate?', 'Check message match between ad promise and landing headline, simplify form fields, improve page load speed on mobile, clarify value/trust cues, and A/B test a clearer CTA.'],
          [1, 'hard', 'technical', 'Compare First-Touch, Last-Touch, and Data-Driven Attribution models.', 'First-touch credits discovery; Last-touch credits closing touchpoint; Data-driven distributes fractional credit across multi-channel customer journeys based on observed conversion lift.'],
        ],
      },
    ],
  },
  {
    streamName: 'Supply Chain & Logistics',
    subjects: [
      {
        name: 'Inventory Management & Procurement',
        description: 'EOQ, safety stock, ABC classification, vendor evaluation, and bullwhip effect.',
        topics: ['Inventory Models & Safety Stock', 'Procurement & Bullwhip Effect'],
        mcqs: [
          [0, 'easy', 'technical', 'In ABC inventory classification, which category represents high-value items accounting for the largest share of annual consumption value?', ['Class A', 'Class B', 'Class C', 'Class D'], 0],
          [0, 'medium', 'technical', 'What trade-off does the Economic Order Quantity (EOQ) formula optimize?', ['Fuel vs. driver wages', 'Balancing fixed ordering/setup costs against inventory holding/carrying costs', 'Marketing vs. HR budget', 'Import duty vs. GST'], 1],
          [1, 'easy', 'technical', 'What is the "Bullwhip Effect" in supply chains?', ['Faster truck speeds', 'Small fluctuations in retail consumer demand amplifying into larger order swings upstream toward suppliers', 'Warehouse conveyor jams', 'Zero safety stock'], 1],
          [0, 'medium', 'technical', 'Why do supply chains maintain Safety Stock?', ['To clutter aisles', 'To buffer against unexpected demand spikes and supplier lead-time variability', 'To hide damaged goods', 'To eliminate forecasting'], 1],
          [1, 'hard', 'technical', 'How can vendor consolidation vs. dual-sourcing create conflicting risks in procurement?', ['Consolidation cuts unit cost via volume but creates single-point-of-failure dependency; dual-sourcing improves resilience', 'Dual-sourcing eliminates contracts', 'Consolidation guarantees zero lead time', 'Neither affects risk'], 0],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain Reorder Point (ROP) and the two key inputs required to compute it.', 'ROP = (Average Daily Demand × Lead Time in days) + Safety Stock, signaling when to place a replenishment order so stock arrives before depletion.'],
          [1, 'medium', 'technical', 'What causes the Bullwhip Effect, and how do information sharing and smaller frequent orders reduce it?', 'Order batching, price promotions, demand forecast updating, and shortage gaming distort demand upstream. Sharing real-time POS demand, vendor-managed inventory, and steady replenishment dampen swings.'],
          [1, 'medium', 'hr', 'How do you handle a critical single-source supplier notifying you of a two-week production delay?', 'Quantify current days-of-cover immediately, explore expedited partial air/alternate shipments, evaluate qualified backup suppliers or component substitutes, and alert production/sales teams early.'],
        ],
      },
      {
        name: 'Warehousing & Transportation Logistics',
        description: 'Cross-docking, Incoterms, route optimization, and cold-chain distribution.',
        topics: ['Warehouse Operations & Cross-Docking', 'Freight, Incoterms & Routing'],
        mcqs: [
          [0, 'easy', 'technical', 'What is "cross-docking" in modern distribution centers?', ['Storing pallets for 12 months', 'Unloading incoming shipments and transferring them directly to outbound trucks with minimal or zero storage time', 'Cleaning loading docks', 'Manual paper invoicing'], 1],
          [0, 'medium', 'technical', 'Which warehouse picking error metric directly drives customer returns and fulfillment cost?', ['Order Picking Accuracy %', 'Paint brightness', 'Forklift horn volume', 'Roof height'], 0],
          [1, 'easy', 'technical', 'What do Incoterms (such as FOB, CIF, DDP) define in international trade?', ['Factory worker shifts', 'Division of shipping costs, insurance, customs duties, and risk transfer between buyer and seller', 'Warehouse shelving height', 'Packaging colors'], 1],
          [1, 'medium', 'technical', 'Under FOB (Free On Board) shipping terms, when does risk of loss pass from seller to buyer?', ['At seller factory gate', 'Once goods are loaded on board the nominated vessel at the port of shipment', 'After retail sale', 'At buyer warehouse'], 1],
          [1, 'hard', 'technical', 'Why is "last-mile delivery" often the highest-cost segment of e-commerce logistics?', ['Ships burn no fuel', 'Small parcel drops across dispersed urban addresses face traffic, failed attempts, and low drop density', 'Warehouses have no doors', 'Customs clears every street'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Compare Centralized Warehousing and Decentralized Regional Distribution Networks.', 'Centralized warehousing lowers total safety stock and facility overhead via risk pooling. Decentralized regional nodes shorten last-mile delivery times and reduce outbound freight distance.'],
          [1, 'medium', 'technical', 'Explain how a Warehouse Management System (WMS) using barcode/RFID scanning improves accuracy and speed.', 'WMS guides directed put-away, slotting, wave picking, and real-time cycle counts, reducing human picking errors and updating inventory visibility immediately.'],
          [1, 'hard', 'technical', 'What KPIs would you monitor weekly for a freight carrier partner?', 'On-Time In-Full (OTIF) delivery rate, transit time variance, damage/claims rate, cost per shipment/ton-km, and billing accuracy.'],
        ],
      },
    ],
  },
  {
    streamName: 'Operations & Production Management',
    subjects: [
      {
        name: 'Lean Manufacturing & Quality Control',
        description: '7 wastes (Muda), Kaizen, Kanban, Six Sigma DMAIC, and SPC control charts.',
        topics: ['Lean Principles & Kaizen', 'Six Sigma & Statistical Quality'],
        mcqs: [
          [0, 'easy', 'technical', 'In Lean philosophy, what does "Kaizen" emphasize?', ['Annual massive layoffs', 'Continuous incremental improvement involving employees at every level', 'Increasing work-in-process inventory', 'Skipping inspections'], 1],
          [0, 'medium', 'technical', 'Which is NOT one of the classic Seven Wastes (TIMWOOD) in Lean manufacturing?', ['Overproduction', 'Waiting', 'Preventive Maintenance', 'Defects'], 2],
          [1, 'easy', 'technical', 'What are the five phases of Six Sigma DMAIC?', ['Design, Make, Audit, Inspect, Close', 'Define, Measure, Analyze, Improve, Control', 'Draft, Manage, Act, Iterate, Check', 'Deliver, Monitor, Assess, Integrate, Cut'], 1],
          [0, 'medium', 'technical', 'How does a Kanban pull system prevent overproduction?', ['It forecasts 5 years ahead blindly', 'Upstream stations produce only when signaled by downstream consumption cards/bins', 'It doubles batch sizes', 'It eliminates quality checks'], 1],
          [1, 'hard', 'technical', 'In Statistical Process Control (SPC), what does a process capability index Cpk >= 1.33 indicate?', ['High defect rate', 'The process is centered and narrow enough to fit comfortably within specification limits', 'Control limits are broken', 'Zero sample data'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain why Overproduction is considered the worst Lean waste.', 'Overproduction consumes raw materials, machine hours, and labor prematurely, inflates WIP storage/handling costs, and hides quality defects until large batches are already built.'],
          [1, 'medium', 'technical', 'Walk through a real-world example of applying the Six Sigma DMAIC cycle to reduce defect rates.', 'Define the defect KPI and customer impact, Measure baseline capability reliably, Analyze root causes (Pareto/Fishbone/DOE), Improve via poka-yoke or parameter tuning, and Control with SPC charts and SOPs.'],
          [0, 'medium', 'technical', 'What is Poka-Yoke (mistake-proofing), and give an everyday manufacturing example.', 'Poka-Yoke designs fixtures or sensors so assembly mistakes are physically impossible or caught instantly—such as asymmetric pins allowing connectors to plug in only one orientation.'],
        ],
      },
      {
        name: 'Capacity Planning & Bottleneck Management',
        description: 'Theory of Constraints, OEE, cycle time vs takt time, and line balancing.',
        topics: ['Theory of Constraints & Takt Time', 'OEE & Line Balancing'],
        mcqs: [
          [0, 'easy', 'technical', 'In Goldratt’s Theory of Constraints, what determines the maximum throughput of an entire production line?', ['The fastest machine', 'The bottleneck (constraint) resource with the lowest effective capacity', 'Office printer speed', 'Average worker age'], 1],
          [0, 'medium', 'technical', 'What is "Takt Time"?', ['Machine repair duration', 'Available net production time divided by customer demand rate, setting the required pace of output', 'Lunch break length', 'Overtime bonus rate'], 1],
          [1, 'easy', 'technical', 'Which three factors combine to calculate Overall Equipment Effectiveness (OEE)?', ['Sales, Tax, Profit', 'Availability × Performance × Quality', 'Speed × Weight × Cost', 'Labor × Power × Rent'], 1],
          [0, 'medium', 'technical', 'Why is saving one hour on a non-bottleneck machine often an illusion for plant throughput?', ['Non-bottlenecks simply wait idle or pile up WIP in front of the true bottleneck', 'Non-bottlenecks use no power', 'Bottlenecks vanish automatically', 'Quality drops to zero'], 0],
          [1, 'hard', 'hr', 'How do you gain shop-floor operator buy-in before introducing a new line-balancing workflow?', ['Post a memo on Monday morning only', 'Involve operators early in time studies, listen to ergonomic pain points, pilot on one cell, and share clear improvements', 'Ignore operator feedback', 'Cut shift breaks'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Distinguish between Cycle Time, Lead Time, and Takt Time.', 'Cycle time is actual time to complete one unit at a workstation; Lead time is total elapsed time from order receipt to customer delivery; Takt time is target production pace driven by customer demand.'],
          [1, 'medium', 'technical', 'Outline the five focusing steps of the Theory of Constraints (TOC).', '1) Identify the constraint, 2) Exploit the constraint (maximize its uptime/yield), 3) Subordinate everything else to it, 4) Elevate the constraint (add capacity), and 5) Repeat without letting inertia become the new constraint.'],
          [1, 'medium', 'technical', 'If a critical packaging machine shows 65% OEE due to frequent minor stops and slow changeover, what actions help?', 'Apply SMED (Single-Minute Exchange of Die) to move internal setup steps external, track micro-stoppage Pareto causes, and schedule autonomous preventive maintenance.'],
        ],
      },
    ],
  },
  {
    streamName: 'Entrepreneurship & Startups',
    subjects: [
      {
        name: 'Business Models & Customer Validation',
        description: 'Value proposition, Lean Startup MVP, problem-solution fit, and unit economics.',
        topics: ['Lean Startup & MVP Validation', 'Unit Economics & Business Model Canvas'],
        mcqs: [
          [0, 'easy', 'technical', 'What is the main purpose of a Minimum Viable Product (MVP)?', ['Shipping a buggy final product', 'Testing core value-proposition hypotheses with real users using minimal engineering time and cost', 'Avoiding customer feedback', 'Building every feature upfront'], 1],
          [0, 'medium', 'technical', 'In the Business Model Canvas, what sits at the center connecting customer segments to operations?', ['Server Hosting', 'Value Proposition', 'Tax Filing', 'Office Lease'], 1],
          [1, 'easy', 'technical', 'Why should early-stage startups track LTV : CAC ratio and CAC Payback Period?', ['To pick brand colors', 'To verify whether acquiring and serving each customer generates sustainable long-term contribution margin', 'To count social followers', 'To avoid invoicing'], 1],
          [0, 'medium', 'technical', 'When conducting customer discovery interviews, what mistake invalidates insights ("The Mom Test")?', ['Asking about past real behavior', 'Pitching your idea enthusiastically and asking "Would you buy this?"', 'Observing current workarounds', 'Asking about budget constraints'], 1],
          [1, 'hard', 'technical', 'What distinguishes Product-Market Fit from early friend-and-family beta signups?', ['High logo count on landing page', 'Organic retention, repeat usage, word-of-mouth pull, and customers willing to pay without heavy discounting', 'Press mentions alone', 'Spending all funding on ads'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain how you validate a startup idea before writing full production software.', 'Interview target users about their current pain points and workarounds, test willingness to commit via a clickable prototype, concierge/manual MVP, or pre-order pilot, and measure actual retention or conversion.'],
          [1, 'medium', 'technical', 'What unit economics metrics matter most for a B2B SaaS startup vs. a D2C e-commerce brand?', 'B2B SaaS focuses on Gross Margin, CAC Payback, Net Revenue Retention (NRR), and Churn; D2C focuses on Contribution Margin after COGS/shipping/returns, Repeat Purchase Rate, and Blended CAC vs. 90-day LTV.'],
          [0, 'medium', 'hr', 'How do founders decide thoughtfully when to pivot versus persevere?', 'Set objective validation milestones beforehand; if repeated user experiments show weak retention or severe willingness-to-pay gaps despite iteration, pivot a core assumption (segment, problem, or channel) while keeping validated learnings.'],
        ],
      },
      {
        name: 'Fundraising, Pitching & Growth',
        description: 'Burn rate, runway, cap tables, go-to-market strategy, and investor diligence.',
        topics: ['Runway, Dilution & Pitching', 'Go-To-Market & Execution'],
        mcqs: [
          [0, 'easy', 'technical', 'How is a startup’s cash Runway calculated?', ['Annual Revenue × 12', 'Current Cash Balance ÷ Monthly Net Burn Rate', 'Total Equity ÷ Shares', 'Gross Profit + Debt'], 1],
          [0, 'medium', 'technical', 'What is the difference between Pre-Money Valuation and Post-Money Valuation?', ['Post-Money = Pre-Money + New Investment Amount', 'Pre-Money includes future IPO value', 'They are always identical', 'Post-Money ignores investor cash'], 0],
          [1, 'easy', 'technical', 'Why do investors examine a startup’s Founder Vesting schedule (e.g., 4 years with 1-year cliff)?', ['To delay product launch', 'To protect the company and remaining co-founders if a co-founder departs early', 'To avoid payroll tax', 'To eliminate board meetings'], 1],
          [1, 'medium', 'technical', 'What is a "Beachhead Market" in Go-To-Market strategy?', ['An overseas vacation resort', 'A focused, winnable initial niche segment where you establish strong traction before expanding', 'Targeting every global consumer on Day 1', 'An unmonetized hobby group'], 1],
          [0, 'hard', 'hr', 'When an investor points out a real competitive threat during a pitch Q&A, how should you respond?', ['Claim you have zero competitors', 'Acknowledge competitors honestly, articulate your concrete differentiation and switching advantage, and show customer evidence', 'End the meeting early', 'Criticize the investor'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Outline the essential slides of a clear 10-slide Seed Investor Pitch Deck.', 'Problem, Solution/Product, Why Now, Market Size (bottom-up TAM/SAM/SOM), Business Model, Traction/Validation, Go-To-Market, Competition, Team, and Financials/Ask with milestones.'],
          [1, 'medium', 'technical', 'How do you estimate TAM, SAM, and SOM credibly using a bottom-up approach rather than top-down guessing?', 'Multiply verified target customer counts in your addressable segment by realistic annual contract value (ACV) or ARPU, narrowing down by geographic, operational, and early GTM reach.'],
          [0, 'hard', 'hr', 'Describe a time you took ownership under high ambiguity with limited resources.', 'Explain the ambiguous goal, how you broke it into testable priorities, resourcefulness used to ship without full tooling, and the measurable result.'],
        ],
      },
    ],
  },
  {
    streamName: 'Insurance & Risk Management',
    subjects: [
      {
        name: 'Enterprise Risk Management (ERM)',
        description: 'Risk matrices, mitigation strategies (avoid/transfer/mitigate/accept), and BCM.',
        topics: ['Risk Identification & Assessment', 'Risk Response & Business Continuity'],
        mcqs: [
          [0, 'easy', 'technical', 'Which two dimensions form a standard Risk Heat Map / Matrix?', ['Cost and Profit', 'Likelihood (Probability) and Impact (Severity)', 'Age and Location', 'Revenue and Tax'], 1],
          [0, 'medium', 'technical', 'Purchasing cyber or property insurance is an example of which risk treatment strategy?', ['Risk Avoidance', 'Risk Transfer', 'Risk Acceptance', 'Risk Ignorance'], 1],
          [1, 'easy', 'technical', 'What is the purpose of a Business Continuity Plan (BCP)?', ['Boosting quarterly ad clicks', 'Ensuring critical organizational operations continue or recover rapidly during major disruptions', 'Hiring summer interns', 'Auditing travel receipts'], 1],
          [0, 'medium', 'technical', 'What is the difference between Inherent Risk and Residual Risk?', ['Inherent risk is raw exposure before controls; residual risk remains after controls are applied', 'Residual risk is always zero', 'Inherent risk ignores threats', 'They are identical'], 0],
          [1, 'hard', 'technical', 'In disaster recovery planning, what do RTO and RPO define?', ['Return To Office and Remote Policy', 'Recovery Time Objective (max tolerable downtime) and Recovery Point Objective (max tolerable data loss window)', 'Risk Tax Offset and Reserve Price', 'Rate Table Output'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the four classic risk response strategies: Avoid, Mitigate, Transfer, and Accept.', 'Avoid eliminates the risky activity; Mitigate reduces probability or impact via controls; Transfer shifts financial impact via insurance/contracts; Accept retains low/costly-to-treat risk consciously with monitoring.'],
          [1, 'medium', 'technical', 'How do you conduct a Business Impact Analysis (BIA) for a financial or SaaS enterprise?', 'Map critical business processes, assess financial/regulatory/reputational impact over outage durations, establish RTO/RPO targets, and identify upstream dependencies.'],
          [0, 'hard', 'technical', 'Why must Key Risk Indicators (KRIs) be tracked alongside Key Performance Indicators (KPIs)?', 'KPIs measure past/current performance goals, whereas KRIs provide early warning signals of rising exposure before operational losses materialize.'],
        ],
      },
      {
        name: 'Actuarial & Loss Control Fundamentals',
        description: 'Law of large numbers, loss ratio, adverse selection, and reinsurance.',
        topics: ['Risk Pooling & Actuarial Metrics', 'Reinsurance & Adverse Selection'],
        mcqs: [
          [0, 'easy', 'technical', 'Which statistical principle allows insurers to predict aggregate claim losses more accurately across large pools?', ['Chaos Theory', 'Law of Large Numbers', 'Fibonacci Sequence', 'Pareto Fallacy'], 1],
          [0, 'medium', 'technical', 'What is "Adverse Selection" in insurance markets?', ['Randomly selecting agents', 'Higher-risk individuals being disproportionately more likely to buy insurance if pricing fails to differentiate risk', 'Paying claims early', 'Canceling profitable policies'], 1],
          [1, 'easy', 'technical', 'How is an insurer’s Combined Ratio interpreted?', ['Below 100% indicates underwriting profitability before investment income', 'Above 100% means huge underwriting profit', 'Measures IT headcount', 'Equals tax rate'], 0],
          [1, 'medium', 'technical', 'Why do primary insurance companies buy Reinsurance?', ['To double marketing budgets', 'To protect solvency against catastrophic single events or peak aggregate losses and expand underwriting capacity', 'To avoid licensing', 'To skip claims verification'], 1],
          [0, 'hard', 'technical', 'In commercial property risk, what is Probable Maximum Loss (PML)?', ['Average monthly office rent', 'The largest credible financial loss expected from a severe peril event under normal protective system assumptions', 'Total company stock value', 'Zero-deductible refund'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between Loss Ratio and Expense Ratio in insurance underwriting.', 'Loss Ratio = Incurred Claims / Earned Premiums. Expense Ratio = Underwriting & Admin Expenses / Written or Earned Premiums. Adding both gives the Combined Ratio.'],
          [1, 'medium', 'technical', 'Compare Proportional (Quota Share) Reinsurance and Excess-of-Loss Reinsurance.', 'Quota Share cedes a fixed percentage of premiums and losses on every policy. Excess-of-Loss (non-proportional) covers losses only above a specified retention threshold per event or risk.'],
          [0, 'hard', 'technical', 'How do insurers counter Adverse Selection ethically and effectively?', 'Use risk-based underwriting questionnaires, actuarial pricing tiers, waiting periods for pre-existing conditions where regulated, and group/mandatory pooling.'],
        ],
      },
    ],
  },
  {
    streamName: 'Sports & Physical Education',
    subjects: [
      {
        name: 'Exercise Physiology & Training Science',
        description: 'Energy systems, VO2 max, progressive overload, periodization, and recovery.',
        topics: ['Energy Systems & Conditioning', 'Periodization & Recovery'],
        mcqs: [
          [0, 'easy', 'technical', 'Which energy system dominates short, maximal-effort bursts lasting under 10 seconds such as a 100m sprint start?', ['Aerobic Oxidative System', 'ATP-PC (Phosphagen) System', 'Fatty Acid Oxidation', 'Ketogenesis'], 1],
          [0, 'medium', 'technical', 'What does the training principle of "Progressive Overload" require?', ['Training identically every month', 'Gradually increasing training stress (volume, intensity, or complexity) so the body adapts', 'Eliminating rest days', 'Maxing out daily'], 1],
          [1, 'easy', 'technical', 'What does VO2 Max measure?', ['Bench press 1RM', 'Maximum rate of oxygen uptake and utilization during intense aerobic exercise', 'Resting heart rate', 'Vertical jump height'], 1],
          [1, 'medium', 'technical', 'Why is Periodization (macrocycles, mesocycles, microcycles) used in athletic preparation?', ['To confuse athletes', 'To structure progressive conditioning, peak readiness for target competitions, and prevent overtraining', 'To eliminate warm-ups', 'To skip strength work'], 1],
          [1, 'hard', 'technical', 'Which physiological signs indicate Overtraining Syndrome in endurance athletes?', ['Rapidly improving sleep quality', 'Persistent performance decline, elevated resting heart rate, mood disturbance, and prolonged fatigue', 'Lower soreness', 'Faster sprint recovery'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between Aerobic and Anaerobic training adaptations.', 'Aerobic training improves mitochondrial density, capillarization, stroke volume, and fat-oxidation endurance. Anaerobic training enhances glycolytic enzymes, fast-twitch recruitment, strength, and lactic tolerance.'],
          [1, 'medium', 'technical', 'Describe how you design a balanced weekly microcycle for a team-sport athlete in-season.', 'Balance high-intensity match demands with low-impact active recovery, short explosive power maintenance, mobility, tactical drills, and tapered volume 48 hours pre-match.'],
          [0, 'hard', 'technical', 'Explain the purpose of a dynamic warm-up before competition compared to static stretching.', 'Dynamic warm-ups elevate core muscle temperature, joint lubrication, neuromuscular activation, and sport-specific range of motion without temporarily blunting maximal power output like prolonged static holds.'],
        ],
      },
      {
        name: 'Sports Injury Prevention & Coaching',
        description: 'Biomechanics screening, concussion safety, athletic nutrition, and team coaching.',
        topics: ['Injury Prevention & First Aid', 'Coaching & Athletic Nutrition'],
        mcqs: [
          [0, 'easy', 'technical', 'When an athlete exhibits suspected concussion symptoms after a collision, what is the immediate protocol?', ['Let them finish the half', 'Remove them from play immediately for medical evaluation ("when in doubt, sit them out")', 'Give espresso and resume', 'Wait until next week'], 1],
          [1, 'easy', 'technical', 'Which macronutrient primarily fuels high-intensity glycogen stores during intermittent field sports?', ['Carbohydrates', 'Trans fats', 'Dietary fiber only', 'Sodium'], 0],
          [0, 'medium', 'technical', 'Why is eccentric hamstring strength (e.g., Nordic curls) emphasized in sprint and football injury prevention?', ['To widen shoes', 'To handle high braking forces during late swing phase of sprinting and cut hamstring strain risk', 'To slow acceleration', 'To reduce ankle mobility'], 1],
          [1, 'medium', 'hr', 'How should a coach give corrective technical feedback to a young athlete after a costly mistake?', ['Yell in front of spectators', 'Keep composure, give 1–2 concise positive cues on the next rep, and debrief detailed mechanics calmly post-session', 'Bench them for the season', 'Ignore technique entirely'], 1],
          [0, 'hard', 'technical', 'What distinguishes acute traumatic injuries from overuse injuries?', ['Acute injuries happen from a sudden single force event; overuse injuries accumulate from repetitive microtrauma without adequate recovery', 'Overuse injuries need no rest', 'Acute injuries never swell', 'They have identical causes'], 0],
        ],
        texts: [
          [0, 'easy', 'technical', 'Outline essential hydration and pre/post-workout nutrition practices for student athletes.', 'Arrive euhydrated, replace fluids/electrolytes based on sweat loss, consume easily digestible carbohydrates before intense sessions, and pair protein with carbohydrates post-exercise for muscle repair and glycogen resynthesis.'],
          [0, 'medium', 'technical', 'Explain how monitoring Acute:Chronic Workload Ratio (ACWR) helps coaches reduce soft-tissue injuries.', 'Comparing recent 7-day load against rolling 28-day baseline avoids sudden training spikes that outpace tissue adaptation capacity.'],
          [1, 'medium', 'hr', 'How do you maintain unity and motivation among bench players who receive fewer match minutes?', 'Clarify their specific tactical value in practice and match readiness, hold transparent one-on-one feedback talks, celebrate training effort, and create fair pathways to earn minutes.'],
        ],
      },
    ],
  },
  {
    streamName: 'Social Work & Community Development',
    subjects: [
      {
        name: 'Social Casework & Ethical Practice',
        description: 'Client self-determination, strength-based practice, confidentiality, and referrals.',
        topics: ['Casework Process & Intake', 'Ethics, Trauma-Informed Care & Advocacy'],
        mcqs: [
          [0, 'easy', 'hr', 'What does the Social Work principle of "Client Self-Determination" mean?', ['Social workers make every life decision for clients', 'Respecting and supporting clients’ right to make informed choices about their own lives', 'Denying resources unless they obey', 'Sharing case files publicly'], 1],
          [0, 'medium', 'technical', 'What characterizes a "Strengths-Based Perspective" in social casework?', ['Focusing solely on deficits and labels', 'Identifying a person’s resilience, skills, and community supports as foundations for progress', 'Ignoring structural barriers', 'Eliminating intake notes'], 1],
          [1, 'easy', 'hr', 'Why is trauma-informed care essential in community support services?', ['It replaces medical care', 'It recognizes trauma’s widespread impact and prioritizes physical/emotional safety, trust, and empowerment', 'It requires interrogation', 'It avoids empathy'], 1],
          [0, 'medium', 'technical', 'What are the sequential steps of generalist social work intervention?', ['Billing, Marketing, Closing', 'Engagement, Assessment, Planning, Intervention, Evaluation, Termination', 'Diagnosis only', 'Audit and Fine'], 1],
          [1, 'hard', 'hr', 'When working with a community member facing multiple overlapping crises (housing, health, employment), what should come first?', ['Solve all 10 long-term goals at once', 'Ensure immediate safety/stabilization, prioritize urgent needs collaboratively, and coordinate warm referrals', 'Close the case', 'Offer unsolicited personal money'], 1],
        ],
        texts: [
          [0, 'easy', 'hr', 'Explain cultural humility and why it matters in diverse community social work.', 'Cultural humility is an ongoing commitment to self-reflection, learning from clients as experts in their own lived cultures, and addressing power imbalances respectfully rather than assuming mastery.'],
          [1, 'medium', 'hr', 'How do social workers balance empathy with healthy professional boundaries to avoid burnout?', 'Practice active compassion while maintaining clear role limits, use regular clinical/peer supervision, avoid dual relationships, and sustain structured self-care routines.'],
          [0, 'hard', 'technical', 'How do you document sensitive client case notes accurately and ethically?', 'Record objective, behavior-based observations, dates, actions, and client-stated goals concisely without judgmental labels, stored securely under strict confidentiality rules.'],
        ],
      },
      {
        name: 'Community Mobilization & Program Evaluation',
        description: 'Participatory needs assessment, Theory of Change, logic models, and NGO impact.',
        topics: ['Participatory Community Needs', 'Logic Models & Impact Evaluation'],
        mcqs: [
          [0, 'easy', 'technical', 'Why should community development programs begin with Participatory Rural/Urban Appraisal (PRA)?', ['To write reports faster without talking to residents', 'To let community members define their own priorities, assets, and barriers collaboratively', 'To enforce top-down rules', 'To cut local volunteers'], 1],
          [1, 'easy', 'technical', 'In a program Logic Model, what distinguishes an "Output" from an "Outcome"?', ['Outputs are direct counts of activities delivered (e.g., workshops held); outcomes are measurable changes in knowledge, behavior, or well-being', 'Outcomes count brochures printed', 'Outputs are long-term impact only', 'They are identical'], 0],
          [1, 'medium', 'technical', 'What is a "Theory of Change"?', ['A payroll spreadsheet', 'An explicit causal map linking program activities to short-, medium-, and long-term outcomes and underlying assumptions', 'A donation receipt', 'An architectural blueprint'], 1],
          [0, 'medium', 'hr', 'How do NGOs build lasting sustainability so community benefits continue after grant funding ends?', ['Create full dependency on external staff', 'Build local leadership capacity, community ownership, and diversified local partnerships from Day 1', 'Keep records secret', 'Withdraw abruptly without notice'], 1],
          [1, 'hard', 'technical', 'Why is collecting baseline data before launching an intervention necessary for evaluation?', ['It increases printing cost', 'Without baseline benchmarks, evaluators cannot rigorously measure how much change occurred due to the program', 'It replaces endline feedback', 'Donors ignore baselines'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Give a concrete example of Inputs, Activities, Outputs, and Outcomes for a youth digital literacy initiative.', 'Inputs: trainers, laptops, curriculum. Activities: 12-week coding workshops. Outputs: 120 students trained. Outcomes: 75% pass assessment and gain internship/job readiness.'],
          [0, 'medium', 'hr', 'How do you build trust in a skeptical neighborhood where past external projects failed to deliver?', 'Show up consistently, listen more than you speak, partner with respected local leaders, make realistic transparent commitments, and deliver small visible wins reliably.'],
          [1, 'hard', 'technical', 'How can an organization evaluate program equity rather than looking only at aggregate averages?', 'Disaggregate outcome data by gender, age, income tier, disability, and neighborhood to verify marginalized groups are reached and benefiting equitably.'],
        ],
      },
    ],
  },
  {
    streamName: 'Environmental Science',
    subjects: [
      {
        name: 'Ecology, Pollution & Impact Assessment',
        description: 'EIA stages, BOD/COD water quality, air quality indices, and biodiversity.',
        topics: ['Environmental Impact Assessment (EIA)', 'Water, Air & Ecosystem Health'],
        mcqs: [
          [0, 'easy', 'technical', 'What is the primary goal of an Environmental Impact Assessment (EIA) before approving major infrastructure?', ['Fast-tracking concrete pouring', 'Predicting, evaluating, and mitigating significant ecological and social impacts prior to project decisions', 'Calculating stock dividends', 'Replacing safety helmets'], 1],
          [1, 'easy', 'technical', 'What does high Biochemical Oxygen Demand (BOD) in a river indicate?', ['Ultra-pure drinking water', 'Heavy organic pollution consuming dissolved oxygen via microbial decomposition, threatening aquatic life', 'High mineral hardness only', 'Zero bacteria'], 1],
          [1, 'medium', 'technical', 'Why is PM2.5 particulate matter considered more hazardous to human health than PM10?', ['PM2.5 is heavier and stays on shoes', 'Fine PM2.5 particles penetrate deep into lung alveoli and enter the bloodstream', 'PM2.5 is visible like gravel', 'PM10 cannot be inhaled'], 1],
          [0, 'medium', 'technical', 'Which EIA phase identifies who is affected and which environmental issues require detailed study?', ['Scoping and Screening', 'Post-closure demolition', 'Tax auditing', 'Logo selection'], 0],
          [1, 'hard', 'technical', 'How does eutrophication degrade freshwater lakes?', ['Excess nitrogen/phosphorus runoff triggers algal blooms whose decomposition depletes dissolved oxygen (hypoxia)', 'Excess oxygen freezes fish', 'Acid rain removes algae instantly', 'Saltwater evaporates'], 0],
        ],
        texts: [
          [0, 'easy', 'technical', 'Walk through the core stages of an Environmental Impact Assessment (EIA).', 'Screening, Scoping, Baseline Data Collection, Impact Prediction & Evaluation, Mitigation Planning (EMP), Public Consultation, Decision Review, and Post-Project Monitoring.'],
          [1, 'medium', 'technical', 'Compare BOD and COD in wastewater characterization.', 'BOD measures oxygen consumed by microorganisms biodegrading organic matter over 5 days. COD chemically oxidizes both biodegradable and non-biodegradable organic compounds rapidly within hours, so COD >= BOD.'],
          [1, 'hard', 'technical', 'Explain the Mitigation Hierarchy in environmental management.', 'Prioritize Avoid impacts first (site/design changes), Minimize unavoidable impacts, Restore/rehabilitate affected habitats on-site, and Offset residual impacts only as a last resort.'],
        ],
      },
      {
        name: 'Climate Policy & Waste Management',
        description: 'Scope 1/2/3 emissions, circular economy, ESG reporting, and solid waste hierarchy.',
        topics: ['Carbon Accounting & Climate Policy', 'Circular Economy & Waste Management'],
        mcqs: [
          [0, 'easy', 'technical', 'Under the GHG Protocol, which emissions category covers indirect emissions from purchased electricity?', ['Scope 1', 'Scope 2', 'Scope 3', 'Scope 4'], 1],
          [0, 'medium', 'technical', 'What distinguishes Climate Change Mitigation from Adaptation?', ['Mitigation reduces/captures GHG emissions to slow warming; adaptation adjusts infrastructure and systems to cope with climate impacts', 'Adaptation eliminates coal', 'Mitigation builds seawalls only', 'They are identical'], 0],
          [1, 'easy', 'technical', 'In the Solid Waste Management Hierarchy, which option sits at the very top as most preferred?', ['Sanitary Landfilling', 'Incineration', 'Source Reduction / Prevention', 'Open Dumping'], 2],
          [1, 'medium', 'technical', 'What is Extended Producer Responsibility (EPR)?', ['Consumers paying triple waste fees', 'Holding manufacturers accountable for the end-of-life collection, recycling, or safe disposal of their products and packaging', 'Shipping waste abroad', 'Banning glass bottles'], 1],
          [0, 'hard', 'technical', 'Why is Scope 3 accounting often the largest and hardest part of a corporate carbon footprint?', ['It measures server CPU temperature', 'It spans upstream and downstream value-chain emissions (suppliers, logistics, product use, end-of-life) outside direct company control', 'It only counts company cars', 'It equals zero'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain Scope 1, Scope 2, and Scope 3 greenhouse gas emissions with examples.', 'Scope 1: direct emissions from owned boilers/vehicles. Scope 2: indirect emissions from purchased electricity/heat. Scope 3: value-chain emissions from purchased goods, business travel, freight, and product use.'],
          [1, 'medium', 'technical', 'How does a Circular Economy differ from a linear "take-make-dispose" model?', 'A circular economy designs out waste and pollution, extends product life via repair/remanufacturing/reuse, recovers biological/technical materials safely, and regenerates natural systems.'],
          [1, 'hard', 'technical', 'What practical steps make municipal solid waste segregation successful at the city level?', 'Mandatory source separation (wet/dry/hazardous), reliable color-coded collection logistics, composting/biogas plants for organics, formal integration of waste workers, and sustained public awareness.'],
        ],
      },
    ],
  },
  {
    streamName: 'Public Administration',
    subjects: [
      {
        name: 'Governance Frameworks & Policy Execution',
        description: 'Bureaucratic accountability, e-Governance, decentralization, and policy evaluation.',
        topics: ['Administrative Institutions & Accountability', 'Policy Implementation & Delivery'],
        mcqs: [
          [0, 'easy', 'technical', 'Which feature characterizes Max Weber’s classical model of bureaucracy?', ['Informal family favoritism', 'Clear hierarchy, division of labor, written rules, and merit-based selection', 'Zero documentation', 'Random appointments'], 1],
          [0, 'medium', 'technical', 'What does "Social Audit" empower citizens to do in public welfare programs?', ['Edit private bank passwords', 'Inspect official expenditure records against physical ground-level work to verify transparency and quality', 'Set central bank rates', 'Appoint judges'], 1],
          [1, 'easy', 'technical', 'Why is "last-mile delivery" often the hardest gap in public policy?', ['Laws never have titles', 'Well-designed policies can falter due to weak local staffing, complex paperwork, or poor citizen awareness at the grassroots', 'Budgets cannot be printed', 'Departments have too many buildings'], 1],
          [0, 'medium', 'technical', 'What distinguishes Citizen Charters in public service delivery?', ['Secret memos', 'Public commitments outlining service standards, timelines, and grievance redressal mechanisms citizens can expect', 'Election manifestos', 'Tax penalties'], 1],
          [1, 'hard', 'technical', 'What is the "implementation gap" in public administration?', ['Distance between office buildings', 'Divergence between legislative policy intent and actual outcomes experienced on the ground', 'Budget surplus', 'Digitizing archives'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the concepts of Transparency, Accountability, and Responsiveness in Good Governance.', 'Transparency ensures accessible public information; Accountability holds officials answerable for decisions and funds; Responsiveness ensures institutions serve citizens promptly and equitably.'],
          [1, 'medium', 'technical', 'How do New Public Management (NPM) principles reshape traditional bureaucratic workflows?', 'NPM borrows outcome orientation, measurable performance indicators, citizen-as-service-user focus, and selective public-private partnerships while requiring careful safeguards for public equity.'],
          [1, 'hard', 'technical', 'Why do pilot testing and feedback loops strengthen large-scale public policy rollouts?', 'Small pilots expose operational bottlenecks, unintended incentives, and administrative friction before nationwide scaling commits irreversible budgets.'],
        ],
      },
      {
        name: 'Public Budgeting & Administrative Ethics',
        description: 'Zero-based/outcome budgeting, procurement integrity, and ethical dilemma resolution.',
        topics: ['Public Finance & Budgeting', 'Civic Ethics & Conflict Resolution'],
        mcqs: [
          [0, 'easy', 'technical', 'What does Outcome-Based Budgeting emphasize compared to traditional line-item budgeting?', ['Counting only paper clips bought', 'Linking public fund allocations directly to measurable citizen outcomes and deliverables', 'Copying last year’s numbers blindly', 'Eliminating audits'], 1],
          [0, 'medium', 'technical', 'How does Zero-Based Budgeting (ZBB) work?', ['Budgets are always zero', 'Every department must justify every expense from scratch each cycle rather than incrementing prior budgets', 'Taxes drop to zero', 'Capital projects are banned'], 1],
          [1, 'easy', 'hr', 'What is the primary ethical duty of a public administrator when personal interests collide with public duty?', ['Prioritize personal family gain', 'Recuse oneself, disclose the conflict transparently, and uphold impartial public interest', 'Hide records', 'Delay decisions until retirement'], 1],
          [1, 'medium', 'hr', 'Why is emotional intelligence valuable for district and municipal administrators?', ['It replaces statutory laws', 'It helps leaders listen calmly during public crises, de-escalate protests, and coordinate diverse departments empathetically', 'It speeds spreadsheets', 'It avoids field visits'], 1],
          [0, 'hard', 'technical', 'What risk does excessive "march rush" (spending remaining funds hastily in the final month of a fiscal year) create?', ['Improved audit scores', 'Wasteful or low-quality procurement undertaken simply to avoid budget lapse', 'Lower inflation', 'Faster infrastructure maintenance'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Compare Incremental Budgeting and Outcome/Performance Budgeting in public administration.', 'Incremental budgeting adjusts prior-year line items by small percentages, preserving inertia. Performance/Outcome budgeting ties appropriations to clear service targets and impact metrics.'],
          [1, 'medium', 'hr', 'How would you restore public trust if a local municipal service faced repeated complaints of slow grievance handling?', 'Publish transparent SLA timelines, introduce tracked single-window ticketing, audit bottleneck departments, hold open citizen hearings, and report resolution metrics publicly.'],
          [1, 'medium', 'hr', 'Differentiate between Empathy and Sympathy in public service leadership.', 'Sympathy feels pity from a distance; Empathy understands citizens’ lived struggles accurately and motivates fair, practical institutional solutions without sacrificing impartiality.'],
        ],
      },
    ],
  },
  {
    streamName: 'Foreign Languages & Linguistics',
    subjects: [
      {
        name: 'Applied Linguistics & Language Structure',
        description: 'Phonetics, morphology, syntax, semantics, and pragmatics in communication.',
        topics: ['Phonetics, Morphology & Syntax', 'Semantics & Pragmatics'],
        mcqs: [
          [0, 'easy', 'technical', 'Which branch of linguistics studies the smallest meaningful units of language (morphemes)?', ['Phonology', 'Morphology', 'Pragmatics', 'Orthography'], 1],
          [0, 'medium', 'technical', 'How do Phonetics and Phonology differ?', ['Phonetics studies physical speech sounds; phonology studies abstract sound systems and patterns within a specific language', 'Phonology studies handwriting', 'Phonetics studies grammar rules', 'They are identical'], 0],
          [1, 'easy', 'technical', 'Which subfield examines how context and speaker intention shape meaning beyond literal words?', ['Syntax', 'Pragmatics', 'Lexicography', 'Etymology'], 1],
          [0, 'medium', 'technical', 'What is a "minimal pair" in phonology (e.g., "bat" vs. "pat")?', ['Two identical spellings', 'Two words differing by only a single phoneme in the same position that change meaning', 'Two synonymous adjectives', 'Silent letters'], 1],
          [1, 'hard', 'technical', 'What does "code-switching" describe in multilingual speech communities?', ['Writing JavaScript compilers', 'Alternating between two or more languages or varieties smoothly within a conversation or sentence', 'Forgetting native vocabulary', 'Speaking only formal prose'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between Descriptive Grammar and Prescriptive Grammar.', 'Descriptive grammar objectively documents how speakers actually use a language in real contexts. Prescriptive grammar sets normative rules about how institutions believe a language "should" be spoken or written.'],
          [1, 'medium', 'technical', 'Give an example illustrating the difference between Semantics (literal meaning) and Pragmatics (contextual meaning).', 'Saying "Can you pass the salt?" literally asks about physical ability (semantics), whereas pragmatically in dining context it functions as a polite request.'],
          [0, 'hard', 'technical', 'Why do adult second-language learners often transfer native-language phonological or syntactic patterns (L1 interference)?', 'Established articulatory habits and syntactic mappings from L1 subconsciously filter perception and production of unfamiliar L2 phonemes and word orders until explicit practice reshapes them.'],
        ],
      },
      {
        name: 'Translation, Localization & Cross-Cultural Communication',
        description: 'Idiomatic equivalence, localization vs translation, register, and QA.',
        topics: ['Translation & Localization Craft', 'Cross-Cultural Register & Ethics'],
        mcqs: [
          [0, 'easy', 'technical', 'How does Software/Content Localization (L10n) go beyond literal word-for-word translation?', ['It deletes punctuation', 'It adapts cultural idioms, date/currency formats, UI layouts, and tone for a target locale', 'It translates only nouns', 'It uses machine output unedited'], 1],
          [0, 'medium', 'technical', 'Why is word-for-word literal translation frequently unsuitable for idioms and proverbs?', ['Idioms convey figurative cultural meaning that loses sense or sounds unnatural when translated literally', 'Idioms have no verbs', 'Dictionaries ban idioms', 'Proverbs are always copyrighted'], 0],
          [1, 'easy', 'technical', 'What does "Register" refer to in sociolinguistics and translation?', ['Cash drawer count', 'Level of formality, tone, and vocabulary appropriate to audience and social context', 'Alphabet length', 'Audio volume'], 1],
          [0, 'medium', 'technical', 'In professional translation workflows, what is a "Glossary / Termbase" used for?', ['Storing personal emails', 'Maintaining consistent approved translations of domain and brand terminology across projects', 'Increasing word fees', 'Checking battery life'], 1],
          [1, 'hard', 'hr', 'How should an interpreter handle an unfamiliar technical idiom spoken rapidly during a live client meeting?', ['Invent a plausible guess silently', 'Politely request brief clarification from the speaker so accuracy and meaning are never compromised', 'Skip the entire sentence', 'Summarize randomly'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain Dynamic Equivalence vs. Formal Equivalence in translation.', 'Formal equivalence preserves source-language wording and structure closely. Dynamic (functional) equivalence prioritizes evoking the same natural meaning and emotional impact in target-language readers.'],
          [0, 'medium', 'technical', 'What challenges arise when localizing web applications for right-to-left (RTL) languages like Arabic or Hebrew?', 'Mirroring navigation/layout direction, handling bidirectional text mixing RTL prose with LTR numbers/URLs, adjusting icons with directional meaning, and accommodating text expansion.'],
          [1, 'medium', 'hr', 'Describe a situation where sensitivity to cultural communication norms prevented a misunderstanding.', 'Explain how differences in directness, honorifics, or non-verbal expectations risked misinterpretation, and how adapting tone and clarifying politely preserved mutual respect.'],
        ],
      },
    ],
  },
];

module.exports = CURRICULUM_PART_4;
