/**
 * Pure deterministic kinematics solvers for Unit II (CO2):
 * Position, Relative Velocity & Velocity Polygons, Instantaneous Centres & Kennedy's Theorem,
 * Acceleration Polygons (Radial/Tangential), Coriolis Acceleration, and Klein's Construction.
 *
 * ZERO React or DOM dependencies.
 */

import { Point2D, solveFourBarKinematics } from './unit1Solvers';

const DEG2RAD = Math.PI / 180;

export interface Vec2 {
  x: number;
  y: number;
}

export interface FourBarFullKinematicsResult {
  valid: boolean;
  theta2Deg: number;
  theta3Deg: number;
  theta4Deg: number;
  omega3: number;
  omega4: number;
  alpha3: number;
  alpha4: number;
  O2: Point2D;
  A: Point2D;
  B: Point2D;
  O4: Point2D;
  // Velocity vectors (mm/s when link lengths in mm)
  vA: Vec2;
  vBA: Vec2;
  vB: Vec2;
  // Acceleration vectors (mm/s^2)
  aAn: Vec2;
  aAt: Vec2;
  aA: Vec2;
  aBAn: Vec2;
  aBAt: Vec2;
  aBn: Vec2;
  aBt: Vec2;
  aB: Vec2;
  loopAccelResidual: number;
  warnings: string[];
}

export function solveFourBarFullKinematics(params: {
  L1: number;
  L2: number;
  L3: number;
  L4: number;
  theta2Deg: number;
  omega2: number;
  alpha2?: number;
  branch?: 1 | -1;
}): FourBarFullKinematicsResult {
  const { L1, L2, L3, L4, theta2Deg, omega2, alpha2 = 0, branch = 1 } = params;
  const pos = solveFourBarKinematics({ L1, L2, L3, L4, theta2Deg, omega2RadS: omega2, branch });
  const zeroVec: Vec2 = { x: 0, y: 0 };

  if (!pos.valid || pos.isDeadCentre) {
    return {
      valid: false,
      theta2Deg,
      theta3Deg: pos.theta3Deg,
      theta4Deg: pos.theta4Deg,
      omega3: 0,
      omega4: 0,
      alpha3: 0,
      alpha4: 0,
      O2: pos.O2,
      A: pos.A,
      B: pos.B,
      O4: pos.O4,
      vA: zeroVec,
      vBA: zeroVec,
      vB: zeroVec,
      aAn: zeroVec,
      aAt: zeroVec,
      aA: zeroVec,
      aBAn: zeroVec,
      aBAt: zeroVec,
      aBn: zeroVec,
      aBt: zeroVec,
      aB: zeroVec,
      loopAccelResidual: 0,
      warnings: pos.warnings,
    };
  }

  const th2 = pos.theta2Deg * DEG2RAD;
  const th3 = pos.theta3Deg * DEG2RAD;
  const th4 = pos.theta4Deg * DEG2RAD;
  const w2 = omega2;
  const w3 = pos.omega3;
  const w4 = pos.omega4;

  // Velocities: v = ω × r = (-L ω sin θ, L ω cos θ)
  const vA: Vec2 = { x: -L2 * w2 * Math.sin(th2), y: L2 * w2 * Math.cos(th2) };
  const vBA: Vec2 = { x: -L3 * w3 * Math.sin(th3), y: L3 * w3 * Math.cos(th3) };
  const vB: Vec2 = { x: -L4 * w4 * Math.sin(th4), y: L4 * w4 * Math.cos(th4) };

  // Second derivative of L2 e^{i θ2} + L3 e^{i θ3} = L1 + L4 e^{i θ4}:
  // Re: -L2 w2^2 c2 - L2 α2 s2 - L3 w3^2 c3 - L3 α3 s3 + L4 w4^2 c4 + L4 α4 s4 = 0
  // Im: -L2 w2^2 s2 + L2 α2 c2 - L3 w3^2 s3 + L3 α3 c3 + L4 w4^2 s4 - L4 α4 c4 = 0
  // Closed-form Cramer solution (Myszka Ch.7 §7.8.2):
  const denom = Math.sin(th3 - th4);
  const A = L2 * alpha2 * Math.sin(th2) + L2 * w2 * w2 * Math.cos(th2) + L3 * w3 * w3 * Math.cos(th3) - L4 * w4 * w4 * Math.cos(th4);
  const B = -L2 * alpha2 * Math.cos(th2) + L2 * w2 * w2 * Math.sin(th2) + L3 * w3 * w3 * Math.sin(th3) - L4 * w4 * w4 * Math.sin(th4);

  // [L3 sin θ3, -L4 sin θ4; -L3 cos θ3, L4 cos θ4] * [α3; α4] = [-A; B] -> careful check via direct 2x2 matrix!
  // Let matrix M = [[-L3 sin th3, L4 sin th4], [L3 cos th3, -L4 cos th4]], RHS = [A, B]:
  //Wait: check Re equation: -L3 α3 sin th3 + L4 α4 sin th4 = L2 α2 sin th2 + L2 w2^2 cos th2 + L3 w3^2 cos th3 - L4 w4^2 cos th4 = A
  // Im equation:  L3 α3 cos th3 - L4 α4 cos th4 = -L2 α2 cos th2 + L2 w2^2 sin th2 + L3 w3^2 sin th3 - L4 w4^2 sin th4 = B
  const detM = (-L3 * Math.sin(th3)) * (-L4 * Math.cos(th4)) - (L4 * Math.sin(th4)) * (L3 * Math.cos(th3));
  // Note detM = L3 L4 (sin th3 cos th4 - cos th3 sin th4) = L3 L4 sin(th3 - th4)
  const alpha3 = (A * (-L4 * Math.cos(th4)) - (L4 * Math.sin(th4)) * B) / (Math.abs(detM) > 1e-9 ? detM : denom || 1e-9);
  const alpha4 = ((-L3 * Math.sin(th3)) * B - A * (L3 * Math.cos(th3))) / (Math.abs(detM) > 1e-9 ? detM : denom || 1e-9);

  // Acceleration components
  const aAn: Vec2 = { x: -L2 * w2 * w2 * Math.cos(th2), y: -L2 * w2 * w2 * Math.sin(th2) };
  const aAt: Vec2 = { x: -L2 * alpha2 * Math.sin(th2), y: L2 * alpha2 * Math.cos(th2) };
  const aA: Vec2 = { x: aAn.x + aAt.x, y: aAn.y + aAt.y };

  const aBAn: Vec2 = { x: -L3 * w3 * w3 * Math.cos(th3), y: -L3 * w3 * w3 * Math.sin(th3) };
  const aBAt: Vec2 = { x: -L3 * alpha3 * Math.sin(th3), y: L3 * alpha3 * Math.cos(th3) };

  const aBn: Vec2 = { x: -L4 * w4 * w4 * Math.cos(th4), y: -L4 * w4 * w4 * Math.sin(th4) };
  const aBt: Vec2 = { x: -L4 * alpha4 * Math.sin(th4), y: L4 * alpha4 * Math.cos(th4) };
  const aB: Vec2 = { x: aBn.x + aBt.x, y: aBn.y + aBt.y };

  const loopAccelResidual = Math.hypot((aA.x + aBAn.x + aBAt.x) - aB.x, (aA.y + aBAn.y + aBAt.y) - aB.y);

  return {
    valid: true,
    theta2Deg: pos.theta2Deg,
    theta3Deg: pos.theta3Deg,
    theta4Deg: pos.theta4Deg,
    omega3: w3,
    omega4: w4,
    alpha3,
    alpha4,
    O2: pos.O2,
    A: pos.A,
    B: pos.B,
    O4: pos.O4,
    vA,
    vBA,
    vB,
    aAn,
    aAt,
    aA,
    aBAn,
    aBAt,
    aBn,
    aBt,
    aB,
    loopAccelResidual,
    warnings: pos.warnings,
  };
}

export interface InstantCentresResult {
  valid: boolean;
  totalCentres: number;
  I12: Point2D;
  I23: Point2D;
  I34: Point2D;
  I14: Point2D;
  I13: Point2D | null; // null if link 2 & link 4 are parallel
  I24: Point2D | null; // null if link 1 & link 3 are parallel
  omega4FromIcr: number | null;
  warnings: string[];
}

function intersectLines(p1: Point2D, p2: Point2D, p3: Point2D, p4: Point2D): Point2D | null {
  const denom = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
  if (Math.abs(denom) < 1e-6) return null;
  const x =
    ((p1.x * p2.y - p1.y * p2.x) * (p3.x - p4.x) - (p1.x - p2.x) * (p3.x * p4.y - p3.y * p4.x)) / denom;
  const y =
    ((p1.x * p2.y - p1.y * p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x * p4.y - p3.y * p4.x)) / denom;
  return { x, y };
}

export function solveFourBarInstantCentres(params: {
  L1: number;
  L2: number;
  L3: number;
  L4: number;
  theta2Deg: number;
  omega2: number;
  branch?: 1 | -1;
}): InstantCentresResult {
  const pos = solveFourBarKinematics({ ...params, omega2RadS: params.omega2 });
  const warnings = [...pos.warnings];
  if (!pos.valid) {
    return {
      valid: false,
      totalCentres: 6,
      I12: pos.O2,
      I23: pos.A,
      I34: pos.B,
      I14: pos.O4,
      I13: null,
      I24: null,
      omega4FromIcr: null,
      warnings,
    };
  }

  const I12 = pos.O2;
  const I23 = pos.A;
  const I34 = pos.B;
  const I14 = pos.O4;

  // Kennedy's theorem:
  // I13 lies on (I12-I23) and (I14-I34)
  const I13 = intersectLines(I12, I23, I14, I34);
  // I24 lies on (I12-I14) and (I23-I34)
  const I24 = intersectLines(I12, I14, I23, I34);

  if (!I13) warnings.push('Crank (link 2) and follower (link 4) are parallel: I₁₃ lies at infinity (coupler pure translation instant).');
  if (!I24) warnings.push('Ground (link 1) and coupler (link 3) are parallel: I₂₄ lies at infinity (ω₄ = ω₂).');

  let omega4FromIcr: number | null = null;
  if (I24) {
    // At I24, velocity is identical on links 2 and 4:
    // Signed distance along x-axis (since I12, I14, I24 all lie on x-axis!)
    const r2 = I24.x - I12.x;
    const r4 = I24.x - I14.x;
    if (Math.abs(r4) > 1e-6) {
      omega4FromIcr = (params.omega2 * r2) / r4;
    }
  } else {
    omega4FromIcr = params.omega2;
  }

  return {
    valid: true,
    totalCentres: 6,
    I12,
    I23,
    I34,
    I14,
    I13,
    I24,
    omega4FromIcr,
    warnings,
  };
}

export interface CoriolisResult {
  valid: boolean;
  radialDistanceMm: number;
  omegaRadS: number;
  alphaRadS2: number;
  vRelMmS: number;
  aRelMmS2: number;
  // Vector components (in mm/s^2) along link angle θ
  centripetalVec: Vec2;
  eulerTangentialVec: Vec2;
  relativeSlideVec: Vec2;
  coriolisVec: Vec2;
  totalAccelVec: Vec2;
  coriolisMagnitudeMmS2: number;
  totalAccelMagnitudeMmS2: number;
  warnings: string[];
}

/**
 * Exact 2D polar kinematics on a rotating + sliding slotted arm at instantaneous angle θ:
 * a_P = (a_rel - r ω²) e_r + (r α + 2 ω v_rel) e_θ
 */
export function solveCoriolisSystem(params: {
  armAngleDeg: number;
  radialDistanceMm: number;
  omegaRadS: number;
  alphaRadS2: number;
  vRelMmS: number;
  aRelMmS2: number;
}): CoriolisResult {
  const { armAngleDeg, radialDistanceMm, omegaRadS, alphaRadS2, vRelMmS, aRelMmS2 } = params;
  const warnings: string[] = [];
  if (radialDistanceMm < 0) {
    warnings.push('Radial distance r cannot be negative.');
  }

  const th = armAngleDeg * DEG2RAD;
  const er: Vec2 = { x: Math.cos(th), y: Math.sin(th) };
  const et: Vec2 = { x: -Math.sin(th), y: Math.cos(th) }; // +90 deg (CCW)

  const centripetalMag = -radialDistanceMm * omegaRadS * omegaRadS;
  const eulerMag = radialDistanceMm * alphaRadS2;
  const coriolisSigned = 2 * omegaRadS * vRelMmS; // matches 2 ω × v_rel orthogonal rule

  const centripetalVec: Vec2 = { x: centripetalMag * er.x, y: centripetalMag * er.y };
  const relativeSlideVec: Vec2 = { x: aRelMmS2 * er.x, y: aRelMmS2 * er.y };
  const eulerTangentialVec: Vec2 = { x: eulerMag * et.x, y: eulerMag * et.y };
  const coriolisVec: Vec2 = { x: coriolisSigned * et.x, y: coriolisSigned * et.y };

  const totalAccelVec: Vec2 = {
    x: centripetalVec.x + relativeSlideVec.x + eulerTangentialVec.x + coriolisVec.x,
    y: centripetalVec.y + relativeSlideVec.y + eulerTangentialVec.y + coriolisVec.y,
  };

  return {
    valid: radialDistanceMm >= 0,
    radialDistanceMm,
    omegaRadS,
    alphaRadS2,
    vRelMmS,
    aRelMmS2,
    centripetalVec,
    eulerTangentialVec,
    relativeSlideVec,
    coriolisVec,
    totalAccelVec,
    coriolisMagnitudeMmS2: Math.abs(coriolisSigned),
    totalAccelMagnitudeMmS2: Math.hypot(totalAccelVec.x, totalAccelVec.y),
    warnings,
  };
}

export interface KleinsConstructionResult {
  valid: boolean;
  O: Point2D;
  A: Point2D;
  B: Point2D;
  C: Point2D; // Intersection of BA extended with perpendicular at O
  D: Point2D; // Midpoint of AB
  radiusAC: number;
  radiusDA: number;
  E: Point2D | null;
  F: Point2D | null;
  G: Point2D | null; // Intersection of EF with AB
  H: Point2D | null; // Intersection of EF with line of stroke OB
  // Calculated magnitudes in SI (when r, l given in mm and converted to m, or mm/s^2)
  kleinSliderAccelMS2: number;
  analyticalSliderAccelMS2: number;
  kleinConrodAlphaRadS2: number;
  analyticalConrodAlphaRadS2: number;
  warnings: string[];
}

/**
 * Exact geometric Klein's Construction for an in-line slider-crank (O = crank center, B = slider along +x).
 * Reference: Sadhu Singh, 3rd Ed., Ch. 3 (§3.6, pr. pp. 183–185 / PDF pp. 206–208).
 */
export function solveKleinsConstruction(params: {
  crankRadiusMm: number;
  conrodLengthMm: number;
  thetaDeg: number;
  omegaRadS: number;
}): KleinsConstructionResult {
  const { crankRadiusMm: r, conrodLengthMm: l, thetaDeg, omegaRadS: w } = params;
  const warnings: string[] = [];
  const O: Point2D = { x: 0, y: 0 };

  if (r <= 0 || l <= r) {
    return {
      valid: false,
      O,
      A: O,
      B: { x: l + r, y: 0 },
      C: O,
      D: O,
      radiusAC: 0,
      radiusDA: 0,
      E: null,
      F: null,
      G: null,
      H: null,
      kleinSliderAccelMS2: 0,
      analyticalSliderAccelMS2: 0,
      kleinConrodAlphaRadS2: 0,
      analyticalConrodAlphaRadS2: 0,
      warnings: ['Klein’s construction requires connecting rod length l strictly greater than crank radius r.'],
    };
  }

  const th = thetaDeg * DEG2RAD;
  const Ax = r * Math.cos(th);
  const Ay = r * Math.sin(th);
  const A: Point2D = { x: Ax, y: Ay };

  const sinPhi = (r * Math.sin(th)) / l;
  const cosPhi = Math.sqrt(Math.max(0, 1 - sinPhi * sinPhi));
  const Bx = Ax + l * cosPhi;
  const B: Point2D = { x: Bx, y: 0 };

  // Line BA meets y-axis (perpendicular to OB at O) at C: x = 0 -> C = (0, Cy)
  // Parameterize B->A: x(t) = Bx + t(Ax - Bx) = 0 -> t = Bx / (Bx - Ax) = 1 / cosPhi? No, Ax - Bx = -l cosPhi, so t = Bx / (l cosPhi)
  const C: Point2D = { x: 0, y: (Bx * Ay) / (l * cosPhi) };

  const D: Point2D = { x: 0.5 * (Ax + Bx), y: 0.5 * Ay };
  const radiusAC = Math.hypot(C.x - A.x, C.y - A.y);
  const radiusDA = l / 2;

  // Circle 1 centered at A with radius r1 = radiusAC; Circle 2 centered at D with radius r2 = radiusDA
  const distAD = radiusDA;
  let E: Point2D | null = null;
  let F: Point2D | null = null;
  let G: Point2D | null = null;
  let H: Point2D | null = null;

  if (radiusAC > 1e-6 && radiusAC < 2 * radiusDA - 1e-6) {
    // Standard intersecting circles
    const a = (radiusAC * radiusAC - radiusDA * radiusDA + distAD * distAD) / (2 * distAD);
    const hSq = Math.max(0, radiusAC * radiusAC - a * a);
    const h = Math.sqrt(hSq);
    const ux = (D.x - A.x) / distAD;
    const uy = (D.y - A.y) / distAD;
    const px = A.x + a * ux;
    const py = A.y + a * uy;
    E = { x: px + h * uy, y: py - h * ux };
    F = { x: px - h * uy, y: py + h * ux };

    // G is intersection of EF with AB (actually G is foot (px, py)!)
    G = { x: px, y: py };
    // H is intersection of line EF (orthogonal to AD, i.e., perpendicular to conrod through G) with x-axis (y = 0)
    // Line through (px, py) perpendicular to (ux, uy): ux*(x - px) + uy*(0 - py) = 0 -> x = px + (uy/ux)*py
    if (Math.abs(ux) > 1e-7) {
      H = { x: px + (uy / ux) * py, y: 0 };
    } else {
      warnings.push('Connecting rod is vertical/degenerate; EF chord parallel to x-axis.');
    }
  } else if (radiusAC <= 1e-6) {
    // At TDC (0°) or BDC (180°), C coincides with A so r_AC = 0!
    // Limit geometry: G = A, and EF becomes perpendicular to AB at A -> hits x-axis directly
    // Wait: at θ = 0° (TDC): x_H = r*(1 + r/l), at θ = 180° (BDC): x_H = -r*(1 - r/l)
    const dir = Math.cos(th) >= 0 ? 1 : -1;
    const xH = dir * r * (1 + dir * (r / l));
    G = { x: Ax, y: Ay };
    H = { x: xH, y: 0 };
    warnings.push('At dead-centre (θ = 0° or 180°), velocity triangle collapses (r_AC = 0); limiting Klein intercept displayed.');
  } else {
    warnings.push('Klein circle radius AC exceeds diameter AB; check link lengths.');
  }

  // Klein's scale: 1 mm on config diagram = ω² * 0.001 m/s²
  // Careful sign of slider acceleration: notice in Klein's diagram, vector O->H opposes piston acceleration toward O!
  // Let's check: at θ=0° (TDC, piston at +r+l), piston accelerates LEFT (negative x), while H is at +r(1+r/l)!
  // So a_B_signed = -ω² * H.x * 0.001 (in m/s²), magnitude = ω² * |OH| * 0.001!
  const kleinSliderAccelMS2 = H ? -w * w * (H.x * 0.001) : 0;
  const kleinConrodAlphaRadS2 = G && H ? (w * w * Math.hypot(H.x - G.x, H.y - G.y)) / l : 0;

  // Exact analytical check: x = r cos θ + l cos φ, sin φ = (r/l) sin θ
  const dPhi_dTh = (r * Math.cos(th)) / (l * cosPhi);
  const d2Phi_dTh2 = (-r * Math.sin(th) * l * cosPhi + r * Math.cos(th) * l * sinPhi * dPhi_dTh) / (l * l * cosPhi * cosPhi);
  const d2x_dTh2 = -r * Math.cos(th) - l * (cosPhi * dPhi_dTh * dPhi_dTh + sinPhi * d2Phi_dTh2);
  const analyticalSliderAccelMS2 = d2x_dTh2 * 0.001 * w * w;
  const analyticalConrodAlphaRadS2 = Math.abs(d2Phi_dTh2 * w * w);

  return {
    valid: true,
    O,
    A,
    B,
    C,
    D,
    radiusAC,
    radiusDA,
    E,
    F,
    G,
    H,
    kleinSliderAccelMS2,
    analyticalSliderAccelMS2,
    kleinConrodAlphaRadS2,
    analyticalConrodAlphaRadS2,
    warnings,
  };
}
