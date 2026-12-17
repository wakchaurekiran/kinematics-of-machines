/**
 * Pure deterministic kinematic solvers for Unit V (CO5):
 * Involute Gear Geometry & Interference, Contact Ratio & Sliding Velocity,
 * Simple / Compound / Reverted / Epicyclic (Planetary) Gear Trains,
 * Automotive Differential, and Single & Double Hooke's (Universal) Joint.
 *
 * ZERO React or DOM dependencies.
 */

import { Point2D } from './unit1Solvers';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export function inv(phiRad: number): number {
  return Math.tan(phiRad) - phiRad;
}

export interface InvoluteGearResult {
  valid: boolean;
  pitchRadiusMm: number;
  baseRadiusMm: number;
  addendumRadiusMm: number;
  dedendumRadiusMm: number;
  circularPitchMm: number;
  toothThicknessPitchMm: number;
  toothOutline: Point2D[]; // Single centered tooth polygon in mm
  allTeethPolygons: Point2D[][];
  warnings: string[];
}

export function generateInvoluteToothProfile(params: {
  moduleMm: number;
  teeth: number;
  pressureAngleDeg: number;
  addendumFactor?: number;
  dedendumFactor?: number;
  samplesPerFlank?: number;
}): InvoluteGearResult {
  const {
    moduleMm,
    teeth,
    pressureAngleDeg,
    addendumFactor = 1.0,
    dedendumFactor = 1.25,
    samplesPerFlank = 12,
  } = params;

  const warnings: string[] = [];
  if (moduleMm <= 0 || teeth < 6 || pressureAngleDeg <= 0 || pressureAngleDeg >= 45) {
    return {
      valid: false,
      pitchRadiusMm: 0,
      baseRadiusMm: 0,
      addendumRadiusMm: 0,
      dedendumRadiusMm: 0,
      circularPitchMm: 0,
      toothThicknessPitchMm: 0,
      toothOutline: [],
      allTeethPolygons: [],
      warnings: ['Invalid gear parameters (require m > 0, Z >= 6, 0° < φ < 45°).'],
    };
  }

  const phi = pressureAngleDeg * DEG2RAD;
  const rp = (moduleMm * teeth) / 2;
  const rb = rp * Math.cos(phi);
  const ra = rp + addendumFactor * moduleMm;
  const rf = Math.max(0.5 * moduleMm, rp - dedendumFactor * moduleMm);
  const pc = Math.PI * moduleMm;

  if (rf < rb) {
    warnings.push(
      `Root circle radius R_f (${rf.toFixed(2)} mm) lies inside Base Circle R_b (${rb.toFixed(2)} mm): radial non-involute trochoid/undercut fillet region exists below R_b.`
    );
  }

  // Half angular tooth thickness on base circle
  const halfAnglePitch = Math.PI / (2 * teeth);
  const halfAngleBase = halfAnglePitch + inv(phi);

  const alphaMax = Math.sqrt(Math.max(0, (ra / rb) ** 2 - 1));
  const rStart = Math.max(rb, rf);
  const alphaMin = Math.sqrt(Math.max(0, (rStart / rb) ** 2 - 1));

  // Trace one tooth centered along +X axis
  const rightFlank: Point2D[] = [];
  if (rf < rb) {
    const aBase = -halfAngleBase;
    rightFlank.push({ x: rf * Math.cos(aBase), y: rf * Math.sin(aBase) });
  }
  for (let i = 0; i <= samplesPerFlank; i++) {
    const alpha = alphaMin + ((alphaMax - alphaMin) * i) / samplesPerFlank;
    const r = rb * Math.sqrt(1 + alpha * alpha);
    const thetaInv = alpha - Math.atan(alpha);
    const angle = -halfAngleBase + thetaInv;
    rightFlank.push({ x: r * Math.cos(angle), y: r * Math.sin(angle) });
  }

  const leftFlank: Point2D[] = [...rightFlank]
    .reverse()
    .map((p) => ({ x: p.x, y: -p.y }));

  const toothOutline = [...rightFlank, ...leftFlank];

  const allTeethPolygons: Point2D[][] = [];
  const toothPitchAng = (2 * Math.PI) / teeth;
  for (let k = 0; k < teeth; k++) {
    const rot = k * toothPitchAng;
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    allTeethPolygons.push(
      toothOutline.map((pt) => ({
        x: pt.x * c - pt.y * s,
        y: pt.x * s + pt.y * c,
      }))
    );
  }

  return {
    valid: true,
    pitchRadiusMm: rp,
    baseRadiusMm: rb,
    addendumRadiusMm: ra,
    dedendumRadiusMm: rf,
    circularPitchMm: pc,
    toothThicknessPitchMm: pc / 2,
    toothOutline,
    allTeethPolygons,
    warnings,
  };
}

export interface SpurMeshResult {
  valid: boolean;
  centerDistanceMm: number;
  rp1Mm: number;
  rp2Mm: number;
  rb1Mm: number;
  rb2Mm: number;
  ra1Mm: number;
  ra2Mm: number;
  pathOfApproachMm: number;
  pathOfRecessMm: number;
  pathOfContactMm: number;
  arcOfContactMm: number;
  basePitchMm: number;
  contactRatio: number;
  omega1RadS: number;
  omega2RadS: number;
  maxSlidingVelocityMmS: number;
  minPinionTeethWithRack: number;
  minPinionTeethWithGear: number;
  interferenceDetected: boolean;
  warnings: string[];
}

export function solveSpurGearPair(params: {
  moduleMm: number;
  pinionTeeth: number;
  gearTeeth: number;
  pressureAngleDeg: number;
  inputRpm: number;
  addendumFactor?: number;
}): SpurMeshResult {
  const {
    moduleMm,
    pinionTeeth,
    gearTeeth,
    pressureAngleDeg,
    inputRpm,
    addendumFactor = 1.0,
  } = params;

  const warnings: string[] = [];
  if (moduleMm <= 0 || pinionTeeth < 4 || gearTeeth < 4 || pressureAngleDeg <= 0 || pressureAngleDeg >= 45) {
    return {
      valid: false,
      centerDistanceMm: 0,
      rp1Mm: 0,
      rp2Mm: 0,
      rb1Mm: 0,
      rb2Mm: 0,
      ra1Mm: 0,
      ra2Mm: 0,
      pathOfApproachMm: 0,
      pathOfRecessMm: 0,
      pathOfContactMm: 0,
      arcOfContactMm: 0,
      basePitchMm: 0,
      contactRatio: 0,
      omega1RadS: 0,
      omega2RadS: 0,
      maxSlidingVelocityMmS: 0,
      minPinionTeethWithRack: 0,
      minPinionTeethWithGear: 0,
      interferenceDetected: true,
      warnings: ['Invalid spur gear mesh inputs.'],
    };
  }

  const phi = pressureAngleDeg * DEG2RAD;
  const sinPhi = Math.sin(phi);
  const cosPhi = Math.cos(phi);

  const rp1 = (moduleMm * pinionTeeth) / 2;
  const rp2 = (moduleMm * gearTeeth) / 2;
  const C = rp1 + rp2;

  const rb1 = rp1 * cosPhi;
  const rb2 = rp2 * cosPhi;
  const ra1 = rp1 + addendumFactor * moduleMm;
  const ra2 = rp2 + addendumFactor * moduleMm;

  const rawApproach = Math.sqrt(Math.max(0, ra2 * ra2 - rb2 * rb2)) - rp2 * sinPhi;
  const rawRecess = Math.sqrt(Math.max(0, ra1 * ra1 - rb1 * rb1)) - rp1 * sinPhi;

  // Interference tangent points T1 and T2 along line of action:
  // Max allowable approach = rp1 * sinPhi (gear tip reaches pinion base tangent T1)
  // Max allowable recess = rp2 * sinPhi (pinion tip reaches gear base tangent T2)
  const maxApproach = rp1 * sinPhi;
  const maxRecess = rp2 * sinPhi;

  const interferenceApproach = rawApproach > maxApproach + 1e-6;
  const interferenceRecess = rawRecess > maxRecess + 1e-6;
  const interferenceDetected = interferenceApproach || interferenceRecess;

  if (interferenceApproach) {
    warnings.push(
      `INTERFERENCE: Driven gear tip extends beyond pinion interference point T₁ (path of approach ${rawApproach.toFixed(2)} mm > limit ${maxApproach.toFixed(2)} mm). Increase teeth or profile-shift pinion.`
    );
  }
  if (interferenceRecess) {
    warnings.push(
      `INTERFERENCE: Pinion tip extends beyond gear interference point T₂ (path of recess ${rawRecess.toFixed(2)} mm > limit ${maxRecess.toFixed(2)} mm).`
    );
  }

  const effApproach = Math.min(rawApproach, maxApproach);
  const effRecess = Math.min(rawRecess, maxRecess);
  const pathOfContact = Math.max(0, rawApproach + rawRecess);
  const arcOfContact = pathOfContact / cosPhi;
  const basePitch = Math.PI * moduleMm * cosPhi;
  const contactRatio = pathOfContact / basePitch;

  if (contactRatio < 1.2) {
    warnings.push(`Low contact ratio m_c = ${contactRatio.toFixed(3)} (< 1.20 recommended for continuous smooth meshing).`);
  }

  const omega1 = (2 * Math.PI * inputRpm) / 60;
  const omega2 = omega1 * (pinionTeeth / gearTeeth);
  const maxSlidingVelocity = (Math.abs(omega1) + Math.abs(omega2)) * Math.max(effApproach, effRecess);

  const minRack = (2 * addendumFactor) / (sinPhi * sinPhi);
  const g = gearTeeth / pinionTeeth;
  const minGearPair = (2 * addendumFactor) / (Math.sqrt(1 + g * (g + 2) * sinPhi * sinPhi) - 1);

  return {
    valid: true,
    centerDistanceMm: C,
    rp1Mm: rp1,
    rp2Mm: rp2,
    rb1Mm: rb1,
    rb2Mm: rb2,
    ra1Mm: ra1,
    ra2Mm: ra2,
    pathOfApproachMm: rawApproach,
    pathOfRecessMm: rawRecess,
    pathOfContactMm: pathOfContact,
    arcOfContactMm: arcOfContact,
    basePitchMm: basePitch,
    contactRatio,
    omega1RadS: omega1,
    omega2RadS: omega2,
    maxSlidingVelocityMmS: maxSlidingVelocity,
    minPinionTeethWithRack: minRack,
    minPinionTeethWithGear: minGearPair,
    interferenceDetected,
    warnings,
  };
}

export interface GearTrainResult {
  valid: boolean;
  trainValue: number; // omega_out / omega_in (signed)
  speedRatio: number; // |omega_in / omega_out|
  outputRpm: number;
  directionRelativeToInput: 'Same Direction' | 'Opposite Direction';
  warnings: string[];
}

export function solveSimpleOrCompoundTrain(params: {
  stages: { driverTeeth: number; drivenTeeth: number }[];
  inputRpm: number;
}): GearTrainResult {
  const { stages, inputRpm } = params;
  const warnings: string[] = [];
  if (stages.length === 0 || stages.some((s) => s.driverTeeth < 4 || s.drivenTeeth < 4)) {
    return {
      valid: false,
      trainValue: 0,
      speedRatio: 0,
      outputRpm: 0,
      directionRelativeToInput: 'Same Direction',
      warnings: ['Each gear stage must have >= 4 teeth on both driver and driven gears.'],
    };
  }

  let mag = 1;
  for (const s of stages) {
    mag *= s.driverTeeth / s.drivenTeeth;
  }
  const sign = stages.length % 2 === 0 ? 1 : -1;
  const trainValue = sign * mag;
  const outputRpm = inputRpm * trainValue;
  const speedRatio = Math.abs(1 / trainValue);

  if (speedRatio > 10 && stages.length === 1) {
    warnings.push('Single-stage speed reduction > 10:1 is bulky; consider a 2-stage compound or planetary train.');
  }

  return {
    valid: true,
    trainValue,
    speedRatio,
    outputRpm,
    directionRelativeToInput: sign > 0 ? 'Same Direction' : 'Opposite Direction',
    warnings,
  };
}

export interface RevertedTrainResult {
  valid: boolean;
  z4Computed: number;
  isExactInteger: boolean;
  centerDistanceMm: number;
  trainValue: number;
  outputRpm: number;
  warnings: string[];
}

export function solveRevertedGearTrain(params: {
  moduleStage1Mm: number;
  moduleStage2Mm: number;
  z1: number;
  z2: number;
  z3: number;
  inputRpm: number;
}): RevertedTrainResult {
  const { moduleStage1Mm, moduleStage2Mm, z1, z2, z3, inputRpm } = params;
  const warnings: string[] = [];

  if (moduleStage1Mm <= 0 || moduleStage2Mm <= 0 || z1 < 8 || z2 < 8 || z3 < 8) {
    return {
      valid: false,
      z4Computed: 0,
      isExactInteger: false,
      centerDistanceMm: 0,
      trainValue: 0,
      outputRpm: 0,
      warnings: ['Invalid reverted train parameters.'],
    };
  }

  const centerDistanceMm = (moduleStage1Mm * (z1 + z2)) / 2;
  const z4Exact = (moduleStage1Mm / moduleStage2Mm) * (z1 + z2) - z3;
  const z4Round = Math.round(z4Exact);
  const isExactInteger = Math.abs(z4Exact - z4Round) < 1e-4;

  if (z4Exact < 10) {
    warnings.push(`Coaxial center condition yields Z4 = ${z4Exact.toFixed(2)} (< 10 teeth, unfeasible). Increase Z1+Z2 or reduce Z3.`);
  } else if (!isExactInteger) {
    warnings.push(`Computed Z4 = ${z4Exact.toFixed(3)} is fractional! Select integer modules/teeth so m1(Z1+Z2)/m2 - Z3 is whole.`);
  }

  const trainValue = (z1 / z2) * (z3 / Math.max(z4Exact, 1));
  const outputRpm = inputRpm * trainValue;

  return {
    valid: z4Exact >= 10,
    z4Computed: z4Exact,
    isExactInteger,
    centerDistanceMm,
    trainValue,
    outputRpm,
    warnings,
  };
}

export interface PlanetaryGearResult {
  valid: boolean;
  zSun: number;
  zRing: number;
  zPlanet: number;
  omegaSunRpm: number;
  omegaCarrierRpm: number;
  omegaRingRpm: number;
  omegaPlanetRelCarrierRpm: number;
  omegaPlanetAbsoluteRpm: number;
  speedRatioInputToOutput: number;
  assemblyCheckPassed: boolean;
  equalPlanetSpacingOk: boolean;
  tableRows: { step: string; carrier: string; sun: string; planet: string; ring: string }[];
  warnings: string[];
}

export function solvePlanetaryGearTrain(params: {
  sunTeeth: number;
  ringTeeth: number;
  fixedMember: 'ring' | 'sun' | 'carrier';
  inputRpm: number;
  numPlanets?: number;
}): PlanetaryGearResult {
  const { sunTeeth, ringTeeth, fixedMember, inputRpm, numPlanets = 3 } = params;
  const warnings: string[] = [];

  const zPlanetExact = (ringTeeth - sunTeeth) / 2;
  const assemblyCheckPassed = ringTeeth > sunTeeth + 10 && Number.isInteger(zPlanetExact) && zPlanetExact >= 8;
  const equalPlanetSpacingOk = numPlanets > 0 ? (sunTeeth + ringTeeth) % numPlanets === 0 : true;

  if (!Number.isInteger(zPlanetExact)) {
    warnings.push(
      `Assembly error: (Z_R - Z_S)/2 = ${zPlanetExact.toFixed(1)} must be an integer so ring = sun + 2*planet fits coaxially.`
    );
  }
  if (!equalPlanetSpacingOk) {
    warnings.push(
      `Equal planet spacing condition failed: (Z_S + Z_R)/${numPlanets} = ${(sunTeeth + ringTeeth) / numPlanets} is not an integer!`
    );
  }
  if (zPlanetExact < 8) {
    warnings.push('Planet gear has fewer than 8 teeth.');
  }

  const zP = Math.max(1, zPlanetExact);
  // Willis equation: (wR - wC) / (wS - wC) = -Zs / Zr
  let wS = 0;
  let wC = 0;
  let wR = 0;

  if (fixedMember === 'ring') {
    wR = 0;
    wS = inputRpm;
    wC = (wS * sunTeeth) / (sunTeeth + ringTeeth);
  } else if (fixedMember === 'sun') {
    wS = 0;
    wR = inputRpm;
    wC = (wR * ringTeeth) / (sunTeeth + ringTeeth);
  } else {
    wC = 0;
    wS = inputRpm;
    wR = (-wS * sunTeeth) / ringTeeth;
  }

  const wPRelC = (-sunTeeth / zP) * (wS - wC);
  const wPAbs = wC + wPRelC;
  const outSpeed = fixedMember === 'carrier' ? wR : wC;
  const speedRatio = Math.abs(outSpeed) > 1e-6 ? inputRpm / outSpeed : 0;

  const tableRows = [
    { step: '1. Arm fixed; Sun +1 rev', carrier: '0', sun: '+1', planet: `-Z_S/Z_P (${(-sunTeeth / zP).toFixed(2)})`, ring: `-Z_S/Z_R (${(-sunTeeth / ringTeeth).toFixed(3)})` },
    { step: '2. Multiply by y', carrier: '0', sun: '+y', planet: `-(Z_S/Z_P)y`, ring: `-(Z_S/Z_R)y` },
    { step: '3. Add +x (lock all)', carrier: 'x', sun: 'x + y', planet: 'x - (Z_S/Z_P)y', ring: 'x - (Z_S/Z_R)y' },
    {
      step: '4. Solved RPMs',
      carrier: wC.toFixed(2),
      sun: wS.toFixed(2),
      planet: wPAbs.toFixed(2),
      ring: wR.toFixed(2),
    },
  ];

  return {
    valid: ringTeeth > sunTeeth,
    zSun: sunTeeth,
    zRing: ringTeeth,
    zPlanet: zP,
    omegaSunRpm: wS,
    omegaCarrierRpm: wC,
    omegaRingRpm: wR,
    omegaPlanetRelCarrierRpm: wPRelC,
    omegaPlanetAbsoluteRpm: wPAbs,
    speedRatioInputToOutput: speedRatio,
    assemblyCheckPassed,
    equalPlanetSpacingOk,
    tableRows,
    warnings,
  };
}

export interface DifferentialResult {
  valid: boolean;
  carrierRpm: number;
  leftWheelRpm: number;
  rightWheelRpm: number;
  sumCheckRpm: number; // N_L + N_R = 2 * N_carrier
  warnings: string[];
}

export function solveAutomotiveDifferential(params: {
  propellerRpm: number;
  finalDriveRatio: number; // N_propeller / N_carrier (typically 3.5..4.5)
  trackWidthMm: number;
  turnRadiusMm: number; // positive = right turn, Infinity/straightAhead = equal
  straightAhead?: boolean;
}): DifferentialResult {
  const { propellerRpm, finalDriveRatio, trackWidthMm, turnRadiusMm, straightAhead = false } = params;
  const warnings: string[] = [];
  if (finalDriveRatio <= 0 || trackWidthMm <= 0) {
    return {
      valid: false,
      carrierRpm: 0,
      leftWheelRpm: 0,
      rightWheelRpm: 0,
      sumCheckRpm: 0,
      warnings: ['Invalid final drive ratio or track width.'],
    };
  }

  const carrierRpm = propellerRpm / finalDriveRatio;
  if (straightAhead || !Number.isFinite(turnRadiusMm) || Math.abs(turnRadiusMm) > 1e7) {
    return {
      valid: true,
      carrierRpm,
      leftWheelRpm: carrierRpm,
      rightWheelRpm: carrierRpm,
      sumCheckRpm: 2 * carrierRpm,
      warnings,
    };
  }

  const halfTrack = trackWidthMm / 2;
  if (Math.abs(turnRadiusMm) <= halfTrack) {
    warnings.push(
      `Turn radius (${Math.abs(turnRadiusMm).toFixed(0)} mm) <= half track width (${halfTrack.toFixed(0)} mm): inner wheel stops or rotates backward!`
    );
  }

  // Positive turnRadiusMm => turning right => right wheel is inner, left wheel is outer
  const rightWheelRpm = carrierRpm * (1 - halfTrack / turnRadiusMm);
  const leftWheelRpm = carrierRpm * (1 + halfTrack / turnRadiusMm);

  return {
    valid: true,
    carrierRpm,
    leftWheelRpm,
    rightWheelRpm,
    sumCheckRpm: leftWheelRpm + rightWheelRpm,
    warnings,
  };
}

export interface HookesJointResult {
  valid: boolean;
  alphaDeg: number;
  thetaDeg: number;
  thetaOutDeg: number;
  omegaRatio: number; // omega2 / omega1
  omega2RadS: number;
  omega2MaxRadS: number;
  omega2MinRadS: number;
  alpha2RadS2: number;
  fluctuationCoefficient: number; // (w_max - w_min) / w1 = tan(a)*sin(a)
  doubleJointOutOmegaRadS: number;
  doubleJointConstantVelocity: boolean;
  warnings: string[];
}

export function solveHookesJoint(params: {
  alphaDeg: number;
  omega1RadS: number;
  thetaDeg: number;
  alpha2Deg?: number;
  phasingMisalignmentDeg?: number;
}): HookesJointResult {
  const { alphaDeg, omega1RadS, thetaDeg, alpha2Deg = alphaDeg, phasingMisalignmentDeg = 0 } = params;
  const warnings: string[] = [];

  if (Math.abs(alphaDeg) >= 75) {
    return {
      valid: false,
      alphaDeg,
      thetaDeg,
      thetaOutDeg: 0,
      omegaRatio: 0,
      omega2RadS: 0,
      omega2MaxRadS: 0,
      omega2MinRadS: 0,
      alpha2RadS2: 0,
      fluctuationCoefficient: 0,
      doubleJointOutOmegaRadS: 0,
      doubleJointConstantVelocity: false,
      warnings: ['Shaft angle >= 75° causes severe mechanical lockup in a single Hooke’s joint (limit <= 35°–45°).'],
    };
  }

  if (Math.abs(alphaDeg) > 35) {
    warnings.push(`High shaft inclination α = ${alphaDeg.toFixed(1)}° (> 35° practical limit); expect severe speed fluctuation and bearing wear.`);
  }

  const alpha = alphaDeg * DEG2RAD;
  const theta = thetaDeg * DEG2RAD;
  const cosA = Math.cos(alpha);
  const sinA = Math.sin(alpha);
  const sin2A = sinA * sinA;
  const cosT = Math.cos(theta);
  const sin2T = Math.sin(2 * theta);

  const denom = 1 - sin2A * cosT * cosT;
  const omegaRatio = cosA / denom;
  const omega2RadS = omega1RadS * omegaRatio;
  const omega2MaxRadS = omega1RadS / cosA;
  const omega2MinRadS = omega1RadS * cosA;
  const fluctuationCoefficient = Math.tan(alpha) * sinA;

  // Analytical d(omega2)/dt = d(omega2)/d(theta) * omega1
  const alpha2RadS2 = (omega1RadS * omega1RadS * (-cosA * sin2A * sin2T)) / (denom * denom);

  // Continuous unwrapped driven shaft angle from d(theta2)/d(theta1) = cosA / (1 - sin2A*cos^2(theta1)) => tan(theta2) = tan(theta1) / cosA
  const thetaOut = Math.atan2(Math.sin(theta), Math.cos(theta) * cosA);
  const thetaOutDeg = thetaOut * RAD2DEG;

  // Properly phased double Hooke's joint places intermediate-shaft yokes coplanar (+90 deg shift wrt Joint 1 input yoke):
  // tan(theta3) = cos(alpha2) * tan(theta2) => w3/w2 = cos(alpha2) / (1 - sin^2(alpha2)*sin^2(theta2 + misalignment))
  const alpha2Rad = alpha2Deg * DEG2RAD;
  const phi2Rad = thetaOut + phasingMisalignmentDeg * DEG2RAD;
  const doubleRatio2 = Math.cos(alpha2Rad) / (1 - Math.sin(alpha2Rad) ** 2 * Math.sin(phi2Rad) ** 2);
  const doubleJointOutOmegaRadS = omega2RadS * doubleRatio2;

  const isCV = Math.abs(Math.abs(alphaDeg) - Math.abs(alpha2Deg)) < 0.1 && Math.abs(phasingMisalignmentDeg % 180) < 0.1;
  if (!isCV) {
    warnings.push(
      `Double Hooke’s CV condition violated (requires |α1|=|α2| and 0° yoke phasing): output speed fluctuates instead of matching ω₁!`
    );
  }

  return {
    valid: true,
    alphaDeg,
    thetaDeg,
    thetaOutDeg,
    omegaRatio,
    omega2RadS,
    omega2MaxRadS,
    omega2MinRadS,
    alpha2RadS2,
    fluctuationCoefficient,
    doubleJointOutOmegaRadS,
    doubleJointConstantVelocity: isCV,
    warnings,
  };
}

export interface VehicleTransmissionResult {
  clutchRpm: number;
  gearboxOutputRpm: number;
  wheelRpm: number;
  overallRatio: number;
  vehicleSpeedKmH: number;
  vehicleSpeedMS: number;
}

export function solveVehicleTransmissionCaseStudy(params: {
  engineRpm: number;
  primaryRatio: number;
  gearRatio: number;
  finalDriveRatio: number;
  tireOuterDiameterMm: number;
}): VehicleTransmissionResult {
  const { engineRpm, primaryRatio, gearRatio, finalDriveRatio, tireOuterDiameterMm } = params;
  const overallRatio = Math.max(0.01, primaryRatio * gearRatio * finalDriveRatio);
  const clutchRpm = engineRpm / Math.max(0.01, primaryRatio);
  const gearboxOutputRpm = clutchRpm / Math.max(0.01, gearRatio);
  const wheelRpm = engineRpm / overallRatio;
  const wheelCircM = Math.PI * (tireOuterDiameterMm / 1000);
  const vehicleSpeedMS = (wheelRpm / 60) * wheelCircM;
  const vehicleSpeedKmH = vehicleSpeedMS * 3.6;

  return {
    clutchRpm,
    gearboxOutputRpm,
    wheelRpm,
    overallRatio,
    vehicleSpeedKmH,
    vehicleSpeedMS,
  };
}
