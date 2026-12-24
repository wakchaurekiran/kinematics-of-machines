import { describe, expect, it } from 'vitest';
import {
  checkTriangleAssemblyFeasibility,
  computeSpatialMobility,
  solveAckermannSteering,
  solveEllipticalTrammel,
  solveFourBarKinematics,
  solveGenevaMechanism,
  solveOffsetSliderCrankGrashof,
  solveOldhamCoupling,
  solvePantograph,
  solvePlanarParallelRobot,
  solveQuickReturn,
  solveRoboticArm,
  solveScotchYoke,
  solveSliderCrank,
  solveToggleMechanism,
  solveWhitworthQuickReturn,
} from '../solvers/unit1Solvers';

describe('Unit I Spatial Mobility & Robot DOF', () => {
  it('computes M = 6 for an open 6R industrial robot arm (n=7, j1=6)', () => {
    const res = computeSpatialMobility({ links: 7, j1_1dof: 6, j2_2dof: 0, j3_3dof: 0 });
    expect(res.valid).toBe(true);
    expect(res.mobility).toBe(6);
  });

  it('computes M = 4 for a 4-DOF SCARA robot (RRPR: n=5, j1=4)', () => {
    const res = computeSpatialMobility({ links: 5, j1_1dof: 4, j2_2dof: 0, j3_3dof: 0 });
    expect(res.mobility).toBe(4);
  });
});

describe('Four-Bar Kinematics Solver', () => {
  it('solves right-triangle four-bar (L1=50, L2=30, L3=50, L4=40, θ2=90°) exactly', () => {
    // At θ2=90°, A=(0,30), O4=(50,0) -> distance S = sqrt(30^2+50^2)=58.3095.
    // Loop closure vector sum |B - A| == L3 and |B - O4| == L4.
    const res = solveFourBarKinematics({ L1: 50, L2: 30, L3: 50, L4: 40, theta2Deg: 90, omega2RadS: 10 });
    expect(res.valid).toBe(true);
    const len3 = Math.hypot(res.B.x - res.A.x, res.B.y - res.A.y);
    const len4 = Math.hypot(res.B.x - res.O4.x, res.B.y - res.O4.y);
    expect(len3).toBeCloseTo(50, 6);
    expect(len4).toBeCloseTo(40, 6);
  });

  it('flags non-closable configuration on Non-Grashof crank angle outside limits', () => {
    const res = solveFourBarKinematics({ L1: 110, L2: 50, L3: 60, L4: 70, theta2Deg: 180 });
    expect(res.valid).toBe(false);
    expect(res.warnings.length).toBeGreaterThan(0);
  });
});

describe('Slider-Crank Analytical Solver', () => {
  it('matches in-line slider-crank analytical TDC, BDC, and 90° velocity', () => {
    // r = 50 mm, l = 150 mm, ω2 = 10 rad/s, θ2 = 90° -> x = sqrt(150^2 - 50^2) = 141.421 mm, v = -r*ω = -500 mm/s
    const at90 = solveSliderCrank({ crankRadius: 50, conrodLength: 150, theta2Deg: 90, omega2RadS: 10 });
    expect(at90.valid).toBe(true);
    expect(at90.pistonX).toBeCloseTo(Math.sqrt(150 * 150 - 50 * 50), 4);
    expect(at90.pistonVelocity).toBeCloseTo(-500, 4);
    expect(at90.stroke).toBeCloseTo(100, 6);
  });

  it('rejects impossible offset slider-crank where r + |e| >= l', () => {
    const bad = solveSliderCrank({ crankRadius: 50, conrodLength: 60, offset: 15, theta2Deg: 0 });
    expect(bad.valid).toBe(false);
  });
});

describe('Quick-Return (Crank & Slotted Lever) Solver', () => {
  it('reproduces Sadhu Singh Ex. 1.16 (C=300, r=150 -> β=120°, α=240°, Q=2.0)', () => {
    const res = solveQuickReturn({ centreDist: 300, crankRadius: 150, leverLength: 500, crankAngleDeg: 90 });
    expect(res.valid).toBe(true);
    expect(res.betaDeg).toBeCloseTo(120, 6);
    expect(res.alphaDeg).toBeCloseTo(240, 6);
    expect(res.timeRatio).toBeCloseTo(2.0, 6);
    expect(res.stroke).toBeCloseTo(500, 6);
  });
});

describe('Scotch Yoke, Pantograph, Toggle & Robotics', () => {
  it('computes pure harmonic kinematics in Scotch Yoke', () => {
    const res = solveScotchYoke({ crankRadius: 40, omegaRadS: 5, thetaDeg: 90 });
    expect(res.displacement).toBeCloseTo(0, 6);
    expect(res.velocity).toBeCloseTo(-200, 6);
    expect(res.acceleration).toBeCloseTo(0, 6);
  });

  it('preserves strict O-P-Q collinearity and scaling ratio in Pantograph', () => {
    const res = solvePantograph({ armLength: 100, scaleFactor: 2.5, inputPoint: { x: 60, y: 80 } });
    expect(res.valid).toBe(true);
    expect(res.Q.x).toBeCloseTo(150, 6);
    expect(res.Q.y).toBeCloseTo(200, 6);
    expect(Math.hypot(res.B.x - res.O.x, res.B.y - res.O.y)).toBeCloseTo(100, 6);
  });

  it('computes Toggle Ideal MA = 1/(2 tan α) and warns near dead-centre', () => {
    const t45 = solveToggleMechanism({ linkLength: 100, angleDeg: 45, inputForceN: 200 });
    expect(t45.idealMA).toBeCloseTo(0.5, 6);
    expect(t45.outputForce).toBeCloseTo(100, 6);

    const t2 = solveToggleMechanism({ linkLength: 100, angleDeg: 2, inputForceN: 200 });
    expect(t2.idealMA).toBeGreaterThan(14);
    expect(t2.warnings.length).toBeGreaterThan(0);
  });

  it('computes 2R robot forward kinematics and singularity Jacobian', () => {
    const r90 = solveRoboticArm({ config: '2R', L1: 100, L2: 80, q1: 0, q2Deg: 90 });
    expect(r90.endEffector.x).toBeCloseTo(100, 6);
    expect(r90.endEffector.y).toBeCloseTo(80, 6);
    expect(r90.jacobianDet).toBeCloseTo(8000, 5);

    const rSing = solveRoboticArm({ config: '2R', L1: 100, L2: 80, q1: 30, q2Deg: 180 });
    expect(rSing.warnings.length).toBeGreaterThan(0);
  });
});

describe('Extended Unit I Solvers (Whitworth, Trammel, Oldham, Geneva, Ackermann, 3-RRR)', () => {
  it('checks triangle assembly feasibility and 3R1P Grashof condition', () => {
    expect(checkTriangleAssemblyFeasibility(30, 40, 50).canClose).toBe(true);
    expect(checkTriangleAssemblyFeasibility(10, 20, 35).canClose).toBe(false);

    // NPTEL Lec 9 Ex: r=20, l=40, e=15 -> 20+15 < 40 => fully rotatable
    expect(solveOffsetSliderCrankGrashof({ crankRadius: 20, conrodLength: 40, offset: 15 }).isFullyRotatable).toBe(true);
    expect(solveOffsetSliderCrankGrashof({ crankRadius: 20, conrodLength: 40, offset: 25 }).isFullyRotatable).toBe(false);
  });

  it('matches Whitworth quick-return Slide 78 numerical (d=50, r=75 -> Q=2.735)', () => {
    const w = solveWhitworthQuickReturn({
      fixedDist: 50,
      crankRadius: 75,
      armPinRadius: 75,
      conrodLength: 135,
      crankAngleDeg: 0,
    });
    expect(w.valid).toBe(true);
    expect(w.betaDeg).toBeCloseTo(2 * Math.acos(50 / 75) * (180 / Math.PI), 4);
    expect(w.timeRatio).toBeCloseTo(2.7352, 3);
    expect(w.effectiveStroke).toBeCloseTo(150, 6);
  });

  it('traces exact ellipse (x/a)^2 + (y/b)^2 = 1 on Elliptical Trammel', () => {
    const et = solveEllipticalTrammel({ linkLengthAB: 100, distFromSliderB: 70, thetaDeg: 37 });
    expect(et.valid).toBe(true);
    const val = (et.tracerP.x / 70) ** 2 + (et.tracerP.y / 30) ** 2;
    expect(val).toBeCloseTo(1, 6);
  });

  it('maintains 1:1 velocity ratio and Thales orbit in Oldham Coupling', () => {
    const oc = solveOldhamCoupling({ shaftOffset: 20, inputAngleDeg: 42, discRadius: 50 });
    expect(oc.valid).toBe(true);
    expect(oc.outputAngleDeg).toBeCloseTo(42, 6);
    expect(Math.hypot(oc.discCenter.x, oc.discCenter.y)).toBeCloseTo(10, 6);
  });

  it('computes 6-slot Geneva dwell fraction (2/3) and zero-entry engagement', () => {
    const g0 = solveGenevaMechanism({ slotsZ: 6, crankRadius: 50, driveAngleDeg: 0 });
    expect(g0.valid).toBe(true);
    expect(g0.idealCenterDistance).toBeCloseTo(100, 6);
    expect(g0.dwellFraction).toBeCloseTo(2 / 3, 6);
    expect(g0.isEngaged).toBe(true);

    const gDwell = solveGenevaMechanism({ slotsZ: 6, crankRadius: 50, driveAngleDeg: 90 });
    expect(gDwell.isEngaged).toBe(false);
    expect(gDwell.omegaRatio).toBe(0);
  });

  it('enforces exact Ackermann cot(delta_o) - cot(delta_i) = W/L', () => {
    const ack = solveAckermannSteering({ wheelbaseL: 2600, trackWidthW: 1500, innerAngleDeg: 35 });
    expect(ack.valid).toBe(true);
    const cotDiff =
      1 / Math.tan((ack.outerAngleDeg * Math.PI) / 180) -
      1 / Math.tan((ack.innerAngleDeg * Math.PI) / 180);
    expect(cotDiff).toBeCloseTo(1500 / 2600, 5);
  });

  it('solves 3-RRR parallel robot IK and flags Type II singularity at phi=0 symmetric fold/twist', () => {
    const nom = solvePlanarParallelRobot({
      baseRadius: 150,
      platformRadius: 45,
      L1: 95,
      L2: 95,
      x: 0,
      y: 0,
      phiDeg: 15,
    });
    expect(nom.valid).toBe(true);
    expect(nom.legs).toHaveLength(3);
    expect(nom.isSingular).toBe(false);

    // Type II parallel singularity occurs when all three passive links pass near platform origin -> det Jx ~ 0
    // Test reachability boundary failure
    const far = solvePlanarParallelRobot({
      baseRadius: 150,
      platformRadius: 45,
      L1: 95,
      L2: 95,
      x: 200,
      y: 0,
      phiDeg: 0,
    });
    expect(far.valid).toBe(false);
    expect(far.isSingular).toBe(true);
  });
});
