import { VERIFIED_BOOKS } from '../../data/syllabusData';
import { StandardTopicContent } from '../../types/kinelab';

export const UNIT3_TOPICS: StandardTopicContent[] = [
  {
    id: 'u3-t1',
    unitId: 'unit-3',
    title: '3.1 Type, Number & Dimensional Synthesis; Function, Path & Motion Generation',
    co: 'CO3',
    btl: 'BTL 3–4',
    hours: 1.5,
    A_learningObjectives: [
      'Distinguish kinematic analysis from kinematic synthesis (inverse design problem).',
      'Classify the three classical stages of synthesis: Type, Number, and Dimensional synthesis.',
      'Differentiate clearly between Function Generation, Path Generation, and Motion Generation (Rigid-Body Guidance).',
    ],
    B_prerequisites: ['Unit I mobility Grübler formula', 'Unit II loop-closure equations'],
    C_realWorldMotivation:
      'While analysis asks "how fast does this given linkage move?", engineers are paid to solve synthesis: "which linkage dimensions will force this gripper to lift a bottle cleanly over a guard rail?"',
    D_fundamentalTheory:
      'Mechanism synthesis reverses the analysis workflow. Type synthesis chooses topology (linkage vs. cam vs. belt vs. gear). Number synthesis determines valid link and joint counts yielding desired DOF (Grübler parity). Dimensional synthesis determines scalar link lengths and pivot coordinates to realize Function Generation θ₄ = f(θ₂), Path Generation P(x,y), or Motion Generation (position + orientation).',
    E_definitions: [
      { term: 'Type Synthesis', definition: 'Selecting the kind of mechanical elements (4-bar pins, cams, gears, hydraulics) suited to the task.' },
      { term: 'Number Synthesis', definition: 'Determining integer link/joint combinations (e.g., 4-bar, 6-bar Watt/Stephenson) for M = 1.' },
      { term: 'Function Generation', definition: 'Coordinating output crank/slider displacement strictly as a function of input motion: ψ = f(φ).' },
      { term: 'Path Generation', definition: 'Guiding a coupler tracer point along a specified 2D trajectory (with or without prescribed timing).' },
      { term: 'Motion Generation (Rigid-Body Guidance)', definition: 'Guiding an entire rigid body sequentially through prescribed (x, y, θ) poses.' },
    ],
    F_diagramNote: 'Visual contrast of Function Generation, Path Generation, and Motion Generation requirements.',
    G_equations: [
      { label: 'Independent Precision Limits (Unconstrained 4-Bar Motion)', latex: 'N_{\\max,\\text{motion}} = 5 \\text{ poses}, \\qquad N_{\\max,\\text{path}} = 9 \\text{ points}', units: 'Burmester & algebraic limits' },
    ],
    H_derivationSteps: [
      'Formulate task specification (input/output angles OR target waypoints OR body poses).',
      'Perform Type + Number synthesis to select 4R or slider-crank M = 1 topology.',
      'Execute Dimensional synthesis graphically or analytically to solve unknown link lengths.',
      'Verify final linkage for Grashof mobility, transmission angle, and circuit/branch defects.',
    ],
    I_simulationNote: 'Use Sim 3.1 (Four-Bar Designer) and Sim 3.2 (Path Generation) below.',
    J_applications: ['Automotive multi-link trunk/hood hinges (Motion Generation)', 'Film-advance/sewing feed dogs (Path Generation)', 'Analog pressure gauge linkages (Function Generation)'],
    K_workedExamplesNote: 'Solved Numerical #1 walks through Type, Number & Task classification for industrial automation.',
    L_misconceptions: [
      { myth: 'Any 3-point synthesized four-bar automatically rotates 360° smoothly through all poses in one continuous sweep.', correction: 'Circuit defects (poses landing on separate open vs. crossed assembly branches) or order defects can break continuous motion and MUST be verified.' },
    ],
    M_practiceProblems: ['Classify an automotive windshield wiper, a dump-truck tailgate lifter, and an analog bourdon gauge into Function, Path, or Motion generation.'],
    N_conceptualQuestions: ['Why can a 4-bar linkage synthesize at most 5 arbitrary rigid-body guidance poses?'],
    O_quizNote: 'Attempt Questions 1–10 in the Unit III Quiz Bank.',
    P_summary: 'Type, Number, and Dimensional synthesis form a systematic pipeline turning motion requirements into valid four-bar geometry.',
    Q_formulaSheet: [
      { name: 'Four-Bar Function Variables', latex: '3 \\text{ ratios } (L_2/L_1, L_3/L_1, L_4/L_1) \\implies 3 \\text{ exact precision points}', applicability: 'Baseline Freudenstein point-matching' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.UICKER, chapter: 'Ch. 11', section: '§11.1–11.2', printedPages: '332–333', pdfPages: '343–344' },
      { ...VERIFIED_BOOKS.SINGH, chapter: 'Ch. 16', section: '§16.1–16.5', printedPages: '1023–1029', pdfPages: '1046–1052' },
    ],
  },
  {
    id: 'u3-t2',
    unitId: 'unit-3',
    title: '3.2 Graphical Two-Position Synthesis (Rocker Output & Rigid-Body Guidance)',
    co: 'CO3',
    btl: 'BTL 4',
    hours: 2,
    A_learningObjectives: [
      'Synthesize a two-position crank-rocker achieving prescribed rocker throw Δθ₄ with 1:1 timing.',
      'Locate infinite valid fixed ground pivots O₂ and O₄ using perpendicular bisectors for two-position rigid-body guidance.',
      'Identify the two-position roto-pole P₁₂.',
    ],
    B_prerequisites: ['Perpendicular bisector locus theorem', 'Topic 3.1 synthesis definitions'],
    C_realWorldMotivation:
      'Industrial clamping doors, dump chutes, and toggle grippers frequently swing between two clean open/closed stops where graphical bisectors give designers complete freedom over pivot placement.',
    D_fundamentalTheory:
      'Every point equidistant from Pose 1 attachment A₁ and Pose 2 attachment A₂ MUST lie on the perpendicular bisector of chord A₁A₂. Choosing any pivot O₂ along this bisector fixes crank/rocker radius R_A = |O₂A₁| = |O₂A₂|, guaranteeing zero dimensional mismatch at both end poses. The intersection of A and B bisectors defines the unique Roto-Pole P₁₂.',
    E_definitions: [
      { term: 'Perpendicular Bisector Locus', definition: 'Geometric line of all possible ground pivots equidistant from two corresponding coupler pin positions.' },
      { term: 'Roto-Pole (P₁₂)', definition: 'Single fixed point about which Pose 1 rigidly rotates purely into Pose 2.' },
    ],
    F_diagramNote: 'Intersecting midnormals of A₁A₂ and B₁B₂ locate ground pivots O₂, O₄ and pole P₁₂.',
    G_equations: [
      { label: 'Two-Position Equidistance Constraint', latex: '|O_2 A_1| = |O_2 A_2|, \\qquad |O_4 B_1| = |O_4 B_2|', units: 'mm' },
      { label: 'Symmetric Crank-Rocker Two-Position (1:1 Time)', latex: 'O_2 \\text{ on chord } B_1 B_2 \\text{ extension}, \\quad L_2 = \\frac{|B_1 O_2| - |B_2 O_2|}{2}? \\; \\text{Wait: } L_2 = \\frac{B_1 B_2}{2}', units: 'Symmetric inline rocker stroke' },
    ],
    H_derivationSteps: [
      'Draw the moving rigid link at Pose 1 (A₁B₁) and Pose 2 (A₂B₂) in the fixed plane.',
      'Construct the perpendicular bisector of segment A₁A₂ and select convenient ground pivot O₂ anywhere on it.',
      'Construct the perpendicular bisector of segment B₁B₂ and select convenient ground pivot O₄ anywhere on it.',
      'Join O₂A₁ (radius L₂) and O₄B₁ (radius L₄) and inspect Grashof mobility + transmission angle.',
    ],
    I_simulationNote: 'Interact directly with Sim 3.3 (Two-Position Body Guidance) below.',
    J_applications: ['Pneumatic hatch & valve flapper actuators', 'Switchgear rocker linkages', 'Two-stop transfer arms'],
    K_workedExamplesNote: 'Solved Numerical #2 & #3 compute two-position rocker synthesis & perpendicular bisector pivot geometry.',
    L_misconceptions: [
      { myth: 'Two-position guidance has only one unique ground pivot solution.', correction: 'Two poses impose only 1 linear constraint per pivot, leaving a whole infinite line (the perpendicular bisector) of valid pivots—engineers pick the pivot optimizing compactness and γ.' },
    ],
    M_practiceProblems: ['Find ground pivot equation for A₁ = (20, 40) and A₂ = (60, 80).'],
    N_conceptualQuestions: ['If Pose 1 and Pose 2 are strictly parallel without rotation, what happens to the A and B perpendicular bisectors?'],
    O_quizNote: 'Attempt Questions 11–20 in Unit III Quiz Bank.',
    P_summary: 'Perpendicular bisectors give unlimited design flexibility for 2-position guidance before tightening constraints at 3 positions.',
    Q_formulaSheet: [
      { name: 'Bisector Dot Product Condition', latex: '(\\vec{O}_2 - \\vec{M}_A)\\cdot(\\vec{A}_2 - \\vec{A}_1) = 0', applicability: 'Where M_A is midpoint of A₁A₂' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 5', section: '§5.4–5.7', printedPages: '114–119', pdfPages: '123–128' },
      { ...VERIFIED_BOOKS.UICKER, chapter: 'Ch. 11', section: '§11.3–11.4', printedPages: '333–335', pdfPages: '344–346' },
    ],
  },
  {
    id: 'u3-t3',
    unitId: 'unit-3',
    title: '3.3 Three-Position Synthesis, Relative Pole & Inversion Methods; Circuit/Branch Defects',
    co: 'CO3',
    btl: 'BTL 4',
    hours: 2,
    A_learningObjectives: [
      'Synthesize exact ground pivots O₂ and O₄ for three prescribed rigid-body guidance poses using circumcentre intersections.',
      'Explain Kinematic Inversion & Relative Pole graphical synthesis for three input-output angle pairs.',
      'Diagnose Circuit, Branch, and Order defects in synthesized four-bar mechanisms.',
    ],
    B_prerequisites: ['Topic 3.2 perpendicular bisectors', 'Kinematic inversion concept'],
    C_realWorldMotivation:
      'Industrial assembly arms must pick a bracket horizontally, tilt 35° to clear a fixture, and seat it vertically at 90°—three exact poses fix unique circumcentre pivots.',
    D_fundamentalTheory:
      'Three positions A₁, A₂, A₃ uniquely define a single circle whose center O₂ is the intersection of the perpendicular bisectors of A₁A₂ and A₂A₃. Likewise, O₄ is the unique circumcentre of B₁, B₂, B₃. For three-position function generation (θ₂ᵢ, θ₄ᵢ), Kinematic Inversion locks link 2 relative to ground and rotates ground backwards around O₂, forcing output points into circumcentres. Every synthesized linkage must be audited for Order defects (poses visited out of sequence), Branch defects (hitting a toggle singularity), and Circuit defects (needing disassembly between poses).',
    E_definitions: [
      { term: 'Circumcentre Pivot', definition: 'Unique intersection of perpendicular bisectors through 3 points (A₁, A₂, A₃), equidistant from all three.' },
      { term: 'Relative Pole (R₁₂)', definition: 'Pole connecting link 4 motion relative to inverted stationary input link 2.' },
      { term: 'Circuit Defect', definition: 'Failure where at least one precision pose lies on the opposite assembly circuit (−1 vs +1), impossible to reach continuously.' },
      { term: 'Branch Defect', definition: 'Failure where the mechanism passes through a change-point or rocker toggle lock between precision points.' },
    ],
    F_diagramNote: 'Unique circumcentre O₂ formed by intersecting bisectors of A₁A₂ and A₂A₃.',
    G_equations: [
      { label: 'Three-Position Equidistance Constraint', latex: '|O_2 A_1| = |O_2 A_2| = |O_2 A_3|, \\qquad |O_4 B_1| = |O_4 B_2| = |O_4 B_3|', units: 'Unique circle through 3 points' },
    ],
    H_derivationSteps: [
      'Plot coupler attachment points A₁, A₂, A₃ and B₁, B₂, B₃ across Poses 1, 2, 3.',
      'Intersect midnormals a₁₂ and a₂₃ to locate unique fixed crank pivot O₂.',
      'Intersect midnormals b₁₂ and b₂₃ to locate unique fixed follower pivot O₄.',
      'Check Grashof condition, open/crossed branch sign det(AB × BO₄), and pose order 1→2→3 along continuous rotation.',
    ],
    I_simulationNote: 'Run Sim 3.4 (Three-Position Rigid-Body Guidance) and Case Study 3 (MotionGen/PMKS+ Pick-and-Place) below.',
    J_applications: ['Three-station automotive windscreen mounting arms', 'CNC tool-changer swing forks', 'Hospital bed multi-posture linkages'],
    K_workedExamplesNote: 'Solved Numerical #4 computes exact circumcentre O₂ and radius L₂ from three target points.',
    L_misconceptions: [
      { myth: 'If Circumcentres O₂ and O₄ close cleanly on paper, the linkage is guaranteed ready for fabrication.', correction: 'Even exact 3-position circumcentre linkages frequently suffer circuit or branch defects—always sweep θ₂ across all poses before cutting parts!' },
    ],
    M_practiceProblems: ['Demonstrate why three collinear coupler pin positions drive ground pivot O₂ to infinity (requiring a prismatic slider instead of a revolute crank).'],
    N_conceptualQuestions: ['How can you swap an incompatible circuit defect using a cognitive cognate or shifting attachment point B along the coupler?'],
    O_quizNote: 'Attempt Questions 21–30 in Unit III Quiz Bank.',
    P_summary: 'Three-position circumcentre & inversion syntheses yield unique ground pivots, subject to mandatory circuit, branch, and order defect checks.',
    Q_formulaSheet: [
      { name: '3-Point Determinant Collinearity Check', latex: '\\det\\begin{bmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{bmatrix} \\ne 0', applicability: 'Required for finite ground pivot O₂ or O₄' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 5', section: '§5.8–5.9', printedPages: '119–120', pdfPages: '128–129' },
      { ...VERIFIED_BOOKS.UICKER, chapter: 'Ch. 11', section: '§11.6–11.7', printedPages: '338–340', pdfPages: '349–351' },
      { ...VERIFIED_BOOKS.SINGH, chapter: 'Ch. 16', section: '§16.6–16.7', printedPages: '1029–1035', pdfPages: '1052–1058' },
    ],
  },
  {
    id: 'u3-t4',
    unitId: 'unit-3',
    title: "3.4 Freudenstein's Equation & Analytical Function Generation",
    co: 'CO3',
    btl: 'BTL 4–5',
    hours: 2,
    A_learningObjectives: [
      "Derive Freudenstein's algebraic equation K₁ cos θ₄ − K₂ cos θ₂ + K₃ = cos(θ₂ − θ₄) from scalar loop closure.",
      'Solve the 3×3 linear system for link length ratios L₂/L₁, L₃/L₁, L₄/L₁ matching three precision pairs (θ₂ᵢ, θ₄ᵢ).',
      'Explain scale & rotation invariance and handle negative link signs cleanly.',
    ],
    B_prerequisites: ['Unit II scalar loop closure', 'Linear systems of 3 equations in 3 unknowns'],
    C_realWorldMotivation:
      'Before electronic microcontrollers, mechanical analog computers on ships, aircraft, and carburetors synthesized y = log(x), x², or sin(x) using compact Freudenstein four-bar linkages.',
    D_fundamentalTheory:
      'Eliminating coupler angle θ₃ from scalar loop equations L₂ cos θ₂ + L₃ cos θ₃ = L₁ + L₄ cos θ₄ and L₂ sin θ₂ + L₃ sin θ₃ = L₄ sin θ₄ by isolating L₃, squaring, and adding yields a linear equation in three dimensionless ratios K₁ = L₁/L₂, K₂ = L₁/L₄, and K₃ = (L₁² + L₂² − L₃² + L₄²)/(2 L₂ L₄). Substituting 3 precision pairs solves K₁, K₂, K₃ directly by matrix inversion.',
    E_definitions: [
      { term: 'Freudenstein Parameters', symbol: 'K₁, K₂, K₃', definition: 'Three linear unknowns mapping directly to dimensionless four-bar length ratios.' },
      { term: 'Scale Invariance', definition: 'Scaling all 4 links proportionally yields identical input-output angles (θ₂, θ₄).' },
    ],
    F_diagramNote: 'Four-bar input/output angles θ₂, θ₄ governed by Freudenstein linear ratios.',
    G_equations: [
      { label: "Freudenstein's Equation", latex: 'K_1\\cos\\theta_4 - K_2\\cos\\theta_2 + K_3 = \\cos(\\theta_2 - \\theta_4)', units: 'Dimensionless' },
      { label: 'Parameter Definitions', latex: 'K_1 = \\frac{L_1}{L_2}, \\quad K_2 = \\frac{L_1}{L_4}, \\quad K_3 = \\frac{L_1^2 + L_2^2 - L_3^2 + L_4^2}{2 L_2 L_4}', units: 'Link ratios' },
    ],
    H_derivationSteps: [
      'Isolate coupler terms: L₃ cos θ₃ = L₁ + L₄ cos θ₄ − L₂ cos θ₂ and L₃ sin θ₃ = L₄ sin θ₄ − L₂ sin θ₂.',
      'Square both equations and add (using cos²θ₃ + sin²θ₃ = 1) to eliminate θ₃ completely.',
      'Divide every term by 2 L₂ L₄ and group link ratios into K₁, K₂, K₃.',
      'Evaluate at 3 precision pairs (θ₂₁, θ₄₁), (θ₂₂, θ₄₂), (θ₂₃, θ₄₃) and solve 3×3 matrix for K₁, K₂, K₃; recover L₂ = L₁/K₁, L₄ = L₁/K₂, L₃ = √(L₁² + L₂² + L₄² − 2L₂L₄K₃).',
    ],
    I_simulationNote: 'Run Sim 3.5 (Freudenstein Function Generator) below to synthesize exact link lengths in real time.',
    J_applications: ['Nonlinear valve flow-linearity linkages', 'Mechanical computing scales y = x² / sin x', 'Throttle pedal cam-linkage curves'],
    K_workedExamplesNote: 'Worked Numericals #5, #6, and #7 synthesize exact Freudenstein mechanisms including negative link interpretation.',
    L_misconceptions: [
      { myth: 'A negative value for L₂ or L₄ from K₁ or K₂ means the synthesis failed.', correction: 'A negative length simply flips that crank/follower vector by 180° relative to datum angle at the pivot!' },
    ],
    M_practiceProblems: ['Map y = x² over x ∈ [0, 2] onto input sweep Δθ₂ = 60° and output sweep Δθ₄ = 90° using 3 precision points.'],
    N_conceptualQuestions: ['How many total precision points can Freudenstein’s equation match if datum angles θ₂₀ and θ₄₀ are ALSO treated as unknowns (5-point synthesis)?'],
    O_quizNote: 'Attempt Questions 31–42 in Unit III Quiz Bank.',
    P_summary: 'Freudenstein turns nonlinear transcendental linkage equations into a fast exact 3×3 linear algebra problem.',
    Q_formulaSheet: [
      { name: 'Coupler Length Recovery', latex: 'L_3 = \\sqrt{L_1^2 + L_2^2 + L_4^2 - 2 L_2 L_4 K_3}', applicability: 'Valid when radicand > 0' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.STANISIC, chapter: 'Ch. 8', section: '§8.1–8.2 Eqs. 8.4–8.5', printedPages: '351–379', pdfPages: '371–399' },
      { ...VERIFIED_BOOKS.UICKER, chapter: 'Ch. 11', section: '§11.13', printedPages: '352–355', pdfPages: '363–366' },
      { ...VERIFIED_BOOKS.SINGH, chapter: 'Ch. 16', section: '§16.9.4–16.10', printedPages: '1039–1054', pdfPages: '1062–1077' },
    ],
  },
  {
    id: 'u3-t5',
    unitId: 'unit-3',
    title: '3.5 Precision Points, Chebyshev Spacing, Structural Error, Transmission Angle & Quick-Return Design',
    co: 'CO3',
    btl: 'BTL 4–5',
    hours: 1.5,
    A_learningObjectives: [
      'Calculate optimal precision points using Chebyshev spacing formula and semicircle polygon graphics.',
      'Distinguish Structural Error from Mechanical Error and minimize minimax error via Chebyshev nodes.',
      'Synthesize Crank-and-Slotted-Lever quick-return linkages and optimize coupler path error under γ_min constraints.',
    ],
    B_prerequisites: ['Freudenstein synthesis (Topic 3.4)', 'Quick-return Time Ratio (Unit I)'],
    C_realWorldMotivation:
      'Choosing evenly spaced precision points produces large error spikes near domain endpoints [x_min, x_max]; Chebyshev spacing shrinks worst-case minimax error without adding extra links.',
    D_fundamentalTheory:
      'Because a finite four-bar linkage matches y = f(x) identically ONLY at precision points x₁…xₙ, deviations E(x) = f(x) − f_generated(x) occur everywhere between nodes—called Structural Error. Chebyshev’s minimax polynomial theory places precision nodes closer to domain boundaries via projections of an inscribed regular 2n-gon onto a semicircle of diameter (x_max − x_min).',
    E_definitions: [
      { term: 'Precision (Accuracy) Points', definition: 'Exact values x_j where generated output agrees with desired ideal function (E = 0).' },
      { term: 'Structural Error', symbol: 'E(x)', definition: 'Theoretical difference between desired ideal curve f(x) and exact mathematical linkage output (ignoring manufacturing tolerance).' },
      { term: 'Mechanical Error', definition: 'Additional inaccuracy caused by link manufacturing tolerances, pin joint clearances, and elastic deflection.' },
    ],
    F_diagramNote: 'Semicircle projection locating Chebyshev precision points clustered near domain boundaries.',
    G_equations: [
      { label: 'Chebyshev Spacing Formula (n nodes)', latex: 'x_j = \\frac{x_0 + x_{n+1}}{2} - \\frac{x_{n+1} - x_0}{2}\\cos\\!\\left(\\frac{(2j - 1)\\pi}{2n}\\right)', units: 'j = 1, 2, ..., n' },
      { label: 'Quick-Return Synthesis Sizing', latex: '\\beta = \\frac{360^\\circ}{Q + 1}, \\quad r = AC\\cos\\!\\left(\\frac{\\beta}{2}\\right), \\quad AP = \\frac{S\\,AC}{2r}', units: 'mm, deg' },
    ],
    H_derivationSteps: [
      'Draw semicircle centered at midpoint (x₀ + x_{n+1})/2 with radius (x_{n+1} − x₀)/2.',
      'Inscribe half of a regular 2n-sided polygon with vertical end faces.',
      'Drop perpendiculars from vertices to diameter axis to read nodes x₁…xₙ.',
      'Verify final synthesized linkage via Sim 3.6–3.8 and Case Study 3 open tools (MotionGen/PMKS+/LinkLab).',
    ],
    I_simulationNote: 'Use Sim 3.6 (Chebyshev), Sim 3.7 (Quick-Return Designer), Sim 3.8 (Path Optimizer), and Case Study 3 below.',
    J_applications: ['Precision aircraft control linkages', 'High-speed packaging pick-and-place robots', 'Adjustable shaper drives'],
    K_workedExamplesNote: 'Worked Numericals #8, #9, and #10 solve Chebyshev spacing, structural error, and Quick-Return dimensional design.',
    L_misconceptions: [
      { myth: 'Structural error and mechanical error mean the same tolerance deviation.', correction: 'Structural error exists even with ZERO manufacturing error (infinite precision machining), purely from mechanism kinematic limits.' },
    ],
    M_practiceProblems: ['Find 4 Chebyshev precision points over interval x ∈ [1, 5].'],
    N_conceptualQuestions: ['Why does uniform spacing yield larger structural error near interval ends compared to Chebyshev spacing?'],
    O_quizNote: 'Attempt Questions 43–52 in Unit III Quiz Bank.',
    P_summary: 'Chebyshev spacing, quick-return geometry, and bounded optimization close the engineering design loop from specification to CAD prototype.',
    Q_formulaSheet: [
      { name: '3-Point Chebyshev Shortcut', latex: 'x_{1,2,3} = \\text{mid} - \\text{half}\\cdot\\{\\cos 30^\\circ,\\; 0,\\; -\\cos 30^\\circ\\}', applicability: 'cos 30° = 0.86603' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.UICKER, chapter: 'Ch. 11', section: '§11.5, §11.8', printedPages: '335–338, 341–342', pdfPages: '346–349, 352–353' },
      { ...VERIFIED_BOOKS.SINGH, chapter: 'Ch. 16', section: '§16.8–16.9.3', printedPages: '1036–1038', pdfPages: '1059–1061' },
    ],
  },
];
