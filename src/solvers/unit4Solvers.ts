/**
 * Pure deterministic kinematic solvers for Unit IV (CO4):
 * Cams & Follower Mechanisms — SVAJ motion programs (UV, SHM, UAD, Cycloidal),
 * Translating Knife-Edge / Roller / Flat-Faced & Offset Cam Profile Generation,
 * Pressure Angle, and Radius-of-Curvature Undercutting Guard.
 *
 * ZERO React or DOM dependencies.
 */

import { Point2D } from './unit1Solvers';

export type CamMotionLaw = 'UV' | 'SHM' | 'UAD' | 'Cycloidal';
export type FollowerType = 'knife-edge' | 'roller' | 'flat-faced';

export interface CamSegment {
  type: 'rise' | 'dwell' | 'return';
  durationDeg: number;
  liftMm: number; // height gain for rise, drop for return, 0 for dwell
  law: CamMotionLaw;
}

export interface SvajPoint {
  thetaDeg: number;
  sMm: number;      // Displacement s (mm)
  vMmPerRad: number; // Kinematic velocity ds/dθ (mm/rad)
  aMmPerRad2: number; // Kinematic accel d²s/dθ² (mm/rad²)
  jMmPerRad3: number; // Kinematic jerk d³s/dθ³ (mm/rad³)
  vMmS: number;     // Time velocity (mm/s)
  aMmS2: number;    // Time accel (mm/s²)
  jMmS3: number;    // Time jerk (mm/s³)
}

export function evalMotionLawNormalized(
  law: CamMotionLaw,
  u: number, // 0..1
  betaRad: number,
  h: number
): { s: number; ds_dth: number; d2s_dth2: number; d3s_dth3: number } {
  if (betaRad <= 0) return { s: h, ds_dth: 0, d2s_dth2: 0, d3s_dth3: 0 };
  const clampedU = Math.max(0, Math.min(1, u));

  switch (law) {
    case 'UV':
      return {
        s: h * clampedU,
        ds_dth: h / betaRad,
        d2s_dth2: 0,
        d3s_dth3: 0,
      };
    case 'SHM': {
      const pu = Math.PI * clampedU;
      return {
        s: 0.5 * h * (1 - Math.cos(pu)),
        ds_dth: ((Math.PI * h) / (2 * betaRad)) * Math.sin(pu),
        d2s_dth2: ((Math.PI * Math.PI * h) / (2 * betaRad * betaRad)) * Math.cos(pu),
        d3s_dth3: -((Math.PI ** 3 * h) / (2 * betaRad ** 3)) * Math.sin(pu),
      };
    }
    case 'UAD': {
      if (clampedU <= 0.5) {
        return {
          s: 2 * h * clampedU * clampedU,
          ds_dth: ((4 * h) / betaRad) * clampedU,
          d2s_dth2: (4 * h) / (betaRad * betaRad),
          d3s_dth3: 0,
        };
      }
      const rem = 1 - clampedU;
      return {
        s: h * (1 - 2 * rem * rem),
        ds_dth: ((4 * h) / betaRad) * rem,
        d2s_dth2: -(4 * h) / (betaRad * betaRad),
        d3s_dth3: 0,
      };
    }
    case 'Cycloidal': {
      const tpu = 2 * Math.PI * clampedU;
      return {
        s: h * (clampedU - Math.sin(tpu) / (2 * Math.PI)),
        ds_dth: (h / betaRad) * (1 - Math.cos(tpu)),
        d2s_dth2: ((2 * Math.PI * h) / (betaRad * betaRad)) * Math.sin(tpu),
        d3s_dth3: ((4 * Math.PI * Math.PI * h) / (betaRad ** 3)) * Math.cos(tpu),
      };
    }
  }
}

export interface CamProgramResult {
  valid: boolean;
  totalAngleDeg: number;
  samples: SvajPoint[];
  peakVelocityMmS: number;
  peakAccelMmS2: number;
  peakJerkMmS3: number;
  warnings: string[];
}

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export function generateSvajProgram(params: {
  segments: CamSegment[];
  omegaCamRadS: number;
  stepDeg?: number;
}): CamProgramResult {
  const { segments, omegaCamRadS, stepDeg = 5 } = params;
  const warnings: string[] = [];

  const totalAngleDeg = segments.reduce((acc, s) => acc + s.durationDeg, 0);
  if (Math.abs(totalAngleDeg - 360) > 0.5) {
    warnings.push(`Cam cycle durations sum to ${totalAngleDeg.toFixed(1)}° (must equal 360° for closed shaft revolution).`);
  }

  let currentHeight = 0;
  const segWindows = segments.map((seg) => {
    const startDeg = currentHeight; // track sequentially below
    void startDeg;
    return seg;
  });

  // Compute start/end height & angle windows
  let angleCursor = 0;
  let heightCursor = 0;
  const windows = segWindows.map((seg) => {
    const startDeg = angleCursor;
    const endDeg = angleCursor + seg.durationDeg;
    const startH = heightCursor;
    const endH = seg.type === 'rise' ? startH + seg.liftMm : seg.type === 'return' ? startH - seg.liftMm : startH;
    angleCursor = endDeg;
    heightCursor = endH;
    return { ...seg, startDeg, endDeg, startH, endH };
  });

  if (Math.abs(heightCursor) > 0.05) {
    warnings.push(`Follower displacement ends at ${heightCursor.toFixed(2)} mm instead of returning to 0 mm home position.`);
  }
  if (segments.some((s) => s.law === 'UV' && s.type !== 'dwell')) {
    warnings.push('Uniform Velocity (UV) motion causes infinite acceleration/jerk impulses at segment corners—unsuitable for high speeds.');
  }

  const samples: SvajPoint[] = [];
  let peakV = 0;
  let peakA = 0;
  let peakJ = 0;

  for (let th = 0; th <= 360; th += stepDeg) {
    const win = windows.find((w) => th >= w.startDeg - 1e-6 && th <= w.endDeg + 1e-6) ?? windows[windows.length - 1];
    let sMm = win.startH;
    let vRad = 0;
    let aRad2 = 0;
    let jRad3 = 0;

    if (win.type !== 'dwell' && win.durationDeg > 0) {
      const betaRad = win.durationDeg * DEG2RAD;
      const u = (th - win.startDeg) / win.durationDeg;
      const raw = evalMotionLawNormalized(win.law, u, betaRad, win.liftMm);
      const sign = win.type === 'rise' ? 1 : -1;
      sMm = win.startH + sign * raw.s;
      vRad = sign * raw.ds_dth;
      aRad2 = sign * raw.d2s_dth2;
      jRad3 = sign * raw.d3s_dth3;
    }

    const vMmS = vRad * omegaCamRadS;
    const aMmS2 = aRad2 * omegaCamRadS * omegaCamRadS;
    const jMmS3 = jRad3 * omegaCamRadS ** 3;

    peakV = Math.max(peakV, Math.abs(vMmS));
    peakA = Math.max(peakA, Math.abs(aMmS2));
    peakJ = Math.max(peakJ, Math.abs(jMmS3));

    samples.push({ thetaDeg: th, sMm, vMmPerRad: vRad, aMmPerRad2: aRad2, jMmPerRad3: jRad3, vMmS, aMmS2, jMmS3 });
  }

  return {
    valid: Math.abs(totalAngleDeg - 360) <= 0.5 && Math.abs(heightCursor) <= 0.05,
    totalAngleDeg,
    samples,
    peakVelocityMmS: peakV,
    peakAccelMmS2: peakA,
    peakJerkMmS3: peakJ,
    warnings,
  };
}

export interface CamProfileSample {
  thetaDeg: number;
  pitchX: number;
  pitchY: number;
  camX: number;
  camY: number;
  pressureAngleDeg: number;
  curvatureRadiusMm: number;
  isUndercut: boolean;
}

export interface CamProfileResult {
  valid: boolean;
  primeRadiusMm: number;
  maxPressureAngleDeg: number;
  minCurvatureRadiusMm: number;
  isUndercut: boolean;
  profile: CamProfileSample[];
  warnings: string[];
}

export function generateCamProfile(params: {
  followerType: FollowerType;
  baseRadiusMm: number;
  rollerRadiusMm?: number;
  offsetMm?: number;
  svaj: SvajPoint[];
}): CamProfileResult {
  const { followerType, baseRadiusMm: Rb, rollerRadiusMm = 10, offsetMm: e = 0, svaj } = params;
  const warnings: string[] = [];

  const Rf = followerType === 'roller' ? rollerRadiusMm : 0;
  const Rp = Rb + Rf;

  if (Rb <= 5) {
    return {
      valid: false,
      primeRadiusMm: Rp,
      maxPressureAngleDeg: 0,
      minCurvatureRadiusMm: 0,
      isUndercut: true,
      profile: [],
      warnings: ['Base circle radius R_b must exceed 5 mm.'],
    };
  }
  if (Math.abs(e) >= Rp) {
    return {
      valid: false,
      primeRadiusMm: Rp,
      maxPressureAngleDeg: 90,
      minCurvatureRadiusMm: 0,
      isUndercut: true,
      profile: [],
      warnings: [`Offset |e| (${Math.abs(e)} mm) cannot equal or exceed prime circle radius R_p (${Rp} mm).`],
    };
  }
  if (followerType === 'flat-faced' && Math.abs(e) > 0) {
    warnings.push('Offset e has negligible kinematic effect on a translating flat-faced follower (φ = 0° always); ensure face covers max |ds/dθ|.');
  }

  const y0 = Math.sqrt(Rp * Rp - e * e);
  const profile: CamProfileSample[] = [];
  let maxPhi = 0;
  let minRho = Infinity;
  let anyUndercut = false;

  for (const pt of svaj) {
    const th = pt.thetaDeg * DEG2RAD;
    const s = pt.sMm;
    const sp = pt.vMmPerRad;
    const spp = pt.aMmPerRad2;

    if (followerType === 'flat-faced') {
      // Exact envelope coordinates for flat-faced radial follower (Uicker Ch.5 §5.9 / Norton):
      // Cam coordinate rotated by -theta: R_vec = (Rb + s) e_y + sp e_x rotated
      const yLocal = Rb + s;
      const xLocal = sp;
      const camX = xLocal * Math.cos(th) + yLocal * Math.sin(th);
      const camY = -xLocal * Math.sin(th) + yLocal * Math.cos(th);
      const rho = Rb + s + spp;
      const under = rho <= 0;
      if (under) anyUndercut = true;
      minRho = Math.min(minRho, rho);
      profile.push({
        thetaDeg: pt.thetaDeg,
        pitchX: camX,
        pitchY: camY,
        camX,
        camY,
        pressureAngleDeg: 0,
        curvatureRadiusMm: rho,
        isUndercut: under,
      });
      continue;
    }

    // Knife-edge or Roller follower (Myszka §9.9.2 with offset generalization)
    const yTotal = y0 + s;
    const phiRad = Math.atan2(sp - e, yTotal);
    const phiDeg = phiRad * RAD2DEG;
    maxPhi = Math.max(maxPhi, Math.abs(phiDeg));

    // Pitch point rotated around cam center (positive y = home axis, positive x = 90° CW -> cam CCW)
    const pitchX = e * Math.cos(th) + yTotal * Math.sin(th);
    const pitchY = -e * Math.sin(th) + yTotal * Math.cos(th);

    // Offset inward along surface normal (angle th - phi)
    const camX = pitchX - Rf * Math.sin(th - phiRad);
    const camY = pitchY - Rf * Math.cos(th - phiRad);

    // Pitch-curve radius of curvature (for offset e=0 exact closed formula R(θ) = Rp + s)
    const R = Math.hypot(e, yTotal);
    const dR = (yTotal * sp) / Math.max(R, 1e-6);
    const d2R = (yTotal * spp + sp * sp) / Math.max(R, 1e-6) - (yTotal * yTotal * sp * sp) / Math.max(R ** 3, 1e-6);
    const denom = R * R + 2 * dR * dR - R * d2R;
    const rhoPitch = Math.abs(denom) > 1e-6 ? ((R * R + dR * dR) ** 1.5) / denom : 9999;

    const under = followerType === 'roller' ? rhoPitch <= Rf : rhoPitch <= 0;
    if (under) anyUndercut = true;
    minRho = Math.min(minRho, rhoPitch);

    profile.push({
      thetaDeg: pt.thetaDeg,
      pitchX,
      pitchY,
      camX,
      camY,
      pressureAngleDeg: phiDeg,
      curvatureRadiusMm: rhoPitch,
      isUndercut: under,
    });
  }

  if (maxPhi > 30) {
    warnings.push(`Maximum pressure angle |φ| = ${maxPhi.toFixed(1)}° exceeds the 30° industrial limit—increase base circle R_b or rise angle β.`);
  }
  if (anyUndercut) {
    warnings.push(
      followerType === 'roller'
        ? `Undercutting detected! Minimum pitch radius of curvature (${minRho.toFixed(1)} mm) ≤ roller radius R_f (${Rf} mm).`
        : `Flat-faced/knife cam cusp undercutting detected (min ρ = ${minRho.toFixed(1)} mm ≤ 0). Increase R_b!`
    );
  }

  return {
    valid: !anyUndercut,
    primeRadiusMm: Rp,
    maxPressureAngleDeg: maxPhi,
    minCurvatureRadiusMm: minRho,
    isUndercut: anyUndercut,
    profile,
    warnings,
  };
}

/**
 * Helper computing peak analytical follower location at θ for animation
 */
export function evaluateFollowerAtAngle(svaj: SvajPoint[], thetaDeg: number): SvajPoint {
  const norm = ((thetaDeg % 360) + 360) % 360;
  let best = svaj[0];
  let bestDiff = Infinity;
  for (const s of svaj) {
    const d = Math.abs(s.thetaDeg - norm);
    if (d < bestDiff) {
      bestDiff = d;
      best = s;
    }
  }
  return best;
}

export type { Point2D };
