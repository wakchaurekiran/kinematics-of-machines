/**
 * Pure deterministic kinematic synthesis solvers for Unit III (CO3):
 * Chebyshev Spacing, Freudenstein 3-Point Function Generation, Two- & Three-Position
 * Rigid-Body Guidance, Quick-Return Dimensional Synthesis, and Path Error Optimization.
 *
 * ZERO React or DOM dependencies.
 */

import { classifyFourBarGrashof } from './mobility';
import { Point2D, solveFourBarKinematics } from './unit1Solvers';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export interface ChebyshevResult {
  valid: boolean;
  nodes: number[];
  uniformNodes: number[];
  circleCenter: number;
  circleRadius: number;
  warnings: string[];
}

export function computeChebyshevNodes(xMin: number, xMax: number, n: number): ChebyshevResult {
  if (!Number.isFinite(xMin) || !Number.isFinite(xMax) || xMax <= xMin || !Number.isInteger(n) || n < 2 || n > 7) {
    return {
      valid: false,
      nodes: [],
      uniformNodes: [],
      circleCenter: 0,
      circleRadius: 0,
      warnings: ['Require xMax > xMin and integer precision points n between 2 and 7.'],
    };
  }
  const mid = 0.5 * (xMin + xMax);
  const half = 0.5 * (xMax - xMin);
  const nodes: number[] = [];
  const uniformNodes: number[] = [];
  for (let j = 1; j <= n; j++) {
    nodes.push(mid - half * Math.cos(((2 * j - 1) * Math.PI) / (2 * n)));
    uniformNodes.push(xMin + ((j - 1) / (n - 1)) * (xMax - xMin));
  }
  return { valid: true, nodes, uniformNodes, circleCenter: mid, circleRadius: half, warnings: [] };
}

export interface FreudensteinResult {
  valid: boolean;
  K1: number;
  K2: number;
  K3: number;
  L1: number;
  L2: number;
  L3: number;
  L4: number;
  residuals: [number, number, number];
  warnings: string[];
}

function solve3x3Linear(A: number[][], b: number[]): number[] | null {
  const M = A.map((row, idx) => [...row, b[idx]]);
  for (let col = 0; col < 3; col++) {
    let pivotRow = col;
    for (let r = col + 1; r < 3; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivotRow][col])) pivotRow = r;
    }
    if (Math.abs(M[pivotRow][col]) < 1e-10) return null;
    [M[col], M[pivotRow]] = [M[pivotRow], M[col]];
    const piv = M[col][col];
    for (let c = col; c < 4; c++) M[col][c] /= piv;
    for (let r = 0; r < 3; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let c = col; c < 4; c++) M[r][c] -= factor * M[col][c];
    }
  }
  return [M[0][3], M[1][3], M[2][3]];
}

/**
 * Freudenstein Equation: K1 cos θ4 - K2 cos θ2 + K3 = cos(θ2 - θ4)
 * Reference: Stanišić Eq. (8.4)-(8.5) pr. pp. 352-353; Sadhu Singh Eq. (16.10) pr. p. 1040.
 */
export function solveFreudenstein3Point(params: {
  theta2Deg: [number, number, number];
  theta4Deg: [number, number, number];
  groundLengthL1?: number;
}): FreudensteinResult {
  const { theta2Deg, theta4Deg, groundLengthL1 = 100 } = params;
  const warnings: string[] = [];

  const t2 = theta2Deg.map((d) => d * DEG2RAD);
  const t4 = theta4Deg.map((d) => d * DEG2RAD);

  const A = [
    [Math.cos(t4[0]), -Math.cos(t2[0]), 1],
    [Math.cos(t4[1]), -Math.cos(t2[1]), 1],
    [Math.cos(t4[2]), -Math.cos(t2[2]), 1],
  ];
  const rhs = [Math.cos(t2[0] - t4[0]), Math.cos(t2[1] - t4[1]), Math.cos(t2[2] - t4[2])];

  const sol = solve3x3Linear(A, rhs);
  if (!sol) {
    return {
      valid: false,
      K1: 0,
      K2: 0,
      K3: 0,
      L1: groundLengthL1,
      L2: 0,
      L3: 0,
      L4: 0,
      residuals: [0, 0, 0],
      warnings: ['Singular precision point matrix: precision angles cannot yield unique linkage lengths.'],
    };
  }

  const [K1, K2, K3] = sol;
  if (Math.abs(K1) < 1e-6 || Math.abs(K2) < 1e-6) {
    return {
      valid: false,
      K1,
      K2,
      K3,
      L1: groundLengthL1,
      L2: 0,
      L3: 0,
      L4: 0,
      residuals: [0, 0, 0],
      warnings: ['Infinite link ratio encountered (K₁ ≈ 0 or K₂ ≈ 0).'],
    };
  }

  const L1 = groundLengthL1;
  const L2raw = L1 / K1;
  const L4raw = L1 / K2;
  const L3Sq = L1 * L1 + L2raw * L2raw + L4raw * L4raw - 2 * L2raw * L4raw * K3;

  if (L2raw < 0) warnings.push('Negative L₂/L₁ indicates input crank vector reversed by 180° at reference datum.');
  if (L4raw < 0) warnings.push('Negative L₄/L₁ indicates follower rocker vector reversed by 180° at reference datum.');

  if (L3Sq <= 0) {
    return {
      valid: false,
      K1,
      K2,
      K3,
      L1,
      L2: L2raw,
      L3: 0,
      L4: L4raw,
      residuals: [0, 0, 0],
      warnings: [...warnings, 'Non-realizable coupler length (L₃² ≤ 0): shift angular offsets θ₂₀ or θ₄₀.'],
    };
  }

  const L3 = Math.sqrt(L3Sq);
  const residuals: [number, number, number] = [
    K1 * Math.cos(t4[0]) - K2 * Math.cos(t2[0]) + K3 - rhs[0],
    K1 * Math.cos(t4[1]) - K2 * Math.cos(t2[1]) + K3 - rhs[1],
    K1 * Math.cos(t4[2]) - K2 * Math.cos(t2[2]) + K3 - rhs[2],
  ];

  return {
    valid: true,
    K1,
    K2,
    K3,
    L1,
    L2: Math.abs(L2raw),
    L3,
    L4: Math.abs(L4raw),
    residuals,
    warnings,
  };
}

export interface TwoPositionGuidanceResult {
  valid: boolean;
  A1: Point2D;
  B1: Point2D;
  A2: Point2D;
  B2: Point2D;
  O2: Point2D;
  O4: Point2D;
  poleP12: Point2D | null;
  L1: number;
  L2: number;
  L3: number;
  L4: number;
  warnings: string[];
}

function perpBisectorPoint(p1: Point2D, p2: Point2D, offsetScale: number): { mid: Point2D; point: Point2D } {
  const mx = 0.5 * (p1.x + p2.x);
  const my = 0.5 * (p1.y + p2.y);
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  return {
    mid: { x: mx, y: my },
    point: { x: mx - dy * offsetScale, y: my + dx * offsetScale },
  };
}

export function solveTwoPositionBodyGuidance(params: {
  pose1: { x: number; y: number; angleDeg: number };
  pose2: { x: number; y: number; angleDeg: number };
  couplerLen: number;
  pivotScaleA?: number;
  pivotScaleB?: number;
}): TwoPositionGuidanceResult {
  const { pose1, pose2, couplerLen, pivotScaleA = 1.1, pivotScaleB = -1.2 } = params;
  const warnings: string[] = [];

  const A1: Point2D = { x: pose1.x, y: pose1.y };
  const B1: Point2D = {
    x: pose1.x + couplerLen * Math.cos(pose1.angleDeg * DEG2RAD),
    y: pose1.y + couplerLen * Math.sin(pose1.angleDeg * DEG2RAD),
  };
  const A2: Point2D = { x: pose2.x, y: pose2.y };
  const B2: Point2D = {
    x: pose2.x + couplerLen * Math.cos(pose2.angleDeg * DEG2RAD),
    y: pose2.y + couplerLen * Math.sin(pose2.angleDeg * DEG2RAD),
  };

  const bisA = perpBisectorPoint(A1, A2, pivotScaleA);
  const bisB = perpBisectorPoint(B1, B2, pivotScaleB);
  const O2 = bisA.point;
  const O4 = bisB.point;

  // Find Roto-pole P12 = intersection of perpendicular bisectors of A1A2 and B1B2
  const a1 = A2.x - A1.x;
  const b1 = A2.y - A1.y;
  const c1 = a1 * bisA.mid.x + b1 * bisA.mid.y;
  const a2 = B2.x - B1.x;
  const b2 = B2.y - B1.y;
  const c2 = a2 * bisB.mid.x + b2 * bisB.mid.y;
  const det = a1 * b2 - a2 * b1;
  const poleP12 = Math.abs(det) > 1e-6 ? { x: (c1 * b2 - c2 * b1) / det, y: (a1 * c2 - a2 * c1) / det } : null;
  if (!poleP12) warnings.push('Poses 1 & 2 differ by pure translation (Roto-pole P₁₂ lies at infinity).');

  const L1 = Math.hypot(O4.x - O2.x, O4.y - O2.y);
  const L2 = Math.hypot(A1.x - O2.x, A1.y - O2.y);
  const L4 = Math.hypot(B1.x - O4.x, B1.y - O4.y);

  if (L1 < 5) warnings.push('Selected pivot scales place O₂ and O₄ nearly coincident; adjust slider offsets.');

  return { valid: L1 >= 5, A1, B1, A2, B2, O2, O4, poleP12, L1, L2, L3: couplerLen, L4, warnings };
}

export interface ThreePositionGuidanceResult {
  valid: boolean;
  A: [Point2D, Point2D, Point2D];
  B: [Point2D, Point2D, Point2D];
  O2: Point2D | null;
  O4: Point2D | null;
  L1: number;
  L2: number;
  L3: number;
  L4: number;
  warnings: string[];
}

function circumcenter(p1: Point2D, p2: Point2D, p3: Point2D): Point2D | null {
  const ax = p1.x;
  const ay = p1.y;
  const bx = p2.x;
  const by = p2.y;
  const cx = p3.x;
  const cy = p3.y;
  const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
  if (Math.abs(d) < 1e-5) return null;
  const a2 = ax * ax + ay * ay;
  const b2 = bx * bx + by * by;
  const c2 = cx * cx + cy * cy;
  return {
    x: (a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d,
    y: (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d,
  };
}

export function solveThreePositionBodyGuidance(params: {
  poses: [
    { x: number; y: number; angleDeg: number },
    { x: number; y: number; angleDeg: number },
    { x: number; y: number; angleDeg: number }
  ];
  couplerLen: number;
}): ThreePositionGuidanceResult {
  const { poses, couplerLen } = params;
  const warnings: string[] = [];

  const A = poses.map((p) => ({ x: p.x, y: p.y })) as [Point2D, Point2D, Point2D];
  const B = poses.map((p) => ({
    x: p.x + couplerLen * Math.cos(p.angleDeg * DEG2RAD),
    y: p.y + couplerLen * Math.sin(p.angleDeg * DEG2RAD),
  })) as [Point2D, Point2D, Point2D];

  const O2 = circumcenter(A[0], A[1], A[2]);
  const O4 = circumcenter(B[0], B[1], B[2]);

  if (!O2 || !O4) {
    return {
      valid: false,
      A,
      B,
      O2,
      O4,
      L1: 0,
      L2: 0,
      L3: couplerLen,
      L4: 0,
      warnings: ['Three attachment positions are nearly collinear (circumcenter ground pivot lies at infinity).'],
    };
  }

  const L1 = Math.hypot(O4.x - O2.x, O4.y - O2.y);
  const L2 = Math.hypot(A[0].x - O2.x, A[0].y - O2.y);
  const L4 = Math.hypot(B[0].x - O4.x, B[0].y - O4.y);

  const grashof = classifyFourBarGrashof([L1, L2, couplerLen, L4], 0);
  if (!grashof.valid) warnings.push(...grashof.warnings);

  return { valid: true, A, B, O2, O4, L1, L2, L3: couplerLen, L4, warnings };
}

export interface QuickReturnSynthesisResult {
  valid: boolean;
  timeRatio: number;
  betaDeg: number;
  alphaDeg: number;
  centreDistC: number;
  crankRadiusR: number;
  leverLengthAP: number;
  ramStrokeS: number;
  warnings: string[];
}

export function synthesizeQuickReturnFromRatio(params: {
  timeRatio: number; // Q > 1
  strokeMm: number;
  centreDistMm: number;
}): QuickReturnSynthesisResult {
  const { timeRatio: Q, strokeMm: S, centreDistMm: C } = params;
  const warnings: string[] = [];

  if (Q <= 1 || S <= 0 || C <= 0) {
    return {
      valid: false,
      timeRatio: Q,
      betaDeg: 180,
      alphaDeg: 180,
      centreDistC: C,
      crankRadiusR: 0,
      leverLengthAP: 0,
      ramStrokeS: S,
      warnings: ['Time Ratio Q must exceed 1.0, and stroke S and centre distance C must be positive.'],
    };
  }

  const betaDeg = 360 / (Q + 1);
  const alphaDeg = 360 - betaDeg;
  const crankRadiusR = C * Math.cos((betaDeg / 2) * DEG2RAD);
  const leverLengthAP = S / ((2 * crankRadiusR) / C);

  if (Q > 3.0) {
    warnings.push(`High Time Ratio Q = ${Q.toFixed(2)} drives large crank-to-centre ratio r/C = ${(crankRadiusR / C).toFixed(2)}; check rapid return inertia!`);
  }
  if (leverLengthAP < C + crankRadiusR) {
    warnings.push(`Ram pin radius AP (${leverLengthAP.toFixed(1)} mm) < AC + CB (${(C + crankRadiusR).toFixed(1)} mm); slot must extend past pin attachment to clear crank pin B.`);
  }

  return { valid: true, timeRatio: Q, betaDeg, alphaDeg, centreDistC: C, crankRadiusR, leverLengthAP, ramStrokeS: S, warnings };
}

export interface PathOptResult {
  L1: number;
  L2: number;
  L3: number;
  L4: number;
  couplerDist: number;
  couplerOffsetDeg: number;
  rmseMm: number;
  minGammaDeg: number;
  isGrashofCrankRocker: boolean;
  couplerCurve: Point2D[];
  closestPoints: Point2D[];
}

export function evaluateFourBarPathError(
  L1: number,
  L2: number,
  L3: number,
  L4: number,
  couplerDist: number,
  couplerOffsetDeg: number,
  targets: Point2D[]
): PathOptResult {
  const g = classifyFourBarGrashof([L1, L2, L3, L4], 0);
  const curve: Point2D[] = [];
  let minGamma = 180;

  for (let deg = 0; deg < 360; deg += 5) {
    const s = solveFourBarKinematics({ L1, L2, L3, L4, theta2Deg: deg, branch: 1, couplerDist, couplerOffsetDeg });
    if (s.valid) {
      curve.push(s.couplerPoint);
      if (s.transmissionAngleDeg < minGamma) minGamma = s.transmissionAngleDeg;
    }
  }

  if (curve.length === 0) {
    return {
      L1,
      L2,
      L3,
      L4,
      couplerDist,
      couplerOffsetDeg,
      rmseMm: 9999,
      minGammaDeg: 0,
      isGrashofCrankRocker: false,
      couplerCurve: [],
      closestPoints: [],
    };
  }

  let sumSq = 0;
  const closestPoints: Point2D[] = [];
  for (const t of targets) {
    let bestD2 = Infinity;
    let bestPt = curve[0];
    for (const c of curve) {
      const d2 = (c.x - t.x) ** 2 + (c.y - t.y) ** 2;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestPt = c;
      }
    }
    sumSq += bestD2;
    closestPoints.push(bestPt);
  }

  return {
    L1,
    L2,
    L3,
    L4,
    couplerDist,
    couplerOffsetDeg,
    rmseMm: Math.sqrt(sumSq / Math.max(1, targets.length)),
    minGammaDeg: minGamma,
    isGrashofCrankRocker: g.valid && g.isGrashof && g.mechanismType.includes('Crank-Rocker'),
    couplerCurve: curve,
    closestPoints,
  };
}

/**
 * Deterministic bounded pattern-search optimizer minimizing RMSE path error
 * while enforcing Grashof Crank-Rocker mobility and minimum transmission angle constraint.
 */
export function optimizeFourBarPath(params: {
  initial: { L1: number; L2: number; L3: number; L4: number; couplerDist: number; couplerOffsetDeg: number };
  targets: Point2D[];
  minTransmissionDeg?: number;
}): PathOptResult {
  const { initial, targets, minTransmissionDeg = 35 } = params;
  let best = evaluateFourBarPathError(
    initial.L1,
    initial.L2,
    initial.L3,
    initial.L4,
    initial.couplerDist,
    initial.couplerOffsetDeg,
    targets
  );

  let vars = [initial.L2, initial.L3, initial.L4, initial.couplerDist, initial.couplerOffsetDeg];
  const stepSizes = [12, 6, 3, 1.5];

  for (const step of stepSizes) {
    for (let iter = 0; iter < 4; iter++) {
      let improved = false;
      for (let d = 0; d < vars.length; d++) {
        for (const dir of [-1, 1]) {
          const cand = [...vars];
          cand[d] += dir * (d === 4 ? step * 1.5 : step);
          if (cand[0] < 20 || cand[1] < 35 || cand[2] < 35 || cand[3] < 10) continue;
          const ev = evaluateFourBarPathError(initial.L1, cand[0], cand[1], cand[2], cand[3], cand[4], targets);
          if (ev.isGrashofCrankRocker && ev.minGammaDeg >= minTransmissionDeg && ev.rmseMm < best.rmseMm - 1e-4) {
            best = ev;
            vars = cand;
            improved = true;
          }
        }
      }
      if (!improved) break;
    }
  }
  return best;
}

export { RAD2DEG };
