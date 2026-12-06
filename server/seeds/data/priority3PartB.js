/**
 * Priority 3 – Part B (Option A Minimum-Coverage: 10 streams x 2 subjects x [+3 MCQ, +5 Text] = 160 Qs)
 * Streams 11–20: Pharmacy, Nursing, Biotechnology & Life Sciences, Science & Research,
 * Education & Teaching, Design & Fashion, Media, Journalism & Communication,
 * Hotel Management & Hospitality, Agriculture & Allied Sciences, Aviation & Tourism.
 */

module.exports = [
  {
    streamName: 'Pharmacy',
    subjects: [
      {
        name: 'Pharmacology & Clinical Pharmacokinetics',
        mcqs: [
          ['Pharmacokinetics (ADME)', 'easy', 'technical', 'Which pharmacokinetic parameter measures the time required for plasma drug concentration to decrease by 50%?', ['Half-life (t1/2)', 'Therapeutic Index', 'Bioavailability (F)', 'Volume of Distribution'], 0],
          ['Pharmacodynamics & Drug Safety', 'medium', 'technical', 'What defines a "Narrow Therapeutic Index" (NTI) drug such as warfarin or digoxin?', ['It needs no prescription', '100% oral bioavailability', 'Zero hepatic metabolism', 'Small differences between minimum effective and toxic plasma concentrations demand strict monitoring'], 3],
          ['Pharmacokinetics (ADME)', 'hard', 'technical', 'Why do oral drugs undergo "First-Pass Metabolism" before reaching systemic circulation?', ['Kidneys excrete oral doses pre-absorption', 'Pills dissolve inside bronchi', 'Portal venous blood carries absorbed drug directly through liver CYP enzymes before entering general circulation', 'Stomach acid turns tablets into salts'], 2],
        ],
        texts: [
          ['Pharmacokinetics (ADME)', 'easy', 'technical', 'Explain why intravenous (IV) bioavailability is 100% while oral (PO) bioavailability can be much lower.', 'IV injects directly into systemic circulation bypassing GI absorption limits and hepatic first-pass clearance, whereas oral tablets face incomplete dissolution, gut-wall efflux (P-gp), and hepatic first-pass extraction.'],
          ['Pharmacodynamics & Drug Safety', 'medium', 'technical', 'Compare Competitive Antagonists and Non-Competitive Antagonists using concentration-response curves.', 'Competitive antagonists bind reversibly at the same active receptor site as the agonist, shifting EC50 right without reducing Emax if high agonist doses overcome block. Non-competitive blockers bind allosterically or irreversibly, dropping maximal Emax cleanly.'],
          ['Pharmacokinetics (ADME)', 'medium', 'technical', 'Explain Loading Dose vs Maintenance Dose when initiating antibiotics or antiarrhythmics rapidly.', 'A larger initial Loading Dose fills the Volume of Distribution to reach target therapeutic plasma concentrations immediately (governed by Vd × target C), while Maintenance Doses replace ongoing clearance losses at steady intervals.'],
          ['Pharmacodynamics & Drug Safety', 'hard', 'technical', 'How do CYP450 enzyme inhibitors vs inducers cause clinically significant drug-drug interactions?', 'CYP inhibitors (e.g., clarithromycin, ketoconazole) block metabolism of co-administered substrates, spiking toxicity; CYP inducers (e.g., rifampin, carbamazepine) accelerate enzyme expression over days, risking sub-therapeutic treatment failure.'],
          ['Pharmacodynamics & Drug Safety', 'easy', 'hr', 'How should a pharmacist counsel an elderly patient managing six daily medications to ensure safe adherence?', 'Use plain spoken language plus teach-back verification, organize clear morning/evening dosing charts or pillboxes, highlight red-flag adverse symptoms explicitly, and screen OTC/herbal supplements for hidden interactions.'],
        ],
      },
      {
        name: 'Pharmaceutics & Regulatory Quality',
        mcqs: [
          ['Dosage Forms & Formulation', 'easy', 'technical', 'Why are enteric-coated tablets formulated to resist dissolution in gastric fluid?', ['Double manufacturing cost', 'Protect acid-labile drugs or prevent gastric mucosa irritation until reaching higher intestinal pH', 'Increase bitterness', 'Turn capsules liquid inside mouths'], 1],
          ['GMP & Dispensing Verification', 'medium', 'technical', 'In cGMP pharmaceutical documentation under ALCOA+ principles, what does "Contemporaneous" mean?', ['Recording analytical/batch measurements immediately as each step occurs rather than backdating later', 'Estimating logs weekly from memory', 'Deleting failed test runs', 'Printing blanks ahead of time'], 0],
          ['Dosage Forms & Formulation', 'hard', 'technical', 'Which test evaluates uniformity and rate at which an active pharmaceutical ingredient releases into solution under standardized agitation?', ['Disintegration only', 'Polarimetry', 'Friability Test', 'USP Dissolution Testing'], 3],
        ],
        texts: [
          ['Dosage Forms & Formulation', 'easy', 'technical', 'Compare Immediate-Release and Extended-Release (Sustained-Release) tablet matrices and warn why ER tablets must usually never be crushed.', 'Immediate release dumps the full dose fast causing peaks/troughs. Extended release meters drug slowly via polymer matrices/coatings; crushing destroys rate control, causing dangerous acute "dose dumping" toxicity.'],
          ['GMP & Dispensing Verification', 'medium', 'technical', 'Distinguish between Quality Control (QC) lab testing and Quality Assurance (QA) systems in pharma GMP.', 'QC samples and tests raw materials, in-process specs, and finished batches against limits. QA builds end-to-end preventative quality systems—SOPs, batch record audits, CAPA deviations, and training—so quality is built in rather than only tested post-production.'],
          ['Dosage Forms & Formulation', 'medium', 'technical', 'Explain Accelerated Stability Testing (ICH guidelines) and how it supports shelf-life expiry assignment.', 'Exposing packaged batches to elevated temperature and humidity (e.g., 40°C / 75% RH) accelerates chemical degradation and physical shifts under Arrhenius kinetics, catching potency loss or impurity growth early alongside real-time studies.'],
          ['GMP & Dispensing Verification', 'hard', 'technical', 'Outline a CAPA (Corrective and Preventive Action) workflow following an Out-Of-Specification (OOS) batch assay result.', 'Quarantine batch immediately, check Phase I lab error cleanly before invalidating data, expand Phase II manufacturing root-cause investigation, evaluate impact on sibling lots, and implement systemic CAPA preventing recurrence before QA release/rejection.'],
          ['GMP & Dispensing Verification', 'medium', 'hr', 'During a busy shift, you notice a Look-Alike Sound-Alike (LASA) prescribing error risk on a pediatric prescription. What do you do?', 'Pause dispensing immediately, verify weight-based mg/kg dosing and clinical intent politely with the prescriber, document the intervention clearly, and place Tall-Man lettering / bin-separation alerts to protect future shifts.'],
        ],
      },
    ],
  },
  {
    streamName: 'Nursing',
    subjects: [
      {
        name: 'Clinical Nursing & Patient Safety',
        mcqs: [
          ['Medication & Infection Safety', 'easy', 'technical', 'Before administering any scheduled high-alert medication, which verification set represents standard nursing "Rights"?', ['Patient age only', 'Right price and ward number only', 'Right patient (two identifiers), medication, dose, route, time, and documentation', 'Doctor’s initials only'], 2],
          ['Nursing Process & Clinical Care', 'medium', 'technical', 'In the ADPIE Nursing Process, which phase occurs immediately BEFORE implementing clinical interventions?', ['Evaluation', 'Planning measurable patient-centered goals and intervention priorities', 'Discharge billing', 'Shift handover'], 1],
          ['Medication & Infection Safety', 'hard', 'technical', 'For a hospitalized patient diagnosed with Clostridioides difficile (C. diff) diarrhea, which infection precautions are mandatory?', ['Contact precautions (gown/gloves) + soap-and-water handwashing (alcohol fails to kill spores)', 'Airborne negative pressure N95 only', 'No isolation needed', 'Standard gloves + alcohol rub only'], 0],
        ],
        texts: [
          ['Nursing Process & Clinical Care', 'easy', 'technical', 'Walk through the five steps of the ADPIE Nursing Process on a post-operative patient.', 'Assessment (vitals, pain, wound drainage), Diagnosis (nursing priority e.g., acute pain/infection risk), Planning (measurable goals), Implementation (analgesia, mobilization, aseptic dressing), and Evaluation (recheck response and adjust plan).'],
          ['Medication & Infection Safety', 'medium', 'technical', 'Explain SBAR structured clinical communication during an urgent patient deterioration call to an on-call physician.', 'Situation (patient identity + urgent status), Background (diagnosis, allergies, current meds/baseline), Assessment (current vitals, exam change, clinical concern), and Recommendation (specific action requested e.g., immediate bedside review or labs).'],
          ['Nursing Process & Clinical Care', 'medium', 'technical', 'Outline core bedside interventions preventing Pressure Injuries (decubitus ulcers) in immobile ICU patients.', 'Systematic skin risk assessment (Braden scale), strict 2-hour repositioning schedules off bony prominences, moisture/incontinence skin protection, pressure-redistributing mattresses, and adequate protein/hydration nutrition.'],
          ['Medication & Infection Safety', 'hard', 'technical', 'What steps must a nurse complete before and during the first 15 minutes of a packed Red Blood Cell (RBC) transfusion?', 'Verify written order, informed consent, ABO/Rh compatibility + two-nurse bedside ID verification, obtain baseline vitals, infuse slowly for the initial 15 minutes monitoring closely for acute hemolytic/febrile/allergic reaction signs, and pause + keep vein open with saline if reaction occurs.'],
          ['Nursing Process & Clinical Care', 'medium', 'hr', 'How do you advocate assertively yet respectfully if an exhausted resident dismisses early subtle vital-sign changes you see at bedside?', 'Present objective vital trends calmly using SBAR ("HR climbed 82 to 118, urine output dropped"), state explicitly why you are concerned for patient safety, and follow clinical escalation protocols promptly if unaddressed.'],
        ],
      },
      {
        name: 'Critical Care & Patient Communication',
        mcqs: [
          ['Fluid Balance & Monitoring', 'easy', 'technical', 'In adult critical care monitoring, minimum acceptable hourly urine output indicating adequate renal perfusion is roughly:', ['10 mL/day', '5 mL/hr', '150 mL/hr', '0.5 mL/kg/hr (at least ~30 mL/hr)'], 3],
          ['Therapeutic Communication', 'medium', 'technical', 'Which therapeutic communication technique helps anxious patients clarify distress without shutting them down?', ['Offering false reassurance ("Everything will be fine")', 'Changing the subject quickly', 'Open-ended reflection and active silence inviting them to express specific fears', 'Asking rapid "Why didn’t you..." questions'], 2],
          ['Fluid Balance & Monitoring', 'hard', 'technical', 'Which electrolyte disturbance causes peaked T-waves and widened QRS complexes risking fatal cardiac arrest?', ['Hypomagnesemia only', 'Severe Hyperkalemia', 'Low Zinc', 'Mild Hyponatremia'], 1],
        ],
        texts: [
          ['Fluid Balance & Monitoring', 'easy', 'technical', 'Distinguish between Isotonic, Hypotonic, and Hypertonic IV crystalloid fluids and main clinical cautions.', 'Isotonic fluids (0.9% NaCl, Lactated Ringer’s) expand intravascular volume without major cellular fluid shifts. Hypotonic hydrates intracellular compartments (risk cerebral edema in head trauma). Hypertonic draws cellular fluid out (used cautiously for severe symptomatic hyponatremia/ICP).'],
          ['Fluid Balance & Monitoring', 'medium', 'technical', 'Describe early warning indicators of Sepsis and the "Sepsis Hour-1 Bundle" clinical priorities.', 'Watch fever/hypothermia, tachycardia, tachypnea, hypotension/lactate rise, and altered mentation. Prioritize drawing blood cultures first cleanly, rapid broad-spectrum IV antibiotics, serum lactate, and weight-based isotonic crystalloid resuscitation within hour one.'],
          ['Therapeutic Communication', 'medium', 'technical', 'Explain "Teach-Back" discharge education and why it lowers hospital readmissions.', 'Rather than asking "Do you understand?", nurses ask patients/caregivers to explain medicine schedules, red-flag symptoms, and wound care in their own words—catching literacy or confusion gaps safely before discharge.'],
          ['Fluid Balance & Monitoring', 'hard', 'technical', 'How do nurses detect and respond to suspected Opioid-Induced Respiratory Depression vs normal post-op sedation?', 'Track respiratory rate, sedation scale scores before/after doses, and capnography/SpO2 trends closely; if respiratory rate drops <8–10 or patient becomes unarousable, stimulate immediately, support airway/oxygen, halt opioids, notify team, and administer titrated Naloxone per protocol.'],
          ['Therapeutic Communication', 'easy', 'hr', 'How do you remain composed and supportive when a distressed family member directs anger toward nursing staff during an ICU crisis?', 'Recognize their anger stems from fear and helplessness rather than personal malice, listen calmly without interrupting or arguing, validate their concern for their loved one, explain current care updates transparently, and bring charge nurse/social support if helpful.'],
        ],
      },
    ],
  },
  {
    streamName: 'Biotechnology & Life Sciences',
    subjects: [
      {
        name: 'Molecular Biology & Genetics',
        mcqs: [
          ['DNA Replication & Gene Expression', 'easy', 'technical', 'During eukaryotic transcription, which enzyme synthesizes mRNA from a DNA template?', ['RNA Polymerase II', 'Helicase only', 'DNA Ligase', 'Reverse Transcriptase'], 0],
          ['PCR, Cloning & Gene Editing', 'medium', 'technical', 'What are the three thermal cycling steps repeated inside a standard PCR amplification reaction?', ['Ligation, Digestion, Sequencing', 'Centrifugation, Freezing, Staining', 'Western Blot, ELISA, FACS', 'Denaturation (~95°C), Primer Annealing (~55–65°C), Extension (~72°C)'], 3],
          ['PCR, Cloning & Gene Editing', 'hard', 'technical', 'In CRISPR-Cas9 genome editing, what essential DNA motif must sit next to the target sequence for Cas9 binding and cleavage?', ['TATA box', 'Shine-Dalgarno site', 'PAM (Protospacer Adjacent Motif, e.g., NGG for SpCas9)', 'Poly-A tail'], 2],
        ],
        texts: [
          ['DNA Replication & Gene Expression', 'easy', 'technical', 'Explain Leading Strand vs Lagging Strand synthesis during semiconservative DNA replication.', 'Because DNA polymerases extend strictly 5\' to 3\', the leading strand elongates continuously toward the replication fork, whereas the antiparallel lagging strand synthesizes discontinuously backward in Okazaki fragments later joined by DNA ligase.'],
          ['PCR, Cloning & Gene Editing', 'medium', 'technical', 'Compare Quantitative PCR (qPCR / RT-qPCR) with endpoint PCR + Agarose Gel Electrophoresis.', 'Endpoint PCR measures amplicon presence only at cycle saturation qualitatively. qPCR monitors fluorescence cycle-by-cycle during exponential phase (Ct values) to quantify starting template copy numbers accurately across wide dynamic ranges.'],
          ['DNA Replication & Gene Expression', 'medium', 'technical', 'Compare Sanger Sequencing and Next-Generation Sequencing (NGS) across throughput, read length, and applications.', 'Sanger yields long clean single reads (~700–900 bp) ideal for validating plasmid clones/single amplicons. NGS runs millions/billions of massively parallel reads cheaply, empowering whole-genome, RNA-Seq transcriptomics, and metagenomics.'],
          ['PCR, Cloning & Gene Editing', 'hard', 'technical', 'Contrast NHEJ (Non-Homologous End Joining) and HDR (Homology-Directed Repair) pathways after a CRISPR double-strand break.', 'NHEJ ligates broken ends rapidly across cell phases, introducing random small indels ideal for gene knockouts. HDR uses a supplied homologous repair template cleanly in S/G2 phases to achieve precise base edits or knock-ins at lower efficiency.'],
          ['PCR, Cloning & Gene Editing', 'easy', 'hr', 'When cloning experiments fail repeatedly for two weeks in a lab team, how do you diagnose systematically and update your PI?', 'Isolate controls one step at a time (primer check, polymerase positive control, competent cell efficiency, gel insert/vector ratios), log every tested plate/gel clearly, and summarize ruling-out results + targeted next troubleshooting plan concisely to the PI.'],
        ],
      },
      {
        name: 'Microbiology & Bioprocess Engineering',
        mcqs: [
          ['Microbial Growth & Sterilization', 'easy', 'technical', 'During which phase of the bacterial batch growth curve do cells divide at their maximum constant exponential rate?', ['Death Phase', 'Log (Exponential) Phase', 'Lag Phase', 'Stationary Phase'], 1],
          ['Upstream & Downstream Bioprocessing', 'medium', 'technical', 'Why are CHO (Chinese Hamster Ovary) mammalian cells preferred over E. coli for expressing complex human monoclonal antibodies?', ['Mammalian cells perform proper folding, disulfide assembly, and human-like post-translational glycosylation', 'E. coli never grow in bioreactors', 'CHO grows in 2 minutes', 'Mammalian media needs zero sterility'], 0],
          ['Upstream & Downstream Bioprocessing', 'hard', 'technical', 'In recombinant protein purification, why is Affinity Chromatography (e.g., Protein A or Ni-NTA) typically used first as the "Capture" step?', ['Replaces all filtration', 'Operates without buffers', 'Lowest selectivity possible', 'High binding specificity concentrates target protein cleanly in one pass from crude clarified harvest'], 3],
        ],
        texts: [
          ['Microbial Growth & Sterilization', 'easy', 'technical', 'Compare Moist Heat Autoclaving (121°C steam) and 0.22 micron Membrane Sterile Filtration for bioprocess materials.', 'Autoclaving destroys vegetative cells and hardy spores reliably on glassware/stable media under pressurized steam. Heat-labile proteins, vitamins, and antibiotics must instead pass through validated 0.22 µm sterile filters.'],
          ['Upstream & Downstream Bioprocessing', 'medium', 'technical', 'Compare Batch, Fed-Batch, and Perfusion bioreactor modes in industrial biotechnology.', 'Batch loads all nutrients upfront (simple, risk of substrate inhibition). Fed-batch meters concentrated feed slowly to control overflow metabolism and maximize titer. Perfusion continuously harvests product while retaining cells inside for high volumetric productivity.'],
          ['Upstream & Downstream Bioprocessing', 'medium', 'technical', 'Explain Oxygen Transfer Rate (OTR) and kLa importance when scaling up aerobic bioreactors from 2 L benchtop to 2,000 L production.', 'Oxygen has low solubility in aqueous broth; maintaining dissolved oxygen without damaging shear-sensitive cells requires matching kLa (impeller geometry, tip speed, sparging) carefully during scale-up rather than keeping RPM identical.'],
          ['Microbial Growth & Sterilization', 'hard', 'technical', 'Explain Endotoxin (LPS) contamination risk in E. coli-derived therapeutics and how it is detected and removed.', 'Gram-negative E. coli shed lipopolysaccharide endotoxins causing dangerous pyrogenic fever/shock even in tiny ng/mL traces; monitor via LAL (Limulus Amebocyte Lysate) or recombinant Factor C assays and clear via anion-exchange/affinity polishing.'],
          ['Upstream & Downstream Bioprocessing', 'medium', 'hr', 'How do you handle discovering suspected contamination in a shared bioprocess incubator or master seed stock?', 'Quarantine potentially affected flasks immediately without hiding the error, alert the lab manager/affected peers transparently, run aseptic checks/decontamination per SOPs, and trace root cause cleanly (pipette/filter/hood technique).'],
        ],
      },
    ],
  },
  {
    streamName: 'Science & Research',
    subjects: [
      {
        name: 'Research Methodology & Experimental Design',
        mcqs: [
          ['Experimental Controls & Variables', 'easy', 'technical', 'In a randomized controlled experiment, what is the Independent Variable?', ['Random sampling noise', 'The outcome measured post-intervention', 'The factor deliberately manipulated or assigned by the researcher across groups', 'Unwanted lab room temperature drift'], 2],
          ['Data Integrity & Publication Ethics', 'medium', 'technical', 'Which questionable practice selects or removes data points AFTER inspecting p-values until results cross p < 0.05?', ['Double-blinding', 'p-Hacking / Selective Reporting', 'Power Analysis', 'Replication'], 1],
          ['Experimental Controls & Variables', 'hard', 'technical', 'Why do clinical trials employ Double-Blind Randomized designs whenever feasible?', ['Eliminates selection bias via randomization and prevents placebo/observer bias from participants and evaluators knowing group assignments', 'Reduces sample size to 3', 'Avoids ethics approval', 'Speeds up spreadsheet typing'], 0],
        ],
        texts: [
          ['Experimental Controls & Variables', 'easy', 'technical', 'Explain Positive Controls vs Negative Controls in experimental validation.', 'Negative controls lack the active agent/treatment to verify baseline zero signal and detect contamination/background artifacts. Positive controls include a known working reference condition verifying assays can genuinely detect expected effects when present.'],
          ['Data Integrity & Publication Ethics', 'medium', 'technical', 'Explain Pre-Registration of hypotheses and analysis plans and how it prevents HARKing and publication bias.', 'Pre-registering primary hypotheses, sample-size targets, and exclusion criteria upfront before seeing data prevents Hypothesizing After Results are Known (HARKing) and distinguishes confirmatory testing from exploratory analysis transparently.'],
          ['Experimental Controls & Variables', 'medium', 'technical', 'Compare Between-Subjects and Within-Subjects (Repeated Measures) experimental designs.', 'Between-subjects exposes separate independent groups to each condition (zero carryover effects, needs larger sample sizes). Within-subjects tests every participant across all conditions (removes individual baseline variance with higher power, requiring counterbalancing against practice/fatigue).'],
          ['Data Integrity & Publication Ethics', 'hard', 'technical', 'Define Authorship criteria (e.g., ICMJE guidelines) and why "gift authorship" damages research integrity.', 'Earned authorship requires substantial contributions to conception/design or data acquisition/analysis, drafting/revising critically, final approval, and public accountability for work accuracy; honorary gift authorship dilutes accountability and exploits junior researchers.'],
          ['Data Integrity & Publication Ethics', 'easy', 'hr', 'What do you do if a supervisor pressures you to omit an outlier dataset that contradicts your team’s hypothesis?', 'Present objective audit reasons cleanly: explain that unexplained suppression harms reproducibility and future reputation, check whether a pre-specified technical instrument failure justifies documented exclusion, or report both full and sensitivity analyses transparently.'],
        ],
      },
      {
        name: 'Applied Quantitative & Lab Analysis',
        mcqs: [
          ['Calibration & Error Analysis', 'easy', 'technical', 'Which metric distinguishes Accuracy from Precision in laboratory analytical measurements?', ['Reagent expiration date', 'Sample container color', 'Dilution water pH', 'Accuracy measures closeness to true reference value; Precision measures repeatability across replicate measurements'], 3],
          ['Laboratory Safety & QA', 'medium', 'technical', 'In a laboratory Safety Data Sheet (SDS), where do technicians locate required PPE, exposure limits, and chemical spill containment?', ['Shipping Invoice', 'Paperback Manual Preface', 'Safety Data Sheet (SDS) Sections 6–8 (Accidental Release, Handling, Exposure/PPE)', 'Receipt Barcode'], 2],
          ['Calibration & Error Analysis', 'hard', 'technical', 'When fitting a linear Beer-Lambert calibration curve (Absorbance vs Concentration), why must unknown samples NOT be quantified by wild extrapolation far above the highest standard?', ['Water boils at room temp', 'At high concentrations linearity breaks due to stray light, detector saturation, and molecular interactions', 'Zero-blank absorbance turns negative', 'Cuvette glass turns opaque everywhere'], 1],
        ],
        texts: [
          ['Calibration & Error Analysis', 'easy', 'technical', 'Distinguish between Systematic Error (Bias) and Random Error in experimental measurements, and explain how each is reduced.', 'Random error fluctuates symmetrically around mean due to instrument jitter/environmental noise (reduced by increasing replicate averages N). Systematic error shifts all readings consistently in one direction due to miscalibration/blank drift (fixed only via calibration against certified standards and blanks, NOT averaging).'],
          ['Laboratory Safety & QA', 'medium', 'technical', 'Explain Chain of Custody and Sample Labeling discipline in analytical QA laboratories.', 'Unambiguous indelible barcoded labels prevent sample swaps; Chain of Custody logs every transfer, timestamp, storage condition, and analyst signature chronologically so forensic/regulatory/clinical integrity stays legally defensible.'],
          ['Calibration & Error Analysis', 'medium', 'technical', 'Compare Limit of Detection (LOD) and Limit of Quantification (LOQ) in trace analytical assay validation.', 'LOD (commonly ~3.3× noise sigma/slope) is the lowest concentration reliably distinguishable above blank background noise. LOQ (~10× noise) is the lowest concentration quantifiable with acceptable precision and accuracy.'],
          ['Laboratory Safety & QA', 'hard', 'technical', 'Explain Levey-Jennings quality-control charts and Westgard rules in daily instrument calibration monitoring.', 'Running known QC control standards alongside batches plots Z-score trends daily on Levey-Jennings charts; Westgard rules flag sudden random spikes (1_3s) or systematic instrument/reagent calibration drift (2_2s, 10_x) before false sample results release.'],
          ['Laboratory Safety & QA', 'medium', 'hr', 'How do you respond if you discover your pipette calibration drifted, affecting yesterday’s analytical batch?', 'Quarantine yesterday’s unvalidated results promptly rather than hoping nobody notices, notify the lab lead honestly, recalibrate or swap pipettes, re-analyze affected samples cleanly, and add a pre-run check step to the team SOP.'],
        ],
      },
    ],
  },
  {
    streamName: 'Education & Teaching',
    subjects: [
      {
        name: 'Pedagogy & Curriculum Design',
        mcqs: [
          ['Learning Objectives & Bloom’s Taxonomy', 'easy', 'technical', 'In Revised Bloom’s Taxonomy, which cognitive level ranks higher than "Understand" and "Apply"?', ['Analyze / Evaluate / Create', 'List dates', 'Remember', 'Copy verbatim'], 0],
          ['Inclusive & Active Instruction', 'medium', 'technical', 'What defines Universal Design for Learning (UDL) in curriculum planning?', ['One identical 60-minute lecture slide deck only', 'Grading solely on handwriting speed', 'Banning visual aids', 'Designing flexible multiple means of engagement, representation, and student expression upfront so diverse learners succeed'], 3],
          ['Learning Objectives & Bloom’s Taxonomy', 'hard', 'technical', 'What does Backward Design (Wiggins & McTighe) begin with before choosing textbooks or daily classroom activities?', ['Assigning random homework worksheets', 'Setting seating charts', 'Defining desired enduring learning outcomes first, then designing authentic evidence assessments, and finally planning instruction', 'Buying classroom posters'], 2],
        ],
        texts: [
          ['Learning Objectives & Bloom’s Taxonomy', 'easy', 'technical', 'Write and explain how measurable action verbs make Lesson Learning Objectives superior to vague "Students will understand..." statements.', '"Understand" cannot be observed directly; actionable Bloom verbs like "Students will diagnose X, contrast Y, or construct Z under criterion..." align lesson activities and exams directly so mastery is testable.'],
          ['Inclusive & Active Instruction', 'medium', 'technical', 'Explain Instructional Scaffolding (Zone of Proximal Development) with a concrete classroom example.', 'Scaffolding bridges learners from current capability toward independent mastery using temporary supports—worked examples, sentence starters, guided graphic organizers—gradually faded as competence builds.'],
          ['Inclusive & Active Instruction', 'medium', 'technical', 'Compare Passive Lecture Delivery with Active Think-Pair-Share and Retrieval Practice inside a 50-minute class.', 'Long uninterrupted lectures exceed working memory quickly. Breaking every 12–15 minutes for quick low-stakes retrieval prompts or structured Think-Pair-Share forces every learner to articulate reasoning and surfaces misconceptions live.'],
          ['Learning Objectives & Bloom’s Taxonomy', 'hard', 'technical', 'How do you design Differentiated Instruction across mixed-readiness students in one classroom without creating stigma?', 'Offer tiered entry scaffolds and open-ended extension challenges around the SAME core concept, use flexible small-group stations rotated discreetly, and avoid labeling permanent "slow" vs "fast" tracks.'],
          ['Inclusive & Active Instruction', 'easy', 'hr', 'How do you partner respectfully with parents of a struggling student who feel defensive about academic feedback?', 'Open positively citing genuine student strengths observed, share specific neutral work samples rather than personality labels, listen to home context first, and co-create manageable actionable home+school support steps together.'],
        ],
      },
      {
        name: 'Assessment & Classroom Management',
        mcqs: [
          ['Formative & Rubric Assessment', 'easy', 'technical', 'Which quick ungraded classroom check asks students at lesson end for one key takeaway and one lingering confusion?', ['Hall Pass', 'Exit Ticket', 'Annual Standardized Test', 'GPA Transcript'], 1],
          ['Classroom Environment & Feedback', 'medium', 'technical', 'Why do Analytical Rubrics with clear performance descriptors improve grading fairness?', ['Explicit criterion levels reduce subjective halo drift and give students clear targets before submission', 'They hide expectations from students', 'Every criterion uses identical scores', 'They eliminate written comments'], 0],
          ['Formative & Rubric Assessment', 'hard', 'technical', 'If 80% of a class misses Item #4 on a multiple-choice quiz because nearly everyone picked Distractor C, what should a teacher conclude first?', ['Lower grades uniformly', 'Ban multiple choice forever', 'Students refused to study', 'Inspect Item #4 for ambiguous wording, flawed answer key, or a shared conceptual misconception needing re-teaching'], 3],
        ],
        texts: [
          ['Formative & Rubric Assessment', 'easy', 'technical', 'Compare Norm-Referenced Grading (grading on a curve) and Criterion-Referenced Grading against mastery standards.', 'Norm-referenced ranks students relative to peers (so fixed failure rates persist even if everyone masters material). Criterion-referenced evaluates each student transparently against explicit proficiency rubrics.'],
          ['Classroom Environment & Feedback', 'medium', 'technical', 'Compare Wise Feedback / Growth-Oriented Comments versus vague praise ("Good job!") or harsh red marks.', 'Effective feedback stays timely, specific, actionable ("Your thesis is crisp; strengthen Paragraph 2 with primary evidence like X"), and pairs high standards with confidence in the student’s capacity to improve.'],
          ['Classroom Environment & Feedback', 'medium', 'technical', 'Explain Proactive Classroom Routines vs Reactive Punishment in establishing focused learning environments.', 'Co-created clear norms, smooth transition cues, engaging pacing, and predictable restorative check-ins prevent 90% of off-task disruptions calmly before escalating into public power struggles.'],
          ['Formative & Rubric Assessment', 'hard', 'technical', 'How do Item Difficulty Index and Discrimination Index guide faculty when refining exam banks?', 'Difficulty shows percentage answering correctly (too high/low fails to differentiate mastery). Discrimination compares top-quartile vs bottom-quartile exam performers—near-zero or negative values expose tricky/flawed wording needing revision.'],
          ['Classroom Environment & Feedback', 'medium', 'hr', 'During class, a bright student repeatedly interrupts peers and undermines quieter classmates. How do you handle it constructively?', 'Redirect group dialogue calmly in the moment ("Let’s hear Priya’s thought first, then build on it"), then hold a brief private respectful check-in affirming their enthusiasm while coaching active listening as leadership.'],
        ],
      },
    ],
  },
  {
    streamName: 'Design & Fashion',
    subjects: [
      {
        name: 'UI/UX Design & Visual Systems',
        mcqs: [
          ['UX Research & Information Architecture', 'easy', 'technical', 'Which UX research method asks participants to group labeled topics naturally to design intuitive navigation menus?', ['Hex Color Picking', 'A/B Banner Testing', 'Card Sorting', 'Heat-map Eyetracking only'], 2],
          ['Visual Hierarchy & Accessibility', 'medium', 'technical', 'Under WCAG AA accessibility guidelines, what minimum color contrast ratio is required for standard body text?', ['1.5 : 1', '4.5 : 1', '3.0 : 1', '10.0 : 1'], 1],
          ['UX Research & Information Architecture', 'hard', 'technical', 'Why should product designers conduct Generative User Interviews / Observation BEFORE locking high-fidelity Figma screens?', ['Early discovery validates whether the team is solving a real workflow pain rather than polishing the wrong feature cleanly', 'Users prefer wireframes over finished apps', 'Figma cannot prototype clicks', 'High-res screens delete components'], 0],
        ],
        texts: [
          ['UX Research & Information Architecture', 'easy', 'technical', 'Distinguish between Wireframes, Mockups, and Interactive Prototypes across a UX workflow.', 'Wireframes explore structural layout, hierarchy, and content flows cheaply in grayscale. Mockups apply final brand typography, colors, and visual polish. Prototypes link interactive states/transitions to test usability with real users before engineering build.'],
          ['Visual Hierarchy & Accessibility', 'medium', 'technical', 'Explain Design Tokens and Component Libraries in scaling consistent multi-platform design systems.', 'Design tokens store semantic platform-agnostic primitives (surface-primary, text-muted, spacing-md) synced between Figma and CSS/code variables so accessible updates propagate globally across buttons, modals, and themes.'],
          ['UX Research & Information Architecture', 'medium', 'technical', 'How do you design an informative Empty State, Loading Skeleton, and Error State rather than treating only the "happy path"?', 'Empty states guide clear first actions; skeleton loaders stabilize layout and lower perceived wait vs generic spinners; error states state plain causes plus immediate safe retry actions without wiping user inputs.'],
          ['Visual Hierarchy & Accessibility', 'hard', 'technical', 'Apply Fitts’s Law and Hick’s Law to improving conversion and error prevention on a dense enterprise checkout form.', 'Fitts’s Law puts primary Submit actions generously sized near natural focal endpoints while keeping destructive Delete links smaller/separated. Hick’s Law trims clutter, groups optional steps progressively, and pre-fills defaults to cut decision paralysis.'],
          ['Visual Hierarchy & Accessibility', 'medium', 'hr', 'How do you respond constructively in a design critique when stakeholders focus solely on personal color preferences ("Make it pop in bright yellow")?', 'Acknowledge their intent (drawing user attention to the CTA), bring discussion back neutrally to user goals, contrast/WCAG legibility, and brand hierarchy, and offer accessible visual emphasis options like spacing, framing, or tested copy tweaks.'],
        ],
      },
      {
        name: 'Fashion Merchandising & Textile Fundamentals',
        mcqs: [
          ['Textiles & Garment Construction', 'easy', 'technical', 'Which fabric construction interloops yarn stitches smoothly to give natural stretch in T-shirts and athleisure?', ['Felt', 'Plain Woven', 'Twill Denim', 'Knitted Fabric'], 3],
          ['Merchandising & Assortment Planning', 'medium', 'technical', 'In retail apparel merchandising, what does "Sell-Through Rate" measure?', ['Thread tensile strength', 'Machine stitch RPM', 'Percentage of shipped inventory units actually sold over a defined selling period', 'Fabric GSM weight'], 2],
          ['Merchandising & Assortment Planning', 'hard', 'technical', 'If a jacket’s retail selling price is $100 and landed garment cost is $40, what is the Initial Markup (IMU) percentage on retail?', ['150%', '60%', '50%', '40%'], 1],
        ],
        texts: [
          ['Textiles & Garment Construction', 'easy', 'technical', 'Compare Natural Fibers (Cotton, Wool) vs Synthetic Fibers (Polyester, Nylon) across breathability, drape, care, and durability.', 'Cotton/wool breathe naturally and wick comfortably while prone to shrinkage/wrinkling without blends. Synthetics resist abrasion, hold pleats/dry quickly cleanly, yet retain odor/static unless engineered with moisture channels.'],
          ['Merchandising & Assortment Planning', 'medium', 'technical', 'Explain Open-To-Buy (OTB) inventory budgeting and how it protects fashion retail cash flow.', 'OTB calculates remaining planned merchandise purchases allowed per category based on planned sales, desired ending inventory, and current stock/on-order—preventing overbuying slow styles so markdown budgets stay healthy.'],
          ['Textiles & Garment Construction', 'medium', 'technical', 'What key information belongs inside an Apparel Tech Pack sent from design to garment factories?', 'Technical flat sketches, bill of materials (fabric GSM, trims, thread, labels), graded measurement spec tables with tolerances across sizes XS–XL, stitch construction callouts, colorways, and packaging standards.'],
          ['Merchandising & Assortment Planning', 'hard', 'technical', 'How do sustainable apparel brands balance Deadstock reduction, Circular Materials, and Unit Cost pressure?', 'Adopt modular core silhouettes carrying across seasons, print/dye smaller responsive test runs (near-shore agile replenishment), trace recycled mono-material fibers to enable garment-to-garment recycling, and build repair/resale programs.'],
          ['Textiles & Garment Construction', 'easy', 'hr', 'A factory sample arrives 10 days before lookbook shoot with off-tone dye shades and tight armholes. How do you manage vendors calmly?', 'Send annotated photographic measurement & Pantone comparison sheets immediately without hostility, distinguish critical fit fixes vs temporary shoot solutions, align transparently on revised courier dates, and prevent repeat issues in pre-production checklists.'],
        ],
      },
    ],
  },
  {
    streamName: 'Media, Journalism & Communication',
    subjects: [
      {
        name: 'Journalism Ethics & Editorial Writing',
        mcqs: [
          ['News Writing & Verification', 'easy', 'technical', 'Why do breaking news articles follow the "Inverted Pyramid" structure?', ['Leads with vital Who/What/Where/When/Why facts immediately so readers/editors get key info even if truncated', 'Hides headlines', 'Poetic suspense at the end', 'Requires anonymous rumors first'], 0],
          ['Media Law & Editorial Ethics', 'medium', 'technical', 'Before publishing damaging criminal/corruption allegations against an individual, what basic fairness step is mandatory?', ['Publish unverified tweets fast', 'Disable comment sections only', 'Use passive voice everywhere', 'Corroborate independently AND seek fair pre-publication right of reply from the subject'], 3],
          ['Media Law & Editorial Ethics', 'hard', 'technical', 'What legally distinguishes Defamation (Libel) defense of "Truth + Public Interest" vs reckless unverified opinion stated as fact?', ['Headline word count', 'Photo resolution', 'Demonstrable factual accuracy verified carefully with editorial due diligence rather than defamatory factual assertions without evidence', 'Font boldness'], 2],
        ],
        texts: [
          ['News Writing & Verification', 'easy', 'technical', 'Explain "Two-Source Verification" and Open-Source (OSINT) verification checks for viral social-media eyewitness videos.', 'Never rely solely on a viral clip; corroborate across independent witnesses/official logs, check metadata/shadows/weather/street signage (reverse image search + geolocation) to ensure footage wasn’t recycled from an earlier date/location.'],
          ['Media Law & Editorial Ethics', 'medium', 'technical', 'Distinguish clearly between On the Record, On Background, and Off the Record source agreements.', 'On the record permits full quotes + named attribution. On background allows quoting information attributed generically ("senior official") without naming. Off the record means information stays strictly non-publishable to guide reporter understanding only—clarified upfront, never retroactively assumed.'],
          ['News Writing & Verification', 'medium', 'technical', 'Compare Hard News Reporting, Feature Storytelling, and Opinion / Editorial Columns.', 'Hard news prioritizes neutral verified facts fast in inverted-pyramid order. Features use narrative scenes and human context to illuminate deeper trends cleanly. Opinion/editorial explicitly labels reasoned argument grounded in accurate facts.'],
          ['Media Law & Editorial Ethics', 'hard', 'technical', 'How should an ethical newsroom handle a major factual error published in a viral morning story?', 'Update and correct the story promptly rather than stealth-editing silently, append a transparent dated Correction Note stating clearly what changed, notify syndication/social channels, and review verification breakdowns internally.'],
          ['Media Law & Editorial Ethics', 'easy', 'hr', 'An editor pushes you to sensationalize a nuanced health-study headline to drive clicks. How do you handle the pressure?', 'Push back diplomatically with audience trust metrics, show how overstating observational findings harms long-term credibility, and pitch sharp accurate alternatives (highlighting genuine surprises cleanly without distortion).'],
        ],
      },
      {
        name: 'Public Relations & Digital Storytelling',
        mcqs: [
          ['PR Strategy & Crisis Response', 'easy', 'technical', 'During an organizational PR crisis (product recall or service outage), what should happen within the first critical communication window?', ['Stay silent for two weeks', 'Acknowledge the verified facts transparently, express care for affected users, share immediate steps, and avoid premature speculation', 'Delete brand social profiles', 'Blame customers publicly'], 1],
          ['Cross-Platform Storytelling', 'medium', 'technical', 'In PR evaluation, why does measuring "Share of Voice + Message Pull-Through + Action Outcomes" outperform raw Advertising Value Equivalency (AVE)?', ['AVE fabricates fake ad-rate numbers ignoring sentiment, message accuracy, and audience behavior', 'AVE tracks real sales', 'Journalists price every quote', 'Print readership doubles daily'], 0],
          ['PR Strategy & Crisis Response', 'hard', 'technical', 'Why should Owned, Earned, and Paid media work as an integrated PESO strategy rather than isolated silos?', ['Paid replaces truth completely', 'Owned channels forbid video', 'To spam identical press releases everywhere', 'Earned editorial credibility amplifies Owned storytelling hubs while targeted Paid promotion scales verified hero assets to exact buyers'], 3],
        ],
        texts: [
          ['PR Strategy & Crisis Response', 'easy', 'technical', 'Compare Earned Media, Owned Media, and Paid Media with one concrete example of each.', 'Owned media includes brand blogs/newsletters fully controlled by the firm. Earned media is third-party press coverage, reviews, or organic advocacy. Paid media covers sponsored ads and promoted placements.'],
          ['Cross-Platform Storytelling', 'medium', 'technical', 'How do you tailor one core company research report into an executive LinkedIn story, a press pitch, and a 60-second short video?', 'For journalists, lead with timely news hook + unique exclusive data stat. For LinkedIn executives, craft scannable key takeaways + trade-off commentary. For short video, hook emotionally in 3 seconds around one relatable visual problem and crisp takeaway.'],
          ['PR Strategy & Crisis Response', 'medium', 'technical', 'Outline key components of a Crisis Communication Standby Holding Statement.', 'Clear empathy for anyone impacted, concise statement of confirmed facts only (never guessing blame), concrete actions already underway, single designated spokesperson/update hub, and commitment to next timed update.'],
          ['Cross-Platform Storytelling', 'hard', 'technical', 'Why do modern PR pitches fail with beat journalists, and how do you craft high-conversion personalized pitches?', 'Mass generic press blasts ignore reporter beats. High-conversion pitches study recent articles by that journalist, anchor inside timely news cycles, summarize the specific human/data angle in 3 crisp lines, and offer ready data/expert access cleanly.'],
          ['PR Strategy & Crisis Response', 'medium', 'hr', 'A spokesperson wants to dodge tough press questions during a live interview by replying "No comment." How do you coach them?', 'Explain how "No comment" sounds evasive/guilty to audiences; coach truthful transparent bridging ("While investigation into X continues—which we’ll share once confirmed—what we are doing right now for customers is Y").'],
        ],
      },
    ],
  },
  {
    streamName: 'Hotel Management & Hospitality',
    subjects: [
      {
        name: 'Front Office & Guest Relations',
        mcqs: [
          ['Front Office Operations & KPIs', 'easy', 'technical', 'If a 100-room hotel sells 80 rooms tonight at an Average Daily Rate (ADR) of $150, what is RevPAR (Revenue Per Available Room)?', ['$100', '$150', '$120', '$80'], 2],
          ['Service Recovery & Guest Excellence', 'medium', 'technical', 'In front-office night auditing, why is balancing daily Guest Folios before midnight system rollover critical?', ['Changes lobby music', 'Ensures POS restaurant/spa charges, room/tax postings, and cash/card settlements reconcile accurately before next-day arrivals', 'Deletes loyalty points', 'Resets room keys permanently'], 1],
          ['Front Office Operations & KPIs', 'hard', 'technical', 'How does Hospitality Revenue Management maximize RevPAR during peak city convention dates without breaking brand trust?', ['Apply length-of-stay restrictions and shift mix toward higher-ADR transient/retail segments rather than low discounted OTAs', 'Oversell suites by 50%', 'Turn off housekeeping', 'Close all online channels completely'], 0],
        ],
        texts: [
          ['Front Office Operations & KPIs', 'easy', 'technical', 'Explain Occupancy %, ADR, and RevPAR—and why chasing 100% Occupancy via heavy discounting can still hurt profitability.', 'Occupancy = Rooms Sold / Available Rooms; ADR = Room Revenue / Rooms Sold; RevPAR = ADR × Occupancy. Deep discounting raises variable housekeeping/wear costs and dilutes ADR, whereas balanced yield management optimizes net GOPPAR margin.'],
          ['Service Recovery & Guest Excellence', 'medium', 'technical', 'Explain the "Walking a Guest" protocol cleanly if an unforeseen overbooking or maintenance emergency leaves a confirmed guest without a room.', 'Arrange comparable or upgraded accommodation at a reputable nearby property AT HOTEL EXPENSE, cover round-trip transport and an initial phone/meal courtesy, apologize sincerely in person via duty manager, and prioritize return/VIP amenity if multi-night.'],
          ['Front Office Operations & KPIs', 'medium', 'technical', 'Outline strict Guest Data Privacy & Keycard Security SOPs at a hotel front desk.', 'Never announce room numbers aloud at check-in (write quietly on key folder), check government photo ID before issuing duplicate keys, keep guest folios out of lobby sight, and follow PCI-DSS tokenization for card authorizations.'],
          ['Service Recovery & Guest Excellence', 'hard', 'technical', 'What systematic steps turn a recurring low-NPS issue (e.g., 25-minute weekend check-in queues) into lasting operational improvement?', 'Audit arrival waves and PMS bottlenecks, introduce pre-arrival digital registration + staggered housekeeping priority on VIP/early arrivals, cross-train lobby hosts with mobile check-in tablets during peak 3–5 PM windows, and monitor check-in wait KPIs weekly.'],
          ['Service Recovery & Guest Excellence', 'easy', 'hr', 'How do you handle an angry VIP guest loudly complaining at reception about noisy construction next door using LEARN?', 'Listen attentively without interrupting, Empathize genuinely, Apologize warmly on behalf of the hotel, React immediately (offer quiet upgraded suite move + complimentary gesture), and Notify housekeeping/engineering + Follow up personally to confirm comfort.'],
        ],
      },
      {
        name: 'Food & Beverage Service & Hygiene',
        mcqs: [
          ['Food Safety & HACCP', 'easy', 'technical', 'In commercial kitchen hygiene, what temperature range defines the bacterial "Temperature Danger Zone" where ready-to-eat food should not linger?', ['-18°C to -5°C', '0°C to 4°C', '75°C to 100°C', '5°C to 60°C (41°F to 140°F)'], 3],
          ['F&B Service & Cost Control', 'medium', 'technical', 'How is Food Cost Percentage computed in restaurant operations?', ['Total Payroll / Covers', 'Menu Price - Rent', '(Cost of Food Consumed / Food Sales Revenue) × 100', 'Beverage Inventory / Tables'], 2],
          ['Food Safety & HACCP', 'hard', 'technical', 'Under HACCP food safety systems, what defines a Critical Control Point (CCP)?', ['Tablecloth ironing', 'A specific step where control can be applied and is essential to prevent, eliminate, or reduce a food-safety hazard to safe levels', 'Dessert garnishing', 'Waiter uniform color'], 1],
        ],
        texts: [
          ['Food Safety & HACCP', 'easy', 'technical', 'Explain FIFO inventory rotation and cross-contamination color-coded chopping board discipline in hotel kitchens.', 'FIFO puts earlier-expiry deliveries in front so fresh goods never spoil behind new stock. Color-coded boards (red raw meat, blue fish, green produce, yellow poultry, white dairy/bread) keep raw pathogens strictly separated from ready-to-eat items.'],
          ['F&B Service & Cost Control', 'medium', 'technical', 'Explain Menu Engineering’s four BCG-style item categories (Stars, Plowhorses, Puzzles, Dogs) based on profitability and popularity.', 'Stars (high popularity + high margin—feature & protect); Plowhorses (popular + lower margin—optimize portions or pair upsells); Puzzles (high margin + low popularity—promote via server suggestions/placement); Dogs (low both—remove or rework).'],
          ['Food Safety & HACCP', 'medium', 'technical', 'Describe safe Food Allergen Management from table order taking through kitchen plating.', 'Verify allergies actively before taking orders, flag allergy tickets visibly in POS, use sanitized separate pans/utensils/gloves and fresh prep surfaces avoiding shared fryers, verify plating cleanly with chef, and hand-deliver separately via manager/runner.'],
          ['F&B Service & Cost Control', 'hard', 'technical', 'How can an F&B director reduce high beverage/liquor variance and kitchen waste without cutting guest portion satisfaction?', 'Enforce standardized jigger pours, daily par stock checks, recipe portion scoops, trimmed scrap reuse (stocks/sauces), prep-to-forecast par sheets tied to reservation counts, and POS void/comp manager authorization audits.'],
          ['F&B Service & Cost Control', 'medium', 'hr', 'During peak Saturday dinner service, kitchen delays stall mains by 35 minutes and two tables become upset. How do you manage front-of-house?', 'Communicate honestly upfront before guests ask ("mains will take ~15 more minutes; may I bring warm bread/refreshments right away?"), synchronize closely with the sous-chef without shouting at pass, empower floor staff with modest comps, and thank guests warmly.'],
        ],
      },
    ],
  },
  {
    streamName: 'Agriculture & Allied Sciences',
    subjects: [
      {
        name: 'Agronomy & Soil Science',
        mcqs: [
          ['Soil Health & Fertility', 'easy', 'technical', 'Which three elements comprise primary macronutrients N-P-K on agricultural fertilizer bags?', ['Nitrogen, Phosphorus, Potassium', 'Nitrogen, Iron, Sulfur', 'Nickel, Phosphorus, Krypton', 'Sodium, Platinum, Calcium'], 0],
          ['Cropping Systems & Irrigation', 'medium', 'technical', 'How does Drip (Micro) Irrigation improve water-use efficiency over traditional surface flood irrigation?', ['Floods roadways continuously', 'Requires zero filters', 'Eliminates crop roots', 'Delivers slow metered water/nutrients directly to crop root zones, cutting evaporation and deep percolation losses'], 3],
          ['Soil Health & Fertility', 'hard', 'technical', 'Why does severely acidic soil (pH < 5.0) stunt crop growth even when NPK fertilizers are applied?', ['Roots turn into stems', 'Sunlight stops reaching leaves', 'Low pH precipitates Phosphorus with toxic solubilized Aluminum/Manganese while starving beneficial Rhizobium microbes unless limed', 'Nitrogen freezes above pH 4'], 2],
        ],
        texts: [
          ['Soil Health & Fertility', 'easy', 'technical', 'Compare Soil Texture (sand/silt/clay) with Soil Structure and explain why organic matter improves both.', 'Texture is the permanent mineral particle-size mix. Structure describes how particles aggregate into stable porous crumbs. Organic matter/compost binds aggregates, raising water-holding capacity in sands while opening drainage/aeration in heavy clays.'],
          ['Cropping Systems & Irrigation', 'medium', 'technical', 'Explain Crop Rotation (especially including legumes) and Intercropping benefits for smallholder sustainability.', 'Rotating cereals with legumes fixes atmospheric nitrogen biologically, breaks pest/disease lifecycles, diversifies root depths for soil nutrients, and hedges farmer weather/price risks when intercropped thoughtfully.'],
          ['Soil Health & Fertility', 'medium', 'technical', 'Compare Urea Nitrogen volatilization loss on hot dry alkaline soil vs Split Fertigation / Neem-coated application.', 'Surface-broadcast urea converts rapidly via urease to volatile ammonia gas lost to air. Incorporating lightly before irrigation, splitting top-dress doses matching crop growth stages, or slow-release coated urea/fertigation lifts uptake efficiency cleanly.'],
          ['Cropping Systems & Irrigation', 'hard', 'technical', 'How do Soil Electrical Conductivity (EC) testing and leached drainage management prevent secondary salinization in irrigated arid farms?', 'High-salinity irrigation leaves root-zone salts behind after transpiration, imposing osmotic drought stress. Tracking soil EC periodically, applying calculated leaching fractions where drainage exists, and growing salt-tolerant cultivars protects long-term arable land.'],
          ['Soil Health & Fertility', 'easy', 'hr', 'How do agricultural extension officers encourage conservative farmers to adopt soil-test-based balanced fertilization instead of habit-based excess urea?', 'Run small visible side-by-side demonstration strips on a respected local farm so farmers see identical/better yields with lower fertilizer bills firsthand, translate lab sheets into clear bag-per-acre plans, and respect local practical constraints.'],
        ],
      },
      {
        name: 'Crop Protection & Agribusiness',
        mcqs: [
          ['Integrated Pest Management', 'easy', 'technical', 'In Integrated Pest Management (IPM), when should farmers trigger chemical pesticide intervention?', ['Never under any outbreak', 'Only when scouting confirms pest density crosses the Economic Threshold Level (ETL)', 'Weekly calendar spraying regardless of insects', 'Immediately at planting before weeds sprout'], 1],
          ['Post-Harvest & Agribusiness', 'medium', 'technical', 'Why does proper grain drying down to ~12–13% moisture before storage critically protect harvests?', ['Prevents mold respiration, fungal aflatoxin contamination, and storage weevil reproduction', 'Makes grain weigh twice as much', 'Replaces silos with open dirt piles', 'Increases seed breakage only'], 0],
          ['Integrated Pest Management', 'hard', 'technical', 'How does rotating pesticides across DIFFERENT IRAC/FRAC Mode-of-Action (MoA) groups prevent pest resistance?', ['Doubles chemical residue', 'Eliminates crop pollination', 'Colors leaves uniformly', 'Switching biochemical target sites across generations keeps resistant mutant individuals from multiplying unchecked'], 3],
        ],
        texts: [
          ['Integrated Pest Management', 'easy', 'technical', 'Outline the four-tier IPM pyramid from preventive cultural practices to last-resort targeted chemistry.', 'Start with healthy resistant cultivars, crop rotation, and field sanitation; monitor pest vs beneficial predator counts via pheromone traps/scouting; deploy biological/mechanical controls; apply selective reduced-risk chemicals strictly above Economic Threshold.'],
          ['Post-Harvest & Agribusiness', 'medium', 'technical', 'Compare Cold Chain Gaps for fresh perishables vs Hermetic Storage Bags for dry staples in reducing post-harvest losses.', 'Perishables suffer enzymatic heat/bruising spoilage within hours unless pre-cooled in field packhouses and refrigerated transport cleanly. Dry grains spoil via moisture and insects; airtight hermetic bags suffocate pests chemically-free safely for months.'],
          ['Post-Harvest & Agribusiness', 'medium', 'technical', 'How do Farmer Producer Organizations (FPOs) and e-NAM transparent grading auctions improve smallholder farm-gate realizations?', 'Aggregating output builds bargaining scale for inputs and bulk buyers, cleans/grades produce uniformly at village collection centers, and cuts multi-tier middleman commissions via transparent price discovery.'],
          ['Integrated Pest Management', 'hard', 'technical', 'Explain Pre-Harvest Interval (PHI) and Maximum Residue Limits (MRL) compliance for export horticulture.', 'PHI specifies mandatory waiting days between final spray and harvest so pesticide residues degrade safely below importing-country legal MRL thresholds, backed by spray logs and lab batch testing to avoid costly border rejections.'],
          ['Post-Harvest & Agribusiness', 'medium', 'hr', 'During an unseasonal hailstorm damaging contracted vegetable farms, how should an agribusiness procurement manager work with affected farmers?', 'Inspect field quality fairly with empathy rather than rigid penalties, accept safe cosmetic Grade-B lots for processing/juice channels at transparent fair pricing, help coordinate crop-insurance assessments quickly, and sustain long-term grower trust.'],
        ],
      },
    ],
  },
  {
    streamName: 'Aviation & Tourism',
    subjects: [
      {
        name: 'Airline Operations & Aviation Safety',
        mcqs: [
          ['Cabin Safety & Emergency Readiness', 'easy', 'technical', 'What does Crew Resource Management (CRM) emphasize across cockpit and cabin teams during abnormal events?', ['Ignoring weather briefings', 'Junior crew never question captains', 'Open assertive communication, shared situational awareness, checklist discipline, and cross-checking regardless of rank', 'Improvising emergency procedures'], 2],
          ['Airport Turnaround & CRM', 'medium', 'technical', 'During an airline turnaround between flights, which sequence defines the "Critical Path" determining on-time pushback?', ['Polishing window shades', 'Deplaning -> cabin cleaning/catering -> fueling/baggage -> boarding & weight-balance loadsheet sign-off', 'Printing duty-free catalogs', 'Repainting wings'], 1],
          ['Cabin Safety & Emergency Readiness', 'hard', 'technical', 'Why do lithium-ion power banks/batteries travel inside carry-on cabin baggage rather than checked cargo holds?', ['Cabin crew can detect smoke/thermal runaway early and douse batteries promptly with water/halon containment bags', 'Cargo holds run at 100°C', 'X-ray machines break on lithium', 'Cabin baggage checks weigh zero'], 0],
        ],
        texts: [
          ['Cabin Safety & Emergency Readiness', 'easy', 'technical', 'Explain the "Sterile Cockpit" rule below 10,000 feet and why cabin crew respect interphone silence during takeoff/landing unless emergencies arise.', 'High-workload phases (taxi, takeoff, below 10,000 ft climb/descent) carry peak collision/terrain risk; banning non-essential conversation protects pilot focus, reserving calls strictly for safety-critical issues like smoke, tail strike, or medical collapse.'],
          ['Airport Turnaround & CRM', 'medium', 'technical', 'Compare Airport Operational KPIs: OTP (On-Time Performance D0/A14), Aircraft Utilization, and Baggage Mishandled Rate.', 'OTP tracks departures within 0 min (D0) or arrivals within 14 min (A14) of schedule. Aircraft Utilization measures daily revenue block hours per plane. Mishandled bags per 1,000 passengers measures ramp transfer reliability.'],
          ['Cabin Safety & Emergency Readiness', 'medium', 'technical', 'Outline the key steps during an unanticipated Rapid Decompression emergency above 30,000 feet.', 'Crew don oxygen masks IMMEDIATELY first ("protect yourself to assist others"), secure jumpseats during emergency descent, check cabin/PA announcements once cleared below safe altitude, verify passenger mask flow/injuries, and prepare brace/evacuation if needed.'],
          ['Airport Turnaround & CRM', 'hard', 'technical', 'Why is accurate Load & Trim (Weight and Balance) distribution mandatory before closing cargo doors?', 'Incorrect total takeoff weight or Center of Gravity (CG) beyond forward/aft limits compromises elevator pitch authority, takeoff rotation speed, stall behavior, and tail-tip risk—making final loadsheet verification safety-critical.'],
          ['Cabin Safety & Emergency Readiness', 'easy', 'hr', 'How do flight crew de-escalate an agitated passenger refusing to stow oversized luggage or fasten seatbelts during boarding?', 'Stay calm, respectful, and eye-level without lecturing; briefly state the shared safety reason ("keeping aisles clear in case we ever need to move quickly"), offer hands-on assistance finding nearby overhead/gate-check space, and escalate calmly to purser/gate lead if safety compliance refuses.'],
        ],
      },
      {
        name: 'Tourism Planning & Travel Operations',
        mcqs: [
          ['Itinerary Design & GDS Basics', 'easy', 'technical', 'In airline GDS (Amadeus/Sabre) ticketing, what does PNR stand for?', ['Passport Number Registry', 'Plane Navigation Radar', 'Port Network Receipt', 'Passenger Name Record'], 3],
          ['Sustainable Tourism & Client Care', 'medium', 'technical', 'What distinguishes Genuine Ecotourism / Sustainable Tourism from superficial "Greenwashing"?', ['Printing green brochures', 'Charging higher luxury rates without changes', 'Verifiable ecological conservation, fair local community revenue share, low-impact carrying-capacity limits, and measurable waste/carbon reductions', 'Banning local guides'], 2],
          ['Itinerary Design & GDS Basics', 'hard', 'technical', 'When booking connecting flights across separate unprotected Low-Cost Carrier (LCC) tickets vs a single through-ticketed PNR, what major risk warns clients?', ['Airports forbid two bookings', 'Under separate tickets, missed connections due to first-leg delays leave travelers without automatic free rebooking or through-baggage protection', 'Passports expire faster', 'Seats lose armrests'], 1],
        ],
        texts: [
          ['Itinerary Design & GDS Basics', 'easy', 'technical', 'What critical constraints must a travel planner verify before finalizing an international multi-city itinerary?', 'Minimum Connection Times (MCT) + immigration/customs transit requirements, passport validity (6-month rule) + transit/entry visas, seasonal weather/festival closures, baggage allowance consistency across legs, and pacing buffers preventing burnout.'],
          ['Sustainable Tourism & Client Care', 'medium', 'technical', 'Explain "Overtourism" impacts on heritage destinations and two carrying-capacity management tools.', 'Unchecked visitor surges degrade fragile ecosystems, drive resident housing displacement, and ruin authentic visitor experience. Mitigate via timed-entry slot caps, off-peak dynamic pricing/dispersement routes, and local community homestay governance.'],
          ['Itinerary Design & GDS Basics', 'medium', 'technical', 'Compare GIT (Group Inclusive Tour) and FIT (Free Independent Traveler) tour packaging economics and operations.', 'GIT locks lower bulk hotel/coach inventory rates across fixed group dates with tour-escort economies of scale. FIT commands higher customization margins tailored to private preferences requiring agile supplier contracting and concierge support.'],
          ['Sustainable Tourism & Client Care', 'hard', 'technical', 'Outline a Tour Operator Emergency Duty-of-Care response when severe weather closes an island airport stranding 40 group guests.', 'Track guest locations cleanly via PNR/manifest immediately, notify travelers proactively before panic spreads, secure block backup hotel rooms + meals, coordinate airline waiver rebooking or ferry/charter options transparently, and maintain 24/7 family hotline updates.'],
          ['Itinerary Design & GDS Basics', 'medium', 'hr', 'A corporate client calls upset because their hotel misunderstood room-billing preferences on arrival abroad. How do you resolve it?', 'Apologize warmly taking immediate ownership without blaming partners on the phone, ask hotel duty manager directly while keeping the client updated within 15 minutes, issue corrected voucher guarantees, and confirm smoother check-in with a personal follow-up message.'],
        ],
      },
    ],
  },
];
