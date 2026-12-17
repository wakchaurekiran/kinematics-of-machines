import { describe, expect, it } from 'vitest';
import {
  computeSpatialMobility,
  solveFourBarKinematics,
  solvePantograph,
  solveQuickReturn,
  solveRoboticArm,
  solveScotchYoke,
  solveSliderCrank,
  solveToggleMechanism,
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
