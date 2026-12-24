export interface MotivationDomain {
  domain: string;
  applications: string;
  kinematicPrinciple: string;
}

export interface CuriosityQuestion {
  question: string;
  intuitionAnswer: string;
  linkedSession: number;
}

export interface IeeeReference {
  id: number; // [1] .. [10]
  citeKey: string;
  citationText: string;
  url?: string;
  verificationStatus: 'Verified Uploaded Document' | 'Verified Textbook Metadata' | 'Pending Full Textbook PDF Page Check';
}

export interface ReferenceMappingRow {
  sessionRange: string;
  conceptOrDiagram: string;
  primarySources: string;
  notes: string;
}

export interface AcademicCorrectionEntry {
  id: string;
  sourceLocation: string;
  originalStatement: string;
  technicalIssue: string;
  correctedFormulation: string;
}

export const WHY_STUDY_DOMAINS: MotivationDomain[] = [
  {
    domain: 'Robotics',
    applications: 'Industrial articulated arms, SCARA assemblers, Delta sorters, humanoid legs',
    kinematicPrinciple: 'Open-chain vs. parallel closed-chain mobility, C-space, and Jacobian singularities [1], [2]',
  },
  {
    domain: 'Automotive',
    applications: 'Ackermann steering linkages, IC engine slider-cranks, double-wishbone suspensions, hood hinges',
    kinematicPrinciple: 'Planar 4R/3R1P Grashof inversions, dead-centre locking, and instant centre of zero velocity [4], [5]',
  },
  {
    domain: 'Aerospace',
    applications: 'Retractable aircraft nose/main landing gear, satellite deployable antennas',
    kinematicPrinciple: 'Over-centre toggle locking, Stephensen/Watt six-bar chains, and stowed-to-deployed spatial folding [1], [8]',
  },
  {
    domain: 'Manufacturing',
    applications: 'Whitworth & shaper quick-return machines, mechanical toggle presses, Geneva dial indexers',
    kinematicPrinciple: 'Quick-return time ratio Q > 1, infinite ideal mechanical advantage at dead centre, dwell indexing [4], [5], [9]',
  },
  {
    domain: 'Healthcare',
    applications: 'Laparoscopic surgical scissors/graspers, polycentric 4-bar prosthetic knees, exoskeletons',
    kinematicPrinciple: 'Remote centre of motion, instantaneous centrode trajectory matching human knee roll-glide [1]',
  },
  {
    domain: 'Agriculture',
    applications: 'Combine harvester cutter bars, tractor three-point hitches, automated seeders',
    kinematicPrinciple: 'Chebyshev & Watt straight-line couplers, Scotch yoke & eccentric reciprocating drives [4]',
  },
  {
    domain: 'Space Technology',
    applications: 'Planetary rover rocker-bogie suspensions, monolithic origami solar arrays',
    kinematicPrinciple: 'Passive terrain averaging, compliant flexures eliminating zero-lubrication wear [6]',
  },
  {
    domain: 'Consumer Products',
    applications: 'Bicycle drivetrains, folding wheelchairs, lockable pliers, pantograph engravers',
    kinematicPrinciple: '4-bar parallelogram scaling, locking toggle geometry, ratchet-and-pawl unidirectional motion [1], [9]',
  },
  {
    domain: 'Advanced Engineering',
    applications: 'Compliant grippers, soft robotics, insect-inspired Klann/Jansen walking mechanisms',
    kinematicPrinciple: 'Pseudo-rigid-body flexure joints, 6-bar/8-bar coupler gait synthesis, reconfigurable chains [6]',
  },
];

export const CURIOSITY_QUESTIONS: CuriosityQuestion[] = [
  {
    question: 'Why does a hydraulic excavator require multiple independent actuators while a workshop shaper runs off one electric motor?',
    intuitionAnswer:
      'An excavator arm has M ≥ 4 spatial/planar degrees of freedom to position and orient its bucket freely inside a trench, requiring one actuator per independent coordinate. A shaper needs only M = 1 constrained input crank angle to drive a deterministic reciprocating stroke.',
    linkedSession: 4,
  },
  {
    question: 'How does a 6-axis industrial robot reach an arbitrary position and orientation in 3D space?',
    intuitionAnswer:
      'By chaining three base/arm revolute joints for 3D workspace position (x, y, z) and three intersecting wrist joints for roll-pitch-yaw orientation (α, β, γ), achieving M = 6(7 − 1) − 5(6) = 6 spatial DOF.',
    linkedSession: 10,
  },
  {
    question: 'How can one rotary electric motor generate intermittent dwell indexing or forward-slow / return-fast cutting?',
    intuitionAnswer:
      'Geometric inversion and higher-pair constraints reshape uniform input ω into asymmetric output speed (Crank-and-Slotted Lever / Whitworth quick return) or periodic zero-motion dwells (Geneva wheel).',
    linkedSession: 6,
  },
  {
    question: 'Why do aircraft landing gear and lockable pliers resist enormous forces without motor torque at full extension?',
    intuitionAnswer:
      'At dead-centre / toggle alignment (links collinear, θ₃ − θ₄ → 0° or 180°), theoretical mechanical advantage 1 / (2 tan α) approaches infinity; compressive external forces act strictly through the hinge line.',
    linkedSession: 8,
  },
  {
    question: 'How does a stamping press convert smooth shaft rotation into high-force linear stroke?',
    intuitionAnswer:
      'A single slider-crank chain converts rotary crank rotation into reciprocating piston stroke while multiplying force sharply as the connecting rod aligns near Bottom Dead Centre.',
    linkedSession: 6,
  },
  {
    question: 'How can rotating pins guide a point along an almost perfect straight line without flat sliding ways?',
    intuitionAnswer:
      'Exact inversor chains like the 8-link Peaucellier–Lipkin mechanism enforce geometric inversion (O·A × O·B = constant), turning an input circular arc into an exact vertical line using only revolute pins.',
    linkedSession: 8,
  },
];

export const UNIT1_IEEE_REFERENCES: IeeeReference[] = [
  {
    id: 1,
    citeKey: 'DasGupta-NPTEL',
    citationText:
      'A. DasGupta, "Kinematics of Mechanisms and Machines," NPTEL Course 112105268, IIT Kharagpur (Verified supplied Lectures 1–7 and 9; Lecture 8 not supplied in source pack).',
    url: 'https://nptel.ac.in/courses/112105268',
    verificationStatus: 'Verified Uploaded Document',
  },
  {
    id: 2,
    citeKey: 'Lynch-Park-2017',
    citationText:
      'K. M. Lynch and F. C. Park, Modern Robotics: Mechanics, Planning, and Control, Ch. 2 ("Configuration Space"), Cambridge University Press, 2017.',
    url: 'https://modernrobotics.northwestern.edu/',
    verificationStatus: 'Verified Textbook Metadata',
  },
  {
    id: 3,
    citeKey: 'Gosselin-Angeles-1990',
    citationText:
      'C. Gosselin and J. Angeles, "Singularity Analysis of Closed-Loop Kinematic Chains," IEEE Transactions on Robotics and Automation, vol. 6, no. 3, pp. 281–290, June 1990.',
    url: 'https://doi.org/10.1109/70.56660',
    verificationStatus: 'Verified Textbook Metadata',
  },
  {
    id: 4,
    citeKey: 'Myszka-4e',
    citationText:
      'D. H. Myszka, Machines and Mechanisms: Applied Kinematic Analysis, 4th Ed., Ch. 1–2 & 5, Prentice Hall (Pearson), 2012 (Uploaded PDF checked: Ch. 1 pr. pp. 1–29 / PDF pp. 10–38).',
    verificationStatus: 'Verified Uploaded Document',
  },
  {
    id: 5,
    citeKey: 'Uicker-Shigley-3e',
    citationText:
      'J. J. Uicker, G. R. Pennock, and J. E. Shigley, Theory of Machines and Mechanisms, 3rd/4th Ed., Ch. 1 ("The World of Mechanisms"), Oxford University Press.',
    verificationStatus: 'Pending Full Textbook PDF Page Check',
  },
  {
    id: 6,
    citeKey: 'Howell-2001',
    citationText:
      'L. L. Howell, Compliant Mechanisms, Wiley-Interscience, 2001 (Pseudo-rigid-body flexure joints and monolithic mechanism synthesis).',
    verificationStatus: 'Pending Full Textbook PDF Page Check',
  },
  {
    id: 7,
    citeKey: 'Norton-5e',
    citationText:
      'R. L. Norton, Design of Machinery: An Introduction to the Synthesis and Analysis of Mechanisms and Machines, McGraw-Hill Education, Ch. 1–2.',
    verificationStatus: 'Pending Full Textbook PDF Page Check',
  },
  {
    id: 8,
    citeKey: 'Waldron-Kinzel',
    citationText:
      'K. J. Waldron and G. L. Kinzel, Kinematics, Dynamics, and Design of Machinery, Wiley.',
    verificationStatus: 'Pending Full Textbook PDF Page Check',
  },
  {
    id: 9,
    citeKey: 'Wakchaure-PPTX-2026',
    citationText:
      'K. N. Wakchaure, "Unit 1 – Fundamentals of Mechanism (MEPC203)," Faculty Lecture Presentation (unit_1_final.pptx, Slides 1–94), Sanjivani University, AY 2026–27.',
    verificationStatus: 'Verified Uploaded Document',
  },
  {
    id: 10,
    citeKey: 'OpenTools-Docs',
    citationText:
      'Official documentation for PMKS+ (WPI), Pyslvs-UI (AGPLv3), FreeCAD, Project Chrono, and SOLIDWORKS Motion (commercial university-licensed).',
    url: 'https://app.pmksplus.com/',
    verificationStatus: 'Verified Textbook Metadata',
  },
];

export const UNIT1_REFERENCE_MAPPING: ReferenceMappingRow[] = [
  {
    sessionRange: 'Session 1–2: Motivation, Kinematics & Engineering Scope',
    conceptOrDiagram: 'Kinematics vs. kinetics vs. quasi-static analysis; surgical, excavator, PKM & transfer-aid examples',
    primarySources: '[1] NPTEL Lec 1 (PDF pp. 3–39); [4] Myszka 4e Ch. 1 (pr. pp. 1–4); [9] Slides 1–10, 39–43',
    notes: 'Original engineering SVG schematics pair physical machines alongside kinematic skeletons.',
  },
  {
    sessionRange: 'Session 3: Links, Pairs, Chains & Diagrams',
    conceptOrDiagram: 'Rigid/flexible/fluid links; L/H pairs R, P, H, C, S, E; form/force closure; ternary pin equivalence',
    primarySources: '[1] NPTEL Lec 2 (PDF pp. 6–51) & Lec 3 (pp. 1–20); [4] Myszka 4e (§1.5–1.7); [9] Slides 11–37',
    notes: 'Corrected "kinetic pairs" and "siding pair" typos from raw slides.',
  },
  {
    sessionRange: 'Session 4: Planar & Spatial Mobility / Exceptions',
    conceptOrDiagram: 'Planar Kutzbach M = 3(n−1)−2j₁−j₂, Spatial Kutzbach, 3P/parallelogram/Hooke failures, dead-centres',
    primarySources: '[1] NPTEL Lec 4 (pp. 6–20) & Lec 6 (pp. 7–35); [4] Myszka 4e (§1.8); [9] Slides 44–52',
    notes: 'Explains why negative formula count means redundant constraints, not negative physical motion.',
  },
  {
    sessionRange: 'Session 5: Four-Bar Mechanisms & Grashof Criterion',
    conceptOrDiagram: 's+l ≤ p+q strict/equality rules, crank-rocker/double-crank/double-rocker, transmission angle, 3R1P Grashof',
    primarySources: '[1] NPTEL Lec 7 (pp. 1–32) & Lec 9 (pp. 8–22); [4] Myszka 4e (§1.10); [9] Slides 56–69',
    notes: 'Lecture 8 explicitly noted as not supplied; offset slider-crank condition l_min+|e|≤l sourced directly from Lec 9.',
  },
  {
    sessionRange: 'Session 6: Single Slider-Crank & Quick-Return',
    conceptOrDiagram: '4 inversions, rotary/oscillating engine, crank-and-slotted lever, Whitworth drag-link Q = α/β',
    primarySources: '[1] NPTEL Lec 5 (pp. 1–25); [4] Myszka 4e Ch. 5; [9] Slides 70–86',
    notes: 'Whitworth stroke radius warning added where arm pin extension exceeds connecting rod length.',
  },
  {
    sessionRange: 'Session 7: Double Slider-Crank Inversions',
    conceptOrDiagram: 'Elliptical trammel (x/a)²+(y/b)²=1, Scotch yoke pure SHM, Oldham coupling Thales orbit C(2θ)',
    primarySources: '[1] NPTEL Lec 5 (pp. 18–22); [9] Slides 87–90; [5] Uicker et al. Ch. 1',
    notes: 'Original Thales circle mathematical verification embedded in solver & simulator.',
  },
  {
    sessionRange: 'Session 8: Special-Purpose & Compliant Mechanisms',
    conceptOrDiagram: 'Peaucellier–Lipkin, Watt, Chebyshev, Scott Russell, Pantograph, Toggle, Geneva, Ratchet, Ackermann, Compliant',
    primarySources: '[1] NPTEL Lec 5 (pp. 26–35); [6] Howell; [9] Slides 91–93; [3] Gosselin & Angeles',
    notes: 'Distinguishes core syllabus inversions from Stephenson/Watt six-bar & compliant extensions.',
  },
  {
    sessionRange: 'Session 9–11: Robot Case Study, Challenges & Labs',
    conceptOrDiagram: '6 robot architectures, C-space/IK/Jacobian, 25+ real-life worked problems, 7 CAD/3D-print challenges',
    primarySources: '[1] NPTEL Lec 3, 5, 9; [2] Lynch & Park Ch. 2; [3] Gosselin & Angeles 1990; [10] PMKS+/Pyslvs/FreeCAD/Chrono',
    notes: 'All tool links verified; SOLIDWORKS clearly marked commercial, not open source.',
  },
];

export const UNIT1_CORRECTION_LOG: AcademicCorrectionEntry[] = [
  {
    id: 'CORR-01',
    sourceLocation: 'unit_1_final.pptx — Slides 23 & 26',
    originalStatement: '"kinetic pairs" (Slide 23) and "(a) Siding pair" (Slide 26)',
    technicalIssue: 'Typographical terminology errors in faculty presentation notes.',
    correctedFormulation: 'Standardized across Unit I as "kinematic pairs" and "sliding (prismatic, P) pair".',
  },
  {
    id: 'CORR-02',
    sourceLocation: 'unit_1_final.pptx — Slide 33',
    originalStatement: 'Empirical chain equations L = 2P − 4 and J = (3/2)L − 2 stated without assumptions.',
    technicalIssue: 'Applies strictly to planar closed chains with 1-DOF binary lower pairs only and target M = 1.',
    correctedFormulation: 'Derived directly from planar Kutzbach M = 3(n−1) − 2j₁ − j₂ = 1 and explicitly scoped to j₂ = 0.',
  },
  {
    id: 'CORR-03',
    sourceLocation: 'unit_1_final.pptx — Slide 52(a)',
    originalStatement: 'For n = 4, j₁ = 5, F = 3(4−1) − 2(5) = −1 ("i.e. it is a structure").',
    technicalIssue: 'Formula outputs −1, which novices misread as "negative physical mobility".',
    correctedFormulation:
      'Clarified (matching NPTEL Lec 4 & 6) that physical DOF cannot be negative; M_formula = −1 means F_actual = 0 with 1 redundant constraint (statically indeterminate truss).',
  },
  {
    id: 'CORR-04',
    sourceLocation: 'unit_1_final.pptx — Slide 59 (Grashof Law)',
    originalStatement: 'Only strict inequality s + l < p + q shown.',
    technicalIssue: 'Omitted change-point equality s + l = p + q, assembly-feasibility triangle check (l < s+p+q), and non-Grashof behavior.',
    correctedFormulation:
      'Separated assembly closure check (longest < sum of three others), strict Grashof (s+l < p+q), change-point collinear uncertainty (s+l = p+q), and Non-Grashof (s+l > p+q).',
  },
  {
    id: 'CORR-05',
    sourceLocation: 'unit_1_final.pptx — Slide 78 (Whitworth Numerical)',
    originalStatement: 'Lists "length of slotted lever = 150 mm, connecting rod = 135 mm" alongside crank r = 75 mm, fixed d = 50 mm.',
    technicalIssue:
      'If pin P rotated on a 150 mm radius circle around O, a 135 mm connecting rod cannot span the vertical 150 mm extreme at φ = 90° without geometric interference.',
    correctedFormulation:
      'Resolved explicitly in Worked Example & Sim 1.10: total stroke = 150 mm implies crank-side/pin radius r_p = 75 mm (< l_c = 135 mm), yielding valid continuous 360° operation and Q = 2.735.',
  },
];
