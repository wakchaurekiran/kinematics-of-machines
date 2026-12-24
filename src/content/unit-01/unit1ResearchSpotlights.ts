export interface ResearchAreaEntry {
  area: string;
  explorationFocus: string;
  syllabusBridge: string;
}

export interface ResearchSpotlight {
  id: string;
  badge: 'Advanced Learning – Beyond the Syllabus';
  title: string;
  researchProblem: string;
  whyItMatters: string;
  relationToUnit1: string;
  principlesInvolved: string[];
  undergradInvestigation: string;
  verifiedResource: string;
  resourceUrl?: string;
}

export const RESEARCH_AREAS_TABLE: ResearchAreaEntry[] = [
  { area: 'Parallel Robotic Mechanisms', explorationFocus: 'Closed-loop mobility, high stiffness, and limited interior workspace', syllabusBridge: 'Kutzbach M=3 & Delta/3-RRR exceptions (Sessions 4 & 10)' },
  { area: 'Compliant Mechanisms', explorationFocus: 'Motion via elastic beam deformation replacing pin friction/backlash', syllabusBridge: 'Flexible links & pseudo-rigid-body 4-bars (Sessions 3 & 8)' },
  { area: 'Origami-Inspired Mechanisms', explorationFocus: 'Deployable thick-panel crease patterns acting as spherical/spatial 4R loops', syllabusBridge: 'Spatial mobility & overconstrained spherical chains (Session 4)' },
  { area: 'Biomimetic Mechanisms', explorationFocus: 'Multi-legged Jansen/Klann insect walking gaits from 1 motor', syllabusBridge: 'Stephenson six-bar & coupler curve synthesis (Session 8)' },
  { area: 'Robotic Singularities', explorationFocus: 'Loss of controllability & abrupt instantaneous DOF changes inside workspace', syllabusBridge: 'Dead-centre configurations & det(J) → 0 (Sessions 4, 5, 10)' },
  { area: 'Mechanism Synthesis', explorationFocus: 'Computing link dimensions to match prescribed paths or precision poses', syllabusBridge: 'Grashof boundary conditions & Unit III synthesis preview' },
  { area: 'Topology Optimization', explorationFocus: 'Distributing material continuously to create distributed compliance paths', syllabusBridge: 'Monolithic alternatives to rigid multi-link grippers' },
  { area: 'Additive Manufacturing', explorationFocus: 'Single-step FDM / SLA printing of pre-assembled non-assembly joints', syllabusBridge: 'FDM clearance tolerances vs. zero-pin flexures (Session 11)' },
  { area: 'Reconfigurable Mechanisms', explorationFocus: 'Locking/unlocking joints or crossing change-point states to morph mode', syllabusBridge: 'Change-point s+l = p+q branch switching (Session 5)' },
  { area: 'Digital Twins', explorationFocus: 'Syncing encoder telemetry from hardware rigs to live browser kinematic models', syllabusBridge: 'Experimental vs. simulated error validation (Session 11)' },
  { area: 'AI-Assisted Mechanism Design', explorationFocus: 'Gradient-free evolutionary search over candidate Grashof coupler curves', syllabusBridge: 'High-speed evaluation of loop-closure constraints (Session 5)' },
  { area: 'Human–Robot Interaction', explorationFocus: 'Safe backdrivable linkages for surgical tools and gait rehabilitation', syllabusBridge: 'Remote centers of motion & prosthetic knees (Session 2)' },
];

export const UNIT1_RESEARCH_SPOTLIGHTS: ResearchSpotlight[] = [
  {
    id: 'res-01',
    badge: 'Advanced Learning – Beyond the Syllabus',
    title: 'Spotlight 1: Singularity Analysis of Closed-Loop Parallel Mechanisms',
    researchProblem:
      'Why can a parallel robot satisfy M = 3(8 − 1) − 2(9) = 3 DOF everywhere globally, yet suddenly lose load-bearing rigidity or gain uncontrollable internal twist at specific interior poses?',
    whyItMatters:
      'High-speed pick-and-place robots, flight simulators, and surgical platforms can suffer catastrophic actuator overload or uncommanded platform wobble if their trajectory crosses a singularity locus.',
    relationToUnit1:
      'Extends Session 4 dead-centres (θ₃ − θ₄ = 0° or 180°) and Session 10 Planar 3-RRR / Delta architectures into general matrix Jacobian classification.',
    principlesInvolved: [
      'Gosselin–Angeles decomposition J_x ẋ + J_q q̇ = 0 separating Type I (inverse), Type II (direct), and Type III (combined) singularities.',
      'Geometric line-concurrency: Type II occurs precisely when passive limb wrench lines meet at a common point or run parallel.',
    ],
    undergradInvestigation:
      'Use KineLab Sim 1.15 (Planar 3-RRR) to map out (x, y, φ) coordinates where |det J_x| drops below 0.12 and plot a safe singularity-free circle inside the triangular base.',
    verifiedResource: 'C. Gosselin and J. Angeles, IEEE Trans. Robot. Autom., vol. 6, no. 3, pp. 281–290, 1990 (DOI: 10.1109/70.56660).',
    resourceUrl: 'https://doi.org/10.1109/70.56660',
  },
  {
    id: 'res-02',
    badge: 'Advanced Learning – Beyond the Syllabus',
    title: 'Spotlight 2: Monolithic Compliant Mechanisms & Pseudo-Rigid-Body Models',
    researchProblem:
      'How can an engineer replace multi-part pin-jointed grippers (whose friction, lubrication, and backlash degrade micro-scale repeatability) with a single 3D-printed elastic block?',
    whyItMatters:
      'Compliant mechanisms cut part counts dramatically, operate maintenance-free in vacuum space environments, and eliminate assembly wear in surgical instruments and MEMS.',
    relationToUnit1:
      'Connects Session 3 Flexible Links directly with Session 5 Four-Bar Grashof motion via lumped-parameter Pseudo-Rigid-Body flexures.',
    principlesInvolved: [
      'Modeling thin flexural notches or living hinges as torsional-spring revolute joints located at characteristic pivot factor γ ≈ 0.85.',
      'Balancing fatigue strain limits in PLA/nylon/spring-steel against required jaw closing stroke.',
    ],
    undergradInvestigation:
      'Print Design Challenge #6 (Monolithic Compliant Gripper) in Sanjivani Tinkerers’ Lab with two flexure thicknesses (0.8 mm vs. 1.4 mm) and measure gripping force vs. stroke hysteresis.',
    verifiedResource: 'L. L. Howell, Compliant Mechanisms, Wiley-Interscience, 2001; Session 3 & 8 notes.',
  },
  {
    id: 'res-03',
    badge: 'Advanced Learning – Beyond the Syllabus',
    title: 'Spotlight 3: Overconstrained Chains & Spatial Spherical Linkages',
    researchProblem:
      'Why does the 3D Kutzbach equation give F = −2 for a spatial Hooke universal joint and negative counts for a 3-limb Delta robot, yet both rotate smoothly without binding?',
    whyItMatters:
      'Blindly trusting algebraic counting formulas causes engineers to reject compact, hyper-stiff spatial mechanisms (like origami deployables and Cardan joints) during conceptual screening.',
    relationToUnit1:
      'Builds directly on Session 4 NPTEL Lecture 6 mobility paradoxes (3P wedge, extended parallelogram, and spatial 4R intersection).',
    principlesInvolved: [
      'Identifying subspace order λ (λ = 3 for planar or concentric spherical motion vs. λ = 6 for general 3D motion).',
      'Dependent parallel/intersecting joint axes imposing identical scalar constraints that cancel in full-rank nullspaces.',
    ],
    undergradInvestigation:
      'Construct a cardstock Miura-ori or spherical 4R vertex model and observe physically why 4 hinges sharing one vertex yield M = 1 despite λ = 6 predicting −2.',
    verifiedResource: 'A. DasGupta, NPTEL KMM Lecture 6 (PDF pp. 7–23), IIT Kharagpur.',
    resourceUrl: 'https://nptel.ac.in/courses/112105268',
  },
  {
    id: 'res-04',
    badge: 'Advanced Learning – Beyond the Syllabus',
    title: 'Spotlight 4: Biomimetic Single-Motor Walking Linkages (Klann & Jansen)',
    researchProblem:
      'Can a single rotary DC motor drive an articulated mechanical leg along a flat ground-propulsion stride followed by a rapid elevated return swing?',
    whyItMatters:
      'Legged linkages traverse stairs, sand, and rubble without complex multi-motor gait synchronization or expensive high-bandwidth balance control.',
    relationToUnit1:
      'Extends Session 8 Stephenson six-bar chains and Session 5 coupler-curve geometry into eight-bar closed loops.',
    principlesInvolved: [
      'Grashof crank condition s + l < p + q inside the root driving 4-bar powering the upper rocker loop.',
      'Symmetry of D-shaped ground-flat coupler trajectories for zero vertical chassis bounce during stance phase.',
    ],
    undergradInvestigation:
      'Simulate a Stephenson-derived Klann leg inside PMKS+ or Pyslvs, export its foot coupler trace as CSV, and evaluate stance flatness ratio before laser-cutting acrylic legs.',
    verifiedResource: 'A. DasGupta, NPTEL KMM Lecture 5 (Stephenson chain walker); PMKS+ / Pyslvs documentation.',
    resourceUrl: 'https://app.pmksplus.com/',
  },
  {
    id: 'res-05',
    badge: 'Advanced Learning – Beyond the Syllabus',
    title: 'Spotlight 5: Configuration Space (C-Space) Topology of Manipulators',
    researchProblem:
      'Why do two visually different planar mechanisms—a 2R robot arm and a double-crank 4-bar linkage—occupy fundamentally different geometric manifolds (torus T² vs. a non-trivial 1D curve)?',
    whyItMatters:
      'Path planning without collision requires searching the robot’s intrinsic Configuration Space rather than Euclidean 3D workspace, preventing sudden branch flips across assembly boundaries.',
    relationToUnit1:
      'Deepens Session 5 assembly modes (open vs. crossed 4-bar branches) and Session 10 C-space introduction from Modern Robotics.',
    principlesInvolved: [
      'Parameterized joint coordinates vs. implicit loop-closure equality constraints cutting curves out of higher-dimensional tori.',
      'Why a 7-DOF cobot possesses a 1-dimensional self-motion manifold allowing elbow obstacle avoidance with stationary gripper.',
    ],
    undergradInvestigation:
      'Using KineLab Sim 1.2 (Four-Bar), sweep θ₂ through 360° while toggling Open (+1) vs. Crossed (−1) assembly modes and compare coupler curves of both isolated branches.',
    verifiedResource: 'K. M. Lynch and F. C. Park, Modern Robotics, Ch. 2 ("Configuration Space"), Cambridge Univ. Press, 2017.',
    resourceUrl: 'https://modernrobotics.northwestern.edu/',
  },
];
