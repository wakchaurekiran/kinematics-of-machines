/**
 * Pure deterministic kinematics foundation solver (Unit I preview & Phase 1 architecture verification).
 * Zero React or DOM dependencies.
 * References:
 *   - Myszka, 4th Ed., Ch. 1 (§1.8–1.10), printed pp. 8–21 (PDF pp. 17–30).
 *   - Uicker, Pennock & Shigley, 3rd Ed., Ch. 1 (§1.6–1.9), printed pp. 11–28.
 */

export interface PlanarMobilityInput {
  /** Total number of rigid links including ground frame (n >= 1) */
  links: number;
  /** Number of 1-DOF lower pairs (revolute R or prismatic P) */
  lowerPairs: number;
  /** Number of 2-DOF higher pairs (cam-follower, gear mesh without slip lock) */
  higherPairs: number;
  /** Number of redundant (idle) degrees of freedom subtracted from effective mobility */
  redundantDof?: number;
}

export interface PlanarMobilityResult {
  valid: boolean;
  mobility: number;
  classification:
    | 'Overconstrained Structure'
    | 'Locked Structure (Truss)'
    | 'Single-DOF Mechanism (Constrained)'
    | 'Multi-DOF Mechanism'
    | 'Unconstrained Chain'
    | 'Invalid Input';
  warnings: string[];
  equationText: string;
}

export function computePlanarMobility(input: PlanarMobilityInput): PlanarMobilityResult {
  const { links, lowerPairs, higherPairs, redundantDof = 0 } = input;
  const warnings: string[] = [];

  if (
    !Number.isInteger(links) ||
    !Number.isInteger(lowerPairs) ||
    !Number.isInteger(higherPairs) ||
    !Number.isInteger(redundantDof) ||
    links < 2 ||
    lowerPairs < 0 ||
    higherPairs < 0 ||
    redundantDof < 0
  ) {
    return {
      valid: false,
      mobility: 0,
      classification: 'Invalid Input',
      warnings: ['Links must be an integer >= 2, and joint/redundant counts must be non-negative integers.'],
      equationText: 'M = 3(n - 1) - 2j_1 - j_2 - F_r',
    };
  }

  const rawMobility = 3 * (links - 1) - 2 * lowerPairs - higherPairs - redundantDof;

  if (links > 2 && lowerPairs + higherPairs < links - 1) {
    warnings.push('Joint count is insufficient to form a single connected chain; check for disconnected sub-assemblies.');
  }
  if (redundantDof > 0) {
    warnings.push(`Subtracting F_r = ${redundantDof} redundant/idle degree(s) of freedom (e.g., spinning roller).`);
  }

  let classification: PlanarMobilityResult['classification'];
  if (rawMobility < 0) {
    classification = 'Overconstrained Structure';
    warnings.push('Negative mobility indicates a statically indeterminate frame or geometric overconstraint (check parallel-link exceptions).');
  } else if (rawMobility === 0) {
    classification = 'Locked Structure (Truss)';
  } else if (rawMobility === 1) {
    classification = 'Single-DOF Mechanism (Constrained)';
  } else {
    classification = 'Multi-DOF Mechanism';
  }

  return {
    valid: true,
    mobility: rawMobility,
    classification,
    warnings,
    equationText: `M = 3(${links} - 1) - 2(${lowerPairs}) - ${higherPairs}${redundantDof > 0 ? ` - ${redundantDof}` : ''} = ${rawMobility}`,
  };
}

export type FourBarInversion = 'shortest-adjacent-to-ground' | 'shortest-is-ground' | 'shortest-is-coupler' | 'non-grashof';

export interface GrashofAnalysisResult {
  valid: boolean;
  s: number;
  l: number;
  p: number;
  q: number;
  sPlusL: number;
  pPlusQ: number;
  isGrashof: boolean;
  isChangePoint: boolean;
  classification: string;
  mechanismType: string;
  warnings: string[];
}

export function classifyFourBarGrashof(
  lengths: [number, number, number, number],
  fixedLinkIndex: 0 | 1 | 2 | 3 = 0
): GrashofAnalysisResult {
  const warnings: string[] = [];
  if (lengths.some((v) => !Number.isFinite(v) || v <= 0)) {
    return {
      valid: false,
      s: 0,
      l: 0,
      p: 0,
      q: 0,
      sPlusL: 0,
      pPlusQ: 0,
      isGrashof: false,
      isChangePoint: false,
      classification: 'Invalid Link Lengths',
      mechanismType: 'Cannot Assemble',
      warnings: ['All four link lengths must be strictly positive finite numbers.'],
    };
  }

  const maxLen = Math.max(...lengths);
  const sumRest = lengths.reduce((acc, v) => acc + v, 0) - maxLen;
  if (maxLen >= sumRest) {
    warnings.push(
      `Assembly impossible: longest link (${maxLen}) >= sum of remaining three links (${sumRest.toFixed(3)}).`
    );
    return {
      valid: false,
      s: Math.min(...lengths),
      l: maxLen,
      p: 0,
      q: 0,
      sPlusL: 0,
      pPlusQ: 0,
      isGrashof: false,
      isChangePoint: false,
      classification: 'Impossible Loop Closure',
      mechanismType: 'Broken Chain (l >= p + q + s)',
      warnings,
    };
  }

  const indexed = lengths.map((len, idx) => ({ len, idx })).sort((a, b) => a.len - b.len);
  const s = indexed[0].len;
  const p = indexed[1].len;
  const q = indexed[2].len;
  const l = indexed[3].len;
  const shortestIndex = indexed[0].idx;

  const sPlusL = s + l;
  const pPlusQ = p + q;
  const eps = 1e-9;
  const isChangePoint = Math.abs(sPlusL - pPlusQ) <= eps;
  const isGrashof = sPlusL < pPlusQ || isChangePoint;

  if (!isGrashof) {
    warnings.push('Non-Grashof linkage: no link can complete a full 360° rotation relative to any other link.');
    return {
      valid: true,
      s,
      l,
      p,
      q,
      sPlusL,
      pPlusQ,
      isGrashof: false,
      isChangePoint: false,
      classification: 'Class II (Non-Grashof: s + l > p + q)',
      mechanismType: 'Triple-Rocker',
      warnings,
    };
  }

  if (isChangePoint) {
    warnings.push('Change-point configuration (s + l = p + q): all links become collinear at dead-centre; anti-crossover guide needed.');
  }

  // Opposite to fixed link in cycle 0-1-2-3 is (fixedLinkIndex + 2) % 4
  const oppositeIndex = (fixedLinkIndex + 2) % 4;
  let mechanismType = 'Crank-Rocker';
  if (shortestIndex === fixedLinkIndex) {
    mechanismType = isChangePoint ? 'Change-Point Double-Crank' : 'Double-Crank (Drag-Link)';
  } else if (shortestIndex === oppositeIndex) {
    mechanismType = isChangePoint ? 'Change-Point Double-Rocker' : 'Grashof Double-Rocker (Full-Rotating Coupler)';
  } else {
    mechanismType = isChangePoint ? 'Change-Point Crank-Rocker' : 'Crank-Rocker';
  }

  return {
    valid: true,
    s,
    l,
    p,
    q,
    sPlusL,
    pPlusQ,
    isGrashof: true,
    isChangePoint,
    classification: isChangePoint ? 'Class III (Change-Point: s + l = p + q)' : 'Class I (Grashof: s + l < p + q)',
    mechanismType,
    warnings,
  };
}
