/**
 * Pure deterministic kinematic solvers for Unit I (CO1):
 * Mechanisms, Mobility, Four-Bar, Slider-Crank, Quick-Return, Scotch Yoke,
 * Pantograph, Toggle Mechanism, and Planar/Spatial Robotic Manipulator Workspace.
 *
 * ZERO React or DOM dependencies.
 */

export interface SpatialMobilityInput {
  links: number;
  j1_1dof: number; // R, P, H
  j2_2dof: number; // C (cylindrical), universal hooke = 2? No, U is j2 (2 DOF)
  j3_3dof: number; // S (spherical), E (planar)
  redundantDof?: number;
}

export interface SpatialMobilityResult {
  valid: boolean;
  mobility: number;
  warnings: string[];
  equationText: string;
}

export function computeSpatialMobility(input: SpatialMobilityInput): SpatialMobilityResult {
  const { links, j1_1dof, j2_2dof, j3_3dof, redundantDof = 0 } = input;
  const warnings: string[] = [];
  if (links < 2 || j1_1dof < 0 || j2_2dof < 0 || j3_3dof < 0 || redundantDof < 0) {
    return {
      valid: false,
      mobility: 0,
      warnings: ['All joint counts must be non-negative integers and links >= 2.'],
      equationText: 'M = 6(n - 1) - 5j₁ - 4j₂ - 3j₃ - Fᵣ',
    };
  }
  const mobility = 6 * (links - 1) - 5 * j1_1dof - 4 * j2_2dof - 3 * j3_3dof - redundantDof;
  if (mobility < 0) {
    warnings.push('Overconstrained spatial chain (check parallel symmetry like Delta robots where spatial Kutzbach gives 0 or negative unless redundant constraints are removed).');
  }
  return {
    valid: true,
    mobility,
    warnings,
    equationText: `M = 6(${links} - 1) - 5(${j1_1dof}) - 4(${j2_2dof}) - 3(${j3_3dof})${redundantDof > 0 ? ` - ${redundantDof}` : ''} = ${mobility}`,
  };
}

export interface Point2D {
  x: number;
  y: number;
}

export interface FourBarState {
  valid: boolean;
  theta2Deg: number;
  theta3Deg: number;
  theta4Deg: number;
  transmissionAngleDeg: number;
  omega3: number;
  omega4: number;
  O2: Point2D;
  A: Point2D;
  B: Point2D;
  O4: Point2D;
  couplerPoint: Point2D;
  isDeadCentre: boolean;
  warnings: string[];
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export function normalizeAngleDeg(deg: number): number {
  const m = deg % 360;
  return m < 0 ? m + 360 : m;
}

/**
 * Closed-form four-bar position and first-order angular velocity solver
 * using vector loop L2 e^{i θ2} + L3 e^{i θ3} = L1 + L4 e^{i θ4}.
 * Ground O2=(0,0), O4=(L1,0). Branch +1 is open configuration, -1 is crossed.
 */
export function solveFourBarKinematics(params: {
  L1: number;
  L2: number;
  L3: number;
  L4: number;
  theta2Deg: number;
  omega2RadS?: number;
  branch?: 1 | -1;
  couplerDist?: number;
  couplerOffsetDeg?: number;
}): FourBarState {
  const {
    L1,
    L2,
    L3,
    L4,
    theta2Deg,
    omega2RadS = 1,
    branch = 1,
    couplerDist = 0,
    couplerOffsetDeg = 0,
  } = params;

  const warnings: string[] = [];
  const O2: Point2D = { x: 0, y: 0 };
  const O4: Point2D = { x: L1, y: 0 };

  if ([L1, L2, L3, L4].some((v) => !Number.isFinite(v) || v <= 0)) {
    return {
      valid: false,
      theta2Deg,
      theta3Deg: 0,
      theta4Deg: 0,
      transmissionAngleDeg: 0,
      omega3: 0,
      omega4: 0,
      O2,
      A: O2,
      B: O4,
      O4,
      couplerPoint: O2,
      isDeadCentre: false,
      warnings: ['All link lengths must be strictly positive numbers.'],
    };
  }

  const maxLen = Math.max(L1, L2, L3, L4);
  if (maxLen >= L1 + L2 + L3 + L4 - maxLen) {
    return {
      valid: false,
      theta2Deg,
      theta3Deg: 0,
      theta4Deg: 0,
      transmissionAngleDeg: 0,
      omega3: 0,
      omega4: 0,
      O2,
      A: O2,
      B: O4,
      O4,
      couplerPoint: O2,
      isDeadCentre: false,
      warnings: ['Mechanism cannot close: longest link exceeds or equals sum of remaining three links.'],
    };
  }

  const th2 = theta2Deg * DEG2RAD;
  const Ax = L2 * Math.cos(th2);
  const Ay = L2 * Math.sin(th2);
  const A: Point2D = { x: Ax, y: Ay };

  // Distance S = |O4 - A|
  const dx = O4.x - Ax;
  const dy = O4.y - Ay;
  const S = Math.hypot(dx, dy);

  if (S > L3 + L4 - 1e-9 || S < Math.abs(L3 - L4) + 1e-9) {
    warnings.push(
      `Crank angle θ₂ = ${theta2Deg.toFixed(1)}° lies outside reachable rocker closure range (|A O₄| = ${S.toFixed(
        2
      )} mm vs [${Math.abs(L3 - L4).toFixed(2)}, ${(L3 + L4).toFixed(2)}] mm).`
    );
    return {
      valid: false,
      theta2Deg,
      theta3Deg: 0,
      theta4Deg: 0,
      transmissionAngleDeg: 0,
      omega3: 0,
      omega4: 0,
      O2,
      A,
      B: O4,
      O4,
      couplerPoint: A,
      isDeadCentre: false,
      warnings,
    };
  }

  // Triangle A-B-O4 with sides S (A-O4), L3 (A-B), L4 (O4-B)
  const cosAlpha = Math.max(-1, Math.min(1, (S * S + L3 * L3 - L4 * L4) / (2 * S * L3)));
  const alpha = Math.acos(cosAlpha);
  const phi = Math.atan2(dy, dx);
  const th3 = phi + branch * alpha;

  const Bx = Ax + L3 * Math.cos(th3);
  const By = Ay + L3 * Math.sin(th3);
  const B: Point2D = { x: Bx, y: By };

  const th4 = Math.atan2(By - O4.y, Bx - O4.x);

  // Interior transmission angle γ between coupler (L3) and follower (L4) at B
  const cosGamma = Math.max(-1, Math.min(1, (L3 * L3 + L4 * L4 - S * S) / (2 * L3 * L4)));
  const transmissionAngleDeg = Math.acos(cosGamma) * RAD2DEG;

  if (transmissionAngleDeg < 45 || transmissionAngleDeg > 135) {
    warnings.push(
      `Transmission angle γ = ${transmissionAngleDeg.toFixed(
        1
      )}° is outside recommended 45°–135° range (risk of high bearing forces or binding).`
    );
  }

  // Analytical angular velocities via differentiated vector loop:
  // [-L3 sinθ3, L4 sinθ4; L3 cosθ3, -L4 cosθ4] [ω3; ω4] = [L2 ω2 sinθ2; -L2 ω2 cosθ2]
  const det = L3 * L4 * Math.sin(th3 - th4);
  const isDeadCentre = Math.abs(Math.sin(th3 - th4)) < 0.035;
  let omega3 = 0;
  let omega4 = 0;
  if (Math.abs(det) > 1e-7) {
    omega3 = (L2 * omega2RadS * Math.sin(th4 - th2)) / (L3 * Math.sin(th3 - th4));
    omega4 = (L2 * omega2RadS * Math.sin(th3 - th2)) / (L4 * Math.sin(th3 - th4));
  } else {
    warnings.push('Dead-centre / stationary rocker singularity: sin(θ₃ − θ₄) ≈ 0.');
  }

  const cAng = th3 + couplerOffsetDeg * DEG2RAD;
  const couplerPoint: Point2D = {
    x: Ax + couplerDist * Math.cos(cAng),
    y: Ay + couplerDist * Math.sin(cAng),
  };

  return {
    valid: true,
    theta2Deg: normalizeAngleDeg(theta2Deg),
    theta3Deg: normalizeAngleDeg(th3 * RAD2DEG),
    theta4Deg: normalizeAngleDeg(th4 * RAD2DEG),
    transmissionAngleDeg,
    omega3,
    omega4,
    O2,
    A,
    B,
    O4,
    couplerPoint,
    isDeadCentre,
    warnings,
  };
}

export interface SliderCrankState {
  valid: boolean;
  theta2Deg: number;
  theta3Deg: number;
  transmissionAngleDeg: number;
  pistonX: number;
  pistonVelocity: number;
  pistonAcceleration: number;
  stroke: number;
  O2: Point2D;
  A: Point2D;
  B: Point2D;
  warnings: string[];
}

/**
 * Exact closed-form analytical offset slider-crank solver.
 * Crank pivot O2 = (0,0), slider moves along y = offset (with positive e shifting axis up).
 */
export function solveSliderCrank(params: {
  crankRadius: number;
  conrodLength: number;
  offset?: number;
  theta2Deg: number;
  omega2RadS?: number;
}): SliderCrankState {
  const { crankRadius: r, conrodLength: l, offset: e = 0, theta2Deg, omega2RadS = 10 } = params;
  const warnings: string[] = [];
  const O2: Point2D = { x: 0, y: 0 };

  if (r <= 0 || l <= 0) {
    return {
      valid: false,
      theta2Deg,
      theta3Deg: 0,
      transmissionAngleDeg: 0,
      pistonX: 0,
      pistonVelocity: 0,
      pistonAcceleration: 0,
      stroke: 0,
      O2,
      A: O2,
      B: O2,
      warnings: ['Crank radius r and connecting rod length l must be positive.'],
    };
  }

  if (r + Math.abs(e) >= l) {
    warnings.push(
      `Invalid offset slider-crank geometry: r + |e| (${(r + Math.abs(e)).toFixed(2)}) must be strictly less than l (${l.toFixed(
        2
      )}) for full crank rotation.`
    );
    return {
      valid: false,
      theta2Deg,
      theta3Deg: 0,
      transmissionAngleDeg: 0,
      pistonX: 0,
      pistonVelocity: 0,
      pistonAcceleration: 0,
      stroke: 0,
      O2,
      A: O2,
      B: O2,
      warnings,
    };
  }

  const th2 = theta2Deg * DEG2RAD;
  const Ax = r * Math.cos(th2);
  const Ay = r * Math.sin(th2);
  const A: Point2D = { x: Ax, y: Ay };

  const sinBeta = (Ay - e) / l;
  const cosBeta = Math.sqrt(Math.max(0, 1 - sinBeta * sinBeta));
  const beta = Math.atan2(sinBeta, cosBeta); // conrod angle from -x toward A->B direction (B.y = e, B.x = Ax + l cosBeta)
  const theta3Deg = normalizeAngleDeg(-beta * RAD2DEG);

  const Bx = Ax + l * cosBeta;
  const B: Point2D = { x: Bx, y: e };

  // Transmission angle between conrod and normal to slider guide (y-axis) is |90° - |beta|| -> cos^-1(|sinBeta|) = 90 - |beta|
  const transmissionAngleDeg = 90 - Math.abs(beta * RAD2DEG);
  if (transmissionAngleDeg < 40) {
    warnings.push(`Low slider-crank transmission angle γ = ${transmissionAngleDeg.toFixed(1)}°; high side-thrust on cylinder wall.`);
  }

  // Exact analytical derivatives for constant ω2 (inconsistent signs avoided via chain rule):
  // x(θ) = r cosθ + l cosβ, where l sinβ = r sinθ - e
  // dβ/dθ = (r cosθ) / (l cosβ)
  const dBeta_dTh = (r * Math.cos(th2)) / (l * cosBeta);
  const dx_dTh = -r * Math.sin(th2) - l * sinBeta * dBeta_dTh;
  const pistonVelocity = dx_dTh * omega2RadS;

  // d²β/dθ² = (-r sinθ * l cosβ + r cosθ * l sinβ * dBeta_dTh) / (l cosβ)²
  const d2Beta_dTh2 =
    (-r * Math.sin(th2) * l * cosBeta + r * Math.cos(th2) * l * sinBeta * dBeta_dTh) /
    (l * l * cosBeta * cosBeta);
  const d2x_dTh2 =
    -r * Math.cos(th2) - l * (cosBeta * dBeta_dTh * dBeta_dTh + sinBeta * d2Beta_dTh2);
  const pistonAcceleration = d2x_dTh2 * omega2RadS * omega2RadS;

  // Exact offset stroke: sqrt((l+r)^2 - e^2) - sqrt((l-r)^2 - e^2)
  const stroke = Math.sqrt((l + r) ** 2 - e * e) - Math.sqrt((l - r) ** 2 - e * e);

  return {
    valid: true,
    theta2Deg: normalizeAngleDeg(theta2Deg),
    theta3Deg,
    transmissionAngleDeg,
    pistonX: Bx,
    pistonVelocity,
    pistonAcceleration,
    stroke,
    O2,
    A,
    B,
    warnings,
  };
}

export interface QuickReturnState {
  valid: boolean;
  betaDeg: number;
  alphaDeg: number;
  timeRatio: number;
  stroke: number;
  leverAngleDeg: number;
  ramX: number;
  phase: 'Cutting (Forward)' | 'Return';
  A: Point2D; // Fixed slotted-lever pivot (0, 0)
  C: Point2D; // Fixed crank centre (0, centreDist)
  B: Point2D; // Sliding block pin on crank
  P: Point2D; // Top tip of slotted lever
  warnings: string[];
}

/**
 * Crank-and-slotted-lever Quick Return Mechanism (Shaping Machine).
 * Slotted lever pivot A = (0,0), crank center C = (0, centreDist),
 * crank rotates clockwise/CCW with angle θ measured from downward vertical (toward A) or standard +x.
 */
export function solveQuickReturn(params: {
  centreDist: number; // AC
  crankRadius: number; // CB
  leverLength: number; // AP
  crankAngleDeg: number; // measured CCW from downward line CA
}): QuickReturnState {
  const { centreDist, crankRadius, leverLength, crankAngleDeg } = params;
  const warnings: string[] = [];
  const A: Point2D = { x: 0, y: 0 };
  const C: Point2D = { x: 0, y: centreDist };

  if (centreDist <= 0 || crankRadius <= 0 || leverLength <= 0) {
    return {
      valid: false,
      betaDeg: 0,
      alphaDeg: 0,
      timeRatio: 1,
      stroke: 0,
      leverAngleDeg: 90,
      ramX: 0,
      phase: 'Cutting (Forward)',
      A,
      C,
      B: C,
      P: { x: 0, y: leverLength },
      warnings: ['Centre distance, crank radius, and slotted lever length must be positive.'],
    };
  }

  if (crankRadius >= centreDist) {
    warnings.push(
      `Crank radius (${crankRadius} mm) >= centre distance (${centreDist} mm): this produces a Whitworth continuous rotary quick-return instead of a rocking crank-and-slotted lever.`
    );
    return {
      valid: false,
      betaDeg: 180,
      alphaDeg: 180,
      timeRatio: 1,
      stroke: 2 * leverLength,
      leverAngleDeg: 90,
      ramX: 0,
      phase: 'Cutting (Forward)',
      A,
      C,
      B: C,
      P: { x: 0, y: leverLength },
      warnings,
    };
  }

  const halfBetaRad = Math.acos(crankRadius / centreDist);
  const betaDeg = 2 * halfBetaRad * RAD2DEG;
  const alphaDeg = 360 - betaDeg;
  const timeRatio = alphaDeg / betaDeg;
  const stroke = 2 * leverLength * (crankRadius / centreDist);

  // Measure crank angle θ from downward vertical (0° = B closest to A, bottom dead center)
  const thNorm = normalizeAngleDeg(crankAngleDeg);
  const thRad = (thNorm - 90) * DEG2RAD; // standard polar angle from C: θ_std = -90 + thNorm
  const Bx = C.x + crankRadius * Math.cos(thRad);
  const By = C.y + crankRadius * Math.sin(thRad);
  const B: Point2D = { x: Bx, y: By };

  const leverRad = Math.atan2(By - A.y, Bx - A.x);
  const Px = A.x + leverLength * Math.cos(leverRad);
  const Py = A.y + leverLength * Math.sin(leverRad);
  const P: Point2D = { x: Px, y: Py };

  const halfBetaDeg = halfBetaRad * RAD2DEG;
  const inReturn = thNorm <= halfBetaDeg || thNorm >= 360 - halfBetaDeg;

  if (leverLength < centreDist + crankRadius) {
    warnings.push(
      `Slotted lever length AP (${leverLength} mm) is shorter than AC + CB (${(centreDist + crankRadius).toFixed(
        1
      )} mm); slider would overrun lever tip at top.`
    );
  }

  return {
    valid: true,
    betaDeg,
    alphaDeg,
    timeRatio,
    stroke,
    leverAngleDeg: leverRad * RAD2DEG,
    ramX: Px,
    phase: inReturn ? 'Return' : 'Cutting (Forward)',
    A,
    C,
    B,
    P,
    warnings,
  };
}

export interface ScotchYokeResult {
  valid: boolean;
  displacement: number;
  velocity: number;
  acceleration: number;
  crankPin: Point2D;
  warnings: string[];
}

export function solveScotchYoke(params: {
  crankRadius: number; // r (mm)
  omegaRadS: number;   // rad/s
  thetaDeg: number;
}): ScotchYokeResult {
  const { crankRadius: r, omegaRadS: w, thetaDeg } = params;
  if (r <= 0) {
    return {
      valid: false,
      displacement: 0,
      velocity: 0,
      acceleration: 0,
      crankPin: { x: 0, y: 0 },
      warnings: ['Crank radius must be positive.'],
    };
  }
  const th = thetaDeg * DEG2RAD;
  // Measured from mean position: x = r cos θ, v = -r ω sin θ, a = -r ω² cos θ (convert mm to m for SI v, a if needed, here keep consistent mm, mm/s, mm/s²)
  return {
    valid: true,
    displacement: r * Math.cos(th),
    velocity: -r * w * Math.sin(th),
    acceleration: -r * w * w * Math.cos(th),
    crankPin: { x: r * Math.cos(th), y: r * Math.sin(th) },
    warnings: [],
  };
}

export interface PantographResult {
  valid: boolean;
  scaleFactor: number;
  O: Point2D;
  B: Point2D;
  C: Point2D;
  D: Point2D;
  P: Point2D;
  Q: Point2D;
  warnings: string[];
}

/**
 * Geometric Pantograph with fixed anchor O=(0,0), input tracing point P=(px,py),
 * and scaled output Q = k * P where k = scaleFactor > 1 (enlarging) or < 1 (reducing when swapped).
 * Uses rhombic parallelogram O-B-C-D with |OB| = |CD| = armLen, |OD| = |BC| = armLen * (k - 1) or triangle similarity.
 * Specifically: arm1 = OA? Standard Sylvester/simple parallelogram pantograph:
 * Let O=(0,0), total reach along O-B-Q? Clean similarity construction:
 * Let primary inner arm length = a, secondary arm = a, parallelogram links scaled so O, P, Q remain strictly collinear:
 * Choose side lengths L_long (from O to B and C to Q? Better: standard 4-bar + triangle O-A-C-E):
 * Construct two 2-link dyads from O to P (reach L_in) and scaled to Q = k*P with exact geometric closure!
 */
export function solvePantograph(params: {
  armLength: number; // Base arm length (mm) for inner O->P dyad links
  scaleFactor: number; // k = OQ / OP
  inputPoint: Point2D;
}): PantographResult {
  const { armLength, scaleFactor, inputPoint } = params;
  const warnings: string[] = [];
  const O: Point2D = { x: 0, y: 0 };

  if (armLength <= 0 || scaleFactor <= 1) {
    return {
      valid: false,
      scaleFactor,
      O,
      B: O,
      C: O,
      D: O,
      P: inputPoint,
      Q: { x: inputPoint.x * scaleFactor, y: inputPoint.y * scaleFactor },
      warnings: ['Arm length must be > 0 and scale factor k = OQ / OP must exceed 1.0 for enlargement mode.'],
    };
  }

  // Dyad from O=(0,0) to B (inner elbow) to P of equal length s = armLength
  // Then parallelogram extends from O->B to Q = k*P via B' = k*B and parallel links of length armLength*k!
  const rP = Math.hypot(inputPoint.x, inputPoint.y);
  const maxReach = 2 * armLength;

  let px = inputPoint.x;
  let py = inputPoint.y;
  if (rP >= maxReach - 1e-4) {
    warnings.push(`Input point clamped inside physical reach diameter 2·a = ${maxReach.toFixed(1)} mm.`);
    const ratio = (maxReach - 1) / Math.max(rP, 1e-6);
    px *= ratio;
    py *= ratio;
  } else if (rP < 1e-3) {
    px = 1;
    py = 0;
  }

  const d = Math.hypot(px, py);
  const baseAngle = Math.atan2(py, px);
  const h = Math.sqrt(Math.max(0, armLength * armLength - (d / 2) * (d / 2)));
  const alpha = Math.atan2(h, d / 2);

  // Inner elbow B and upper link to Q via C = k*B
  const B: Point2D = {
    x: armLength * Math.cos(baseAngle + alpha),
    y: armLength * Math.sin(baseAngle + alpha),
  };
  const C: Point2D = {
    x: scaleFactor * B.x,
    y: scaleFactor * B.y,
  };
  const P: Point2D = { x: px, y: py };
  const Q: Point2D = { x: scaleFactor * px, y: scaleFactor * py };
  // Parallelogram node D completes O-B-P-D scaling
  const D: Point2D = {
    x: P.x + (C.x - B.x) / scaleFactor,
    y: P.y + (C.y - B.y) / scaleFactor,
  };

  return { valid: true, scaleFactor, O, B, C, D, P, Q, warnings };
}

export interface ToggleResult {
  valid: boolean;
  angleDeg: number;
  idealMA: number;
  outputForce: number;
  jawPositionX: number;
  pinJoint: Point2D;
  warnings: string[];
}

/**
 * Symmetric two-link toggle mechanism (links of equal length L at angle α to horizontal).
 * Input vertical force F_in pushes center pin downward; output slider resistance F_out = F_in / (2 tan α).
 */
export function solveToggleMechanism(params: {
  linkLength: number; // mm
  angleDeg: number;   // 1° to 75°
  inputForceN: number;
}): ToggleResult {
  const { linkLength, angleDeg, inputForceN } = params;
  const warnings: string[] = [];

  if (linkLength <= 0 || angleDeg <= 0 || angleDeg >= 85 || inputForceN < 0) {
    return {
      valid: false,
      angleDeg,
      idealMA: 0,
      outputForce: 0,
      jawPositionX: 0,
      pinJoint: { x: 0, y: 0 },
      warnings: ['Link length must be > 0, toggle angle must satisfy 0° < α < 85°, and input force >= 0.'],
    };
  }

  const alpha = angleDeg * DEG2RAD;
  const idealMA = 1 / (2 * Math.tan(alpha));
  const outputForce = inputForceN * idealMA;
  const halfSpan = linkLength * Math.cos(alpha);
  const jawPositionX = 2 * halfSpan;
  const pinJoint: Point2D = { x: halfSpan, y: linkLength * Math.sin(alpha) };

  if (angleDeg < 3) {
    warnings.push(
      `Near dead-centre lock (α = ${angleDeg.toFixed(1)}°): frictionless ideal MA → ∞; real joints require elastic compliance and friction limits.`
    );
  }

  return {
    valid: true,
    angleDeg,
    idealMA,
    outputForce,
    jawPositionX,
    pinJoint,
    warnings,
  };
}

export type RobotConfigType = '2R' | '3R' | 'PR';

export interface RobotArmResult {
  valid: boolean;
  config: RobotConfigType;
  dof: number;
  joints: Point2D[];
  endEffector: Point2D;
  jacobianDet: number; // Meaningful for 2R/PR
  rMin: number;
  rMax: number;
  warnings: string[];
}

export function solveRoboticArm(params: {
  config: RobotConfigType;
  L1: number;
  L2: number;
  L3?: number;
  q1: number; // θ1 deg for 2R/3R, or linear stroke d1 mm for PR
  q2Deg: number;
  q3Deg?: number;
}): RobotArmResult {
  const { config, L1, L2, L3 = 60, q1, q2Deg, q3Deg = 0 } = params;
  const warnings: string[] = [];
  const base: Point2D = { x: 0, y: 0 };

  if (L1 <= 0 || L2 <= 0 || L3 <= 0) {
    return {
      valid: false,
      config,
      dof: config === '3R' ? 3 : 2,
      joints: [base],
      endEffector: base,
      jacobianDet: 0,
      rMin: 0,
      rMax: 0,
      warnings: ['All robot link lengths must be strictly positive.'],
    };
  }

  if (config === 'PR') {
    const d1 = Math.max(0, q1);
    const th2 = q2Deg * DEG2RAD;
    const j1: Point2D = { x: 0, y: d1 };
    const ee: Point2D = { x: L2 * Math.cos(th2), y: d1 + L2 * Math.sin(th2) };
    // J = [0, -L2 sinθ2; 1, L2 cosθ2] => det(J) = L2 sinθ2
    const det = L2 * Math.sin(th2);
    if (Math.abs(Math.sin(th2)) < 0.06) {
      warnings.push('PR singularity: rotary arm aligned parallel to prismatic slide axis (det J ≈ 0).');
    }
    return {
      valid: true,
      config,
      dof: 2,
      joints: [base, j1, ee],
      endEffector: ee,
      jacobianDet: det,
      rMin: 0,
      rMax: L1 + L2,
      warnings,
    };
  }

  const th1 = q1 * DEG2RAD;
  const th12 = (q1 + q2Deg) * DEG2RAD;
  const j1: Point2D = { x: L1 * Math.cos(th1), y: L1 * Math.sin(th1) };
  const j2: Point2D = { x: j1.x + L2 * Math.cos(th12), y: j1.y + L2 * Math.sin(th12) };

  const det = L1 * L2 * Math.sin(q2Deg * DEG2RAD);
  if (Math.abs(Math.sin(q2Deg * DEG2RAD)) < 0.06) {
    warnings.push(
      `Kinematic boundary/folded singularity at elbow angle θ₂ = ${q2Deg.toFixed(1)}° (det J ≈ 0: radial velocity lost).`
    );
  }

  if (config === '2R') {
    return {
      valid: true,
      config,
      dof: 2,
      joints: [base, j1, j2],
      endEffector: j2,
      jacobianDet: det,
      rMin: Math.abs(L1 - L2),
      rMax: L1 + L2,
      warnings,
    };
  }

  const th123 = (q1 + q2Deg + q3Deg) * DEG2RAD;
  const j3: Point2D = { x: j2.x + L3 * Math.cos(th123), y: j2.y + L3 * Math.sin(th123) };
  const maxR = L1 + L2 + L3;
  const minR = Math.max(0, Math.max(L1, L2, L3) - (L1 + L2 + L3 - Math.max(L1, L2, L3)));
  return {
    valid: true,
    config,
    dof: 3,
    joints: [base, j1, j2, j3],
    endEffector: j3,
    jacobianDet: det,
    rMin: minR,
    rMax: maxR,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// Extended Unit I Solvers (Triangle Closure, 3R1P Grashof, Whitworth,
// Elliptical Trammel, Oldham Coupling, Geneva Wheel, Ackermann, 3-RRR PKM)
// ---------------------------------------------------------------------------

export interface TriangleFeasibilityResult {
  canClose: boolean;
  warnings: string[];
}

/** Strict closed-loop triangle inequality checker for three link lengths. */
export function checkTriangleAssemblyFeasibility(a: number, b: number, c: number): TriangleFeasibilityResult {
  const warnings: string[] = [];
  if (![a, b, c].every((v) => Number.isFinite(v) && v > 0)) {
    return { canClose: false, warnings: ['Triangle side lengths must be strictly positive numbers.'] };
  }
  if (a + b <= c || a + c <= b || b + c <= a) {
    warnings.push(`Triangle closure failed: sum of two smaller sides cannot span the longest side (${a}, ${b}, ${c}).`);
    return { canClose: false, warnings };
  }
  return { canClose: true, warnings };
}

export interface OffsetSliderCrankGrashofResult {
  valid: boolean;
  isFullyRotatable: boolean;
  isChangePoint: boolean;
  classification: 'Crank-Slider (Full 360° Crank)' | 'Change-Point Slider-Crank' | 'Rocker-Slider (Bounded Oscillation)' | 'Invalid';
  leftSide: number;
  rightSide: number;
  warnings: string[];
}

/**
 * Grashof-analog rotatability condition for a 3R1P offset slider-crank chain
 * [DasGupta, NPTEL KMM, Lec 9, PDF p. 8]: l_min + |e| <= l_conrod.
 */
export function solveOffsetSliderCrankGrashof(params: {
  crankRadius: number;
  conrodLength: number;
  offset: number;
}): OffsetSliderCrankGrashofResult {
  const { crankRadius: r, conrodLength: l, offset: e } = params;
  const warnings: string[] = [];
  if (r <= 0 || l <= 0 || !Number.isFinite(e)) {
    return {
      valid: false,
      isFullyRotatable: false,
      isChangePoint: false,
      classification: 'Invalid',
      leftSide: 0,
      rightSide: 0,
      warnings: ['Crank radius and connecting rod length must be strictly positive.'],
    };
  }
  const absE = Math.abs(e);
  const lhs = r + absE;
  if (lhs < l - 1e-6) {
    return {
      valid: true,
      isFullyRotatable: true,
      isChangePoint: false,
      classification: 'Crank-Slider (Full 360° Crank)',
      leftSide: lhs,
      rightSide: l,
      warnings,
    };
  }
  if (Math.abs(lhs - l) <= 1e-6) {
    warnings.push('Boundary condition (r + |e| = l): slider dead-centre coincides with collinear change-point.');
    return {
      valid: true,
      isFullyRotatable: true,
      isChangePoint: true,
      classification: 'Change-Point Slider-Crank',
      leftSide: lhs,
      rightSide: l,
      warnings,
    };
  }
  warnings.push('r + |e| > l: full 360° crank rotation is geometrically impossible; link 2 acts as a limited-angle rocker.');
  return {
    valid: true,
    isFullyRotatable: false,
    isChangePoint: false,
    classification: 'Rocker-Slider (Bounded Oscillation)',
    leftSide: lhs,
    rightSide: l,
    warnings,
  };
}

export interface WhitworthResult {
  valid: boolean;
  betaDeg: number;
  alphaDeg: number;
  timeRatio: number;
  slottedAngleDeg: number;
  ramX: number;
  effectiveStroke: number;
  C: Point2D;
  O: Point2D;
  A: Point2D;
  P: Point2D;
  R: Point2D;
  warnings: string[];
}

/**
 * Whitworth Quick-Return Mechanism solver (Inversion II of single slider-crank, crank fixed).
 * Pivot O (slotted lever center) is at (0, 0); driving shaft center C is directly above at (0, d).
 * Requires driving crank r > d so slotted lever completes 360 deg. Ram moves horizontally along y = 0.
 */
export function solveWhitworthQuickReturn(params: {
  fixedDist: number;
  crankRadius: number;
  armPinRadius: number;
  conrodLength: number;
  crankAngleDeg: number;
}): WhitworthResult {
  const { fixedDist: d, crankRadius: r, armPinRadius: rp, conrodLength: lc, crankAngleDeg } = params;
  const warnings: string[] = [];
  const O: Point2D = { x: 0, y: 0 };
  const C: Point2D = { x: 0, y: d };

  if (d <= 0 || r <= 0 || rp <= 0 || lc <= 0) {
    return {
      valid: false,
      betaDeg: 0,
      alphaDeg: 0,
      timeRatio: 0,
      slottedAngleDeg: 0,
      ramX: 0,
      effectiveStroke: 0,
      C,
      O,
      A: O,
      P: O,
      R: O,
      warnings: ['All Whitworth link dimensions (d, r, r_p, l_c) must be positive.'],
    };
  }

  if (r <= d) {
    return {
      valid: false,
      betaDeg: 0,
      alphaDeg: 0,
      timeRatio: 0,
      slottedAngleDeg: 0,
      ramX: 0,
      effectiveStroke: 0,
      C,
      O,
      A: O,
      P: O,
      R: O,
      warnings: [`Drag-link Whitworth requires driving crank r (${r} mm) > fixed centre distance d (${d} mm).`],
    };
  }

  const halfBetaRad = Math.acos(d / r);
  const betaDeg = 2 * halfBetaRad * RAD2DEG;
  const alphaDeg = 360 - betaDeg;
  const timeRatio = alphaDeg / Math.max(betaDeg, 1e-9);

  const thRad = crankAngleDeg * DEG2RAD;
  const A: Point2D = { x: C.x + r * Math.cos(thRad), y: C.y + r * Math.sin(thRad) };
  const phiRad = Math.atan2(A.y - O.y, A.x - O.x);
  const slottedAngleDeg = normalizeAngleDeg(phiRad * RAD2DEG);

  // Pin P extends along O->A direction (stroke radius rp)
  const P: Point2D = { x: rp * Math.cos(phiRad), y: rp * Math.sin(phiRad) };

  if (rp >= lc) {
    warnings.push(
      `Arm pin radius r_p (${rp} mm) >= connecting rod l_c (${lc} mm): slider locks before completing full 360° slotted revolution.`
    );
  }

  const dy = P.y;
  if (Math.abs(dy) > lc) {
    warnings.push(`Connecting rod cannot span vertical offset |P_y| = ${Math.abs(dy).toFixed(1)} mm > l_c = ${lc} mm at this phase.`);
    return {
      valid: false,
      betaDeg,
      alphaDeg,
      timeRatio,
      slottedAngleDeg,
      ramX: P.x + lc,
      effectiveStroke: 2 * rp,
      C,
      O,
      A,
      P,
      R: { x: P.x + lc, y: 0 },
      warnings,
    };
  }

  const ramX = P.x + Math.sqrt(Math.max(0, lc * lc - dy * dy));
  return {
    valid: true,
    betaDeg,
    alphaDeg,
    timeRatio,
    slottedAngleDeg,
    ramX,
    effectiveStroke: 2 * rp,
    C,
    O,
    A,
    P,
    R: { x: ramX, y: 0 },
    warnings,
  };
}

export interface EllipticalTrammelResult {
  valid: boolean;
  thetaDeg: number;
  sliderA: Point2D;
  sliderB: Point2D;
  tracerP: Point2D;
  semiMajor: number;
  semiMinor: number;
  warnings: string[];
}

/** Double slider-crank Inversion I: Elliptical Trammel with semi-axes a = BP, b = AP. */
export function solveEllipticalTrammel(params: {
  linkLengthAB: number;
  distFromSliderB: number;
  thetaDeg: number;
}): EllipticalTrammelResult {
  const { linkLengthAB: L, distFromSliderB: a, thetaDeg } = params;
  const warnings: string[] = [];
  if (L <= 0 || a < 0 || a > L) {
    return {
      valid: false,
      thetaDeg,
      sliderA: { x: 0, y: 0 },
      sliderB: { x: 0, y: 0 },
      tracerP: { x: 0, y: 0 },
      semiMajor: 0,
      semiMinor: 0,
      warnings: ['Bar length L must be positive and tracer distance a from slider B must satisfy 0 ≤ a ≤ L.'],
    };
  }
  const b = L - a;
  if (Math.abs(a - b) < 1e-6) {
    warnings.push('Midpoint case (a = b = L/2): ellipse degenerates into an exact circle of radius L/2.');
  } else if (a === 0 || b === 0) {
    warnings.push('Tracer placed directly on a slider pin (degenerate line locus).');
  }
  const th = thetaDeg * DEG2RAD;
  const sliderA: Point2D = { x: L * Math.cos(th), y: 0 };
  const sliderB: Point2D = { x: 0, y: L * Math.sin(th) };
  const tracerP: Point2D = { x: a * Math.cos(th), y: b * Math.sin(th) };
  return {
    valid: true,
    thetaDeg: normalizeAngleDeg(thetaDeg),
    sliderA,
    sliderB,
    tracerP,
    semiMajor: Math.max(a, b),
    semiMinor: Math.min(a, b),
    warnings,
  };
}

export interface OldhamCouplingResult {
  valid: boolean;
  inputAngleDeg: number;
  outputAngleDeg: number;
  velocityRatio: number;
  discCenter: Point2D;
  shaftO1: Point2D;
  shaftO2: Point2D;
  slotSlideSpeedRatio: number;
  warnings: string[];
}

/** Double slider-crank Inversion III: Oldham's Coupling connecting parallel shafts offset by e. */
export function solveOldhamCoupling(params: {
  shaftOffset: number;
  inputAngleDeg: number;
  discRadius: number;
}): OldhamCouplingResult {
  const { shaftOffset: e, inputAngleDeg, discRadius } = params;
  const warnings: string[] = [];
  if (e < 0 || discRadius <= 0) {
    return {
      valid: false,
      inputAngleDeg,
      outputAngleDeg: 0,
      velocityRatio: 1,
      discCenter: { x: 0, y: 0 },
      shaftO1: { x: 0, y: 0 },
      shaftO2: { x: 0, y: 0 },
      slotSlideSpeedRatio: 0,
      warnings: ['Shaft offset e ≥ 0 and disc radius > 0 are required.'],
    };
  }
  if (e >= discRadius) {
    warnings.push('Offset e exceeds or equals disc radius: intermediate disc tongue loses slot engagement.');
  }
  const th = inputAngleDeg * DEG2RAD;
  const discCenter: Point2D = {
    x: (e / 2) * Math.cos(2 * th),
    y: (e / 2) * Math.sin(2 * th),
  };
  const norm = normalizeAngleDeg(inputAngleDeg);
  return {
    valid: true,
    inputAngleDeg: norm,
    outputAngleDeg: norm,
    velocityRatio: 1,
    discCenter,
    shaftO1: { x: -e / 2, y: 0 },
    shaftO2: { x: e / 2, y: 0 },
    slotSlideSpeedRatio: Math.hypot(e * Math.sin(th), e * Math.cos(th)),
    warnings,
  };
}

export interface GenevaResult {
  valid: boolean;
  slotsZ: number;
  crankRadius: number;
  idealCenterDistance: number;
  engagementHalfAngleDeg: number;
  dwellFraction: number;
  motionFraction: number;
  isEngaged: boolean;
  wheelAngleDeg: number;
  omegaRatio: number;
  alphaRatio: number;
  drivePinPos: Point2D;
  wheelCenter: Point2D;
  warnings: string[];
}

/** External Geneva wheel intermittent indexing solver (for Z >= 3 equally spaced radial slots). */
export function solveGenevaMechanism(params: {
  slotsZ: number;
  crankRadius: number;
  driveAngleDeg: number;
}): GenevaResult {
  const { slotsZ: Z, crankRadius: R, driveAngleDeg } = params;
  const warnings: string[] = [];
  if (!Number.isInteger(Z) || Z < 3 || R <= 0) {
    return {
      valid: false,
      slotsZ: Z,
      crankRadius: R,
      idealCenterDistance: 0,
      engagementHalfAngleDeg: 0,
      dwellFraction: 0,
      motionFraction: 0,
      isEngaged: false,
      wheelAngleDeg: 0,
      omegaRatio: 0,
      alphaRatio: 0,
      drivePinPos: { x: 0, y: 0 },
      wheelCenter: { x: 0, y: 0 },
      warnings: ['External Geneva wheel requires integer slots Z ≥ 3 and crank radius R > 0.'],
    };
  }
  const mu = Math.sin(Math.PI / Z);
  const C = R / mu;
  const alpha0Rad = Math.PI / 2 - Math.PI / Z;
  const alpha0Deg = alpha0Rad * RAD2DEG;
  const motionFraction = (Z - 2) / (2 * Z);
  const dwellFraction = (Z + 2) / (2 * Z);

  const thDeg = ((driveAngleDeg % 360) + 540) % 360 - 180;
  const thRad = thDeg * DEG2RAD;
  const isEngaged = Math.abs(thDeg) <= alpha0Deg + 1e-9;

  let wheelAngleDeg = 0;
  let omegaRatio = 0;
  let alphaRatio = 0;
  if (isEngaged) {
    const betaRad = Math.atan2(mu * Math.sin(thRad), 1 - mu * Math.cos(thRad));
    wheelAngleDeg = -betaRad * RAD2DEG;
    const denom = 1 - 2 * mu * Math.cos(thRad) + mu * mu;
    omegaRatio = -(mu * Math.cos(thRad) - mu * mu) / denom;
    alphaRatio = (mu * (1 - mu * mu) * Math.sin(thRad)) / (denom * denom);
  } else {
    wheelAngleDeg = thDeg > 0 ? -(180 / Z) : 180 / Z;
  }

  if (Z === 3) {
    warnings.push('Z = 3 external Geneva produces high peak acceleration and narrow slot wall strength.');
  }

  return {
    valid: true,
    slotsZ: Z,
    crankRadius: R,
    idealCenterDistance: C,
    engagementHalfAngleDeg: alpha0Deg,
    dwellFraction,
    motionFraction,
    isEngaged,
    wheelAngleDeg,
    omegaRatio,
    alphaRatio,
    drivePinPos: { x: R * Math.cos(thRad), y: R * Math.sin(thRad) },
    wheelCenter: { x: C, y: 0 },
    warnings,
  };
}

export interface AckermannResult {
  valid: boolean;
  innerAngleDeg: number;
  outerAngleDeg: number;
  turningRadiusMidMm: number;
  innerWheelRadiusMm: number;
  outerWheelRadiusMm: number;
  idealCotDifference: number;
  warnings: string[];
}

/** Exact Ackermann geometric steering relation: cot(delta_o) - cot(delta_i) = trackWidth / wheelbase. */
export function solveAckermannSteering(params: {
  wheelbaseL: number;
  trackWidthW: number;
  innerAngleDeg: number;
}): AckermannResult {
  const { wheelbaseL: L, trackWidthW: W, innerAngleDeg } = params;
  const warnings: string[] = [];
  if (L <= 0 || W <= 0 || innerAngleDeg < 0 || innerAngleDeg >= 85) {
    return {
      valid: false,
      innerAngleDeg,
      outerAngleDeg: 0,
      turningRadiusMidMm: Infinity,
      innerWheelRadiusMm: Infinity,
      outerWheelRadiusMm: Infinity,
      idealCotDifference: 0,
      warnings: ['Wheelbase L > 0, track width W > 0, and 0° ≤ δ_i < 85° are required.'],
    };
  }
  if (innerAngleDeg < 0.05) {
    return {
      valid: true,
      innerAngleDeg: 0,
      outerAngleDeg: 0,
      turningRadiusMidMm: Infinity,
      innerWheelRadiusMm: Infinity,
      outerWheelRadiusMm: Infinity,
      idealCotDifference: W / L,
      warnings,
    };
  }
  const cotI = 1 / Math.tan(innerAngleDeg * DEG2RAD);
  const cotO = cotI + W / L;
  const outerAngleDeg = Math.atan(1 / cotO) * RAD2DEG;
  const innerRearR = L * cotI;
  const outerRearR = L * cotO;
  const turningRadiusMidMm = Math.hypot(L / 2, innerRearR + W / 2);

  if (innerAngleDeg > 45) {
    warnings.push('Extreme lock angle (> 45°): verify wheel arch clearance and tie-rod transmission angle.');
  }

  return {
    valid: true,
    innerAngleDeg,
    outerAngleDeg,
    turningRadiusMidMm,
    innerWheelRadiusMm: innerRearR,
    outerWheelRadiusMm: outerRearR,
    idealCotDifference: W / L,
    warnings,
  };
}

export interface ParallelLegSolution {
  basePin: Point2D;
  elbowPin: Point2D;
  platformPin: Point2D;
  elbowAngleDeg: number;
  isReachable: boolean;
}

export interface PlanarParallel3RRRResult {
  valid: boolean;
  legs: ParallelLegSolution[];
  platformVertices: [Point2D, Point2D, Point2D];
  forwardJacobianDet: number;
  singularityIndex: number;
  isSingular: boolean;
  warnings: string[];
}

/**
 * Inverse kinematics & Type I/Type II singularity evaluator for a symmetric Planar 3-RRR Parallel Robot.
 * Planar mobility M = 3(8 - 1) - 2(9) = 3 DOF (3 actuated base joints -> {x, y, phi}).
 */
export function solvePlanarParallelRobot(params: {
  baseRadius: number;
  platformRadius: number;
  L1: number;
  L2: number;
  x: number;
  y: number;
  phiDeg: number;
}): PlanarParallel3RRRResult {
  const { baseRadius: Rb, platformRadius: rp, L1, L2, x, y, phiDeg } = params;
  const warnings: string[] = [];
  const baseAnglesDeg = [210, 330, 90];

  if (Rb <= 0 || rp <= 0 || L1 <= 0 || L2 <= 0) {
    const z: Point2D = { x: 0, y: 0 };
    return {
      valid: false,
      legs: [],
      platformVertices: [z, z, z],
      forwardJacobianDet: 0,
      singularityIndex: 0,
      isSingular: true,
      warnings: ['Base radius, platform radius, and leg link lengths must be strictly positive.'],
    };
  }

  const phiRad = phiDeg * DEG2RAD;
  const legs: ParallelLegSolution[] = [];
  const rows: [number, number, number][] = [];
  let allReachable = true;

  for (let i = 0; i < 3; i++) {
    const psi = baseAnglesDeg[i] * DEG2RAD;
    const basePin: Point2D = { x: Rb * Math.cos(psi), y: Rb * Math.sin(psi) };
    const localVec: Point2D = {
      x: rp * Math.cos(psi + phiRad),
      y: rp * Math.sin(psi + phiRad),
    };
    const platformPin: Point2D = { x: x + localVec.x, y: y + localVec.y };

    const dx = platformPin.x - basePin.x;
    const dy = platformPin.y - basePin.y;
    const dist = Math.hypot(dx, dy);

    if (dist > L1 + L2 - 1e-6 || dist < Math.abs(L1 - L2) + 1e-6) {
      allReachable = false;
      warnings.push(`Leg ${i + 1} unreachable: target span ${dist.toFixed(1)} mm outside [${Math.abs(L1 - L2).toFixed(1)}, ${(L1 + L2).toFixed(1)}] mm.`);
      legs.push({ basePin, elbowPin: basePin, platformPin, elbowAngleDeg: 0, isReachable: false });
      rows.push([1, 0, 0]);
      continue;
    }

    const cosTh = Math.max(-1, Math.min(1, (dist * dist + L1 * L1 - L2 * L2) / (2 * dist * L1)));
    const beta = Math.acos(cosTh);
    const dir = Math.atan2(dy, dx);
    const q1 = dir - beta;
    const elbowPin: Point2D = { x: basePin.x + L1 * Math.cos(q1), y: basePin.y + L1 * Math.sin(q1) };

    const uX = (platformPin.x - elbowPin.x) / L2;
    const uY = (platformPin.y - elbowPin.y) / L2;
    const v1x = (elbowPin.x - basePin.x) / L1;
    const v1y = (elbowPin.y - basePin.y) / L1;
    const elbowCross = v1x * uY - v1y * uX;
    const elbowDot = v1x * uX + v1y * uY;
    const elbowAngleDeg = Math.atan2(elbowCross, elbowDot) * RAD2DEG;

    if (Math.abs(elbowCross) < 0.08) {
      warnings.push(`Leg ${i + 1} near Type I (boundary/serial) singularity (elbow ${elbowAngleDeg.toFixed(1)}°).`);
    }

    const torqueNorm = (localVec.x * uY - localVec.y * uX) / rp;
    rows.push([uX, uY, torqueNorm]);
    legs.push({ basePin, elbowPin, platformPin, elbowAngleDeg, isReachable: true });
  }

  const [r0, r1, r2] = rows;
  const det =
    r0[0] * (r1[1] * r2[2] - r1[2] * r2[1]) -
    r0[1] * (r1[0] * r2[2] - r1[2] * r2[0]) +
    r0[2] * (r1[0] * r2[1] - r1[1] * r2[0]);

  const singularityIndex = Math.abs(det);
  const isSingular = !allReachable || singularityIndex < 0.12;
  if (allReachable && singularityIndex < 0.12) {
    warnings.push(
      `Parallel Type II singularity proximity (|det J_x| = ${singularityIndex.toFixed(3)}): passive links approach concurrency, causing uncontrolled twist DOF.`
    );
  }

  return {
    valid: allReachable,
    legs,
    platformVertices: [
      legs[0]?.platformPin ?? { x: 0, y: 0 },
      legs[1]?.platformPin ?? { x: 0, y: 0 },
      legs[2]?.platformPin ?? { x: 0, y: 0 },
    ],
    forwardJacobianDet: det,
    singularityIndex,
    isSingular,
    warnings,
  };
}
