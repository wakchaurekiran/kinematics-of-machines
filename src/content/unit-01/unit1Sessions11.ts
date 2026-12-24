export interface SessionDefinitionItem {
  term: string;
  meaning: string;
}

export interface SessionDerivation {
  title: string;
  equationsLatex: string[];
  steps: string[];
}

export interface Unit1Session {
  sessionNumber: number;
  title: string;
  co: 'CO1';
  durationHours: number;
  crossRefNote?: string;
  learningOutcomes: string[];
  engineeringMotivation: string;
  fundamentalConcepts: string[];
  definitions: SessionDefinitionItem[];
  derivations: SessionDerivation[];
  realWorldApplications: string[];
  commonMisconceptions: string[];
  practicePrompts: string[];
  researchConnection: string;
  keyTakeaways: string[];
  ieeeCitations: string[];
  diagramKey: string;
  simKeys: string[];
  quizTag: string;
}

export const UNIT1_SESSIONS_11: Unit1Session[] = [
  {
    sessionNumber: 1,
    title: 'Introduction to Kinematics of Machines',
    co: 'CO1',
    durationHours: 1,
    learningOutcomes: [
      'Distinguish Kinematics, Kinetics, Dynamics, and Quasi-Static Equilibrium inside Theory of Machines.',
      'Differentiate a Machine, a Mechanism, and a Structure by mobility and power/energy intent.',
      'Recognize planar vs. spatial motion assumptions before constructing a mechanism model.',
    ],
    engineeringMotivation:
      'Before an engineer calculates bearing stresses or sizes a motor (Dynamics & Machine Design), they must guarantee that links trace the desired path without locking or colliding. Kinematics isolates pure geometry of motion—position, velocity, acceleration, and singularities—independent of mass and material.',
    fundamentalConcepts: [
      'Theory of Machines splits into Kinematics (geometry of motion independent of forces/mass) and Dynamics, which further divides into Statics (equilibrium at zero velocity) and Kinetics (forces arising from inertial accelerations ma and Iα) [1], [4].',
      'Quasi-static analysis links geometry to force transmission: ignoring inertia at low speed, virtual work equilibrates input torque with output resistance directly via mechanism Jacobian / transmission angle [1, Lec 1 pp. 5–7].',
      'Mechanism vs. Machine vs. Structure: Every machine contains one or more mechanisms, yet a mechanism (e.g., mechanical wristwatch, slider-crank tracer) focuses strictly on motion transformation, whereas a machine (e.g., hydraulic press, IC engine) transmits substantial force/torque to perform useful work. A structure (M ≤ 0, e.g., roof truss) forbids relative motion [9, Slides 5–9].',
      'Planar Mechanisms restrict all link points to parallel planes (Z-normal); Spherical Mechanisms move points on concentric spheres; Spatial Mechanisms move freely in 3D [1, Lec 2 pp. 6–7].',
    ],
    definitions: [
      { term: 'Theory of Machines', meaning: 'Branch of engineering science dealing with relative motion between machine parts and forces acting on them [9, Slide 3].' },
      { term: 'Kinematics of Machines', meaning: 'Study of displacement, velocity, acceleration, and constraints purely from geometry without considering forces or inertia [4, p. 2].' },
      { term: 'Mechanism', meaning: 'System of resistant bodies arranged to convert one constrained input motion into a deterministic desired output motion [9, Slide 6].' },
      { term: 'Machine', meaning: 'Mechanism or combination of mechanisms that modifies mechanical energy or transmits significant force to do work [9, Slide 5].' },
    ],
    derivations: [
      {
        title: 'Virtual Work Bridge Between Kinematics and Force Advantage',
        equationsLatex: ['\\tau_{\\text{in}}\\,\\omega_{\\text{in}} = F_{\\text{out}}\\,v_{\\text{out}} \\implies \\text{IMA} = \\frac{F_{\\text{out}}}{F_{\\text{in}}} = \\frac{v_{\\text{in}}}{v_{\\text{out}}}'],
        steps: [
          'Under frictionless quasi-static motion, net power equals zero: P_in − P_out = 0.',
          'Since velocity ratio v_in / v_out depends purely on instantaneous link geometry, mechanical advantage is fundamentally a kinematic property.',
        ],
      },
    ],
    realWorldApplications: [
      'Watch escapements and drafting pantographs (pure motion mechanisms).',
      'Forging presses, IC engines, and crushers (power-transmitting machines).',
      'Bridge trusses and welded excavator chassis (zero-mobility structural frames).',
    ],
    commonMisconceptions: [
      'Thinking Kinematics ignores engineering forces altogether: in reality, exact transmission angles and toggle amplification factors come strictly from kinematics.',
      'Confusing a mechanism with a single rigid structure when actuators are locked in CAD.',
    ],
    practicePrompts: [
      'Classify a bicycle brake lever, a lathe headstock gear train, and a crane boom truss as Mechanism, Machine, or Structure.',
      'Identify three everyday consumer devices that execute strictly planar motion vs. spatial 3D motion.',
    ],
    researchConnection:
      'Modern CAE flight simulators (6-DOF Stewart–Gough platforms) and Exechon parallel kinematic machining centers fuse classic Theory of Machines with real-time spatial kinematics [1, Lec 1 pp. 33–39].',
    keyTakeaways: [
      'All machines are built from mechanisms, but not every mechanism is a high-power machine.',
      'Motion feasibility precedes stress analysis in mechanical design [9, Slide 10].',
    ],
    ieeeCitations: ['[1] NPTEL Lec 1 (PDF pp. 3–7, 33–39)', '[4] Myszka 4e Ch. 1 (pr. pp. 1–4)', '[9] Slides 1–10'],
    diagramKey: 'u1-t1',
    simKeys: ['u1-dof-calculator'],
    quizTag: '1.1',
  },
  {
    sessionNumber: 2,
    title: 'Kinematics in Engineering Applications',
    co: 'CO1',
    durationHours: 1,
    crossRefNote: 'Builds on Session 1 machine vs. mechanism definitions without repeating them.',
    learningOutcomes: [
      'Analyze real industrial machines—surgical tools, excavators, landing gear, and transfer aids—as multi-loop linkage problems.',
      'Translate actuator placement (hydraulic cylinders vs. rotary motors) into driving DOF requirements.',
    ],
    engineeringMotivation:
      'The identical triangle of pinned bars appears simultaneously inside an automotive hood hinge, an orthopedic transfer aid, an excavator bucket arm, and aircraft landing gear. Recognizing canonical building blocks accelerates every machine design task.',
    fundamentalConcepts: [
      'Medical & Surgical Robotics: Laparoscopic instruments use slender four-bar / cable chains to relay hand grip force through small incisions with pinpoint distal precision [1, Lec 1 pp. 22–24].',
      'Heavy Construction & Earthmoving: Excavators chain an open 3-link main arm (swing + boom + stick + bucket) augmented by closed four-bar triangles driven by hydraulic actuators [1, Lec 1 pp. 30–31].',
      'Aerospace Deployment: Aircraft nose and main landing gear use folded six-bar / four-bar mechanisms driven by a hydraulic cylinder that snaps past dead-centre into positive mechanical lock [1, Lec 1 pp. 26–28].',
      'Patient Transfer Aids & Scissor Lifts: Parallelogram linkages maintain strictly horizontal seat orientation throughout vertical lifting arcs [1, Lec 1 pp. 18–20].',
    ],
    definitions: [
      { term: 'Kinematic Abstraction', meaning: 'Replacing bulky castings, bolts, and fillets with equivalent idealized line segments (links) and symbolic joints.' },
      { term: 'Prismatic Hydraulic Cylinder', meaning: 'Two telescoping bodies (barrel and piston rod) coupled by a 1-DOF sliding (P) pair [1, Lec 3].' },
    ],
    derivations: [],
    realWorldApplications: [
      'Mercedes/BMW double-pivot four-bar hood hinges (preventing fender clash while lifting vertically).',
      'Four-bar automotive windshield wipers keeping twin wiper blades swept synchronously across curved windshields.',
      'Industrial Fanuc serial robots vs. Exechon hybrid parallel kinematic machines [1, Lec 1 pp. 33–35].',
    ],
    commonMisconceptions: [
      'Counting one hydraulic cylinder (barrel + piston rod) as a single link instead of two separate links joined by a Prismatic (P) pair.',
      'Treating bolted assemblies as movable joints instead of fusing them into one rigid link.',
    ],
    practicePrompts: [
      'Draw the simplified schematic of an aircraft nose gear in both retracted and locked positions.',
      'Count how many links compose a two-piece hydraulic cylinder pinned at both ends to a backhoe boom.',
    ],
    researchConnection:
      'Deployable space trusses and foldable minimally invasive stents translate aerospace deployment kinematics straight down to millimeter biomedical scales [1], [6].',
    keyTakeaways: [
      'Real complex machines combine simple serial open chains with closed load-bearing four-bar triangles.',
      'Always resolve every telescoping cylinder into barrel link + rod link + 1 P-pair.',
    ],
    ieeeCitations: ['[1] NPTEL Lec 1 (pp. 18–39) & Lec 3', '[9] Slides 39–43'],
    diagramKey: 'u1-apps',
    simKeys: ['u1-fourbar-sim', 'u1-toggle-mechanism'],
    quizTag: '1.1',
  },
  {
    sessionNumber: 3,
    title: 'From Real-Life Machines to Kinematic Models',
    co: 'CO1',
    durationHours: 1,
    crossRefNote: 'Cross-links Session 2 hardware examples; focuses rigorously on topology and diagramming.',
    learningOutcomes: [
      'Classify links as rigid, flexible, or fluid (compression-only) and by order (binary, ternary, quaternary).',
      'Distinguish all six lower pairs (R, P, H, C, S, E) from higher pairs and form-closed vs. force-closed constraints.',
      'Construct clean, numbered skeletal kinematic diagrams from industrial hardware drawings.',
    ],
    engineeringMotivation:
      'An engine block, bearing housing, and baseplate look completely different in CAD, yet kinematically they all collapse to Link 1 (Ground). Kinematic diagrams strip visual clutter to reveal true connectivity before running equations.',
    fundamentalConcepts: [
      'Resistant Bodies (Links): Rigid links (connecting rods, gears), Flexible links (belts, ropes, compliant flexures — tension/bending), and Fluid links (hydraulic oil — transmits compressive pressure only) [9, Slides 11–14].',
      'Link Order: Binary (2 joints), Ternary (3 joints — hatched triangle), Quaternary (4 joints) [1, Lec 2 p. 8; 9, Slide 15].',
      'Lower vs. Higher Pairs: Lower pairs share surface contact (Revolute R=1, Prismatic P=1, Helical H=1, Cylindrical C=2, Spherical S=3, Planar E=3 DOF). Higher pairs interact along a point or line (cam-follower, gear teeth: 2 DOF allowing combined roll + slip) [1, Lec 2 pp. 17–40].',
      'Form-Closed (self-closed by geometry) vs. Force-Closed (held in contact by spring/gravity/magnet) [1, Lec 2 pp. 45–51; 9, Slide 29].',
      'Constrained Motion: Completely constrained (motion strictly unique regardless of force direction, e.g., square bar in square hole), Incompletely constrained (circular shaft in circular hole slides AND rotates — 2 DOF), Successfully constrained (footstep bearing / valve stem constrained by gravity or spring load) [9, Slides 30–31].',
      'Kinematic Chains & Coincident Joints: When k links pivot at one shared pin, that multiple joint is kinematically equivalent to (k − 1) binary lower pairs [4, p. 11; 9, Slide 37].',
    ],
    definitions: [
      { term: 'Kinematic Pair', meaning: 'Joint connecting two links that permits constrained relative motion [1, Lec 2].' },
      { term: 'Coincident Joint (Order k)', meaning: 'Single shared hinge axis joining k links; contributes (k − 1) binary lower pairs to mobility count.' },
      { term: 'Kinematic Inversion', meaning: 'Holding a different link fixed in a given kinematic chain to produce a distinct mechanism [9, Slide 60].' },
    ],
    derivations: [
      {
        title: 'Multiple Joint Equivalence Proof & Empirical Planar Chain Check',
        equationsLatex: ['j_{\\text{eq}} = k - 1', 'L = 2P - 4, \\quad J = \\frac{3}{2}L - 2 \\quad (\\text{valid strictly when } M=1,\\; j_2=0)'],
        steps: [
          'If k links share one pin axis, one reference link holds the pin while the other (k − 1) links each form an independent binary R-pair around it: j_eq = k − 1.',
          'For simple closed planar chains of binary 1-DOF pairs (P = J = L in a single loop, or eliminating J from M = 3(L−1) − 2J = 1) yields 2J = 3L − 4 ⇒ J = (3/2)L − 2.',
          'Because J must be an integer, single-DOF planar linkages with binary R-pins always have an EVEN number of links (L = 4, 6, 8, ...).',
        ],
      },
    ],
    realWorldApplications: [
      'Ackermann linkage, Vise-Grip crimping tool, IC engine, and robotic grippers modeled as numbered link skeletons [1, Lec 3].',
      'Force-closed automotive overhead cam valve train vs. form-closed desmodromic cam track.',
    ],
    commonMisconceptions: [
      'Counting k coincident links on one shaft as 1 binary pair instead of (k − 1) lower pairs.',
      'Confusing cam-roller pin joint (j₁ = 1) with cam-profile surface contact (j₂ = 1 higher pair).',
      'Applying L = 2P − 4 when higher pairs or multi-DOF joints exist (correction logged in Unit I Correction Log).',
    ],
    practicePrompts: [
      'Draw kinematic diagrams for a bicycle caliper brake and a crimping tool, numbering all links from 1 (ground) upward.',
      'Convert a 7-link chain containing one quaternary joint (k=4) and five binary pins into equivalent j₁.',
    ],
    researchConnection:
      'Graph theory representations (bipartite link-joint graphs) systematically enumerate all valid 6-bar, 8-bar, and 10-bar kinematic chains without human guesswork [1], [5].',
    keyTakeaways: [
      'Revolute, Prismatic, and Helical are 1-DOF lower pairs; Cylindrical & Higher pairs permit 2 DOF; Spherical & Planar permit 3 DOF.',
      'Quiz 1 tests diagramming, joint classification, and coincident-pin conversion.',
    ],
    ieeeCitations: ['[1] NPTEL Lec 2 (pp. 6–51) & Lec 3', '[4] Myszka 4e (§1.5–1.7)', '[9] Slides 11–38'],
    diagramKey: 'u1-t1',
    simKeys: ['u1-dof-calculator', 'u1-linkage-sandbox'],
    quizTag: '1.1',
  },
  {
    sessionNumber: 4,
    title: 'Mobility and Degrees of Freedom',
    co: 'CO1',
    durationHours: 1,
    crossRefNote: 'Follows Session 3 link/joint counting rules; adds analytical criteria and paradoxical exceptions.',
    learningOutcomes: [
      'Derive and apply both planar (Kutzbach / Grübler) and spatial (6-DOF) mobility equations.',
      'Identify idle/redundant DOF (F_r), over-constrained mechanisms, and special geometric/connectivity failures.',
      'Recognize dead-centre singularities where instantaneous mobility changes abruptly.',
    ],
    engineeringMotivation:
      'How many electric motors must you wire into a robotic assembly—one, two, or six? Mobility analysis answers this mathematically in seconds—and warns when parallel symmetry tricks naive equations.',
    fundamentalConcepts: [
      'Planar Kutzbach Criterion: M = 3(N − 1) − 2J₁ − J₂ − F_r. Each unconstrained moving link owns 3 planar DOF (x, y, θ); each lower pair removes 2 constraints; each higher pair removes 1 [1, Lec 4 p. 6; 4, p. 8].',
      'General Spatial Kutzbach Criterion: M = 6(N − 1 − J) + Σ f_i = 6(N − 1) − 5j₁ − 4j₂ − 3j₃ − 2j₄ − j₅ [1, Lec 4 p. 7].',
      'Physical vs. Formula Counts: M ≥ 1 defines a mechanism; M = 0 a statically determinate truss/structure; M_formula < 0 indicates redundant constraints (overconstrained frame), NEVER negative physical motion! [1, Lec 6; 9, Slide 52 corrected].',
      'Classical Mobility Failures (NPTEL Lec 6): (1) Special Dimensions — triple parallel crank gives M_formula = 0 but moves freely (F_actual = 1); (2) Special Geometry — two pure-rolling discs without slip; (3) Special Connectivity — 3P triangular prism wedge loop with M_formula = 0; (4) Spatial Hooke 4R loop — M_formula = 6(3) − 24 + 4 = −2, yet rotates smoothly with F_actual = 1 because axes intersect at a single sphere center [1, Lec 6 pp. 7–23].',
      'Singularities & Dead Centres: At slider-crank extremes or collinear 4-bar toggle alignment, the transmission Jacobian drops rank and instantaneous mobility spikes momentarily while forward drive locks [1, Lec 6 pp. 25–35].',
    ],
    definitions: [
      { term: 'Degrees of Freedom (Mobility)', meaning: 'Minimum number of independent coordinates required to define the configuration of every link relative to ground [9, Slide 45].' },
      { term: 'Idle / Redundant DOF (F_r)', meaning: 'Internal motion (e.g., central cam roller spinning on its pin) that does not alter input-output transfer [4, p. 17].' },
      { term: 'Overconstrained Mechanism', meaning: 'Assembly whose dependent geometric constraints cancel out, giving real mobility higher than predicted by Kutzbach [1, Lec 6].' },
    ],
    derivations: [
      {
        title: 'Planar & Spatial Kutzbach Derivation and Spatial 4R Hooke Paradox',
        equationsLatex: [
          'M_{\\text{planar}} = 3(N - 1) - 2J_1 - J_2 - F_r',
          'M_{\\text{spatial}} = 6(N - 1) - \\sum_{i=1}^{J}(6 - f_i) = 6(N - 1 - J) + \\sum_{i=1}^{J} f_i',
          '\\text{Spatial 4R Hooke:} \\quad M_{\\text{formula}} = 6(4 - 1 - 4) + 4(1) = -2 \\;(\\text{yet } F_{\\text{actual}} = 1!)',
        ],
        steps: [
          'In 3D space, (N − 1) ungrounded bodies start with 6(N − 1) degrees of freedom.',
          'A joint permitting f_i independent relative freedoms enforces (6 − f_i) scalar constraint equations.',
          'In a spherical 4R loop (Hooke universal joint), all four hinge axes intersect at the joint center: motions lie on a concentric sphere (λ = 3 spherical subspace, not λ = 6), so two out-of-plane constraints in each hinge are redundant: M_sph = 3(4−1) − 2(4) = +1!',
        ],
      },
    ],
    realWorldApplications: [
      'Pure-rolling cam rollers (F_r = 1 idle spin).',
      'Triple-crank locomotive coupling rod & Nuremberg scissor drafting lifts.',
      'Universal Hooke shaft coupling in rear-wheel-drive automotive drivelines.',
    ],
    commonMisconceptions: [
      'Claiming a linkage with M_formula = −1 moves backward or cannot exist; many reliable precision machines (Delta robot, Bennett 4R, Hooke joint) are kinematically overconstrained and rely on manufacturing tolerances.',
      'Forgetting F_r subtraction on roller followers or floating spherical-spherical couplers (S-S bars spin idly around their line of centers).',
    ],
    practicePrompts: [
      'Evaluate mobility for a spatial S–R–P closed loop and an H–H–C–S spatial loop (NPTEL Lec 4 pp. 19–20).',
      'Explain geometrically why replacing one bar of a 4-bar parallelogram with an extra parallel brace gives F_formula = 0 yet preserves M = 1.',
    ],
    researchConnection:
      'Screw theory and Lie-group mobility criteria generalize Kutzbach to uncover exact full-cycle mobility of origami, Delta, and metamorphic mechanisms [1], [3].',
    keyTakeaways: [
      'Kutzbach assumes completely independent constraint equations across all joints.',
      'Quiz 2 tests planar/spatial mobility, redundant DOF, and overconstrained exceptions.',
    ],
    ieeeCitations: ['[1] NPTEL Lec 4 (pp. 6–20) & Lec 6 (pp. 7–35)', '[4] Myszka 4e (§1.8)', '[9] Slides 44–52'],
    diagramKey: 'u1-t2',
    simKeys: ['u1-dof-calculator', 'u1-linkage-sandbox'],
    quizTag: '1.2',
  },
  {
    sessionNumber: 5,
    title: 'Four-Bar Mechanisms and Inversions',
    co: 'CO1',
    durationHours: 1,
    crossRefNote: 'Requires Session 4 mobility verification before link classification.',
    learningOutcomes: [
      'Verify geometric triangle/quadrilateral assembly closure prior to applying Grashof rules.',
      'Classify strict Grashof, change-point, and Non-Grashof linkages across all four kinematic inversions.',
      'Evaluate transmission angle γ(θ₂), dead-centre toggle limits, assembly modes, and 3R1P offset Grashof criteria.',
    ],
    engineeringMotivation:
      'Before machining a wiper linkage, prosthetic knee, or pick-and-place arm, engineers must confirm whether the electric drive crank can turn 360° continuously or slam into a dead-centre lock mid-stroke.',
    fundamentalConcepts: [
      'Assembly Feasibility Guard: Longest link l must satisfy l < s + p + q; otherwise links cannot close into a loop even at maximum stretch [4].',
      'Grashof Criterion (s + l ≤ p + q): Class I (s + l < p + q): Fixing link adjacent to s yields Crank-Rocker; fixing s itself yields Double-Crank (Drag Link); fixing link opposite s yields Grashof Double-Rocker [1, Lec 7; 4, p. 20].',
      'Class II (Non-Grashof, s + l > p + q): Every inversion acts strictly as a Triple/Double-Rocker — NO link rotates 360°; rocker spans cross the line of centers so only 1 continuous assembly mode covers both rock configurations [1, Lec 7].',
      'Class III (Change-Point, s + l = p + q): Links align strictly collinearly twice per cycle; unguided inertia can switch from open to crossed branch (e.g., parallelogram/antiparallelogram railway driver) [4].',
      'Transmission Angle γ: Acute interior angle between coupler L₃ and output rocker L₄. Optimal design keeps 45° ≤ γ ≤ 135°; γ → 0° or 180° signals dead-centre binding [4].',
      'Offset Slider-Crank (3R1P) Grashof Condition: Full crank revolution occurs iff l_min + |e| ≤ l_conrod [1, Lec 9 p. 8].',
    ],
    definitions: [
      { term: 'Grashof Linkage', meaning: 'Four-bar loop satisfying s + l ≤ p + q so at least one link can achieve complete 360° rotation relative to another.' },
      { term: 'Transmission Angle (γ)', meaning: 'Interior angle between coupler and output follower indicating axial vs. bending force fraction (optimum ≈ 90°).' },
      { term: 'Assembly Modes (Open / Crossed)', meaning: 'Mirror-symmetric closures above or below line A–O₄ sharing identical input angle θ₂.' },
    ],
    derivations: [
      {
        title: 'Closed-Form Vector-Loop & Transmission Angle Extremes Derivation',
        equationsLatex: [
          'S^2 = L_1^2 + L_2^2 - 2 L_1 L_2\\cos\\theta_2',
          '\\gamma(\\theta_2) = \\arccos\\!\\left(\\frac{L_3^2 + L_4^2 - S^2}{2 L_3 L_4}\\right)',
          '\\gamma_{\\min}\\text{ at }\\theta_2 = 0^\\circ, \\qquad \\gamma_{\\max}\\text{ at }\\theta_2 = 180^\\circ',
        ],
        steps: [
          'Apply law of cosines on input triangle O₂–A–O₄ to find diagonal S = |A O₄| as a function of crank angle θ₂.',
          'Apply law of cosines on output triangle A–B–O₄: S² = L₃² + L₄² − 2 L₃ L₄ cos γ.',
          'As θ₂ varies, cos γ is monotonic in S²; hence minimum transmission angle occurs at S_min = |L₁ − L₂| (θ₂ = 0°) and maximum at S_max = L₁ + L₂ (θ₂ = 180°).',
        ],
      },
    ],
    realWorldApplications: [
      'Beam pumping jack & windshield wiper (Crank-Rocker).',
      'Coupled steam locomotive drive wheels (Change-point Parallelogram Double-Crank).',
      'Four-bar bicycle rear suspension & polycentric prosthetic knee.',
    ],
    commonMisconceptions: [
      'Checking s + l ≤ p + q without first verifying l < s + p + q (e.g., lengths 10, 20, 30, 80 cannot assemble yet check algebra differently if misordered!).',
      'Misidentifying which link is shortest vs. which is fixed when determining drag-link vs. double-rocker.',
    ],
    practicePrompts: [
      'Classify a 4-bar chain with links 40, 90, 110, 120 mm for every possible choice of ground link.',
      'For the 3R1P planar chain in NPTEL Lec 9 Ex. 1 (20, 40, 35, s cm), determine all values of s producing double-crank vs. crank-rocker motion.',
    ],
    researchConnection:
      'Parameter-space Grashof maps (a–e synthesis planes in NPTEL Lec 9) let designers pick multi-link crank dimensions that remain Grashof across six-bar loops [1, Lec 9 pp. 14–22].',
    keyTakeaways: [
      'Shortest link governs rotatibility; its fixation position governs whether the linkage is Crank-Rocker, Drag-Link, or Double-Rocker.',
      'Keep γ inside 45°–135° to avoid high bearing friction and jamming (verify in Sim 1.17 & Quiz 3).',
    ],
    ieeeCitations: ['[1] NPTEL Lec 7 (pp. 1–32) & Lec 9 (pp. 8–22)', '[4] Myszka 4e (§1.10, pr. pp. 19–22)', '[9] Slides 56–69'],
    diagramKey: 'u1-t3',
    simKeys: ['u1-fourbar-sim', 'u1-grashof-explorer', 'u1-transmission-angle'],
    quizTag: '1.3',
  },
  {
    sessionNumber: 6,
    title: 'Single Slider-Crank Mechanisms',
    co: 'CO1',
    durationHours: 1,
    crossRefNote: 'Builds directly on Session 5 Grashof & inversion concepts applied to 3R1P chains.',
    learningOutcomes: [
      'Derive all four kinematic inversions of the single slider-crank (3R1P) chain and match each to classic industrial machines.',
      'Compute exact cutting-to-return time ratio Q and ram stroke for both Crank-and-Slotted-Lever and Whitworth quick-return shapers.',
      'Quantify the asymmetry induced by slider offset eccentricity e.',
    ],
    engineeringMotivation:
      'Why waste half a production cycle returning an empty cutting tool? Simply fixing a different pin on the same 4-link slider-crank chain makes the tool return up to 3× faster than it cuts!',
    fundamentalConcepts: [
      'Chain Composition (3R1P): Frame (1), Crank (2), Connecting Rod (3), Slider/Piston (4) [9, Slide 70].',
      'Inversion 1 (Link 1 Frame fixed): Reciprocating IC Engine & Reciprocating Air Compressor. With offset e ≠ 0, forward and return crank arcs differ (mild quick-return effect).',
      'Inversion 2 (Link 2 Crank fixed): (a) Whitworth Quick-Return Machine (C-O fixed, r > d makes slotted arm turn 360° with Q = (360° − β)/β); (b) Gnome Rotary Radial Aircraft Engine [9, Slides 73–75].',
      'Inversion 3 (Link 3 Connecting Rod fixed): (a) Crank & Slotted Lever Quick-Return Shaper (d > r makes slotted lever oscillate through arc α−β with Q = (360° − β)/β); (b) Oscillating Cylinder Steam Engine [9, Slides 76–85].',
      'Inversion 4 (Link 4 Slider fixed): Hand Pendulum Water Pump / Bull Engine (cylinder oscillates while piston stays anchored) [9, Slide 86].',
    ],
    definitions: [
      { term: 'Quick-Return Time Ratio (Q)', meaning: 'Ratio t_cutting / t_return = α / β ≥ 1 under constant crank angular speed.' },
      { term: 'Inversion Boundary (r vs. d)', meaning: 'For quick-return mechanisms, r < d yields an oscillating slotted lever (Crank & Slotted); r > d yields a full-rotating slotted arm (Whitworth).' },
    ],
    derivations: [
      {
        title: 'Crank-and-Slotted-Lever vs. Whitworth Time Ratio & Ram Stroke',
        equationsLatex: [
          '\\text{Crank \\& Slotted }(r < d): \\quad \\cos\\!\\left(\\frac{\\beta}{2}\\right) = \\frac{r}{d}, \\qquad S = 2 L_{\\text{arm}} \\frac{r}{d}',
          '\\text{Whitworth }(r > d): \\quad \\cos\\!\\left(\\frac{\\beta}{2}\\right) = \\frac{d}{r}, \\qquad S = 2 r_p',
          'Q = \\frac{t_{\\text{cutting}}}{t_{\\text{return}}} = \\frac{360^\\circ - \\beta}{\\beta}',
        ],
        steps: [
          'In the Crank-and-Slotted Lever, extreme swings occur when rotating crank CB is perpendicular to oscillating slotted lever AP, forming right triangle ACB with hypotenuse AC = d and leg CB = r ⇒ cos(β/2) = r/d.',
          'By similar triangles between lever tip P (length L_arm from A) and extreme tangency, ram stroke S = 2 AP sin(90° − β/2) = 2 L_arm (r/d).',
          'In Whitworth (r > d), extreme cutting/return crossings occur when horizontal bar OP sweeps ±y = 0 while fixed shaft offset CO = d ⇒ cos(β/2) = d/r and total stroke equals 2 r_p.',
        ],
      },
    ],
    realWorldApplications: [
      'Workshop shaping & slotting machines cutting cast-iron keyways efficiently.',
      'In-line & offset automotive four-stroke piston engines.',
      'Double-acting reciprocating mine pumps & oscillating pneumatic cylinders.',
    ],
    commonMisconceptions: [
      'Swapping cos(β/2) = r/d vs. d/r between Crank-and-Slotted Lever and Whitworth: remember cos(β/2) MUST be ≤ 1 (smaller length always goes in numerator!).',
      'Ignoring connecting-rod pin radius conflict when choosing ram stroke on Whitworth (Slide 78 correction logged).',
    ],
    practicePrompts: [
      'Compare Q for Whitworth (d=50, r=75) vs. Crank-Slotted Lever (d=300, r=120) from Slides 78 and 80.',
      'Verify stroke change when adding offset e = 15 mm to a slider-crank with r = 40, l = 120 mm.',
    ],
    researchConnection:
      'Combined four-bar + quick-return six-bar presses optimize cutting velocity flatness throughout the entire working stroke rather than varying sinusoidally [5], [9].',
    keyTakeaways: [
      'Smaller length over larger fixed/crank span always forms cos(β/2) ≤ 1.',
      'Explore live waveforms in Sim 1.4, Sim 1.5, and Sim 1.10.',
    ],
    ieeeCitations: ['[1] NPTEL Lec 5 (pp. 1–25)', '[4] Myszka 4e Ch. 5', '[9] Slides 70–86'],
    diagramKey: 'u1-t4',
    simKeys: ['u1-slider-crank', 'u1-quick-return', 'u1-whitworth'],
    quizTag: '1.4',
  },
  {
    sessionNumber: 7,
    title: 'Double Slider-Crank Mechanisms',
    co: 'CO1',
    durationHours: 1,
    crossRefNote: 'Extends Session 6 inversion principle to chains having two turning (2R) and two sliding (2P) pairs.',
    learningOutcomes: [
      'Explain all three practical inversions of the 2R2P double slider-crank chain.',
      'Prove geometrically why an Elliptical Trammel generates an ellipse and why Oldham Coupling obeys Thales circle constant velocity.',
      'Derive pure simple harmonic kinematics for a Scotch Yoke drive.',
    ],
    engineeringMotivation:
      'How do you transmit synchronous constant-speed torque between two shafts that sit 25 mm out of alignment, or carve a clean oval woodworking arch without CNC electronics? All three classic answers come from fixing different links of one 2R2P chain!',
    fundamentalConcepts: [
      'Chain Topology (2R2P / RPPR): Link 1 Slotted Frame, Link 2 Slider-I, Link 3 Connecting Bar, Link 4 Slider-II [9, Slide 87].',
      'Inversion 1 (Slotted Frame Link 1 fixed) → Elliptical Trammel: Bar pins A and B slide along perpendicular slots; any point P off midpoint traces (x/a)² + (y/b)² = 1; midpoint (a=b) traces an exact circle.',
      'Inversion 2 (Either Slider Link 2/4 fixed) → Scotch Yoke: Converts rotary crank into distortion-free sinusoidal translation x = r(1 − cos θ), widely used in precision valve actuators & test shakers.',
      'Inversion 3 (Coupler Link 3 fixed) → Oldham’s Coupling: Parallel shafts with eccentricity e remain rigidly 1:1 synchronized (ω₂ = ω₁) because the floating central disc’s orthogonal tongues form an inscribed right angle on the Thales diameter circle [1, Lec 5 pp. 18–22; 9, Slide 90].',
    ],
    definitions: [
      { term: 'Double Slider-Crank Chain', meaning: 'Four-link closed planar chain consisting of two turning pairs and two sliding pairs (M = 1).' },
      { term: 'Thales Orbit Circle', meaning: 'Circle of diameter e spanning the two parallel shaft axes on which Oldham’s intermediate disc center orbits at twice shaft speed.' },
    ],
    derivations: [
      {
        title: 'Elliptical Locus, Scotch Yoke Harmonics & Oldham Synchronous Proof',
        equationsLatex: [
          '\\text{Elliptical Trammel:} \\quad x_P = a\\cos\\theta,\\; y_P = b\\sin\\theta \\implies \\frac{x_P^2}{a^2} + \\frac{y_P^2}{b^2} = 1',
          '\\text{Scotch Yoke:} \\quad x = r\\cos\\theta,\\quad v = -r\\omega\\sin\\theta,\\quad a = -r\\omega^2\\cos\\theta',
          '\\text{Oldham Coupling:} \\quad \\angle O_1 C O_2 = 90^\\circ \\implies C(\\theta) = \\frac{e}{2}(\\cos 2\\theta, \\sin 2\\theta), \\quad \\omega_2 = \\omega_1',
        ],
        steps: [
          'Trammel: With slider A at (L cos θ, 0) and B at (0, L sin θ), point P at distance a from B lies at (a cos θ, (L − a) sin θ); squaring and summing eliminates θ.',
          'Oldham: Since perpendicular grooves keep vector (C − O₁) orthogonal to (C − O₂), Thales’ theorem places C on the circle of diameter O₁O₂ = e; both flanges share the same absolute orientation θ!',
        ],
      },
    ],
    realWorldApplications: [
      'Precision elliptical lathe chucks & drafting trammels.',
      'Scotch yoke pneumatic/electric quarter-turn pipeline valve actuators.',
      'Zero-backlash stepper-motor & pump Oldham couplings handling thermal shaft offset.',
    ],
    commonMisconceptions: [
      'Assuming Oldham coupling introduces velocity pulsation like a single Hooke’s joint: it delivers exact 1:1 constant angular velocity ratio whenever shaft axes are parallel.',
      'Believing Scotch yoke and slider-crank have identical acceleration profiles: Scotch yoke lacks the 2nd harmonic cos(2θ) connecting-rod distortion.',
    ],
    practicePrompts: [
      'Prove the sliding velocity magnitude inside each perpendicular groove of an Oldham coupling satisfies |v₁|² + |v₂|² = (eω)².',
      'Design trammel dimensions to cut an ellipse of major axis 160 mm and minor axis 90 mm.',
    ],
    researchConnection:
      'Compact compliant crossed-flexure Oldham couplings preserve 1:1 shaft alignment in optical encoders without sliding backlash [6].',
    keyTakeaways: [
      'Same 2R2P topology yields Ellipse Drawing (frame fixed), Pure SHM (slider fixed), and 1:1 Parallel Offset Coupling (coupler fixed).',
      'Inspect motion paths live in Sim 1.6, Sim 1.11, and Sim 1.12.',
    ],
    ieeeCitations: ['[1] NPTEL Lec 5 (pp. 18–22)', '[5] Uicker et al. Ch. 1', '[9] Slides 87–90'],
    diagramKey: 'u1-doubleslider',
    simKeys: ['u1-scotch-yoke', 'u1-elliptical-trammel', 'u1-oldham-coupling'],
    quizTag: '1.4',
  },
  {
    sessionNumber: 8,
    title: 'Special-Purpose & Compliant Mechanisms',
    co: 'CO1',
    durationHours: 1,
    crossRefNote: 'Distinguishes core syllabus mechanisms from Optional Six-Bar (Stephenson/Watt) & Compliant Extensions.',
    learningOutcomes: [
      'Differentiate exact straight-line mechanisms (Peaucellier–Lipkin, Scott Russell) from approximate mechanisms (Watt, Chebyshev).',
      'Analyze force amplification in Toggle Clamps, scaling kinematics in Pantographs, and steering geometry in Ackermann linkages.',
      'Evaluate intermittent indexing (Geneva wheel, Ratchet-and-Pawl) and Pseudo-Rigid-Body modeling of Compliant Mechanisms.',
    ],
    engineeringMotivation:
      'Modern automation rarely consists of plain 4-bars alone: car steering avoids tire scrub via Ackermann geometry, bottling plants index bottles smoothly via Geneva dials, and precision grippers replace noisy pins with 3D-printed living hinges!',
    fundamentalConcepts: [
      'Exact Straight-Line Mechanisms: 8-link Peaucellier–Lipkin Inversor uses OA × OB = const to draw a mathematically exact line; Scott Russell uses isosceles R-R-P guidance (x² + y² = const ⇒ straight vertical line when slider constraint holds).',
      'Approximate Straight-Line Linkages (Core 4-Bar): Watt’s linkage (symmetric midpoint tracing S-curve flat segment) & Chebyshev 4-bar (crossed proportions 1 : 2 : 2.5 : 2.5) [5], [7].',
      'Pantograph: Parallelogram scaling chain keeps O–P–Q strictly collinear for constant enlargement factor Q/P = OB / OA.',
      'Toggle & Over-Centre Clamps: As input α → 0°, ideal mechanical advantage 1 / (2 tan α) → ∞ for heavy stamping and landing-gear locking [1, Lec 6].',
      'Ackermann Steering: Four-bar trapezoidal tie-rod layout approximates cot δ_o − cot δ_i = W/L so all four tire normals meet at one Instantaneous Centre of Rotation [1, Lec 3 & Lec 5].',
      'Intermittent Drives: External Geneva Wheel (dwell fraction (Z+2)/(2Z), zero-shock entry when R = C sin(π/Z)) and Ratchet-and-Pawl (1-way indexing/overrunning clutch) [9, Slides 91–93].',
      '[Optional Extension — Beyond Core 4-Bar] Six-Bar Chains (Stephenson vs. Watt topologies) & Monolithic Compliant Mechanisms (flexural beams replacing revolute pins via Pseudo-Rigid-Body Method) [6].',
    ],
    definitions: [
      { term: 'Exact vs. Approximate Straight Line', meaning: 'Exact mechanisms trace zero deviation analytically (Peaucellier); approximate ones bound error below ~0.1% over finite stroke (Watt, Chebyshev).' },
      { term: 'Compliant Mechanism', meaning: 'Monolithic elastic mechanism gaining part or all of its mobility from elastic deflection of flexures rather than sliding/rolling joints [6].' },
      { term: 'Stephenson vs. Watt Six-Bar', meaning: 'Two 1-DOF 6-link topologies containing two ternary links: Watt connects ternary links directly together; Stephenson separates them by binary links.' },
    ],
    derivations: [
      {
        title: 'Toggle Mechanical Advantage, Ackermann Condition & Geneva Indexing',
        equationsLatex: [
          '\\text{Toggle Clamp:} \\quad \\text{IMA} = \\frac{F_{\\text{out}}}{F_{\\text{in}}} = \\frac{1}{2\\tan\\alpha}',
          '\\text{Ackermann:} \\quad \\cot\\delta_o - \\cot\\delta_i = \\frac{W}{L}',
          '\\text{Geneva } (Z \\ge 3): \\quad C = \\frac{R}{\\sin(\\pi/Z)}, \\quad \\text{Dwell} = \\frac{Z + 2}{2Z}',
        ],
        steps: [
          'Toggle: Two symmetric struts of length L form angle α with line of thrust; virtual work dy = 2L sin α dα, dx = −L cos α dα ⇒ IMA = |dy/dx|? (Vertical F_in deflecting center pin by δy moves slider horizontally by 2δx; axial strut tension T = F_in / (2 sin α), clamping push F_out = T cos α = F_in / (2 tan α)).',
          'Ackermann: Inner & outer wheels share rear axle Instant Centre O_r: inner turn radius R_i = L cot δ_i, outer turn radius R_o = L cot δ_o = R_i + W ⇒ cot δ_o − cot δ_i = W/L.',
        ],
      },
    ],
    realWorldApplications: [
      'CNC bottle indexing dial (6-slot Geneva wheel) & manual ratcheting socket wrench.',
      'Vise-Grip locking pliers, sheet-metal toggle clamps, and passenger vehicle steering racks.',
      'Monolithic 3D-printed PLA compliant surgical micro-grippers [6].',
    ],
    commonMisconceptions: [
      'Applying ideal frictionless IMA = 1 / (2 tan α) literally at α = 0° (elastic link buckling and joint bearing deflection always cap physical peak force).',
      'Confusing Scott Russell (exact line via slider constraint) with Watt’s pure-4R approximate lemniscate curve.',
    ],
    practicePrompts: [
      'Compute minimum ideal center distance and dwell percentage for a 5-slot Geneva indexing dial with crank radius 60 mm.',
      'Calculate outer wheel Ackermann steer angle for an SUV (L = 2.8 m, W = 1.6 m) turning at δ_i = 32°.',
    ],
    researchConnection:
      'Topology optimization coupled with Pseudo-Rigid-Body modeling designs zero-backlash monolithic grippers and spacecraft instruments printed directly as single nylon/Ti6Al4V parts [6].',
    keyTakeaways: [
      'Special-purpose mechanisms convert rotary inputs into straight lines, proportional scaling, intermittent dwells, or near-infinite clamping locks.',
      'Test live physics in Sims 1.7, 1.8, 1.13, and 1.14.',
    ],
    ieeeCitations: ['[1] NPTEL Lec 3, 5, 6', '[5] Uicker et al. Ch. 1', '[6] Howell (Compliant Mechanisms)', '[9] Slides 91–93'],
    diagramKey: 'u1-special',
    simKeys: ['u1-pantograph', 'u1-toggle-mechanism', 'u1-geneva-mechanism', 'u1-ackermann-steering'],
    quizTag: '1.4',
  },
  {
    sessionNumber: 9,
    title: 'Unit I Comprehensive Problem-Solving Session',
    co: 'CO1',
    durationHours: 1,
    crossRefNote: 'Synthesizes Sessions 1–8 across mobility, coincident joints, Grashof inversions, quick-return & real machines.',
    learningOutcomes: [
      'Apply systematic 5-step problem decomposition (Links → Joints → Coincident Equivalences → Mobility → Closure/Classification).',
      'Solve multi-loop mechanisms, 3R1P Grashof parameter inequalities, and GATE-level mobility problems under timed conditions.',
      'Diagnose subtle errors in redundant constraints, idle DOF, and geometric feasibility.',
    ],
    engineeringMotivation:
      'Real university examinations, GATE Mechanical papers, and design reviews combine mobility counting, coincident ternary pins, higher pairs, and Grashof classifications inside unfamiliar physical machine schematics.',
    fundamentalConcepts: [
      'Five-Step Analysis Protocol: (1) Number ground frame as Link 1; (2) Label moving rigid links (remember cylinder = 2 links); (3) Count binary R/P joints vs. multiple coincident pins k − 1 and higher pairs j₂; (4) Identify idle F_r (floating S-S rotation or roller pin spin); (5) Apply Kutzbach & physical exception checks before classifying.',
      'Multi-Loop Parameter Planes (NPTEL Lec 9 Ex. 2): Solve simultaneous inequalities s + l ≤ p + q when two coupled cranks share ground/input dimensions across a 6-bar machine [1, Lec 9 pp. 14–22].',
      'Analytical Numericals Cross-Verification: Compare hand-calculated values for quick-return, toggle, Geneva, and Ackermann problems against live solver readouts in the Solved Problems tab.',
    ],
    definitions: [
      { term: 'Design Parameter Plane', meaning: '2D feasibility chart (e.g., link ratio a vs. offset e) shading parameter regions guaranteeing full crank rotatibility.' },
      { term: 'Analytical Cross-Check', meaning: 'Testing edge cases (e.g., e = 0, s + l = p + q) to ensure a hand calculation matches physical limits.' },
    ],
    derivations: [
      {
        title: 'NPTEL Lec 9 Method: Offset Slider-Crank & Coupled Chain Inequalities',
        equationsLatex: [
          'l_{\\min} + |e| \\le l_{\\text{conrod}} \\quad (\\text{3R1P full crank rotation})',
          's + l \\le p + q \\;\\land\\; l < s + p + q \\quad (\\text{Closed 4R Grashof feasibility})',
        ],
        steps: [
          'Case 1 (Crank s_min): require crank + offset ≤ coupler; Case 2 (Coupled 6-link loop): partition into primary driving loop and secondary follower loop.',
          'Check boundary equalities carefully for change-point singularities before recommending final manufacturing dimensions.',
        ],
      },
    ],
    realWorldApplications: [
      'Timed GATE Mechanical kinematics questions (counting coincident joints & higher pairs in compact schematics).',
      'Sizing actuator strokes and pivot coordinates during early concept CAD freezing.',
    ],
    commonMisconceptions: [
      'Counting higher-pair gear teeth or cam rolling contacts with the same weight (2) as lower-pair pins instead of j₂ = 1.',
      'Forgetting to add the fixed ground frame once (all ground pads belong to the SINGLE Link 1!).',
    ],
    practicePrompts: [
      'Attempt Problems 1–25 in the Solved Numericals tab before revealing step-by-step solutions, especially Excavator Arm, Nuremberg Scissor Lift, and NPTEL Lec 9 Parameter Plane.',
      'Complete Quiz 4 timed mode (10 questions in 10 minutes).',
    ],
    researchConnection:
      'Interval-arithmetic & algebraic constraint solvers automate workspace feasibility and Grashof boundary mapping for automated mechanism synthesis tools like LinkLab and Pyslvs [10].',
    keyTakeaways: [
      'ALL fixed bearing housings across a machine belong to one single Ground Link (n₁).',
      'Check out all 25+ interactive step-by-step real-life solved problems in the Solved Problems tab.',
    ],
    ieeeCitations: ['[1] NPTEL Lec 4, 6 & 9 (pp. 8–22)', '[4] Myszka 4e Ch. 1 & 5', '[9] Slides 47–52, 78–81'],
    diagramKey: 'u1-t2',
    simKeys: ['u1-dof-calculator', 'u1-grashof-explorer', 'u1-transmission-angle'],
    quizTag: '1.4',
  },
  {
    sessionNumber: 10,
    title: 'Case Study: Industrial Robot Mobility',
    co: 'CO1',
    durationHours: 1,
    crossRefNote: 'Synthesizes Session 4 spatial Kutzbach criterion into industrial open-chain and parallel robotics.',
    learningOutcomes: [
      'Compute spatial DOF across six industrial architectures: Cartesian, SCARA, Six-Axis Articulated, Delta Parallel, Collaborative Robot, and Planar 3-RRR Parallel.',
      'Distinguish joint-space mobility (q), configuration space (C-space), and independent task-space end-effector mobility.',
      'Visualize serial boundary singularities vs. Gosselin–Angeles Type II parallel singularities.',
    ],
    engineeringMotivation:
      'Why does a Delta robot pick 150 chocolates/minute while a 6-axis FANUC arm welds inside car doors, yet both execute pick-and-place? The answer lies purely in kinematic topology—serial vs. parallel chains and joint vs. task-space mobility.',
    fundamentalConcepts: [
      'Configuration Space (C-space) vs. Task Space: Configuration space dimension equals intrinsic robot DOF (e.g., 6-axis joint angles θ₁..θ₆ ∈ T⁶). Task space is the workspace pose tuple (e.g., 3D SE(3) has dim 6; planar SE(2) has dim 3). A 7-DOF cobot has n > m redundant kinematics for obstacle avoidance [2, Ch. 2].',
      'Serial vs. Parallel Architectures: Serial manipulators (Cartesian PPP, SCARA RRPR, 6-Axis 6R, 7R Cobot) offer broad workspace & high dexterity; Parallel manipulators (Delta, Planar 3-RRR) keep heavy motors on ground, raising stiffness & speed at the cost of smaller interior workspace & Type II singularities [1, Lec 1 & 5; 3].',
      'Forward Kinematics (FK), Inverse Kinematics (IK) & Jacobians: FK uniquely maps joint vector q → end-effector x; IK solves x → q (multiple branches elbow-up/down!). Velocity relation ẋ = J(q) q̇ fails whenever det J → 0 (boundary lock in serial, uncontrollable twist in parallel) [2], [3].',
    ],
    definitions: [
      { term: 'Configuration Space (C-space)', meaning: 'Mathematical manifold of all admissible poses of every link of a robot; its dimension equals robot DOF [2, Ch. 2].' },
      { term: 'Redundant Manipulator', meaning: 'Robot whose joint-space DOF strictly exceeds task-space requirements (e.g., 7R cobot operating in 6-DOF 3D space), enabling elbow obstacle avoidance.' },
      { term: 'Type I vs. Type II Singularity', meaning: 'Gosselin–Angeles classification: Type I loses a task motion direction (workspace boundary/folded leg); Type II gains uncontrollable internal/platform twist inside workspace [3].' },
    ],
    derivations: [
      {
        title: 'Planar 2R & 3-RRR Parallel Jacobian Determinant Singularity Analysis',
        equationsLatex: [
          '\\text{2R Serial Arm:} \\quad \\det J = L_1 L_2\\sin\\theta_2 = 0 \\iff \\theta_2 = 0^\\circ \\text{ or } 180^\\circ \\;(\\text{Boundary Lock})',
          '\\text{3-RRR Parallel:} \\quad J_x \\dot{\\mathbf{x}} + J_q \\dot{\\mathbf{q}} = \\mathbf{0}, \\qquad \\det J_x = 0 \\implies \\text{Type II Singularity}',
        ],
        steps: [
          'Differentiate forward kinematics x = L₁ cos θ₁ + L₂ cos(θ₁+θ₂), y = L₁ sin θ₁ + L₂ sin(θ₁+θ₂) to build 2×2 Jacobian J; det J vanishes whenever arm stretches flat (θ₂ = 0°) or folds (180°).',
          'For Planar 3-RRR closed loop, when the three passive intermediate link lines B_k C_k intersect at a common point (or become parallel), columns/rows of J_x become linearly dependent: external wrenches cannot be resisted even with locked base motors!',
        ],
      },
    ],
    realWorldApplications: [
      'Electronic chip & PCB insertion (SCARA RRPR vertical compliance).',
      'Ultra-high-speed biscuit & pharma sorting (Delta parallel robot).',
      'Human-shared assembly stations (7-DOF torque-sensing Collaborative Robots).',
    ],
    commonMisconceptions: [
      'Applying naive spatial Kutzbach directly to Delta parallel robots without recognizing parallelogram sub-loop constraints (spatial formula yields negative numbers while actual translation DOF = 3 + 1 wrist = 4).',
      'Equating robot link count or joint count blindly with task-space DOFs when axes align (redundant or parallel motion).',
    ],
    practicePrompts: [
      'Run the Case Study 1 interactive explorer and inspect when the 3 dashed passive rays in Sim 1.15 cross at one point.',
      'Select an industrial robot type for (a) PCB screw assembly at 90 cycles/min and (b) welding inside an irregular automotive chassis.',
    ],
    researchConnection:
      'Gosselin and Angeles (1990) [3] formalized Type I, Type II, and Type III parallel singularities—directly explaining why industrial PKMs insert safety margin buffers inside CAD workspaces.',
    keyTakeaways: [
      'Serial chains gain large reach & encounter boundary locks; Parallel chains gain speed/stiffness & encounter interior Type II twist singularities.',
      'Explore interactive Sims 1.9 and 1.15 plus Quiz 5.',
    ],
    ieeeCitations: ['[1] NPTEL Lec 1, 3, 5', '[2] Lynch & Park Ch. 2', '[3] Gosselin & Angeles, IEEE TRA 1990 (doi:10.1109/70.56660)'],
    diagramKey: 'u1-t5',
    simKeys: ['u1-robotic-arm', 'u1-planar-parallel-robot'],
    quizTag: '1.5',
  },
  {
    sessionNumber: 11,
    title: 'Mechanism Design Challenge & Virtual Lab',
    co: 'CO1',
    durationHours: 1,
    crossRefNote: 'Capstone Unit I studio tying theory, open-source software, Sanjivani Tinkerers’ Lab & research exploration together.',
    learningOutcomes: [
      'Synthesize, simulate, and dimensionally validate a custom mechanism in PMKS+, Pyslvs, FreeCAD, or Project Chrono.',
      'Translate dimensionless KineLab mechanism designs into 3D-printed (FDM) or laser-cut physical prototypes in Sanjivani Tinkerers’ Lab.',
      'Compare simulated kinematics against experimentally measured physical prototypes.',
    ],
    engineeringMotivation:
      'Equations on screen mean nothing until a 3D-printed gripper picks up a block without jamming! This session bridges virtual simulation with physical prototyping inside Sanjivani University’s Tinkerers’ Lab and Advanced Robotics Laboratory.',
    fundamentalConcepts: [
      'Open-Source & Commercial Simulation Pipeline: Concept & Kutzbach check (KineLab) → Planar Trajectory & Acceleration (PMKS+ / Pyslvs) → Parametric 3D Interference Check (FreeCAD / SOLIDWORKS Motion [commercial]) → Multibody Contact Verification (Project Chrono).',
      'Design for Manufacturing (DFM) Tolerances: Laser-cut acrylic (3–5 mm) requires 0.15 mm kerf compensation on pin bores; FDM PLA printing requires 0.25–0.35 mm diametral clearance for smooth M3/M4 shoulder-bolt hinges unless compliant living flexures eliminate pins completely!',
      'Experimental Validation Metrics: Measure physical rocker swing range (deg), quick-return time ratio via high-speed phone video (60/120 fps frame counting), and percentage deviation from analytical predictions.',
    ],
    definitions: [
      { term: 'Prototype Kerf / Clearance Allowance', meaning: 'Intentional dimensional offset compensating laser beam width or FDM filament extrusion swell so moving joints turn freely without binding.' },
      { term: 'Experimental Error %', meaning: '100 × |Measured − Theoretical| / Theoretical quantifying backlash, link compliance, and friction losses.' },
    ],
    derivations: [
      {
        title: 'Tolerance Stack-Up & Time-Ratio Validation from Video Frames',
        equationsLatex: ['Q_{\\text{exp}} = \\frac{N_{\\text{frames, cutting}}}{N_{\\text{frames, return}}}, \\qquad \\%\\text{Error} = \\frac{|Q_{\\text{exp}} - Q_{\\text{theo}}|}{Q_{\\text{theo}}} \\times 100\\%'],
        steps: [
          'Record one steady revolution of the motorized prototype at fixed frame rate (e.g., 60 fps).',
          'Mark dead-centre frame indices where slider reverses direction and compute frame-count ratio.',
        ],
      },
    ],
    realWorldApplications: [
      '7 Tinkerers’ Lab Fabrication Challenges (4-Bar Mechanism, Gripper, Jansen/Klann Walker, Quick-Return, Ackermann Cart, Compliant Gripper, Planar Robotic Arm).',
    ],
    commonMisconceptions: [
      'Treating commercial SOLIDWORKS Motion as open-source (it requires a university/commercial license, unlike FreeCAD, Pyslvs, PMKS+, and Project Chrono).',
      'Printing pin-and-hole clearances at zero nominal allowance (0.00 mm), resulting in fused solid joints.',
    ],
    practicePrompts: [
      'Complete at least one Tinkerers’ Lab challenge from the Design Challenges tab and log prototype time-ratio / transmission-angle validation.',
      'Attempt Quiz 5 and review Beyond the Textbook Research Spotlights.',
    ],
    researchConnection:
      'Undergraduate teams frequently transition Unit I compliant gripper or parallel mechanism prototypes directly into mini-projects, patent disclosures, or IEEE student conference papers [6], [10].',
    keyTakeaways: [
      'Validate kinematics mathematically BEFORE cutting acrylic or extruding filament.',
      'Always document clear comparison between theoretical, simulated, and hardware-measured performance.',
    ],
    ieeeCitations: ['[6] Howell (Compliant Mechanisms)', '[10] PMKS+, Pyslvs, FreeCAD, Project Chrono & SOLIDWORKS Motion docs'],
    diagramKey: 'u1-t1',
    simKeys: ['u1-linkage-sandbox', 'u1-transmission-angle', 'u1-fourbar-sim'],
    quizTag: '1.5',
  },
];
