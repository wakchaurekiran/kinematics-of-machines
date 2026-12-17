import { describe, expect, it } from 'vitest';
import { evalMotionLawNormalized, generateCamProfile, generateSvajProgram } from '../solvers/unit4Solvers';

describe('Unit IV Cam SVAJ Motion Laws', () => {
  it('matches exact SHM boundary & peak formulas at u=0.5 and u=0', () => {
    const h = 40;
    const beta = Math.PI / 2; // 90 deg
    const mid = evalMotionLawNormalized('SHM', 0.5, beta, h);
    expect(mid.s).toBeCloseTo(20, 6);
    expect(mid.ds_dth).toBeCloseTo((Math.PI * h) / (2 * beta), 6); // 40 mm/rad
    expect(mid.d2s_dth2).toBeCloseTo(0, 6);

    const start = evalMotionLawNormalized('SHM', 0, beta, h);
    expect(start.d2s_dth2).toBeCloseTo((Math.PI * Math.PI * h) / (2 * beta * beta), 5);
  });

  it('verifies Cycloidal motion has zero acceleration at start and end boundaries (C² continuity)', () => {
    const beta = Math.PI / 2;
    const h = 30;
    const s0 = evalMotionLawNormalized('Cycloidal', 0, beta, h);
    const s1 = evalMotionLawNormalized('Cycloidal', 1, beta, h);
    const sPeakA = evalMotionLawNormalized('Cycloidal', 0.25, beta, h);
    expect(s0.ds_dth).toBeCloseTo(0, 6);
    expect(s0.d2s_dth2).toBeCloseTo(0, 6);
    expect(s1.d2s_dth2).toBeCloseTo(0, 6);
    expect(sPeakA.d2s_dth2).toBeCloseTo((2 * Math.PI * h) / (beta * beta), 5);
  });

  it('flags non-360° or non-zero-home cycles cleanly', () => {
    const bad = generateSvajProgram({
      segments: [
        { type: 'rise', durationDeg: 90, liftMm: 25, law: 'SHM' },
        { type: 'dwell', durationDeg: 180, liftMm: 0, law: 'SHM' },
      ],
      omegaCamRadS: 10,
    });
    expect(bad.valid).toBe(false);
    expect(bad.warnings.length).toBeGreaterThan(0);
  });
});

describe('Cam Profile, Pressure Angle & Undercutting Guards', () => {
  it('computes exact in-line SHM peak pressure angle formula tan(φ_mid) = (π h / 2β)/(Rp + h/2)', () => {
    const svaj = generateSvajProgram({
      segments: [
        { type: 'rise', durationDeg: 90, liftMm: 30, law: 'SHM' },
        { type: 'dwell', durationDeg: 90, liftMm: 0, law: 'SHM' },
        { type: 'return', durationDeg: 90, liftMm: 30, law: 'SHM' },
        { type: 'dwell', durationDeg: 90, liftMm: 0, law: 'SHM' },
      ],
      omegaCamRadS: 10,
      stepDeg: 5,
    });
    expect(svaj.valid).toBe(true);

    const prof = generateCamProfile({
      followerType: 'roller',
      baseRadiusMm: 50,
      rollerRadiusMm: 10,
      offsetMm: 0,
      svaj: svaj.samples,
    });
    // At theta=45° (u=0.5), Rp=60, s=15, s' = (pi*30)/(2 * pi/2) = 30 -> atan(30/75) = 21.801°
    const sample45 = prof.profile.find((p) => p.thetaDeg === 45)!;
    expect(sample45.pressureAngleDeg).toBeCloseTo(Math.atan2(30, 75) * (180 / Math.PI), 4);
    expect(prof.isUndercut).toBe(false);
  });

  it('detects excessive pressure angle (> 30°) and flat-faced cusp undercutting (ρ <= 0)', () => {
    const fastSvaj = generateSvajProgram({
      segments: [
        { type: 'rise', durationDeg: 40, liftMm: 40, law: 'SHM' },
        { type: 'return', durationDeg: 40, liftMm: 40, law: 'SHM' },
        { type: 'dwell', durationDeg: 280, liftMm: 0, law: 'SHM' },
      ],
      omegaCamRadS: 10,
      stepDeg: 2,
    });

    const rollerSmallBase = generateCamProfile({
      followerType: 'roller',
      baseRadiusMm: 22,
      rollerRadiusMm: 12,
      svaj: fastSvaj.samples,
    });
    expect(rollerSmallBase.maxPressureAngleDeg).toBeGreaterThan(30);
    expect(rollerSmallBase.warnings.length).toBeGreaterThan(0);

    const flatUndercut = generateCamProfile({
      followerType: 'flat-faced',
      baseRadiusMm: 20,
      svaj: fastSvaj.samples,
    });
    expect(flatUndercut.isUndercut).toBe(true);
  });
});
