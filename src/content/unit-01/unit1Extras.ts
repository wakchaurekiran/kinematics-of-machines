export interface VirtualToolCard {
  id: string;
  name: string;
  licenseType: 'Open Source' | 'Free Academic Web Tool' | 'Commercial (University-Licensed)';
  licenseDetail: string;
  application: string;
  url: string;
  setupSteps: string[];
  beginnerExercise: string;
  expectedOutcome: string;
}

export interface Unit1DesignChallenge {
  number: number;
  title: string;
  problemStatement: string;
  designConstraints: string[];
  suggestedMaterials: string[];
  simulationProcedure: string;
  fabricationGuidance: string;
  validationMethod: string;
  rubricSummary: string;
}

export interface Unit1DownloadPdf {
  id: string;
  filename: string;
  title: string;
  description: string;
  pagesNote: string;
  highlights: string[];
}

export const UNIT1_VIRTUAL_LAB_TOOLS: VirtualToolCard[] = [
  {
    id: 'pmks-plus',
    name: 'PMKS+ (Planar Mechanism Kinematic Simulator)',
    licenseType: 'Free Academic Web Tool',
    licenseDetail: 'Browser-based educational tool developed at Worcester Polytechnic Institute (MIT-lineage PMKS core)',
    application: 'Fast planar four-bar, slider-crank, and multi-bar coupler curve & acceleration plotting',
    url: 'https://app.pmksplus.com/',
    setupSteps: [
      'Open https://app.pmksplus.com/ directly in Chrome/Edge (zero local installation required).',
      'Pin ground pivots first, add binary/ternary links, and select an input motor crank.',
    ],
    beginnerExercise: 'Model the Crank-Rocker from Session 5 (L1=140, L2=55, L3=125, L4=95) and inspect coupler mid-point velocity vs. KineLab Sim 1.2.',
    expectedOutcome: 'Export angular velocity plot and confirm complete 360° continuous Grashof crank rotation.',
  },
  {
    id: 'pyslvs',
    name: 'Pyslvs-UI',
    licenseType: 'Open Source',
    licenseDetail: 'AGPLv3 Open-Source planar mechanism simulation and evolutionary synthesis suite',
    application: 'Planar linkage synthesis, multi-bar path optimization, and SVG/DXF export for laser cutting',
    url: 'https://github.com/KmolYuan/Pyslvs-UI',
    setupSteps: [
      'Clone or download portable release from GitHub (KmolYuan/Pyslvs-UI) or install via Python 3.',
      'Use Expression / Sketch input mode to sketch grounded pins and coupler joints.',
    ],
    beginnerExercise: 'Synthesize a 6-bar Stephenson Klann walking leg tracing a flat stance segment > 80 mm.',
    expectedOutcome: 'Export flat-pattern DXF contours ready for 4 mm acrylic laser cutting in Sanjivani Tinkerers’ Lab.',
  },
  {
    id: 'freecad',
    name: 'FreeCAD (Assembly & Sketcher)',
    licenseType: 'Open Source',
    licenseDetail: 'LGPLv2+ Open-Source Parametric 3D CAD Modeller',
    application: 'Parametric 3D multi-plane link stack-up, interference checking, and STL export for FDM printing',
    url: 'https://www.freecad.org/',
    setupSteps: [
      'Install FreeCAD 1.0+ locally; enable Assembly / A2plus workbench via Addon Manager.',
      'Design each link in PartDesign workbench using parametric spreadsheet cells for link lengths L₁–L₄.',
    ],
    beginnerExercise: 'Build a multi-tier offset four-bar linkage (different Z-planes per link) so crank and rocker sweep full circles without physical collision.',
    expectedOutcome: 'Verify zero interference across 0°–360° animation and export STL parts with 0.3 mm radial pin clearance.',
  },
  {
    id: 'project-chrono',
    name: 'Project Chrono (PyChrono)',
    licenseType: 'Open Source',
    licenseDetail: 'BSD-3-Clause Multibody Physics & Robotics Engine',
    application: 'Rigid-body contact dynamics, cam/Geneva impact forces, and high-DOF robotic manipulators',
    url: 'https://projectchrono.org/',
    setupSteps: [
      'Install via conda/pip (`conda install -c projectchrono pychrono`) in university robotics workstation.',
      'Define ChBody rigid links, ChLinkLockRevolute joints, and ChLinkMotorRotationSpeed drivers.',
    ],
    beginnerExercise: 'Simulate a 6-slot Geneva wheel impact pulse with pin contact restitution e = 0.4 and log reaction torque peaks.',
    expectedOutcome: 'Compare analytical kinematics α_w/ω_d² from Sim 1.13 against transient multi-body contact forces.',
  },
  {
    id: 'solidworks-motion',
    name: 'SOLIDWORKS Motion (Commercial Software)',
    licenseType: 'Commercial (University-Licensed)',
    licenseDetail: 'Commercial CAD & Motion Simulation Suite — NOT open source (installed on Sanjivani CAD Lab & Tinkerers’ Lab PCs)',
    application: '3D assembly mates, rotary motors, trace paths, interference collision, and CSV reaction force export',
    url: 'https://www.solidworks.com/',
    setupSteps: [
      'Launch SOLIDWORKS on university-licensed workstation and enable Tools → Add-Ins → SOLIDWORKS Motion.',
      'Assemble links with Concentric + Coincident mates across non-intersecting Z planes and add a constant-RPM Rotary Motor.',
    ],
    beginnerExercise: 'Construct a Whitworth Quick-Return assembly (d=50, r=75, r_p=75, l_c=135 mm) and export ram displacement CSV for comparison against Sim 1.10.',
    expectedOutcome: 'Validate cutting-to-return stroke time ratio Q = 2.735 within < 1% numerical deviation.',
  },
];

export const UNIT1_DESIGN_CHALLENGES: Unit1DesignChallenge[] = [
  {
    number: 1,
    title: 'Four-Bar Crank-Rocker Mechanism Demonstrator',
    problemStatement: 'Design, simulate, and fabricate an educational desktop crank-rocker achieving exactly 60° ± 2° output rocker oscillation per full motor rotation.',
    designConstraints: ['Grashof strictly satisfied (s + l < p + q)', 'Minimum transmission angle γ_min ≥ 45° throughout 360°', 'Multi-tier Z-offsets preventing link clash'],
    suggestedMaterials: ['4 mm laser-cut cast acrylic', 'M4 shoulder bolts & nylon locknuts', 'N20 60 RPM geared DC motor'],
    simulationProcedure: 'Tune L₁–L₄ in KineLab Sim 1.2 & Sim 1.17 until rocker oscillation = 60° and γ ∈ [45°, 135°]; verify in PMKS+.',
    fabricationGuidance: 'Laser-cut bars with 4.15 mm pin holes (0.15 mm kerf allowance) and 6 mm nylon spacers between Z layers in Sanjivani Tinkerers’ Lab.',
    validationMethod: 'Attach protractor scale behind rocker pivot O₄ and measure max/min rocker dwell angles over 10 revolutions.',
    rubricSummary: 'Mobility & Grashof Proof (25%), Transmission Angle Optimization (25%), CAD/Laser Tolerances (25%), Measured Angle Error < 3% (25%).',
  },
  {
    number: 2,
    title: 'Toggle-Amplified Mechanical Gripper',
    problemStatement: 'Fabricate a single-input symmetrical four-bar/toggle gripper capable of lifting a 500 g cylindrical bottle cleanly without motor stall.',
    designConstraints: ['Actuated by one SG90 servo or linear screw', 'Symmetric jaw parallelism within ±3°', 'Locking angle α ≤ 12° at closed pinch'],
    suggestedMaterials: ['FDM PLA+ (40% gyroid infill)', 'Silicone friction pads on jaw tips', 'M3 stainless dowel pins'],
    simulationProcedure: 'Verify Ideal Mechanical Advantage IMA = 1/(2 tan α) > 2.3 at target pinch opening using KineLab Sim 1.8.',
    fabricationGuidance: 'Print jaw pairs flat on build plate with 4.25 mm holes for 4 mm steel dowels to minimize vertical sliding drag.',
    validationMethod: 'Pull-test gripping retention force using a digital spring scale and compute ratio vs. predicted servo stall force.',
    rubricSummary: 'Link/Joint Skeleton & DOF (20%), Toggle MA Calc (30%), Build Fit & Smoothness (25%), Load Retention Test (25%).',
  },
  {
    number: 3,
    title: 'Single-Motor Bio-Inspired Walking Mechanism (Klann / Jansen)',
    problemStatement: 'Build a compact single-crank bipedal/quadrupedal walking rig that advances steadily across a flat bench without slipping.',
    designConstraints: ['Single 1-DOF crank input drives each leg', 'Foot coupler curve exhibits flat bottom stride ≥ 40% of cycle', 'Ground clearance lift ≥ 15 mm during return'],
    suggestedMaterials: ['3 mm birch plywood or acrylic', 'Brass sleeve bushings', 'Twin-shaft TT gear motor + AA battery pack'],
    simulationProcedure: 'Explore Grashof crank-loop closure and trace foot coupler arc in PMKS+ / Pyslvs before cutting.',
    fabricationGuidance: 'Assemble mirrored left/right legs 180° out of phase on a shared central hex crank shaft for continuous static balance.',
    validationMethod: 'Film side-profile walk at 60 fps and overlay predicted foot trajectory against tracked LED marker path.',
    rubricSummary: 'Multi-Loop Grashof Verification (25%), Stance Flatness Analysis (25%), Mechanical Balance & Gait (25%), Video Tracking Match (25%).',
  },
  {
    number: 4,
    title: 'Quick-Return Shaper Demonstrator (Adjustable Q)',
    problemStatement: 'Build a Crank-and-Slotted-Lever or Whitworth rig achieving cutting-to-return time ratio Q = 1.80 ± 0.10.',
    designConstraints: ['Smooth low-friction sliding block inside slotted arm', 'Minimum ram stroke = 80 mm', 'Zero frame interference across dead centres'],
    suggestedMaterials: ['Acrylic/plywood links + PTFE self-lubricating slider block', '8 mm linear rail + LM8UU bearing for ram', 'Variable speed PWM DC motor'],
    simulationProcedure: 'Solve cos(β/2) in Sim 1.5 (or Sim 1.10) to select centre distance d vs. crank r giving theoretical Q = 1.80.',
    fabricationGuidance: 'Mill or laser-cut precision guide slot with +0.20 mm clearance around PTFE slider block; lubricate with dry PTFE spray.',
    validationMethod: 'Count forward vs. return video frames at 120 fps over 5 cycles and report percentage deviation from theoretical Q.',
    rubricSummary: 'Time Ratio & Stroke Derivation (30%), Slot Friction Control (20%), Ram Alignment (25%), Frame-Count Validation (25%).',
  },
  {
    number: 5,
    title: 'Ackermann RC Chassis Steering Rig',
    problemStatement: 'Design and build a rolling four-wheel scale test chassis whose trapezoidal tie-rod linkage satisfies Ackermann inside–outside steer differential.',
    designConstraints: ['Wheelbase L = 240 mm, Track W = 150 mm', 'Target inner lock δ_i = 35°', 'Outer error < 2° relative to exact cot δ_o − cot δ_i = W/L'],
    suggestedMaterials: ['Laser-cut 5 mm acrylic chassis plate', '3D-printed kingpin knuckles with 608ZZ skate bearings', 'M3 threaded ball-joint tie rods'],
    simulationProcedure: 'Compute exact outer angle δ_o in Sim 1.14 and iterate trapezoidal arm angle back from front axle in Sim 1.2.',
    fabricationGuidance: 'Use adjustable turnbuckle tie-rod to calibrate zero toe-in at straight-ahead neutral before measuring full lock.',
    validationMethod: 'Roll chassis slowly over white paper through wet chalk tracks at 35° lock and verify common circular ICR concentricity.',
    rubricSummary: 'Ackermann Geometry Proof (25%), Trapezoidal Error Budget (25%), Low-Play Steering Hardware (25%), Chalk-Arc ICR Proof (25%).',
  },
  {
    number: 6,
    title: '3D-Printed Monolithic Compliant Micro-Gripper',
    problemStatement: 'Design a zero-pin, single-piece compliant gripper printed upright in one job that converts 5 mm linear push actuation into 12 mm symmetric jaw closure.',
    designConstraints: ['Zero fasteners or revolute pins (monolithic M = 1 elastic flexure)', 'Peak bending strain < 60% yield strain of PETG/Nylon', 'Symmetrical jaw tips stay parallel within 2°'],
    suggestedMaterials: ['FDM PETG or Polypropylene filament (higher fatigue life than brittle PLA)', 'Linear micrometer or thumb-screw push input'],
    simulationProcedure: 'Replace each living hinge with a virtual pin at γL = 0.85L inside Sim 1.16 / Sim 1.2 to verify pseudo-rigid-body kinematics first.',
    fabricationGuidance: 'Orient print layers strictly perpendicular to hinge bending axis (flexure thickness 0.8–1.0 mm, 2–3 perimeters) to avoid layer delamination.',
    validationMethod: 'Cycle gripper 500 times via stepper fixture, inspecting hinges for white stress crazing and measuring jaw stroke linearity.',
    rubricSummary: 'Pseudo-Rigid-Body Equivalence (25%), Strain/Thickness Calculation (25%), Print Orientation Strategy (25%), 500-Cycle Fatigue Check (25%).',
  },
  {
    number: 7,
    title: '2R / SCARA Planar Pick-and-Place Robotic Arm',
    problemStatement: 'Construct a desktop 2-DOF planar robotic arm powered by two base-mounted servos (serial or 5-bar parallel belt) reaching a 220 mm annulus.',
    designConstraints: ['Identify annular workspace boundary R_min and R_max', 'Avoid elbow singularity det(J) ≈ 0 during pick trajectories', 'Repeatability within ±2.5 mm'],
    suggestedMaterials: ['Carbon-fiber/acrylic rigid arms', 'MG996R metal-gear servos + Arduino Nano trajectory sender', 'Magnetic or micro-servo gripper end-effector'],
    simulationProcedure: 'Validate joint-space workspace & singularity zones in KineLab Sim 1.9 and export target joint trajectory CSV.',
    fabricationGuidance: 'Mount elbow servo on base using toothed GT2 belt drive if minimizing distal inertia (hybrid closed-loop stiffness).',
    validationMethod: 'Command arm to hit a 3×3 grid of target circles on graph paper 3 times each and compute radial repeatability error.',
    rubricSummary: 'FK & Workspace Proof (25%), Singularity Avoidance Plan (25%), Hardware Rigidity & Wiring (25%), Grid Repeatability Score (25%).',
  },
];

export const UNIT1_DOWNLOAD_PDFS: Unit1DownloadPdf[] = [
  {
    id: 'pdf-notes',
    filename: 'Unit_01_Complete_Notes.pdf',
    title: 'Unit 01 — Complete Lecture Notes (Sessions 1–11)',
    description: 'Comprehensive textbook-style reference covering fundamentals, mobility, inversions, special mechanisms, and numbered IEEE citations.',
    pagesNote: 'A4 • Full 11-Session Textbook Notes',
    highlights: ['All definitions & derivations', 'Corrected PPTX + NPTEL synthesis', 'Academic Correction Log & Ref Table'],
  },
  {
    id: 'pdf-solved',
    filename: 'Unit_01_Solved_Problems.pdf',
    title: 'Unit 01 — 26 Solved Real-Life & Exam Numericals',
    description: 'Step-by-step worked examples spanning excavators, landing gear, SCARA/Delta/3-RRR robots, quick-return, Ackermann, and NPTEL Lec 9.',
    pagesNote: 'A4 • Foundation → Advanced Solutions',
    highlights: ['Link & joint counting tables', 'Assumptions & common mistakes', 'Closed-form numerical verification'],
  },
  {
    id: 'pdf-workbook',
    filename: 'Unit_01_Practice_Workbook.pdf',
    title: 'Unit 01 — Practice Workbook & Design Exercises',
    description: 'Structured student practice sheets, mobility counting drills, GATE-style questions, and Tinkerers’ Lab prototyping checklists.',
    pagesNote: 'A4 • Student Self-Study & Lab Workbook',
    highlights: ['Practice drills with final answers', '7 Tinkerers’ Lab challenge briefs', 'Grading rubric & tolerances'],
  },
  {
    id: 'pdf-formula',
    filename: 'Unit_01_Formula_Sheet.pdf',
    title: 'Unit 01 — Master Formula & Assumption Sheet',
    description: 'Printable quick-reference compilation of every planar/spatial mobility, Grashof, quick-return, Geneva, toggle, and Ackermann formula.',
    pagesNote: 'A4 • Exam-Safe Reference Sheet',
    highlights: ['Assumptions & exceptions grid', 'SI units & sign conventions', 'Transmission angle limits'],
  },
  {
    id: 'pdf-casestudy',
    filename: 'Unit_01_Robot_Mobility_Case_Study.pdf',
    title: 'Unit 01 — Industrial Robot Mobility Case Study',
    description: 'Deep-dive comparison of Cartesian, SCARA, 6-Axis, Delta, Cobot, and Planar 3-RRR parallel robots with C-space & singularities.',
    pagesNote: 'A4 • Case Study & Selection Guide',
    highlights: ['6 industrial architectures compared', 'C-space, FK, IK & Jacobian overview', 'Selection exercises'],
  },
  {
    id: 'pdf-research',
    filename: 'Unit_01_Research_and_Further_Reading.pdf',
    title: 'Unit 01 — Research Spotlights & Verified References',
    description: 'Beyond-the-syllabus introductions to parallel singularities, compliant mechanisms, origami chains, and full IEEE bibliography.',
    pagesNote: 'A4 • Advanced Learning & Bibliography',
    highlights: ['5 undergraduate research spotlights', '12 emerging domains matrix', 'IEEE-style verified citations'],
  },
  {
    id: 'pdf-revision',
    filename: 'Unit_01_Quick_Revision.pdf',
    title: 'Unit 01 — Rapid Examination Revision Guide',
    description: 'High-yield CIA-1 & End-Semester summary sheet highlighting formulas, paradoxical traps, inversions, and rapid-check heuristics.',
    pagesNote: 'A4 • Compact Rapid Revision',
    highlights: ['Common exam traps checklist', 'Inversion cheat table', 'Last-minute verification rules'],
  },
  {
    id: 'pptx-deck',
    filename: 'Unit_01_Lecture_Presentation.pptx',
    title: 'Unit 01 — Aligned Classroom Lecture Deck (32 Slides)',
    description: 'Systematic 16:9 PowerPoint presentation aligned with unit_1_final.pptx, 11 teaching sessions, NPTEL Lec 1–7 & 9, diagrams, and solved problems.',
    pagesNote: '16:9 PPTX • 32 Teaching Slides',
    highlights: ['Clean custom kinematic diagrams', 'PPTX Slides 78, 80, 81 & NPTEL solutions', 'Robot DOF, Correction Log & IEEE refs'],
  },
];
