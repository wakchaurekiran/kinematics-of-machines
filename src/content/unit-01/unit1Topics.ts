import { VERIFIED_BOOKS } from '../../data/syllabusData';
import { StandardTopicContent } from '../../types/kinelab';

export const UNIT1_TOPICS: StandardTopicContent[] = [
  {
    id: 'u1-t1',
    unitId: 'unit-1',
    title: '1.1 Machine, Mechanism & Structure; Links, Kinematic Pairs & Compliant Mechanisms',
    co: 'CO1',
    btl: 'BTL 2–3',
    hours: 2,
    A_learningObjectives: [
      'Differentiate rigorously between a machine, a mechanism, and a statically indeterminate structure.',
      'Classify kinematic links (binary, ternary, quaternary) and rigid vs. flexible/fluid resistant bodies.',
      'Identify lower pairs (R, P, H, C, S, E) vs. higher pairs (cam-follower, involute gear mesh) and constrained motion types.',
      'Explain how compliant mechanisms achieve motion via elastic flexure instead of rigid pin/slider joints.',
    ],
    B_prerequisites: [
      'Concept of rigid bodies and static equilibrium from Engineering Mechanics.',
      'Orthographic projection and orthographic joint symbols from Engineering Graphics.',
    ],
    C_realWorldMotivation:
      'Every mechanical system—from a surgical forceps or windshield wiper to an automotive gearbox or MEMS micro-actuator—transforms energy and motion through interconnected links and joints. Misclassifying a joint closure or constrained condition leads directly to binding, excessive wear, or structural collapse.',
    D_fundamentalTheory:
      'A mechanism transforms and transmits desired relative motion between constrained rigid bodies, whereas a machine modifies mechanical work/torque to perform useful work (e.g., an IC engine uses a slider-crank mechanism to convert gas pressure work into shaft torque). A structure carries loads with zero intended relative motion (M ≤ 0). Modern compliant mechanisms integrate elasticity into monolithic bodies—replacing pin friction, backlash, and assembly part count with predictable bending flexures.',
    E_definitions: [
      { term: 'Kinematic Link (Element)', symbol: 'n', definition: 'A resistant body (or rigidly connected assembly) having relative motion with another link.' },
      { term: 'Kinematic Pair', symbol: 'j', definition: 'A joint connecting two links that enforces constrained relative motion.' },
      { term: 'Lower Pair', symbol: 'j₁', definition: 'Surface-contact joint (revolute R, prismatic P, helical H, cylindrical C, spherical S, planar E).' },
      { term: 'Higher Pair', symbol: 'j₂', definition: 'Line or point contact between mating surfaces (cam-follower, spur gears, ball bearing).' },
      { term: 'Completely Constrained Motion', definition: 'Relative motion occurs in one definite predictable direction regardless of load direction.' },
      { term: 'Compliant Mechanism', definition: 'Monolithic or flexure-jointed mechanism deriving mobility from elastic deflection rather than rigid-body pin joints.' },
    ],
    F_diagramNote:
      'Original KineLab schematic illustrating surface contact (revolute lower pair), point/line contact (cam-follower higher pair), and monolithic flexure deformation.',
    G_equations: [
      { label: 'Binary Equivalent Joints for Multiple Coincident Links', latex: 'j_{\\text{eq}} = k - 1', units: 'where k = number of links at common pin' },
      { label: 'Flexural Beam Tip Stiffness (Compliant Cantilever Hinge)', latex: 'k_{\\theta} \\approx \\frac{E I}{L}', units: 'N·m/rad' },
    ],
    H_derivationSteps: [
      'Identify every discrete resistant body; merge rigidly bolted brackets or welded plates into a single kinematic link.',
      'Count links joining at each pin: two links form a binary joint (j₁ = 1); k links meeting at one axis create (k - 1) independent lower pairs.',
      'Verify joint closure: form-closed (geometric wrap like a clevis pin) vs. force-closed (gravity or spring return like an open cam follower).',
      'Check if motion is completely constrained (kinematic chain), successfully constrained (e.g., round shaft in circular collar requiring axial thrust), or incompletely constrained.',
    ],
    I_simulationNote:
      'Use Sim 1.1 (Degrees of Freedom Calculator) below to test how switching a pin joint (j₁) to a higher cam-contact pair (j₂) adds 1 extra relative DOF.',
    J_applications: [
      'Surgical laparoscopic grippers & MEMS accelerometers (compliant flexures eliminating backlash).',
      'IC engine piston-cylinder (prismatic lower pair) paired with valve cam-tappet (higher pair).',
      'Precision optical mirror mounts and bistable micro-switches.',
    ],
    K_workedExamplesNote:
      'See Solved Numericals #1 and #2 in the Unit I Problem Bank for complete ternary joint reduction and cam-roller higher-pair counting.',
    L_misconceptions: [
      {
        myth: 'A fluid pipe or belt drive acts as a compressive rigid link.',
        correction: 'Belts/chains transmit only tension (flexible links), and hydraulic lines transmit pressure only in one direction (fluid links).',
      },
      {
        myth: 'Any mechanism is also a machine.',
        correction: 'All machines incorporate mechanisms, but precision instruments (e.g., analog gauges, drafting pantographs) are mechanisms whose primary purpose is kinematics/information, not high mechanical power.',
      },
    ],
    M_practiceProblems: [
      'Classify all kinematic pairs inside a bicycle rear derailleur, a screw jack, and a ball-and-socket automotive tie rod.',
      'Explain why a helical screw-nut pair has 1 DOF despite combining axial translation and rotation.',
    ],
    N_conceptualQuestions: [
      'How do compliant mechanisms eliminate lubrication and backlash while introducing fatigue stress limits?',
      'Why does a force-closed cam follower become incompletely constrained above cam-jump speed?',
    ],
    O_quizNote: 'Attempt Questions 1–10 in the Unit I Quiz Bank below.',
    P_summary:
      'Links, kinematic pairs (lower vs. higher), closure modes, and compliant flexures form the topological vocabulary required before calculating mobility or kinematics.',
    Q_formulaSheet: [
      { name: 'Multiple Joint Equivalence', latex: 'j_{\\text{eq}} = k - 1', applicability: 'Coincident revolute pins connecting k rigid links' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 1', section: '§1.1–1.7', printedPages: '1–7', pdfPages: '10–16' },
      { ...VERIFIED_BOOKS.UICKER, chapter: 'Ch. 1', section: '§1.1–1.5', printedPages: '3–10', pdfPages: '18–25' },
      { ...VERIFIED_BOOKS.STANISIC, chapter: 'Ch. 1', section: '§1.1–1.3 & Ch. 5', printedPages: '2–27, 228', pdfPages: '22–47, 248' },
    ],
  },
  {
    id: 'u1-t2',
    unitId: 'unit-1',
    title: '1.2 Degrees of Freedom, Grübler & Kutzbach Criteria and Mobility Exceptions',
    co: 'CO1',
    btl: 'BTL 3',
    hours: 2,
    A_learningObjectives: [
      'Derive and apply Kutzbach’s planar and spatial mobility equations for multi-link mechanisms.',
      'Distinguish Grübler’s special equation (M = 1, lower pairs only) from Kutzbach’s general form.',
      'Recognize geometric mobility exceptions: redundant links, idle DOF, and overconstrained paradoxical linkages.',
    ],
    B_prerequisites: ['Topic 1.1: Binary/ternary joint equivalence and higher vs. lower pairs.'],
    C_realWorldMotivation:
      'Computing mobility prevents catastrophic CAD errors—discovering a mechanism has M = 0 (locked truss) or M = 2 (uncontrolled flop) analytically takes seconds before machining parts.',
    D_fundamentalTheory:
      'In planar motion, each unconstrained rigid body possesses 3 DOF (translation along x, y and rotation θ). Fixing one frame removes 3 DOF, leaving 3(n - 1). Each 1-DOF lower pair removes 2 planar DOF; each 2-DOF higher pair removes 1 planar DOF. In 3D space (λ = 6), an unconstrained rigid link has 6 DOF, yielding Kutzbach’s spatial equation.',
    E_definitions: [
      { term: 'Mobility / Degrees of Freedom', symbol: 'M', definition: 'Number of independent actuator inputs required to completely specify all link positions.' },
      { term: 'Idle / Redundant DOF', symbol: 'Fᵣ', definition: 'Internal freedom (e.g., spinning cam roller or bar between two spherical joints) that does not alter input-output kinematics.' },
      { term: 'Kinematic Paradox', definition: 'Linkage possessing positive mobility strictly due to special parallel/equal geometric dimensions despite formula predicting M ≤ 0.' },
    ],
    F_diagramNote:
      'Schematic contrasts ternary coincident joints with the parallel-bar geometric mobility exception.',
    G_equations: [
      { label: 'Kutzbach Planar Mobility Criterion', latex: 'M = 3(n - 1) - 2j_1 - j_2 - F_r', units: 'DOF (λ = 3)' },
      { label: "Grübler's Equation (M = 1, j₂ = 0)", latex: '3n - 2j_1 - 4 = 0', units: 'Planar single-DOF pin chains' },
      { label: 'Spatial Grübler–Kutzbach Criterion', latex: 'M = 6(n - 1) - 5j_1 - 4j_2 - 3j_3 - 2j_4 - j_5 - F_r', units: 'DOF (λ = 6)' },
    ],
    H_derivationSteps: [
      'Unconstrained DOF of (n - 1) moving planar links = 3(n - 1).',
      'Subtract 2 constraints per 1-DOF joint (-2j₁) and 1 constraint per 2-DOF higher pair (-j₂).',
      'Subtract idle freedoms (-Fᵣ) where a roller rotates freely on its pin without changing follower lift.',
      'Check Grübler lock limits: for j₂ = 0, setting M = 1 forces 3n and 2j₁ to satisfy parity: a single-DOF pin linkage always requires an EVEN number of links n.',
    ],
    I_simulationNote: 'Verify 4-bar, 6-bar, cam-roller, SCARA, and 6R robots interactively in Sim 1.1.',
    J_applications: [
      'Verifying Watt/Stephenson six-bar heavy earthmoving bucket linkages.',
      'Designing Delta parallel food-sorting robots (Case Study 1 mobility exception).',
    ],
    K_workedExamplesNote: 'Solved Numericals #1–#4 demonstrate planar, ternary, higher-pair, and Delta spatial DOF checks.',
    L_misconceptions: [
      {
        myth: 'If M = 0 from Kutzbach, the mechanism is guaranteed rigid.',
        correction: 'Special equal-length parallel links (like triple-crank locomotive coupling rods) satisfy redundant loop equations and achieve M = 1 despite M_formula = 0.',
      },
    ],
    M_practiceProblems: [
      'Determine DOF of a 5-bar geared planetary cam press having n = 5, 4 pin joints, and 1 gear mesh (no slip).',
      'Prove why no single-DOF mechanism with only binary pin joints can have n = 5 links.',
    ],
    N_conceptualQuestions: [
      'Why does pure rolling contact count as j₁ = 1 while rolling + sliding counts as j₂ = 1?',
    ],
    O_quizNote: 'See Unit I Quiz Bank Questions 11–22.',
    P_summary: 'Planar and spatial Kutzbach formulas govern topology, while engineers always check for ternary joints, idle DOF, and parallel-geometry exceptions.',
    Q_formulaSheet: [
      { name: 'Planar Kutzbach', latex: 'M = 3(n-1) - 2j_1 - j_2 - F_r', applicability: 'Planar chains (all links move in parallel planes)' },
      { name: 'Spatial Kutzbach', latex: 'M = 6(n-1) - \\sum_{i=1}^{5}(6-i)j_i', applicability: 'Serial & non-redundant spatial manipulators' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 1', section: '§1.8–1.9', printedPages: '8–18', pdfPages: '17–27' },
      { ...VERIFIED_BOOKS.UICKER, chapter: 'Ch. 1 & Ch. 12', section: '§1.6, §12.2', printedPages: '11–14, 369–373', pdfPages: '26–29, 380–384' },
      { ...VERIFIED_BOOKS.MATA, chapter: 'Ch. 1', section: '§1.3', printedPages: '8–12', pdfPages: '20–24' },
    ],
  },
  {
    id: 'u1-t3',
    unitId: 'unit-1',
    title: '1.3 Four-Bar Chain, Kinematic Inversions & Grashof Criterion',
    co: 'CO1',
    btl: 'BTL 3',
    hours: 2,
    A_learningObjectives: [
      'State and apply Grashof’s Law to classify Class I, Class II, and Class III four-bar linkages.',
      'Predict crank-rocker, double-crank (drag-link), and double-rocker behavior across all four kinematic inversions.',
      'Solve closed-form loop-closure equations for coupler and rocker angles.',
    ],
    B_prerequisites: ['Topic 1.2: M = 1 four-bar topology.', 'Law of cosines and complex phasor representation.'],
    C_realWorldMotivation:
      'Selecting whether an electric motor can spin continuously (crank-rocker) or stalls against a physical limit (double-rocker) determines actuator choice in wipers, looms, and rock crushers.',
    D_fundamentalTheory:
      'Grashof’s theorem guarantees that for a planar four-bar chain with link lengths ordered s ≤ p ≤ q ≤ l, at least one link can execute a full 360° revolution relative to another link if and only if s + l ≤ p + q. Grounding different links of the exact same kinematic chain produces distinct kinematic inversions without altering relative link motions.',
    E_definitions: [
      { term: 'Kinematic Inversion', definition: 'Obtaining distinct mechanisms by sequentially fixing each link of a single kinematic chain as ground.' },
      { term: 'Grashof Class I (s + l < p + q)', definition: 'At least one link revolves fully (Crank-Rocker, Double-Crank, or Grashof Double-Rocker).' },
      { term: 'Change-Point Class III (s + l = p + q)', definition: 'All four links align collinearly twice per cycle; requires inertia or phasing pin to prevent circuit crossover.' },
    ],
    F_diagramNote: 'Four-bar loop notation (O₂–A–B–O₄) showing ground L₁, shortest crank L₂, coupler L₃, and rocker L₄.',
    G_equations: [
      { label: 'Grashof Inequality', latex: 's + l \\le p + q', units: 'mm' },
      { label: 'Closed-Form Vector Loop', latex: 'L_2 e^{i\\theta_2} + L_3 e^{i\\theta_3} = L_1 + L_4 e^{i\\theta_4}', units: 'Complex planar loop' },
    ],
    H_derivationSteps: [
      'Order the four link lengths ascending as s ≤ p ≤ q ≤ l.',
      'First verify triangle closure: l < s + p + q (otherwise assembly is physically impossible).',
      'Compare s + l against p + q: if s + l > p + q, no link rotates 360° (Triple-Rocker).',
      'If s + l < p + q, identify shortest link s position: fixed → Double-Crank; adjacent to fixed → Crank-Rocker; opposite fixed → Grashof Double-Rocker.',
    ],
    I_simulationNote: 'Use Sim 1.2 (Four-Bar Simulator) and Sim 1.3 (Grashof Explorer) below to inspect inversions, coupler curves, and circuit branches.',
    J_applications: [
      'Automotive windshield wiper linkage (Crank-Rocker inversion).',
      'Coupled steam locomotive drive wheels (Change-point parallelogram + phasing pin).',
      'Drag-link quick-return drive stage (Double-Crank).',
    ],
    K_workedExamplesNote: 'Worked Numericals #5 and #6 analyze Grashof limits and inversion selection.',
    L_misconceptions: [
      {
        myth: 'If s + l ≤ p + q, every link rotates 360°.',
        correction: 'Only the shortest link rotates 360° relative to its adjacent links (unless the shortest link itself is grounded, making both side links cranks).',
      },
    ],
    M_practiceProblems: [
      'Given lengths 40, 85, 110, and 95 mm, classify every mechanism obtained by fixing each link in turn.',
    ],
    N_conceptualQuestions: [
      'Why does a Grashof Double-Rocker allow the coupler to rotate 360° while neither grounded link completes a full circle?',
    ],
    O_quizNote: 'Attempt Questions 23–34 in the Unit I Quiz Bank.',
    P_summary: 'Grashof’s inequality and inversion rules predict full-rotation capability directly from four scalar link lengths.',
    Q_formulaSheet: [
      { name: 'Grashof Test', latex: 's + l \\le p + q', applicability: 'Any assembled 4R planar linkage' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 1 & Ch. 4', section: '§1.10, §4.6.3', printedPages: '19–21, 87', pdfPages: '28–30, 96' },
      { ...VERIFIED_BOOKS.UICKER, chapter: 'Ch. 1', section: '§1.7–1.9', printedPages: '14–28', pdfPages: '29–43' },
    ],
  },
  {
    id: 'u1-t4',
    unitId: 'unit-1',
    title: '1.4 Single & Double Slider-Crank Chains, Quick-Return & Scotch Yoke',
    co: 'CO1',
    btl: 'BTL 3',
    hours: 1.5,
    A_learningObjectives: [
      'Identify all four inversions of the single slider-crank chain and all three inversions of the double slider-crank chain.',
      'Derive Time Ratio Q and stroke length S for Crank-and-Slotted-Lever and Whitworth quick-return shapers.',
      'Prove exact simple harmonic displacement, velocity, and acceleration in a Scotch Yoke.',
    ],
    B_prerequisites: ['Topic 1.3: Kinematic inversion principles.'],
    C_realWorldMotivation:
      'Transforming continuous motor rotation into reciprocating linear cutting or pure sinusoidal vibration underpins IC engines, shaping machine tools, Oldham shaft couplings, and laboratory vibration shakers.',
    D_fundamentalTheory:
      'Replacing one revolute joint of a 4-bar chain with a prismatic joint yields the single slider-crank (3R-1P). Fixing the cylinder gives the IC engine; fixing the crank gives Whitworth quick-return & rotary engine; fixing the connecting rod yields the Crank-and-Slotted-Lever shaper & oscillating cylinder pump. Replacing two non-adjacent (or adjacent) joints yields the double slider-crank (2R-2P): Elliptical Trammel, Scotch Yoke, and Oldham Coupling.',
    E_definitions: [
      { term: 'Time Ratio', symbol: 'Q', definition: 'Ratio of slower cutting/advance stroke duration to faster idle return stroke duration (Q > 1).' },
      { term: 'Elliptical Trammel', definition: 'First inversion of double slider-crank (slotted plate fixed); any coupler point traces an exact ellipse.' },
      { term: 'Oldham Coupling', definition: 'Inversion of double slider-crank connecting two parallel misaligned shafts at constant 1:1 angular velocity.' },
    ],
    F_diagramNote: 'Geometry of crank-and-slotted lever showing extreme tangent positions perpendicular to the slotted arm.',
    G_equations: [
      { label: 'Crank & Slotted-Lever Time Ratio', latex: '\\cos\\frac{\\beta}{2} = \\frac{r}{C}, \\qquad Q = \\frac{360^\\circ - \\beta}{\\beta}', units: 'r = crank, C = fixed centres' },
      { label: 'Shaper Ram Stroke', latex: 'S = 2\\,AP\\left(\\frac{r}{C}\\right)', units: 'mm (AP = slotted lever length)' },
      { label: 'Scotch Yoke SHM Laws', latex: 'x = r\\cos\\theta, \\quad v = -r\\omega\\sin\\theta, \\quad a = -r\\omega^2\\cos\\theta', units: 'mm, mm/s, mm/s²' },
    ],
    H_derivationSteps: [
      'For Crank-and-Slotted Lever, ram extreme positions occur where slotted arm AP is tangent to the crank circle (∠ABC = 90°).',
      'In right triangle ABC, cos(β/2) = CB / AC = r / C, yielding return crank sweep β = 2 arccos(r/C).',
      'Since crank rotates at constant ω, cutting time / return time equals α / β = (360° - β) / β.',
      'By triangle similarity along slotted arm AP, stroke S = 2 AP sin(90° - β/2) = 2 AP (r/C).',
    ],
    I_simulationNote: 'Run Sim 1.4 (Slider-Crank), Sim 1.5 (Quick-Return), and Sim 1.6 (Scotch Yoke) below.',
    J_applications: [
      'IC engine crankshaft-piston drive & offset low-side-thrust piston geometry.',
      'Horizontal shaping machine quick-return ram.',
      'Scotch Yoke valve actuators & vibration shakers; Oldham misaligned shaft couplings.',
    ],
    K_workedExamplesNote: 'Solved Numericals #7 and #8 cover offset slider-crank stroke and shaper Time Ratio sizing.',
    L_misconceptions: [
      {
        myth: 'A slider-crank piston executes pure simple harmonic motion.',
        correction: 'Only a connecting rod of infinite length (l/r → ∞) or a Scotch Yoke generates pure SHM; finite l/r adds secondary harmonic distortion.',
      },
    ],
    M_practiceProblems: ['Find crank radius r for a 320 mm fixed-centre shaper required to achieve Time Ratio Q = 1.8.'],
    N_conceptualQuestions: ['How does switching fixed link from connecting rod to crank convert Crank-and-Slotted Lever into Whitworth Quick Return?'],
    O_quizNote: 'Attempt Questions 35–42 in Unit I Quiz Bank.',
    P_summary: 'Single and double slider-crank inversions bridge rotary prime movers to reciprocating tools, offset couplings, and pure harmonic motion.',
    Q_formulaSheet: [
      { name: 'Offset Slider Stroke', latex: 'S = \\sqrt{(l+r)^2 - e^2} - \\sqrt{(l-r)^2 - e^2}', applicability: 'Offset planar slider-crank (l > r + |e|)' },
      { name: 'Shaper Time Ratio', latex: 'Q = \\frac{360^\\circ - 2\\cos^{-1}(r/C)}{2\\cos^{-1}(r/C)}', applicability: 'Crank-and-slotted lever (r < C)' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 1 & Ch. 5', section: '§1.11–1.12, §5.2', printedPages: '22–23, 109–110', pdfPages: '31–33, 118–119' },
      { ...VERIFIED_BOOKS.SINGH, chapter: 'Ch. 1', section: '§1.12–1.13', printedPages: '34–40', pdfPages: '57–63' },
    ],
  },
  {
    id: 'u1-t5',
    unitId: 'unit-1',
    title: '1.5 Toggle, Straight-Line Mechanisms, Pantograph, Transmission Angle & Dead Centres',
    co: 'CO1',
    btl: 'BTL 3–4',
    hours: 2,
    A_learningObjectives: [
      'Calculate Ideal Mechanical Advantage (MA) for toggle mechanisms near collinear dead-centre.',
      'Distinguish exact straight-line mechanisms (Peaucellier–Lipkin) from approximate linkages (Watt, Chebyshev, Hoekens).',
      'Analyze pantograph scaling ratio and evaluate linkage quality using transmission angle γ.',
    ],
    B_prerequisites: ['Virtual work equilibrium and four-bar geometry (Topics 1.3–1.4).'],
    C_realWorldMotivation:
      'Jaw crushers and injection molding clamps multiply actuator force 20× via toggle dead centres, whereas poorly designed four-bar transmission angles (γ < 40°) bind and stall under load.',
    D_fundamentalTheory:
      'By conservation of instantaneous power (F_in v_in = F_out v_out), ideal mechanical advantage approaches infinity wherever output velocity vanishes at a toggle/dead-centre singularity. Straight-line mechanisms replace expensive linear slideways with pure revolute pins—Peaucellier’s 8-link inversor produces mathematically exact straight lines, while Watt’s 4-bar produces compact approximate straight motion.',
    E_definitions: [
      { term: 'Transmission Angle', symbol: 'γ', definition: 'Acute angle between coupler force line and output rocker axis; optimal value is 90°, practical bounds 45° ≤ γ ≤ 135°.' },
      { term: 'Dead-Centre Position', definition: 'Configuration where driver crank and coupler become collinear, yielding zero output rocker motion unless external inertia/flywheel carries through.' },
      { term: 'Pantograph', definition: 'Homothetic parallelogram linkage copying or scaling any planar curve at fixed ratio OQ/OP.' },
    ],
    F_diagramNote: 'Transmission angle γ at pin B and collinear dead-centre limit alignment.',
    G_equations: [
      { label: 'Symmetric Toggle Ideal Mechanical Advantage', latex: '\\text{MA}_{\\text{ideal}} = \\frac{F_{\\text{out}}}{F_{\\text{in}}} = \\frac{1}{2\\tan\\alpha}', units: 'Dimensionless ratio' },
      { label: 'Peaucellier Exact Inversion Constant', latex: 'OP \\cdot OQ = b^2 - a^2 = \\text{const}', units: 'mm² (straight line when OA = AD)' },
    ],
    H_derivationSteps: [
      'For symmetric toggle links of length L inclined at angle α to slider line, vertical input drop is y = L sin α and jaw span is x = 2 L cos α.',
      'Differentiating virtual displacements: dy = L cos α dα, dx = -2 L sin α dα.',
      'Equating virtual work F_in |dy| = F_out |dx| yields F_in = 2 F_out tan α, so MA = 1 / (2 tan α).',
      'Note that γ = 90° - α at the symmetric jaw, directly showing why extreme mechanical advantage corresponds to small α and near-collinear toggle lock.',
    ],
    I_simulationNote: 'Explore Sim 1.7 (Pantograph), Sim 1.8 (Toggle), and Sim 1.9 (Robotic Arm Singularities) below.',
    J_applications: [
      'Rock jaw crushers & quick-release welding toggle clamps.',
      'Railway overhead electric pantographs & engraving/plasma profile copiers.',
      'Automotive trunk lid hinges and Watt-linkage rear axle lateral locators.',
    ],
    K_workedExamplesNote: 'Worked Numericals #9 and #10 evaluate Toggle clamping MA and Peaucellier inversion dimensions.',
    L_misconceptions: [
      {
        myth: 'Designing a linkage near γ = 5° improves drive torque transmission.',
        correction: 'Low transmission angle γ → 0° amplifies bearing friction and risks locking when driving the rocker; high MA is safe only at an intended toggle clamp dead-centre.',
      },
    ],
    M_practiceProblems: ['Compare extreme transmission angles γ_min and γ_max for a crank-rocker when θ₂ = 0° and θ₂ = 180°.'],
    N_conceptualQuestions: ['Why does Watt’s four-bar generate an S-curve figure-8 path while Peaucellier’s 8-bar traces an exact mathematical line?'],
    O_quizNote: 'Attempt Questions 43–52 in the Unit I Quiz Bank.',
    P_summary: 'Transmission angle governs dynamic drive smoothness, dead centres create useful toggle force multiplication, and pantograph/straight-line linkages solve precision guidance with lower pairs.',
    Q_formulaSheet: [
      { name: 'Toggle MA', latex: '\\text{MA} = \\frac{1}{2\\tan\\alpha}', applicability: 'Frictionless symmetric toggle at angle α' },
      { name: 'Four-Bar Extreme γ', latex: '\\cos\\gamma_{\\min,\\max} = \\frac{L_3^2 + L_4^2 - (L_1 \\mp L_2)^2}{2 L_3 L_4}', applicability: 'Crank-rocker at θ₂ = 0° and 180°' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 4', section: '§4.7–4.9', printedPages: '90–95', pdfPages: '99–104' },
      { ...VERIFIED_BOOKS.KHURMI, chapter: 'Ch. 9', section: '§9.1–9.7', printedPages: '232–239', pdfPages: '241–248' },
      { ...VERIFIED_BOOKS.SINGH, chapter: 'Ch. 1 & Ch. 4', section: '§1.12, §4.2–4.3', printedPages: '35, 209–218', pdfPages: '58, 232–241' },
    ],
  },
];
