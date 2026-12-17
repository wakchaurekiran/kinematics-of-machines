import { describe, expect, it } from 'vitest';
import {
  generateInvoluteToothProfile,
  solveAutomotiveDifferential,
  solveHookesJoint,
  solvePlanetaryGearTrain,
  solveRevertedGearTrain,
  solveSimpleOrCompoundTrain,
  solveSpurGearPair,
  solveVehicleTransmissionCaseStudy,
} from '../solvers/unit5Solvers';

describe('Unit V Deterministic Gear, Epicyclic & Hooke Joint Solvers', () => {
  it('generates involute tooth geometry with exact pitch & base circle radii and flags root under-base condition', () => {
    const res = generateInvoluteToothProfile({ moduleMm: 5, teeth: 14, pressureAngleDeg: 20 });
    expect(res.valid).toBe(true);
    expect(res.pitchRadiusMm).toBeCloseTo(35, 6);
    expect(res.baseRadiusMm).toBeCloseTo(35 * Math.cos((20 * Math.PI) / 180), 5);
    expect(res.allTeethPolygons.length).toBe(14);
    // For Z=14, 20 deg: rf = 35 - 6.25 = 28.75 < rb = 32.889 -> warns about root inside base circle
    expect(res.warnings.length).toBeGreaterThan(0);
  });

  it('computes exact spur gear contact ratio and catches involute interference for too-small pinion', () => {
    // 20 deg full-depth rack interference threshold = 2 / sin^2(20) = 17.097 teeth
    const safeMesh = solveSpurGearPair({
      moduleMm: 4,
      pinionTeeth: 20,
      gearTeeth: 40,
      pressureAngleDeg: 20,
      inputRpm: 1200,
    });
    expect(safeMesh.valid).toBe(true);
    expect(safeMesh.centerDistanceMm).toBeCloseTo(120, 6);
    expect(safeMesh.minPinionTeethWithRack).toBeCloseTo(17.097, 2);
    expect(safeMesh.contactRatio).toBeGreaterThan(1.5);
    expect(safeMesh.interferenceDetected).toBe(false);

    // Z1=10, Z2=50 -> severe tip interference
    const badMesh = solveSpurGearPair({
      moduleMm: 4,
      pinionTeeth: 10,
      gearTeeth: 50,
      pressureAngleDeg: 20,
      inputRpm: 1200,
    });
    expect(badMesh.interferenceDetected).toBe(true);
    expect(badMesh.warnings.length).toBeGreaterThan(0);
  });

  it('validates compound & reverted coaxial gear trains accurately', () => {
    const compound = solveSimpleOrCompoundTrain({
      stages: [
        { driverTeeth: 20, drivenTeeth: 50 },
        { driverTeeth: 18, drivenTeeth: 45 },
      ],
      inputRpm: 1500,
    });
    expect(compound.valid).toBe(true);
    expect(compound.speedRatio).toBeCloseTo(6.25, 6);
    expect(compound.outputRpm).toBeCloseTo(240, 4);
    expect(compound.directionRelativeToInput).toBe('Same Direction');

    const reverted = solveRevertedGearTrain({
      moduleStage1Mm: 4,
      moduleStage2Mm: 4,
      z1: 20,
      z2: 60,
      z3: 24,
      inputRpm: 1600,
    });
    expect(reverted.valid).toBe(true);
    expect(reverted.z4Computed).toBeCloseTo(56, 6);
    expect(reverted.isExactInteger).toBe(true);
    expect(reverted.centerDistanceMm).toBeCloseTo(160, 6);
  });

  it('solves planetary (epicyclic) trains & automotive differential wheel split exactly', () => {
    // Sun=24, Ring=72 -> Planet=24, fixed ring -> ratio = 1 + 72/24 = 4:1, carrier speed = 1000/4 = 250 rpm
    const epicyclic = solvePlanetaryGearTrain({
      sunTeeth: 24,
      ringTeeth: 72,
      fixedMember: 'ring',
      inputRpm: 1000,
      numPlanets: 3,
    });
    expect(epicyclic.valid).toBe(true);
    expect(epicyclic.zPlanet).toBe(24);
    expect(epicyclic.assemblyCheckPassed).toBe(true);
    expect(epicyclic.equalPlanetSpacingOk).toBe(true);
    expect(epicyclic.omegaCarrierRpm).toBeCloseTo(250, 5);
    expect(epicyclic.speedRatioInputToOutput).toBeCloseTo(4, 5);

    const diff = solveAutomotiveDifferential({
      propellerRpm: 2000,
      finalDriveRatio: 4,
      trackWidthMm: 1500,
      turnRadiusMm: 7500,
    });
    expect(diff.carrierRpm).toBeCloseTo(500, 6);
    expect(diff.rightWheelRpm).toBeCloseTo(450, 5);
    expect(diff.leftWheelRpm).toBeCloseTo(550, 5);
    expect(diff.sumCheckRpm).toBeCloseTo(2 * diff.carrierRpm, 6);
  });

  it("solves single Hooke's joint speed fluctuation and double Hooke's constant-velocity phasing", () => {
    const alphaDeg = 30;
    const h0 = solveHookesJoint({ alphaDeg, omega1RadS: 100, thetaDeg: 0, alpha2Deg: 30, phasingMisalignmentDeg: 0 });
    expect(h0.omega2MaxRadS).toBeCloseTo(100 / Math.cos(Math.PI / 6), 4);
    expect(h0.omega2RadS).toBeCloseTo(h0.omega2MaxRadS, 4);
    expect(h0.doubleJointConstantVelocity).toBe(true);
    expect(h0.doubleJointOutOmegaRadS).toBeCloseTo(100, 4);

    // At 90 deg and arbitrary 37 deg, single joint fluctuates while properly phased double joint stays constant at 100
    const h90 = solveHookesJoint({ alphaDeg, omega1RadS: 100, thetaDeg: 90, alpha2Deg: 30, phasingMisalignmentDeg: 0 });
    expect(h90.omega2RadS).toBeCloseTo(100 * Math.cos(Math.PI / 6), 4);
    expect(h90.doubleJointOutOmegaRadS).toBeCloseTo(100, 4);

    const h37 = solveHookesJoint({ alphaDeg, omega1RadS: 100, thetaDeg: 37, alpha2Deg: 30, phasingMisalignmentDeg: 0 });
    expect(h37.doubleJointOutOmegaRadS).toBeCloseTo(100, 5);

    // Check vehicle speed calculator
    const veh = solveVehicleTransmissionCaseStudy({
      engineRpm: 3000,
      primaryRatio: 1,
      gearRatio: 1.5,
      finalDriveRatio: 4,
      tireOuterDiameterMm: 600,
    });
    expect(veh.wheelRpm).toBeCloseTo(500, 5);
    expect(veh.vehicleSpeedKmH).toBeCloseTo((500 / 60) * Math.PI * 0.6 * 3.6, 4);
  });
});
