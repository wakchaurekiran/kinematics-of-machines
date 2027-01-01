import { describe, expect, it } from 'vitest';
import {
  computeKutzbach,
  getAmtModeTrajectory,
  getFrontLoaderCycleInputs,
  solveAdaptiveMotionTrainer,
  solveBonnetMechanism,
  solveDoorDamperMechanism,
  solveEllipticalMachineMechanism,
  solveFrontLoaderMechanism,
  solveSlidingArmDoorMechanism,
  stepDoorDamperDynamic,
} from '../solvers/realWorldMechanismsSolvers';

describe('Real-World Mechanisms Kutzbach & Loop-Closure Solvers', () => {
  it('computes verified planar Kutzbach DOF for all 6 mechanisms (including coincident pins & rolling)', () => {
    // A. Bonnet: 4 links, 4R -> 1 DOF
    expect(computeKutzbach(4, 4, 0, 0).effectiveMobility).toBe(1);
    // B. Door Damper: 4 links, 4R -> 1 DOF
    expect(computeKutzbach(4, 4, 0, 0).effectiveMobility).toBe(1);
    // C. Hydraulic Front Loader: 9 links, 9R (7 binary + 1 ternary pin 6-7-8) + 2P = 11 J1 -> 2 DOF
    expect(computeKutzbach(9, 9, 2, 0).effectiveMobility).toBe(2);
    // D. Sliding-Arm Door: 4 links, 3R + 1P -> 1 DOF
    expect(computeKutzbach(4, 3, 1, 0).effectiveMobility).toBe(1);
    // E. Elliptical EFX: 6 links, 6R + 1H (higher pair J2=1), subtract 1 passive roller spin Fr=1 -> 1 DOF
    expect(computeKutzbach(6, 6, 0, 1, 1).effectiveMobility).toBe(1);
    // F. Precor AMT 100i: 7 links, 8R (6 binary + 1 coincident ternary ground pin 1-4-7) -> 2 DOF
    expect(computeKutzbach(7, 8, 0, 0).effectiveMobility).toBe(2);
  });

  it('A. Bonnet Opening preserves rigid link lengths across full 60°..155° sweep', () => {
    const params = { L1: 110, L2: 175, L3: 135, L4: 155, omega2RadS: 1.5 };
    for (let deg = 60; deg <= 155; deg += 5) {
      const s = solveBonnetMechanism({ ...params, theta2Deg: deg });
      expect(s.valid).toBe(true);
      expect(Math.hypot(s.A.x - s.O2.x, s.A.y - s.O2.y)).toBeCloseTo(175, 5);
      expect(Math.hypot(s.B.x - s.A.x, s.B.y - s.A.y)).toBeCloseTo(135, 5);
      expect(Math.hypot(s.B.x - s.O4.x, s.B.y - s.O4.y)).toBeCloseTo(155, 5);
      expect(s.loopResidualMm).toBeLessThan(1e-5);
    }
  });

  it('B. Door Damper exhibits strong velocity-ratio surge near closed position and brakes smoothly in dynamic model', () => {
    const base = { O4x: -42, O4y: -38, L2: 82, L3: 76, L4: 128, doorLength: 260, omega2RadS: -1.0 };
    const open = solveDoorDamperMechanism({ ...base, doorAngleDeg: 20 });
    const nearlyClosed = solveDoorDamperMechanism({ ...base, doorAngleDeg: -88 });
    expect(open.valid).toBe(true);
    expect(nearlyClosed.valid).toBe(true);
    expect(Math.abs(nearlyClosed.velocityRatioW4OverW2)).toBeGreaterThan(Math.abs(open.velocityRatioW4OverW2) * 2.5);
    expect(nearlyClosed.overlapAngleDeg).toBeLessThan(25);
    const step = stepDoorDamperDynamic({ ...base, doorAngleDeg: -85 }, -1.2, 1.5, 4.0, 2.0, 0.02);
    expect(step.nextAngleDeg).toBeGreaterThanOrEqual(-90);
    expect(Math.abs(step.nextOmega2)).toBeLessThan(1.2);
  });

  it('C. Hydraulic Front Loader solves 2-DOF boom & tilt loops and scripted loading cycle with <1e-5 mm residual', () => {
    for (let u = 0; u < 1; u += 0.05) {
      const cyc = getFrontLoaderCycleInputs(u);
      const s = solveFrontLoaderMechanism({ liftExtMm: cyc.liftExtMm, tiltExtMm: cyc.tiltExtMm, liftRateMmS: 10 });
      expect(s.valid).toBe(true);
      expect(s.loopResidualMm).toBeLessThan(1e-5);
    }
    const impossible = solveFrontLoaderMechanism({ liftExtMm: 280, tiltExtMm: 70 });
    expect(impossible.valid).toBe(false);
    expect(impossible.warnings.length).toBeGreaterThan(0);
  });

  it('D. Sliding-Arm Door keeps slider strictly collinear on rotating door track', () => {
    const base = { wallSpanD1: 120, armLengthL2: 165, doorLength: 310, omega4RadS: -1.0 };
    for (let deg = 0; deg >= -105; deg -= 15) {
      const s = solveSlidingArmDoorMechanism({ ...base, doorAngleDeg: deg });
      expect(s.valid).toBe(true);
      expect(s.trackConstraintResidualMm).toBeLessThan(1e-5);
      expect(Math.hypot(s.A_slider.x - s.O2.x, s.A_slider.y - s.O2.y)).toBeCloseTo(165, 5);
    }
    const wideShut = solveSlidingArmDoorMechanism({ ...base, doorAngleDeg: 0 });
    const wideOpen = solveSlidingArmDoorMechanism({ ...base, doorAngleDeg: -90 });
    expect(wideShut.sliderDistS).toBeCloseTo(285, 4);
    expect(wideOpen.sliderDistS).toBeCloseTo(Math.sqrt(165 * 165 - 120 * 120), 4);
  });

  it('E. Elliptical EFX maintains roller-ramp normal offset Rw across full 360° crank and adjustable inclinations', () => {
    for (const slope of [8, 16, 22]) {
      for (let deg = 0; deg < 360; deg += 20) {
        const s = solveEllipticalMachineMechanism({
          crankRadiusR2: 62,
          footLinkL3: 275,
          rollerRadiusRw: 18,
          rampSlopeDeg: slope,
          theta2Deg: deg,
        });
        expect(s.valid).toBe(true);
        expect(s.rampContactResidualMm).toBeLessThan(1e-5);
      }
    }
  });

  it('F. Adaptive Motion Trainer preserves true 2-DOF behavior across Stepping, Walking & Running modes', () => {
    const stepPts: number[] = [];
    const runPts: number[] = [];
    for (let deg = 0; deg < 360; deg += 20) {
      const mStep = getAmtModeTrajectory('stepping', deg);
      const sStep = solveAdaptiveMotionTrainer({ theta2Deg: deg, theta7Deg: mStep.theta7Deg });
      expect(sStep.valid).toBe(true);
      expect(sStep.loopResidualMm).toBeLessThan(1e-5);
      stepPts.push(sStep.footPad.x);

      const mRun = getAmtModeTrajectory('running', deg);
      const sRun = solveAdaptiveMotionTrainer({ theta2Deg: deg, theta7Deg: mRun.theta7Deg });
      expect(sRun.valid).toBe(true);
      expect(sRun.loopResidualMm).toBeLessThan(1e-5);
      runPts.push(sRun.footPad.x);
    }
    const stepSpanX = Math.max(...stepPts) - Math.min(...stepPts);
    const runSpanX = Math.max(...runPts) - Math.min(...runPts);
    expect(runSpanX).toBeGreaterThan(stepSpanX * 2.5);
  });
});
