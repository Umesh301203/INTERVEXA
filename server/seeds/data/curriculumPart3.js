// Streams 19 - 32
const CURRICULUM_PART_3 = [
  {
    streamName: 'Arts & Humanities',
    subjects: [
      {
        name: 'Critical Thinking & Research Writing',
        description: 'Argument analysis, primary vs secondary sources, logical fallacies, and academic synthesis.',
        topics: ['Logical Reasoning & Fallacies', 'Historiography & Source Analysis'],
        mcqs: [
          [0, 'easy', 'technical', 'Attacking a speaker’s personal character rather than addressing their argument is an example of which fallacy?', ['Strawman', 'Ad Hominem', 'False Dilemma', 'Slippery Slope'], 1],
          [0, 'medium', 'technical', 'What distinguishes a primary historical source from a secondary source?', ['Primary sources are always online', 'Primary sources originate directly from the period or event under study', 'Secondary sources are handwritten', 'Primary sources contain no bias'], 1],
          [1, 'easy', 'technical', 'What is a "thesis statement" in analytical humanities writing?', ['A bibliography list', 'A clear, arguable central claim supported by evidence throughout the essay', 'A glossary of terms', 'A closing quote'], 1],
          [0, 'medium', 'technical', 'Misrepresenting an opponent’s position into an exaggerated version that is easy to refute is called:', ['Red Herring', 'Strawman Fallacy', 'Circular Reasoning', 'Appeal to Authority'], 1],
          [1, 'hard', 'technical', 'Why must historians corroborate primary sources against independent records?', ['Primary sources are illegal to cite alone', 'Eyewitness accounts can reflect personal bias, selective memory, or institutional agendas', 'Secondary sources never make errors', 'Dates change retroactively'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain how to evaluate the credibility of a historical or cultural source.', 'Examine authorship, intended audience, historical context, purpose/potential bias, and corroborate key claims across multiple independent sources.'],
          [1, 'medium', 'technical', 'What is the difference between deductive reasoning and inductive reasoning in critical analysis?', 'Deductive reasoning moves from general premises to a logically certain conclusion if premises hold. Inductive reasoning builds probable generalizations from specific observed patterns or evidence.'],
          [0, 'hard', 'hr', 'How do skills from humanities research—such as synthesis and clear argumentation—translate to workplace problem solving?', 'They enable professionals to distill ambiguous qualitative information, anticipate stakeholder perspectives, write persuasive briefs, and communicate complex decisions clearly.'],
        ],
      },
      {
        name: 'Sociology & Cultural Studies',
        description: 'Social stratification, institutions, qualitative fieldwork, and cultural norms.',
        topics: ['Social Structures & Institutions', 'Qualitative Research Ethics'],
        mcqs: [
          [0, 'easy', 'technical', 'In sociology, what does "socialization" refer to?', ['Using social media apps', 'The lifelong process through which individuals internalize societal norms, values, and roles', 'Urban migration only', 'Census counting'], 1],
          [0, 'medium', 'technical', 'Which sociological perspective emphasizes how shared symbols and daily interactions shape meaning?', ['Symbolic Interactionism', 'Conflict Theory', 'Structural Functionalism', 'Positivism'], 0],
          [1, 'easy', 'technical', 'What is informed consent in qualitative ethnographic or interview research?', ['Publishing participant names without permission', 'Ensuring participants understand study purpose, risks, and voluntary participation beforehand', 'Paying participants secretly', 'Editing transcripts arbitrarily'], 1],
          [1, 'medium', 'technical', 'Why is reflexivity important for researchers conducting interviews?', ['It speeds up typing', 'Researchers examine how their own background and assumptions may shape data interpretation', 'It removes ethics boards', 'It converts text to numbers'], 1],
          [0, 'hard', 'technical', 'How does C. Wright Mills define the "sociological imagination"?', ['Predicting stock prices', 'Connecting personal troubles and biography with broader historical and structural forces', 'Memorizing census tables', 'Isolating individuals from context'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Compare quantitative surveys and qualitative in-depth interviews in social research.', 'Surveys capture standardized, measurable patterns across large samples. Qualitative interviews uncover rich context, lived experiences, and underlying motivations behind behaviors.'],
          [1, 'medium', 'technical', 'Explain why triangulation strengthens validity in qualitative social studies.', 'Combining multiple data sources, methods, or investigators offsets the blind spots of any single method and verifies recurring themes consistently.'],
          [1, 'medium', 'hr', 'How do you build rapport and remain neutral when interviewing participants with viewpoints different from your own?', 'Listen attentively without judgment, ask open non-leading questions, maintain respectful body language, and separate personal reactions from accurate documentation.'],
        ],
      },
    ],
  },
  {
    streamName: 'Psychology',
    subjects: [
      {
        name: 'Cognitive & Behavioral Psychology',
        description: 'Memory systems, classical/operant conditioning, cognitive biases, and perception.',
        topics: ['Learning, Memory & Cognition', 'Cognitive Biases & Decision Making'],
        mcqs: [
          [0, 'easy', 'technical', 'In operant conditioning, what is the purpose of positive reinforcement?', ['Punishing unwanted behavior', 'Adding a rewarding stimulus to increase the likelihood of a behavior recurring', 'Removing all feedback', 'Extinguishing reflexes'], 1],
          [0, 'medium', 'technical', 'Which memory system temporarily holds and manipulates active information during problem solving?', ['Iconic Memory', 'Working Memory', 'Procedural Memory', 'Episodic Long-Term Memory'], 1],
          [1, 'easy', 'technical', 'Which cognitive bias describes searching for or interpreting evidence in ways that support existing beliefs?', ['Availability Heuristic', 'Confirmation Bias', 'Anchoring Effect', 'Dunning-Kruger Effect'], 1],
          [1, 'medium', 'technical', 'What is the "Fundamental Attribution Error"?', ['Blaming hardware errors on users', 'Overemphasizing personal disposition while underestimating situational factors in others’ behavior', 'Forgetting phone numbers', 'Overestimating sample size'], 1],
          [0, 'hard', 'technical', 'Why does spaced repetition outperform massed cramming for long-term retention?', ['It reduces total reading words', 'Distributed retrieval strengthens memory consolidation and slows forgetting curves', 'It skips working memory', 'It disables sleep cycles'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Distinguish between Classical Conditioning and Operant Conditioning.', 'Classical conditioning pairs a neutral stimulus with an unconditioned stimulus to elicit an involuntary response. Operant conditioning shapes voluntary behavior through consequences—reinforcement or punishment.'],
          [1, 'medium', 'technical', 'Explain how the Anchoring Bias can influence salary negotiation or clinical judgment.', 'An initial number or impression disproportionately anchors subsequent estimates, even when arbitrary; recognizing the anchor and relying on objective benchmarks reduces distortion.'],
          [1, 'medium', 'hr', 'How can awareness of cognitive biases improve teamwork and hiring decisions?', 'Recognizing confirmation bias or halo effects prompts teams to use structured criteria, seek disconfirming evidence, and encourage constructive dissent before finalizing decisions.'],
        ],
      },
      {
        name: 'Counseling & Psychological Assessment',
        description: 'Active listening, psychometric reliability/validity, and ethical confidentiality.',
        topics: ['Counseling Foundations & Ethics', 'Psychometric Testing Principles'],
        mcqs: [
          [0, 'easy', 'technical', 'Which core therapeutic quality described by Carl Rogers involves accepting a client without judgment?', ['Transference', 'Unconditional Positive Regard', 'Systematic Desensitization', 'Projection'], 1],
          [1, 'medium', 'technical', 'In psychological testing, what does "construct validity" measure?', ['Whether the test looks colorful', 'How accurately an assessment measures the theoretical psychological trait it claims to measure', 'Printing speed', 'Test fee affordability'], 1],
          [1, 'easy', 'technical', 'If a psychometric scale produces consistent scores across repeated administrations under similar conditions, it demonstrates high:', ['Test-Retest Reliability', 'Face Validity', 'Normative Skew', 'Social Desirability'], 0],
          [0, 'medium', 'hr', 'When is a counselor ethically obligated to break client confidentiality?', ['When a friend asks curiously', 'When there is an imminent risk of serious harm to the client or others, or mandatory legal reporting applies', 'During casual team lunches', 'Whenever grades drop'], 1],
          [1, 'hard', 'technical', 'Why must standardized assessments be interpreted alongside cultural context and clinical interviews?', ['Scores are random', 'Normative samples may not generalize across cultures, and numbers alone miss situational context', 'Interviews replace ethics', 'Tests cannot be scored'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between Reliability and Validity in psychological assessment.', 'Reliability refers to consistency and repeatability of test scores. Validity refers to accuracy—whether the test actually measures what it intends to measure. A test can be reliable without being valid, but not valid without being reliable.'],
          [0, 'medium', 'hr', 'Describe active listening techniques used in supportive counseling or client intake.', 'Maintain attentive presence, use open-ended prompts, reflect feelings and paraphrase key points to confirm understanding, and tolerate silence thoughtfully without rushing solutions.'],
          [1, 'hard', 'technical', 'How does Cognitive Behavioral Therapy (CBT) link thoughts, emotions, and behaviors?', 'CBT posits that maladaptive automatic thoughts and core beliefs drive distressing emotions and unhelpful behaviors; identifying and reframing cognitive distortions alongside behavioral experiments fosters healthier coping.'],
        ],
      },
    ],
  },
  {
    streamName: 'Law & Legal Studies',
    subjects: [
      {
        name: 'Constitutional & Administrative Law',
        description: 'Fundamental rights, judicial review, separation of powers, and natural justice.',
        topics: ['Constitutional Framework & Rights', 'Natural Justice & Judicial Review'],
        mcqs: [
          [0, 'easy', 'technical', 'Which principle ensures that no person can be a judge in their own cause?', ['Res Judicata', 'Nemo Judex in Causa Sua (Rule against Bias)', 'Stare Decisis', 'Mens Rea'], 1],
          [0, 'medium', 'technical', 'What does "Audi Alteram Partem" require in administrative hearings?', ['Written verdicts only', 'Both sides must be given a fair opportunity to be heard before an adverse decision', 'Mandatory jury trial', 'Zero appeals'], 1],
          [1, 'easy', 'technical', 'Which doctrine empowers courts to examine whether legislative or executive actions comply with constitutional limits?', ['Sovereign Immunity', 'Judicial Review', 'Double Jeopardy', 'Estoppel'], 1],
          [0, 'medium', 'technical', 'What does the doctrine of Separation of Powers distribute among the legislature, executive, and judiciary?', ['Tax revenues', 'Lawmaking, enforcement, and adjudication functions to prevent concentration of power', 'Police ranks', 'Election dates'], 1],
          [1, 'hard', 'technical', 'What does the legal principle "Ultra Vires" signify when applied to delegated legislation?', ['Enacted by emergency decree', 'An authority acted beyond the legal powers conferred upon it by statute', 'Protected by absolute privilege', 'Retroactive approval'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the two pillars of Principles of Natural Justice.', '1) Nemo judex in causa sua (rule against bias—decision-makers must be impartial). 2) Audi alteram partem (fair hearing—affected parties receive notice and an opportunity to present their case).'],
          [0, 'medium', 'technical', 'Explain the significance of Habeas Corpus as a constitutional writ.', 'Habeas Corpus ("produce the body") protects personal liberty by requiring authorities detaining an individual to bring them before a court and justify lawful grounds for detention.'],
          [1, 'hard', 'technical', 'Distinguish between Fundamental Rights and Directive Principles in constitutional governance.', 'Fundamental Rights are justiciable individual guarantees enforceable directly in courts. Directive Principles serve as non-justiciable policy guidelines steering the state toward social and economic justice.'],
        ],
      },
      {
        name: 'Contract Drafting & Corporate Governance',
        description: 'Indemnity, confidentiality, force majeure, IP clauses, and fiduciary duty.',
        topics: ['Commercial Contract Clauses', 'Corporate Governance & Ethics'],
        mcqs: [
          [0, 'easy', 'technical', 'Which contract clause protects sensitive business information shared during negotiations?', ['Severability Clause', 'Non-Disclosure / Confidentiality Clause', 'Force Majeure Clause', 'Arbitration Seat'], 1],
          [0, 'medium', 'technical', 'What is the purpose of a Force Majeure clause in commercial agreements?', ['Increasing late penalties', 'Addressing excused delay or non-performance caused by extraordinary unforeseeable events beyond control', 'Transferring share capital', 'Waiving all payment obligations permanently'], 1],
          [1, 'easy', 'technical', 'What fiduciary duties do company directors owe to the corporation?', ['Duty of care and duty of loyalty/good faith', 'Guaranteed dividend payout', 'Personal immunity for fraud', 'Daily coding reviews'], 0],
          [0, 'medium', 'technical', 'Why do commercial contracts include a "Severability" clause?', ['To fire employees', 'So that if one provision is held invalid, the remaining enforceable terms stay intact', 'To waive jurisdiction', 'To double liquidated damages'], 1],
          [1, 'hard', 'technical', 'How do Liquidated Damages differ from an unenforceable Penalty Clause?', ['Liquidated damages are arbitrary fines', 'Liquidated damages represent a genuine pre-estimate of probable loss from breach rather than punitive deterrence', 'Penalties are always enforced', 'They have identical legal tests'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the role of an Indemnity clause in software or service agreements.', 'An indemnity clause allocates risk by obligating one party to compensate the other for specified third-party claims or losses, such as IP infringement or data breaches caused by the indemnifying party.'],
          [1, 'medium', 'technical', 'Compare Arbitration and Litigation for resolving commercial contract disputes.', 'Arbitration offers private proceedings, flexible arbitrator expertise, and often faster cross-border enforceability, whereas litigation provides public precedent, broader discovery, and established appellate review.'],
          [1, 'medium', 'hr', 'How do you identify and manage a potential conflict of interest when advising a client or organization?', 'Disclose the conflict promptly per professional rules, assess whether independent judgment is compromised, recuse or establish ethical walls when required, and document informed consent where permissible.'],
        ],
      },
    ],
  },
  {
    streamName: 'Medical & Healthcare',
    subjects: [
      {
        name: 'Human Anatomy, Physiology & Diagnostics',
        description: 'Cardiovascular/respiratory physiology, homeostasis, and diagnostic interpretation.',
        topics: ['Cardiovascular & Respiratory Physiology', 'Clinical Assessment & Ethics'],
        mcqs: [
          [0, 'easy', 'technical', 'Which chamber of the human heart pumps oxygenated blood into the systemic aorta?', ['Right Atrium', 'Right Ventricle', 'Left Atrium', 'Left Ventricle'], 3],
          [0, 'medium', 'technical', 'What is the primary physiological role of hemoglobin inside red blood cells?', ['Producing antibodies', 'Transporting oxygen from lungs to tissues and assisting CO2 transport', 'Digesting lipids', 'Regulating insulin'], 1],
          [1, 'easy', 'technical', 'Which set of vital signs is routinely assessed first during initial clinical triage?', ['Blood group and height', 'Temperature, pulse, blood pressure, respiratory rate, and oxygen saturation', 'Bone density only', 'Cholesterol panel'], 1],
          [0, 'medium', 'technical', 'Which physiological mechanism keeps blood pH tightly regulated around 7.35–7.45?', ['Lymphatic drainage only', 'Bicarbonate buffer system alongside respiratory CO2 and renal H+ regulation', 'Sweat glands', 'Gastric mucus'], 1],
          [1, 'hard', 'hr', 'When explaining a complex diagnosis to an anxious patient, which communication practice is best?', ['Use dense Latin terminology', 'Speak empathetically in plain language, check understanding, and allow time for questions', 'Rush out of the room', 'Withhold all options'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain homeostasis with a clear physiological feedback example.', 'Homeostasis is the maintenance of stable internal conditions. For example, negative feedback regulates blood glucose: elevated glucose triggers insulin release for cellular uptake, while falling glucose triggers glucagon to restore normal levels.'],
          [1, 'medium', 'technical', 'Distinguish between systolic and diastolic blood pressure and what elevated readings indicate.', 'Systolic pressure reflects peak arterial pressure during ventricular contraction; diastolic reflects resting pressure during ventricular relaxation. Persistently elevated readings indicate hypertension, increasing cardiovascular workload and vascular risk.'],
          [1, 'medium', 'hr', 'How should a clinician maintain patient confidentiality and empathy in a busy hospital environment?', 'Discuss sensitive details only in private spaces, limit EHR access to authorized care staff, listen without interruption, and validate patient concerns respectfully.'],
        ],
      },
      {
        name: 'Public Health & Preventive Medicine',
        description: 'Epidemiology metrics, infection control, immunization, and health screening.',
        topics: ['Epidemiology & Screening', 'Infection Prevention & Safety'],
        mcqs: [
          [0, 'easy', 'technical', 'What is the difference between disease Incidence and Prevalence?', ['Incidence measures new cases over time; prevalence measures total existing cases at a point/period', 'They are identical', 'Prevalence counts only deaths', 'Incidence ignores population size'], 0],
          [0, 'medium', 'technical', 'Why is high sensitivity vital in an initial population disease screening test?', ['To reduce lab costs only', 'To minimize false negatives so affected individuals are not missed', 'To eliminate confirmatory testing', 'To lower specificity to 0%'], 1],
          [1, 'easy', 'technical', 'Which single measure is most effective in breaking routine healthcare-associated pathogen transmission?', ['Replacing stethoscopes daily', 'Proper hand hygiene before and after every patient contact', 'Keeping windows shut', 'Double-gloving indefinitely'], 1],
          [0, 'medium', 'technical', 'What does Herd Immunity protect within a community?', ['Only vaccinated healthcare workers', 'Indirectly protects vulnerable unvaccinated individuals by reducing pathogen transmission chains', 'Only airborne allergies', 'Antibiotic manufacturing'], 1],
          [1, 'hard', 'technical', 'Which bias occurs in screening studies when earlier detection makes survival appear longer without changing time of death?', ['Recall Bias', 'Lead-Time Bias', 'Observer Bias', 'Selection Attrition'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain Sensitivity vs. Specificity of a diagnostic test.', 'Sensitivity is the proportion of true positives correctly identified by the test. Specificity is the proportion of true negatives correctly ruled out.'],
          [1, 'medium', 'technical', 'Outline the hierarchy of infection prevention precautions in clinical settings.', 'Standard precautions (hand hygiene, PPE as indicated, safe sharps disposal, sterilization) paired with transmission-based precautions (contact, droplet, airborne) tailored to the pathogen.'],
          [0, 'hard', 'technical', 'Distinguish between Primary, Secondary, and Tertiary disease prevention with examples.', 'Primary prevents disease onset (vaccines, clean water); Secondary detects and treats early asymptomatic disease (cancer/hypertension screening); Tertiary reduces complications and restores function (cardiac rehab).'],
        ],
      },
    ],
  },
  {
    streamName: 'Pharmacy',
    subjects: [
      {
        name: 'Pharmacology & Clinical Pharmacokinetics',
        description: 'ADME processes, bioavailability, therapeutic index, and drug interactions.',
        topics: ['Pharmacokinetics (ADME)', 'Pharmacodynamics & Drug Safety'],
        mcqs: [
          [0, 'easy', 'technical', 'What does ADME stand for in pharmacokinetics?', ['Absorption, Distribution, Metabolism, Excretion', 'Action, Dosage, Monitoring, Efficacy', 'Affinity, Dilution, Mixing, Evaluation', 'Analysis, Delivery, Mechanism, Effect'], 0],
          [0, 'medium', 'technical', 'What is the "first-pass effect" for orally administered drugs?', ['Rapid renal excretion', 'Pre-systemic hepatic/gut metabolism reducing the fraction of active drug reaching systemic circulation', 'Immediate IV clearance', 'Blood-brain barrier blockage'], 1],
          [1, 'easy', 'technical', 'Why do drugs with a Narrow Therapeutic Index (like warfarin or digoxin) require close monitoring?', ['They have zero side effects', 'Small dose changes can shift blood levels from ineffective to toxic', 'They never interact with food', 'They expire in one hour'], 1],
          [1, 'medium', 'technical', 'How does a competitive antagonist affect an agonist’s dose-response curve?', ['Destroys the receptor permanently', 'Shifts the curve rightward without lowering maximal efficacy (surmountable by higher agonist)', 'Doubles potency', 'Halves half-life'], 1],
          [0, 'hard', 'technical', 'What is the bioavailability (F) of a drug administered directly via intravenous bolus?', ['0%', '50%', '100% (F = 1.0)', 'Depends on gastric pH'], 2],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between Pharmacokinetics and Pharmacodynamics.', 'Pharmacokinetics describes what the body does to a drug (ADME over time). Pharmacodynamics describes what the drug does to the body (receptor binding, mechanism of action, and dose-response effects).'],
          [0, 'medium', 'technical', 'Why is drug half-life (t1/2) critical when designing dosing intervals?', 'Half-life determines how fast plasma concentration falls and how long reaching steady state takes (roughly 4–5 half-lives), guiding maintenance interval and loading dose choices.'],
          [1, 'hard', 'technical', 'Give an example of a clinically significant CYP450 drug interaction and how pharmacists prevent harm.', 'CYP3A4 inhibitors (e.g., clarithromycin) can raise plasma levels of drugs like simvastatin, causing toxicity. Pharmacists review full medication profiles, flag interactions, and recommend dose adjustments or safer alternatives.'],
        ],
      },
      {
        name: 'Pharmaceutics & Regulatory Quality',
        description: 'Dosage forms, stability testing, GMP compliance, and dispensing safety.',
        topics: ['Dosage Forms & Formulation', 'GMP & Dispensing Verification'],
        mcqs: [
          [0, 'easy', 'technical', 'Why are enteric-coated tablets formulated to resist dissolution in the stomach?', ['To improve tablet color', 'To protect acid-labile drugs from gastric acid or protect the stomach lining from irritation', 'To dissolve under the tongue', 'To freeze-dry faster'], 1],
          [0, 'medium', 'technical', 'Which parameter indicates how quickly an active ingredient releases from a solid oral dosage form into solution?', ['Hardness only', 'Dissolution rate', 'Tablet diameter', 'Packaging weight'], 1],
          [1, 'easy', 'technical', 'What does GMP stand for in pharmaceutical manufacturing?', ['General Marketing Plan', 'Good Manufacturing Practice', 'Global Medicine Pricing', 'Generic Mixing Protocol'], 1],
          [1, 'medium', 'technical', 'What is the purpose of ICH accelerated stability testing for drug products?', ['Marketing launch timing', 'Evaluating chemical/physical degradation under stressed temperature and humidity to establish shelf life', 'Measuring patient adherence', 'Calculating GST'], 1],
          [1, 'hard', 'hr', 'If a handwritten or electronic prescription shows an unusually high pediatric dose, what should a pharmacist do first?', ['Dispense half without asking', 'Hold dispensing and contact the prescriber immediately to verify weight-based dosing', 'Dispense as written silently', 'Replace with another drug'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Compare immediate-release and sustained/extended-release tablet formulations.', 'Immediate-release dissolves rapidly for quick onset. Extended-release controls drug release over 12–24 hours to reduce dosing frequency, smooth plasma peaks, and improve adherence.'],
          [1, 'medium', 'technical', 'Why is Good Manufacturing Practice (GMP) documentation critical in pharmaceutical production?', 'GMP batch records, validated SOPs, and quality control testing ensure every lot meets identity, strength, purity, and traceability standards to protect patient safety.'],
          [1, 'medium', 'hr', 'How do you counsel a patient effectively when dispensing a newly prescribed medication?', 'Confirm patient identity, explain purpose, exact dose/timing, duration, storage, common side effects, red-flag symptoms, and use teach-back to verify understanding.'],
        ],
      },
    ],
  },
  {
    streamName: 'Nursing',
    subjects: [
      {
        name: 'Clinical Nursing & Patient Safety',
        description: 'Nursing process (ADPIE), medication rights, aseptic technique, and fall prevention.',
        topics: ['Nursing Process & Clinical Care', 'Medication & Infection Safety'],
        mcqs: [
          [0, 'easy', 'technical', 'What are the five sequential steps of the Nursing Process (ADPIE)?', ['Assessment, Diagnosis, Planning, Implementation, Evaluation', 'Admission, Drug, Procedure, Injection, Exit', 'Alert, Document, Prescribe, Inspect, End', 'Audit, Design, Practice, Instruct, Examine'], 0],
          [1, 'easy', 'technical', 'Which core checks belong to safe medication administration?', ['Right color and box size only', 'Right patient, drug, dose, route, time, and documentation', 'Asking another visitor', 'Skipping allergy check'], 1],
          [0, 'medium', 'technical', 'When caring for a postoperative patient, which assessment finding requires immediate escalation?', ['Mild incision soreness controlled by meds', 'Sudden tachycardia, dropping blood pressure, and saturated dressing', 'Requesting water when cleared', 'Normal temperature'], 1],
          [1, 'medium', 'technical', 'Why is surgical asepsis (sterile technique) stricter than medical asepsis?', ['It eliminates all microorganisms including spores from sterile fields and invasive procedures', 'It avoids handwashing', 'It applies only outdoors', 'It uses non-sterile gloves'], 0],
          [0, 'hard', 'hr', 'What does the SBAR communication framework help nurses achieve during shift handoffs or urgent calls?', ['Billing insurance faster', 'Structured, concise clinical escalation covering Situation, Background, Assessment, and Recommendation', 'Writing discharge flyers', 'Scheduling vacations'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain how the SBAR framework improves patient safety during clinical handoffs.', 'SBAR standardizes urgent and shift communication into Situation, Background, Assessment, and Recommendation so critical vital changes and requested actions are never lost.'],
          [1, 'medium', 'technical', 'Describe three evidence-based interventions to prevent patient falls in an acute care ward.', 'Perform fall-risk screening at admission, keep bed in lowest position with call bell within reach, ensure non-slip footwear/clear lighting, and conduct intentional hourly rounding.'],
          [0, 'medium', 'hr', 'How do you remain calm and prioritize tasks when multiple patients need attention simultaneously?', 'Triage immediately by airway, breathing, circulation, and acute instability; delegate appropriate non-acute tasks clearly; communicate status to the charge nurse; and document accurately.'],
        ],
      },
      {
        name: 'Critical Care & Patient Communication',
        description: 'Oxygen therapy, fluid balance monitoring, pain assessment, and compassionate care.',
        topics: ['Fluid Balance & Monitoring', 'Therapeutic Communication'],
        mcqs: [
          [0, 'easy', 'technical', 'Why is accurate Intake and Output (I&O) charting important in hospitalized patients?', ['To calculate meal calories', 'To detect early fluid overload, dehydration, or acute kidney injury', 'To verify pharmacy stock', 'To measure room humidity'], 1],
          [0, 'medium', 'technical', 'Which early sign often signals hypoxia before cyanosis appears?', ['Deep sleep', 'Restlessness, anxiety, and tachypnea', 'Bradycardia alone', 'Elevated appetite'], 1],
          [1, 'easy', 'hr', 'Which communication approach builds trust with a frightened patient before a procedure?', ['Avoid eye contact and rush', 'Introduce yourself, explain each step simply, validate feelings, and ask for questions', 'Speak only to the monitor', 'Promise zero discomfort falsely'], 1],
          [0, 'medium', 'technical', 'What should a nurse verify before administering potassium chloride (KCl) IV infusion?', ['Hair color', 'Adequate urine output and proper dilution via controlled infusion pump (never IV push)', 'Oral diet preference', 'Room number only'], 1],
          [1, 'hard', 'hr', 'How should a nurse respond if a patient’s family member becomes angry over waiting times?', ['Argue defensively', 'Acknowledge frustration calmly, listen without interrupting, provide realistic updates, and involve the charge nurse if needed', 'Leave without speaking', 'Blame colleagues loudly'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain how nurses assess pain holistically beyond a simple 0–10 number.', 'Assess onset, location, quality, severity, aggravating/relieving factors, functional impact, non-verbal cues, and re-evaluate after intervention.'],
          [0, 'medium', 'technical', 'What early warning signs indicate potential sepsis in a medical-surgical patient?', 'Fever or hypothermia, tachycardia, tachypnea, altered mental status, hypotension, or elevated lactate/infection markers—requiring rapid screening and escalation.'],
          [1, 'medium', 'hr', 'Tell me how you support emotional well-being while maintaining professional boundaries in nursing.', 'Practice active empathy and clear presence during care, collaborate with social work/chaplaincy when appropriate, keep personal disclosures appropriate, and use debriefing for self-care.'],
        ],
      },
    ],
  },
  {
    streamName: 'Biotechnology & Life Sciences',
    subjects: [
      {
        name: 'Molecular Biology & Genetics',
        description: 'Central dogma, PCR, CRISPR-Cas9, and recombinant DNA workflows.',
        topics: ['DNA Replication & Gene Expression', 'PCR, Cloning & Gene Editing'],
        mcqs: [
          [0, 'easy', 'technical', 'Which enzyme synthesizes RNA from a DNA template during transcription?', ['DNA Ligase', 'RNA Polymerase', 'Helicase', 'Reverse Transcriptase'], 1],
          [1, 'easy', 'technical', 'Why is Taq polymerase used in Polymerase Chain Reaction (PCR)?', ['It cuts plasmids', 'It is thermostable and survives high denaturation temperatures (~95°C)', 'It glows under UV', 'It binds antibiotics'], 1],
          [1, 'medium', 'technical', 'In CRISPR-Cas9 genome editing, what guides the Cas9 endonuclease to a specific DNA target?', ['Ribosomal RNA', 'Single-guide RNA (sgRNA) complementary to the target sequence adjacent to a PAM motif', 'tRNA anticodons', 'ATP synthase'], 1],
          [0, 'medium', 'technical', 'What is the role of Okazaki fragments during DNA replication?', ['Degrading mRNA', 'Synthesizing the lagging strand discontinuously in the 5’ to 3’ direction', 'Folding proteins', 'Methylating histones'], 1],
          [1, 'hard', 'technical', 'Why is a negative ("no-template") control included in every PCR run?', ['To double product yield', 'To detect reagent contamination or primer-dimer artifacts', 'To replace primers', 'To lower annealing temperature'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Describe the three main temperature steps of one PCR thermal cycle.', 'Denaturation (~94–98°C separates double-stranded DNA), Annealing (~50–65°C allows primers to bind complementary sequences), and Extension (~72°C allows Taq polymerase to synthesize new strands).'],
          [0, 'medium', 'technical', 'Explain how operons regulate gene expression in prokaryotes using the lac operon as an example.', 'In the lac operon, lactose/allolactose binds the lac repressor so RNA polymerase can transcribe lactose-metabolizing genes when glucose is low (assisted by CAP-cAMP activation).'],
          [1, 'hard', 'technical', 'Distinguish between NHEJ and HDR repair pathways after a CRISPR-Cas9 double-strand break.', 'Non-Homologous End Joining (NHEJ) rapidly rejoins broken ends, often creating indels useful for gene knockouts. Homology-Directed Repair (HDR) uses a repair template to introduce precise sequence insertions or corrections.'],
        ],
      },
      {
        name: 'Microbiology & Bioprocess Engineering',
        description: 'Microbial growth kinetics, bioreactor sterility, and downstream purification.',
        topics: ['Microbial Growth & Sterilization', 'Upstream & Downstream Bioprocessing'],
        mcqs: [
          [0, 'easy', 'technical', 'During which bacterial growth phase do cells divide at their maximum constant rate?', ['Lag Phase', 'Log (Exponential) Phase', 'Stationary Phase', 'Death Phase'], 1],
          [0, 'medium', 'technical', 'What conditions does standard steam autoclaving typically use to destroy bacterial endospores?', ['100°C at atmospheric pressure for 5 min', '121°C at ~15 psi for 15–20 minutes', '60°C dry air', 'UV light for 10 seconds'], 1],
          [1, 'easy', 'technical', 'Why are dissolved oxygen (DO) and pH tightly controlled inside an industrial bioreactor?', ['To improve tank color', 'To maintain optimal cell metabolism, viability, and product yield', 'To stop agitation', 'To freeze media'], 1],
          [1, 'medium', 'technical', 'Which downstream step concentrates and purifies recombinant proteins based on specific ligand binding?', ['Affinity Chromatography', 'Simple Filtration', 'Centrifuge Decanting', 'Autoclaving'], 0],
          [1, 'hard', 'technical', 'Why is fed-batch fermentation often preferred over simple batch mode for high-yield recombinant protein production?', ['It requires no sterility', 'Controlled nutrient feeding prevents substrate inhibition and overflow metabolism (e.g., acetate accumulation)', 'It eliminates oxygen demand', 'It skips inoculation'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the four phases of a standard microbial batch growth curve.', 'Lag phase (metabolic adaptation), Exponential/Log phase (rapid balanced division), Stationary phase (nutrient depletion/waste buildup balances division and death), and Death phase (viable count declines).'],
          [1, 'medium', 'technical', 'Contrast upstream and downstream operations in biomanufacturing.', 'Upstream covers strain prep, media formulation, and bioreactor cultivation to synthesize the product. Downstream covers cell harvesting, lysis, clarification, chromatography purification, and formulation.'],
          [1, 'hard', 'technical', 'How do you troubleshoot a sudden drop in dissolved oxygen or unexpected pH drift during fermentation?', 'Verify probe calibration, inspect aeration/sparger/agitation rates, check for microbial contamination via microscopy/plating, and review feed rate vs. metabolic demand.'],
        ],
      },
    ],
  },
  {
    streamName: 'Science & Research',
    subjects: [
      {
        name: 'Research Methodology & Experimental Design',
        description: 'Testable hypotheses, control groups, reproducibility, and peer review.',
        topics: ['Experimental Controls & Variables', 'Data Integrity & Publication Ethics'],
        mcqs: [
          [0, 'easy', 'technical', 'Which variable is deliberately manipulated by the experimenter to observe its effect?', ['Dependent Variable', 'Independent Variable', 'Confounding Variable', 'Random Noise'], 1],
          [0, 'medium', 'technical', 'What is the role of a double-blind experimental design?', ['Hide sample labels permanently', 'Prevent both participants and researchers from knowing treatment assignments to minimize bias', 'Eliminate control groups', 'Double sample cost'], 1],
          [1, 'easy', 'technical', 'What does "reproducibility" mean in scientific research?', ['Publishing twice in two journals', 'Independent researchers obtaining consistent results using the same data, protocols, and methods', 'Increasing p-values', 'Removing error bars'], 1],
          [1, 'medium', 'technical', 'Why is "p-hacking" (running many unadjusted tests and reporting only p < 0.05) scientifically unethical?', ['It slows down Excel', 'It inflates false-positive discoveries and invalidates statistical inference', 'It violates copyright law', 'It shrinks sample size'], 1],
          [0, 'hard', 'technical', 'How does randomization help establish causal inference in controlled experiments?', ['It ensures equal ages only', 'It balances both known and unknown confounding variables across treatment and control arms', 'It guarantees zero variance', 'It eliminates measurement error'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Distinguish between Accuracy and Precision in laboratory measurements.', 'Accuracy describes how close a measurement is to the true accepted value. Precision describes how closely repeated measurements agree with one another regardless of systematic bias.'],
          [1, 'medium', 'technical', 'Why should researchers pre-register hypotheses or analysis plans before data collection?', 'Pre-registration separates confirmatory hypothesis testing from exploratory data mining, curbing hindsight bias and selective reporting.'],
          [1, 'medium', 'hr', 'Describe how you handle unexpected experimental results that contradict your initial hypothesis.', 'Audit instrumentation, controls, and data pipelines first to rule out artifacts; if valid, analyze underlying mechanisms objectively and refine the hypothesis rather than discarding valid data.'],
        ],
      },
      {
        name: 'Applied Quantitative & Lab Analysis',
        description: 'Spectroscopy, calibration curves, error propagation, and lab safety.',
        topics: ['Calibration & Error Analysis', 'Laboratory Safety & QA'],
        mcqs: [
          [0, 'easy', 'technical', 'According to Beer-Lambert Law, absorbance in UV-Vis spectroscopy is directly proportional to:', ['Wavelength squared', 'Analyte concentration and optical path length', 'Room pressure', 'Cuvette weight'], 1],
          [0, 'medium', 'technical', 'Why should a standard calibration curve be prepared with blank-corrected known concentrations?', ['To decorate lab notebooks', 'To account for solvent/reagent background signal and accurately interpolate unknown concentrations', 'To bypass instruments', 'To reduce molar mass'], 1],
          [1, 'easy', 'technical', 'When diluting concentrated acid in a chemistry lab, what is the safe rule?', ['Add water rapidly to acid', 'Always add acid slowly to water while stirring', 'Mix in a sealed bottle', 'Heat acid first'], 1],
          [0, 'medium', 'technical', 'What is the difference between random error and systematic error?', ['Random error causes scatter around the mean; systematic error causes consistent directional bias', 'Systematic error vanishes by averaging', 'Random error is caused only by broken scales', 'They are identical'], 0],
          [1, 'hard', 'technical', 'Why is extrapolating a calibration curve far beyond its highest standard concentration risky?', ['Detectors may saturate and deviate from linearity at high concentrations', 'Units change automatically', 'R² becomes negative', 'Solvents evaporate instantly'], 0],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain how standard deviation and standard error of the mean (SEM) differ.', 'Standard deviation quantifies variability among individual observations in a sample. Standard error estimates how precisely the sample mean estimates the true population mean (SD / sqrt(n)).'],
          [1, 'medium', 'technical', 'What information is contained in a Safety Data Sheet (SDS), and when should researchers consult it?', 'An SDS details chemical hazards, PPE requirements, handling/storage rules, first-aid measures, and spill/disposal procedures—consulted before ordering or handling any unfamiliar reagent.'],
          [0, 'hard', 'technical', 'How do you identify and troubleshoot non-linearity in an analytical calibration curve?', 'Check dilution accuracy, verify cuvette/wavelength cleanliness, inspect for inner-filter/detector saturation at high concentrations, and narrow or adjust the working dynamic range.'],
        ],
      },
    ],
  },
  {
    streamName: 'Education & Teaching',
    subjects: [
      {
        name: 'Pedagogy & Curriculum Design',
        description: 'Bloom taxonomy, differentiated instruction, active learning, and lesson planning.',
        topics: ['Learning Objectives & Bloom’s Taxonomy', 'Inclusive & Active Instruction'],
        mcqs: [
          [0, 'easy', 'technical', 'In Bloom’s Revised Taxonomy, which cognitive level represents the highest-order thinking skill?', ['Remembering', 'Applying', 'Analyzing', 'Creating'], 3],
          [0, 'medium', 'technical', 'What is "Backward Design" in curriculum planning?', ['Teaching the final chapter first', 'Defining desired learning outcomes first, then assessments, then instructional activities', 'Grading without rubrics', 'Skipping lesson objectives'], 1],
          [1, 'easy', 'technical', 'What does differentiated instruction aim to achieve in a diverse classroom?', ['Giving every student identical worksheets', 'Adapting content, process, or products to match varied learner readiness and needs', 'Lowering academic standards', 'Removing group work'], 1],
          [1, 'medium', 'technical', 'How does instructional scaffolding support learners tackling complex concepts?', ['Completing homework for them', 'Providing temporary structured support (models, prompts, checklists) and gradually fading it as mastery grows', 'Giving surprise final exams', 'Banning questions'], 1],
          [1, 'hard', 'hr', 'How should a teacher adapt mid-lesson when formative checks show half the class misunderstood a core step?', ['Keep rushing to finish slides', 'Pause, diagnose the misconception using a quick check or peer explanation, reteach via an alternate analogy, and verify before advancing', 'Assign detention', 'Skip the topic permanently'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Write a measurable learning objective using Bloom’s Taxonomy and explain why measurable verbs matter.', 'For example: "Students will analyze two sorting algorithms by comparing their time complexity on sample inputs." Measurable verbs like analyze or design make alignment between teaching and assessment clear.'],
          [1, 'medium', 'technical', 'Describe three active learning strategies that increase engagement in large classrooms.', 'Think-Pair-Share discussions, brief concept-check polls with peer instruction, and guided problem-solving stations where students apply ideas immediately.'],
          [1, 'medium', 'hr', 'How do you build an inclusive, psychologically safe classroom where hesitant students feel comfortable asking questions?', 'Normalize mistakes as part of learning, wait patiently after asking questions, offer low-stakes participation channels, and respond respectfully to every attempt.'],
        ],
      },
      {
        name: 'Assessment & Classroom Management',
        description: 'Formative vs summative evaluation, rubrics, constructive feedback, and behavior support.',
        topics: ['Formative & Rubric Assessment', 'Classroom Environment & Feedback'],
        mcqs: [
          [0, 'easy', 'technical', 'What distinguishes formative assessment from summative assessment?', ['Formative monitors learning continuously to guide instruction; summative evaluates mastery at the end of a unit', 'Formative always counts for 100% of final grade', 'Summative uses no grading criteria', 'They are identical'], 0],
          [0, 'medium', 'technical', 'Why do analytic grading rubrics improve fairness for essays and projects?', ['They hide expectations', 'They break performance into explicit criteria and proficiency levels, reducing subjective bias', 'They eliminate written feedback', 'They curve grades arbitrarily'], 1],
          [1, 'easy', 'hr', 'What characterizes constructive student feedback?', ['Vague praise like "good job" only', 'Specific, timely observations tied to criteria with clear next steps for improvement', 'Publicly shaming errors', 'Delayed by three months'], 1],
          [1, 'medium', 'hr', 'What is the most effective proactive strategy for maintaining positive classroom behavior?', ['Waiting for chaos then punishing', 'Co-creating clear, consistent routines and expectations while building positive relationships', 'Yelling continuously', 'Removing breaks'], 1],
          [0, 'hard', 'technical', 'What does item analysis on a multiple-choice exam reveal to an educator?', ['Classroom seating chart', 'Item difficulty and whether distractors misled strong vs. struggling students, flagging flawed questions', 'Student attendance', 'Textbook pricing'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Compare Norm-Referenced and Criterion-Referenced assessments.', 'Norm-referenced compares a student’s score against peers (percentiles). Criterion-referenced measures mastery against predefined learning standards regardless of how peers perform.'],
          [1, 'medium', 'hr', 'How do you manage a disruptive student respectfully without derailing instruction for the whole class?', 'Use calm non-verbal cues or proximity first, redirect privately rather than creating a public power struggle, restate clear expectations, and follow up one-on-one after class.'],
          [0, 'hard', 'technical', 'How can exit tickets at the end of a 50-minute lesson inform your next day’s teaching?', 'By reviewing 1–2 quick conceptual responses right after class, you identify common misconceptions and regroup or tailor tomorrow’s warm-up immediately.'],
        ],
      },
    ],
  },
  {
    streamName: 'Design & Fashion',
    subjects: [
      {
        name: 'UI/UX Design & Visual Systems',
        description: 'User research, wireframing, visual hierarchy, accessibility contrast, and design systems.',
        topics: ['UX Research & Information Architecture', 'Visual Hierarchy & Accessibility'],
        mcqs: [
          [0, 'easy', 'technical', 'What is the primary goal of low-fidelity wireframing early in UX design?', ['Finalizing brand gradients', 'Validating layout structure, user flows, and content hierarchy quickly before visual polish', 'Writing CSS animations', 'Choosing stock photos'], 1],
          [0, 'medium', 'technical', 'In Hick’s Law, how does increasing the number of unorganized choices affect user decision time?', ['Reduces decision time to zero', 'Increases the time required to make a decision', 'Improves readability automatically', 'Removes accessibility rules'], 1],
          [1, 'easy', 'technical', 'Why is WCAG color contrast compliance important in digital interfaces?', ['It boosts server RAM', 'It ensures text and controls remain legible for users with low vision or color blindness', 'It speeds up JPEG compression', 'It removes the need for typography'], 1],
          [1, 'medium', 'technical', 'What is a Design System?', ['A single Photoshop banner', 'A shared library of reusable UI components, design tokens, and usage guidelines ensuring product consistency', 'A database backup tool', 'An HTML tag'], 1],
          [0, 'hard', 'hr', 'When usability testing reveals users struggle with a layout you personally love, how should you respond?', ['Tell users they clicked wrong', 'Treat test findings objectively, analyze where mental models clashed, and iterate on the design', 'Delete usability recordings', 'Add tooltip tutorials everywhere instead of fixing UX'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between UI design and UX design.', 'UX focuses on the end-to-end user journey, research, information architecture, and usability. UI focuses on the visual presentation, typography, color, spacing, and interactive states of the interface.'],
          [1, 'medium', 'technical', 'How do Gestalt principles such as Proximity and Similarity help users scan a complex screen?', 'Proximity groups related controls visually so users infer relationships immediately; Similarity signals shared function across consistent cards, buttons, and icons.'],
          [0, 'hard', 'technical', 'Walk through how you conduct a moderated usability test with 5 participants.', 'Define realistic task scenarios without leading hints, observe where users hesitate or misclick while thinking aloud, capture severity-ranked friction points, and turn insights into targeted design fixes.'],
        ],
      },
      {
        name: 'Fashion Merchandising & Textile Fundamentals',
        description: 'Fabric properties, seasonal assortment planning, trend forecasting, and costing.',
        topics: ['Textiles & Garment Construction', 'Merchandising & Assortment Planning'],
        mcqs: [
          [0, 'easy', 'technical', 'Which natural fiber is prized for breathability and moisture absorption in warm-weather apparel?', ['Polyester', 'Cotton', 'Nylon', 'Acrylic'], 1],
          [0, 'medium', 'technical', 'What distinguishes knitted fabrics from woven fabrics?', ['Knits interloop yarn offering natural stretch; wovens interlace warp and weft threads for structure', 'Wovens use no yarn', 'Knits cannot be dyed', 'They have identical drape'], 0],
          [1, 'easy', 'technical', 'In fashion retail, what does "Open-to-Buy (OTB)" budget help merchandisers control?', ['Sewing machine speed', 'Planned inventory purchasing budget relative to forecasted sales and current stock', 'Runway lighting', 'Mannequin height'], 1],
          [1, 'medium', 'technical', 'What is a garment "Tech Pack" used for during production?', ['Customer receipts', 'A detailed blueprint specifying measurements, fabrics, trims, stitching, and construction tolerances for factories', 'Social media ads', 'Shipping labels'], 1],
          [1, 'hard', 'technical', 'Why do apparel brands track Sell-Through Rate weekly during a season?', ['To count thread spools', 'To measure how quickly stocked units sell so markdowns or reorders happen before end-of-season overstock', 'To calculate fabric GSM', 'To approve logos'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain why fabric GSM (grams per square meter) matters when selecting materials for a garment line.', 'GSM indicates fabric weight and density, directly affecting drape, durability, seasonal suitability, warmth, and costing.'],
          [1, 'medium', 'technical', 'How do merchandisers balance core staple styles and high-fashion trend pieces in a seasonal assortment?', 'Anchor volume and predictable margin with proven core basics while allocating a controlled share of OTB to trend-led capsules tested through early sell-through indicators.'],
          [0, 'medium', 'hr', 'How do you handle tight production deadlines when a fabric mill reports a dye-lot mismatch?', 'Assess severity against brand tolerance immediately, inspect lab-dip options or alternate mills, communicate transparent timeline impact to buyers, and prevent unapproved defects from shipping.'],
        ],
      },
    ],
  },
  {
    streamName: 'Media, Journalism & Communication',
    subjects: [
      {
        name: 'Journalism Ethics & Editorial Writing',
        description: 'Inverted pyramid structure, fact-checking, attribution, and defamation awareness.',
        topics: ['News Writing & Verification', 'Media Law & Editorial Ethics'],
        mcqs: [
          [0, 'easy', 'technical', 'Why is the Inverted Pyramid structure widely used in breaking news reporting?', ['To hide the main point until the last line', 'To present the most essential facts (who, what, where, when, why) first so readers grasp key news immediately', 'To avoid headlines', 'To double word count'], 1],
          [0, 'medium', 'technical', 'What is the purpose of multi-source verification before publishing an investigative claim?', ['To delay competitors', 'To confirm accuracy independently and protect credibility against misinformation or single-source bias', 'To increase ad clicks', 'To omit attribution'], 1],
          [1, 'easy', 'technical', 'What distinguishes "On the Record" from "Off the Record" in journalistic interviews?', ['On the record allows quoting with full attribution; off the record cannot be published', 'Both mean publish anonymously', 'Off the record requires video', 'They mean the same thing'], 0],
          [1, 'medium', 'technical', 'What legal risk arises when publishing false, unverified statements that damage a person’s or company’s reputation?', ['Copyright fair use', 'Defamation / Libel', 'Editorial privilege', 'Public domain'], 1],
          [1, 'hard', 'hr', 'If a major factual error is discovered after publishing a story online, what is the ethical journalistic response?', ['Silently delete the paragraph without noting it', 'Correct the error promptly and publish a transparent editor’s correction note explaining what changed', 'Blame the copy editor publicly', 'Disable comments only'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain the difference between hard news reporting and feature writing.', 'Hard news prioritizes timely, concise, objective delivery of urgent facts via inverted pyramid. Feature writing explores human-interest angles, depth, narrative pacing, and context.'],
          [0, 'medium', 'technical', 'How do you verify user-generated photos or videos circulating on social media during breaking events?', 'Reverse-image search for earlier appearances, check metadata/weather/landmarks for geolocation and time consistency, and contact the original uploader before reporting.'],
          [1, 'medium', 'hr', 'Describe how you interview a reluctant source sensitively while still seeking accountability.', 'Prepare thoroughly, start with factual non-confrontational context, listen respectfully, ask clear evidence-based follow-ups, and give a fair opportunity to respond to specific allegations.'],
        ],
      },
      {
        name: 'Public Relations & Digital Storytelling',
        description: 'Press releases, crisis communication, audience framing, and brand narratives.',
        topics: ['PR Strategy & Crisis Response', 'Cross-Platform Storytelling'],
        mcqs: [
          [0, 'easy', 'technical', 'What are the core elements of an effective press release?', ['Fictional quotes and all-caps text', 'Clear headline, newsworthy lead, concise supporting facts, attributable quote, and media contact', 'Ten pages of jargon', 'No date or source'], 1],
          [0, 'medium', 'hr', 'During a corporate PR crisis, what is the first communication rule?', ['Go silent for two weeks', 'Acknowledge the situation promptly with verified facts, empathy, and clear next-step updates', 'Delete all social accounts', 'Blame customers'], 1],
          [1, 'easy', 'technical', 'Why must messaging be adapted across print, broadcast, and short-form digital platforms?', ['Each medium has distinct audience attention patterns, visual constraints, and pacing', 'Print forbids headlines', 'Digital has no character limits', 'Broadcast uses no scripts'], 0],
          [0, 'medium', 'technical', 'What differentiates Earned Media from Paid Media in PR?', ['Earned media is unpaid editorial/press coverage gained through newsworthiness; paid media is sponsored placement', 'Paid media is free', 'Earned media means banner ads', 'They are identical'], 0],
          [1, 'hard', 'technical', 'How do PR teams measure campaign effectiveness beyond raw impression counts?', ['Font choices', 'Share of voice, message pull-through, sentiment quality, referral traffic, and stakeholder outcomes', 'Paper weight', 'Number of emails sent'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Compare Owned, Earned, and Paid media in an integrated communication campaign.', 'Owned media includes channels you control (website, newsletter); Earned media is organic press/word-of-mouth coverage; Paid media is sponsored advertising used to amplify reach.'],
          [0, 'medium', 'hr', 'Outline a 24-hour crisis communication checklist for an organization facing a service outage or product issue.', 'Gather verified facts internally, align leadership on a single accurate holding statement, communicate early with affected users/media with empathy, provide regular status updates, and share post-incident remediation.'],
          [1, 'medium', 'technical', 'How do you pitch a story angle to a busy journalist so it stands out?', 'Research the journalist’s recent beat, lead with a timely hook or fresh data relevant to their readers in a 3-sentence email, and offer immediate expert access.'],
        ],
      },
    ],
  },
  {
    streamName: 'Hotel Management & Hospitality',
    subjects: [
      {
        name: 'Front Office & Guest Relations',
        description: 'Reservation lifecycle, RevPAR/ADR metrics, check-in standards, and service recovery.',
        topics: ['Front Office Operations & KPIs', 'Service Recovery & Guest Excellence'],
        mcqs: [
          [0, 'easy', 'technical', 'What are the four stages of the traditional Hotel Guest Cycle?', ['Booking, Cooking, Cleaning, Leaving', 'Pre-Arrival, Arrival, Occupancy, Departure', 'Marketing, Staffing, Billing, Auditing', 'Check-in, Dining, Spa, Parking'], 1],
          [0, 'medium', 'technical', 'How is RevPAR (Revenue Per Available Room) calculated?', ['Total F&B sales / guests', 'Rooms Revenue / Total Available Rooms (or Occupancy % × ADR)', 'ADR + Occupancy %', 'Total Staff / Rooms'], 1],
          [1, 'easy', 'hr', 'In hospitality service recovery, what does the LEARN model emphasize first when a guest complains?', ['Lecture the guest', 'Listen attentively without interrupting and empathize sincerely', 'Ignore the feedback', 'Offer excuses'], 1],
          [0, 'medium', 'technical', 'What does "Overbooking" risk if front-office forecasting is mismanaged?', ['Lower laundry costs', 'Walking confirmed guests to partner hotels and damaging brand trust', 'Empty lobby', 'Higher ADR automatically'], 1],
          [1, 'hard', 'hr', 'How should a front-desk associate handle a VIP guest whose reserved suite is temporarily delayed in housekeeping?', ['Tell them to sit and wait without explanation', 'Apologize warmly, offer complimentary lounge refreshment, coordinate priority housekeeping turnaround, or arrange an immediate comparable upgrade', 'Blame housekeeping loudly', 'Cancel the reservation'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain Occupancy Rate, Average Daily Rate (ADR), and RevPAR and how they relate.', 'Occupancy measures % of available rooms sold; ADR measures average revenue per occupied room; RevPAR combines both (Occupancy × ADR) to show overall room inventory monetization.'],
          [1, 'medium', 'hr', 'Walk through a service recovery situation where a guest received the wrong room type late at night.', 'Listen empathetically, apologize sincerely without blaming colleagues, immediately check for an accurate/upgraded room, arrange luggage assistance and a thoughtful recovery gesture, and follow up the next morning.'],
          [0, 'hard', 'technical', 'Why is seamless coordination between Front Office and Housekeeping essential for guest satisfaction?', 'Real-time room-status updates prevent check-in delays, ensure special requests (cribs, allergies, VIP amenities) are fulfilled before arrival, and maximize same-day turnaround.'],
        ],
      },
      {
        name: 'Food & Beverage Service & Hygiene',
        description: 'HACCP food safety, menu engineering, table service standards, and inventory control.',
        topics: ['Food Safety & HACCP', 'F&B Service & Cost Control'],
        mcqs: [
          [0, 'easy', 'technical', 'What does HACCP stand for in food safety management?', ['Hospitality And Culinary Cost Plan', 'Hazard Analysis and Critical Control Points', 'Hotel Accounting Control Procedure', 'Hygiene Audit Checklist Protocol'], 1],
          [0, 'medium', 'technical', 'What is the temperature "Danger Zone" where foodborne bacteria multiply rapidly?', ['0°C to 4°C', '5°C to 60°C (41°F to 140°F)', '75°C to 100°C', '-18°C to -5°C'], 1],
          [1, 'easy', 'technical', 'Which inventory rotation method ensures older perishable stock is used before newer deliveries?', ['LIFO', 'FIFO (First-In, First-Out)', 'Random Pick', 'JIT only'], 1],
          [1, 'medium', 'technical', 'In menu engineering, a dish with high popularity and high profitability is classified as a:', ['Dog', 'Plowhorse', 'Star', 'Puzzle'], 2],
          [1, 'hard', 'hr', 'If a guest informs you of a severe peanut allergy while ordering, what must the server and kitchen do?', ['Guess whether sauce has nuts', 'Alert the chef/manager immediately, verify every ingredient, use sanitized prep tools, and serve separately with clear allergy confirmation', 'Pick nuts off the plate', 'Tell them all food is nut-free'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain cross-contamination in commercial kitchens and three ways to prevent it.', 'Cross-contamination transfers pathogens from raw food/surfaces to ready-to-eat food. Prevent it using color-coded cutting boards, separate raw/cooked storage (raw below cooked), and strict handwashing/sanitizing between tasks.'],
          [1, 'medium', 'technical', 'How does Food Cost Percentage impact restaurant profitability?', 'Food Cost % = (Cost of Ingredients Sold / Food Revenue) × 100. Controlling portion sizes, waste, and supplier yields keeps food cost within target margins alongside labor and overhead.'],
          [1, 'medium', 'hr', 'How do you manage a busy dining room smoothly when unexpected staff shortages occur during peak dinner service?', 'Reassign sections clearly, set realistic wait expectations warmly at the host stand, streamline communication with the kitchen pass, and support teammates proactively.'],
        ],
      },
    ],
  },
  {
    streamName: 'Agriculture & Allied Sciences',
    subjects: [
      {
        name: 'Agronomy & Soil Science',
        description: 'Soil pH, NPK nutrients, crop rotation, irrigation efficiency, and sustainable yields.',
        topics: ['Soil Health & Fertility', 'Cropping Systems & Irrigation'],
        mcqs: [
          [0, 'easy', 'technical', 'Which three primary macronutrients are represented by NPK fertilizers?', ['Nickel, Phosphorus, Krypton', 'Nitrogen, Phosphorus, Potassium', 'Sodium, Platinum, Potassium', 'Nitrogen, Lead, Calcium'], 1],
          [0, 'medium', 'technical', 'Why is crop rotation with legumes beneficial for soil fertility?', ['Legumes remove all moisture', 'Rhizobium bacteria in legume root nodules fix atmospheric nitrogen into plant-usable forms', 'Legumes increase salinity', 'They eliminate sunlight'], 1],
          [1, 'easy', 'technical', 'Which irrigation method delivers water slowly directly to the crop root zone with minimal evaporation loss?', ['Flood Irrigation', 'Drip Irrigation', 'Furrow Flooding', 'Unlined Canal'], 1],
          [0, 'medium', 'technical', 'How does soil organic matter improve crop resilience?', ['Hardens soil into concrete', 'Improves soil structure, water-holding capacity, cation exchange, and beneficial microbial activity', 'Eliminates earthworms', 'Increases erosion'], 1],
          [1, 'hard', 'technical', 'What problem does excessive flood irrigation combined with poor drainage frequently cause in arid regions?', ['Increased nitrogen fixation', 'Waterlogging and secondary soil salinization', 'Instant humus formation', 'Higher soil aeration'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain why soil testing before fertilizer application benefits both yield and farm economics.', 'Soil testing quantifies existing nutrient levels, pH, and organic carbon so farmers apply precise nutrient ratios rather than over-applying costly fertilizers or missing deficiencies.'],
          [1, 'medium', 'technical', 'Compare Drip Irrigation and Sprinkler Irrigation across crop suitability and water efficiency.', 'Drip delivers targeted water at low pressure directly to roots (90%+ efficiency, ideal for row/orchard crops). Sprinklers simulate rainfall over broader field crops with slightly higher wind/evaporation loss.'],
          [0, 'hard', 'technical', 'How do you reclaim or manage acidic vs. alkaline/sodic soils?', 'Acidic soils are amended with agricultural lime (CaCO3) to raise pH; sodic/alkaline soils are treated with gypsum (CaSO4) alongside adequate drainage to displace sodium and leach salts.'],
        ],
      },
      {
        name: 'Crop Protection & Agribusiness',
        description: 'Integrated Pest Management (IPM), post-harvest storage, and agricultural value chains.',
        topics: ['Integrated Pest Management', 'Post-Harvest & Agribusiness'],
        mcqs: [
          [0, 'easy', 'technical', 'What is the core philosophy of Integrated Pest Management (IPM)?', ['Weekly blanket chemical spraying', 'Combining biological, cultural, mechanical, and targeted chemical tools only above economic thresholds', 'Ignoring pest outbreaks', 'Burning entire fields'], 1],
          [0, 'medium', 'technical', 'What does "Economic Threshold Level (ETL)" signify in IPM?', ['Total farm land price', 'Pest density at which control action should be taken to prevent pest population from reaching economic injury level', 'Tractor fuel cost', 'Seed packet weight'], 1],
          [1, 'easy', 'technical', 'Why must harvested cereal grains be dried to safe moisture levels before storage?', ['To increase grain weight', 'To prevent fungal mold growth, mycotoxin contamination, and insect spoilage', 'To speed germination in silos', 'To change grain color'], 1],
          [1, 'medium', 'technical', 'How do Farmer Producer Organizations (FPOs) strengthen smallholder farmers?', ['By raising middleman fees', 'By pooling input purchases, storage, grading, and collective market bargaining power', 'By banning crop insurance', 'By restricting irrigation'], 1],
          [0, 'hard', 'technical', 'Why does rotating pesticides with different Modes of Action (MoA) matter?', ['It changes spray bottle colors', 'It delays pest genetic resistance buildup', 'It doubles residue levels', 'It eliminates protective gear'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Outline the four main pillars of Integrated Pest Management (IPM).', 'Prevention/cultural practices (resistant varieties, crop rotation), regular field monitoring against economic thresholds, biological/mechanical controls, and judicious targeted chemical intervention as a last resort.'],
          [1, 'medium', 'technical', 'Describe major causes of post-harvest losses in perishable horticulture and practical mitigations.', 'Losses stem from mechanical bruising, improper temperature/humidity, and delayed transport. Mitigate via careful harvesting, pre-cooling/cold chain storage, proper grading/crates, and value-added processing.'],
          [1, 'medium', 'hr', 'How would you persuade hesitant farmers to adopt a new water-saving or soil-testing practice?', 'Build trust by listening to local constraints, demonstrate results on a small side-by-side pilot plot, present clear cost-benefit numbers, and provide hands-on guidance.'],
        ],
      },
    ],
  },
  {
    streamName: 'Government & Competitive Exams',
    subjects: [
      {
        name: 'Polity, Governance & Current Affairs',
        description: 'Constitutional institutions, federalism, parliamentary process, and policy analysis.',
        topics: ['Constitutional Institutions & Federalism', 'Public Policy & Interview Articulation'],
        mcqs: [
          [0, 'easy', 'technical', 'Which constitutional body conducts free and fair parliamentary and state assembly elections in India?', ['NITI Aayog', 'Election Commission of India', 'Finance Commission', 'CVC'], 1],
          [0, 'medium', 'technical', 'What is the primary role of the Finance Commission?', ['Managing military defense', 'Recommending vertical and horizontal distribution of tax revenues between Union and States', 'Conducting civil service exams', 'Passing criminal statutes'], 1],
          [1, 'easy', 'technical', 'In parliamentary governance, to whom is the Council of Ministers collectively responsible?', ['Supreme Court', 'The directly elected lower house (Lok Sabha)', 'State Governors', 'Civil Service Board'], 1],
          [0, 'medium', 'technical', 'What distinguishes a Money Bill from an Ordinary Bill in parliamentary procedure?', ['Money Bills require local municipal votes', 'Money Bills deal exclusively with taxation/public expenditure and require Speaker certification with limited upper-house powers', 'Ordinary Bills cannot be amended', 'Money Bills bypass presidential assent'], 1],
          [1, 'hard', 'hr', 'In a competitive exam personality/interview board, how should you answer a question on a controversial public policy?', ['Take an aggressive partisan stance', 'Present balanced arguments covering objectives, implementation challenges, and constructive, evidence-based reforms calmly', 'Refuse to answer any policy question', 'Quote unverified rumors'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'Explain Cooperative Federalism with two practical institutional examples.', 'Cooperative federalism emphasizes collaborative governance between central and state governments—exemplified by the GST Council and NITI Aayog working jointly on fiscal and developmental priorities.'],
          [1, 'medium', 'hr', 'Why do you want to join public/government service, and what qualities prepare you for administrative responsibility?', 'Articulate a grounded commitment to public impact, integrity, empathy, analytical decision-making under pressure, and adaptability supported by real academic or community experiences.'],
          [1, 'hard', 'technical', 'How can digital governance (e-Governance) improve public service delivery while avoiding digital exclusion?', 'Online portals and direct benefit transfers cut middlemen and delays, while assisted service centers, multilingual interfaces, and offline fallback mechanisms ensure rural and elderly citizens are not excluded.'],
        ],
      },
      {
        name: 'General Studies & Analytical Essay',
        description: 'Balanced issue analysis, economic/social development, and ethical case reasoning.',
        topics: ['Structured Issue Analysis', 'Administrative Ethics & Case Studies'],
        mcqs: [
          [0, 'easy', 'technical', 'Which structure keeps an analytical General Studies answer clear and high-scoring?', ['Single two-page paragraph', 'Concise introduction, multi-dimensional body (social/economic/governance), and forward-looking conclusion', 'Bullet fragments without context', 'Poetic metaphors only'], 1],
          [0, 'medium', 'technical', 'Why are multi-stakeholder perspectives valuable in public policy essays?', ['They add random word count', 'Policies affect citizens, administrators, businesses, and environment differently, requiring balanced trade-offs', 'They avoid mentioning facts', 'They replace conclusions'], 1],
          [1, 'easy', 'hr', 'What does "Probity in Governance" primarily require from civil servants?', ['Blind obedience without records', 'Uprightness, transparency, accountability, and freedom from corruption in public office', 'Fast informal verbal deals', 'Avoiding public audits'], 1],
          [1, 'medium', 'hr', 'If a senior official verbally asks you to bypass mandatory tender rules during a routine procurement, what is the proper course?', ['Comply silently', 'Politely request written orders citing statutory rules and follow established procurement procedures', 'Resign immediately without documenting', 'Leak files to social media'], 1],
          [0, 'hard', 'technical', 'Why must GDP growth metrics be paired with Human Development indicators (health, education, equity) when assessing progress?', ['GDP ignores currency', 'Aggregate income growth alone does not guarantee broad improvements in quality of life or capability access', 'HDI replaces budgets', 'GDP counts only agriculture'], 1],
        ],
        texts: [
          [0, 'easy', 'technical', 'How do you structure a balanced essay on "Technology and Employment"?', 'Cover opportunities (new roles, productivity, remote access), transition challenges (automation displacement, skill gaps), and actionable policy responses (reskilling, digital literacy, social safety nets).'],
          [1, 'medium', 'hr', 'Resolve this ethical dilemma: Relief supplies are limited after a flood, and a local leader demands priority allocation for their ward over harder-hit areas.', 'Base distribution strictly on objective need and vulnerability assessments, communicate criteria transparently to leaders and residents, and prioritize life-saving access without political favoritism.'],
          [0, 'hard', 'technical', 'Why is local self-government (Panchayati Raj / Municipalities) vital for grassroots development?', 'Decentralized local bodies understand community priorities directly, enable participatory budgeting, and improve accountability when backed by adequate funds, functions, and functionaries.'],
        ],
      },
    ],
  },
];

module.exports = CURRICULUM_PART_3;
