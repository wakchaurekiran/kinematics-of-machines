import { KutzbachBreakdown } from '../solvers/realWorldMechanismsSolvers';

export type RealWorldMechanismId =
  | 'bonnet-opening'
  | 'door-damper'
  | 'hydraulic-front-loader'
  | 'sliding-arm-door'
  | 'elliptical-machine'
  | 'adaptive-motion-trainer';

export interface MechanismMcq {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MechanismLinkSpec {
  linkNo: number;
  name: string;
  role: string;
  illustrativeDim: string;
}

export interface BuildChallengeParam {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit: string;
  defaultValue: number;
  effectNote: string;
}

export interface RealWorldMechanismDoc {
  id: RealWorldMechanismId;
  shortTitle: string;
  name: string;
  referenceLabel: string;
  category: string;
  jointTypesSummary: string;
  verifiedDof: number;
  chainClassification: string;
  realWorldApplication: string;
  workingPrinciple: string;
  inputOutputRelation: string;
  dimensionsNote: string;
  linksTable: MechanismLinkSpec[];
  mobility: KutzbachBreakdown;
  mobilityDerivationSteps: string[];
  predictAndVerify: {
    question: string;
    choices: string[];
    correctChoiceIndex: number;
    explanation: string;
  };
  guidedExperiment: {
    title: string;
    steps: string[];
    expectedObservation: string;
  };
  numericalExercise: {
    problem: string;
    solutionSteps: string[];
    finalAnswer: string;
  };
  buildChallenge: {
    goal: string;
    params: BuildChallengeParam[];
  };
  mcqs: MechanismMcq[];
}

export const REAL_WORLD_MECHANISMS: RealWorldMechanismDoc[] = [
  {
    id: 'bonnet-opening',
    shortTitle: 'Automobile Bonnet Hinge',
    name: 'Automobile Bonnet Opening Mechanism',
    referenceLabel: 'Ref: Figure 1.14 (Four-Bar Hood Hinge, pr. p. 12)',
    category: 'Automotive Body Hardware',
    jointTypesSummary: '4 Revolute (4R)',
    verifiedDof: 1,
    chainClassification: 'Single closed planar four-bar (4R) chain; Grashof/Non-Grashof limited-stroke rocker mechanism',
    realWorldApplication:
      'Used on modern passenger car engine bays (dual symmetric left/right hinges) so the rear hood edge lifts upward and slightly forward without striking the windshield cowl or wipers.',
    workingPrinciple:
      'Rotating the front hinge arm (Link 2) clockwise from the folded closed position lifts the coupler hood frame (Link 3) while rear arm (Link 4) guides the tail along a backward-clearing arc.',
    inputOutputRelation:
      'One input coordinate (front link angle θ₂ ∈ [60°, 155°]) uniquely determines coupler hood pitch θ₃(θ₂), rear link angle θ₄(θ₂), and transmission angle γ.',
    dimensionsNote:
      'Illustrative engineering dimensions: L₁ = 110 mm (ground span O₂O₄), L₂ = 175 mm, L₃ = 135 mm, L₄ = 155 mm, hood front overhang = 220 mm.',
    linksTable: [
      { linkNo: 1, name: 'Car Body Apron / Chassis Frame', role: 'Fixed Ground Link (pivots O₂ & O₄)', illustrativeDim: 'L₁ = 110 mm (horizontal span)' },
      { linkNo: 2, name: 'Front Hinge Arm', role: 'Input Driving Crank/Rocker (O₂–A)', illustrativeDim: 'L₂ = 175 mm' },
      { linkNo: 3, name: 'Hood Mounting Bracket + Bonnet Panel', role: 'Floating Coupler carrying rigid hood (A–B)', illustrativeDim: 'L₃ = 135 mm (+220 mm nose overhang)' },
      { linkNo: 4, name: 'Rear Guidance Link', role: 'Output Follower Rocker (O₄–B)', illustrativeDim: 'L₄ = 155 mm' },
    ],
    mobility: {
      linksL: 4,
      revoluteJ: 4,
      prismaticJ: 0,
      j1Total: 4,
      higherPairsJ2: 0,
      rawMobility: 1,
      passiveOrRedundantDof: 0,
      effectiveMobility: 1,
      notes: ['All four joints are 1-DOF surface-contact revolute pins (R). No coincident pins or higher pairs exist.'],
    },
    mobilityDerivationSteps: [
      'Identify total links including chassis ground: L = 4.',
      'Count 1-DOF lower pairs: four single revolute pins at O₂, A, B, O₄ ⇒ J₁ = 4 (J₂ = 0).',
      'Apply planar Kutzbach equation: M = 3(L − 1) − 2J₁ − J₂ = 3(4 − 1) − 2(4) − 0 = 9 − 8 = 1 DOF.',
    ],
    predictAndVerify: {
      question:
        'Before opening the hood simulation, predict what happens to the rear corner of the bonnet compared to a simple single-pivot hinge as θ₂ swings open from 148° to 70°:',
      choices: [
        'It translates slightly forward and upward, avoiding interference with the windshield cowl.',
        'It dives straight backward into the windshield glass.',
        'It stays completely stationary while only the front nose rises.',
      ],
      correctChoiceIndex: 0,
      explanation:
        'Because Link 2 (175 mm) is longer than Link 4 (155 mm), lifting moves coupler Link 3 upward while shifting pin B forward relative to a fixed cowl edge.',
    },
    guidedExperiment: {
      title: 'Verify Coupler Arc & Transmission Angle Band',
      steps: [
        'Switch to Combined View and set overlay transparency to 50%.',
        'Press Play and trace the bonnet nose tip trajectory from closed (148°) to open (72°).',
        'Inspect the Transmission Angle γ plot across [60°, 155°] and export CSV telemetry.',
      ],
      expectedObservation: 'Transmission angle stays comfortably between 42° and 85°, ensuring smooth lifting without toggle lock.',
    },
    numericalExercise: {
      problem:
        'For the illustrative hinge (L₁ = 110, L₂ = 175, L₃ = 135, L₄ = 155 mm), classify the linkage via Grashof criterion (s + l vs p + q).',
      solutionSteps: [
        'Sort link lengths: s = L₁ = 110 mm, p = L₃ = 135 mm, q = L₄ = 155 mm, l = L₂ = 175 mm.',
        'Compute sums: s + l = 110 + 175 = 285 mm; p + q = 135 + 155 = 290 mm.',
        'Since s + l < p + q and the shortest link (L₁ = 110 mm) is the grounded frame, the theoretical inversion is a Grashof Double-Crank limited mechanically by fender stops.',
      ],
      finalAnswer: 'Grashof Class I (s + l = 285 < p + q = 290 mm); physical hood travel limited to θ₂ ∈ [60°, 155°].',
    },
    buildChallenge: {
      goal: 'Adjust front/rear arm lengths to keep transmission angle γ ≥ 40° across the full opening sweep without assembly failure.',
      params: [
        { key: 'L1', label: 'Ground Pivot Span L₁', min: 80, max: 160, step: 2, unit: 'mm', defaultValue: 110, effectNote: 'Changes frame base width' },
        { key: 'L2', label: 'Front Hinge Arm L₂', min: 135, max: 210, step: 2, unit: 'mm', defaultValue: 175, effectNote: 'Alters nose lift height' },
        { key: 'L3', label: 'Bonnet Coupler L₃', min: 100, max: 175, step: 2, unit: 'mm', defaultValue: 135, effectNote: 'Shifts bonnet tilt rate' },
        { key: 'L4', label: 'Rear Guidance Arm L₄', min: 120, max: 190, step: 2, unit: 'mm', defaultValue: 155, effectNote: 'Controls cowl clearance' },
      ],
    },
    mcqs: [
      { id: 'bon-1', question: 'How many independent actuators are strictly required to open or hold this four-bar bonnet mechanism?', options: ['1 DOF', '2 DOF', '3 DOF', '0 DOF (locked truss)'], correctIndex: 0, explanation: 'M = 3(4−1) − 2(4) = 1 DOF; a single torque or gas strut locks every link.' },
      { id: 'bon-2', question: 'Why is the car body apron treated as ONE Link 1 even though pivots O₂ and O₄ are spaced 110 mm apart?', options: ['Both bearings are rigidly bolted to the same unibody chassis frame.', 'One pivot is a sliding pair.', 'Link 2 acts as ground.', 'It reduces links from 5 to 4 arbitrarily.'], correctIndex: 0, explanation: 'All stationary mounts rigidly attached to a common chassis constitute a single grounded rigid Link 1.' },
      { id: 'bon-3', question: 'In Figure 1.14, the hood sheet-metal body itself is rigidly bolted to which kinematic member?', options: ['Coupler Link 3', 'Ground Link 1', 'Front Crank Link 2', 'Rear Link 4'], correctIndex: 0, explanation: 'Both the photograph and skeleton diagram label the rigid hood attachment onto coupler Link 3.' },
      { id: 'bon-4', question: 'Why do twin hinges mounted on left and right sides of the hood still yield an overall 1-DOF mechanism?', options: ['Both parallel 4-bar planes enforce identical motion constraints (1 redundant symmetric copy).', 'Two hinges add 1 + 1 = 2 DOF.', 'They act as higher pairs.', 'One side is unpinned.'], correctIndex: 0, explanation: 'Symmetric parallel planes duplicate existing planar constraints without adding independent mobility.' },
      { id: 'bon-5', question: 'What happens if coupler L₃ is shortened until L₁ + L₂ > L₃ + L₄ during extreme θ₂?', options: ['The four-bar loop cannot close physically (triangle inequality violation).', 'It gains a second degree of freedom.', 'It converts into a slider-crank.', 'Angular velocity becomes constant 1:1.'], correctIndex: 0, explanation: 'When diagonal |A–O₄| > L₃ + L₄, circle intersection fails cleanly and mechanism jams.' },
    ],
  },
  {
    id: 'door-damper',
    shortTitle: 'Door Damper Linkage',
    name: 'Overhead Door Damper Mechanism',
    referenceLabel: 'Ref: Figure 1.15 (Overhead 4R Closer, pr. pp. 12–13)',
    category: 'Architectural & Building Hardware',
    jointTypesSummary: '4 Revolute (4R)',
    verifiedDof: 1,
    chainClassification: 'Single-loop planar four-bar (4R) function-generation mechanism',
    realWorldApplication:
      'Overhead hydraulic door closers in offices, hospitals, and cleanrooms regulate door swing speed so heavy doors close completely without slamming fingers or frames.',
    workingPrinciple:
      'Viewed from the ceiling above, the door (Link 2) rotates on wall hinge O₂ while damper arm (Link 4) turns rotary damper shaft O₄ via connecting link 3. Near the closed latch angle, links 3 & 4 fold nearly inline (overlapped condition).',
    inputOutputRelation:
      'As links 3 and 4 approach collinearity (overlap angle < 20° near closed), kinematic velocity gain |ω₄ / ω₂| rises sharply, multiplying reflected viscous damping torque c_eff = c(ω₄/ω₂)² to brake the door gently.',
    dimensionsNote:
      'Illustrative engineering dimensions (overhead ceiling view): O₂=(0,0), damper shaft O₄=(−42, −38) mm, door arm L₂=82 mm, connecting link L₃=76 mm, damper arm L₄=128 mm.',
    linksTable: [
      { linkNo: 1, name: 'Wall Frame + Rotary Damper Body', role: 'Fixed Ground Frame (hinge O₂ & damper O₄)', illustrativeDim: 'O₄ = (−42, −38) mm offset' },
      { linkNo: 2, name: 'Swinging Door Leaf & Bracket', role: 'Input Rotating Door (−90° shut → +25° open)', illustrativeDim: 'L₂ = 82 mm pin radius (260 mm leaf)' },
      { linkNo: 3, name: 'Connecting Arm', role: 'Coupler Transmitting Motion (A–B)', illustrativeDim: 'L₃ = 76 mm' },
      { linkNo: 4, name: 'Damper Crank Arm', role: 'Output Arm Turning Rotary Viscous Damper', illustrativeDim: 'L₄ = 128 mm' },
    ],
    mobility: {
      linksL: 4,
      revoluteJ: 4,
      prismaticJ: 0,
      j1Total: 4,
      higherPairsJ2: 0,
      rawMobility: 1,
      passiveOrRedundantDof: 0,
      effectiveMobility: 1,
      notes: ['Pure 4R closed planar loop viewed horizontally from above. Dynamic damping torque resists Link 4 rotation without altering geometric 1-DOF kinematics.'],
    },
    mobilityDerivationSteps: [
      'Links: Frame/housing (1), Door (2), Connecting arm (3), Damper arm (4) ⇒ L = 4.',
      'Joints: 4 single-axis vertical pins (O₂, A, B, O₄) ⇒ J₁ = 4, J₂ = 0.',
      'Kutzbach mobility: M = 3(4 − 1) − 2(4) = 1 DOF.',
    ],
    predictAndVerify: {
      question:
        'As the door swings nearly shut toward θ_open → 0° (door angle −90°), links 3 and 4 overlap cleanly. Predict what happens to the damper shaft speed ratio |ω₄ / ω₂|:',
      choices: [
        '|ω₄ / ω₂| increases sharply (more than 3× higher than when wide open), making damping strongest right before closing.',
        '|ω₄ / ω₂| drops to zero, letting the door slam fast at the frame.',
        'The ratio stays exactly 1.00 across the whole swing.',
      ],
      correctChoiceIndex: 0,
      explanation:
        'From loop kinematics ω₄/ω₂ = [L₂ sin(θ₃−θ₂)] / [L₄ sin(θ₃−θ₄)], small sin(θ₃−θ₄) near the overlapped shut configuration amplifies ω₄/ω₂ above 2.0×!',
    },
    guidedExperiment: {
      title: 'Geometric Velocity Gain vs. Simplified Spring-Damper Closure',
      steps: [
        'Start in pure Geometric Mode: step the door from +20° open down to −88° closed and watch ω₄/ω₂ surge from 0.56 to 2.02.',
        'Toggle Dynamic Closing Mode on and vary Rotary Damping c vs. Closing Spring Torque to watch door angular speed decelerate smoothly near latch.',
      ],
      expectedObservation: 'Effective reflected damping scales with (ω₄/ω₂)² (nearly 13× damping torque gain between wide open and shut)!',
    },
    numericalExercise: {
      problem:
        'At door position θ₂ = −90° (shut), link angles satisfy θ₃−θ₂ ≈ −68° and overlap angle |θ₃−θ₄| ≈ 18.4°. Given L₂ = 82 mm, L₄ = 128 mm, compute |ω₄/ω₂|.',
      solutionSteps: [
        'Apply velocity ratio formula: |ω₄/ω₂| = (L₂ |sin(θ₃−θ₂)|) / (L₄ |sin(θ₃−θ₄)|).',
        'Compute ratio: (82 × sin 68°) / (128 × sin 18.4°) = (82 × 0.9272) / (128 × 0.3156) ≈ 76.03 / 40.40 ≈ 1.88–2.02 (exact solved 2.021).',
      ],
      finalAnswer: '|ω₄ / ω₂| ≈ 2.02 (compared to 0.56 when door is wide open — ~3.6× angular speed amplification!).',
    },
    buildChallenge: {
      goal: 'Adjust damper pivot offset O₄ and arm L₄ to push closed-door |ω₄/ω₂| above 2.2 without hitting a dead-centre lock before −90°.',
      params: [
        { key: 'O4x', label: 'Damper Mount X Offset', min: -70, max: -20, step: 2, unit: 'mm', defaultValue: -42, effectNote: 'Shifts wall damper bracket horizontally' },
        { key: 'O4y', label: 'Damper Mount Y Offset', min: -65, max: -15, step: 2, unit: 'mm', defaultValue: -38, effectNote: 'Adjusts overlap proximity at shut angle' },
        { key: 'L2', label: 'Door Arm Radius L₂', min: 65, max: 105, step: 2, unit: 'mm', defaultValue: 82, effectNote: 'Lever arm attached to door' },
        { key: 'L4', label: 'Damper Arm L₄', min: 105, max: 150, step: 2, unit: 'mm', defaultValue: 128, effectNote: 'Swept radius at damper shaft' },
      ],
    },
    mcqs: [
      { id: 'dam-1', question: 'Which motion plane does Figure 1.15 analyze?', options: ['Horizontal plane viewed straight down from ceiling', 'Side vertical elevation', 'Isometric 3D spherical shell', 'Pure rectilinear slide'], correctIndex: 0, explanation: 'All door hinge and damper arm axes are parallel vertical pins viewed from above.' },
      { id: 'dam-2', question: 'In kinematic terminology, converting door angle θ₂ into a tuned damper angle curve θ₄(θ₂) is called:', options: ['Function generation', 'Path generation only', 'Geneva indexing', 'Type II singularity'], correctIndex: 0, explanation: 'Myszka Section 1.4 highlights the door damper as a classic function-generation four-bar.' },
      { id: 'dam-3', question: 'Why distinguish geometric ω₄/ω₂ from the optional viscous damping simulator?', options: ['Geometry dictates θ₄(θ₂) and dθ₄/dθ₂ purely from link lengths, whereas dynamic torque Jθ̈ + c k₄² θ̇ determines actual closing time vs t.', 'Dynamic damping alters fixed link length L₁.', 'Geometric mobility drops to 0 when damper oil is added.', 'Both are identical physical quantities.'], correctIndex: 0, explanation: 'Pure kinematics relates ratios of rates independently of torque/inertia; dynamics adds force-time response.' },
      { id: 'dam-4', question: 'What happens dynamically near latch if reflected damping scales as c_eff = c · (ω₄/ω₂)²?', options: ['A 2× surge in ω₄/ω₂ yields 4× stronger braking torque at the door hinge.', 'Damping decreases by half.', 'Door inertia doubles.', 'Spring torque drops to zero.'], correctIndex: 0, explanation: 'Power equality τ_door ω₂ = (c ω₄) ω₄ gives τ_door = c (ω₄/ω₂)² ω₂.' },
      { id: 'dam-5', question: 'If links 3 and 4 became 100% collinear (0° overlap) BEFORE the door reached shut (−90°), what occurs?', options: ['The door jams/locks at a boundary singularity unable to close further.', 'It accelerates instantaneously faster.', 'It becomes a 2-DOF chain.', 'Prismatic sliding starts.'], correctIndex: 0, explanation: 'Reaching exact collinearity θ₃ = θ₄ creates a toggle boundary lock blocking further door closure.' },
    ],
  },
  {
    id: 'hydraulic-front-loader',
    shortTitle: 'Hydraulic Front Loader',
    name: 'Hydraulic Front Loader Mechanism',
    referenceLabel: 'Ref: Figure 1.16 (9-Link Front Loader, pr. p. 14)',
    category: 'Heavy Earthmoving & Agricultural Machinery',
    jointTypesSummary: '9 Revolute (incl. 1 Ternary Pin) + 2 Prismatic',
    verifiedDof: 2,
    chainClassification: 'Multi-loop 9-link planar hybrid R–P mechanism with shared ternary pin (links 6–7–8)',
    realWorldApplication:
      'Tractor front-end loaders (e.g., compact utility/agricultural loaders) use two independent hydraulic spools to raise heavy loads overhead and curl or dump the front shovel.',
    workingPrinciple:
      'Lift cylinder (barrel 2 + rod 3) pivots the main boom (Link 4) on tractor chassis (Link 1). Riding directly on boom 4, tilt cylinder (barrel 5 + rod 6) drives rocker 7 through shared pin (6–7–8), transferring force via push link 8 to rotate shovel 9.',
    inputOutputRelation:
      'Two independent actuator strokes (boom cylinder s₁ and bucket cylinder s₂) decouple cleanly to prescribe boom elevation angle θ₄(s₁) and shovel curl angle θ₉(s₁, s₂).',
    dimensionsNote:
      'Illustrative engineering dimensions: boom length = 265 mm, O_boom=(0,125), O_lift=(8,42), s₁ ∈ [92, 156] mm, s₂ ∈ [54, 86] mm, rocker arm=44 mm, push strut=68 mm.',
    linksTable: [
      { linkNo: 1, name: 'Tractor Chassis Frame', role: 'Fixed Ground (boom pivot + lift base pivot)', illustrativeDim: 'O_boom=(0,125), O_lift=(8,42) mm' },
      { linkNo: 2, name: 'Lift Cylinder Barrel', role: 'Cylinder housing pinned to frame', illustrativeDim: 'Telescopes P(2,3) with rod 3' },
      { linkNo: 3, name: 'Lift Piston Rod', role: 'Drives boom underside lug', illustrativeDim: 'Total s₁ ∈ [92, 156] mm' },
      { linkNo: 4, name: 'Main Loader Boom', role: 'Multi-pin structural boom carrying upper loops', illustrativeDim: 'Length = 265 mm' },
      { linkNo: 5, name: 'Bucket Tilt Cylinder Barrel', role: 'Pinned to upper mid-boom lug R(4,5)', illustrativeDim: 'Base lug r = 148 mm on boom' },
      { linkNo: 6, name: 'Bucket Tilt Piston Rod', role: 'Slides in Link 5 (P) → shares ternary pin K₆₇₈', illustrativeDim: 'Total s₂ ∈ [54, 86] mm' },
      { linkNo: 7, name: 'Tilt Rocker Link', role: 'Pivots on boom R(4,7) → shares pin K₆₇₈', illustrativeDim: 'Arm = 44 mm' },
      { linkNo: 8, name: 'Bucket Push Strut / Coupler', role: 'Connects shared pin K₆₇₈ to shovel lug 9', illustrativeDim: 'Length = 68 mm' },
      { linkNo: 9, name: 'Front Shovel / Bucket', role: 'Pivots at boom tip R(4,9) & driven by Link 8', illustrativeDim: '76 mm cutting edge scoop' },
    ],
    mobility: {
      linksL: 9,
      revoluteJ: 9,
      prismaticJ: 2,
      j1Total: 11,
      higherPairsJ2: 0,
      rawMobility: 2,
      passiveOrRedundantDof: 0,
      effectiveMobility: 2,
      notes: [
        '7 ordinary binary R-pins: R(1,4), R(1,2), R(3,4), R(4,5), R(4,7), R(8,9), R(4,9).',
        '1 coincident ternary pin K₆₇₈ where rod 6, rocker 7, and coupler 8 meet (k = 3 links ⇒ k − 1 = 2 binary R-pairs!).',
        '2 Prismatic pairs: P(2,3) inside boom lift cylinder and P(5,6) inside bucket tilt cylinder.',
      ],
    },
    mobilityDerivationSteps: [
      'Count rigid bodies (remember each hydraulic cylinder = barrel + rod = 2 links): L = 9.',
      'Convert shared pin (links 6, 7, 8 meeting at K₆₇₈): j_eq = 3 − 1 = 2 R-pairs.',
      'Sum all lower pairs: J₁ = 7 (binary R) + 2 (ternary pin K₆₇₈) + 2 (prismatic cylinders) = 11 lower pairs (J₂ = 0).',
      'Apply planar Kutzbach: M = 3(9 − 1) − 2(11) = 24 − 22 = 2 DOF (controlled independently by s₁ and s₂).',
    ],
    predictAndVerify: {
      question:
        'At shared pin K₆₇₈ where links 6, 7, and 8 all connect via one single steel pin, how many 1-DOF revolute pairs must be entered into Kutzbach?',
      choices: [
        '2 equivalent R-pairs (because k = 3 links meeting at one pin yields k − 1 = 2)',
        '1 R-pair (because there is physically only one pin)',
        '3 R-pairs (one per link touching the pin)',
      ],
      correctChoiceIndex: 0,
      explanation:
        'One pin holds reference Link 7 while Links 6 and 8 rotate independently around it: j_eq = k − 1 = 2 binary revolute joints.',
    },
    guidedExperiment: {
      title: 'Manual 2-Cylinder Control vs. Automatic Dig-Lift-Dump Cycle',
      steps: [
        'Use Boom Cylinder s₁ and Bucket Cylinder s₂ sliders independently to observe decoupled elevation vs. scoop curl.',
        'Click "Auto Loading Cycle" to run the 5-stage sequence: Lower → Scoop → Lift → Dump → Return.',
        'Export CSV and inspect Boom Angle vs. Lift Cylinder Extension slope.',
      ],
      expectedObservation: 'Zero boom length or push-strut distortion occurs across the entire 2-DOF envelope (loop residual < 10⁻⁶ mm).',
    },
    numericalExercise: {
      problem:
        'If the operator hydraulically locks the bucket tilt valve (locking P(5,6) rigid so links 5 & 6 fuse into one single bar), recalculate tractor loader mobility M.',
      solutionSteps: [
        'Freezing P(5,6) merges link 5 & 6 into one link: L drops from 9 → 8.',
        'One prismatic pair vanishes: J₁ drops from 11 → 10.',
        'Recalculate Kutzbach: M = 3(8 − 1) − 2(10) = 21 − 20 = 1 DOF (boom lift only, fixed relative shovel angle).',
      ],
      finalAnswer: 'M = 1 DOF (locking one actuator cleanly removes exactly one degree of freedom).',
    },
    buildChallenge: {
      goal: 'Adjust boom cylinder length s₁ and bucket cylinder s₂ simultaneously inside the live workspace to curl and dump without hitting cylinder stroke stops.',
      params: [
        { key: 'liftExtMm', label: 'Boom Lift Cylinder Length s₁', min: 92, max: 156, step: 1, unit: 'mm', defaultValue: 122, effectNote: 'Controls main boom elevation θ₄' },
        { key: 'tiltExtMm', label: 'Bucket Tilt Cylinder Length s₂', min: 54, max: 86, step: 1, unit: 'mm', defaultValue: 70, effectNote: 'Curls or dumps shovel θ₉' },
      ],
    },
    mcqs: [
      { id: 'fl-1', question: 'Why does each hydraulic cylinder contribute 2 links to the loader kinematic chain?', options: ['The cylinder barrel and piston rod slide relative to each other (1 P-pair between 2 rigid bodies).', 'Hydraulic fluid counts as a rigid link.', 'Cylinder seals are ternary links.', 'Two pins attach each barrel.'], correctIndex: 0, explanation: 'Two rigid bodies executing relative translation form a P-pair, requiring both Link barrel and Link rod in L.' },
      { id: 'fl-2', question: 'How many degrees of freedom does the 9-link front loader possess when both cylinders are active?', options: ['2 DOF', '1 DOF', '3 DOF', '4 DOF'], correctIndex: 0, explanation: 'M = 3(9−1) − 2(9R + 2P) = 24 − 22 = 2 independent inputs (s₁, s₂).' },
      { id: 'fl-3', question: 'At pin K₆₇₈ connecting piston rod 6, rocker 7, and coupler 8, equivalent binary lower pairs equal:', options: ['2', '1', '3', '4'], correctIndex: 0, explanation: 'Ternary joint (k=3 links) contributes k − 1 = 2 binary R-pairs.' },
      { id: 'fl-4', question: 'Wait—when the tractor boom rises with Link 5–6 locked (constant s₂), why does the shovel pitch tilt slightly relative to the ground?', options: ['Because the shovel loop rides on Boom 4, θ₉ = θ₄ + θ₉/₄ unless s₂ compensates to hold level!', 'Prismatic joint P(5,6) slips automatically.', 'Kutzbach fails on tractors.', 'Ground frame moves upward.'], correctIndex: 0, explanation: 'With cylinder 2 locked, bucket rotates rigidly with Boom 4! Real loaders either add self-leveling linkage or slight tilt compensation.' },
      { id: 'fl-5', question: 'Adding a parallel self-leveling idler copy on the opposite boom side leaves planar operational DOF at:', options: ['2 DOF (redundant symmetric frame)', '4 DOF', '0 DOF locked', '1 DOF'], correctIndex: 0, explanation: 'Twin left/right hydraulic loader arms impose identical symmetric planar motions.' },
    ],
  },
  {
    id: 'sliding-arm-door',
    shortTitle: 'Sliding-Arm Door Track',
    name: 'Sliding-Arm Door Mechanism',
    referenceLabel: 'Ref: Figure 1.19 (RRRP Overhead Door Track, pr. p. 17)',
    category: 'Architectural Access & Closures',
    jointTypesSummary: '3 Revolute + 1 Prismatic (3R1P)',
    verifiedDof: 1,
    chainClassification: 'Single-loop inverted slider-crank (RRRP) four-bar inversion',
    realWorldApplication:
      'Concealed overhead door closers and racquetball-court/cabinet entry tracks where an arm pivoted on the door header drives a captive steel block sliding along a channel recessed inside the top door edge.',
    workingPrinciple:
      'As the hinged door (Link 4) swings about corner hinge O₄, connecting arm (Link 2) pivoted on wall (Link 1) at O₂ stays fixed in length L₂, forcing slider block (Link 3) to translate along distance s(θ₄) strictly along the rotating door channel.',
    inputOutputRelation:
      'Ray–circle closure yields s(θ₄) = d₁ cos θ₄ + √(L₂² − d₁² sin² θ₄), keeping slider A strictly collinear on the moving door track.',
    dimensionsNote:
      'Illustrative engineering dimensions: wall pivot span d₁ = 120 mm, connecting arm L₂ = 165 mm, door leaf track length = 310 mm.',
    linksTable: [
      { linkNo: 1, name: 'Fixed Corridor Wall / Header', role: 'Ground Link (door hinge O₄ & arm pivot O₂)', illustrativeDim: 'Span d₁ = 120 mm' },
      { linkNo: 2, name: 'Connecting Arm', role: 'Pivots on wall O₂ to slider pin A', illustrativeDim: 'L₂ = 165 mm' },
      { linkNo: 3, name: 'Captive Steel Slider Block', role: 'Pivots on Link 2 (R) & slides along Link 4 (P)', illustrativeDim: 'Compact guide shoe riding in channel' },
      { linkNo: 4, name: 'Hinged Entry Door', role: 'Rotates about wall hinge O₄; carries sliding track', illustrativeDim: 'Door leaf = 310 mm' },
    ],
    mobility: {
      linksL: 4,
      revoluteJ: 3,
      prismaticJ: 1,
      j1Total: 4,
      higherPairsJ2: 0,
      rawMobility: 1,
      passiveOrRedundantDof: 0,
      effectiveMobility: 1,
      notes: ['Inverted slider-crank chain: 3 R-pins (1–4 hinge, 1–2 wall arm, 2–3 slider pin) + 1 P-pair (slider 3 inside door track 4).'],
    },
    mobilityDerivationSteps: [
      'Identify 4 links: Wall frame (1), Arm (2), Sliding block (3), Hinged door (4) ⇒ L = 4.',
      'Identify 1-DOF joints: 3 Revolute pins (1–4, 1–2, 2–3) + 1 Prismatic track (3–4) ⇒ J₁ = 4, J₂ = 0.',
      'Planar Kutzbach: M = 3(4 − 1) − 2(4) = 9 − 8 = 1 DOF.',
    ],
    predictAndVerify: {
      question:
        'Given d₁ = 120 mm (O₄ to O₂ along wall) and arm L₂ = 165 mm, as the door swings from closed (θ_open = 0°) wide open to 90°, how does slider distance s from hinge O₄ move?',
      choices: [
        'Slider retracts monotonically inward toward the hinge from s = 285 mm (shut) down to s = 113.2 mm (90° open).',
        'Slider stays frozen at s = 165 mm regardless of door angle.',
        'Slider shoots outward past 350 mm when opened to 90°.',
      ],
      correctChoiceIndex: 0,
      explanation:
        'When shut (θ=0°), arm extends inline with wall giving s = d₁ + L₂ = 285 mm; at 90° orthogonal open, right triangle O₄O₂A gives s = √(165² − 120²) = 113.2 mm.',
    },
    guidedExperiment: {
      title: 'Inspect Exact Slider Track Alignment & Constraint Residual',
      steps: [
        'Open Combined View to confirm the slider shoe stays centered inside the door’s top track groove across 0°–105°.',
        'Inspect Slider Displacement s(θ_open) & Sliding Speed ds/dt curves vs. door opening angle.',
      ],
      expectedObservation: 'Perpendicular off-track residual stays strictly 0.0000 mm across the entire 105° sweep.',
    },
    numericalExercise: {
      problem:
        'Calculate exact slider distance s from hinge O₄ at door opening θ_open = 60° (with d₁ = 120 mm, L₂ = 165 mm).',
      solutionSteps: [
        'Apply track quadratic solution: s = d₁ cos 60° + √(L₂² − (d₁ sin 60°)²).',
        'Substitute: d₁ cos 60° = 120(0.5) = 60.0 mm; d₁ sin 60° = 103.923 mm.',
        's = 60.0 + √(165² − 103.923²) = 60.0 + √(27225 − 10800) = 60.0 + 128.16 = 188.16 mm.',
      ],
      finalAnswer: 's(60°) = 188.16 mm from hinge O₄ along the rotating door channel.',
    },
    buildChallenge: {
      goal: 'Explore minimum arm length L₂ relative to wall spacing d₁ — watch what happens geometrically if L₂ ≤ d₁!',
      params: [
        { key: 'wallSpanD1', label: 'Wall Pivot Span d₁', min: 80, max: 160, step: 2, unit: 'mm', defaultValue: 120, effectNote: 'Distance between door hinge & wall arm anchor' },
        { key: 'armLengthL2', label: 'Connecting Arm L₂', min: 110, max: 210, step: 2, unit: 'mm', defaultValue: 165, effectNote: 'If L₂ < d₁, 90° open angle fails circle-ray intersection!' },
      ],
    },
    mcqs: [
      { id: 'sad-1', question: 'Why is Figure 1.19 classified as an RRRP mechanism instead of a standard 4R four-bar?', options: ['Pin 3–4 is replaced by a sliding steel block inside a straight door channel (1 P-pair).', 'The door rotates in 3D spherical space.', 'There are 5 rigid links.', 'The wall moves horizontally.'], correctIndex: 0, explanation: 'Links 3 and 4 execute pure relative translation along the door track (Prismatic joint).' },
      { id: 'sad-2', question: 'At what condition does the sliding-arm door fail to open past θ_open = 90°?', options: ['When connecting arm L₂ ≤ wall span d₁ (cannot bridge orthogonal triangle side).', 'Whenever L₂ > d₁.', 'Only when door length > 300 mm.', 'Never fails.'], correctIndex: 0, explanation: 'At θ_open = 90°, distance from wall anchor O₂ to the door line equals d₁; thus L₂ must exceed d₁.' },
      { id: 'sad-3', question: 'Does slider block 3 rotate relative to fixed wall frame 1 as the door swings?', options: ['Yes—Link 3 shares the same orientation θ₄ as rotating Door 4.', 'No, Link 3 remains strictly horizontal.', 'Only Link 2 rotates.', 'Rotation only occurs in 3D.'], correctIndex: 0, explanation: 'Because P(3,4) locks relative rotation between 3 and 4, both share angular velocity ω₄.' },
      { id: 'sad-4', question: 'How many total links and lower pairs give M = 1 for the Sliding-Arm Door?', options: ['L = 4, J₁ = 4 (3R + 1P), J₂ = 0', 'L = 5, J₁ = 5, J₂ = 0', 'L = 4, J₁ = 3, J₂ = 1', 'L = 3, J₁ = 3, J₂ = 0'], correctIndex: 0, explanation: 'Wall (1), Arm (2), Slider (3), Door (4) joined by 3 pins and 1 channel guide.' },
      { id: 'sad-5', question: 'What engineering advantage does this recessed sliding-track design have over protruding Figure 1.15 arms?', options: ['Compact hidden flush mount overhead without exposed folding arms projecting into the hallway.', 'Zero sliding friction.', '2 independent DOFs.', 'Requires no door hinge.'], correctIndex: 0, explanation: 'Concealed slide rails keep hardware sleek inside door headers with controlled architectural clearance.' },
    ],
  },
  {
    id: 'elliptical-machine',
    shortTitle: 'Elliptical Trainer (EFX)',
    name: 'Elliptical Exercise Machine (Precor EFX-Type)',
    referenceLabel: 'Ref: Figure 1.21 (Precor EFX 576i, pr. p. 19)',
    category: 'Biomechanics & Fitness Equipment',
    jointTypesSummary: '6 Revolute + 1 Higher-Pair Roller Contact',
    verifiedDof: 1,
    chainClassification: 'Six-link closed multi-loop mechanism with higher-pair rolling ramp contact',
    realWorldApplication:
      'Commercial elliptical cross-trainers convert circular pedaling of an inertial flywheel crank into an ergonomic low-impact oval foot path synced directly with dual oscillating upper-body handlebars.',
    workingPrinciple:
      'Rear flywheel crank (Link 2) drives rear of foot-support bar (Link 3), while front roller wheel (Link 4) rides along inclined ramp track (Link 1). Connecting rod (Link 5) transfers footbar motion up to handlebars (Link 6). Changing ramp angle β tilts the elliptical foot oval to target calves vs. glutes!',
    inputOutputRelation:
      'One full 360° rotation of crank Link 2 traces one closed oval foot trajectory whose major-axis tilt tracks ramp angle β, while handlebar Link 6 oscillates counter-phase.',
    dimensionsNote:
      'Illustrative engineering dimensions: r₂ = 62 mm, footbar L₃ = 275 mm, roller R_w = 18 mm, ramp slope β = 16° (6°–26° adjustable), connecting link L₅ = 200 mm, handle O₆=(390,290) mm.',
    linksTable: [
      { linkNo: 1, name: 'Chassis Frame & Inclined Ramp Rail', role: 'Fixed Ground (crank hub O₂, inclined guide track, upper pivot O₆)', illustrativeDim: 'Inclination β ∈ [6°, 26°]' },
      { linkNo: 2, name: 'Rear Flywheel Crank', role: 'Input Rotating Crank (O₂–A, 360° continuous)', illustrativeDim: 'r₂ = 62 mm' },
      { linkNo: 3, name: 'Foot-Support Stride Bar + Pad', role: 'Coupler carrying rider footpad between A & roller B', illustrativeDim: 'L₃ = 275 mm' },
      { linkNo: 4, name: 'Front Guide Roller Wheel', role: 'Pinned to Link 3 (R) & contacts ramp 1 (Higher Pair)', illustrativeDim: 'Radius R_w = 18 mm' },
      { linkNo: 5, name: 'Handlebar Connecting Link', role: 'Transmits footbar push C to lower handle pin D', illustrativeDim: 'L₅ = 200 mm' },
      { linkNo: 6, name: 'Oscillating Upper Handlebar', role: 'Pivots on frame O₆ for synchronized upper-body stroke', illustrativeDim: 'Lower arm 315 mm, upper grip 145 mm' },
    ],
    mobility: {
      linksL: 6,
      revoluteJ: 6,
      prismaticJ: 0,
      j1Total: 6,
      higherPairsJ2: 1,
      rawMobility: 2,
      passiveOrRedundantDof: 1,
      effectiveMobility: 1,
      notes: [
        '6 Revolute pins: R(1,2), R(2,3), R(3,4 roller pin), R(3,5), R(5,6), R(1,6).',
        'Higher-Pair Contact H(1,4): Rolling/sliding contact allows tangential roll + slip (1 normal constraint ⇒ J₂ = 1) ⇒ M_raw = 3(5) − 2(6) − 1 = 2 DOF.',
        'Accounting for Passive Roller Spin (or enforcing Pure No-Slip Rolling where H(1,4) acts as J₁ = 1): subtracting F_r = 1 idle roller spin leaves M_eff = 2 − 1 = 1 functional DOF!',
      ],
    },
    mobilityDerivationSteps: [
      'Links L = 6: Frame (1), Crank (2), Foot-bar (3), Roller wheel (4), Connecting bar (5), Handlebar (6).',
      'Model A (Higher-Pair Contact allowing roll+slip): 6 R-pins (J₁ = 6) + 1 roller-ramp contact (J₂ = 1) ⇒ M_raw = 3(6−1) − 2(6) − 1 = 2; subtracting passive roller spin F_r = 1 yields M_eff = 1 DOF.',
      'Model B (Pure No-Slip Rolling Constraint): No-slip removes 2 DOFs at contact (treated in J₁ ⇒ J₁ = 7, J₂ = 0) ⇒ M = 3(5) − 2(7) = 1 DOF directly with roller spin ω₄ = −v_track / R_w!',
    ],
    predictAndVerify: {
      question:
        'Look at the roller wheel (Link 4) pinned to Link 3 and rolling along ramp 1. Why does naive higher-pair Kutzbach give M = 2, even though pedaling crank 2 uniquely controls the entire footpad path?',
      choices: [
        'Because roller 4 has 1 passive/idle axial rotation DOF (or deterministic no-slip spin) that does not change where footpad 3 moves.',
        'Because Link 6 has a prismatic joint.',
        'Because Link 2 cannot turn 360°.',
        'Because L = 7 links instead of 6.',
      ],
      correctChoiceIndex: 0,
      explanation:
        'Just like a cam-follower roller (Unit I Worked Ex. #1), roller spin F_r = 1 only reduces rolling friction without altering linkage kinematics!',
    },
    guidedExperiment: {
      title: 'Inclined Guide Angle & Elliptical Foot Trajectory Morphing',
      steps: [
        'Run continuous pedaling at β = 16° ramp slope and inspect the closed elliptical foot trajectory and Foot Speed / Acceleration graphs.',
        'Increase ramp inclination β toward 24° while running to see how uphill stride oval tilt & peak foot elevation rise cleanly.',
      ],
      expectedObservation: 'Roller normal distance to ramp remains constant at R_w = 18.00 mm throughout every 360° revolution.',
    },
    numericalExercise: {
      problem:
        'When crank r₂ = 62 mm turns at ω₂ = 5.0 rad/s and the front roller moves transiently along the ramp at v_track = 270 mm/s, compute pure no-slip roller angular velocity ω₄ (R_w = 18 mm).',
      solutionSteps: [
        'Pure rolling without slip at ramp contact gives v_center = ω₄ · R_w.',
        'Divide tangential speed by roller radius: |ω₄| = 270 / 18 = 15.0 rad/s (≈ 143 RPM roller spin!).',
      ],
      finalAnswer: '|ω₄| = 15.0 rad/s under pure no-slip rolling contact.',
    },
    buildChallenge: {
      goal: 'Adjust guide slope β and crank radius r₂ — find out how steep β or how large r₂ can go before Footbar 3 / Handlebar 6 fails loop closure!',
      params: [
        { key: 'rampSlopeDeg', label: 'Guide Ramp Inclination β', min: 4, max: 32, step: 1, unit: 'deg', defaultValue: 16, effectNote: 'Tilts foot stride ellipse angle' },
        { key: 'crankRadiusR2', label: 'Flywheel Crank Radius r₂', min: 35, max: 85, step: 2, unit: 'mm', defaultValue: 62, effectNote: 'Controls vertical & horizontal ellipse height' },
        { key: 'omega2RadS', label: 'Pedal Cadence ω₂', min: 1.5, max: 9.0, step: 0.5, unit: 'rad/s', defaultValue: 4.5, effectNote: 'Scales foot velocity & acceleration' },
      ],
    },
    mcqs: [
      { id: 'efx-1', question: 'What type of kinematic contact exists between roller wheel 4 and inclined track 1 (assuming general roll+slip)?', options: ['Higher pair (line contact, J₂ = 1)', 'Prismatic flat slider', 'Spherical ball joint', 'Helical screw pair'], correctIndex: 0, explanation: 'Cylindrical roller against flat track touches along a line of contact (2-DOF roll+slip higher pair).' },
      { id: 'efx-2', question: 'What mechanical effect does increasing guide slope β from 10° to 24° produce on the elliptical pedal trajectory?', options: ['Tilts the ellipse uphill, raising vertical climb elevation per stride.', 'Turns the ellipse into a circle.', 'Locks crank 2 at dead centre.', 'Stops handlebar 6 oscillation.'], correctIndex: 0, explanation: 'Front end of bar 3 tracks uphill along β, orienting the entire closed foot oval uphill.' },
      { id: 'efx-3', question: 'Why is the flywheel crank (Link 2) intentionally massive on real elliptical machines?', options: ['Rotational inertia smoothly carries links across velocity extrema with steady pedal feel.', 'To add 1 extra DOF.', 'To convert 4R to 3R1P.', 'To eliminate roller contact.'], correctIndex: 0, explanation: 'Myszka Ch. 1 explicitly notes flywheel inertia smooths irregular angular velocity variations.' },
      { id: 'efx-4', question: 'Accounting for 6 R-pins and 1 pure no-slip roller constraint (7 total J₁ equivalents) across 6 links yields:', options: ['M = 1 DOF', 'M = 2 DOF', 'M = 0 Structure', 'M = 3 DOF'], correctIndex: 0, explanation: 'M = 3(6 − 1) − 2(7) = 15 − 14 = 1 functional degree of freedom.' },
      { id: 'efx-5', question: 'Which link carries the handlebars gripped by the user’s hands?', options: ['Link 6 pivoting around upper frame O₆', 'Link 2 flywheel', 'Roller wheel 4', 'Connecting link 5'], correctIndex: 0, explanation: 'Fig. 1.21 shows oscillating Link 6 extending past upper pivot O₆ into upper grips.' },
    ],
  },
  {
    id: 'adaptive-motion-trainer',
    shortTitle: 'Adaptive Motion Trainer',
    name: 'Adaptive Motion Trainer (Precor AMT-Type)',
    referenceLabel: 'Ref: Figure 1.23 (7-Link Dual-DOF Precor AMT 100i, pr. p. 21)',
    category: 'Adaptive Biomechanics & Robotics-Inspired Fitness',
    jointTypesSummary: '8 Revolute (incl. Coincident Ternary Ground Pin 1–4–7)',
    verifiedDof: 2,
    chainClassification: 'Multi-loop 7-link, 2-DOF planar R-pin mechanism with shared ground pivot',
    realWorldApplication:
      'Unlike fixed-track ellipticals, the Precor AMT lets the athlete dynamically switch mid-workout from vertical stair-stepping to walking to long-stride running without pressing buttons or stopping.',
    workingPrinciple:
      'Left 4-bar crank-rocker (1–2–3–4) regulates vertical step height through rocker beam 4, while long stride pendulum (Link 7) pivots INDEPENDENTLY around the SAME upper ground pin O₄ (coincident ternary pin joining links 1, 4, and 7!). Foot-support bar 6 bridges hanging rod 5 and pendulum 7 via exact 2-DOF closure.',
    inputOutputRelation:
      'Genuine 2-DOF machine: Input 1 (crank θ₂) controls step elevation loop; Independent Input 2 (pendulum stride θ₇) adjusts forward-aft stride length dynamically (0° stepping → ±12° walking → ±24° running)!',
    dimensionsNote:
      'Illustrative engineering dimensions: O₂=(0,0), shared upper pivot O₄=(95,290), L₂=42, L₃=250, L₄L=105, L₄R=125, pendulum L₇=295, hanging rod L₅=255, footbar L₆=185 mm.',
    linksTable: [
      { linkNo: 1, name: 'Main Machine Frame', role: 'Fixed Ground (lower hub O₂ + upper shared shaft O₄)', illustrativeDim: 'O₂=(0,0), O₄=(95,290) mm' },
      { linkNo: 2, name: 'Rotary Flywheel Crank', role: 'Input 1 vertical step cycle crank (O₂–A)', illustrativeDim: 'L₂ = 42 mm' },
      { linkNo: 3, name: 'Primary Connecting Link', role: 'Drives left end of upper rocker 4 (A–C)', illustrativeDim: 'L₃ = 250 mm' },
      { linkNo: 4, name: 'Upper Oscillating Rocker Beam', role: 'Pivots on O₄ independently of Link 7 (C–O₄–D)', illustrativeDim: 'L₄L = 105 mm, L₄R = 125 mm' },
      { linkNo: 5, name: 'Right Hanging Support Strut', role: 'Couples rocker right tip D to rear footbar F', illustrativeDim: 'L₅ = 255 mm' },
      { linkNo: 6, name: 'Foot-Support Bar + Footpad', role: 'Floating coupler spanning F to pendulum tip E', illustrativeDim: 'L₆ = 185 mm' },
      { linkNo: 7, name: 'Stride Pendulum Arm', role: 'Input 2 (Independent 2nd DOF θ₇) sharing ground pin O₄ with 4!', illustrativeDim: 'L₇ = 295 mm' },
    ],
    mobility: {
      linksL: 7,
      revoluteJ: 8,
      prismaticJ: 0,
      j1Total: 8,
      higherPairsJ2: 0,
      rawMobility: 2,
      passiveOrRedundantDof: 0,
      effectiveMobility: 2,
      notes: [
        '6 ordinary binary R-pins: R(1,2), R(2,3), R(3,4), R(4,5), R(5,6), R(6,7).',
        '1 coincident ternary ground pin at O₄ joining Frame 1, Rocker 4, AND Pendulum 7 (k = 3 links meeting ⇒ k − 1 = 2 independent R-pairs R(1,4) & R(1,7)!).',
        'NEVER force a 1-DOF assumption onto this 2-DOF linkage: θ₂ and θ₇ act as two genuinely independent coordinates!',
      ],
    },
    mobilityDerivationSteps: [
      'Identify all links from Figure 1.23 skeleton: L = 7 (1 Frame, 2 Crank, 3 Left rod, 4 Top rocker, 5 Right rod, 6 Footbar, 7 Pendulum).',
      'Inspect shared upper ground axis O₄: Frame (1), Rocker (4), and Pendulum (7) all meet on one axis ⇒ coincident ternary pin contributes j_eq = 3 − 1 = 2 R-pairs.',
      'Add the 6 remaining binary R-pins ⇒ Total J₁ = 6 + 2 = 8 lower pairs (J₂ = 0).',
      'Apply planar Kutzbach: M = 3(7 − 1) − 2(8) = 18 − 16 = 2 DOF!',
    ],
    predictAndVerify: {
      question:
        'At upper ground pivot O₄, Link 4 and Link 7 rotate freely around the same fixed frame pin. Before simulating, predict how many independent inputs (DOF) the 7-link Precor AMT has:',
      choices: [
        '2 DOF — vertical step crank θ₂ AND horizontal stride swing θ₇ move independently (enabling stepping, walking, or running).',
        '1 DOF — flywheel crank completely dictates stride length.',
        '0 DOF — 7 links lock rigidly into a truss.',
      ],
      correctChoiceIndex: 0,
      explanation:
        'M = 3(7−1) − 2(8) = 2 DOF! That second degree of freedom is precisely why the athlete can step vertically, walk smoothly, or sprint with zero mechanical clutch switches.',
    },
    guidedExperiment: {
      title: 'Compare Stepping, Walking & Running 2-DOF Trajectories',
      steps: [
        'Select "Stepping Mode" (Δθ₇ = 0°) and watch Link 7 stay nearly fixed while footpad moves vertically up-down.',
        'Switch to "Walking Mode" (±12° stride oscillation) and then "Running Mode" (±24° stride) — overlay all three trajectories on the Foot Path chart!',
        'Unlock Manual 2-DOF Sliders and drag Pendulum Stride θ₇ independently while θ₂ stays frozen to see pure horizontal reach freedom.',
      ],
      expectedObservation: 'Horizontal foot stride width scales directly with independent DOF θ₇ amplitude (>3× wider in Running vs Stepping).',
    },
    numericalExercise: {
      problem:
        'If a trainer manufacturer bolted a mechanical stop pinning Link 7 rigidly to ground frame 1 (fixing θ₇ = −105° permanently), verify resulting mobility M and identify the remaining mechanism.',
      solutionSteps: [
        'Fusing Link 7 rigidly into Ground Link 1 removes 1 moving link (L: 7 → 6) and eliminates joint R(1,7) (J₁: 8 → 7).',
        'Kutzbach check: M = 3(6 − 1) − 2(7) = 15 − 14 = 1 DOF.',
        'Remaining chain behaves strictly as a fixed-path 6-bar Watt/Stephenson stepping elliptical.',
      ],
      finalAnswer: 'M drops from 2 DOF to 1 DOF (stair-stepper only; adaptive stride length lost).',
    },
    buildChallenge: {
      goal: 'Explore the 2-DOF workspace manually: tune vertical crank θ₂ and independent stride pendulum angle θ₇ directly without breaking right-loop closure.',
      params: [
        { key: 'theta2Deg', label: 'Input 1: Crank Angle θ₂ (Step Cycle)', min: 0, max: 359, step: 1, unit: 'deg', defaultValue: 45, effectNote: 'Drives left 4-bar crank-rocker vertical height' },
        { key: 'theta7Deg', label: 'Input 2: Independent Stride Angle θ₇', min: -129, max: -81, step: 1, unit: 'deg', defaultValue: -105, effectNote: 'Independent horizontal pendulum DOF!' },
      ],
    },
    mcqs: [
      { id: 'amt-1', question: 'What kinematic role does upper ground pivot O₄ play in Figure 1.23?', options: ['A coincident ternary pin joining Frame 1, Rocker 4, and Pendulum 7 (j_eq = 2 R-pairs).', 'A prismatic sliding block.', 'A higher-pair gear mesh.', 'A binary pin between only Links 1 and 4.'], correctIndex: 0, explanation: 'Both Link 4 and Link 7 pivot independently on the same upper fixed bearing axis O₄ on Link 1.' },
      { id: 'amt-2', question: 'What is the true verified mobility M of the Precor AMT 100i mechanism?', options: ['2 DOF', '1 DOF', '3 DOF', '0 DOF'], correctIndex: 0, explanation: 'M = 3(7 − 1) − 2(8) = 18 − 16 = 2 DOF.' },
      { id: 'amt-3', question: 'How does the AMT switch smoothly from vertical stepping to long-stride running?', options: ['By varying amplitude of its 2nd independent degree of freedom (stride pendulum θ₇) relative to crank θ₂.', 'By swapping flywheel gears automatically.', 'By loosening higher-pair ramp bolts.', 'By changing ground distance O₂O₄.'], correctIndex: 0, explanation: 'Zero physical reconfiguration is needed—2 independent DOFs directly trace any closed vertical/oval stride trajectory.' },
      { id: 'amt-4', question: 'In AMT Loop 1 (Links 1–2–3–4), which links execute constrained 4-bar motion whenever θ₂ turns?', options: ['Crank 2 drives connecting rod 3 to oscillate upper beam 4 regardless of stride angle θ₇.', 'Only Link 6 moves.', 'Pendulum 7 stops Link 4.', 'Link 5 drives crank 2 backward.'], correctIndex: 0, explanation: 'Loop 1 (1–2–3–4) forms a self-contained 1-DOF crank-rocker sub-chain driving beam 4.' },
      { id: 'amt-5', question: 'Why is forcing a single 1-DOF parametric curve without allowing independent θ₇ control misleading for AMT?', options: ['It conceals the defining 2-DOF mobility that separates AMT from fixed-ellipse EFX machines.', 'It makes Kutzbach equal 0.', 'Link 3 becomes a spring.', 'Pendulum 7 has no revolute joint.'], correctIndex: 0, explanation: 'Prompt & textbook emphasize verifying true M = 2 so students understand both independent coordinates.' },
    ],
  },
];
