/**
 * Priority 3 – Part A (Option A Minimum-Coverage: 10 streams x 2 subjects x [+3 MCQ, +5 Text] = 160 Qs)
 * Streams 1–10: Engineering, Electronics & Telecommunications, Mechanical Engineering,
 * Civil Engineering, Electrical Engineering, Marketing & Sales, Arts & Humanities,
 * Psychology, Law & Legal Studies, Medical & Healthcare.
 */

module.exports = [
  {
    streamName: 'Engineering',
    subjects: [
      {
        name: 'Engineering Mathematics & Modeling',
        mcqs: [
          ['Linear Algebra & Calculus', 'easy', 'technical', 'For a real square matrix A to have a unique inverse A^-1, what must hold for det(A)?', ['det(A) != 0', 'A must be symmetric', 'det(A) = 0', 'All entries equal 1'], 0],
          ['Numerical Methods & Optimization', 'medium', 'technical', 'Which root-finding method converges quadratically near a simple root using tangent derivatives f\'(x)?', ['Bisection Method', 'Secant Method', 'Monte Carlo Sampling', 'Newton-Raphson Method'], 3],
          ['Linear Algebra & Calculus', 'hard', 'technical', 'When solving Ax = b numerically with a very large Condition Number cond(A), what happens?', ['Matrix dimensions double', 'Eigenvalues vanish', 'Small rounding or measurement noise in b causes large sensitivity errors in x', 'Solution stops existing'], 2],
        ],
        texts: [
          ['Linear Algebra & Calculus', 'easy', 'technical', 'Explain the physical or geometric meaning of Eigenvalues and Eigenvectors for a linear system.', 'An eigenvector keeps its spatial direction under linear transformation A (Av = λv), while its eigenvalue λ scales its magnitude—essential in structural vibration modes, stability, and PCA dimensionality reduction.'],
          ['Numerical Methods & Optimization', 'medium', 'technical', 'Compare local minima versus global minima in nonlinear engineering optimization.', 'A local minimum minimizes the objective only within a small neighborhood where gradient is zero, whereas the global minimum yields the lowest cost across the entire feasible design domain. Multi-start initializations or convex formulations avoid getting trapped in poor local optima.'],
          ['Linear Algebra & Calculus', 'hard', 'technical', 'Compare Gauss-Seidel iterative solvers with direct LU decomposition for massive sparse FEA/CFD linear systems.', 'LU decomposition solves once directly and allows fast back-substitution across multiple loads, but suffers memory fill-in on huge 3D meshes. Iterative solvers like Gauss-Seidel/CG use minimal memory on sparse matrices when diagonal dominance/conditioning holds.'],
          ['Numerical Methods & Optimization', 'medium', 'technical', 'How do Boundary Conditions and Initial Conditions uniquely specify a Partial Differential Equation solution?', 'Initial conditions define system state across space at t = 0 (e.g., initial temperature), while boundary conditions constrain behavior along spatial edges (fixed value Dirichlet or flux Neumann), making transient physics well-posed.'],
          ['Numerical Methods & Optimization', 'hard', 'technical', 'Explain why discretization step size (mesh/time dt) involves a trade-off between truncation error, stability, and compute cost.', 'Finer grids reduce truncation error and satisfy CFL numerical stability bounds, yet raise compute runtime and floating-point accumulation unless adaptive meshing or implicit schemes balance accuracy and budget.'],
        ],
      },
      {
        name: 'Systems Engineering & Problem Solving',
        mcqs: [
          ['Requirements & Trade-Offs', 'easy', 'technical', 'Which engineering document traces every stakeholder requirement down to design modules and verification tests?', ['Packing Slip', 'Requirements Traceability Matrix (RTM)', 'Bill of Materials', 'Shift Roster'], 1],
          ['Reliability & Failure Analysis', 'medium', 'technical', 'In FMEA (Failure Modes and Effects Analysis), how is RPN (Risk Priority Number) computed?', ['Severity × Occurrence × Detection', 'Severity + Occurrence + Cost', 'MTBF / MTTR', 'Cost / Reliability'], 0],
          ['Reliability & Failure Analysis', 'hard', 'technical', 'If two identical independent subsystems with reliability R = 0.9 are placed in active parallel redundancy, what is system reliability?', ['0.90', '0.95', '0.81', '0.99'], 3],
        ],
        texts: [
          ['Requirements & Trade-Offs', 'easy', 'technical', 'Compare Functional Verification and System Validation in the V-Model.', 'Verification checks "did we build the system right?" against technical specs through unit/bench tests. Validation checks "did we build the right system?" against real end-user operational needs.'],
          ['Reliability & Failure Analysis', 'medium', 'technical', 'Distinguish between Root Cause Analysis (5 Whys / Fishbone) and applying a quick symptom workaround.', 'A quick patch clears immediate downtime (restarting a pump), whereas Root Cause Analysis peels back causal layers via 5 Whys or Ishikawa diagrams to fix the underlying wear, sensor drift, or design flaw permanently.'],
          ['Requirements & Trade-Offs', 'hard', 'technical', 'Explain Trade-Off Studies (Weighted Decision Matrix) when optimizing battery weight, cost, and thermal safety.', 'Assign objective normalized weights to critical criteria (safety highest, then range, weight, cost), score candidate designs consistently using modeled data rather than gut feel, and run sensitivity checks on weight assumptions.'],
          ['Reliability & Failure Analysis', 'medium', 'technical', 'Compare MTBF (Mean Time Between Failures) and MTTR (Mean Time To Repair) in computing steady-state Availability.', 'MTBF measures average operational uptime between repairable faults; MTTR tracks average downtime to diagnose and restore service. Availability = MTBF / (MTBF + MTTR).'],
          ['Reliability & Failure Analysis', 'easy', 'hr', 'How do you mediate when mechanical and software teams disagree over whether a failure is hardware tolerance or firmware timing?', 'Convene both teams neutrally around shared telemetry/oscilloscope logs rather than blame, isolate variables jointly on a test rig, and track interface tolerances cleanly in updated specs.'],
        ],
      },
    ],
  },
  {
    streamName: 'Electronics & Telecommunications',
    subjects: [
      {
        name: 'Digital Electronics & Microprocessors',
        mcqs: [
          ['Combinational & Sequential Logic', 'easy', 'technical', 'How does a D Flip-Flop differ from a transparent D Latch regarding clock sensitivity?', ['Latches use analog voltages only', 'Latches store 8 bits automatically', 'Flip-flops trigger on clock edges; latches are level-sensitive while enabled', 'Flip-flops lack clocks'], 2],
          ['Microcontrollers & Interfacing', 'medium', 'technical', 'Which serial bus requires only two bidirectional lines (SDA and SCL) and supports multi-device addressing?', ['SPI', 'I2C', 'UART', 'Parallel ISA'], 1],
          ['Combinational & Sequential Logic', 'hard', 'technical', 'What causes Metastability in digital flip-flops crossing asynchronous clock domains?', ['Violating setup or hold timing windows around the clock edge causes output to hover unpredictably', 'Excess copper width', 'Missing pull-up resistors', 'Short circuit on ground pin'], 0],
        ],
        texts: [
          ['Combinational & Sequential Logic', 'easy', 'technical', 'Compare Combinational logic circuits and Sequential logic circuits with one example each.', 'Combinational outputs depend strictly on present inputs (e.g., multiplexer, adder). Sequential outputs depend on both present inputs and stored past state via memory elements (e.g., counters, FSMs).'],
          ['Microcontrollers & Interfacing', 'medium', 'technical', 'Compare UART, SPI, and I2C across wiring count, speed, and topology in embedded design.', 'UART is asynchronous point-to-point (TX/RX, moderate speed). I2C uses 2 addressed wires with open-drain pull-ups (moderate speed, multi-device). SPI uses 4 wires (MOSI/MISO/SCLK/CS) for full-duplex high-speed peripherals.'],
          ['Combinational & Sequential Logic', 'hard', 'technical', 'Why are two-flip-flop synchronizers used when passing single-bit control signals between unrelated clock domains?', 'A single sampling flip-flop can enter metastability on setup violation; adding a second flip-flop gives the first stage an entire clock period to settle stably before downstream logic reads the signal.'],
          ['Microcontrollers & Interfacing', 'medium', 'technical', 'Compare Polling versus Hardware Interrupts + DMA for reading high-rate ADC sensor streams on a microcontroller.', 'Polling wastes CPU cycles spinning on status flags and misses bursts. Interrupts wake CPU on events, while DMA transfers ADC samples directly to RAM without CPU overhead per sample.'],
          ['Microcontrollers & Interfacing', 'hard', 'technical', 'Why must shared embedded state modified by an Interrupt Service Routine (ISR) be declared `volatile` and read atomically?', '`volatile` prevents the compiler from caching stale register copies across loop reads, while brief interrupt masking or atomic locks prevent torn multi-byte reads mid-update.'],
        ],
      },
      {
        name: 'Signals, Systems & Communication',
        mcqs: [
          ['Signals & Sampling', 'easy', 'technical', 'According to the Nyquist-Shannon Sampling Theorem, what minimum sampling rate f_s prevents aliasing of a baseband signal with max frequency B?', ['f_s >= 10B', 'f_s >= B', 'f_s >= B/2', 'f_s >= 2B'], 3],
          ['Modulation & Wireless Communication', 'medium', 'technical', 'Why does OFDM (Orthogonal Frequency Division Multiplexing) tolerate multipath fading cleanly in Wi-Fi and 5G?', ['It eliminates antennas', 'Uses Morse pulses', 'Splits wide channels into narrow orthogonal subcarriers with cyclic prefixes preventing inter-symbol interference', 'Operates only below 1 kHz'], 2],
          ['Signals & Sampling', 'hard', 'technical', 'In Shannon-Hartley channel capacity C = B log2(1 + SNR), what limits infinite data rate when increasing bandwidth B indefinitely while signal power stays fixed?', ['FFT bins overflow', 'Total noise power N = N0*B rises linearly with B, lowering SNR asymptotically toward a finite power limit', 'Antennas turn DC', 'Wire thickness shrinks to zero'], 1],
        ],
        texts: [
          ['Signals & Sampling', 'easy', 'technical', 'Explain Aliasing and how an analog anti-aliasing low-pass filter prevents distortion before ADC sampling.', 'When frequencies above f_s/2 enter a sampler, they fold down into lower baseband frequencies irreversibly mimicking valid signals. An analog anti-aliasing low-pass filter attenuates out-of-band frequencies prior to sampling.'],
          ['Modulation & Wireless Communication', 'medium', 'technical', 'Compare Amplitude Shift Keying (ASK), PSK, and QAM in terms of spectral efficiency and SNR sensitivity.', 'ASK varies amplitude (simple, noise-sensitive); PSK encodes bits in carrier phase (constant envelope, good noise resilience); QAM modulates both amplitude and phase (high bits/symbol throughput, requiring higher SNR for dense constellations like 64-QAM).'],
          ['Signals & Sampling', 'medium', 'technical', 'Differentiate Time-Domain and Frequency-Domain signal analysis using Fourier Transforms.', 'Time domain displays amplitude variation moment by moment (transients, rise times). Fourier/frequency analysis decomposes signals into constituent frequencies, revealing bandwidth occupancy, harmonics, and narrowband interference invisible in raw waveforms.'],
          ['Modulation & Wireless Communication', 'hard', 'technical', 'Explain Link Budget calculation in wireless RF engineering.', 'Link Budget sums transmitter power, antenna gains, minus cable/connector losses, Free-Space Path Loss, fading margins, and interference to confirm received power exceeds receiver sensitivity reliably across target range.'],
          ['Signals & Sampling', 'hard', 'technical', 'Compare FIR and IIR digital filters regarding linear phase and stability.', 'FIR filters depend strictly on finite input samples, guarantee bounded stability, and easily achieve exact linear phase (no phase distortion). IIR filters use feedback poles for sharper roll-off with fewer taps/CPU cost, though requiring stability and non-linear phase checks.'],
        ],
      },
    ],
  },
  {
    streamName: 'Mechanical Engineering',
    subjects: [
      {
        name: 'Thermodynamics & Fluid Mechanics',
        mcqs: [
          ['Thermodynamic Cycles', 'easy', 'technical', 'Which law of thermodynamics defines Entropy and dictates that natural heat flows spontaneously from hotter to colder bodies?', ['Second Law', 'Boyles Law', 'Zeroth Law', 'First Law'], 0],
          ['Fluid Flow & Boundary Layers', 'medium', 'technical', 'Which dimensionless number compares inertial forces to viscous forces to predict laminar vs turbulent pipe flow?', ['Mach Number', 'Prandtl Number', 'Nusselt Number', 'Reynolds Number'], 3],
          ['Thermodynamic Cycles', 'hard', 'technical', 'If a Carnot heat engine operates between a 900 K hot reservoir and a 300 K cold sink, what is its maximum theoretical thermal efficiency?', ['50.0%', '75.0%', '66.7%', '33.3%'], 2],
        ],
        texts: [
          ['Thermodynamic Cycles', 'easy', 'technical', 'Compare the Brayton Cycle (gas turbines) and Rankine Cycle (steam power plants) across working fluids and phase change.', 'Rankine uses water undergoing liquid-vapor boiling and condensation (allowing tiny liquid pump work). Brayton uses single-phase gas compressed, heated at constant pressure, and expanded through a turbine with higher compressor work ratio.'],
          ['Fluid Flow & Boundary Layers', 'medium', 'technical', 'Explain Boundary Layer Separation along an airfoil or curved diffuser and why it degrades performance.', 'In an adverse pressure gradient (dp/dx > 0), slow fluid near the wall loses momentum and reverses, detaching the flow into turbulent wakes—causing sharp pressure drag spikes and aerodynamic lift stall.'],
          ['Fluid Flow & Boundary Layers', 'hard', 'technical', 'What is Cavitation in centrifugal pumps, and what Net Positive Suction Head (NPSH) condition prevents it?', 'Cavitation happens when local suction static pressure drops below the liquid’s vapor pressure, forming vapor bubbles that implode violently against impellers causing pitting and vibration. Keep available NPSH safely above pump required NPSH.'],
          ['Thermodynamic Cycles', 'medium', 'technical', 'Why does regenerative feedwater heating or turbocharger intercooling improve real cycle efficiency?', 'Regeneration raises boiler feedwater temperature using extracted turbine steam (raising average heat-addition temperature), while intercooling lowers gas temperature between compression stages, reducing net compression work.'],
          ['Fluid Flow & Boundary Layers', 'hard', 'technical', 'Explain Bernoulli’s Equation assumptions and three real-world situations where incompressible frictionless flow fails.', 'Bernoulli assumes steady, incompressible, inviscid (zero viscosity), irrotational flow along a streamline without shaft work/heat transfer. It breaks across pumps/turbines, viscous boundary layers/major pipe friction losses, and compressible shockwaves (Mach > 0.3).'],
        ],
      },
      {
        name: 'Strength of Materials & Manufacturing',
        mcqs: [
          ['Stress, Strain & Bending', 'easy', 'technical', 'Within Hooke’s Law linear elastic region, Young’s Modulus E equals the ratio of:', ['Torque to Angle', 'Normal Stress to Normal Strain', 'Load to Area', 'Shear Stress to Length'], 1],
          ['Manufacturing & Tolerances', 'medium', 'technical', 'In GD&T and fits, which fit intentionally leaves negative clearance so parts lock mechanically via pressure or shrink assembly?', ['Interference (Press) Fit', 'Clearance Fit', 'Loose Running Fit', 'Sliding Fit'], 0],
          ['Stress, Strain & Bending', 'hard', 'technical', 'Why is an I-Beam cross-section vastly stiffer against vertical bending than a solid square bar of identical cross-sectional area?', ['Neutral axis carries zero tension', 'Shear stress vanishes completely', 'Steel density doubles inside flanges', 'Concentrating area in top/bottom flanges maximizes Area Moment of Inertia I away from the neutral axis'], 3],
        ],
        texts: [
          ['Stress, Strain & Bending', 'easy', 'technical', 'Compare Engineering Stress-Strain versus True Stress-Strain past necking.', 'Engineering stress divides load by initial cross-sectional area A0 (dropping spuriously after necking). True stress divides load by instantaneous shrinking neck area, revealing continuous strain hardening up to fracture.'],
          ['Manufacturing & Tolerances', 'medium', 'technical', 'Compare Casting, Forging, and CNC Machining across grain flow strength, surface finish, and batch economics.', 'Forging aligns metal grain flow for superior fatigue/impact strength. Casting forms intricate internal cavities economically at scale. CNC machining holds tightest dimensional tolerances and flexibility at higher cycle cost/scrap.'],
          ['Stress, Strain & Bending', 'medium', 'technical', 'Explain Stress Concentration Factor (Kt) around sharp fillets or bolt holes and how designers reduce fatigue cracking.', 'Abrupt geometric changes spike local peak stresses well above nominal stress, nucleating fatigue cracks under cyclic loading. Large smooth fillet radii, polished surfaces, and gradual step transitions sharply lower Kt.'],
          ['Manufacturing & Tolerances', 'hard', 'technical', 'Explain Tolerance Stack-Up analysis (Worst-Case vs RSS Statistical) when assembling mating components.', 'Worst-case sums absolute max tolerances assuming every part hits extremes simultaneously (guarantees 100% fit, tight pricey tolerances). Root-Sum-Square (RSS) combines variances statistically, permitting wider economical tolerances at low defect probabilities.'],
          ['Manufacturing & Tolerances', 'hard', 'technical', 'Distinguish between Process Capability Indices Cp and Cpk in Statistical Process Control.', 'Cp measures theoretical spread width relative to tolerance limits ignoring centering. Cpk accounts for mean shift toward the nearest spec limit, proving whether parts actually sit inside tolerances consistently.'],
        ],
      },
    ],
  },
  {
    streamName: 'Civil Engineering',
    subjects: [
      {
        name: 'Structural Analysis & Concrete Design',
        mcqs: [
          ['Structural Mechanics & RCC', 'easy', 'technical', 'Why is deformed steel rebar embedded inside concrete tension zones of reinforced beams?', ['Speed up hydration heat', 'Make concrete heavier', 'Concrete excels in compression but cracks easily in tension; steel carries tensile bending forces reliably', 'Lower cement water demand'], 2],
          ['Concrete Mix & Durability', 'medium', 'technical', 'What happens to hardened concrete compressive strength and permeability if excessive water is added on-site raising the water-cement ratio?', ['Strength rises cleanly', 'Excess capillary pores remain after evaporation, lowering compressive strength and durability', 'Zero shrinkage occurs', 'Curing becomes unnecessary'], 1],
          ['Structural Mechanics & RCC', 'hard', 'technical', 'In Limit State Design of RCC beams, why are under-reinforced sections preferred over over-reinforced sections?', ['Steel yields ductilely first, giving visible deflection warning before brittle concrete crushing failure', 'Over-reinforced sections never fail', 'Under-reinforced skips stirrups', 'Under-reinforced uses extra rebar'], 0],
        ],
        texts: [
          ['Structural Mechanics & RCC', 'easy', 'technical', 'Compare Bending Moment and Shear Force diagrams for a simply supported beam under uniform load w.', 'Shear Force varies linearly from +wL/2 at supports crossing zero at midspan (-wL/2). Bending Moment varies parabolically from zero at pin/roller supports to peak sagging moment +wL^2/8 at midspan.'],
          ['Concrete Mix & Durability', 'medium', 'technical', 'Explain Workability (Slump Test) and why water-reducing plasticizers help achieve both flow and high strength.', 'Slump measures fresh concrete flow/compactability. Rather than adding weak excess water, plasticizers disperse flocculated cement particles electrostatically so dense low-w/c concrete pumps cleanly into congested rebar.'],
          ['Structural Mechanics & RCC', 'medium', 'technical', 'What roles do vertical Stirrups play inside reinforced concrete beams?', 'Stirrups resist diagonal shear tension cracks near supports, confine compression concrete, hold main longitudinal bars accurately during pouring, and help prevent buckling of compression steel.'],
          ['Concrete Mix & Durability', 'hard', 'technical', 'Explain Chloride Attack vs Carbonation corrosion of embedded steel reinforcement and durability defenses.', 'Carbonation lowers concrete pore alkalinity gradually via CO2 ingress; chlorides depassivate steel locally (marine/de-icing salts) driving rapid expansive rust spalling. Defend with dense low-w/c mix, adequate clear cover, proper curing, and SCMs like fly ash/slag.'],
          ['Structural Mechanics & RCC', 'hard', 'technical', 'Why are "Strong Column – Weak Beam" capacity ratios enforced in seismic frame design?', 'Ensuring plastic hinges form first inside ductile flexural beams absorbs earthquake energy while preserving gravity-load-carrying columns against catastrophic soft-story pancake collapse.'],
        ],
      },
      {
        name: 'Geotechnical & Construction Management',
        mcqs: [
          ['Soil Mechanics & Foundations', 'easy', 'technical', 'What primary field test assesses granular soil relative density and bearing strata resistance using split-spoon hammer blows (N-value)?', ['Vicat Needle Test', 'Slump Cone Test', 'Los Angeles Abrasion', 'Standard Penetration Test (SPT)'], 3],
          ['Project Planning & Site Control', 'medium', 'technical', 'In construction contracts, what does a BOQ (Bill of Quantities) itemize?', ['Site worker attendance', 'Concrete cube lab serials', 'Measured quantities of materials, labor, and work items for uniform contractor bidding and billing', 'Architect portfolio photos'], 2],
          ['Soil Mechanics & Foundations', 'hard', 'technical', 'When choosing Deep Pile Foundations over Shallow Isolated Footings, which ground condition typically governs?', ['Dry gravel plateau', 'Weak compressible topsoil or high structural column loads requiring load transfer to deeper competent strata', 'Zero groundwater table', 'Hard granite 0.5 m below grade'], 1],
        ],
        texts: [
          ['Soil Mechanics & Foundations', 'easy', 'technical', 'Differentiate Immediate Elastic Settlement and Time-Dependent Consolidation Settlement in saturated clays.', 'Elastic settlement occurs rapidly under load distortion. Consolidation happens slowly over months/years as low-permeability clay squeezes excess pore water out gradually, shifting load onto soil skeleton.'],
          ['Project Planning & Site Control', 'medium', 'technical', 'Outline essential Site Quality Control checks before pouring an RCC structural slab.', 'Verify shuttering props/bracing alignment, clear cover blocks, bar diameter/spacing/lap lengths per approved drawings, clean debris/oil-free formwork, embedded conduit boxes, and calibrated concrete batch slump/cubes.'],
          ['Soil Mechanics & Foundations', 'medium', 'technical', 'Explain Soil Liquefaction during earthquakes and two practical ground-improvement mitigations.', 'Loose saturated sands lose effective shear strength temporarily when seismic shaking spikes pore water pressure faster than drainage, behaving like liquid. Mitigate with vibro-compaction/stone columns, deep piles, or dewatering/densification.'],
          ['Project Planning & Site Control', 'hard', 'technical', 'How do site engineers balance Fast-Track schedule compression with safety and quality compliance?', 'Sequence non-conflicting work fronts cleanly via lookahead CPM schedules, pre-approve long-lead material submittals early, never cut mandatory curing/cube/safety inspection hold points, and track productivity metrics daily.'],
          ['Project Planning & Site Control', 'medium', 'hr', 'A subcontractor reports concrete delivered on-site exceeds specified slump limits due to traffic delay. How do you handle the situation on site?', 'Reject non-compliant loads calmly per project specification without compromise, log rejection time/ticket details transparently, notify the concrete batching plant immediately for fresh replacement, and coordinate crew tasks cleanly.'],
        ],
      },
    ],
  },
  {
    streamName: 'Electrical Engineering',
    subjects: [
      {
        name: 'Power Systems & Electrical Machines',
        mcqs: [
          ['Transformers & Motors', 'easy', 'technical', 'Why do AC power transformers fail if connected directly to a DC voltage source of the same RMS value?', ['With dPhi/dt = 0 after startup, zero inductive back-EMF forms and low winding resistance draws destructive short-circuit current', 'Output voltage reverses', 'Frequency doubles', 'Core laminations repel DC'], 0],
          ['Power Transmission & Protection', 'medium', 'technical', 'Why is high-voltage transmission (e.g., 220 kV / 400 kV) used over long distances?', ['High voltage eliminates insulators', 'Transformers require zero copper', 'DC cannot step down', 'Delivering equal power P = VI at high voltage lowers current I, cutting I^2R transmission line heat losses dramatically'], 3],
          ['Transformers & Motors', 'hard', 'technical', 'For a 4-pole, 50 Hz 3-phase induction motor running at 1,440 RPM, what is the percentage slip?', ['5.0%', '6.0%', '4.0%', '2.0%'], 2],
        ],
        texts: [
          ['Transformers & Motors', 'easy', 'technical', 'Distinguish between Core (Iron) Losses and Copper (I^2R) Losses in a power transformer.', 'Core losses (hysteresis + eddy currents) remain nearly constant whenever energized regardless of load. Copper losses vary proportionally with the square of load current I^2R across windings.'],
          ['Power Transmission & Protection', 'medium', 'technical', 'Explain Power Factor correction using capacitor banks and why utilities penalize low lagging power factor.', 'Inductive motors draw reactive magnetizing current lagging voltage, forcing higher total current kVA for equal real power kW (increasing line losses and transformer loading). Shunt capacitors supply local leading reactive current, improving power factor toward unity.'],
          ['Power Transmission & Protection', 'hard', 'technical', 'Compare Distance (Impedance) Relays and Differential Relays in substation protection.', 'Differential relays compare current entering vs leaving a protected transformer/busbar zone (instantaneous, high sensitivity strictly inside the zone). Distance relays compute V/I apparent impedance to trip faults along transmission lines with graded backup zones.'],
          ['Transformers & Motors', 'medium', 'technical', 'Compare Squirrel-Cage Induction Motors and Permanent Magnet Synchronous Motors (PMSM) for variable-speed EV/industrial drives.', 'Induction motors are rugged, low-cost, and free of rare-earth magnets with slight rotor slip loss. PMSMs offer higher power density and peak efficiency via permanent rotor flux, though costing more and requiring field-oriented control at high speeds.'],
          ['Power Transmission & Protection', 'hard', 'technical', 'What safety controls protect technicians before working on an isolated high-voltage switchgear panel (LOTO & Earthing)?', 'De-energize upstream breakers, verify visible air-gap isolation, lock out and tag out (LOTO) controls individually, test live-dead-live with rated voltage detectors, and apply safety earth grounding switches/clusters to discharge induced/capacitive voltage.'],
        ],
      },
      {
        name: 'Control Systems & Circuits',
        mcqs: [
          ['Circuit Analysis', 'easy', 'technical', 'What does Thevenin’s Theorem replace any linear two-terminal resistive/impedance network with?', ['An ideal op-amp', 'An independent voltage source Vth in series with single equivalent impedance Zth', 'A single inductor only', 'Two parallel transformers'], 1],
          ['Feedback & PID Control', 'medium', 'technical', 'In a PID controller, which term specifically eliminates steady-state offset error for a constant setpoint?', ['Integral (I)', 'Proportional (P)', 'Derivative (D)', 'Feedforward bias only'], 0],
          ['Feedback & PID Control', 'hard', 'technical', 'When all closed-loop poles of a linear time-invariant system lie strictly in the left-half s-plane, the system is:', ['Marginally oscillating indefinitely', 'Non-causal', 'Unstable with growing oscillation', 'BIBO Stable'], 3],
        ],
        texts: [
          ['Circuit Analysis', 'easy', 'technical', 'Compare Nodal Analysis (KCL) and Mesh Analysis (KVL) and when each is faster by hand.', 'Nodal analysis solves unknown node voltages using KCL and suits circuits with fewer nodes or current sources (valid for non-planar circuits too). Mesh analysis solves loop currents via KVL cleanly on planar circuits with few closed loops.'],
          ['Feedback & PID Control', 'medium', 'technical', 'Explain P, I, and D controller roles and what happens if Proportional gain Kp or Derivative gain Kd is tuned too high.', 'P reacts to present error (too high Kp causes overshoot and oscillation); I accumulates past error eliminating steady-state droop (too high risks integral windup); D predicts rate of change damping overshoot (too high amplifies sensor measurement noise).'],
          ['Feedback & PID Control', 'medium', 'technical', 'Explain Gain Margin and Phase Margin on Bode stability plots.', 'Gain Margin measures how much loop gain can rise before hitting instability at -180° phase. Phase Margin measures extra phase lag tolerated before hitting -180° at unity 0 dB gain—directly indicating closed-loop damping robustness.'],
          ['Circuit Analysis', 'hard', 'technical', 'Explain Maximum Power Transfer Theorem and why power grids do NOT operate at Z_load = Z_source*', 'Maximum power transfers to a load when Z_L matches source conjugate Z_th*, yielding only 50% efficiency (half burned inside the source!). Communication RF front-ends match impedance for signal strength, whereas power grids keep Z_th tiny for >95% efficiency.'],
          ['Feedback & PID Control', 'hard', 'technical', 'What is Integrator Windup in real motor/actuator PID loops, and how is anti-windup implemented?', 'When an actuator hits physical saturation (e.g., 100% valve or voltage limit), error persists and the Integral term keeps winding huge, causing giant sluggish overshoot later. Fix via clamping/conditional integration or back-calculation during saturation.'],
        ],
      },
    ],
  },
  {
    streamName: 'Marketing & Sales',
    subjects: [
      {
        name: 'Marketing Strategy & Consumer Behavior',
        mcqs: [
          ['STP & Marketing Mix', 'easy', 'technical', 'What do the three letters of STP stand for in strategic marketing?', ['Strategy, Testing, Profit', 'Sales, Taxes, Pricing', 'Segmentation, Targeting, Positioning', 'Supply, Transport, Promotion'], 2],
          ['Consumer Insights & Positioning', 'medium', 'technical', 'Why should positioning statements emphasize differentiated Value Proposition over listing generic product features?', ['Features cannot fit on slides', 'Customers buy specific outcomes/pain relief relevant to their context rather than raw specs alone', 'Competitors ignore prices', 'B2B forbids case studies'], 1],
          ['STP & Marketing Mix', 'hard', 'technical', 'When launching a disruptive premium SaaS tool into an enterprise niche, which pricing strategy captures early high willingness-to-pay before broader expansion?', ['Value-Based / Price Skimming', 'Random discount coupons', 'Flat $1 loss leader', 'Predatory below-cost dumping'], 0],
        ],
        texts: [
          ['STP & Marketing Mix', 'easy', 'technical', 'Compare Product-Led Growth (PLG) and Sales-Led B2B Go-To-Market strategies.', 'PLG lets users adopt, experience core value via free/self-serve trials, and convert/expand organically. Sales-led deploys outbound SDRs/AEs to navigate multi-stakeholder enterprise procurement, security reviews, and high-ACV custom contracts.'],
          ['Consumer Insights & Positioning', 'medium', 'technical', 'Explain the Jobs-To-Be-Done (JTBD) framework for uncovering customer purchase triggers.', 'JTBD analyzes functional, emotional, and social progress a customer hires a product to achieve—revealing hidden true competitors (e.g., spreadsheets vs software) and exact switching anxieties better than demographics alone.'],
          ['STP & Marketing Mix', 'medium', 'technical', 'How do you prevent Brand Cannibalization when introducing a lower-priced entry tier alongside an existing flagship plan?', 'Differentiate tiers along clear value metrics (seat caps, enterprise SSO/compliance, SLA support, API limits) matched cleanly to distinct buyer segments so enterprise users still upgrade without stripping flagship margin.'],
          ['Consumer Insights & Positioning', 'hard', 'technical', 'Compare Aided Recall, Unaided Brand Awareness, and Net Promoter Score (NPS) across customer lifecycle stages.', 'Awareness metrics measure top-of-mind brand discovery among non-buyers. NPS measures post-purchase loyalty and referral propensity among active customers, highlighting churn/advocacy trends when paired with qualitative verbatim drivers.'],
          ['Consumer Insights & Positioning', 'easy', 'hr', 'How do you reconcile disagreement between Marketing ("we delivered 1,000 leads") and Sales ("lead quality is poor")?', 'Avoid defensiveness: audit closed-won/lost deals jointly with Sales, align on one shared Sales-Qualified Lead (SQL) definition and feedback SLA, and shift campaign optimization from cheap clicks toward pipeline conversion.'],
        ],
      },
      {
        name: 'Consultative Sales & Pipeline Management',
        mcqs: [
          ['Discovery & Objection Handling', 'easy', 'technical', 'During an initial B2B sales discovery call, what should the rep spend most time doing?', ['Criticizing competitors aggressively', 'Reading a 40-slide feature deck nonstop', 'Offering a 40% discount immediately', 'Asking open diagnostic questions to quantify the buyer’s business pain, urgency, and decision process'], 3],
          ['Pipeline Metrics & Account Growth', 'medium', 'technical', 'If a quarterly sales quota is $300k and historical qualified pipeline win rate is 25%, how much qualified pipeline coverage should a rep carry entering the quarter?', ['$300k (1x)', '$600k (2x)', '$1.2M (4x)', '$150k (0.5x)'], 2],
          ['Discovery & Objection Handling', 'hard', 'technical', 'When a procurement buyer demands "Give us 25% off today or we walk," what protects margin best before conceding price?', ['End the call abruptly', 'Trade concessions selectively (e.g., multi-year term, upfront annual billing, or narrowed scope) after confirming remaining objections', 'Promise free custom engineering', 'Drop price 30% instantly'], 1],
        ],
        texts: [
          ['Discovery & Objection Handling', 'easy', 'technical', 'Walk through the MEDDIC (or BANT) qualification criteria in complex B2B sales.', 'Evaluate Metrics (quantified ROI), Economic Buyer (budget authority), Decision Criteria & Process, Identified Pain (cost of inaction), and Champion (internal advocate), ensuring pipeline deals aren’t built on single-threaded wishful demos.'],
          ['Pipeline Metrics & Account Growth', 'medium', 'technical', 'How do you forecast quarterly deal closings accurately instead of relying on "happy ears"?', 'Inspect objective buyer commitment milestones (mutual action plan, security/legal review dates, verified economic buyer sign-off) weighted by stage conversion rates rather than verbal rep optimism alone.'],
          ['Discovery & Objection Handling', 'medium', 'technical', 'Contrast how you handle a genuine "Your price exceeds budget" objection versus a smokescreen "Send me an email" brush-off.', 'For genuine budget limits, quantify cost of status quo / ROI payback or right-size phase 1 scope. For a brush-off, respectfully uncover whether priority, timing, or missing urgency is the real blocker before hanging up.'],
          ['Pipeline Metrics & Account Growth', 'hard', 'technical', 'Outline a 90-day Account Expansion playbook (Land-and-Expand) after closing an initial department team.', 'Ensure rapid onboarding and measurable first-value wins within 30 days, host QBRs quantifying concrete ROI with your Champion, gather use-case referrals inside adjacent business units, and tie expansion proposals directly to company goals.'],
          ['Discovery & Objection Handling', 'medium', 'hr', 'Describe how you bounce back constructively after losing a major multi-month deal right before signature.', 'Stay calm and thank the prospect gracefully, ask genuinely for candid win/loss feedback without arguing, log exact product/process lessons for the team, and channel energy cleanly into active pipeline opportunities.'],
        ],
      },
    ],
  },
  {
    streamName: 'Arts & Humanities',
    subjects: [
      {
        name: 'Critical Thinking & Research Writing',
        mcqs: [
          ['Logical Reasoning & Fallacies', 'easy', 'technical', 'Attacking an opponent’s personal character instead of addressing their actual argument is which logical fallacy?', ['Ad Hominem', 'Slippery Slope', 'Strawman', 'False Dilemma'], 0],
          ['Historiography & Source Analysis', 'medium', 'technical', 'Why must historians cross-check primary archival letters against contemporary newspapers and economic ledgers?', ['Primary sources never contain bias', 'Secondary books replace archives', 'Ledgers contain fiction', 'Every single source reflects author perspective/audience gaps; triangulation verifies reliability and silences'], 3],
          ['Logical Reasoning & Fallacies', 'hard', 'technical', 'What differentiates a "Strawman" fallacy from charitable scholarly counter-argument?', ['Using historical dates', 'Asking clarifying questions', 'Distorting or exaggerating an opponent’s position into an easier target rather than engaging their strongest actual claim ("Steelman")', 'Citing page numbers'], 2],
        ],
        texts: [
          ['Logical Reasoning & Fallacies', 'easy', 'technical', 'Distinguish between Inductive Reasoning and Deductive Reasoning with one concrete humanities example.', 'Deductive reasoning derives logically certain conclusions from general premises (if all premises hold true, conclusion must hold). Inductive reasoning infers probable general patterns from specific historical/empirical observations.'],
          ['Historiography & Source Analysis', 'medium', 'technical', 'Compare Primary Sources and Secondary Sources and explain how source bias is evaluated.', 'Primary sources originate directly in the period studied (diaries, treaties, artifacts); secondary sources interpret and synthesize them later. Evaluate provenance, intended audience, author incentives, and corroboration rather than discarding biased sources outright.'],
          ['Logical Reasoning & Fallacies', 'medium', 'technical', 'Explain "False Dichotomy" and how nuanced academic essays move beyond either/or framing.', 'A false dichotomy forces two extreme options ("either X or Y") while ignoring hybrid, contextual, or structural alternatives. Nuanced essays surface shared drivers, spectrum trade-offs, and conditional evidence.'],
          ['Historiography & Source Analysis', 'hard', 'technical', 'Outline a rigorous Literature Review workflow that synthesizes debates rather than merely summarizing articles one by one.', 'Group existing scholarship thematically or methodologically, map points of consensus vs historiographical disagreement, identify overlooked populations or primary-source gaps, and position your thesis explicitly as advancing that scholarly conversation.'],
          ['Logical Reasoning & Fallacies', 'easy', 'hr', 'How do you handle receiving sharp critical peer review feedback questioning the core premise of your research paper?', 'Separate personal ego from the argument, read every objection carefully to find valid evidence gaps, strengthen citations or qualify overly broad claims constructively, and respond professionally point by point.'],
        ],
      },
      {
        name: 'Sociology & Cultural Studies',
        mcqs: [
          ['Social Structures & Institutions', 'easy', 'technical', 'In sociology, what distinguishes "Achieved Status" from "Ascribed Status"?', ['Neither changes over life', 'Ascribed status is assigned involuntarily (birth/age/caste); achieved status is earned through choices/skills', 'Achieved is inherited at birth; ascribed is earned', 'Both mean income brackets'], 1],
          ['Qualitative Research Ethics', 'medium', 'technical', 'In ethnographic fieldwork, what is "Informed Consent"?', ['Participants voluntarily agree after clearly understanding study purpose, risks, anonymity protections, and their right to withdraw anytime', 'Secret recording without telling subjects', 'Mandatory government surveys', 'Publishing full names always'], 0],
          ['Social Structures & Institutions', 'hard', 'technical', 'How does Pierre Bourdieu’s concept of "Cultural Capital" explain persistent educational inequality beyond tuition fees alone?', ['Intelligence equals bank balance', 'Digital books erase differences', 'Schools charge extra taxes', 'Non-financial assets—academic vocabulary, comfort navigating institutions, arts exposure—systematically advantage privileged students in schooling'], 3],
        ],
        texts: [
          ['Social Structures & Institutions', 'easy', 'technical', 'Compare Structural Functionalism and Conflict Theory when analyzing social institutions like education.', 'Functionalism stresses how schools socialize norms, sort skills, and sustain social cohesion. Conflict theory examines how credentials, unequal school funding, and hidden curricula reproduce class/power hierarchies.'],
          ['Qualitative Research Ethics', 'medium', 'technical', 'Compare Participant Observation and Semi-Structured Interviews in qualitative sociological research.', 'Participant observation immerses researchers inside everyday settings to observe lived behavior versus stated claims. Semi-structured interviews follow core themes flexibly, uncovering personal meanings, histories, and sensitive reflections.'],
          ['Social Structures & Institutions', 'medium', 'technical', 'Explain Intersectionality and why single-axis demographic categories often miss real social policy outcomes.', 'Coined by Kimberlé Crenshaw, intersectionality examines how overlapping identities (gender, class, caste, disability, race) combine to create distinct structural barriers or advantages rather than acting as isolated additive layers.'],
          ['Qualitative Research Ethics', 'hard', 'technical', 'What ethical safeguards protect vulnerable communities during sensitive qualitative interviews?', 'Use trauma-informed non-leading prompts, guarantee pseudonymization and encrypted storage, verify ongoing voluntary consent ("process consent"), avoid extractive parachute research by sharing findings respectfully, and prepare local support referrals.'],
          ['Social Structures & Institutions', 'medium', 'hr', 'When moderating a diverse community workshop where cultural norms clash, how do you foster respectful dialogue?', 'Set clear group ground rules upfront (listen to understand, speak from lived experience without personal attacks), give quieter voices deliberate space, validate underlying concerns evenly, and bridge toward shared practical goals.'],
        ],
      },
    ],
  },
  {
    streamName: 'Psychology',
    subjects: [
      {
        name: 'Cognitive & Behavioral Psychology',
        mcqs: [
          ['Learning, Memory & Cognition', 'easy', 'technical', 'In Baddeley’s model, which cognitive system temporarily holds and manipulates information like solving mental math?', ['Iconic Flash', 'Sensory Register', 'Working Memory', 'Procedural Conditioning'], 2],
          ['Cognitive Biases & Decision Making', 'medium', 'technical', 'Which bias leads people to continue pouring money into a failing project solely because of unrecoverable prior spending?', ['Confirmation Bias', 'Sunk Cost Fallacy', 'Availability Heuristic', 'Halo Effect'], 1],
          ['Learning, Memory & Cognition', 'hard', 'technical', 'How does Operant Conditioning’s Variable-Ratio reinforcement schedule affect behavior persistence compared to Fixed-Interval?', ['Produces highest steady response rates and greatest resistance to extinction (e.g., lottery/feed algorithms)', 'Works only on sleep cycles', 'Requires punishment only', 'Extinguishes immediately after one miss'], 0],
        ],
        texts: [
          ['Learning, Memory & Cognition', 'easy', 'technical', 'Compare Explicit (Declarative) Memory and Implicit (Procedural) Memory with everyday examples.', 'Explicit memory involves conscious recall of facts and episodes (semantic definitions, yesterday’s meeting). Implicit memory guides automatic learned skills and conditioning (riding a bicycle, touch-typing) without conscious step-by-step retrieval.'],
          ['Cognitive Biases & Decision Making', 'medium', 'technical', 'Explain Confirmation Bias and Availability Heuristic, and propose one practical debiasing check for teams.', 'Confirmation bias seeks/weights evidence fitting prior beliefs while ignoring contradictions; availability judges probability by vivid recent memories. Counter both with pre-mortems, red-team devil’s advocates, and base-rate statistics.'],
          ['Cognitive Biases & Decision Making', 'medium', 'technical', 'Compare Dual-Process Theory’s System 1 (fast, intuitive) and System 2 (slow, analytical) thinking.', 'System 1 operates effortlessly and automatically via pattern heuristics (fast, prone to framing/anchoring biases). System 2 allocates deliberate working-memory effort to verify logic, probabilities, and unfamiliar multi-step decisions.'],
          ['Learning, Memory & Cognition', 'hard', 'technical', 'Why do Spaced Repetition and Active Retrieval Practice dramatically outperform passive massed re-reading ("cramming")?', 'Retrieving information from memory across spaced intervals forces effortful synaptic reconsolidation and exposes weak cues cleanly, whereas repeated passive highlighting breeds fluency illusion without durable recall.'],
          ['Cognitive Biases & Decision Making', 'easy', 'hr', 'Describe how understanding Fundamental Attribution Error helps managers respond more fairly when a teammate misses a deadline.', 'Fundamental Attribution Error over-attributes others’ mistakes to character flaws ("lazy") rather than situational blockers; remembering it prompts checking workload, unclear specs, or personal emergencies empathetically first.'],
        ],
      },
      {
        name: 'Counseling & Psychological Assessment',
        mcqs: [
          ['Psychometric Testing Principles', 'easy', 'technical', 'In psychometrics, what does Test-Retest Reliability evaluate?', ['Client empathy levels', 'Whether items correlate with future salaries', 'Test print font readability', 'Consistency of scores when the same individuals take the assessment across two time points'], 3],
          ['Counseling Foundations & Ethics', 'medium', 'technical', 'Under professional counseling ethics, when is a psychologist legally/ethically required to break client confidentiality?', ['When a client dislikes their job', 'Whenever family members phone curiously', 'Imminent risk of serious harm to self or identifiable others, or statutory abuse/court mandates', 'For routine missed appointments'], 2],
          ['Psychometric Testing Principles', 'hard', 'technical', 'Why can a psychometric test be highly Reliable yet still lack Construct Validity?', ['Validity requires small sample sizes < 5', 'A poorly designed measure can yield tightly consistent repeatable errors while measuring the wrong trait entirely (e.g., vocabulary speed instead of math reasoning)', 'Standardization removes norms', 'Reliability forbids numbers'], 1],
        ],
        texts: [
          ['Counseling Foundations & Ethics', 'easy', 'technical', 'Explain Carl Rogers’ three core Person-Centered Therapy conditions: Unconditional Positive Regard, Empathy, and Congruence.', 'Unconditional positive regard accepts the client’s worth without judgment; empathic understanding senses their internal frame accurately; congruence (genuineness) means the therapist remains authentic rather than hiding behind a clinical facade.'],
          ['Psychometric Testing Principles', 'medium', 'technical', 'Compare Content Validity, Criterion (Predictive) Validity, and Construct Validity in assessment design.', 'Content validity confirms items sample the target domain thoroughly. Criterion validity shows scores correlate with concurrent/future external outcomes (e.g., job performance). Construct validity demonstrates alignment with theoretical relationships (convergent & discriminant evidence).'],
          ['Counseling Foundations & Ethics', 'medium', 'technical', 'Compare Cognitive Behavioral Therapy (CBT) techniques with Motivational Interviewing (MI) for behavioral change.', 'CBT actively identifies and restructures distorted automatic thoughts alongside behavioral experiments. Motivational Interviewing works collaboratively through ambivalence with empathy and open reflections to evoke the client’s own intrinsic commitment to change.'],
          ['Psychometric Testing Principles', 'hard', 'technical', 'What risks arise when applying psychological or aptitude norms standardized on one cultural/age group to a different population?', 'Construct and item bias can misclassify normal cultural expression or language unfamiliarity as pathology or deficit; ethical practice demands culturally validated norms, multi-method clinical corroboration, and cautious interpretation.'],
          ['Counseling Foundations & Ethics', 'medium', 'hr', 'How do mental-health practitioners maintain healthy emotional boundaries and prevent burnout (compassion fatigue)?', 'Keep clear clinical scheduling boundaries, seek regular peer/clinical supervision, practice reflective self-care outside sessions, and never assume personal rescue responsibility beyond the therapeutic alliance.'],
        ],
      },
    ],
  },
  {
    streamName: 'Law & Legal Studies',
    subjects: [
      {
        name: 'Constitutional & Administrative Law',
        mcqs: [
          ['Natural Justice & Judicial Review', 'easy', 'technical', 'What does the Latin maxim "Audi Alteram Partem" require in administrative hearings?', ['Hear the other side fairly before passing an adverse order', 'Evidence stays secret', 'Decisions must finish in 24 hours', 'Only judges speak Latin'], 0],
          ['Constitutional Framework & Rights', 'medium', 'technical', 'Under proportionality review, what must state restrictions on fundamental rights satisfy beyond having a legitimate aim?', ['Zero parliamentary debate', 'Secret executive circulars', 'Mandatory retroactive fines', 'Rational nexus, necessity (least-restrictive effective measure), and balanced proportionality'], 3],
          ['Natural Justice & Judicial Review', 'hard', 'technical', 'Which writ empowers a court to quash a quasi-judicial tribunal order passed without jurisdiction or in breach of natural justice?', ['Quo Warranto', 'Mandamus only', 'Certiorari', 'Habeas Corpus'], 2],
        ],
        texts: [
          ['Natural Justice & Judicial Review', 'easy', 'technical', 'Explain the two twin pillars of Natural Justice: Nemo Judex in Causa Sua and Audi Alteram Partem.', 'Nemo judex forbids decision-makers with financial, personal, or institutional bias from judging a matter. Audi alteram partem ensures affected parties receive fair notice and meaningful opportunity to rebut evidence before adverse orders issue.'],
          ['Constitutional Framework & Rights', 'medium', 'technical', 'Distinguish between Procedural Due Process / Fair Procedure and Substantive Unreasonableness in judicial review.', 'Procedural fairness inspects how a decision was reached (notice, fair hearing, reasoned order). Substantive review examines whether the rule or action itself arbitrarily infringes fundamental rights or fails rational proportionality.'],
          ['Natural Justice & Judicial Review', 'medium', 'technical', 'Why are Reasoned (Speaking) Orders mandatory for administrative tribunals and regulators?', 'Recording explicit facts and legal logic prevents arbitrary discretion, demonstrates genuine application of mind to parties, and enables meaningful appellate or judicial review.'],
          ['Constitutional Framework & Rights', 'hard', 'technical', 'Explain the Doctrine of Excessive Delegation in Administrative Law and how legislatures safeguard against it.', 'Legislatures may delegate technical rule-making details to executives, but cannot abdicate essential legislative policy without laying down clear statutory principles, standards, and parliamentary oversight/laying rules.'],
          ['Natural Justice & Judicial Review', 'easy', 'hr', 'How do you explain nuanced statutory risks calmly to a business executive eager to bypass legal compliance review?', 'Present risks concretely in business terms (regulatory penalties, injunction delays, reputational cost), offer compliant lower-risk design alternatives rather than flatly saying no, and document clear sign-off ownership.'],
        ],
      },
      {
        name: 'Contract Drafting & Corporate Governance',
        mcqs: [
          ['Commercial Contract Clauses', 'easy', 'technical', 'Which contract clause specifies how unforeseen events like natural disasters or war affect performance obligations without breach?', ['Liquidated Damages', 'Force Majeure', 'Severability', 'Governing Law'], 1],
          ['Corporate Governance & Ethics', 'medium', 'technical', 'What standard do corporate directors owe when acting honestly in the company’s best interests rather than personal profit?', ['Fiduciary Duty of Loyalty and Care', 'Strict Liability', 'Adverse Possession', 'Res Judicata'], 0],
          ['Commercial Contract Clauses', 'hard', 'technical', 'Why do commercial SaaS contracts pair an Indemnification clause with a Limitation of Liability carve-out for IP infringement or data breaches?', ['Courts ban liability caps', 'Indemnity speeds billing', 'To delete all warranties', 'Standard liability caps (e.g., 12 months’ fees) otherwise leave customers severely exposed to third-party IP lawsuits or gross misconduct damages'], 3],
        ],
        texts: [
          ['Commercial Contract Clauses', 'easy', 'technical', 'Compare Representations/Warranties, Covenants, and Indemnities in a commercial agreement.', 'Representations/warranties assert present/past factual truth (inducing the contract). Covenants promise ongoing future actions or restrictions. Indemnities shift specific third-party or defined losses contractually to the indemnifying party.'],
          ['Corporate Governance & Ethics', 'medium', 'technical', 'Compare Independent Directors and Executive Management in safeguarding minority shareholders.', 'Executive management runs daily operations; independent directors lack material financial ties to management/promoters, providing objective oversight over related-party transactions, executive compensation, and audit integrity.'],
          ['Commercial Contract Clauses', 'medium', 'technical', 'Compare Arbitration vs Litigation for cross-border commercial contract disputes.', 'Arbitration offers private neutral forums, party-selected technical arbitrators, and easy cross-border award enforcement (New York Convention), though limited appeals and high arbitrator fees require clear seat/rules drafting.'],
          ['Corporate Governance & Ethics', 'hard', 'technical', 'Outline essential clauses and due diligence items in a SaaS B2B Data Processing Addendum (DPA).', 'Define controller/processor roles, strict processing purpose limits, encryption/access security controls, sub-processor approval transparency, breach notification SLAs (e.g., 48–72 hrs), cross-border transfer mechanisms, and end-of-contract data deletion/return.'],
          ['Commercial Contract Clauses', 'medium', 'hr', 'A commercial counterparty sends redlines removing mutual confidentiality and shifting unlimited liability onto your smaller firm. How do you negotiate?', 'Acknowledge their risk concern neutrally, explain standard market proportionality (mutual confidentiality, balanced liability cap tied to contract value with narrow carve-outs), and propose practical compromise language cleanly.'],
        ],
      },
    ],
  },
  {
    streamName: 'Medical & Healthcare',
    subjects: [
      {
        name: 'Human Anatomy, Physiology & Diagnostics',
        mcqs: [
          ['Cardiovascular & Respiratory Physiology', 'easy', 'technical', 'How is Mean Arterial Pressure (MAP) clinically approximated from Systolic (SBP) and Diastolic (DBP) blood pressure?', ['(2 × SBP + DBP) / 3', '(SBP + DBP) / 2', '(SBP + 2 × DBP) / 3', 'SBP - DBP'], 2],
          ['Clinical Assessment & Ethics', 'medium', 'technical', 'When assessing an acute breathless patient with suspected pulmonary embolism vs pneumonia, which diagnostic finding reflects low blood oxygen saturation non-invasively first?', ['Lipid Panel', 'Pulse Oximetry (SpO2)', 'HbA1c', 'Audiometry'], 1],
          ['Cardiovascular & Respiratory Physiology', 'hard', 'technical', 'In the Oxygen-Hemoglobin Dissociation Curve, what causes a "Right Shift" (Bohr effect) improving O2 unloading to active tissues?', ['Increased CO2, lower pH (acidosis), higher temperature, and elevated 2,3-BPG', 'Carbon monoxide poisoning', 'Fetal hemoglobin', 'Lower temperature and alkalosis'], 0],
        ],
        texts: [
          ['Cardiovascular & Respiratory Physiology', 'easy', 'technical', 'Explain Frank-Starling Law of the Heart and why severe hypovolemia reduces cardiac output.', 'Greater ventricular end-diastolic volume (preload) stretches myocardial fibers closer to optimal overlap, increasing contraction force and stroke volume. Hypovolemia reduces venous return and preload, dropping stroke volume and blood pressure unless volume restores.'],
          ['Clinical Assessment & Ethics', 'medium', 'technical', 'Compare Arterial Blood Gas (ABG) Metabolic Acidosis vs Respiratory Acidosis compensation mechanisms.', 'Metabolic acidosis drops HCO3- (e.g., DKA/renal failure), triggering rapid hyperventilation to blow off CO2. Respiratory acidosis retains CO2 (hypoventilation/COPD), prompting slower renal retention of HCO3- over days.'],
          ['Clinical Assessment & Ethics', 'hard', 'technical', 'How do clinicians calculate Pre-Test Probability alongside Diagnostic Sensitivity and Specificity before ordering scans?', 'Using Bayesian reasoning: a sensitive test rules out disease cleanly when negative (SnNOut), while a specific test rules in disease when positive (SpPIn)—avoiding false-positive cascades when screening low-probability patients unnecessarily.'],
          ['Cardiovascular & Respiratory Physiology', 'medium', 'technical', 'Distinguish between Systolic Heart Failure (HFrEF) and Diastolic Heart Failure (HFpEF) physiologically.', 'HFrEF impairs ventricular pumping contractility (ejection fraction <40%). HFpEF preserves ejection fraction (>=50%) while stiff thickened ventricular walls impair passive filling and relaxation, backing pressure into lungs.'],
          ['Clinical Assessment & Ethics', 'easy', 'hr', 'How should a clinician deliver an unexpected serious diagnosis empathetically while ensuring patient comprehension (e.g., SPIKES)?', 'Find a quiet private setting, assess what the patient already understands, give clear gentle warning, state facts plainly without jargon, pause respectfully for emotions, and align together on immediate next care steps.'],
        ],
      },
      {
        name: 'Public Health & Preventive Medicine',
        mcqs: [
          ['Epidemiology & Screening', 'easy', 'technical', 'In epidemiology, how does Disease Incidence differ from Prevalence?', ['They are identical', 'Incidence counts deaths only', 'Prevalence excludes chronic conditions', 'Incidence measures new cases arising in a population over time; Prevalence measures total existing cases at a point/period'], 3],
          ['Infection Prevention & Safety', 'medium', 'technical', 'Which level of prevention targets early asymptomatic disease detection via screening tests like mammography or HbA1c?', ['Primordial Prevention', 'Primary Prevention', 'Secondary Prevention', 'Tertiary Rehabilitation'], 2],
          ['Epidemiology & Screening', 'hard', 'technical', 'What is Lead-Time Bias when evaluating cancer screening program survival statistics?', ['Control groups receive placebo pills', 'Detecting disease earlier artificially lengthens apparent post-diagnosis survival time even if mortality date remains unchanged', 'Vaccines expire early', 'Machines lose power'], 1],
        ],
        texts: [
          ['Epidemiology & Screening', 'easy', 'technical', 'Compare Cohort Studies and Case-Control Studies in epidemiological outbreak or risk-factor research.', 'Cohort studies follow exposed vs unexposed groups forward over time to measure incidence and Relative Risk (ideal for common exposures, slower/costlier). Case-Control compares existing cases vs matched controls backward for Odds Ratios (fast, ideal for rare diseases).'],
          ['Infection Prevention & Safety', 'medium', 'technical', 'Explain WHO’s 5 Moments for Hand Hygiene and why alcohol-based hand rub beats soap unless hands are visibly soiled or C. diff is suspected.', 'Moments cover before patient touch, before aseptic task, after body fluid exposure, after patient touch, and after touching surroundings. Alcohol rub acts faster with broader skin tolerance; soap+water is mandatory for visible soil or C. difficile spores.'],
          ['Epidemiology & Screening', 'medium', 'technical', 'What four criteria (Wilson-Jungner principles) justify population-wide disease screening over opportunistic testing?', 'The condition should be an important health burden, possess a detectable latent/early stage, offer a safe/accurate/acceptable screening test, and show proven better outcomes from earlier treatment rather than overdiagnosis harm.'],
          ['Infection Prevention & Safety', 'hard', 'technical', 'Explain Antimicrobial Stewardship principles in hospitals to curb Multi-Drug Resistant Organisms (MDROs).', 'Obtain targeted cultures before starting empiric broad-spectrum antibiotics when safe, de-escalate promptly once sensitivities return, optimize dosing/duration to shortest effective courses, and eliminate unnecessary viral/asymptomatic antibiotic prescriptions.'],
          ['Epidemiology & Screening', 'medium', 'hr', 'How do public health teams address vaccine or preventive-screening hesitancy respectfully within skeptical communities?', 'Listen actively to specific safety or cultural fears without ridicule, partner with trusted local community/faith leaders, share transparent risk-benefit evidence in plain language, and make clinic access convenient.'],
        ],
      },
    ],
  },
];
