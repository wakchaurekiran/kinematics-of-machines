import { StandardTopicContent, TextbookCitation } from '../../types/kinelab';

const C_MYSZKA_CH9: TextbookCitation = {
  id: 'cit-myszka-ch9',
  author: 'David H. Myszka',
  bookTitle: 'Machines and Mechanisms: Applied Kinematic Analysis',
  edition: '4th Edition, Pearson (2012)',
  chapter: 'Chapter 9: Cams',
  section: '§9.1–§9.9',
  printedPages: 'pp. 223–259',
  pdfPages: 'PDF pp. 232–268 (printed = PDF - 9)',
  status: 'verified',
};

const C_UICKER_CH5: TextbookCitation = {
  id: 'cit-uicker-ch5',
  author: 'J. J. Uicker, G. R. Pennock & J. E. Shigley',
  bookTitle: 'Theory of Machines and Mechanisms',
  edition: '3rd Edition, Oxford University Press (2003)',
  chapter: 'Chapter 5: Cam Design',
  section: '§5.1–§5.10',
  printedPages: 'pp. 197–251',
  pdfPages: 'PDF pp. 212–266 (printed = PDF - 15)',
  status: 'verified',
};

const C_SADHU_CH8: TextbookCitation = {
  id: 'cit-sadhu-ch8',
  author: 'Sadhu Singh',
  bookTitle: 'Theory of Machines: Kinematics and Dynamics',
  edition: '3rd Edition, Pearson India',
  chapter: 'Chapter 8: Cams and Followers',
  section: '§8.1–§8.12',
  printedPages: 'pp. 395–471',
  pdfPages: 'PDF pp. 418–494 (printed = PDF - 23)',
  status: 'verified',
};

const C_NORTON_PEND: TextbookCitation = {
  id: 'cit-norton-u4-pending',
  author: 'Robert L. Norton',
  bookTitle: 'Design of Machinery',
  edition: 'Syllabus Primary Reference',
  chapter: 'Cam Design Chapter',
  printedPages: '[PENDING FACULTY REVIEW — PDF not yet uploaded]',
  status: 'pending-faculty-review',
};

export const UNIT4_TOPICS: StandardTopicContent[] = [
  {
    id: 'u4-t1',
    unitId: 'unit-4',
    title: 'Cam and Follower Classification & Terminology (L28)',
    co: 'CO4',
    btl: 'BTL 2–3',
    hours: 1.5,
    A_learningObjectives: [
      'Classify cams by geometry (plate/disk, radial, cylindrical, wedge, conjugate) and followers by surface contact and motion path.',
      'Define base circle, trace point, pitch curve, prime circle, pressure angle, lift/stroke, and cam rotation angle.',
      'Distinguish force-closed (spring/gravity) follower closure from form-closed (grooved/conjugate) positive tracking.',
    ],
    B_prerequisites: [
      'Higher pairs and single-DOF constrained motion from Unit I (Lectures 1–2).',
      'Cartesian and polar coordinate transformations in planar rigid bodies.',
    ],
    C_realWorldMotivation:
      'Every four-stroke automotive internal combustion engine relies on precision disk cams opening and closing intake and exhaust valves thousands of times per minute. At 6000 rpm camshaft speed (3000 cam rpm), even minor profile discontinuities excite valve float and cam lobe pitting.',
    D_fundamentalTheory:
      'A cam–follower mechanism converts continuous rotary input of the cam (generally constant angular speed ω) into prescribed intermittent or reciprocating output motion of a follower via a higher-pair line or point contact. Because contact occurs along curved surfaces, kinematics depends directly on the follower face radius and offset eccentricity e.',
    E_definitions: [
      { term: 'Base Circle', symbol: 'R_b', definition: 'Smallest circle centered on the cam rotation axis that is tangent to the physical cam surface.' },
      { term: 'Trace Point', symbol: 'P_t', definition: 'Reference point on the follower (knife tip or roller center) whose path relative to fixed cam traces the pitch curve.' },
      { term: 'Prime Circle', symbol: 'R_p', definition: 'Smallest circle centered at the cam axis tangent to the pitch curve (R_p = R_b + R_r for roller followers).' },
      { term: 'Follower Lift / Stroke', symbol: 'h', definition: 'Total maximum linear or angular displacement between dwell-low and dwell-high extremes.' },
    ],
    F_diagramNote: 'Annotated radial disk cam + offset roller follower showing base circle R_b, prime circle R_p, roller radius R_r, and pitch curve.',
    G_equations: [
      { label: 'Prime Circle Radius (Roller)', latex: 'R_p = R_b + R_r', units: 'mm' },
      { label: 'Cam Cycle Angular Conservation', latex: '\\sum \\beta_i = \\beta_{rise} + \\beta_{dwell,H} + \\beta_{return} + \\beta_{dwell,L} = 360^\\circ', units: 'deg' },
    ],
    H_derivationSteps: [
      'Select follower type (knife-edge for low load conceptual study, roller for minimal sliding friction, flat-faced for high compact lifts without jamming).',
      'Choose base circle radius R_b to house the camshaft diameter with structural wall thickness.',
      'Establish prime circle R_p = R_b + R_r; the inverted trace point begins at radius R_p at θ = 0°.',
    ],
    I_simulationNote: 'Use the Animated Cam Assembly Simulator below to switch among knife-edge, roller, and flat-faced followers and inspect trace point vs. cam profile.',
    J_applications: [
      'IC engine overhead camshaft (OHC) valve trains using flat tappet or roller finger followers.',
      'Automated textile loom sheddings and high-speed packaging sealing jaws.',
      'CNC tool indexing turrets using cylindrical barrel cams.',
    ],
    K_workedExamplesNote: 'See Unit IV Solved Numerical Problems for prime circle, stroke, and angular cycle allocation calculations.',
    L_misconceptions: [
      { myth: 'Base circle radius equals prime circle radius for all followers.', correction: 'Only for knife-edge and flat-faced followers (R_r = 0); for roller followers, R_p = R_b + R_r.' },
      { myth: 'Form-closed grooved cams need zero clearance.', correction: 'Practical tracks require minimal clearance causing crossover shock when acceleration reverses sign.' },
    ],
    M_practiceProblems: [
      'Classify a cylindrical barrel cam driving a spherical oscillating indexing turret arm by shape, follower motion, and closure.',
      'If a radial roller cam has base diameter 90 mm and roller diameter 24 mm, compute the prime circle radius R_p.',
    ],
    N_conceptualQuestions: [
      'Why are knife-edge followers avoided in heavy industrial machinery despite zero roller inertia?',
      'When is a form-closed conjugate cam mandatory instead of a single spring-return cam?',
    ],
    O_quizNote: 'Covered in Quiz 4.1 (Unit IV Quizzes tab and Lecture 28).',
    P_summary: 'Cam–follower pairs translate uniform rotation into programmable rise–dwell–return motion through higher-pair contact governed by R_b, R_p, and closure mode.',
    Q_formulaSheet: [
      { name: 'Prime Circle', latex: 'R_p = R_b + R_r', applicability: 'Translating/oscillating roller followers' },
    ],
    R_references: [C_MYSZKA_CH9, C_UICKER_CH5, C_NORTON_PEND],
  },
  {
    id: 'u4-t2',
    unitId: 'unit-4',
    title: 'Displacement Diagrams, Uniform Velocity & Simple Harmonic Motion (L29–L30)',
    co: 'CO4',
    btl: 'BTL 3–4',
    hours: 2,
    A_learningObjectives: [
      'Construct s–v–a–j (SVAJ) timing diagrams over Rise–Dwell–Return–Dwell intervals.',
      'Formulate displacement, velocity, acceleration, and jerk equations for Uniform Velocity (UV) and Simple Harmonic Motion (SHM).',
      'Diagnose dynamic shock caused by boundary acceleration discontinuities in unmodified UV and SHM programs.',
    ],
    B_prerequisites: [
      'Parametric calculus and chain rule ds/dt = (ds/dθ) ω.',
      'Cam nomenclature from Lecture 28.',
    ],
    C_realWorldMotivation:
      'In packaging and printing presses, follower rise and return durations occupy strict angular windows dictated by conveyor pitch. Selecting the motion program determines whether contact loads double at the rise start or smooth out cleanly.',
    D_fundamentalTheory:
      'Using dimensionless progress u = θ/β ∈ [0,1] across segment angle β (in radians) at constant camshaft speed ω = 2πN/60, kinematic derivatives scale as: v = (ω/β)(ds/du), a = (ω/β)²(d²s/du²), and j = (ω/β)³(d³s/du³).',
    E_definitions: [
      { term: 'Uniform Velocity (UV)', symbol: 's = h·u', definition: 'Constant slope displacement line; causes theoretical infinite acceleration impulses at dwell transitions.' },
      { term: 'Simple Harmonic Motion (SHM)', symbol: 's = (h/2)(1 - cos πu)', definition: 'Smooth sinusoidal velocity profile with finite cosine acceleration that still steps abruptly at u = 0 and u = 1.' },
      { term: 'Jerk', symbol: 'j = da/dt', definition: 'Time rate of change of acceleration; infinite jerk triggers impact noise, wear, and resonant vibration.' },
    ],
    F_diagramNote: 'Comparative SVAJ diagram contrasting unmodified UV ramp against SHM cosine profile.',
    G_equations: [
      { label: 'Uniform Velocity (UV)', latex: 's = h u, \\quad v = \\frac{h\\omega}{\\beta}', units: 'm, m/s' },
      { label: 'SHM Displacement', latex: 's(u) = \\frac{h}{2}(1 - \\cos(\\pi u))', units: 'm' },
      { label: 'SHM Peak Velocity & Accel', latex: 'v_{max} = \\frac{\\pi h \\omega}{2\\beta}, \\quad a_{max} = \\frac{\\pi^2 h \\omega^2}{2\\beta^2}', units: 'm/s, m/s²' },
    ],
    H_derivationSteps: [
      'Project a point moving at constant angular speed along a semicircle of diameter h: vertical height equals (h/2)(1 - cos πu).',
      'Differentiate once with respect to θ = βu and multiply by ω to get v(u) = (πhω/(2β)) sin(πu).',
      'Differentiate again to confirm a(u) = (π²hω²/(2β²)) cos(πu), yielding non-zero step jumps at dwell boundaries u = 0 and u = 1.',
    ],
    I_simulationNote: 'Use the SVAJ Diagram Generator Simulator to test multi-segment UV and SHM timing schedules.',
    J_applications: [
      'Low-speed manual inspection feeders and slow fluid metering pumps (UV with parabolic fillets).',
      'Moderate-speed spring-loaded indexing latches and textile shuttles (SHM).',
    ],
    K_workedExamplesNote: 'Worked examples P1 (UV) and P2 (SHM) compute exact v_max and a_max.',
    L_misconceptions: [
      { myth: 'Uniform velocity has zero acceleration everywhere.', correction: 'While a = 0 during the interior ramp, transitioning instantaneously from dwell (v=0) to v = hω/β produces infinite boundary impulses.' },
      { myth: 'SHM satisfies the Fundamental Law of Cam Design.', correction: 'Only when rise connects directly into an opposite return without an intermediate dwell; across dwell boundaries, cosine acceleration jumps discontinuously.' },
    ],
    M_practiceProblems: [
      'Compute v_max and a_max for an SHM follower lifting 40 mm in 90° at 400 rpm.',
      'Explain why adding short parabolic transition arcs at ends of a UV ramp reduces dynamic impact.',
    ],
    N_conceptualQuestions: [
      'Why does peak velocity scale linearly with ω while peak acceleration scales with ω²?',
      'For identical h, β, and ω, compare peak velocity of UV vs. SHM.',
    ],
    O_quizNote: 'Tested in Quiz 4.2 and Lectures 29–30.',
    P_summary: 'SHM eliminates velocity jumps of UV motion but leaves step discontinuities in acceleration across dwell boundaries.',
    Q_formulaSheet: [
      { name: 'SHM Max Velocity', latex: 'v_{max} = \\frac{\\pi h \\omega}{2\\beta}', applicability: 'u = 0.5' },
      { name: 'SHM Max Accel', latex: 'a_{max} = \\frac{\\pi^2 h \\omega^2}{2\\beta^2}', applicability: 'u = 0, 1' },
    ],
    R_references: [C_MYSZKA_CH9, C_SADHU_CH8],
  },
  {
    id: 'u4-t3',
    unitId: 'unit-4',
    title: 'Parabolic (UAD) & Cycloidal Motion Laws (L31, L36)',
    co: 'CO4',
    btl: 'BTL 4',
    hours: 2,
    A_learningObjectives: [
      'Formulate piecewise Uniform Acceleration–Deceleration (UAD / parabolic) and Cycloidal motion profiles.',
      'Apply the Fundamental Law of Cam Design: continuous displacement, velocity, and acceleration at all angles.',
      'Benchmark dimensionless peak velocity, acceleration, and jerk factors across UV, SHM, UAD, and Cycloidal laws.',
    ],
    B_prerequisites: [
      'SVAJ chain-rule differentiation and SHM limits from Lecture 30.',
    ],
    C_realWorldMotivation:
      'High-speed automated bottle-filling plants (Case Study 4) operate at 3000+ bottles/hour where cam shock splashes liquid and wears stainless steel follower bearings. Cycloidal programs eliminate impact spikes at dwell entry and exit.',
    D_fundamentalTheory:
      'Parabolic (UAD) minimizes peak theoretical acceleration magnitude (factor 4.00) among simple laws by splitting rise into equal constant +a and −a halves, yet suffers step jumps at u = 0, 0.5, and 1. Cycloidal motion adds a negative sine wave onto the UV ramp, achieving zero acceleration at both dwell ends and finite peak jerk.',
    E_definitions: [
      { term: 'Parabolic (UAD) Law', symbol: 's = 2h u² (u ≤ 0.5)', definition: 'Lowest theoretical peak acceleration factor (4.00) among standard textbook laws, with 3 infinite jerk points.' },
      { term: 'Cycloidal Motion', symbol: 's = h(u - sin(2πu)/(2π))', definition: 'Smooth C² motion with zero acceleration at u=0,1 and finite jerk everywhere (2π ≈ 6.283 peak accel factor).' },
      { term: 'Fundamental Law of Cam Design', symbol: 'C² Continuity', definition: 'Cam motion functions must be continuous through the second derivative (acceleration) across all segment transitions.' },
    ],
    F_diagramNote: 'Overlay of UAD step acceleration vs. Cycloidal sine acceleration highlighting zero boundary discontinuity.',
    G_equations: [
      { label: 'Cycloidal Displacement', latex: 's(u) = h\\left(u - \\frac{\\sin(2\\pi u)}{2\\pi}\\right)', units: 'm' },
      { label: 'Cycloidal Peak Velocity & Accel', latex: 'v_{max} = \\frac{2h\\omega}{\\beta}, \\quad a_{max} = \\frac{2\\pi h \\omega^2}{\\beta^2}', units: 'm/s, m/s²' },
      { label: 'UAD Peak Velocity & Accel', latex: 'v_{max} = \\frac{2h\\omega}{\\beta}, \\quad a_{max} = \\frac{4 h \\omega^2}{\\beta^2}', units: 'm/s, m/s²' },
    ],
    H_derivationSteps: [
      'Start with sinusoidal acceleration a(u) = C sin(2πu) satisfying a(0) = a(0.5) = a(1) = 0.',
      'Integrate over u to find v(u) = K (1 - cos 2πu) and satisfy total lift h = ∫ v dt -> K = hω/β.',
      'Differentiate a(u) to obtain finite cosine jerk j(u) = 4π² h (ω/β)³ cos(2πu).',
    ],
    I_simulationNote: 'Compare all four laws simultaneously on identical lift, angle, and speed in the Cam Motion Comparison Simulator.',
    J_applications: [
      'High-speed bottle-filling nozzle actuators (Cycloidal, Case Study 4).',
      'Moderate-speed machine tool transfer slides needing compact dynamic force (UAD).',
    ],
    K_workedExamplesNote: 'Worked examples P3 (UAD), P4 (Cycloidal), and P10 (Bottle-filling plant capacity) demonstrate trade-offs.',
    L_misconceptions: [
      { myth: 'Cycloidal always has smaller peak acceleration than SHM or UAD.', correction: 'No! Cycloidal peak acceleration factor (2π ≈ 6.283) exceeds SHM (π²/2 ≈ 4.935) and UAD (4.000), but eliminates infinite boundary jerk.' },
    ],
    M_practiceProblems: [
      'Compare peak acceleration and jerk of UAD vs. Cycloidal for h = 30 mm rise over 90° at 300 rpm.',
      'Check maximum bottles/hour in Case Study 4 if Dwell takes 120° and nozzle needs at least 0.4 s immersion time.',
    ],
    N_conceptualQuestions: [
      'Why does zero acceleration at u = 0 and u = 1 protect both cam wear life and product stability in liquid filling?',
    ],
    O_quizNote: 'Assessed in Quiz 4.3, Quiz 4.5, and Lecture 31 & 36.',
    P_summary: 'UAD offers lowest peak acceleration magnitude while Cycloidal guarantees finite jerk and smooth high-speed operation across dwells.',
    Q_formulaSheet: [
      { name: 'Cycloidal Max Accel', latex: 'a_{max} = \\frac{2\\pi h\\omega^2}{\\beta^2}', applicability: 'u = 0.25, 0.75' },
      { name: 'UAD Max Accel', latex: 'a_{max} = \\frac{4 h\\omega^2}{\\beta^2}', applicability: '0 ≤ u ≤ 1' },
    ],
    R_references: [C_MYSZKA_CH9, C_UICKER_CH5, C_SADHU_CH8],
  },
  {
    id: 'u4-t4',
    unitId: 'unit-4',
    title: 'Cam Profile Synthesis: Knife-Edge, Roller & Flat-Faced Followers (L32–L33)',
    co: 'CO4',
    btl: 'BTL 4',
    hours: 2,
    A_learningObjectives: [
      'Construct radial plate cam profiles by kinematic inversion (rotating the follower around a fixed cam center).',
      'Derive analytical pitch curve and offset cam profile coordinates (R_x, R_y) for knife-edge, roller, and flat-faced followers.',
      'Determine required flat-face width from maximum contact point eccentricity x_c = ds/dθ.',
    ],
    B_prerequisites: [
      'Kinematic inversion principle from Unit I and parametric SVAJ laws.',
    ],
    C_realWorldMotivation:
      'CNC grinding and wire-EDM manufacture cam disks directly from dense (x, y) contour tables rather than graphical French curves. Analytical envelope equations allow zero-approximation CAD geometry export.',
    D_fundamentalTheory:
      'To invert the mechanism, lock the cam stationary and revolve the follower axis opposite to cam rotation ω by angle θ. For a roller follower offset by e, the roller center traces pitch coordinates (X_p, Y_p) shifted along radial + tangent offset components, and the physical cam surface lies one roller radius R_r inside the inward surface normal.',
    E_definitions: [
      { term: 'Kinematic Inversion in Cams', symbol: '-θ', definition: 'Holding the cam fixed and orbiting the follower assembly around the cam center opposite to physical cam rotation.' },
      { term: 'Flat-Faced Contact Offset', symbol: 'x_c = ds/dθ', definition: 'Instantaneous lateral shift of the contact line across the flat follower shoe (equal to velocity per radian).' },
    ],
    F_diagramNote: 'Analytical pitch curve, normal vector φ, roller center (X_p, Y_p), and inward envelope surface (R_x, R_y).',
    G_equations: [
      { label: 'Roller Pitch Curve (e=0)', latex: 'X_p = (R_p + s)\\sin\\theta, \\quad Y_p = (R_p + s)\\cos\\theta', units: 'mm' },
      { label: 'Roller Cam Profile', latex: 'R_x = X_p - R_r\\sin(\\theta - \\phi), \\quad R_y = Y_p - R_r\\cos(\\theta - \\phi)', units: 'mm' },
      { label: 'Flat-Face Minimum Width', latex: 'W_{min} > 2 \\max\\left|\\frac{ds}{d\\theta}\\right| + \\text{margin}', units: 'mm' },
    ],
    H_derivationSteps: [
      'Resolve the pitch radial length R_e = √(R_p² - e²) + s and lateral offset e at rotated frame θ.',
      'Differentiate pitch vector with respect to θ to locate inward unit normal tilted by pressure angle φ.',
      'Offset along inward unit normal by R_r to guarantee pure rolling tangent contact.',
    ],
    I_simulationNote: 'Use the Cam Profile Generator and Roller/Offset Follower Simulator to download real analytical CSV coordinates.',
    J_applications: [
      'CNC cam-lobe grinding coordinate generation in automotive Tier-1 suppliers.',
      'Compact flat-faced valve tappets in motorcycle DOHC heads.',
    ],
    K_workedExamplesNote: 'See P7 (Flat-faced face width & radius check) and P9 (Analytical roller cam coordinates).',
    L_misconceptions: [
      { myth: 'Simply shifting the pitch curve radially inward by R_r produces the roller cam profile.', correction: 'Radially inward shifting works ONLY during dwell (φ = 0); along slopes, offset must occur along the pitch curve NORMAL.' },
    ],
    M_practiceProblems: [
      'Compute minimum flat-face follower width for cycloidal lift h = 25 mm over 90° rise.',
      'Calculate pitch coordinates (X_p, Y_p) at θ = 45° for radial roller cam with R_p = 60 mm, h = 30 mm SHM over 90°.',
    ],
    N_conceptualQuestions: [
      'Why is the pressure angle of a flat-faced radial follower always zero (neglecting friction)?',
    ],
    O_quizNote: 'Assessed in Quiz 4.4 and Lectures 32–33.',
    P_summary: 'Kinematic inversion and normal envelope equations generate exact CNC-ready profiles and safe follower shoe dimensions.',
    Q_formulaSheet: [
      { name: 'Flat-Face Eccentricity', latex: 'x_c = \\frac{ds}{d\\theta}', applicability: 'Zero-offset flat face' },
    ],
    R_references: [C_MYSZKA_CH9, C_UICKER_CH5, C_SADHU_CH8],
  },
  {
    id: 'u4-t5',
    unitId: 'unit-4',
    title: 'Pressure Angle, Offset Optimization & Undercutting Prevention (L34–L35)',
    co: 'CO4',
    btl: 'BTL 4–5',
    hours: 1.5,
    A_learningObjectives: [
      'Compute pressure angle φ along the cam rotation for radial and offset translating roller followers.',
      'Keep maximum pressure angle within the standard engineering limit φ_max ≤ 30° to prevent follower guide jamming.',
      'Diagnose pitch-curve cusping and cam surface undercutting using radius of curvature criteria.',
    ],
    B_prerequisites: [
      'Analytical cam derivatives s, ds/dθ, and d²s/dθ² from Lectures 32–33.',
    ],
    C_realWorldMotivation:
      'Attempting to make a cam housing overly compact by shrinking R_b triggers excessive side thrust on the follower sleeve (jamming above 30°–35°) and causes grinding wheels or roller followers to undercut the cam nose.',
    D_fundamentalTheory:
      'Side thrust against the linear bushing equals F_n sin φ. Thus tan φ = (ds/dθ − e)/(√(R_p² − e²) + s). A positive offset e reduces rise pressure angle at the expense of increasing return pressure angle. Geometrically, undercutting occurs whenever the convex pitch radius of curvature ρ_pitch drops to or below roller radius R_r.',
    E_definitions: [
      { term: 'Pressure Angle', symbol: 'φ', definition: 'Acute angle between common normal at contact and follower line of motion (recommended φ_max ≤ 30°).' },
      { term: 'Undercutting', symbol: 'ρ_pitch ≤ R_r', definition: 'Geometric self-intersection/cusping when cam curvature is too tight for the roller radius, destroying intended follower motion.' },
    ],
    F_diagramNote: 'Pressure angle force decomposition and roller undercutting cusp boundary ρ_pitch = R_r.',
    G_equations: [
      { label: 'Offset Roller Pressure Angle', latex: '\\tan\\phi(\\theta) = \\frac{\\frac{ds}{d\\theta} - e}{\\sqrt{R_p^2 - e^2} + s(\\theta)}', units: 'rad' },
      { label: 'Pitch Radius of Curvature', latex: '\\rho_{pitch} = \\frac{\\left[(R_p+s)^2 + (s\')^2\\right]^{3/2}}{(R_p+s)^2 + 2(s\')^2 - (R_p+s)s\'\'} > R_r', units: 'mm' },
      { label: 'Flat-Face Curvature Limit', latex: '\\rho_{cam} = R_b + s + \\frac{d^2s}{d\\theta^2} > 0', units: 'mm' },
    ],
    H_derivationSteps: [
      'Apply Frenet-Serret curvature κ = (r² + 2r′² − r r″)/(r² + r′²)^(3/2) to polar pitch radius r(θ) = R_p + s(θ).',
      'Require cam surface curvature radius ρ_cam = ρ_pitch − R_r > 0 across all 360°.',
      'Increase base radius R_b or reduce roller radius R_r whenever ρ_cam ≤ 0 or |φ_max| > 30°.',
    ],
    I_simulationNote: 'Test base-radius sweep and roller-radius limits in the Pressure Angle & Undercutting Simulators.',
    J_applications: [
      'High-lift automotive racing cams limited by tappet diameter and oil-film shear.',
      'Side-thrust linear bushing sizing in packaging machinery.',
    ],
    K_workedExamplesNote: 'See P5, P6 (offset pressure angle relief), and P8 (undercutting diagnosis & R_b redesign).',
    L_misconceptions: [
      { myth: 'Increasing follower offset e unconditionally reduces pressure angle throughout the full 360° cycle.', correction: 'Positive offset e lowers rise φ but symmetrically INCREASES return φ unless return angle β_ret is widened.' },
    ],
    M_practiceProblems: [
      'Compute midpoint pressure angle for radial roller cam with R_p = 60 mm, s = 15 mm, ds/dθ = 45 mm/rad.',
      'Check if a flat-faced cam with R_b = 50 mm, h = 30 mm SHM over β = 90° undercuts at peak negative acceleration u = 1.',
    ],
    N_conceptualQuestions: [
      'Why does a larger roller radius R_r help reduce Hertzian contact stress yet worsen the risk of undercutting?',
    ],
    O_quizNote: 'Assessed in Quiz 4.4 and Quiz 4.5 (Lectures 34–36).',
    P_summary: 'Safe cam synthesis enforces |φ| ≤ 30° against jamming and ρ_pitch > R_r against convex undercutting.',
    Q_formulaSheet: [
      { name: 'Radial Pressure Angle', latex: '\\tan\\phi = \\frac{ds/d\\theta}{R_p + s}', applicability: 'Zero offset (e = 0)' },
      { name: 'Flat-Face Curvature', latex: '\\rho = R_b + s + s\'\' > 0', applicability: 'No-cusp condition' },
    ],
    R_references: [C_MYSZKA_CH9, C_UICKER_CH5, C_SADHU_CH8],
  },
];
