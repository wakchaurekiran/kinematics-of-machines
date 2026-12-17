import { VERIFIED_BOOKS } from '../../data/syllabusData';
import { StandardTopicContent } from '../../types/kinelab';

export const UNIT2_TOPICS: StandardTopicContent[] = [
  {
    id: 'u2-t1',
    unitId: 'unit-2',
    title: '2.1 Position, Displacement & Vector-Loop Formulation (Four-Bar & Slider-Crank)',
    co: 'CO2',
    btl: 'BTL 3–4',
    hours: 2,
    A_learningObjectives: [
      'Formulate closed vector-loop equations for planar four-bar and offset slider-crank mechanisms.',
      'Derive closed-form algebraic solutions and half-angle tangent formulas (Freudenstein / Raven complex phasors).',
      'Distinguish open (+1) and crossed (−1) assembly circuits analytically.',
    ],
    B_prerequisites: ['Complex numbers (Euler identity e^{iθ} = cosθ + i sinθ)', 'Unit I Grashof closure limits'],
    C_realWorldMotivation:
      'Computer-aided mechanism tools (PMKS+, MotionGen, SOLIDWORKS Motion) compute millions of positions numerically from closed vector loops rather than manual compass arcs.',
    D_fundamentalTheory:
      'Each link is represented as a 2D displacement vector R_k = L_k e^{iθ_k}. Traversing a closed kinematic loop sums to zero (R₂ + R₃ − R₄ − R₁ = 0). Separating Real (x) and Imaginary (y) components creates two coupled scalar trigonometric equations solving two unknown link angles (θ₃, θ₄) or one angle and slider stroke (θ₃, x).',
    E_definitions: [
      { term: 'Vector-Loop Equation', definition: 'Directed sum of link phasors around a closed kinematic chain equated to zero.' },
      { term: 'Raven / Complex Phasor Method', definition: 'Analytical method representing planar links as R e^{iθ} and differentiating w.r.t. time.' },
      { term: 'Assembly Circuit', definition: 'One of two distinct geometric closure solutions (+1 open or −1 crossed) separated by change points.' },
    ],
    F_diagramNote: 'Complex loop phasor notation R₂ + R₃ = R₁ + R₄ on planar four-bar chain.',
    G_equations: [
      { label: 'Four-Bar Loop Closure (Complex)', latex: 'L_2 e^{i\\theta_2} + L_3 e^{i\\theta_3} - L_4 e^{i\\theta_4} - L_1 = 0', units: 'mm' },
      { label: 'Offset Slider-Crank Loop Closure', latex: 'L_2 e^{i\\theta_2} + L_3 e^{i\\theta_3} = x\\hat{i} + e\\hat{j}', units: 'mm' },
    ],
    H_derivationSteps: [
      'Assign fixed frame O₂ = (0,0) and ground O₄ = (L₁, 0).',
      'Compute crank-pin vector A = (L₂ cos θ₂, L₂ sin θ₂) and diagonal distance S = |O₄ − A|.',
      'Solve triangle A–B–O₄ via Law of Cosines for interior angle α at A and transmission angle γ at B.',
      'Compute θ₃ = φ ± α depending on open/crossed branch, then θ₄ = atan2(B_y, B_x − L₁).',
    ],
    I_simulationNote: 'Use Sim 2.1 (Vector-Loop Analytical Solver) and Sim 2.3 (Slider-Crank P-V-A) below.',
    J_applications: ['Spreadsheet & Python kinematic sweeps', 'Automotive suspension bump-steer calculation', 'Robot leg gait planning'],
    K_workedExamplesNote: 'See Unit II Solved Numericals #1 and #9 for explicit closed-form vector-loop position and velocity checks.',
    L_misconceptions: [
      { myth: 'Using sin⁻¹ or cos⁻¹ directly always gives the right quadrant for θ₃ and θ₄.', correction: 'Always use two-argument atan2(y, x) or half-angle tan⁻¹ formulas to avoid 180° quadrant ambiguity.' },
    ],
    M_practiceProblems: ['Write the Re/Im scalar loop equations for an inverted crank-slider pump.'],
    N_conceptualQuestions: ['Why does a non-circular four-bar equation always admit either 0, 1 (limit), or 2 geometric closures?'],
    O_quizNote: 'Attempt Questions 1–10 in the Unit II Quiz Bank.',
    P_summary: 'Vector-loop equations form the analytical foundation from which both velocity and acceleration follow via pure time differentiation.',
    Q_formulaSheet: [
      { name: 'Four-Bar Scalar Loop', latex: 'L_2\\cos\\theta_2 + L_3\\cos\\theta_3 = L_1 + L_4\\cos\\theta_4', applicability: 'Horizontal ground axis θ₁ = 0°' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 4', section: '§4.6', printedPages: '82–89', pdfPages: '91–98' },
      { ...VERIFIED_BOOKS.MATA, chapter: 'Ch. 3', section: '§3.1 (Raven)', printedPages: '111–133', pdfPages: '123–145' },
      { ...VERIFIED_BOOKS.STANISIC, chapter: 'Ch. 2', section: '§2.1–2.3', printedPages: '55–79', pdfPages: '75–99' },
    ],
  },
  {
    id: 'u2-t2',
    unitId: 'unit-2',
    title: '2.2 Relative Velocity Method & Graphical Velocity Polygons',
    co: 'CO2',
    btl: 'BTL 4',
    hours: 2,
    A_learningObjectives: [
      'Apply rigid-body velocity difference equation V_B = V_A + V_{B/A} cleanly.',
      'Construct scaled graphical velocity polygons and enforce perpendicularity V_{B/A} ⊥ AB.',
      'Use the Velocity Image theorem to locate intermediate coupler point velocities.',
    ],
    B_prerequisites: ['Vector cross product v = ω × r', 'Topic 2.1 position geometry'],
    C_realWorldMotivation:
      'Knowing peak linear velocities prevents excessive impact loads when cam followers, punches, or gripper jaws strike workpieces.',
    D_fundamentalTheory:
      'Two points A and B attached to the same rigid link maintain constant separation r_{B/A}. Hence B can only rotate circularly around A with relative velocity V_{B/A} = ω × r_{B/A}, strictly perpendicular to line AB and pointing in the sense of ω.',
    E_definitions: [
      { term: 'Velocity Pole (o)', definition: 'Common origin point in a velocity diagram representing zero velocity (all ground pivots).' },
      { term: 'Velocity Image', definition: 'Triangle oab or coupler triangle abc in velocity space geometrically similar to physical link ABC.' },
    ],
    F_diagramNote: 'Velocity polygon o–a–b closing vector equation V_B = V_A + V_{B/A}.',
    G_equations: [
      { label: 'Relative Velocity Equation', latex: '\\vec{V}_B = \\vec{V}_A + \\vec{V}_{B/A}, \\qquad |\\vec{V}_{B/A}| = \\omega_3\\, L_{AB}', units: 'm/s' },
      { label: 'Analytical Four-Bar Angular Velocities', latex: '\\omega_3 = \\frac{L_2\\omega_2\\sin(\\theta_4 - \\theta_2)}{L_3\\sin(\\theta_3 - \\theta_4)}, \\quad \\omega_4 = \\frac{L_2\\omega_2\\sin(\\theta_3 - \\theta_2)}{L_4\\sin(\\theta_3 - \\theta_4)}', units: 'rad/s' },
    ],
    H_derivationSteps: [
      'Fix pole o representing zero velocity of fixed ground frame.',
      'Draw vector oa = ω₂ L₂ perpendicular to crank O₂A in the rotation sense of ω₂.',
      'Through a, draw a line perpendicular to coupler AB (direction of V_{B/A}); through o, draw a line perpendicular to rocker O₄B (direction of V_B).',
      'Their intersection defines point b; measure ab = V_{B/A}, ob = V_B, and deduce ω₃ = ab / AB, ω₄ = ob / O₄B.',
    ],
    I_simulationNote: 'Run Sim 2.2 (Four-Bar Velocity Polygon) to observe live vector orthogonality as crank θ₂ rotates.',
    J_applications: ['Cutting tool ram speed profiling', 'Punch press impact speed sizing', 'Conveyor pusher synchronization'],
    K_workedExamplesNote: 'Worked Numerical #2 solves a complete four-bar velocity polygon step by step.',
    L_misconceptions: [
      { myth: 'Drawing Velocity Image triangle abc mirrored (flipped inside-out) relative to physical link ABC.', correction: 'The velocity image is rotated 90° relative to physical link orientation and scaled uniformly, NEVER mirror-reflected.' },
    ],
    M_practiceProblems: ['Find coupler midpoint velocity V_E when V_A = 2.0 m/s and V_{B/A} = 1.5 m/s on a 4-bar linkage.'],
    N_conceptualQuestions: ['If V_{B/A} = 0 at a specific instant, what motion is coupler link 3 performing?'],
    O_quizNote: 'Attempt Questions 11–20 in Unit II Quiz Bank.',
    P_summary: 'Velocity polygons solve unknown speeds graphically via orthogonal line intersections and scale proportionally via the Velocity Image.',
    Q_formulaSheet: [
      { name: 'Rigid-Body Relative Velocity', latex: '\\vec{V}_B = \\vec{V}_A + \\vec{\\omega}\\times\\vec{r}_{B/A}', applicability: 'Any two points A, B on the same rigid link' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 6', section: '§6.5–6.9', printedPages: '129–142', pdfPages: '138–151' },
      { ...VERIFIED_BOOKS.KHURMI, chapter: 'Ch. 7', section: '§7.1–7.8', printedPages: '143–173', pdfPages: '152–182' },
    ],
  },
  {
    id: 'u2-t3',
    unitId: 'unit-2',
    title: '2.3 Instantaneous Centres of Rotation (ICR) & Aronhold–Kennedy Theorem',
    co: 'CO2',
    btl: 'BTL 4',
    hours: 1.5,
    A_learningObjectives: [
      'Calculate total instantaneous centres N = n(n − 1)/2 for any n-link mechanism.',
      'Locate all primary centres directly (pins, rolling contacts, prismatic slides at ∞).',
      'Apply Kennedy’s Three-Centre Theorem using circle/matrix bookkeeping to find secondary centres and angular velocity ratios.',
    ],
    B_prerequisites: ['Rigid-body pure rotation center concept'],
    C_realWorldMotivation:
      'Race-car suspension engineers compute instant roll centres dynamically at every wheel bump to control body roll stiffness and camber gain.',
    D_fundamentalTheory:
      'At any instant, relative motion between any two planar rigid bodies i and j is equivalent to pure rotation about a single common point I_ij where both bodies share the exact same linear velocity. Kennedy’s theorem proves that for any three bodies moving in a plane, their three pairwise instant centres (I_12, I_23, I_13) MUST lie on a single straight line.',
    E_definitions: [
      { term: 'Instantaneous Centre (I_ij)', definition: 'Common point on bodies i and j having identical instantaneous absolute velocity (zero relative velocity).' },
      { term: 'Centrodes (Fixed & Moving)', definition: 'Locus traced by an instant centre over a cycle (stationary plane = fixed centrode; moving body = moving centrode).' },
    ],
    F_diagramNote: 'Collinear alignment of three pairwise instant centres I₁₂, I₂₃, and I₁₃.',
    G_equations: [
      { label: 'Total Instantaneous Centres', latex: 'N = \\frac{n(n - 1)}{2}', units: 'centres for n links' },
      { label: 'Angular Velocity Ratio Theorem', latex: '\\frac{\\omega_4}{\\omega_2} = \\frac{\\overline{I_{12} I_{24}}}{\\overline{I_{14} I_{24}}}', units: 'Signed ratio along ground' },
    ],
    H_derivationSteps: [
      'Let three planar bodies 1, 2, 3 have pairwise centres I₁₂, I₁₃, and candidate P = I₂₃ assumed NOT collinear with I₁₂–I₁₃.',
      'Velocity of P on body 2 is perpendicular to I₁₂P, whereas velocity of P on body 3 is perpendicular to I₁₃P.',
      'Because P is I₂₃, both velocities must be identical in magnitude AND direction, forcing lines I₁₂P and I₁₃P to be collinear—contradiction unless I₂₃ lies on I₁₂–I₁₃.',
      'Repeat ray intersections on a circle diagram to locate transfer centres (e.g., I₂₄) and compute ω₄ directly without full polygons.',
    ],
    I_simulationNote: 'Interact with Sim 2.4 (ICR Locator) and Sim 2.5 (Kennedy’s Theorem Collinearity Proof) below.',
    J_applications: ['Automotive double-wishbone roll centre analysis', 'Quick input-to-output mechanical advantage checks', 'Gears pitch point I_23 transfer'],
    K_workedExamplesNote: 'Worked Numericals #3 and #4 compute ICR locations and angular velocity ratios for 4-bar and 6-bar chains.',
    L_misconceptions: [
      { myth: 'A prismatic slider’s ICR lies at the center of the sliding block.', correction: 'Pure rectilinear translation moves perpendicular to the slideway, placing the instant centre at ∞ perpendicular to the slider guide!' },
    ],
    M_practiceProblems: ['Find total ICR count N for an 8-link Stephenson chain and locate I₂₄, I₁₃ on a slider-crank.'],
    N_conceptualQuestions: ['Why does the Velocity Image/Polygon remain necessary when you need ACCELERATION, even after finding all ICRs?'],
    O_quizNote: 'Attempt Questions 21–30 in Unit II Quiz Bank.',
    P_summary: 'Kennedy’s theorem turns 3-body kinematics into pure straightedge geometry, instantly giving velocity magnitudes and angular speed ratios.',
    Q_formulaSheet: [
      { name: 'Centre Count', latex: 'N = \\frac{n(n-1)}{2}', applicability: 'Any n-link planar mechanism' },
      { name: 'Transfer Velocity Ratio', latex: '\\omega_j = \\omega_i \\left(\\frac{I_{1i} I_{ij}}{I_{1j} I_{ij}}\\right)', applicability: 'Any driven link j relative to driver i' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 6', section: '§6.10–6.13', printedPages: '142–158', pdfPages: '151–167' },
      { ...VERIFIED_BOOKS.KHURMI, chapter: 'Ch. 6', section: '§6.1–6.10', printedPages: '119–142', pdfPages: '128–151' },
    ],
  },
  {
    id: 'u2-t4',
    unitId: 'unit-2',
    title: '2.4 Acceleration Polygons, Radial/Tangential Components & Klein’s Construction',
    co: 'CO2',
    btl: 'BTL 4–5',
    hours: 2,
    A_learningObjectives: [
      'Separate relative acceleration into radial (centripetal ω² r) and tangential (α r) vectors.',
      'Construct scaled graphical acceleration polygons to extract α₃, α₄, and point accelerations.',
      'Execute Klein’s Construction for an in-line slider-crank directly upon its configuration diagram.',
    ],
    B_prerequisites: ['Velocity polygon ω values (Topic 2.2)', 'Uniform/non-uniform circular motion acceleration'],
    C_realWorldMotivation:
      'Inertial shaking forces (F = m a) scale linearly with acceleration; peak piston and conrod accelerations dictate fatigue life of connecting rods and bearing oil films.',
    D_fundamentalTheory:
      'Differentiating V_B = V_A + ω₃ × r_{B/A} yields a_B = a_A + a^n_{B/A} + a^t_{B/A}, where normal component a^n_{B/A} = ω₃² L₃ = V²_{B/A}/L₃ ALWAYS points from B toward A (even if α = 0!), while tangential component a^t_{B/A} = α₃ L₃ acts perpendicular to AB. For a single slider-crank running at constant ω₂, Klein’s Construction uses two intersecting circles to mirror both the velocity triangle and acceleration quadrilateral geometrically right onto the link outline.',
    E_definitions: [
      { term: 'Normal (Centripetal) Acceleration (aⁿ)', symbol: 'ω² r', definition: 'Acceleration changing velocity direction, directed radially inward toward rotation center.' },
      { term: 'Tangential Acceleration (aᵗ)', symbol: 'α r', definition: 'Acceleration changing speed magnitude, perpendicular to link vector.' },
      { term: "Klein's Construction", definition: 'Rapid graphical method constructing O–A–G–H acceleration quadrilateral at scale ω² directly on slider-crank OAB.' },
    ],
    F_diagramNote: 'Decomposition of relative acceleration into inward radial aⁿ = ω²r and orthogonal tangential aᵗ = αr.',
    G_equations: [
      { label: 'Relative Acceleration (Rigid Link)', latex: '\\vec{a}_B = \\vec{a}_A + \\vec{a}_{B/A}^n + \\vec{a}_{B/A}^t', units: 'm/s²' },
      { label: "Klein's Slider & Conrod Acceleration", latex: 'a_B = \\omega^2\\, \\overline{OH}, \\qquad \\alpha_{AB} = \\frac{\\omega^2\\, \\overline{GH}}{AB}', units: 'm/s², rad/s²' },
    ],
    H_derivationSteps: [
      'Solve Velocity Polygon first to obtain all ω_i (so every a^n = ω_i² L_i is completely known in magnitude and direction).',
      'From acceleration pole o′, lay off known crank components a^n_A (parallel AO₂) and a^t_A (⊥ O₂A) to reach a′.',
      'From a′, draw known a^n_{B/A} = ω₃² L₃ parallel BA toward A, followed by an unknown perpendicular line (a^t_{B/A}).',
      'From o′, draw known a^n_B = ω₄² L₄ parallel BO₄ toward O₄, plus perpendicular line (a^t_B) intersecting at b′.',
    ],
    I_simulationNote: 'Verify graphical polygons and Klein’s 5 geometric steps in Sim 2.6 and Sim 2.8 below.',
    J_applications: ['High-speed engine connecting rod inertial stress sizing', 'Cam-valve dynamic shock reduction', 'Packaging machine acceleration limiting'],
    K_workedExamplesNote: 'Worked Numericals #5, #6, and #8 demonstrate full acceleration polygons and Sadhu Singh Ex. 3.14 Klein check.',
    L_misconceptions: [
      { myth: 'Drawing radial acceleration a^n_{B/A} pointing outward from A toward B instead of inward from B toward A.', correction: 'Relative normal acceleration of B with respect to A ALWAYS points FROM B TOWARD A (inward to the pivot!).' },
    ],
    M_practiceProblems: ['Repeat Klein’s Construction at θ = 0°, 45°, and 90° and compare piston acceleration signs.'],
    N_conceptualQuestions: ['Why does Klein’s construction fail directly when crank angular acceleration α₂ ≠ 0?'],
    O_quizNote: 'Attempt Questions 31–42 in Unit II Quiz Bank.',
    P_summary: 'Every unknown angular acceleration α follows once velocity ω determines all inward radial components.',
    Q_formulaSheet: [
      { name: 'Radial & Tangential', latex: 'a^n = \\omega^2 L = \\frac{V^2}{L}, \\quad a^t = \\alpha L', applicability: 'Any two points on rigid rotating link' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 7', section: '§7.4–7.8', printedPages: '175–195', pdfPages: '184–204' },
      { ...VERIFIED_BOOKS.SINGH, chapter: 'Ch. 3', section: '§3.3 & §3.6 (Klein)', printedPages: '147–161, 183–185', pdfPages: '170–184, 206–208' },
    ],
  },
  {
    id: 'u2-t5',
    unitId: 'unit-2',
    title: '2.5 Coriolis Acceleration & Computational Validation (CAD / Python)',
    co: 'CO2',
    btl: 'BTL 4–5',
    hours: 1.5,
    A_learningObjectives: [
      'Recognize sliding-on-rotating-link mechanisms requiring the Coriolis acceleration term 2 v_rel ω.',
      'Determine exact magnitude and direction (90° rotation rule in the sense of ω) of Coriolis acceleration.',
      'Validate graphical & CAD motion results against analytical solvers using percentage error diagnostics.',
    ],
    B_prerequisites: ['Rotating reference frame differentiation', 'Topic 2.4 acceleration polygons'],
    C_realWorldMotivation:
      'Ignoring Coriolis acceleration inside Whitworth shapers, rotary vane compressors, or robotic radial sliders leads to major errors in bearing load estimates and structural failure.',
    D_fundamentalTheory:
      'When point B₂ on link 2 slides relative to a rotating guideway link 4 (angular velocity ω₄), two coupled effects arise simultaneously: (1) radial velocity v_{B2/B4} rotates with angle ω₄ dt, and (2) moving outward along radius dr changes tangential tip speed by ω₄ dr. Summing both identical effects yields total Coriolis acceleration a^c = 2 ω₄ × v_{B2/B4}, perpendicular to sliding velocity.',
    E_definitions: [
      { term: 'Coincident Points (B₂, B₄)', definition: 'Instantaneously overlapping points belonging to the slider (2) and rotating slot guide (4).' },
      { term: 'Coriolis Acceleration (aᶜ)', symbol: '2 v_rel ω', definition: 'Orthogonal coupling acceleration when sliding occurs along a rotating path.' },
    ],
    F_diagramNote: 'Rotating v_rel vector 90° in the direction of ω gives Coriolis acceleration direction.',
    G_equations: [
      { label: 'Coriolis Acceleration Vector', latex: '\\vec{a}_{B_2/B_4}^c = 2\\, \\vec{\\omega}_4 \\times \\vec{v}_{B_2/B_4}, \\qquad |a^c| = 2\\, v_{\\text{rel}}\\, \\omega_4', units: 'm/s²' },
      { label: 'Full Coincident Acceleration Equation', latex: '\\vec{a}_{B_2} = \\vec{a}_{B_4}^n + \\vec{a}_{B_4}^t + \\vec{a}_{B_2/B_4}^{\\text{rel}} + \\vec{a}_{B_2/B_4}^c', units: 'm/s²' },
    ],
    H_derivationSteps: [
      'Take link 4 rotating CCW at ω₄ while collar B₂ slides radially outward at speed v_rel.',
      'In tiny interval dt, tangential velocity rises by ω₄(v_rel dt) perpendicular to the arm.',
      'Meanwhile, sliding vector v_rel rotates through dθ = ω₄ dt, adding another orthogonal velocity increment v_rel(ω₄ dt).',
      'Summing both contributions and dividing by dt produces 2 v_rel ω₄ rotated 90° from v_rel in the same sense as ω₄.',
    ],
    I_simulationNote: 'Use Sim 2.7 (Coriolis Visualizer) and Case Study 2 (SOLIDWORKS / Analytical Validation) below.',
    J_applications: ['Crank-and-slotted quick-return shaper', 'Rotary vane pumps & centrifugal impellers', 'Spherical/cylindrical robotic wrists'],
    K_workedExamplesNote: 'Worked Numericals #7 and #10 compute Coriolis magnitude/direction in quick-return shapers and CAD percentage error.',
    L_misconceptions: [
      { myth: 'Coriolis acceleration vanishes whenever crank angular acceleration α = 0.', correction: 'Coriolis depends on angular VELOCITY ω and sliding speed v_rel (2 v_rel ω), so it is NON-ZERO even at constant ω!' },
    ],
    M_practiceProblems: ['Find total acceleration of a slider moving inward at 2 m/s along a boom rotating CW at 5 rad/s.'],
    N_conceptualQuestions: ['Why does an ordinary fixed-length four-bar revolute pin linkage NEVER require a Coriolis term?'],
    O_quizNote: 'Attempt Questions 43–52 in Unit II Quiz Bank.',
    P_summary: 'Whenever a slider moves along a rotating frame (ω ≠ 0), 2 v_rel ω completes the exact kinematic loop verified by analytical solvers and CAD.',
    Q_formulaSheet: [
      { name: 'Coriolis Term', latex: 'a^c = 2\\, v_{\\text{rel}}\\, \\omega', applicability: 'Slider moving relative to rotating link (90° rotation rule)' },
    ],
    R_references: [
      { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 7 & Ch. 8', section: '§7.11, §8.1–8.5', printedPages: '197–200, 215–222', pdfPages: '206–209, 224–231' },
      { ...VERIFIED_BOOKS.SINGH, chapter: 'Ch. 3', section: '§3.4–3.5', printedPages: '162–182', pdfPages: '185–205' },
      { ...VERIFIED_BOOKS.MATA, chapter: 'Ch. 2', section: '§2.2.5', printedPages: '68–73', pdfPages: '80–85' },
    ],
  },
];
