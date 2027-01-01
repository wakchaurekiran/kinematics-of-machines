/**
 * Deterministic Planar Kinematic Solvers for the "Real-World Mechanisms" Lab
 * (References: Myszka Ch. 1 Figs. 1.14, 1.15, 1.16, 1.19, 1.21, 1.23)
 *
 * ZERO React or DOM dependencies.
 * All link dimensions provided as defaults are illustrative engineering dimensions
 * tuned for continuous, collision-free planar motion across valid input intervals.
 */

export interface Vec2 {
  x: number;
  y: number;
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export function normDeg(deg: number): number {
  const r = deg % 360;
  return r < 0 ? r + 360 : r;
}

/** Exact closed-form two-circle intersection: returns point B at distance r1 from p1 and r2 from p2. */
export function intersectCircles(
  p1: Vec2,
  r1: number,
  p2: Vec2,
  r2: number,
  branch: 1 | -1 = 1
): { point: Vec2 | null; separation: number; collinearitySin: number } {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const d = Math.hypot(dx, dy);
  if (d < 1e-9 || r1 <= 0 || r2 <= 0) {
    return { point: null, separation: d, collinearitySin: 0 };
  }
  if (d >= r1 + r2 - 1e-7 || d <= Math.abs(r1 - r2) + 1e-7) {
    return { point: null, separation: d, collinearitySin: 0 };
  }
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const hSq = Math.max(0, r1 * r1 - a * a);
  const h = Math.sqrt(hSq);
  const xm = p1.x + (a * dx) / d;
  const ym = p1.y + (a * dy) / d;
  const point: Vec2 = {
    x: xm - (branch * h * dy) / d,
    y: ym + (branch * h * dx) / d,
  };
  const cosGam = Math.max(-1, Math.min(1, (r1 * r1 + r2 * r2 - d * d) / (2 * r1 * r2)));
  const sinGam = Math.sqrt(Math.max(0, 1 - cosGam * cosGam));
  return { point, separation: d, collinearitySin: sinGam };
}

export interface KutzbachBreakdown {
  linksL: number;
  revoluteJ: number;
  prismaticJ: number;
  j1Total: number;
  higherPairsJ2: number;
  rawMobility: number;
  passiveOrRedundantDof: number;
  effectiveMobility: number;
  notes: string[];
}

export function computeKutzbach(
  linksL: number,
  revoluteJ: number,
  prismaticJ: number,
  higherPairsJ2: number,
  passiveOrRedundantDof = 0,
  notes: string[] = []
): KutzbachBreakdown {
  const j1Total = revoluteJ + prismaticJ;
  const rawMobility = 3 * (linksL - 1) - 2 * j1Total - higherPairsJ2;
  const effectiveMobility = rawMobility - passiveOrRedundantDof;
  return {
    linksL,
    revoluteJ,
    prismaticJ,
    j1Total,
    higherPairsJ2,
    rawMobility,
    passiveOrRedundantDof,
    effectiveMobility,
    notes,
  };
}

// ============================================================================
// A. AUTOMOBILE BONNET OPENING MECHANISM (Figure 1.14) — 4R Four-Bar, M = 1
// ============================================================================

export interface BonnetParams {
  L1: number; // Ground pivot span O2-O4 (mm)
  L2: number; // Front link O2-A (mm)
  L3: number; // Coupler span A-B on bonnet (mm)
  L4: number; // Rear link O4-B (mm)
  theta2Deg: number; // Input front link angle (closed ~148 deg -> open ~72 deg)
  omega2RadS?: number; // Input angular rate rad/s
  alpha2RadS2?: number; // Input angular accel rad/s^2
  bonnetTipOffset?: number; // Distance along Link 3 forward of A toward bonnet front tip (mm)
}

export interface BonnetState {
  valid: boolean;
  O2: Vec2;
  O4: Vec2;
  A: Vec2;
  B: Vec2;
  bonnetFrontTip: Vec2;
  bonnetRearTail: Vec2;
  theta2Deg: number;
  theta3Deg: number;
  theta4Deg: number;
  transmissionAngleDeg: number;
  omega3: number;
  omega4: number;
  alpha3: number;
  alpha4: number;
  tipVelocity: Vec2;
  tipSpeed: number;
  tipAccelMag: number;
  loopResidualMm: number;
  warnings: string[];
}

function solveBonnetPosOnly(params: BonnetParams): {
  valid: boolean;
  O2: Vec2;
  O4: Vec2;
  A: Vec2;
  B: Vec2;
  bonnetFrontTip: Vec2;
  bonnetRearTail: Vec2;
  th2: number;
  th3: number;
  th4: number;
  gammaDeg: number;
  residual: number;
} {
  const { L1, L2, L3, L4, theta2Deg, bonnetTipOffset = 220 } = params;
  const O2: Vec2 = { x: 0, y: 0 };
  const O4: Vec2 = { x: L1, y: 0 };
  const th2 = theta2Deg * DEG2RAD;
  const A: Vec2 = { x: L2 * Math.cos(th2), y: L2 * Math.sin(th2) };
  const hit = intersectCircles(A, L3, O4, L4, 1);
  if (!hit.point) {
    return {
      valid: false,
      O2,
      O4,
      A,
      B: O4,
      bonnetFrontTip: A,
      bonnetRearTail: O4,
      th2,
      th3: 0,
      th4: 0,
      gammaDeg: 0,
      residual: 999,
    };
  }
  const B = hit.point;
  const th3 = Math.atan2(B.y - A.y, B.x - A.x);
  const th4 = Math.atan2(B.y - O4.y, B.x - O4.x);
  const cosG = Math.max(-1, Math.min(1, (L3 * L3 + L4 * L4 - hit.separation * hit.separation) / (2 * L3 * L4)));
  const gammaDeg = Math.acos(cosG) * RAD2DEG;

  // Hood plate rides rigidly on Link 3: rear tail sits 65 mm behind B, front tip reaches ahead of A
  const ux = Math.cos(th3);
  const uy = Math.sin(th3);
  const bonnetFrontTip: Vec2 = { x: A.x - bonnetTipOffset * ux, y: A.y - bonnetTipOffset * uy };
  const bonnetRearTail: Vec2 = { x: B.x + 65 * ux, y: B.y + 65 * uy };
  const res = Math.abs(Math.hypot(B.x - A.x, B.y - A.y) - L3) + Math.abs(Math.hypot(B.x - O4.x, B.y - O4.y) - L4);
  return { valid: true, O2, O4, A, B, bonnetFrontTip, bonnetRearTail, th2, th3, th4, gammaDeg, residual: res };
}

function unwrapDelta(a1: number, a0: number): number {
  let d = a1 - a0;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return d;
}

export function solveBonnetMechanism(params: BonnetParams): BonnetState {
  const { omega2RadS = 1.2, alpha2RadS2 = 0 } = params;
  const warnings: string[] = [];
  const base = solveBonnetPosOnly(params);
  if (!base.valid) {
    warnings.push(
      `Bonnet linkage cannot assemble at θ₂ = ${params.theta2Deg.toFixed(1)}°. Adjust opening angle or link lengths.`
    );
    return {
      valid: false,
      O2: base.O2,
      O4: base.O4,
      A: base.A,
      B: base.B,
      bonnetFrontTip: base.bonnetFrontTip,
      bonnetRearTail: base.bonnetRearTail,
      theta2Deg: params.theta2Deg,
      theta3Deg: 0,
      theta4Deg: 0,
      transmissionAngleDeg: 0,
      omega3: 0,
      omega4: 0,
      alpha3: 0,
      alpha4: 0,
      tipVelocity: { x: 0, y: 0 },
      tipSpeed: 0,
      tipAccelMag: 0,
      loopResidualMm: base.residual,
      warnings,
    };
  }

  // Numerical central-difference kinematic derivatives wrt th2 (exact chain rule: d/dt = omega2 * d/dth2)
  const hDeg = 0.05;
  const hRad = hDeg * DEG2RAD;
  const plus = solveBonnetPosOnly({ ...params, theta2Deg: params.theta2Deg + hDeg });
  const minus = solveBonnetPosOnly({ ...params, theta2Deg: params.theta2Deg - hDeg });

  let dth3 = 0;
  let dth4 = 0;
  let ddth3 = 0;
  let ddth4 = 0;
  let vxNorm = 0;
  let vyNorm = 0;
  let axNorm = 0;
  let ayNorm = 0;

  if (plus.valid && minus.valid) {
    dth3 = unwrapDelta(plus.th3, minus.th3) / (2 * hRad);
    dth4 = unwrapDelta(plus.th4, minus.th4) / (2 * hRad);
    ddth3 = (unwrapDelta(plus.th3, base.th3) - unwrapDelta(base.th3, minus.th3)) / (hRad * hRad);
    ddth4 = (unwrapDelta(plus.th4, base.th4) - unwrapDelta(base.th4, minus.th4)) / (hRad * hRad);
    vxNorm = (plus.bonnetFrontTip.x - minus.bonnetFrontTip.x) / (2 * hRad);
    vyNorm = (plus.bonnetFrontTip.y - minus.bonnetFrontTip.y) / (2 * hRad);
    axNorm = (plus.bonnetFrontTip.x - 2 * base.bonnetFrontTip.x + minus.bonnetFrontTip.x) / (hRad * hRad);
    ayNorm = (plus.bonnetFrontTip.y - 2 * base.bonnetFrontTip.y + minus.bonnetFrontTip.y) / (hRad * hRad);
  } else {
    warnings.push('Input θ₂ is right at extreme limit boundary; derivatives one-sided clamped.');
  }

  const omega3 = omega2RadS * dth3;
  const omega4 = omega2RadS * dth4;
  const alpha3 = omega2RadS * omega2RadS * ddth3 + alpha2RadS2 * dth3;
  const alpha4 = omega2RadS * omega2RadS * ddth4 + alpha2RadS2 * dth4;

  const tipVelocity: Vec2 = { x: omega2RadS * vxNorm, y: omega2RadS * vyNorm };
  const tipAx = omega2RadS * omega2RadS * axNorm + alpha2RadS2 * vxNorm;
  const tipAy = omega2RadS * omega2RadS * ayNorm + alpha2RadS2 * vyNorm;

  if (base.gammaDeg < 35 || base.gammaDeg > 145) {
    warnings.push(`Transmission angle γ = ${base.gammaDeg.toFixed(1)}° approaches toggle lock limit (<35° or >145°).`);
  }

  return {
    valid: true,
    O2: base.O2,
    O4: base.O4,
    A: base.A,
    B: base.B,
    bonnetFrontTip: base.bonnetFrontTip,
    bonnetRearTail: base.bonnetRearTail,
    theta2Deg: params.theta2Deg,
    theta3Deg: normDeg(base.th3 * RAD2DEG),
    theta4Deg: normDeg(base.th4 * RAD2DEG),
    transmissionAngleDeg: base.gammaDeg,
    omega3,
    omega4,
    alpha3,
    alpha4,
    tipVelocity,
    tipSpeed: Math.hypot(tipVelocity.x, tipVelocity.y),
    tipAccelMag: Math.hypot(tipAx, tipAy),
    loopResidualMm: base.residual,
    warnings,
  };
}

// ============================================================================
// B. DOOR DAMPER MECHANISM (Figure 1.15) — Overhead 4R, Overlap Gain, M = 1
// ============================================================================

export interface DoorDamperParams {
  O4x: number; // Damper shaft X relative to door hinge O2=(0,0) (mm), default -42
  O4y: number; // Damper shaft Y relative to door hinge (mm), default -38
  L2: number; // Door arm radius O2-A (mm), default 82
  L3: number; // Connecting arm A-B (mm), default 76
  L4: number; // Damper arm O4-B (mm), default 128
  doorLength: number; // Full door leaf length from O2 (mm), default 260
  doorAngleDeg: number; // θ2: -90° (closed along wall frame) .. +25° (wide open 115°)
  omega2RadS?: number;
}

export interface DoorDamperState {
  valid: boolean;
  O2: Vec2;
  O4: Vec2;
  A: Vec2;
  B: Vec2;
  doorTip: Vec2;
  doorAngleDeg: number;
  openAmountDeg: number; // 0° = shut, 115° = open
  theta3Deg: number;
  theta4Deg: number;
  velocityRatioW4OverW2: number; // Geometric kinematics ratio dθ4/dθ2
  omega4: number;
  alpha4: number;
  overlapAngleDeg: number; // Angle between links 3 & 4 (small => near overlapped)
  effectiveDampingFactor: number; // Reflected damping boost k4^2 (for optional simplified dynamic model)
  loopResidualMm: number;
  warnings: string[];
}

function solveDamperPosOnly(params: DoorDamperParams): {
  valid: boolean;
  O2: Vec2;
  O4: Vec2;
  A: Vec2;
  B: Vec2;
  doorTip: Vec2;
  th2: number;
  th3: number;
  th4: number;
  overlapDeg: number;
  residual: number;
} {
  const { O4x, O4y, L2, L3, L4, doorLength, doorAngleDeg } = params;
  const O2: Vec2 = { x: 0, y: 0 };
  const O4: Vec2 = { x: O4x, y: O4y };
  const th2 = doorAngleDeg * DEG2RAD;
  const A: Vec2 = { x: L2 * Math.cos(th2), y: L2 * Math.sin(th2) };
  const doorTip: Vec2 = { x: doorLength * Math.cos(th2), y: doorLength * Math.sin(th2) };
  const hit = intersectCircles(A, L3, O4, L4, -1);
  if (!hit.point) {
    return { valid: false, O2, O4, A, B: O4, doorTip, th2, th3: 0, th4: 0, overlapDeg: 0, residual: 999 };
  }
  const B = hit.point;
  const th3 = Math.atan2(B.y - A.y, B.x - A.x);
  const th4 = Math.atan2(B.y - O4.y, B.x - O4.x);
  const diff = Math.abs(th3 - th4) % Math.PI;
  const overlapDeg = Math.min(diff, Math.PI - diff) * RAD2DEG;
  const residual = Math.abs(Math.hypot(B.x - A.x, B.y - A.y) - L3) + Math.abs(Math.hypot(B.x - O4.x, B.y - O4.y) - L4);
  return { valid: true, O2, O4, A, B, doorTip, th2, th3, th4, overlapDeg, residual };
}

export function solveDoorDamperMechanism(params: DoorDamperParams): DoorDamperState {
  const { omega2RadS = -0.8 } = params; // Closing direction is negative theta2 toward -90°
  const warnings: string[] = [];
  const base = solveDamperPosOnly(params);
  const openAmountDeg = Math.max(0, params.doorAngleDeg + 90);

  if (!base.valid) {
    warnings.push('Door damper linkage cannot close for current dimensions/angle.');
    return {
      valid: false,
      O2: base.O2,
      O4: base.O4,
      A: base.A,
      B: base.B,
      doorTip: base.doorTip,
      doorAngleDeg: params.doorAngleDeg,
      openAmountDeg,
      theta3Deg: 0,
      theta4Deg: 0,
      velocityRatioW4OverW2: 0,
      omega4: 0,
      alpha4: 0,
      overlapAngleDeg: 0,
      effectiveDampingFactor: 0,
      loopResidualMm: base.residual,
      warnings,
    };
  }

  const sin34 = Math.sin(base.th3 - base.th4);
  const sin32 = Math.sin(base.th3 - base.th2);
  const k4Exact = Math.abs(sin34) > 1e-6 ? (params.L2 * sin32) / (params.L4 * sin34) : 0;

  const hDeg = 0.05;
  const hRad = hDeg * DEG2RAD;
  const plus = solveDamperPosOnly({ ...params, doorAngleDeg: params.doorAngleDeg + hDeg });
  const minus = solveDamperPosOnly({ ...params, doorAngleDeg: params.doorAngleDeg - hDeg });
  let ddth4 = 0;
  if (plus.valid && minus.valid) {
    ddth4 = (unwrapDelta(plus.th4, base.th4) - unwrapDelta(base.th4, minus.th4)) / (hRad * hRad);
  }

  const omega4 = k4Exact * omega2RadS;
  const alpha4 = omega2RadS * omega2RadS * ddth4;

  if (base.overlapDeg < 22) {
    warnings.push(
      `Links 3 & 4 overlapped angle = ${base.overlapDeg.toFixed(1)}° near closed latch: |ω₄/ω₂| surges to ${Math.abs(k4Exact).toFixed(2)}×, multiplying viscous closing resistance!`
    );
  }

  return {
    valid: true,
    O2: base.O2,
    O4: base.O4,
    A: base.A,
    B: base.B,
    doorTip: base.doorTip,
    doorAngleDeg: params.doorAngleDeg,
    openAmountDeg,
    theta3Deg: normDeg(base.th3 * RAD2DEG),
    theta4Deg: normDeg(base.th4 * RAD2DEG),
    velocityRatioW4OverW2: k4Exact,
    omega4,
    alpha4,
    overlapAngleDeg: base.overlapDeg,
    effectiveDampingFactor: k4Exact * k4Exact,
    loopResidualMm: base.residual,
    warnings,
  };
}

/** Optional simplified dynamic closing integrator: J*ddth2 = -tau_spring - c * k4(th2)^2 * w2 */
export function stepDoorDamperDynamic(
  params: DoorDamperParams,
  omega2: number,
  springTorqueNm: number,
  rotaryDampingC: number,
  doorInertiaJ: number,
  dt: number
): { nextAngleDeg: number; nextOmega2: number } {
  const s = solveDoorDamperMechanism({ ...params, omega2RadS: omega2 });
  const k4Sq = s.valid ? Math.min(25, s.effectiveDampingFactor) : 1;
  // Door closes toward -90 deg (negative direction)
  const netTorque = -Math.abs(springTorqueNm) - rotaryDampingC * k4Sq * omega2;
  const alpha = netTorque / Math.max(doorInertiaJ, 0.1);
  let nextOmega = omega2 + alpha * dt;
  let nextAngle = params.doorAngleDeg + nextOmega * RAD2DEG * dt;
  if (nextAngle <= -90) {
    nextAngle = -90;
    nextOmega = 0;
  }
  return { nextAngleDeg: nextAngle, nextOmega2: nextOmega };
}

// ============================================================================
// C. HYDRAULIC FRONT LOADER (Figure 1.16) — L = 9, 9R + 2P = 11 J1, M = 2
// ============================================================================

export interface FrontLoaderParams {
  liftExtMm: number; // Boom lift cylinder overall pin-to-pin length s1 (mm), valid ~ 90..158
  tiltExtMm: number; // Bucket tilt cylinder overall pin-to-pin length s2 (mm), valid ~ 52..88
  liftRateMmS?: number;
  tiltRateMmS?: number;
}

export interface FrontLoaderState {
  valid: boolean;
  O_boom: Vec2; // Frame upper boom pivot R(1,4)
  O_lift: Vec2; // Frame lower lift cylinder pivot R(1,2)
  P_liftLug: Vec2; // Boom lift lug R(3,4)
  P_tiltBase: Vec2; // Boom tilt cylinder lug R(4,5)
  P_rockerPivot: Vec2; // Boom rocker pivot R(4,7)
  K_678: Vec2; // Coincident ternary pin shared by rod 6, rocker 7 & coupler 8!
  T_boomTip: Vec2; // Shovel pivot at boom tip R(4,9)
  B_bucketLug: Vec2; // Coupler-to-bucket pin R(8,9)
  shovelEdge: Vec2; // Cutting edge tip of Link 9 shovel
  shovelHeel: Vec2; // Upper back edge of Link 9 shovel
  liftExtMm: number;
  tiltExtMm: number;
  boomAngleDeg: number; // Link 4 angle wrt horizontal
  shovelAngleDeg: number; // Link 9 cutting floor angle wrt horizontal
  rockerAngleDeg: number; // Link 7 angle wrt horizontal
  shovelTipVel: Vec2;
  shovelTipSpeed: number;
  shovelTipAccelMag: number;
  boomAngularVel: number;
  shovelAngularVel: number;
  loopResidualMm: number;
  warnings: string[];
}

function solveLoaderPosOnly(liftExtMm: number, tiltExtMm: number) {
  const O_boom: Vec2 = { x: 0, y: 125 };
  const O_lift: Vec2 = { x: 8, y: 42 };
  const L_boom = 265;
  const rLiftLug = 115;
  const liftLugRelRad = -16 * DEG2RAD;

  // Solve Boom angle from lift cylinder length s1 using triangle (O_boom, O_lift, P_liftLug)
  const hitLift = intersectCircles(O_boom, rLiftLug, O_lift, liftExtMm, 1);
  if (!hitLift.point) {
    return { valid: false, O_boom, O_lift, P_liftLug: O_boom, P_tiltBase: O_boom, P_rockerPivot: O_boom, K_678: O_boom, T_boomTip: O_boom, B_bucketLug: O_boom, shovelEdge: O_boom, shovelHeel: O_boom, th4: 0, th7: 0, th9: 0, residual: 999 };
  }
  const P_liftLug = hitLift.point;
  const th4 = Math.atan2(P_liftLug.y - O_boom.y, P_liftLug.x - O_boom.x) - liftLugRelRad;

  const toWorld = (lx: number, ly: number): Vec2 => ({
    x: O_boom.x + lx * Math.cos(th4) - ly * Math.sin(th4),
    y: O_boom.y + lx * Math.sin(th4) + ly * Math.cos(th4),
  });

  // Boom-local lug coordinates (matching Fig 1.16 proportions)
  const ctLocal = { x: 148 * Math.cos(8 * DEG2RAD), y: 148 * Math.sin(8 * DEG2RAD) };
  const prLocal = { x: 190 * Math.cos(-7 * DEG2RAD), y: 190 * Math.sin(-7 * DEG2RAD) };
  const tbLocal = { x: L_boom, y: 0 };

  const K_hit = intersectCircles(ctLocal, tiltExtMm, prLocal, 44, 1);
  if (!K_hit.point) {
    const T_boomTip = toWorld(tbLocal.x, tbLocal.y);
    return { valid: false, O_boom, O_lift, P_liftLug, P_tiltBase: toWorld(ctLocal.x, ctLocal.y), P_rockerPivot: toWorld(prLocal.x, prLocal.y), K_678: T_boomTip, T_boomTip, B_bucketLug: T_boomTip, shovelEdge: T_boomTip, shovelHeel: T_boomTip, th4, th7: 0, th9: 0, residual: 999 };
  }
  const K_loc = K_hit.point;
  const B_hit = intersectCircles(K_loc, 68, tbLocal, 44, 1);
  if (!B_hit.point) {
    const T_boomTip = toWorld(tbLocal.x, tbLocal.y);
    return { valid: false, O_boom, O_lift, P_liftLug, P_tiltBase: toWorld(ctLocal.x, ctLocal.y), P_rockerPivot: toWorld(prLocal.x, prLocal.y), K_678: toWorld(K_loc.x, K_loc.y), T_boomTip, B_bucketLug: T_boomTip, shovelEdge: T_boomTip, shovelHeel: T_boomTip, th4, th7: 0, th9: 0, residual: 999 };
  }

  const B_loc = B_hit.point;
  const P_tiltBase = toWorld(ctLocal.x, ctLocal.y);
  const P_rockerPivot = toWorld(prLocal.x, prLocal.y);
  const K_678 = toWorld(K_loc.x, K_loc.y);
  const T_boomTip = toWorld(tbLocal.x, tbLocal.y);
  const B_bucketLug = toWorld(B_loc.x, B_loc.y);

  const th7 = Math.atan2(K_678.y - P_rockerPivot.y, K_678.x - P_rockerPivot.x);
  // Bucket cutting floor runs ~ -118 deg clockwise from lug direction T->B_bucketLug
  const thTB = Math.atan2(B_bucketLug.y - T_boomTip.y, B_bucketLug.x - T_boomTip.x);
  const th9 = thTB - 118 * DEG2RAD;
  const shovelEdge: Vec2 = { x: T_boomTip.x + 76 * Math.cos(th9), y: T_boomTip.y + 76 * Math.sin(th9) };
  const shovelHeel: Vec2 = { x: B_bucketLug.x + 28 * Math.cos(th9 + 0.55), y: B_bucketLug.y + 28 * Math.sin(th9 + 0.55) };

  const residual =
    Math.abs(Math.hypot(P_liftLug.x - O_lift.x, P_liftLug.y - O_lift.y) - liftExtMm) +
    Math.abs(Math.hypot(K_678.x - P_tiltBase.x, K_678.y - P_tiltBase.y) - tiltExtMm) +
    Math.abs(Math.hypot(K_678.x - P_rockerPivot.x, K_678.y - P_rockerPivot.y) - 44) +
    Math.abs(Math.hypot(B_bucketLug.x - K_678.x, B_bucketLug.y - K_678.y) - 68) +
    Math.abs(Math.hypot(B_bucketLug.x - T_boomTip.x, B_bucketLug.y - T_boomTip.y) - 44);

  return { valid: true, O_boom, O_lift, P_liftLug, P_tiltBase, P_rockerPivot, K_678, T_boomTip, B_bucketLug, shovelEdge, shovelHeel, th4, th7, th9, residual };
}

export function solveFrontLoaderMechanism(params: FrontLoaderParams): FrontLoaderState {
  const { liftExtMm, tiltExtMm, liftRateMmS = 12, tiltRateMmS = 0 } = params;
  const warnings: string[] = [];
  const base = solveLoaderPosOnly(liftExtMm, tiltExtMm);

  if (!base.valid) {
    warnings.push(
      `Cylinder stroke out of geometric reach (s₁=${liftExtMm.toFixed(1)} mm, s₂=${tiltExtMm.toFixed(1)} mm). Valid range: s₁ ∈ [90, 158] mm, s₂ ∈ [54, 86] mm.`
    );
    return {
      valid: false,
      O_boom: base.O_boom,
      O_lift: base.O_lift,
      P_liftLug: base.P_liftLug,
      P_tiltBase: base.P_tiltBase,
      P_rockerPivot: base.P_rockerPivot,
      K_678: base.K_678,
      T_boomTip: base.T_boomTip,
      B_bucketLug: base.B_bucketLug,
      shovelEdge: base.shovelEdge,
      shovelHeel: base.shovelHeel,
      liftExtMm,
      tiltExtMm,
      boomAngleDeg: 0,
      shovelAngleDeg: 0,
      rockerAngleDeg: 0,
      shovelTipVel: { x: 0, y: 0 },
      shovelTipSpeed: 0,
      shovelTipAccelMag: 0,
      boomAngularVel: 0,
      shovelAngularVel: 0,
      loopResidualMm: base.residual,
      warnings,
    };
  }

  // Numerical Jacobian wrt s1 and s2
  const ds = 0.2;
  const p1 = solveLoaderPosOnly(liftExtMm + ds, tiltExtMm);
  const m1 = solveLoaderPosOnly(liftExtMm - ds, tiltExtMm);
  const p2 = solveLoaderPosOnly(liftExtMm, tiltExtMm + ds);
  const m2 = solveLoaderPosOnly(liftExtMm, tiltExtMm - ds);

  let vx = 0, vy = 0, ax = 0, ay = 0, w4 = 0, w9 = 0;
  if (p1.valid && m1.valid) {
    const dx1 = (p1.shovelEdge.x - m1.shovelEdge.x) / (2 * ds);
    const dy1 = (p1.shovelEdge.y - m1.shovelEdge.y) / (2 * ds);
    const ddx1 = (p1.shovelEdge.x - 2 * base.shovelEdge.x + m1.shovelEdge.x) / (ds * ds);
    const ddy1 = (p1.shovelEdge.y - 2 * base.shovelEdge.y + m1.shovelEdge.y) / (ds * ds);
    vx += dx1 * liftRateMmS;
    vy += dy1 * liftRateMmS;
    ax += ddx1 * liftRateMmS * liftRateMmS;
    ay += ddy1 * liftRateMmS * liftRateMmS;
    w4 += (unwrapDelta(p1.th4, m1.th4) / (2 * ds)) * liftRateMmS;
    w9 += (unwrapDelta(p1.th9, m1.th9) / (2 * ds)) * liftRateMmS;
  }
  if (p2.valid && m2.valid) {
    const dx2 = (p2.shovelEdge.x - m2.shovelEdge.x) / (2 * ds);
    const dy2 = (p2.shovelEdge.y - m2.shovelEdge.y) / (2 * ds);
    const ddx2 = (p2.shovelEdge.x - 2 * base.shovelEdge.x + m2.shovelEdge.x) / (ds * ds);
    const ddy2 = (p2.shovelEdge.y - 2 * base.shovelEdge.y + m2.shovelEdge.y) / (ds * ds);
    vx += dx2 * tiltRateMmS;
    vy += dy2 * tiltRateMmS;
    ax += ddx2 * tiltRateMmS * tiltRateMmS;
    ay += ddy2 * tiltRateMmS * tiltRateMmS;
    w9 += (unwrapDelta(p2.th9, m2.th9) / (2 * ds)) * tiltRateMmS;
  }

  return {
    valid: true,
    O_boom: base.O_boom,
    O_lift: base.O_lift,
    P_liftLug: base.P_liftLug,
    P_tiltBase: base.P_tiltBase,
    P_rockerPivot: base.P_rockerPivot,
    K_678: base.K_678,
    T_boomTip: base.T_boomTip,
    B_bucketLug: base.B_bucketLug,
    shovelEdge: base.shovelEdge,
    shovelHeel: base.shovelHeel,
    liftExtMm,
    tiltExtMm,
    boomAngleDeg: base.th4 * RAD2DEG,
    shovelAngleDeg: base.th9 * RAD2DEG,
    rockerAngleDeg: base.th7 * RAD2DEG,
    shovelTipVel: { x: vx, y: vy },
    shovelTipSpeed: Math.hypot(vx, vy),
    shovelTipAccelMag: Math.hypot(ax, ay),
    boomAngularVel: w4,
    shovelAngularVel: w9,
    loopResidualMm: base.residual,
    warnings,
  };
}

/** Scripted realistic loading cycle phase [0, 1): Lower -> Scoop -> Lift -> Dump -> Return */
export function getFrontLoaderCycleInputs(phase01: number): { liftExtMm: number; tiltExtMm: number; stage: string } {
  const p = ((phase01 % 1) + 1) % 1;
  const lerp = (a: number, b: number, u: number) => a + (b - a) * (0.5 - 0.5 * Math.cos(Math.PI * u));
  if (p < 0.2) {
    const u = p / 0.2;
    return { liftExtMm: lerp(120, 96, u), tiltExtMm: lerp(70, 62, u), stage: '1. Lower Boom & Level Shovel' };
  }
  if (p < 0.4) {
    const u = (p - 0.2) / 0.2;
    return { liftExtMm: lerp(96, 102, u), tiltExtMm: lerp(62, 82, u), stage: '2. Curl & Scoop Material' };
  }
  if (p < 0.6) {
    const u = (p - 0.4) / 0.2;
    return { liftExtMm: lerp(102, 152, u), tiltExtMm: lerp(82, 78, u), stage: '3. Hydraulic Boom Lift' };
  }
  if (p < 0.8) {
    const u = (p - 0.6) / 0.2;
    return { liftExtMm: 152, tiltExtMm: lerp(78, 56, u), stage: '4. Bucket Tilt Dump' };
  }
  const u = (p - 0.8) / 0.2;
  return { liftExtMm: lerp(152, 120, u), tiltExtMm: lerp(56, 70, u), stage: '5. Return to Neutral' };
}

// ============================================================================
// D. SLIDING-ARM DOOR MECHANISM (Figure 1.19) — RRRP (3R + 1P), M = 1
// ============================================================================

export interface SlidingArmDoorParams {
  wallSpanD1: number; // Wall distance from hinge O4=(0,0) to arm pivot O2=(d1,0) (mm), default 120
  armLengthL2: number; // Connecting arm O2-A (mm), default 165
  doorLength: number; // Total door leaf track length along Link 4 (mm), default 310
  doorAngleDeg: number; // θ4: 0° (closed along wall +x) down to -105° (wide open)
  omega4RadS?: number;
}

export interface SlidingArmDoorState {
  valid: boolean;
  O4: Vec2; // Door hinge on wall
  O2: Vec2; // Arm pivot on wall
  A_slider: Vec2; // Slider block 3 strictly riding along rotating door track
  doorTip: Vec2;
  sliderDistS: number; // Displacement along door track from O4 (mm)
  armAngleDeg: number; // Link 2 angle wrt +x wall (deg)
  doorAngleDeg: number;
  openAngleDeg: number; // Positive opening angle 0°..105°
  sliderSpeedMmS: number; // ds/dt strictly along track
  sliderAccelMmS2: number; // d^2 s / dt^2
  omega2Arm: number;
  transmissionAngleDeg: number; // Acute angle between arm 2 and track normal
  trackConstraintResidualMm: number;
  warnings: string[];
}

function solveSlidingDoorPos(params: SlidingArmDoorParams) {
  const { wallSpanD1: d1, armLengthL2: L2, doorLength, doorAngleDeg } = params;
  const O4: Vec2 = { x: 0, y: 0 };
  const O2: Vec2 = { x: d1, y: 0 };
  const th4 = doorAngleDeg * DEG2RAD;
  const doorTip: Vec2 = { x: doorLength * Math.cos(th4), y: doorLength * Math.sin(th4) };
  const disc = L2 * L2 - (d1 * Math.sin(th4)) ** 2;
  if (disc < 0) {
    return { valid: false, O4, O2, A_slider: O4, doorTip, s: 0, th2: 0, th4, gammaDeg: 0, residual: 999 };
  }
  const s = d1 * Math.cos(th4) + Math.sqrt(disc);
  if (s < 10 || s > doorLength) {
    const A_slider: Vec2 = { x: s * Math.cos(th4), y: s * Math.sin(th4) };
    return { valid: false, O4, O2, A_slider, doorTip, s, th2: 0, th4, gammaDeg: 0, residual: 999 };
  }
  const A_slider: Vec2 = { x: s * Math.cos(th4), y: s * Math.sin(th4) };
  const th2 = Math.atan2(A_slider.y - O2.y, A_slider.x - O2.x);
  // Perpendicular distance from A_slider to ray O4->doorTip verifies strict on-track contact!
  const crossErr = Math.abs(A_slider.x * Math.sin(th4) - A_slider.y * Math.cos(th4));
  const armErr = Math.abs(Math.hypot(A_slider.x - O2.x, A_slider.y - O2.y) - L2);
  // Force-transmission angle between arm 2 vector and door track normal vector:
  const diffAng = Math.abs((th2 - (th4 + Math.PI / 2)) % Math.PI);
  const gammaDeg = 90 - Math.min(diffAng, Math.PI - diffAng) * RAD2DEG;
  return { valid: true, O4, O2, A_slider, doorTip, s, th2, th4, gammaDeg, residual: crossErr + armErr };
}

export function solveSlidingArmDoorMechanism(params: SlidingArmDoorParams): SlidingArmDoorState {
  const { omega4RadS = -1.0 } = params;
  const warnings: string[] = [];
  const base = solveSlidingDoorPos(params);
  const openAngleDeg = Math.abs(params.doorAngleDeg);

  if (!base.valid) {
    warnings.push(
      base.s > params.doorLength
        ? `Slider position s = ${base.s.toFixed(1)} mm exceeds door track length ${params.doorLength} mm.`
        : `Arm length L₂ = ${params.armLengthL2} mm cannot reach door track at θ_open = ${openAngleDeg.toFixed(1)}° (requires L₂ > d₁ sin θ).`
    );
    return {
      valid: false,
      O4: base.O4,
      O2: base.O2,
      A_slider: base.A_slider,
      doorTip: base.doorTip,
      sliderDistS: base.s,
      armAngleDeg: 0,
      doorAngleDeg: params.doorAngleDeg,
      openAngleDeg,
      sliderSpeedMmS: 0,
      sliderAccelMmS2: 0,
      omega2Arm: 0,
      transmissionAngleDeg: 0,
      trackConstraintResidualMm: base.residual,
      warnings,
    };
  }

  const hDeg = 0.05;
  const hRad = hDeg * DEG2RAD;
  const plus = solveSlidingDoorPos({ ...params, doorAngleDeg: params.doorAngleDeg + hDeg });
  const minus = solveSlidingDoorPos({ ...params, doorAngleDeg: params.doorAngleDeg - hDeg });

  let dsDth = 0;
  let ddsDth = 0;
  let dth2Dth = 0;
  if (plus.valid && minus.valid) {
    dsDth = (plus.s - minus.s) / (2 * hRad);
    ddsDth = (plus.s - 2 * base.s + minus.s) / (hRad * hRad);
    dth2Dth = unwrapDelta(plus.th2, minus.th2) / (2 * hRad);
  }

  return {
    valid: true,
    O4: base.O4,
    O2: base.O2,
    A_slider: base.A_slider,
    doorTip: base.doorTip,
    sliderDistS: base.s,
    armAngleDeg: normDeg(base.th2 * RAD2DEG),
    doorAngleDeg: params.doorAngleDeg,
    openAngleDeg,
    sliderSpeedMmS: dsDth * omega4RadS,
    sliderAccelMmS2: ddsDth * omega4RadS * omega4RadS,
    omega2Arm: dth2Dth * omega4RadS,
    transmissionAngleDeg: base.gammaDeg,
    trackConstraintResidualMm: base.residual,
    warnings,
  };
}

// ============================================================================
// E. ELLIPTICAL MACHINE — Precor EFX 576i (Figure 1.21) — L = 6, M = 1
// ============================================================================

export interface EllipticalMachineParams {
  crankRadiusR2: number; // Rear crank r2 (mm), default 62
  footLinkL3: number; // Foot support bar L3 (mm), default 275
  rollerRadiusRw: number; // Roller radius Rw (mm), default 18
  rampSlopeDeg: number; // Guide track inclination wrt +x (deg), default 16° (range 6°..26°)
  theta2Deg: number; // Crank angle (0..360°)
  omega2RadS?: number;
}

export interface EllipticalMachineState {
  valid: boolean;
  O2: Vec2; // Crank hub pivot
  A: Vec2; // Crank-to-footbar pin R(2,3)
  B_rollerCenter: Vec2; // Roller pin on footbar R(3,4)
  rollerContactPt: Vec2; // Higher-pair tangent contact on guide 1 H(1,4)
  C_couplerPin: Vec2; // Pin on footbar to connecting link R(3,5)
  D_handleBottom: Vec2; // Lower pin of handlebar R(5,6)
  O6_handlePivot: Vec2; // Upper console handle pivot R(1,6)
  handleTopGrip: Vec2; // Top user grip extension on Link 6
  footPadCenter: Vec2; // Foot trajectory point on Link 3
  rampStart: Vec2;
  rampEnd: Vec2;
  theta2Deg: number;
  handleAngleDeg: number;
  footVelocity: Vec2;
  footSpeed: number;
  footAccelMag: number;
  rollerSpinOmega: number; // Passive/no-slip spin rate of roller 4 (rad/s)
  rampContactResidualMm: number;
  warnings: string[];
}

function solveEllipticalPosOnly(params: EllipticalMachineParams) {
  const { crankRadiusR2: r2, footLinkL3: L3, rollerRadiusRw: Rw, rampSlopeDeg, theta2Deg } = params;
  const O2: Vec2 = { x: 0, y: 0 };
  const O6_handlePivot: Vec2 = { x: 390, y: 290 };
  const th2 = theta2Deg * DEG2RAD;
  const A: Vec2 = { x: r2 * Math.cos(th2), y: r2 * Math.sin(th2) };

  // Inclined ramp surface passes through anchor (190, -70) with slope angle beta
  const sr = rampSlopeDeg * DEG2RAD;
  const tx = Math.cos(sr);
  const ty = Math.sin(sr);
  const nx = -Math.sin(sr);
  const ny = Math.cos(sr);

  const rampAnchor = { x: 190, y: -70 };
  const rampStart: Vec2 = { x: rampAnchor.x - 45 * tx, y: rampAnchor.y - 45 * ty };
  const rampEnd: Vec2 = { x: rampAnchor.x + 195 * tx, y: rampAnchor.y + 195 * ty };

  // Roller center B rides strictly along parallel offset line at normal distance +Rw above guide surface
  const P0: Vec2 = { x: rampAnchor.x + Rw * nx, y: rampAnchor.y + Rw * ny };
  const dperp = (A.x - P0.x) * nx + (A.y - P0.y) * ny;
  if (Math.abs(dperp) >= L3 - 1e-4) {
    return {
      valid: false,
      O2, A, B_rollerCenter: A, rollerContactPt: A, C_couplerPin: A,
      D_handleBottom: O6_handlePivot, O6_handlePivot, handleTopGrip: O6_handlePivot,
      footPadCenter: A, rampStart, rampEnd, th6: 0, sRoller: 0, residual: 999,
    };
  }
  const proj = (A.x - P0.x) * tx + (A.y - P0.y) * ty;
  const sRoller = proj + Math.sqrt(L3 * L3 - dperp * dperp);
  const B_rollerCenter: Vec2 = { x: P0.x + sRoller * tx, y: P0.y + sRoller * ty };
  const rollerContactPt: Vec2 = { x: B_rollerCenter.x - Rw * nx, y: B_rollerCenter.y - Rw * ny };

  const th3 = Math.atan2(B_rollerCenter.y - A.y, B_rollerCenter.x - A.x);
  const footPadCenter: Vec2 = {
    x: A.x + 135 * Math.cos(th3) - 18 * Math.sin(th3),
    y: A.y + 135 * Math.sin(th3) + 18 * Math.cos(th3),
  };

  // Pin C rigidly fixed on footbar 3 (at 165 mm forward, -18 mm below bar like Fig 1.21)
  const C_couplerPin: Vec2 = {
    x: A.x + 165 * Math.cos(th3),
    y: A.y + 165 * Math.sin(th3) - 18,
  };

  // Handlebar loop: Connecting link L5 = 200 mm joins C to bottom pin D of Handlebar 6 (r6_low = 315 mm from O6)
  const hitH = intersectCircles(C_couplerPin, 200, O6_handlePivot, 315, -1);
  if (!hitH.point) {
    return {
      valid: false,
      O2, A, B_rollerCenter, rollerContactPt, C_couplerPin,
      D_handleBottom: O6_handlePivot, O6_handlePivot, handleTopGrip: O6_handlePivot,
      footPadCenter, rampStart, rampEnd, th6: 0, sRoller, residual: 999,
    };
  }
  const D_handleBottom = hitH.point;
  const th6 = Math.atan2(D_handleBottom.y - O6_handlePivot.y, D_handleBottom.x - O6_handlePivot.x);
  const handleTopGrip: Vec2 = {
    x: O6_handlePivot.x - 145 * Math.cos(th6),
    y: O6_handlePivot.y - 145 * Math.sin(th6),
  };

  const normalErr = Math.abs((B_rollerCenter.x - rampAnchor.x) * nx + (B_rollerCenter.y - rampAnchor.y) * ny - Rw);
  const link3Err = Math.abs(Math.hypot(B_rollerCenter.x - A.x, B_rollerCenter.y - A.y) - L3);
  return {
    valid: true,
    O2, A, B_rollerCenter, rollerContactPt, C_couplerPin, D_handleBottom,
    O6_handlePivot, handleTopGrip, footPadCenter, rampStart, rampEnd,
    th6, sRoller, residual: normalErr + link3Err,
  };
}

export function solveEllipticalMachineMechanism(params: EllipticalMachineParams): EllipticalMachineState {
  const { omega2RadS = 4.5 } = params;
  const warnings: string[] = [];
  const base = solveEllipticalPosOnly(params);
  if (!base.valid) {
    warnings.push(
      `Elliptical guide inclination (${params.rampSlopeDeg.toFixed(1)}°) or crank length violates Link 3 / Handlebar loop closure.`
    );
    return {
      valid: false,
      O2: base.O2,
      A: base.A,
      B_rollerCenter: base.B_rollerCenter,
      rollerContactPt: base.rollerContactPt,
      C_couplerPin: base.C_couplerPin,
      D_handleBottom: base.D_handleBottom,
      O6_handlePivot: base.O6_handlePivot,
      handleTopGrip: base.handleTopGrip,
      footPadCenter: base.footPadCenter,
      rampStart: base.rampStart,
      rampEnd: base.rampEnd,
      theta2Deg: params.theta2Deg,
      handleAngleDeg: 0,
      footVelocity: { x: 0, y: 0 },
      footSpeed: 0,
      footAccelMag: 0,
      rollerSpinOmega: 0,
      rampContactResidualMm: base.residual,
      warnings,
    };
  }

  const hDeg = 0.25;
  const hRad = hDeg * DEG2RAD;
  const plus = solveEllipticalPosOnly({ ...params, theta2Deg: params.theta2Deg + hDeg });
  const minus = solveEllipticalPosOnly({ ...params, theta2Deg: params.theta2Deg - hDeg });

  let vfx = 0, vfy = 0, afx = 0, afy = 0, rollOmega = 0;
  if (plus.valid && minus.valid) {
    vfx = ((plus.footPadCenter.x - minus.footPadCenter.x) / (2 * hRad)) * omega2RadS;
    vfy = ((plus.footPadCenter.y - minus.footPadCenter.y) / (2 * hRad)) * omega2RadS;
    const ddx = (plus.footPadCenter.x - 2 * base.footPadCenter.x + minus.footPadCenter.x) / (hRad * hRad);
    const ddy = (plus.footPadCenter.y - 2 * base.footPadCenter.y + minus.footPadCenter.y) / (hRad * hRad);
    afx = ddx * omega2RadS * omega2RadS;
    afy = ddy * omega2RadS * omega2RadS;
    const vTrack = ((plus.sRoller - minus.sRoller) / (2 * hRad)) * omega2RadS;
    rollOmega = -vTrack / Math.max(params.rollerRadiusRw, 1);
  }

  return {
    valid: true,
    O2: base.O2,
    A: base.A,
    B_rollerCenter: base.B_rollerCenter,
    rollerContactPt: base.rollerContactPt,
    C_couplerPin: base.C_couplerPin,
    D_handleBottom: base.D_handleBottom,
    O6_handlePivot: base.O6_handlePivot,
    handleTopGrip: base.handleTopGrip,
    footPadCenter: base.footPadCenter,
    rampStart: base.rampStart,
    rampEnd: base.rampEnd,
    theta2Deg: normDeg(params.theta2Deg),
    handleAngleDeg: normDeg((base.th6 + Math.PI) * RAD2DEG),
    footVelocity: { x: vfx, y: vfy },
    footSpeed: Math.hypot(vfx, vfy),
    footAccelMag: Math.hypot(afx, afy),
    rollerSpinOmega: rollOmega,
    rampContactResidualMm: base.residual,
    warnings,
  };
}

// ============================================================================
// F. ADAPTIVE MOTION TRAINER — Precor AMT 100i (Figure 1.23) — L = 7, 8R, M = 2
// ============================================================================

export type AmtMode = 'stepping' | 'walking' | 'running';

export interface AmtParams {
  theta2Deg: number; // Input 1: Crank angle (0..360°)
  theta7Deg: number; // Input 2 (Independent DOF): Swing pendulum 7 angle around upper ground O4 (-130° .. -80°)
  omega2RadS?: number;
  omega7RadS?: number;
}

export interface AmtState {
  valid: boolean;
  O2: Vec2; // Lower frame pivot R(1,2)
  O4: Vec2; // Upper coincident ternary pivot R(1,4) + R(1,7)
  A_crankPin: Vec2; // R(2,3)
  C_rockerLeft: Vec2; // R(3,4)
  D_rockerRight: Vec2; // R(4,5)
  E_pendulumBottom: Vec2; // R(6,7)
  F_footEnd: Vec2; // R(5,6)
  footPad: Vec2; // Rider footpad location on Link 6
  theta2Deg: number;
  theta7Deg: number;
  theta4Deg: number;
  footVelocity: Vec2;
  footSpeed: number;
  footAccelMag: number;
  loopResidualMm: number;
  warnings: string[];
}

export function getAmtModeTrajectory(mode: AmtMode, crankDeg: number): { theta7Deg: number; omega7FactorDegPerDeg: number } {
  const rad = crankDeg * DEG2RAD;
  const center = -105;
  if (mode === 'stepping') {
    return { theta7Deg: center, omega7FactorDegPerDeg: 0 }; // Pure vertical step loop (q2 held fixed!)
  }
  const amp = mode === 'walking' ? 12 : 24;
  return {
    theta7Deg: center + amp * Math.sin(rad),
    omega7FactorDegPerDeg: amp * Math.cos(rad) * DEG2RAD,
  };
}

function solveAmtPosOnly(theta2Deg: number, theta7Deg: number) {
  const O2: Vec2 = { x: 0, y: 0 };
  const O4: Vec2 = { x: 95, y: 290 };
  const L2 = 42;
  const L3 = 250;
  const L4L = 105;
  const L4R = 125;
  const L7 = 295;
  const L5 = 255;
  const L6 = 185;

  const th2 = theta2Deg * DEG2RAD;
  const th7 = theta7Deg * DEG2RAD;

  const A_crankPin: Vec2 = { x: O2.x + L2 * Math.cos(th2), y: O2.y + L2 * Math.sin(th2) };
  const hitC = intersectCircles(A_crankPin, L3, O4, L4L, 1);
  const E_pendulumBottom: Vec2 = { x: O4.x + L7 * Math.cos(th7), y: O4.y + L7 * Math.sin(th7) };

  if (!hitC.point) {
    return { valid: false, O2, O4, A_crankPin, C_rockerLeft: O4, D_rockerRight: O4, E_pendulumBottom, F_footEnd: E_pendulumBottom, footPad: E_pendulumBottom, th4: 0, residual: 999 };
  }
  const C_rockerLeft = hitC.point;
  const th4 = Math.atan2(C_rockerLeft.y - O4.y, C_rockerLeft.x - O4.x) + Math.PI;
  const D_rockerRight: Vec2 = { x: O4.x + L4R * Math.cos(th4), y: O4.y + L4R * Math.sin(th4) };

  const hitF = intersectCircles(D_rockerRight, L5, E_pendulumBottom, L6, 1);
  if (!hitF.point) {
    return { valid: false, O2, O4, A_crankPin, C_rockerLeft, D_rockerRight, E_pendulumBottom, F_footEnd: E_pendulumBottom, footPad: E_pendulumBottom, th4, residual: 999 };
  }
  const F_footEnd = hitF.point;
  const th6 = Math.atan2(F_footEnd.y - E_pendulumBottom.y, F_footEnd.x - E_pendulumBottom.x);
  const footPad: Vec2 = {
    x: E_pendulumBottom.x + 150 * Math.cos(th6) - 18 * Math.sin(th6),
    y: E_pendulumBottom.y + 150 * Math.sin(th6) + 18 * Math.cos(th6),
  };

  const res =
    Math.abs(Math.hypot(C_rockerLeft.x - A_crankPin.x, C_rockerLeft.y - A_crankPin.y) - L3) +
    Math.abs(Math.hypot(F_footEnd.x - D_rockerRight.x, F_footEnd.y - D_rockerRight.y) - L5) +
    Math.abs(Math.hypot(F_footEnd.x - E_pendulumBottom.x, F_footEnd.y - E_pendulumBottom.y) - L6);

  return { valid: true, O2, O4, A_crankPin, C_rockerLeft, D_rockerRight, E_pendulumBottom, F_footEnd, footPad, th4, residual: res };
}

export function solveAdaptiveMotionTrainer(params: AmtParams): AmtState {
  const { theta2Deg, theta7Deg, omega2RadS = 4.0, omega7RadS = 0 } = params;
  const warnings: string[] = [];
  const base = solveAmtPosOnly(theta2Deg, theta7Deg);

  if (!base.valid) {
    warnings.push(
      `AMT 2-DOF pose (θ₂=${theta2Deg.toFixed(1)}°, θ₇=${theta7Deg.toFixed(1)}°) violates right-loop closure (keep θ₇ within −130° to −80°).`
    );
    return {
      valid: false,
      O2: base.O2,
      O4: base.O4,
      A_crankPin: base.A_crankPin,
      C_rockerLeft: base.C_rockerLeft,
      D_rockerRight: base.D_rockerRight,
      E_pendulumBottom: base.E_pendulumBottom,
      F_footEnd: base.F_footEnd,
      footPad: base.footPad,
      theta2Deg: normDeg(theta2Deg),
      theta7Deg,
      theta4Deg: 0,
      footVelocity: { x: 0, y: 0 },
      footSpeed: 0,
      footAccelMag: 0,
      loopResidualMm: base.residual,
      warnings,
    };
  }

  const hDeg = 0.25;
  const hRad = hDeg * DEG2RAD;
  const p2 = solveAmtPosOnly(theta2Deg + hDeg, theta7Deg);
  const m2 = solveAmtPosOnly(theta2Deg - hDeg, theta7Deg);
  const p7 = solveAmtPosOnly(theta2Deg, theta7Deg + hDeg);
  const m7 = solveAmtPosOnly(theta2Deg, theta7Deg - hDeg);

  let vx = 0, vy = 0, ax = 0, ay = 0;
  if (p2.valid && m2.valid) {
    vx += ((p2.footPad.x - m2.footPad.x) / (2 * hRad)) * omega2RadS;
    vy += ((p2.footPad.y - m2.footPad.y) / (2 * hRad)) * omega2RadS;
    ax += ((p2.footPad.x - 2 * base.footPad.x + m2.footPad.x) / (hRad * hRad)) * omega2RadS * omega2RadS;
    ay += ((p2.footPad.y - 2 * base.footPad.y + m2.footPad.y) / (hRad * hRad)) * omega2RadS * omega2RadS;
  }
  if (p7.valid && m7.valid) {
    vx += ((p7.footPad.x - m7.footPad.x) / (2 * hRad)) * omega7RadS;
    vy += ((p7.footPad.y - m7.footPad.y) / (2 * hRad)) * omega7RadS;
    ax += ((p7.footPad.x - 2 * base.footPad.x + m7.footPad.x) / (hRad * hRad)) * omega7RadS * omega7RadS;
    ay += ((p7.footPad.y - 2 * base.footPad.y + m7.footPad.y) / (hRad * hRad)) * omega7RadS * omega7RadS;
  }

  return {
    valid: true,
    O2: base.O2,
    O4: base.O4,
    A_crankPin: base.A_crankPin,
    C_rockerLeft: base.C_rockerLeft,
    D_rockerRight: base.D_rockerRight,
    E_pendulumBottom: base.E_pendulumBottom,
    F_footEnd: base.F_footEnd,
    footPad: base.footPad,
    theta2Deg: normDeg(theta2Deg),
    theta7Deg,
    theta4Deg: normDeg(base.th4 * RAD2DEG),
    footVelocity: { x: vx, y: vy },
    footSpeed: Math.hypot(vx, vy),
    footAccelMag: Math.hypot(ax, ay),
    loopResidualMm: base.residual,
    warnings,
  };
}
