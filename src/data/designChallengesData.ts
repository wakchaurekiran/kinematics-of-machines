export interface TinkerersProject {
  id: string;
  number: number;
  title: string;
  mappedUnits: string;
  problemStatement: string;
  functionalRequirements: string[];
  designConstraints: string[];
  kinematicCalculations: string[];
  cadAndFabrication: {
    cadTool: string;
    process: 'FDM 3D Printing' | 'Laser Cutting (Acrylic/MDF)' | 'Hybrid 3D Print + Laser Cut + Fasteners';
    electronicsOptional: string;
  };
  testingAndValidation: string;
  rubricSummary: { criterion: string; marks: number }[];
}

export const DESIGN_CHALLENGES_10: TinkerersProject[] = [
  {
    id: 'dc-01',
    number: 1,
    title: 'Parallel-Jaw Four-Bar Robotic Gripper',
    mappedUnits: 'Units I & III (CO1, CO3)',
    problemStatement: 'Design and fabricate a single-actuator parallel-jaw gripper capable of lifting 500 g prismatic workpieces cleanly without slipping.',
    functionalRequirements: [
      'Maintain parallel jaw faces (<= 1 deg tilt) across 15–55 mm object widths.',
      'Hold >= 5 N clamping grip via SG90/MG996R servo or toggle latch.',
    ],
    designConstraints: [
      'Footprint <= 160 × 120 mm, mass <= 220 g.',
      'Minimum transmission angle gamma >= 40 deg across full grip stroke.',
    ],
    kinematicCalculations: [
      'Verify Grübler planar mobility M = 1 per driven side parallelogram.',
      'Calculate servo torque to gripping force amplification using instantaneous velocity ratio.',
    ],
    cadAndFabrication: {
      cadTool: 'SOLIDWORKS / FreeCAD Part & Mate Motion Study',
      process: 'Laser Cutting (Acrylic/MDF)',
      electronicsOptional: 'Arduino Uno + MG996R servo + force-sensitive resistor (FSR) jaw feedback.',
    },
    testingAndValidation: 'Compare experimental jaw gap vs. servo angle curve against Four-Bar Sim output (< 3% deviation).',
    rubricSummary: [
      { criterion: 'Kinematic Synthesis & Grashof Verification', marks: 5 },
      { criterion: 'CAD Assembly & Interference Check', marks: 5 },
      { criterion: 'Physical Prototype Accuracy & Finish', marks: 5 },
      { criterion: 'Experimental Validation & Report', marks: 5 },
    ],
  },
  {
    id: 'dc-02',
    number: 2,
    title: 'Desktop Crank-and-Slotted-Lever Quick-Return Demonstrator',
    mappedUnits: 'Units I, II & III (CO1, CO2, CO3)',
    problemStatement: 'Construct an adjustable quick-return shaping demonstrator displaying unequal cutting vs. return sweep times.',
    functionalRequirements: [
      'Achieve time ratio Q between 1.40 and 1.80.',
      'Deliver smooth 100 mm reciprocating toolhead stroke along linear guide.',
    ],
    designConstraints: [
      'No binding at extreme positions; slot clearance 0.25 mm.',
      'Acrylic base frame mounted on rubber feet.',
    ],
    kinematicCalculations: [
      'Synthesize center distance d and crank radius r via cos(beta/2) = r / d where beta = 360/(Q+1).',
      'Check maximum Coriolis acceleration along slotted lever using Unit II Coriolis Solver.',
    ],
    cadAndFabrication: {
      cadTool: 'SOLIDWORKS Motion / MotionGen export',
      process: 'Hybrid 3D Print + Laser Cut + Fasteners',
      electronicsOptional: '12V 30 rpm geared DC motor + two optical limit switches timing forward/return ratio.',
    },
    testingAndValidation: 'Measure actual cutting-to-return stopwatch/sensor time ratio Q_exp vs. theoretical Q (< 2.5% error).',
    rubricSummary: [
      { criterion: 'Time Ratio Q & Coriolis Analysis', marks: 5 },
      { criterion: 'CAD & Slot Clearance Design', marks: 5 },
      { criterion: 'Smooth Mechanical Operation', marks: 5 },
      { criterion: 'Measured vs. Analytical Time Ratio Report', marks: 5 },
    ],
  },
  {
    id: 'dc-03',
    number: 3,
    title: 'Automated Bottle-Filling Cam Nozzle Station',
    mappedUnits: 'Units IV & I (CO4, CO1)',
    problemStatement: 'Build a working miniature single-nozzle filling station using a Cycloidal disk cam synchronized with container indexing.',
    functionalRequirements: [
      'Vertical stroke h = 40 mm with Cycloidal rise/return and >= 110 deg high dwell.',
      'Maximum pressure angle phi <= 28 deg without cusping/undercutting.',
    ],
    designConstraints: [
      'Roller follower diameter 16 mm (608Z skate bearing); base radius R_b >= 45 mm.',
      'Spring closure strong enough to prevent jump up to 90 rpm.',
    ],
    kinematicCalculations: [
      'Export analytical cam (R_x, R_y) table via KineLab CamProfileSim.',
      'Verify rho_pitch > R_r everywhere using CamUndercuttingSim.',
    ],
    cadAndFabrication: {
      cadTool: 'Curve-driven extrude in SOLIDWORKS / FreeCAD from CSV',
      process: 'Hybrid 3D Print + Laser Cut + Fasteners',
      electronicsOptional: 'IR bottle proximity sensor + stepper/DC camshaft drive + relay solenoid valve.',
    },
    testingAndValidation: 'Log lift vs. cam angle with dial gauge / ultrasonic sensor and verify zero edge chatter across dwell transitions.',
    rubricSummary: [
      { criterion: 'SVAJ Program & Pressure Angle Audit', marks: 5 },
      { criterion: 'CSV-to-CAD Cam Contour Fidelity', marks: 5 },
      { criterion: 'Smooth Non-Jamming Follower Tracking', marks: 5 },
      { criterion: 'Production Capacity & Synchronization Log', marks: 5 },
    ],
  },
  {
    id: 'dc-04',
    number: 4,
    title: 'Coaxial Epicyclic Planetary Gearbox Cutaway Model',
    mappedUnits: 'Unit V (CO5)',
    problemStatement: 'Fabricate an open-face planetary reduction demonstrator permitting manual braking of Ring, Sun, or Carrier to showcase multiple ratios.',
    functionalRequirements: [
      'Ring-fixed Sun-input ratio between 4:1 and 5:1 with 3 balanced planets.',
      'Interlocking pin stops to lock either Ring or Carrier independently.',
    ],
    designConstraints: [
      'Metric module m >= 2.5 mm for FDM PLA printing; Z_S >= 18 to avoid interference.',
      'Satisfy Z_R = Z_S + 2 Z_P and (Z_S + Z_R)/3 integer spacing.',
    ],
    kinematicCalculations: [
      'Verify Willis tabular ratios for all 3 fixed-member configurations in PlanetaryGearTrainSim.',
      'Verify tooth clearance/backlash 0.25–0.35 mm for smooth PLA print meshing.',
    ],
    cadAndFabrication: {
      cadTool: 'SOLIDWORKS Involute Tool / FreeCAD Gear Workbench',
      process: 'FDM 3D Printing',
      electronicsOptional: 'Optional optical encoder displaying input-to-output RPM live on OLED.',
    },
    testingAndValidation: 'Count turns of input handle per 1 output turn across all 3 braked modes vs. Willis tabular math.',
    rubricSummary: [
      { criterion: 'Assembly/Spacing Math & Interference Check', marks: 5 },
      { criterion: 'Printable Tooth Backlash Design', marks: 5 },
      { criterion: 'Cutaway Visibility & Smooth Mesh', marks: 5 },
      { criterion: 'Tabular Verification & Presentation', marks: 5 },
    ],
  },
  {
    id: 'dc-05',
    number: 5,
    title: 'Precision Pantograph Drawing & Engraving Machine',
    mappedUnits: 'Unit I & II (CO1, CO2)',
    problemStatement: 'Develop a low-friction hinged parallelogram pantograph capable of enlarging hand-traced contours cleanly by exact 2.0× or 2.5× ratios.',
    functionalRequirements: [
      'Scaling ratio selectable at 2.0× and 2.5× via secondary pin holes.',
      'Spring-loaded pen holder keeping tip flush across A4 paper.',
    ],
    designConstraints: [
      'Link stiffness high enough to hold radial scaling error <= 1.5 mm.',
      'O–P–Q strictly collinear within 0.5 mm.',
    ],
    kinematicCalculations: [
      'Check triangle similarity & verify PantographSim scaling factor and zero twist across workspace.',
    ],
    cadAndFabrication: {
      cadTool: 'SOLIDWORKS Sketch / 2D DXF Laser Profile',
      process: 'Laser Cutting (Acrylic/MDF)',
      electronicsOptional: 'Purely mechanical (optional micro-rotary Dremel engraver head).',
    },
    testingAndValidation: 'Trace a 40 mm reference square and measure reproduced 80 mm / 100 mm square corner orthogonality & dimensional accuracy.',
    rubricSummary: [
      { criterion: 'Collinearity & Scaling Proof', marks: 5 },
      { criterion: 'Zero-Slop Shoulder Bolt Pivot Design', marks: 5 },
      { criterion: 'Trace Quality on Paper', marks: 5 },
      { criterion: 'Geometric Scaling Error Report', marks: 5 },
    ],
  },
  {
    id: 'dc-06',
    number: 6,
    title: 'Bio-Inspired Theo Jansen / Klann Mechanical Walking Robot',
    mappedUnits: 'Units I, II & III (CO1, CO2, CO3)',
    problemStatement: 'Design an ambulatory walking chassis using single-DOF leg linkages generating a flat ground-stance coupler curve.',
    functionalRequirements: [
      '4 or 6 legs coupled 180° out of phase along twin synchronized cranks.',
      'Ground foot clearance >= 15 mm during return swing phase.',
    ],
    designConstraints: [
      'Chassis walks stably forward across smooth tile and carpet at >= 0.15 m/s.',
      'All leg chains satisfy Grashof crank-rocker continuous rotation.',
    ],
    kinematicCalculations: [
      'Plot single-leg foot coupler trajectory in PathGenerationSim / PMKS+ to verify flat stance stride fraction.',
    ],
    cadAndFabrication: {
      cadTool: 'MotionGen -> DXF Laser Cut Acrylic Legs',
      process: 'Hybrid 3D Print + Laser Cut + Fasteners',
      electronicsOptional: 'Twin TT geared motors + Bluetooth HC-05 remote steering.',
    },
    testingAndValidation: 'Video-track stride distance per crank cycle vs. simulated horizontal stance chord length.',
    rubricSummary: [
      { criterion: 'Coupler Curve Flat-Stance Optimization', marks: 5 },
      { criterion: 'Multi-Leg Phase Balancing', marks: 5 },
      { criterion: 'Gait Stability & Walk Demo', marks: 5 },
      { criterion: 'Velocity & Foot Trajectory Validation', marks: 5 },
    ],
  },
  {
    id: 'dc-07',
    number: 7,
    title: 'Transparent Bevel Automotive Differential Demonstrator',
    mappedUnits: 'Unit V (CO5)',
    problemStatement: 'Build a benchtop cutaway open bevel differential showing straight-ahead lockstep vs. cornering resistance speed division.',
    functionalRequirements: [
      'Bevel pinion-to-crown ratio ~3:1 driving 2 spider bevels and 2 side axle gears.',
      'Independent friction brake disc on each output wheel to simulate turning/ice.',
    ],
    designConstraints: [
      '3D-printed bevel tooth geometry properly tapered toward common apex cone.',
      'Easy visual inspection of spider rotation whenever half-shaft speeds diverge.',
    ],
    kinematicCalculations: [
      'Verify N_L + N_R = 2 N_Crown across open brake, single-wheel braked (other doubles!), and equal load tests.',
    ],
    cadAndFabrication: {
      cadTool: 'SOLIDWORKS Bevel Gear Toolbox / FreeCAD',
      process: 'FDM 3D Printing',
      electronicsOptional: 'Dual IR tachometers + LCD printing live N_L, N_R, and N_Crown simultaneously.',
    },
    testingAndValidation: 'Hold Left wheel stationary (N_L = 0) and verify Right wheel spins at exact 2 × N_Crown.',
    rubricSummary: [
      { criterion: 'Bevel Cone Geometry & Epicyclic Proof', marks: 5 },
      { criterion: 'CAD / 3D Print Quality', marks: 5 },
      { criterion: 'Braked Wheel Double-Speed Demo', marks: 5 },
      { criterion: 'Report & Differential Error Analysis', marks: 5 },
    ],
  },
  {
    id: 'dc-08',
    number: 8,
    title: '6-Station External Geneva Indexing Turntable',
    mappedUnits: 'Units I & IV (CO1, CO4)',
    problemStatement: 'Construct a precision 6-slot Geneva indexing carousel for automated inspection sorting with crescent locking dwell.',
    functionalRequirements: [
      'Exactly 60° index per crank turn; zero unwanted drift during 240° dwell.',
      'Tangent slot entry/exit minimizing impact jerk at pin engagement.',
    ],
    designConstraints: [
      'Center distance C = R_crank / sin(180°/6) = 2 R_crank.',
      'Raised locking crescent matched to star concave scallops within 0.3 mm.',
    ],
    kinematicCalculations: [
      'Compute angular acceleration peak during 120° drive arc and locking dwell percentage (66.7%).',
    ],
    cadAndFabrication: {
      cadTool: 'SOLIDWORKS / Laser-Cut Acrylic Stack',
      process: 'Laser Cutting (Acrylic/MDF)',
      electronicsOptional: 'NEMA-17 stepper or geared DC crank + station LED indicator.',
    },
    testingAndValidation: 'Measure indexing repeatability across 30 consecutive cycles without slot skipping or crescent jam.',
    rubricSummary: [
      { criterion: 'Center-Distance & Tangent Entry Geometry', marks: 5 },
      { criterion: 'Locking Crescent Tolerance', marks: 5 },
      { criterion: 'Smooth 6-Station Repeatability', marks: 5 },
      { criterion: 'Cycle Kinematics Documentation', marks: 5 },
    ],
  },
  {
    id: 'dc-09',
    number: 9,
    title: 'Modular Cam–Follower Test Rig (Jump & Pressure Angle Demo)',
    mappedUnits: 'Unit IV (CO4)',
    problemStatement: 'Create a quick-swap cam testbed holding two interchangeable 3D-printed cams (SHM vs. Cycloidal) to measure follower vibration & jump.',
    functionalRequirements: [
      'Keyed cam hub permitting 60-second swap between SHM and Cycloidal cam disks.',
      'Adjustable spring preload screw + linear guide bushing.',
    ],
    designConstraints: [
      'Identical h = 25 mm, β = 90°, R_b = 45 mm across both cams.',
      'Visible acrylic safety shield around spinning lobe.',
    ],
    kinematicCalculations: [
      'Predict jump-speed threshold ω_jump where m|a_neg| equals spring preload F₀ + k s.',
    ],
    cadAndFabrication: {
      cadTool: 'KineLab CSV -> CAD spline',
      process: 'Hybrid 3D Print + Laser Cut + Fasteners',
      electronicsOptional: 'PWM speed controller + MPU6050 accelerometer mounted on follower tip.',
    },
    testingAndValidation: 'Record follower acceleration waveform on both cams and demonstrate lower dwell shock on Cycloidal cam.',
    rubricSummary: [
      { criterion: 'Cam Jump & SVAJ Calculations', marks: 5 },
      { criterion: 'Modular Swap & Linear Bearing Rig', marks: 5 },
      { criterion: 'Accelerometer / Jump Speed Measurement', marks: 5 },
      { criterion: 'SHM vs. Cycloidal Comparison Report', marks: 5 },
    ],
  },
  {
    id: 'dc-10',
    number: 10,
    title: 'Synthesized Three-Position Pick-and-Place Mechanism',
    mappedUnits: 'Unit III (CO3)',
    problemStatement: 'Synthesize, CAD-model, and laser-cut an acrylic four-bar pick-and-place arm transporting small blocks across three exact shop-floor poses.',
    functionalRequirements: [
      'Pass through P₁(pick, 0°), P₂(obstacle clear, +25°), P₃(place, +50°) via single crank input.',
      'Clear intermediate barrier height without circuit/order defects.',
    ],
    designConstraints: [
      'Crank–rocker or double-rocker Grashof compliance within 300 × 250 mm board.',
      'Minimum transmission angle >= 35°.',
    ],
    kinematicCalculations: [
      'Synthesize ground pivots O₂, O₄ in ThreePositionSynthesisSim & verify workspace in PMKS+.',
    ],
    cadAndFabrication: {
      cadTool: 'MotionGen DXF Export -> Laser Cut',
      process: 'Laser Cutting (Acrylic/MDF)',
      electronicsOptional: 'Electromagnet or micro-servo suction cup powered by Arduino relay.',
    },
    testingAndValidation: 'Overlay physical cardboard template on grid mat and measure actual pose coordinates vs. target poses (< 3 mm error).',
    rubricSummary: [
      { criterion: '3-Position Dyad Synthesis & Branch Check', marks: 5 },
      { criterion: 'CAD / MotionGen Export Layout', marks: 5 },
      { criterion: 'Obstacle Clearance & Pose Repeatability', marks: 5 },
      { criterion: 'Theoretical vs. Experimental Error Report', marks: 5 },
    ],
  },
];
