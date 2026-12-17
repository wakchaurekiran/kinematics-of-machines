import { describe, expect, it } from 'vitest';
import {
  solveCoriolisSystem,
  solveFourBarFullKinematics,
  solveFourBarInstantCentres,
  solveKleinsConstruction,
} from '../solvers/unit2Solvers';

describe('Unit II Vector-Loop Velocity & Acceleration Solver', () => {
  it('closes acceleration loop polygon with < 1e-6 mm/s^2 residual and matches finite-difference α3, α4', () => {
    const base = solveFourBarFullKinematics({
      L1: 140,
      L2: 55,
      L3: 125,
      L4: 95,
      theta2Deg: 50,
      omega2: 12,
      alpha2: 0,
    });
    expect(base.valid).toBe(true);
    expect(base.loopAccelResidual).toBeLessThan(1e-6);

    // Finite-difference check for constant ω2 (α = dω/dt = ω2 * dω/dθ2)
    const epsDeg = 0.001;
    const plus = solveFourBarFullKinematics({ L1: 140, L2: 55, L3: 125, L4: 95, theta2Deg: 50 + epsDeg, omega2: 12 });
    const minus = solveFourBarFullKinematics({ L1: 140, L2: 55, L3: 125, L4: 95, theta2Deg: 50 - epsDeg, omega2: 12 });
    const dThRad = 2 * epsDeg * (Math.PI / 180);
    const fdAlpha3 = ((plus.omega3 - minus.omega3) / dThRad) * 12;
    const fdAlpha4 = ((plus.omega4 - minus.omega4) / dThRad) * 12;

    expect(base.alpha3).toBeCloseTo(fdAlpha3, 1);
    expect(base.alpha4).toBeCloseTo(fdAlpha4, 1);
  });
});

describe('Instantaneous Centres & Kennedy Theorem Solver', () => {
  it('computes ω4 via Kennedy I24 collinearity matching vector-loop ω4', () => {
    const full = solveFourBarFullKinematics({ L1: 140, L2: 55, L3: 125, L4: 95, theta2Deg: 65, omega2: 10 });
    const icr = solveFourBarInstantCentres({ L1: 140, L2: 55, L3: 125, L4: 95, theta2Deg: 65, omega2: 10 });
    expect(icr.valid).toBe(true);
    expect(icr.I13).not.toBeNull();
    expect(icr.I24).not.toBeNull();
    expect(icr.omega4FromIcr!).toBeCloseTo(full.omega4, 4);
  });

  it('detects parallel coupler/ground case (I24 at infinity) on symmetric parallelogram', () => {
    const icr = solveFourBarInstantCentres({ L1: 100, L2: 50, L3: 100, L4: 50, theta2Deg: 60, omega2: 5 });
    expect(icr.valid).toBe(true);
    expect(icr.I24).toBeNull();
    expect(icr.warnings.some((w) => w.includes('parallel'))).toBe(true);
  });
});

describe('Coriolis Acceleration Solver', () => {
  it('computes orthogonal Coriolis magnitude 2 v_rel ω and polar vector sum', () => {
    const res = solveCoriolisSystem({
      armAngleDeg: 0,
      radialDistanceMm: 200,
      omegaRadS: 10,
      alphaRadS2: 0,
      vRelMmS: 500,
      aRelMmS2: 0,
    });
    // Centripetal = -0.2 * 100 = -20000 mm/s^2 along +x; Coriolis = 2*10*500 = 10000 mm/s^2 along +y
    expect(res.centripetalVec.x).toBeCloseTo(-20000, 4);
    expect(res.coriolisVec.y).toBeCloseTo(10000, 4);
    expect(res.coriolisMagnitudeMmS2).toBeCloseTo(10000, 4);
    expect(res.totalAccelMagnitudeMmS2).toBeCloseTo(Math.hypot(20000, 10000), 3);
  });
});

describe('Klein’s Construction Exact Equivalence', () => {
  it('matches exact analytical slider acceleration and conrod α to 4+ significant figures (Sadhu Singh Ex. 3.14)', () => {
    // Ex. 3.14: r = 300 mm, l = 1200 mm, N = 300 rpm (ω = 10π), θ = 60°
    const omega = (2 * Math.PI * 300) / 60;
    const res = solveKleinsConstruction({
      crankRadiusMm: 300,
      conrodLengthMm: 1200,
      thetaDeg: 60,
      omegaRadS: omega,
    });
    expect(res.valid).toBe(true);
    expect(res.H).not.toBeNull();
    expect(res.G).not.toBeNull();
    expect(res.kleinSliderAccelMS2).toBeCloseTo(res.analyticalSliderAccelMS2, 4);
    expect(res.kleinConrodAlphaRadS2).toBeCloseTo(res.analyticalConrodAlphaRadS2, 4);
    // Sadhu Singh Ex 3.14 reported ~108.56 m/s^2 magnitude & 213.8 rad/s^2
    expect(Math.abs(res.kleinSliderAccelMS2)).toBeGreaterThan(105);
    expect(Math.abs(res.kleinSliderAccelMS2)).toBeLessThan(112);
    expect(res.kleinConrodAlphaRadS2).toBeGreaterThan(210);
    expect(res.kleinConrodAlphaRadS2).toBeLessThan(220);
  });
});
