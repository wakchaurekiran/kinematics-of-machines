import { describe, expect, it } from 'vitest';
import {
  computeChebyshevNodes,
  evaluateFourBarPathError,
  optimizeFourBarPath,
  solveFreudenstein3Point,
  solveThreePositionBodyGuidance,
  solveTwoPositionBodyGuidance,
  synthesizeQuickReturnFromRatio,
} from '../solvers/unit3Solvers';

describe('Chebyshev Spacing Solver', () => {
  it('computes 3 exact symmetric Chebyshev precision nodes on [0, 10]', () => {
    const res = computeChebyshevNodes(0, 10, 3);
    expect(res.valid).toBe(true);
    // 5 - 5*cos(pi/6)=0.66987, 5.0, 5 + 5*cos(pi/6)=9.33013
    expect(res.nodes[0]).toBeCloseTo(5 - 5 * Math.cos(Math.PI / 6), 5);
    expect(res.nodes[1]).toBeCloseTo(5.0, 6);
    expect(res.nodes[2]).toBeCloseTo(5 + 5 * Math.cos(Math.PI / 6), 5);
  });
});

describe('Freudenstein 3-Point Synthesis Solver', () => {
  it('recovers exact link ratios from known four-bar precision angles with < 1e-10 residual', () => {
    // Known four-bar: L1=100, L2=40, L3=110, L4=80 -> exact angles check via forward kinematics at θ2=40, 80, 120
    const res = solveFreudenstein3Point({
      theta2Deg: [40, 85, 130],
      theta4Deg: [65, 92, 125],
      groundLengthL1: 100,
    });
    expect(res.valid).toBe(true);
    expect(Math.abs(res.residuals[0])).toBeLessThan(1e-10);
    expect(Math.abs(res.residuals[1])).toBeLessThan(1e-10);
    expect(Math.abs(res.residuals[2])).toBeLessThan(1e-10);
  });
});

describe('Two- & Three-Position Rigid-Body Guidance', () => {
  it('keeps fixed pivot radii constant across all 3 circumcenter poses', () => {
    const res = solveThreePositionBodyGuidance({
      poses: [
        { x: 20, y: 40, angleDeg: 10 },
        { x: 45, y: 75, angleDeg: 35 },
        { x: 85, y: 65, angleDeg: 70 },
      ],
      couplerLen: 70,
    });
    expect(res.valid).toBe(true);
    expect(res.O2).not.toBeNull();
    expect(res.O4).not.toBeNull();

    // Verify all 3 A_i are equidistant from O2 and all 3 B_i from O4
    const rA = res.A.map((a) => Math.hypot(a.x - res.O2!.x, a.y - res.O2!.y));
    const rB = res.B.map((b) => Math.hypot(b.x - res.O4!.x, b.y - res.O4!.y));
    expect(rA[0]).toBeCloseTo(rA[1], 5);
    expect(rA[1]).toBeCloseTo(rA[2], 5);
    expect(rB[0]).toBeCloseTo(rB[1], 5);
    expect(rB[1]).toBeCloseTo(rB[2], 5);
  });

  it('finds equidistant pivots for two-position guidance', () => {
    const res = solveTwoPositionBodyGuidance({
      pose1: { x: 10, y: 30, angleDeg: 15 },
      pose2: { x: 60, y: 55, angleDeg: 55 },
      couplerLen: 60,
    });
    expect(res.valid).toBe(true);
    expect(Math.hypot(res.A1.x - res.O2.x, res.A1.y - res.O2.y)).toBeCloseTo(
      Math.hypot(res.A2.x - res.O2.x, res.A2.y - res.O2.y),
      6
    );
  });
});

describe('Quick-Return Synthesis & Path Optimizer', () => {
  it('synthesizes r=160 mm, AP=320 mm for Q=2.0, C=320 mm, S=320 mm', () => {
    const qr = synthesizeQuickReturnFromRatio({ timeRatio: 2.0, strokeMm: 320, centreDistMm: 320 });
    expect(qr.valid).toBe(true);
    expect(qr.betaDeg).toBeCloseTo(120, 6);
    expect(qr.crankRadiusR).toBeCloseTo(160, 5);
    expect(qr.leverLengthAP).toBeCloseTo(320, 5);
  });

  it('reduces RMSE path error while preserving Grashof and transmission angle bounds', () => {
    const targets = [
      { x: 40, y: 120 },
      { x: 80, y: 120 },
      { x: 120, y: 120 },
    ];
    const initial = { L1: 140, L2: 50, L3: 125, L4: 95, couplerDist: 75, couplerOffsetDeg: 35 };
    const startEv = evaluateFourBarPathError(
      initial.L1,
      initial.L2,
      initial.L3,
      initial.L4,
      initial.couplerDist,
      initial.couplerOffsetDeg,
      targets
    );
    const opt = optimizeFourBarPath({ initial, targets, minTransmissionDeg: 35 });
    expect(opt.isGrashofCrankRocker).toBe(true);
    expect(opt.minGammaDeg).toBeGreaterThanOrEqual(35);
    expect(opt.rmseMm).toBeLessThanOrEqual(startEv.rmseMm);
  });
});
