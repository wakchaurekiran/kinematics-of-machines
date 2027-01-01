import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Eye,
  HelpCircle,
  Layers,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Sliders,
  StepForward,
  Wrench,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MathBlock } from '../../components/MathBlock';
import { RealWorldMechanismDoc } from '../../content/realWorldMechanismsData';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import {
  AmtMode,
  getAmtModeTrajectory,
  getFrontLoaderCycleInputs,
  solveAdaptiveMotionTrainer,
  solveBonnetMechanism,
  solveDoorDamperMechanism,
  solveEllipticalMachineMechanism,
  solveFrontLoaderMechanism,
  solveSlidingArmDoorMechanism,
  stepDoorDamperDynamic,
  Vec2,
} from '../../solvers/realWorldMechanismsSolvers';
import { MechanismCharts, MechanismChartSpec } from './MechanismCharts';
import {
  RealWorldMechanismCanvas,
  SolvedMechanismAny,
  VisualizationMode,
} from './RealWorldMechanismCanvas';

interface LabProps {
  doc: RealWorldMechanismDoc;
}

const HARDWARE_PHOTO_INFO: Record<
  RealWorldMechanismDoc['id'],
  { title: string; correlationCue: string }
> = {
  'bonnet-opening': {
    title: 'Real Hood Hinge Hardware & Skeleton Correlation (Fig. 1.14)',
    correlationCue:
      'Compare fixed base bracket (1), front/rear hinge links (2, 4), and hood mounting arm (3) against the four-bar skeleton above.',
  },
  'door-damper': {
    title: 'Overhead Door Closer Hardware Photograph (Fig. 1.15)',
    correlationCue:
      'Observe the fixed door frame & closer housing (1), hinged door leaf (2), connecting rod (3), and damper arm (4) viewed from above.',
  },
  'hydraulic-front-loader': {
    title: 'Compact Tractor Front-End Loader & Pin-Joint Overlay (Fig. 1.16)',
    correlationCue:
      'Top: physical New Holland loader steel pins and boom/bucket hydraulic cylinders; Bottom: matching 9-link multi-loop topology (links 1–9).',
  },
  'sliding-arm-door': {
    title: 'Overhead Sliding-Track Entry Door Mechanism (Fig. 1.19)',
    correlationCue:
      'Track how wall frame (1) pivots connecting arm (2) driving sliding block (3) inside the channel bolted along the hinged door top rail (4).',
  },
  'elliptical-machine': {
    title: 'Precor EFX-Type Elliptical Trainer Frame & Linkage (Fig. 1.21)',
    correlationCue:
      'Correlate rear drive crank (2), foot-support beam (3) carrying roller (4) on inclined ramp (1), front rocker (6), and coupler tie (5).',
  },
  'adaptive-motion-trainer': {
    title: 'Precor AMT-Type Adaptive Stride Trainer Hardware (Fig. 1.23)',
    correlationCue:
      'Identify upper rocker (4), lower crank (2), vertical swing hanger (7), rear coupler (3), foot-link (6), and support arm (5) sharing upper/lower chassis pivots (1).',
  },
};

export const RealWorldMechanismLab: React.FC<LabProps> = ({ doc }) => {
  // Visualization & playback state
  const [vizMode, setVizMode] = useState<VisualizationMode>('combined');
  const [machineOpacity, setMachineOpacity] = useState<number>(65);
  const [selectedLinkNo, setSelectedLinkNo] = useState<number | null>(null);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [showDimensions, setShowDimensions] = useState<boolean>(true);
  const [showTrajectory, setShowTrajectory] = useState<boolean>(true);
  const [showHardwarePhoto, setShowHardwarePhoto] = useState<boolean>(true);
  const [photoModalOpen, setPhotoModalOpen] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [reverseDir, setReverseDir] = useState<boolean>(false);
  const [speedMult, setSpeedMult] = useState<number>(1);

  // Mechanism-specific primary & geometric "Build Your Own" states
  // A. Bonnet
  const [bonnetTheta2, setBonnetTheta2] = useState<number>(115);
  const [bonnetSweepDir, setBonnetSweepDir] = useState<1 | -1>(-1);
  const [bonnetDims, setBonnetDims] = useState({ L1: 110, L2: 175, L3: 135, L4: 155 });

  // B. Door Damper
  const [doorAngleDeg, setDoorAngleDeg] = useState<number>(-25);
  const [doorSweepDir, setDoorSweepDir] = useState<1 | -1>(-1);
  const [doorDims, setDoorDims] = useState({ O4x: -42, O4y: -38, L2: 82, L4: 128 });
  const [damperDynamicMode, setDamperDynamicMode] = useState<boolean>(false);
  const [damperSpringTorque, setDamperSpringTorque] = useState<number>(1.8);
  const [damperCoeff, setDamperCoeff] = useState<number>(2.5);
  const [doorDynamicOmega, setDoorDynamicOmega] = useState<number>(-0.9);

  // C. Front Loader (2 independent cylinders OR auto-loading cycle)
  const [loaderLiftExt, setLoaderLiftExt] = useState<number>(118);
  const [loaderTiltExt, setLoaderTiltExt] = useState<number>(70);
  const [loaderAutoCycle, setLoaderAutoCycle] = useState<boolean>(true);
  const [loaderCyclePhase, setLoaderCyclePhase] = useState<number>(0);

  // D. Sliding-Arm Door
  const [sadOpenDeg, setSadOpenDeg] = useState<number>(48);
  const [sadSweepDir, setSadSweepDir] = useState<1 | -1>(1);
  const [sadDims, setSadDims] = useState({ wallSpanD1: 120, armLengthL2: 165 });

  // E. Elliptical Machine
  const [efxTheta2, setEfxTheta2] = useState<number>(45);
  const [efxSlopeDeg, setEfxSlopeDeg] = useState<number>(16);
  const [efxCrankR2, setEfxCrankR2] = useState<number>(62);
  const [efxOmega2, setEfxOmega2] = useState<number>(4.5);

  // F. Adaptive Motion Trainer (2-DOF)
  const [amtMode, setAmtMode] = useState<AmtMode>('walking');
  const [amtManual2Dof, setAmtManual2Dof] = useState<boolean>(false);
  const [amtTheta2, setAmtTheta2] = useState<number>(45);
  const [amtTheta7, setAmtTheta7] = useState<number>(-105);

  // Student Learning Module UI states
  const [predictPick, setPredictPick] = useState<number | null>(null);
  const [showExerciseSol, setShowExerciseSol] = useState<boolean>(false);
  const [mcqPicks, setMcqPicks] = useState<Record<string, number>>({});

  // Reset per-mechanism defaults cleanly whenever doc.id switches
  const resetDefaults = () => {
    setIsPlaying(true);
    setReverseDir(false);
    setSpeedMult(1);
    setZoom(1);
    setSelectedLinkNo(null);
    setBonnetTheta2(115);
    setBonnetDims({ L1: 110, L2: 175, L3: 135, L4: 155 });
    setDoorAngleDeg(-25);
    setDoorDims({ O4x: -42, O4y: -38, L2: 82, L4: 128 });
    setDamperDynamicMode(false);
    setDoorDynamicOmega(-0.9);
    setLoaderLiftExt(118);
    setLoaderTiltExt(70);
    setLoaderAutoCycle(true);
    setLoaderCyclePhase(0);
    setSadOpenDeg(48);
    setSadDims({ wallSpanD1: 120, armLengthL2: 165 });
    setEfxTheta2(45);
    setEfxSlopeDeg(16);
    setEfxCrankR2(62);
    setEfxOmega2(4.5);
    setAmtMode('walking');
    setAmtManual2Dof(false);
    setAmtTheta2(45);
    setAmtTheta7(-105);
  };

  useEffect(() => {
    setPredictPick(null);
    setShowExerciseSol(false);
    setSelectedLinkNo(null);
    setPhotoModalOpen(false);
  }, [doc.id]);

  // Unified requestAnimationFrame kinematics loop
  const stepMotion = (dtRaw: number) => {
    const dt = dtRaw * speedMult * (reverseDir ? -1 : 1);
    if (doc.id === 'bonnet-opening') {
      setBonnetTheta2((prev) => {
        const next = prev + bonnetSweepDir * 36 * dt;
        if (next <= 65) {
          setBonnetSweepDir(1);
          return 65;
        }
        if (next >= 150) {
          setBonnetSweepDir(-1);
          return 150;
        }
        return next;
      });
    } else if (doc.id === 'door-damper') {
      if (damperDynamicMode) {
        setDoorAngleDeg((prev) => {
          const res = stepDoorDamperDynamic(
            { ...doorDims, L3: 76, doorLength: 260, doorAngleDeg: prev },
            doorDynamicOmega,
            damperSpringTorque,
            damperCoeff,
            1.8,
            Math.abs(dt)
          );
          setDoorDynamicOmega(res.nextOmega2);
          if (res.nextAngleDeg <= -89.8) {
            setDoorDynamicOmega(-0.9);
            return 22;
          }
          return res.nextAngleDeg;
        });
      } else {
        setDoorAngleDeg((prev) => {
          const next = prev + doorSweepDir * 42 * dt;
          if (next <= -90) {
            setDoorSweepDir(1);
            return -90;
          }
          if (next >= 25) {
            setDoorSweepDir(-1);
            return 25;
          }
          return next;
        });
      }
    } else if (doc.id === 'hydraulic-front-loader') {
      if (loaderAutoCycle) {
        setLoaderCyclePhase((prev) => {
          const next = (prev + 0.14 * dt + 1) % 1;
          const cyc = getFrontLoaderCycleInputs(next);
          setLoaderLiftExt(cyc.liftExtMm);
          setLoaderTiltExt(cyc.tiltExtMm);
          return next;
        });
      }
    } else if (doc.id === 'sliding-arm-door') {
      setSadOpenDeg((prev) => {
        const next = prev + sadSweepDir * 38 * dt;
        if (next <= 2) {
          setSadSweepDir(1);
          return 2;
        }
        if (next >= 102) {
          setSadSweepDir(-1);
          return 102;
        }
        return next;
      });
    } else if (doc.id === 'elliptical-machine') {
      setEfxTheta2((prev) => (prev + efxOmega2 * (180 / Math.PI) * dt + 360) % 360);
    } else if (doc.id === 'adaptive-motion-trainer') {
      setAmtTheta2((prev) => {
        const next = (prev + 180 * dt + 360) % 360;
        if (!amtManual2Dof) {
          setAmtTheta7(getAmtModeTrajectory(amtMode, next).theta7Deg);
        }
        return next;
      });
    }
  };

  useAnimationLoop(isPlaying, stepMotion);

  // Solve active mechanism + sweep charts + trajectory path
  const computed = useMemo<{
    solved: SolvedMechanismAny;
    trajectory: Vec2[];
    charts: MechanismChartSpec[];
    csvHeaders: string[];
    csvRows: (string | number)[][];
    liveMetrics: { label: string; value: string }[];
  }>(() => {
    if (doc.id === 'bonnet-opening') {
      const w2 = reverseDir ? -1.2 : 1.2;
      const st = solveBonnetMechanism({ ...bonnetDims, theta2Deg: bonnetTheta2, omega2RadS: w2 });
      const traj: Vec2[] = [];
      const cAng: { x: number; y: number }[] = [];
      const cGam: { x: number; y: number }[] = [];
      const cVel: { x: number; y: number }[] = [];
      const cAcc: { x: number; y: number }[] = [];
      const rows: (string | number)[][] = [];
      for (let t = 60; t <= 155; t += 4) {
        const p = solveBonnetMechanism({ ...bonnetDims, theta2Deg: t, omega2RadS: w2 });
        if (p.valid) {
          traj.push(p.bonnetFrontTip);
          cAng.push({ x: t, y: p.theta3Deg > 180 ? p.theta3Deg - 360 : p.theta3Deg });
          cGam.push({ x: t, y: p.transmissionAngleDeg });
          cVel.push({ x: t, y: p.tipSpeed });
          cAcc.push({ x: t, y: p.tipAccelMag });
          rows.push([t, p.theta3Deg.toFixed(2), p.theta4Deg.toFixed(2), p.transmissionAngleDeg.toFixed(2), p.tipSpeed.toFixed(2), p.tipAccelMag.toFixed(1)]);
        }
      }
      return {
        solved: { id: 'bonnet-opening', state: st },
        trajectory: traj,
        charts: [
          { id: 'bon-ang', title: 'Bonnet Coupler Pitch θ₃ vs Input θ₂', xLabel: 'Input θ₂ (deg)', yLabel: 'deg', cursorX: bonnetTheta2, series: [{ name: 'Coupler θ₃', color: '#059669', points: cAng }, { name: 'Trans γ', color: '#0284c7', points: cGam }] },
          { id: 'bon-vel', title: 'Bonnet Tip Speed v_P vs Input θ₂', xLabel: 'Input θ₂ (deg)', yLabel: 'mm/s', cursorX: bonnetTheta2, series: [{ name: 'Tip Speed v_P', color: '#2563eb', points: cVel }] },
          { id: 'bon-acc', title: 'Bonnet Tip Acceleration |a_P|', xLabel: 'Input θ₂ (deg)', yLabel: 'mm/s²', cursorX: bonnetTheta2, series: [{ name: '|a_P|', color: '#d97706', points: cAcc }] },
        ],
        csvHeaders: ['theta2_deg', 'theta3_deg', 'theta4_deg', 'gamma_deg', 'tip_speed_mms', 'tip_accel_mms2'],
        csvRows: rows,
        liveMetrics: [
          { label: 'Input θ₂ / Output θ₄', value: `${st.theta2Deg.toFixed(1)}° / ${st.theta4Deg.toFixed(1)}°` },
          { label: 'Bonnet Coupler θ₃ & ω₃', value: `${st.theta3Deg.toFixed(1)}° (${st.omega3.toFixed(2)} rad/s)` },
          { label: 'Transmission Angle γ', value: `${st.transmissionAngleDeg.toFixed(1)}°` },
          { label: 'Nose Tip Speed & Accel', value: `${st.tipSpeed.toFixed(1)} mm/s | ${st.tipAccelMag.toFixed(1)} mm/s²` },
          { label: 'Loop Residual', value: `${st.loopResidualMm.toExponential(1)} mm` },
        ],
      };
    }

    if (doc.id === 'door-damper') {
      const w2 = damperDynamicMode ? doorDynamicOmega : -0.9;
      const st = solveDoorDamperMechanism({ ...doorDims, L3: 76, doorLength: 260, doorAngleDeg, omega2RadS: w2 });
      const traj: Vec2[] = [];
      const cRatio: { x: number; y: number }[] = [];
      const cOm4: { x: number; y: number }[] = [];
      const cBoost: { x: number; y: number }[] = [];
      const rows: (string | number)[][] = [];
      for (let t = -90; t <= 25; t += 4) {
        const p = solveDoorDamperMechanism({ ...doorDims, L3: 76, doorLength: 260, doorAngleDeg: t, omega2RadS: w2 });
        if (p.valid) {
          const openDeg = t + 90;
          traj.push(p.doorTip);
          cRatio.push({ x: openDeg, y: Math.abs(p.velocityRatioW4OverW2) });
          cOm4.push({ x: openDeg, y: p.omega4 });
          cBoost.push({ x: openDeg, y: p.effectiveDampingFactor });
          rows.push([openDeg, t, p.theta4Deg.toFixed(2), p.velocityRatioW4OverW2.toFixed(3), p.overlapAngleDeg.toFixed(1), p.effectiveDampingFactor.toFixed(2)]);
        }
      }
      return {
        solved: { id: 'door-damper', state: st },
        trajectory: traj,
        charts: [
          { id: 'dd-rat', title: 'Damper Velocity Ratio |ω₄/ω₂| vs Door Opening', xLabel: 'Door Open Angle (0°=Shut)', yLabel: '|ω₄/ω₂|', cursorX: doorAngleDeg + 90, series: [{ name: 'Kinematic Gain |ω₄/ω₂|', color: '#dc2626', points: cRatio }] },
          { id: 'dd-w4', title: 'Damper Shaft Rate ω₄ (rad/s)', xLabel: 'Door Open Angle (deg)', yLabel: 'rad/s', cursorX: doorAngleDeg + 90, series: [{ name: 'ω₄ (rad/s)', color: '#0284c7', points: cOm4 }] },
          { id: 'dd-ceff', title: 'Reflected Damping Gain k₄² (Dynamic Boost)', xLabel: 'Door Open Angle (deg)', yLabel: 'k₄² factor', cursorX: doorAngleDeg + 90, series: [{ name: 'Boost Factor k₄²', color: '#059669', points: cBoost }] },
        ],
        csvHeaders: ['open_angle_deg', 'door_theta2_deg', 'damper_theta4_deg', 'omega4_over_omega2', 'overlap_deg', 'damping_boost_k4sq'],
        csvRows: rows,
        liveMetrics: [
          { label: 'Door Opening (0°=Shut)', value: `${st.openAmountDeg.toFixed(1)}°` },
          { label: 'Links 3–4 Overlap Angle', value: `${st.overlapAngleDeg.toFixed(1)}°` },
          { label: 'Kinematic Ratio ω₄/ω₂', value: `${st.velocityRatioW4OverW2.toFixed(3)}×` },
          { label: 'Damper α₄ & Boost k₄²', value: `${st.alpha4.toFixed(2)} rad/s² | ${st.effectiveDampingFactor.toFixed(2)}×` },
          { label: 'Loop Residual', value: `${st.loopResidualMm.toExponential(1)} mm` },
        ],
      };
    }

    if (doc.id === 'hydraulic-front-loader') {
      const st = solveFrontLoaderMechanism({ liftExtMm: loaderLiftExt, tiltExtMm: loaderTiltExt, liftRateMmS: 12, tiltRateMmS: 4 });
      const traj: Vec2[] = [];
      const cBoom: { x: number; y: number }[] = [];
      const cShov: { x: number; y: number }[] = [];
      const cVel: { x: number; y: number }[] = [];
      const rows: (string | number)[][] = [];
      for (let s1 = 92; s1 <= 156; s1 += 3) {
        const p = solveFrontLoaderMechanism({ liftExtMm: s1, tiltExtMm: loaderTiltExt, liftRateMmS: 12 });
        if (p.valid) {
          cBoom.push({ x: s1, y: p.boomAngleDeg });
          cShov.push({ x: s1, y: p.shovelAngleDeg });
          cVel.push({ x: s1, y: p.shovelTipSpeed });
          rows.push([s1, loaderTiltExt, p.boomAngleDeg.toFixed(2), p.shovelAngleDeg.toFixed(2), p.shovelEdge.x.toFixed(1), p.shovelEdge.y.toFixed(1)]);
        }
      }
      for (let u = 0; u <= 1; u += 0.03) {
        const cyc = getFrontLoaderCycleInputs(u);
        const pc = solveFrontLoaderMechanism({ liftExtMm: cyc.liftExtMm, tiltExtMm: cyc.tiltExtMm });
        if (pc.valid) traj.push(pc.shovelEdge);
      }
      return {
        solved: { id: 'hydraulic-front-loader', state: st },
        trajectory: traj,
        charts: [
          { id: 'fl-ang', title: 'Boom θ₄ & Shovel θ₉ vs Lift Stroke s₁', xLabel: 'Lift Stroke s₁ (mm)', yLabel: 'deg', cursorX: loaderLiftExt, series: [{ name: 'Boom θ₄', color: '#2563eb', points: cBoom }, { name: 'Shovel θ₉', color: '#d97706', points: cShov }] },
          { id: 'fl-vel', title: 'Shovel Tip Speed vs Lift Stroke s₁', xLabel: 'Lift Stroke s₁ (mm)', yLabel: 'mm/s', cursorX: loaderLiftExt, series: [{ name: 'Tip Speed (mm/s)', color: '#059669', points: cVel }] },
        ],
        csvHeaders: ['s1_lift_mm', 's2_tilt_mm', 'boom_deg', 'shovel_deg', 'shovel_x_mm', 'shovel_y_mm'],
        csvRows: rows,
        liveMetrics: [
          { label: 'Cylinder Strokes (s₁, s₂)', value: `${loaderLiftExt.toFixed(1)} mm , ${loaderTiltExt.toFixed(1)} mm` },
          { label: 'Boom θ₄ / Shovel θ₉', value: `${st.boomAngleDeg.toFixed(1)}° / ${st.shovelAngleDeg.toFixed(1)}°` },
          { label: 'Rocker θ₇ & Pin K₆₇₈', value: `${st.rockerAngleDeg.toFixed(1)}° (3 links on 1 pin)` },
          { label: 'Shovel Tip Speed & Accel', value: `${st.shovelTipSpeed.toFixed(1)} mm/s | ${st.shovelTipAccelMag.toFixed(1)} mm/s²` },
          { label: 'Closure Residual', value: `${st.loopResidualMm.toExponential(1)} mm` },
        ],
      };
    }

    if (doc.id === 'sliding-arm-door') {
      const w4 = reverseDir ? 1.0 : -1.0;
      const st = solveSlidingArmDoorMechanism({ ...sadDims, doorLength: 310, doorAngleDeg: -sadOpenDeg, omega4RadS: w4 });
      const traj: Vec2[] = [];
      const cDisp: { x: number; y: number }[] = [];
      const cArm: { x: number; y: number }[] = [];
      const cSpd: { x: number; y: number }[] = [];
      const rows: (string | number)[][] = [];
      for (let d = 0; d <= 105; d += 5) {
        const p = solveSlidingArmDoorMechanism({ ...sadDims, doorLength: 310, doorAngleDeg: -d, omega4RadS: w4 });
        if (p.valid) {
          traj.push(p.A_slider);
          cDisp.push({ x: d, y: p.sliderDistS });
          cArm.push({ x: d, y: p.armAngleDeg > 180 ? p.armAngleDeg - 360 : p.armAngleDeg });
          cSpd.push({ x: d, y: Math.abs(p.sliderSpeedMmS) });
          rows.push([d, p.sliderDistS.toFixed(2), p.armAngleDeg.toFixed(2), p.sliderSpeedMmS.toFixed(2), p.sliderAccelMmS2.toFixed(2)]);
        }
      }
      return {
        solved: { id: 'sliding-arm-door', state: st },
        trajectory: traj,
        charts: [
          { id: 'sad-s', title: 'Slider Position s along Track vs Door Angle', xLabel: 'Door Open θ_open (deg)', yLabel: 'mm', cursorX: sadOpenDeg, series: [{ name: 'Slider s (mm)', color: '#d97706', points: cDisp }] },
          { id: 'sad-arm', title: 'Connecting Arm Angle θ₂ vs Door Open', xLabel: 'Door Open (deg)', yLabel: 'deg', cursorX: sadOpenDeg, series: [{ name: 'Arm θ₂', color: '#2563eb', points: cArm }] },
          { id: 'sad-vel', title: 'Sliding Speed |ds/dt| along Track', xLabel: 'Door Open (deg)', yLabel: 'mm/s', cursorX: sadOpenDeg, series: [{ name: '|v_slide|', color: '#059669', points: cSpd }] },
        ],
        csvHeaders: ['door_open_deg', 'slider_s_mm', 'arm_theta2_deg', 'slider_vel_mms', 'slider_acc_mms2'],
        csvRows: rows,
        liveMetrics: [
          { label: 'Door Opening θ_open', value: `${st.openAngleDeg.toFixed(1)}°` },
          { label: 'Slider Position s on Track', value: `${st.sliderDistS.toFixed(2)} mm` },
          { label: 'Connecting Arm θ₂ & ω₂', value: `${st.armAngleDeg.toFixed(1)}° (${st.omega2Arm.toFixed(2)} rad/s)` },
          { label: 'Sliding Speed / Accel', value: `${st.sliderSpeedMmS.toFixed(1)} mm/s | ${st.sliderAccelMmS2.toFixed(1)} mm/s²` },
          { label: 'On-Track Constraint Err', value: `${st.trackConstraintResidualMm.toExponential(1)} mm` },
        ],
      };
    }

    if (doc.id === 'elliptical-machine') {
      const w2 = reverseDir ? -efxOmega2 : efxOmega2;
      const st = solveEllipticalMachineMechanism({
        crankRadiusR2: efxCrankR2,
        footLinkL3: 275,
        rollerRadiusRw: 18,
        rampSlopeDeg: efxSlopeDeg,
        theta2Deg: efxTheta2,
        omega2RadS: w2,
      });
      const traj: Vec2[] = [];
      const cSpd: { x: number; y: number }[] = [];
      const cAcc: { x: number; y: number }[] = [];
      const cXY: { x: number; y: number }[] = [];
      const rows: (string | number)[][] = [];
      for (let t = 0; t <= 360; t += 10) {
        const p = solveEllipticalMachineMechanism({
          crankRadiusR2: efxCrankR2,
          footLinkL3: 275,
          rollerRadiusRw: 18,
          rampSlopeDeg: efxSlopeDeg,
          theta2Deg: t,
          omega2RadS: w2,
        });
        if (p.valid) {
          traj.push(p.footPadCenter);
          cXY.push({ x: p.footPadCenter.x, y: p.footPadCenter.y });
          cSpd.push({ x: t, y: p.footSpeed });
          cAcc.push({ x: t, y: p.footAccelMag });
          rows.push([t, p.footPadCenter.x.toFixed(1), p.footPadCenter.y.toFixed(1), p.footSpeed.toFixed(1), p.footAccelMag.toFixed(0), p.rollerSpinOmega.toFixed(2)]);
        }
      }
      return {
        solved: { id: 'elliptical-machine', state: st },
        trajectory: traj,
        charts: [
          { id: 'efx-xy', title: `Foot Ellipse Locus (Ramp β = ${efxSlopeDeg}°)`, xLabel: 'Foot X (mm)', yLabel: 'Foot Y (mm)', cursorX: st.footPadCenter.x, series: [{ name: 'Footpad Path', color: '#059669', points: cXY }] },
          { id: 'efx-spd', title: 'Foot Speed |v_foot| vs Crank θ₂', xLabel: 'Crank θ₂ (deg)', yLabel: 'mm/s', cursorX: efxTheta2, series: [{ name: 'Foot Speed', color: '#2563eb', points: cSpd }] },
          { id: 'efx-acc', title: 'Foot Acceleration |a_foot|', xLabel: 'Crank θ₂ (deg)', yLabel: 'mm/s²', cursorX: efxTheta2, series: [{ name: '|a_foot|', color: '#d97706', points: cAcc }] },
        ],
        csvHeaders: ['theta2_deg', 'foot_x_mm', 'foot_y_mm', 'foot_speed_mms', 'foot_accel_mms2', 'roller_omega_rads'],
        csvRows: rows,
        liveMetrics: [
          { label: 'Crank θ₂ & Handle θ₆', value: `${st.theta2Deg.toFixed(1)}° / ${st.handleAngleDeg.toFixed(1)}°` },
          { label: 'Guide Inclination β', value: `${efxSlopeDeg.toFixed(1)}°` },
          { label: 'Foot Speed & Accel', value: `${st.footSpeed.toFixed(1)} mm/s | ${st.footAccelMag.toFixed(0)} mm/s²` },
          { label: 'No-Slip Roller Spin ω₄', value: `${st.rollerSpinOmega.toFixed(2)} rad/s` },
          { label: 'Contact Normal Residual', value: `${st.rampContactResidualMm.toExponential(1)} mm` },
        ],
      };
    }

    // F. Adaptive Motion Trainer (2-DOF)
    const w2 = reverseDir ? -4.0 : 4.0;
    const modeTraj = getAmtModeTrajectory(amtMode, amtTheta2);
    const w7 = amtManual2Dof ? 0 : w2 * modeTraj.omega7FactorDegPerDeg;
    const st = solveAdaptiveMotionTrainer({ theta2Deg: amtTheta2, theta7Deg: amtTheta7, omega2RadS: w2, omega7RadS: w7 });
    const traj: Vec2[] = [];
    const cStep: { x: number; y: number }[] = [];
    const cWalk: { x: number; y: number }[] = [];
    const cRun: { x: number; y: number }[] = [];
    const cSpd: { x: number; y: number }[] = [];
    const rows: (string | number)[][] = [];
    for (let t = 0; t <= 360; t += 10) {
      const mS = getAmtModeTrajectory('stepping', t);
      const mW = getAmtModeTrajectory('walking', t);
      const mR = getAmtModeTrajectory('running', t);
      const pS = solveAdaptiveMotionTrainer({ theta2Deg: t, theta7Deg: mS.theta7Deg, omega2RadS: w2 });
      const pW = solveAdaptiveMotionTrainer({ theta2Deg: t, theta7Deg: mW.theta7Deg, omega2RadS: w2, omega7RadS: w2 * mW.omega7FactorDegPerDeg });
      const pR = solveAdaptiveMotionTrainer({ theta2Deg: t, theta7Deg: mR.theta7Deg, omega2RadS: w2, omega7RadS: w2 * mR.omega7FactorDegPerDeg });
      if (pS.valid) cStep.push(pS.footPad);
      if (pW.valid) cWalk.push(pW.footPad);
      if (pR.valid) cRun.push(pR.footPad);
      const activeP = amtManual2Dof
        ? solveAdaptiveMotionTrainer({ theta2Deg: t, theta7Deg: amtTheta7, omega2RadS: w2 })
        : amtMode === 'stepping'
          ? pS
          : amtMode === 'walking'
            ? pW
            : pR;
      if (activeP.valid) {
        traj.push(activeP.footPad);
        cSpd.push({ x: t, y: activeP.footSpeed });
        rows.push([t, activeP.theta7Deg.toFixed(1), activeP.footPad.x.toFixed(1), activeP.footPad.y.toFixed(1), activeP.footSpeed.toFixed(1)]);
      }
    }

    return {
      solved: { id: 'adaptive-motion-trainer', state: st },
      trajectory: traj,
      charts: [
        {
          id: 'amt-compare',
          title: 'Foot Trajectories: Stepping vs Walking vs Running',
          xLabel: 'Foot X (mm)',
          yLabel: 'Foot Y (mm)',
          cursorX: st.footPad.x,
          series: [
            { name: 'Stepping (θ₇ const)', color: '#64748b', points: cStep, dashed: true },
            { name: 'Walking (±12°)', color: '#0284c7', points: cWalk },
            { name: 'Running (±24°)', color: '#dc2626', points: cRun },
          ],
        },
        { id: 'amt-spd', title: 'Active Mode Foot Speed vs Crank θ₂', xLabel: 'Crank θ₂ (deg)', yLabel: 'mm/s', cursorX: amtTheta2, series: [{ name: 'Foot Speed', color: '#059669', points: cSpd }] },
      ],
      csvHeaders: ['theta2_deg', 'theta7_deg', 'foot_x_mm', 'foot_y_mm', 'foot_speed_mms'],
      csvRows: rows,
      liveMetrics: [
        { label: 'DOF 1 Crank θ₂ / DOF 2 Pendulum θ₇', value: `${st.theta2Deg.toFixed(1)}°  |  ${st.theta7Deg.toFixed(1)}°` },
        { label: 'Upper Rocker Beam θ₄', value: `${st.theta4Deg.toFixed(1)}°` },
        { label: 'Foot Pos (X, Y)', value: `(${st.footPad.x.toFixed(1)}, ${st.footPad.y.toFixed(1)}) mm` },
        { label: 'Foot Speed & Accel', value: `${st.footSpeed.toFixed(1)} mm/s | ${st.footAccelMag.toFixed(0)} mm/s²` },
        { label: 'Loop Residual', value: `${st.loopResidualMm.toExponential(1)} mm` },
      ],
    };
  }, [
    doc.id,
    bonnetDims,
    bonnetTheta2,
    doorDims,
    doorAngleDeg,
    doorDynamicOmega,
    damperDynamicMode,
    loaderLiftExt,
    loaderTiltExt,
    sadDims,
    sadOpenDeg,
    efxTheta2,
    efxSlopeDeg,
    efxCrankR2,
    efxOmega2,
    amtMode,
    amtManual2Dof,
    amtTheta2,
    amtTheta7,
    reverseDir,
  ]);

  const activeWarnings = computed.solved.state.warnings;

  return (
    <div className="space-y-6">
      {/* Main Simulator Card */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* Header & Three Synchronization View Switchers */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded bg-brand-100 px-2 py-0.5 text-brand-800 dark:bg-brand-950 dark:text-brand-200">
                {doc.category}
              </span>
              <span className="rounded bg-emerald-100 px-2 py-0.5 font-mono text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                Verified DOF: M = {doc.verifiedDof}
              </span>
              <span className="text-slate-500">{doc.referenceLabel}</span>
            </div>
            <h2 className="mt-1.5 text-xl font-extrabold text-slate-900 dark:text-white">{doc.name}</h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{doc.dimensionsNote}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs">
            {[
              { id: 'machine' as const, label: 'Realistic Machine View' },
              { id: 'skeleton' as const, label: 'Kinematic Skeleton' },
              { id: 'combined' as const, label: 'Combined View' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setVizMode(m.id)}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-semibold transition ${
                  vizMode === m.id
                    ? 'bg-brand-600 text-white'
                    : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Layers className="h-3.5 w-3.5" /> {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Playback Toolbar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 p-2.5 text-xs dark:bg-slate-950/60">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-3 py-1.5 font-bold text-white hover:bg-brand-700"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                stepMotion(0.08);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900"
            >
              <StepForward className="h-3.5 w-3.5" /> Step
            </button>
            <button
              type="button"
              onClick={() => setReverseDir((r) => !r)}
              className={`rounded-lg border px-2.5 py-1.5 font-semibold ${
                reverseDir
                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
              }`}
            >
              Dir: {reverseDir ? 'Reverse ◀' : 'Forward ▶'}
            </button>
            <label className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300">
              Speed:
              <select
                value={speedMult}
                onChange={(e) => setSpeedMult(Number(e.target.value))}
                className="rounded border border-slate-300 bg-white px-1.5 py-1 dark:border-slate-700 dark:bg-slate-900"
              >
                <option value={0.5}>0.5×</option>
                <option value={1}>1.0×</option>
                <option value={1.5}>1.5×</option>
                <option value={2}>2.0×</option>
              </select>
            </label>
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showLabels} onChange={(e) => setShowLabels(e.target.checked)} /> Labels
            </label>
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showDimensions} onChange={(e) => setShowDimensions(e.target.checked)} /> Dims
            </label>
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input type="checkbox" checked={showTrajectory} onChange={(e) => setShowTrajectory(e.target.checked)} /> Trace
            </label>
            <button
              type="button"
              onClick={() => setShowHardwarePhoto((v) => !v)}
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-semibold transition ${
                showHardwarePhoto
                  ? 'border-brand-400 bg-brand-50 text-brand-800 dark:border-brand-700 dark:bg-brand-950/60 dark:text-brand-200'
                  : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
              title="Toggle real-life hardware reference photograph"
            >
              <Camera className="h-3 w-3" /> {showHardwarePhoto ? 'Hide Photo' : 'Show Photo'}
            </button>
            <button type="button" onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))} className="rounded border border-slate-300 p-1 dark:border-slate-700" aria-label="Zoom out"><ZoomOut className="h-3.5 w-3.5" /></button>
            <button type="button" onClick={() => setZoom(1)} className="rounded border border-slate-300 p-1 text-[11px] font-semibold dark:border-slate-700" aria-label="Fit to screen"><Maximize2 className="h-3.5 w-3.5" /></button>
            <button type="button" onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.15).toFixed(2)))} className="rounded border border-slate-300 p-1 dark:border-slate-700" aria-label="Zoom in"><ZoomIn className="h-3.5 w-3.5" /></button>
          </div>
        </div>

        {/* Combined View Opacity Slider */}
        {vizMode === 'combined' && (
          <div className="mb-3 flex flex-wrap items-center gap-3 rounded-lg border border-brand-200 bg-brand-50/50 px-3 py-2 text-xs dark:border-brand-900 dark:bg-brand-950/30">
            <Eye className="h-4 w-4 text-brand-600" />
            <span className="font-semibold text-brand-900 dark:text-brand-200">
              Combined Overlay — Realistic Machine Opacity: {machineOpacity}%
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={machineOpacity}
              onChange={(e) => setMachineOpacity(Number(e.target.value))}
              className="w-48 accent-brand-600"
            />
            <span className="text-[11px] text-slate-600 dark:text-slate-400">
              (Click any link number on diagram or table row below to highlight!)
            </span>
          </div>
        )}

        {/* Warnings */}
        {activeWarnings.length > 0 && (
          <div className="mb-3 space-y-1">
            {activeWarnings.map((w, i) => (
              <div
                key={i}
                className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs ${
                  !computed.solved.state.valid
                    ? 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200'
                    : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                }`}
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{w}</span>
              </div>
            ))}
          </div>
        )}

        {/* Canvas + Controls & Live Data Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <RealWorldMechanismCanvas
              solved={computed.solved}
              mode={vizMode}
              machineOpacity={machineOpacity}
              selectedLinkNo={selectedLinkNo}
              onSelectLink={(n) => setSelectedLinkNo((cur) => (cur === n ? null : n))}
              showLabels={showLabels}
              showDimensions={showDimensions}
              showTrajectory={showTrajectory}
              trajectory={computed.trajectory}
              zoom={zoom}
            />

            {/* Live Engineering Data Readout Strip */}
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-xs">
              {computed.liveMetrics.map((m) => (
                <div key={m.label} className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/50">
                  <div className="text-[10px] font-semibold text-slate-500">{m.label}</div>
                  <div className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white">{m.value}</div>
                </div>
              ))}
            </div>

            {/* Real-Life Hardware Reference Photo Card */}
            {showHardwarePhoto && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950/50">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-extrabold text-slate-800 dark:text-slate-200">
                    <Camera className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                    <span>{HARDWARE_PHOTO_INFO[doc.id].title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPhotoModalOpen(true)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <ZoomIn className="h-3 w-3" /> Enlarge Photo
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setPhotoModalOpen(true)}
                  className="group relative block w-full overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                  aria-label={`Enlarge hardware photograph for ${doc.name}`}
                >
                  <img
                    src={`./images/real-world-mechanisms/${doc.id}-photo.jpg`}
                    alt={`Real-life hardware photograph of ${doc.name} (${doc.referenceLabel})`}
                    className="mx-auto max-h-64 w-full object-contain transition duration-300 group-hover:scale-[1.01]"
                  />
                </button>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  <strong>Correlate with simulation:</strong> {HARDWARE_PHOTO_INFO[doc.id].correlationCue}{' '}
                  <span className="text-slate-500">
                    ({doc.referenceLabel} — instructional classroom reference for Sanjivani University MEPC203.)
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Mechanism-Appropriate Controls + Kutzbach Summary */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/50">
              <div className="mb-2.5 flex items-center gap-1.5 font-extrabold uppercase tracking-wide text-brand-700 dark:text-brand-300">
                <Sliders className="h-4 w-4" /> Interactive Input Controls
              </div>

              {doc.id === 'bonnet-opening' && (
                <label className="block space-y-1">
                  <div className="flex justify-between">
                    <span>Opening Input Angle θ₂ (Closed 150° → Open 65°)</span>
                    <strong className="font-mono">{bonnetTheta2.toFixed(1)}°</strong>
                  </div>
                  <input type="range" min={60} max={155} value={bonnetTheta2} onChange={(e) => { setIsPlaying(false); setBonnetTheta2(Number(e.target.value)); }} className="w-full accent-brand-600" />
                </label>
              )}

              {doc.id === 'door-damper' && (
                <div className="space-y-3">
                  <label className="block space-y-1">
                    <div className="flex justify-between">
                      <span>Door Swing Angle θ₂ (−90° Shut → +25° Open)</span>
                      <strong className="font-mono">{doorAngleDeg.toFixed(1)}°</strong>
                    </div>
                    <input type="range" min={-90} max={25} value={doorAngleDeg} onChange={(e) => { setIsPlaying(false); setDoorAngleDeg(Number(e.target.value)); }} className="w-full accent-brand-600" />
                  </label>
                  <div className="rounded-lg border border-indigo-200 bg-indigo-50/60 p-2.5 dark:border-indigo-900 dark:bg-indigo-950/40">
                    <label className="flex items-center gap-2 font-bold text-indigo-950 dark:text-indigo-200 cursor-pointer">
                      <input type="checkbox" checked={damperDynamicMode} onChange={(e) => { setDamperDynamicMode(e.target.checked); setDoorDynamicOmega(-0.9); }} />
                      Enable Simplified Dynamic Damping Integrator
                    </label>
                    <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                      Distinct from pure geometric ω₄/ω₂: integrates <code>J θ̈ = −τ_spring − c·k₄²·θ̇</code> during closing!
                    </p>
                    {damperDynamicMode && (
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <label>
                          <span>Spring τ (N·m): {damperSpringTorque}</span>
                          <input type="range" min={0.5} max={4} step={0.1} value={damperSpringTorque} onChange={(e) => setDamperSpringTorque(Number(e.target.value))} className="w-full accent-indigo-600" />
                        </label>
                        <label>
                          <span>Damping c: {damperCoeff}</span>
                          <input type="range" min={0.5} max={6} step={0.2} value={damperCoeff} onChange={(e) => setDamperCoeff(Number(e.target.value))} className="w-full accent-indigo-600" />
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {doc.id === 'hydraulic-front-loader' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-lg bg-amber-50 p-2 dark:bg-amber-950/40">
                    <label className="flex items-center gap-2 font-bold cursor-pointer">
                      <input type="checkbox" checked={loaderAutoCycle} onChange={(e) => setLoaderAutoCycle(e.target.checked)} />
                      Scripted Auto Loading Cycle
                    </label>
                    {loaderAutoCycle && (
                      <span className="rounded bg-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-950">
                        {getFrontLoaderCycleInputs(loaderCyclePhase).stage}
                      </span>
                    )}
                  </div>
                  <label className="block space-y-1">
                    <div className="flex justify-between">
                      <span>Actuator 1: Boom Lift Cylinder s₁</span>
                      <strong className="font-mono">{loaderLiftExt.toFixed(1)} mm</strong>
                    </div>
                    <input type="range" min={92} max={156} value={loaderLiftExt} onChange={(e) => { setLoaderAutoCycle(false); setLoaderLiftExt(Number(e.target.value)); }} className="w-full accent-brand-600" />
                  </label>
                  <label className="block space-y-1">
                    <div className="flex justify-between">
                      <span>Actuator 2: Bucket Tilt Cylinder s₂</span>
                      <strong className="font-mono">{loaderTiltExt.toFixed(1)} mm</strong>
                    </div>
                    <input type="range" min={54} max={86} value={loaderTiltExt} onChange={(e) => { setLoaderAutoCycle(false); setLoaderTiltExt(Number(e.target.value)); }} className="w-full accent-brand-600" />
                  </label>
                </div>
              )}

              {doc.id === 'sliding-arm-door' && (
                <label className="block space-y-1">
                  <div className="flex justify-between">
                    <span>Door Opening Angle (0° Closed → 102° Open)</span>
                    <strong className="font-mono">{sadOpenDeg.toFixed(1)}°</strong>
                  </div>
                  <input type="range" min={0} max={105} value={sadOpenDeg} onChange={(e) => { setIsPlaying(false); setSadOpenDeg(Number(e.target.value)); }} className="w-full accent-brand-600" />
                </label>
              )}

              {doc.id === 'elliptical-machine' && (
                <div className="space-y-2.5">
                  <label className="block">
                    <div className="flex justify-between"><span>Crank Angle θ₂</span><strong className="font-mono">{Math.round(efxTheta2)}°</strong></div>
                    <input type="range" min={0} max={359} value={Math.round(efxTheta2)} onChange={(e) => { setIsPlaying(false); setEfxTheta2(Number(e.target.value)); }} className="w-full accent-brand-600" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between"><span>Guide Track Inclination β</span><strong className="font-mono">{efxSlopeDeg}°</strong></div>
                    <input type="range" min={4} max={30} value={efxSlopeDeg} onChange={(e) => setEfxSlopeDeg(Number(e.target.value))} className="w-full accent-brand-600" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between"><span>Pedal Cadence ω₂</span><strong className="font-mono">{efxOmega2} rad/s</strong></div>
                    <input type="range" min={1.5} max={9} step={0.5} value={efxOmega2} onChange={(e) => setEfxOmega2(Number(e.target.value))} className="w-full accent-brand-600" />
                  </label>
                </div>
              )}

              {doc.id === 'adaptive-motion-trainer' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(['stepping', 'walking', 'running'] as AmtMode[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setAmtMode(m);
                          setAmtManual2Dof(false);
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold capitalize ${
                          !amtManual2Dof && amtMode === m
                            ? 'bg-brand-600 text-white'
                            : 'border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                        }`}
                      >
                        {m} Mode
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 font-bold text-indigo-800 dark:text-indigo-300 cursor-pointer">
                    <input type="checkbox" checked={amtManual2Dof} onChange={(e) => setAmtManual2Dof(e.target.checked)} />
                    Unlock Independent 2-DOF Input (Control θ₂ &amp; θ₇ freely)
                  </label>
                  <label className="block">
                    <div className="flex justify-between"><span>Input 1 — Crank Angle θ₂</span><strong className="font-mono">{Math.round(amtTheta2)}°</strong></div>
                    <input type="range" min={0} max={359} value={Math.round(amtTheta2)} onChange={(e) => { setIsPlaying(false); setAmtTheta2(Number(e.target.value)); }} className="w-full accent-brand-600" />
                  </label>
                  <label className="block">
                    <div className="flex justify-between"><span>Input 2 — Independent Stride θ₇</span><strong className="font-mono">{amtTheta7.toFixed(1)}°</strong></div>
                    <input type="range" min={-130} max={-80} step={0.5} value={amtTheta7} onChange={(e) => { setAmtManual2Dof(true); setAmtTheta7(Number(e.target.value)); }} className="w-full accent-indigo-600" />
                  </label>
                </div>
              )}
            </div>

            {/* Live Kutzbach Topology Card */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/50">
              <div className="font-extrabold uppercase tracking-wide text-slate-700 dark:text-slate-200">
                Verified Planar Kutzbach Mobility
              </div>
              <MathBlock latex="M = 3(L - 1) - 2J_1 - J_2" displayMode />
              <div className="mt-2 grid grid-cols-5 gap-1.5 text-center font-mono">
                <div className="rounded bg-white p-1.5 dark:bg-slate-900"><div className="text-[10px] text-slate-500">Links L</div><strong>{doc.mobility.linksL}</strong></div>
                <div className="rounded bg-white p-1.5 dark:bg-slate-900"><div className="text-[10px] text-slate-500">Rev J_R</div><strong>{doc.mobility.revoluteJ}</strong></div>
                <div className="rounded bg-white p-1.5 dark:bg-slate-900"><div className="text-[10px] text-slate-500">Pris J_P</div><strong>{doc.mobility.prismaticJ}</strong></div>
                <div className="rounded bg-white p-1.5 dark:bg-slate-900"><div className="text-[10px] text-slate-500">High J₂</div><strong>{doc.mobility.higherPairsJ2}</strong></div>
                <div className="rounded bg-emerald-100 p-1.5 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300"><div className="text-[10px]">DOF M</div><strong>{doc.mobility.effectiveMobility}</strong></div>
              </div>
              <ul className="mt-2.5 list-disc space-y-1 pl-4 text-[11px] text-slate-600 dark:text-slate-400">
                {doc.mobilityDerivationSteps.map((st, i) => (
                  <li key={i}>{st}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Synchronized Plots + CSV Export */}
      <MechanismCharts
        charts={computed.charts}
        csvFilename={`${doc.id}-kinematics.csv`}
        csvHeaders={computed.csvHeaders}
        csvRows={computed.csvRows}
      />

      {/* Predict and Verify + Build Your Own Mechanism */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-5 text-xs dark:border-amber-900 dark:bg-amber-950/30">
          <div className="flex items-center gap-1.5 text-sm font-extrabold text-amber-950 dark:text-amber-200">
            <HelpCircle className="h-4 w-4" /> Predict &amp; Verify Activity
          </div>
          <p className="mt-1.5 font-medium text-slate-800 dark:text-slate-200">{doc.predictAndVerify.question}</p>
          <div className="mt-2.5 space-y-1.5">
            {doc.predictAndVerify.choices.map((ch, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPredictPick(idx)}
                className={`w-full rounded-lg border p-2 text-left transition ${
                  predictPick === idx
                    ? idx === doc.predictAndVerify.correctChoiceIndex
                      ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-200'
                    : 'border-amber-200 bg-white hover:bg-amber-50 dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
          {predictPick !== null && (
            <p className="mt-2.5 rounded-lg bg-white p-2.5 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <strong>{predictPick === doc.predictAndVerify.correctChoiceIndex ? '✓ Verified: ' : '✗ Explanation: '}</strong>
              {doc.predictAndVerify.explanation}
            </p>
          )}
        </section>

        <section className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-5 text-xs dark:border-indigo-900 dark:bg-indigo-950/30">
          <div className="flex items-center gap-1.5 text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
            <Wrench className="h-4 w-4" /> Build Your Own Mechanism Challenge
          </div>
          <p className="mt-1 text-slate-700 dark:text-slate-300">{doc.buildChallenge.goal}</p>
          <div className="mt-3 space-y-2.5">
            {doc.buildChallenge.params.map((bp) => {
              const currentVal =
                doc.id === 'bonnet-opening'
                  ? bonnetDims[bp.key as keyof typeof bonnetDims]
                  : doc.id === 'door-damper'
                    ? doorDims[bp.key as keyof typeof doorDims]
                    : doc.id === 'hydraulic-front-loader'
                      ? (bp.key === 'liftExtMm' ? loaderLiftExt : loaderTiltExt)
                      : doc.id === 'sliding-arm-door'
                        ? sadDims[bp.key as keyof typeof sadDims]
                        : doc.id === 'elliptical-machine'
                          ? (bp.key === 'rampSlopeDeg' ? efxSlopeDeg : bp.key === 'crankRadiusR2' ? efxCrankR2 : efxOmega2)
                          : (bp.key === 'theta2Deg' ? amtTheta2 : amtTheta7);

              const updateVal = (v: number) => {
                if (doc.id === 'bonnet-opening') setBonnetDims((d) => ({ ...d, [bp.key]: v }));
                else if (doc.id === 'door-damper') setDoorDims((d) => ({ ...d, [bp.key]: v }));
                else if (doc.id === 'hydraulic-front-loader') {
                  setLoaderAutoCycle(false);
                  if (bp.key === 'liftExtMm') setLoaderLiftExt(v);
                  else setLoaderTiltExt(v);
                } else if (doc.id === 'sliding-arm-door') setSadDims((d) => ({ ...d, [bp.key]: v }));
                else if (doc.id === 'elliptical-machine') {
                  if (bp.key === 'rampSlopeDeg') setEfxSlopeDeg(v);
                  else if (bp.key === 'crankRadiusR2') setEfxCrankR2(v);
                  else setEfxOmega2(v);
                } else {
                  setIsPlaying(false);
                  if (bp.key === 'theta2Deg') setAmtTheta2(v);
                  else {
                    setAmtManual2Dof(true);
                    setAmtTheta7(v);
                  }
                }
              };

              return (
                <label key={bp.key} className="block">
                  <div className="flex justify-between">
                    <span className="font-semibold">{bp.label}</span>
                    <span className="font-mono font-bold">{currentVal} {bp.unit}</span>
                  </div>
                  <input
                    type="range"
                    min={bp.min}
                    max={bp.max}
                    step={bp.step}
                    value={currentVal}
                    onChange={(e) => updateVal(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </label>
              );
            })}
          </div>
        </section>
      </div>

      {/* Links Identification Table (Click Row -> Highlights Diagram!) */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Links &amp; Joints Identification Table (Click Row to Highlight in Canvas)
          </h3>
          {selectedLinkNo !== null && (
            <button type="button" onClick={() => setSelectedLinkNo(null)} className="text-brand-600 font-semibold hover:underline">
              Clear Highlight (Link {selectedLinkNo})
            </button>
          )}
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                <th className="p-2">Link #</th>
                <th className="p-2">Physical Component</th>
                <th className="p-2">Kinematic Role</th>
                <th className="p-2">Illustrative Dimensions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {doc.linksTable.map((row) => (
                <tr
                  key={row.linkNo}
                  onClick={() => setSelectedLinkNo((cur) => (cur === row.linkNo ? null : row.linkNo))}
                  className={`cursor-pointer transition ${
                    selectedLinkNo === row.linkNo
                      ? 'bg-amber-50 font-semibold dark:bg-amber-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <td className="p-2 font-mono font-bold text-brand-700 dark:text-brand-300">Link {row.linkNo}</td>
                  <td className="p-2">{row.name}</td>
                  <td className="p-2 text-slate-600 dark:text-slate-400">{row.role}</td>
                  <td className="p-2 font-mono text-[11px]">{row.illustrativeDim}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/50">
            <strong>Working Principle:</strong> {doc.workingPrinciple}
          </div>
          <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/50">
            <strong>Input–Output Relation &amp; Chain:</strong> {doc.chainClassification}. {doc.inputOutputRelation}
          </div>
        </div>
      </section>

      {/* Guided Experiment + Numerical Analysis + 5 MCQs */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Guided Virtual Experiment: {doc.guidedExperiment.title}
          </h3>
          <ol className="list-decimal space-y-1 pl-4 text-slate-700 dark:text-slate-300">
            {doc.guidedExperiment.steps.map((st, i) => (
              <li key={i}>{st}</li>
            ))}
          </ol>
          <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200">
            <strong>Expected Observation:</strong> {doc.guidedExperiment.expectedObservation}
          </div>

          <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
            <h4 className="font-bold text-slate-900 dark:text-white">Numerical / Graphical Analysis Exercise</h4>
            <p className="mt-1 text-slate-700 dark:text-slate-300">{doc.numericalExercise.problem}</p>
            <button
              type="button"
              onClick={() => setShowExerciseSol((s) => !s)}
              className="mt-2 rounded-lg border border-brand-300 bg-brand-50 px-3 py-1 font-bold text-brand-800 dark:border-brand-800 dark:bg-brand-950/50 dark:text-brand-200"
            >
              {showExerciseSol ? 'Hide Analytical Solution' : 'Reveal Analytical Solution'}
            </button>
            {showExerciseSol && (
              <div className="mt-2 space-y-1 rounded-lg bg-slate-50 p-3 dark:bg-slate-950/50">
                <ol className="list-decimal pl-4">
                  {doc.numericalExercise.solutionSteps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
                <div className="font-bold text-emerald-700 dark:text-emerald-300">
                  Answer: {doc.numericalExercise.finalAnswer}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Conceptual Check — 5 Mechanism MCQs
            </h3>
            <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 font-mono font-bold dark:bg-slate-800">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              {doc.mcqs.filter((q) => mcqPicks[q.id] === q.correctIndex).length} / {doc.mcqs.length}
            </span>
          </div>
          <div className="space-y-3">
            {doc.mcqs.map((q, qi) => {
              const picked = mcqPicks[q.id];
              return (
                <div key={q.id} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white">
                    Q{qi + 1}. {q.question}
                  </div>
                  <div className="mt-1.5 space-y-1">
                    {q.options.map((opt, oi) => (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => setMcqPicks((prev) => ({ ...prev, [q.id]: oi }))}
                        className={`w-full rounded border px-2 py-1 text-left transition ${
                          picked === oi
                            ? oi === q.correctIndex
                              ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-200'
                              : 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/60 dark:text-rose-200'
                            : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {picked !== undefined && (
                    <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                      <strong>Explanation:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Hardware Photo Lightbox Modal */}
      {photoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={HARDWARE_PHOTO_INFO[doc.id].title}
          onClick={() => setPhotoModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl border border-slate-700 bg-white p-4 shadow-2xl dark:bg-slate-900"
          >
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {HARDWARE_PHOTO_INFO[doc.id].title}
                </h3>
                <p className="text-xs text-slate-500">{doc.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setPhotoModalOpen(false)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" /> Close
              </button>
            </div>
            <img
              src={`./images/real-world-mechanisms/${doc.id}-photo.jpg`}
              alt={`Enlarged real-life hardware photograph of ${doc.name}`}
              className="mx-auto max-h-[68vh] w-auto rounded-lg border border-slate-200 object-contain dark:border-slate-800"
            />
            <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong>Hardware-to-Skeleton Guide:</strong> {HARDWARE_PHOTO_INFO[doc.id].correlationCue}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
