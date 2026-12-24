export interface SolvedNumericalProblem {
  id: string;
  unitId: 'unit-1' | 'unit-2' | 'unit-3' | 'unit-4' | 'unit-5';
  number: number;
  title: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
  topic: string;
  statement: string;
  givenData: string[];
  required: string[];
  assumptions: string[];
  equationsLatex: string[];
  steps: string[];
  finalAnswer: string;
  interpretation: string;
  commonMistakes: string[];
  citation: string;
  hint?: string;
  linkJointTable?: { element: string; count: string; role: string }[];
  similarVariant?: { question: string; answer: string };
}

export const UNIT1_NUMERICALS: SolvedNumericalProblem[] = [
  {
    id: 'u1-num-01',
    unitId: 'unit-1',
    number: 1,
    title: 'Cam and Roller-Follower Mobility with Redundant DOF',
    difficulty: 'Foundation',
    topic: 'Degrees of Freedom & Kutzbach Criterion',
    statement:
      'A planar cam-follower mechanism consists of a fixed housing frame, a rotating disc cam, an oscillating roller follower arm, and a cylindrical roller mounted by a pin to the follower arm. Determine its net planar mobility assuming continuous rolling-sliding contact at the cam pitch surface.',
    givenData: ['Rigid links n = 4 (frame, cam, follower arm, roller)', 'Pin joints j₁ = 3 (frame–cam, frame–arm, arm–roller)', 'Cam-roller contact pair j₂ = 1 (higher pair)'],
    required: ['Raw Kutzbach mobility', 'Net effective DOF after accounting for redundant roller spin'],
    assumptions: ['All links lie in parallel planes', 'Spring keeps cam and roller in continuous higher-pair contact (no cam jump)'],
    equationsLatex: ['M = 3(n - 1) - 2j_1 - j_2 - F_r'],
    steps: [
      'Unconstrained DOF of moving links: 3(4 - 1) = 9.',
      'Joint constraints: 2(3) + 1(1) = 7 constraints, giving M_raw = 9 - 7 = 2.',
      'Identify idle freedom F_r = 1: the roller can spin on its mounting pin without altering follower arm angle.',
      'Net effective mobility: M_eff = 2 - 1 = 1.',
    ],
    finalAnswer: 'M_raw = 2 (including idle roller rotation); M_eff = 1 DOF',
    interpretation: 'A single camshaft motor completely controls follower angular position; the extra DOF merely reduces sliding friction via roller rotation.',
    commonMistakes: ['Counting the roller-cam contact as j₁ = 1 (ignoring slip/rolling 2-DOF nature) or welding the roller to the follower arm.'],
    citation: '[Myszka, Machines and Mechanisms, 4th Ed., Ch. 1 (§1.9), pr. pp. 17–18 (PDF pp. 26–27)]',
  },
  {
    id: 'u1-num-02',
    unitId: 'unit-1',
    number: 2,
    title: 'Six-Bar Linkage Containing a Coincident Ternary Pin Joint',
    difficulty: 'Foundation',
    topic: 'Links, Coincident Joints & Grübler Mobility',
    statement:
      'A planar six-bar linkage uses five ordinary binary revolute pins and one coincident ternary pin joint where three links meet at a single axis. Verify whether the mechanism is completely constrained.',
    givenData: ['Total links n = 6', '5 ordinary binary revolute pins', '1 ternary pin joint (k = 3 links meeting at one pin)'],
    required: ['Equivalent 1-DOF lower pair count j₁', 'Mobility M and kinematic classification'],
    assumptions: ['No higher pairs (j₂ = 0)', 'No special parallel-link redundant constraints'],
    equationsLatex: ['j_{\\text{eq}} = k - 1', 'M = 3(n - 1) - 2j_1'],
    steps: [
      'Convert the ternary joint connecting k = 3 links: j_eq = 3 - 1 = 2 binary lower pairs.',
      'Total 1-DOF lower pairs: j₁ = 5 + 2 = 7.',
      'Compute Kutzbach mobility: M = 3(6 - 1) - 2(7) = 15 - 14 = 1.',
    ],
    finalAnswer: 'j₁ = 7 equivalent lower pairs; M = 1 (Single-DOF constrained mechanism)',
    interpretation: 'The six-bar mechanism is positively driven by a single crank or hydraulic actuator.',
    commonMistakes: ['Counting a ternary joint as j₁ = 1 instead of 2, which erroneously gives M = 3.'],
    citation: '[Myszka, 4th Ed., Ch. 1 (§1.9), pr. p. 16 (PDF p. 25); Uicker et al., 3rd Ed., Ch. 1 (§1.6), pr. p. 12 (PDF p. 27)]',
  },
  {
    id: 'u1-num-03',
    unitId: 'unit-1',
    number: 3,
    title: 'Grashof Classification & Extreme Transmission Angles of a Four-Bar',
    difficulty: 'Intermediate',
    topic: 'Four-Bar Chain, Grashof Law & Transmission Angle',
    statement:
      'A four-bar mechanism has fixed ground L₁ = 120 mm, input crank L₂ = 45 mm, coupler L₃ = 105 mm, and output rocker L₄ = 85 mm. Classify the mechanism via Grashof’s Law and compute minimum and maximum transmission angles γ.',
    givenData: ['L₁ = 120 mm (ground)', 'L₂ = 45 mm (input)', 'L₃ = 105 mm (coupler)', 'L₄ = 85 mm (output)'],
    required: ['Grashof classification and inversion type', 'Minimum transmission angle γ_min', 'Maximum transmission angle γ_max'],
    assumptions: ['Frictionless pin joints; continuous full rotation of input link L₂'],
    equationsLatex: [
      's + l \\le p + q',
      '\\cos\\gamma_{\\min,\\max} = \\frac{L_3^2 + L_4^2 - (L_1 \\mp L_2)^2}{2 L_3 L_4}',
    ],
    steps: [
      'Order lengths: s = 45, p = 85, q = 105, l = 120 mm.',
      'Check Grashof condition: s + l = 45 + 120 = 165 mm; p + q = 85 + 105 = 190 mm. Since 165 < 190 and s = L₂ is adjacent to ground L₁, this is a Class I Crank-Rocker.',
      'At θ₂ = 0° (diagonal = L₁ - L₂ = 75 mm): cos γ_min = (105² + 85² - 75²) / (2 × 105 × 85) = (11025 + 7225 - 5625) / 17850 = 0.70728 → γ_min = 44.99°.',
      'At θ₂ = 180° (diagonal = L₁ + L₂ = 165 mm): cos γ_max = (105² + 85² - 165²) / 17850 = -8975 / 17850 = -0.50280 → γ_max = 120.19°.',
    ],
    finalAnswer: 'Class I Crank-Rocker; γ_min = 44.99° ≈ 45.0°, γ_max = 120.19°',
    interpretation: 'Because γ stays almost entirely within [45°, 135°] (deviation ≤ 45.0° from 90°), force transmission is suitable for industrial continuous duty.',
    commonMistakes: ['Computing transmission angle between L₂ and L₃ instead of between coupler L₃ and output rocker L₄.'],
    citation: '[Myszka, 4th Ed., Ch. 1 (§1.10) & Ch. 4 (§4.9), pr. pp. 19–21, 93–94 (PDF pp. 28–30, 102–103)]',
  },
  {
    id: 'u1-num-04',
    unitId: 'unit-1',
    number: 4,
    title: 'Spatial Mobility of SCARA vs. Six-Axis Articulated Industrial Robots',
    difficulty: 'Foundation',
    topic: 'Spatial Mobility & Case Study 1 Robotics',
    statement:
      'Compare the spatial degrees of freedom (λ = 6) of (a) a SCARA robot comprising 5 links connected by 3 revolute and 1 prismatic joint (RRPR), and (b) a 6-axis articulated robot having 7 links and 6 revolute joints (6R).',
    givenData: ['(a) SCARA: n = 5, j₁ = 4 (3R + 1P)', '(b) 6-Axis Articulated: n = 7, j₁ = 6 (6R)'],
    required: ['Spatial mobility M for both industrial manipulators'],
    assumptions: ['Open serial kinematic chains with rigid links and ideal 1-DOF lower pairs'],
    equationsLatex: ['M = 6(n - 1) - 5j_1 - 4j_2 - 3j_3'],
    steps: [
      'SCARA: M = 6(5 - 1) - 5(4) = 24 - 20 = 4 DOF (X, Y, Z, and vertical wrist rotation θ_z).',
      '6-Axis Robot: M = 6(7 - 1) - 5(6) = 36 - 30 = 6 DOF (arbitrary 3D position + 3D orientation).',
    ],
    finalAnswer: 'M_SCARA = 4 DOF; M_6Axis = 6 DOF',
    interpretation: 'SCARA sacrifices 2 orientation DOFs (pitch/roll) to gain high vertical stiffness for top-down electronic assembly.',
    commonMistakes: ['Applying the planar multiplier λ = 3 to spatial orthogonal robot axes.'],
    citation: '[Uicker, Pennock & Shigley, 3rd Ed., Ch. 13 (§13.1–13.2), pr. pp. 403–407]',
  },
  {
    id: 'u1-num-05',
    unitId: 'unit-1',
    number: 5,
    title: 'Offset Slider-Crank Stroke and Minimum Transmission Angle',
    difficulty: 'Intermediate',
    topic: 'Single Slider-Crank & Eccentricity',
    statement:
      'An offset reciprocating compressor slider-crank has crank radius r = 50 mm, connecting rod length l = 180 mm, and cylinder axis offset e = 30 mm. Verify full crank rotation, calculate total piston stroke S, and find the minimum transmission angle γ_min.',
    givenData: ['r = 50 mm', 'l = 180 mm', 'e = 30 mm'],
    required: ['Full-rotation assembly condition', 'Offset piston stroke S', 'Minimum transmission angle γ_min'],
    assumptions: ['Constant cylinder centerline y = e; ideal joints'],
    equationsLatex: [
      'r + |e| < l',
      'S = \\sqrt{(l + r)^2 - e^2} - \\sqrt{(l - r)^2 - e^2}',
      '\\sin\\beta_{\\max} = \\frac{r + |e|}{l}, \\qquad \\gamma_{\\min} = 90^\\circ - \\beta_{\\max}',
    ],
    steps: [
      'Check full-crank condition: r + |e| = 50 + 30 = 80 mm < 180 mm (satisfied).',
      'Top dead-centre reach: x_max = √(230² - 30²) = √52000 = 228.035 mm.',
      'Bottom dead-centre reach: x_min = √(130² - 30²) = √16000 = 126.491 mm.',
      'Stroke: S = 228.035 - 126.491 = 101.54 mm (exceeds 2r = 100 mm).',
      'Maximum conrod obliquity occurs at θ₂ = 270° (or 90° opposite offset): sin β_max = (50 + 30)/180 = 0.4444 → β_max = 26.39° → γ_min = 90° - 26.39° = 63.61°.',
    ],
    finalAnswer: 'S = 101.54 mm; γ_min = 63.61°',
    interpretation: 'Offsetting lowers cylinder side thrust during the power stroke while slightly increasing stroke past 2r.',
    commonMistakes: ['Using S = 2r even when offset e ≠ 0.'],
    citation: '[Myszka, 4th Ed., Ch. 4 (§4.6.2, §4.7 & §4.9), pr. pp. 84–94 (PDF pp. 93–103)]',
  },
  {
    id: 'u1-num-06',
    unitId: 'unit-1',
    number: 6,
    title: 'Crank-and-Slotted-Lever Quick-Return Sizing for Specified Time Ratio',
    difficulty: 'Intermediate',
    topic: 'Quick-Return Shaping Machine Synthesis',
    statement:
      'Design a crank-and-slotted-lever quick-return mechanism for a horizontal shaper with fixed centre distance AC = 320 mm. Determine the driving crank length r and slotted lever length AP required to obtain Time Ratio Q = 2.2 and cutting stroke S = 450 mm.',
    givenData: ['Fixed centre distance C = AC = 320 mm', 'Time ratio Q = 2.2', 'Ram stroke S = 450 mm'],
    required: ['Return crank sweep β and cutting sweep α', 'Crank length r = CB', 'Slotted lever length AP'],
    assumptions: ['Constant crank angular speed ω; horizontal ram stroke equal to arc projection of slotted lever extremes'],
    equationsLatex: [
      'Q = \\frac{360^\\circ - \\beta}{\\beta} \\implies \\beta = \\frac{360^\\circ}{Q + 1}',
      'r = C\\cos\\!\\left(\\frac{\\beta}{2}\\right), \\qquad S = 2\\,AP\\left(\\frac{r}{C}\\right)',
    ],
    steps: [
      'Solve return angle β = 360° / (2.2 + 1) = 360° / 3.2 = 112.50°; cutting angle α = 360° - 112.5° = 247.50°.',
      'Compute crank length: r = 320 × cos(112.5° / 2) = 320 × cos(56.25°) = 177.78 mm.',
      'Compute slotted lever length: AP = S / (2 r / C) = 450 / (2 × 177.78 / 320) = 404.99 mm ≈ 405 mm.',
      'Check slot tip clearance: C + r = 320 + 177.78 = 497.78 mm (> AP = 405 mm, meaning pin B would clear top of a 405 mm bar—alternatively pivot lever below or use Whitworth layout if AP < C + r is an issue, or note ram link attaches at 405 mm while slot itself extends past C+r).',
    ],
    finalAnswer: 'β = 112.5°, α = 247.5°, r = 177.78 mm, effective ram-pin radius AP = 405.0 mm',
    interpretation: 'In real shapers, the physical slotted slot must extend slightly beyond AC + r = 498 mm even if the ram-link pin is located at AP = 405 mm, illustrating why designers verify physical clearances after kinematic synthesis.',
    commonMistakes: ['Inverting the Time Ratio formula as β / α instead of cutting / return (α / β > 1).'],
    citation: '[Sadhu Singh, 3rd Ed., Ch. 1 (§1.12 Ex. 1.16), pr. pp. 34–39 (PDF pp. 57–62); Myszka, 4th Ed., Ch. 5 (§5.2), pr. pp. 109–110]',
  },
  {
    id: 'u1-num-07',
    unitId: 'unit-1',
    number: 7,
    title: 'Scotch Yoke Peak Velocity & Acceleration for Vibration Test Bench',
    difficulty: 'Foundation',
    topic: 'Double Slider-Crank — Scotch Yoke',
    statement:
      'A Scotch yoke vibration shaker operates with crank radius r = 40 mm driven at N = 300 rpm. Compute angular velocity ω, maximum linear velocity v_max, and maximum acceleration a_max of the yoke.',
    givenData: ['r = 40 mm = 0.040 m', 'N = 300 rpm'],
    required: ['Angular velocity ω (rad/s)', 'Peak yoke velocity v_max (m/s)', 'Peak yoke acceleration a_max (m/s²)'],
    assumptions: ['Rigid sliding slot with zero clearance'],
    equationsLatex: ['\\omega = \\frac{2\\pi N}{60}', 'v_{\\max} = r\\omega', 'a_{\\max} = r\\omega^2'],
    steps: [
      'ω = (2π × 300) / 60 = 10π = 31.416 rad/s.',
      'v_max = 0.040 × 31.416 = 1.257 m/s (at mean stroke position θ = 90°, 270°).',
      'a_max = 0.040 × (31.416)² = 39.48 m/s² ≈ 4.02 g (at stroke ends θ = 0°, 180°).',
    ],
    finalAnswer: 'ω = 31.42 rad/s; v_max = 1.257 m/s; a_max = 39.48 m/s²',
    interpretation: 'Because acceleration reaches 4g purely sinusoidally, sliding pin contact stresses peak at reversal ends.',
    commonMistakes: ['Leaving r in millimetres without converting to metres before computing m/s and m/s².'],
    citation: '[Sadhu Singh, 3rd Ed., Ch. 1 (§1.13 Eqs. 1.17–1.19), pr. p. 39 (PDF p. 62)]',
  },
  {
    id: 'u1-num-08',
    unitId: 'unit-1',
    number: 8,
    title: 'Pantograph Magnified Profile Cutting Scale & Area Verification',
    difficulty: 'Intermediate',
    topic: 'Pantograph Homothetic Scaling',
    statement:
      'A pantograph flame-cutting copier scales a template traced at point P to a torch at Q with linear ratio k = OQ / OP = 2.5. If P traces a 30 mm × 30 mm square template, determine the torch cut side length and area magnification.',
    givenData: ['Linear scaling factor k = 2.5', 'Template side L_in = 30 mm'],
    required: ['Output torch side length L_out', 'Output area A_out and area scale ratio'],
    assumptions: ['Zero joint backlash; template and workpiece lie in a common horizontal plane'],
    equationsLatex: ['L_{\\text{out}} = k\\, L_{\\text{in}}, \\qquad \\frac{A_{\\text{out}}}{A_{\\text{in}}} = k^2'],
    steps: [
      'Output side length: L_out = 2.5 × 30 = 75.0 mm.',
      'Input area A_in = 30² = 900 mm²; Output area A_out = 75² = 5625 mm².',
      'Area magnification factor: 5625 / 900 = 2.5² = 6.25×.',
    ],
    finalAnswer: 'L_out = 75.0 mm × 75.0 mm square; A_out = 5625 mm² (6.25× area factor)',
    interpretation: 'Because O, P, and Q remain collinear by similar triangles at every instant, geometric shapes scale without distortion.',
    commonMistakes: ['Assuming area scales linearly with k instead of k².'],
    citation: '[Khurmi & Gupta, Ch. 9 (§9.2), pr. pp. 232–233 (PDF pp. 241–242); Sadhu Singh, 3rd Ed., Ch. 4 (§4.2), pr. p. 209]',
  },
  {
    id: 'u1-num-09',
    unitId: 'unit-1',
    number: 9,
    title: 'Toggle Stone-Crusher Clamping Force Near Dead-Centre',
    difficulty: 'Advanced',
    topic: 'Toggle Mechanism & Mechanical Advantage',
    statement:
      'A symmetric toggle jaw clamp employs two equal links inclined at α = 8° to the horizontal clamping line of action. Neglecting pin friction, compute the Ideal Mechanical Advantage and horizontal clamping force F_out produced by an actuator push F_in = 250 N. Discuss practical friction sensitivity.',
    givenData: ['Toggle inclination α = 8°', 'Vertical actuator force F_in = 250 N'],
    required: ['Ideal Mechanical Advantage (MA)', 'Clamping force F_out (N)'],
    assumptions: ['Frictionless ideal pin joints and horizontal guideway; small static elastic compliance'],
    equationsLatex: ['\\text{MA}_{\\text{ideal}} = \\frac{F_{\\text{out}}}{F_{\\text{in}}} = \\frac{1}{2\\tan\\alpha}'],
    steps: [
      'Compute tan(8°) = 0.14054.',
      'MA_ideal = 1 / (2 × 0.14054) = 3.558.',
      'Horizontal clamping force: F_out = 250 × 3.558 = 889.4 N.',
    ],
    finalAnswer: 'Ideal MA = 3.56; F_out = 889.4 N',
    interpretation: 'At α = 8°, force multiplies 3.56×. However, real pin friction μ = 0.12 dramatically reduces actual MA below α ≈ 10° and determines whether the clamp self-locks.',
    commonMistakes: ['Omitting the factor of 2 in 2 tan α (treating a symmetric double-armed toggle as a single inclined wedge).'],
    citation: '[Sadhu Singh, 3rd Ed., Ch. 1 (§1.12 Eq. 1.14), pr. p. 35 (PDF p. 58); Uicker et al., 3rd Ed., Ch. 1 (§1.10), pr. pp. 29–30]',
  },
  {
    id: 'u1-num-10',
    unitId: 'unit-1',
    number: 10,
    title: 'Dead-Centre Limiting Positions and Angular Throw of a Crank-Rocker',
    difficulty: 'Advanced',
    topic: 'Dead-Centre Positions & Follower Throw',
    statement:
      'For the crank-rocker of Problem 3 (L₁ = 120 mm, L₂ = 45 mm, L₃ = 105 mm, L₄ = 85 mm), determine the exact output rocker angles at the two toggle dead-centre positions (extended and folded collinear crank–coupler) and find the total rocker angular throw |Δθ₄|.',
    givenData: ['L₁ = 120 mm', 'L₂ = 45 mm', 'L₃ = 105 mm', 'L₄ = 85 mm'],
    required: ['Extended limit rocker interior angle ψ_ext', 'Folded limit rocker interior angle ψ_ret', 'Total angular throw |Δθ₄|'],
    assumptions: ['Open circuit assembly'],
    equationsLatex: [
      '\\cos\\psi_{\\text{ext}} = \\frac{L_1^2 + L_4^2 - (L_3 + L_2)^2}{2 L_1 L_4}',
      '\\cos\\psi_{\\text{ret}} = \\frac{L_1^2 + L_4^2 - (L_3 - L_2)^2}{2 L_1 L_4}',
    ],
    steps: [
      'Extended limit (crank + coupler collinear = L₃ + L₂ = 150 mm): cos ψ_ext = (120² + 85² - 150²) / (2 × 120 × 85) = (14400 + 7225 - 22500) / 20400 = -875 / 20400 = -0.04289 → ψ_ext = 92.46°.',
      'Folded limit (coupler - crank = L₃ - L₂ = 60 mm): cos ψ_ret = (14400 + 7225 - 3600) / 20400 = 18025 / 20400 = 0.88358 → ψ_ret = 27.92°.',
      'Total angular throw: |Δθ₄| = |92.46° - 27.92°| = 64.54°.',
    ],
    finalAnswer: 'ψ_ext = 92.46°, ψ_ret = 27.92°, Total Rocker Throw |Δθ₄| = 64.54°',
    interpretation: 'When driving from the crank, these two angles are the exact extreme dwell reversals of the output rocker; if driven backward from the rocker, both act as locked dead centres.',
    commonMistakes: ['Assuming dead-centre limits always occur at crank angles θ₂ = 0° and 180° (that rule holds for extreme transmission angles γ, NOT rocker throw limits!).'],
    citation: '[Myszka, 4th Ed., Ch. 4 (§4.7–4.8 Ex. 4.6 & §4.9), pr. pp. 88–94 (PDF pp. 97–103)]',
  },
];
