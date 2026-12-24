import React, { useMemo, useState } from 'react';
import { Eye, Pause, Play } from 'lucide-react';
import { useAnimationLoop } from '../hooks/useAnimationLoop';
import {
  solveEllipticalTrammel,
  solveFourBarKinematics,
  solveGenevaMechanism,
  solveOldhamCoupling,
  solveToggleMechanism,
} from '../solvers/unit1Solvers';

interface DiagramProps {
  topicId: string;
}

export const Unit1Diagram: React.FC<DiagramProps> = ({ topicId }) => {
  const [playing, setPlaying] = useState(true);
  const [phaseDeg, setPhaseDeg] = useState(35);
  const [focusKey, setFocusKey] = useState<number>(0);
  const [branch, setBranch] = useState<1 | -1>(1);

  useAnimationLoop(playing, (dt) => {
    setPhaseDeg((p) => (p + 55 * dt) % 360);
  });

  const rad = (phaseDeg * Math.PI) / 180;
  const osc = Math.sin(rad); // -1 .. +1 smooth oscillation

  // Precompute deterministic solver states when relevant
  const fourBarState = useMemo(
    () => solveFourBarKinematics({ L1: 140, L2: 50, L3: 125, L4: 95, theta2Deg: phaseDeg, branch }),
    [phaseDeg, branch]
  );

  const trammelState = useMemo(
    () => solveEllipticalTrammel({ linkLengthAB: 84, distFromSliderB: 58, thetaDeg: phaseDeg }),
    [phaseDeg]
  );

  const oldhamState = useMemo(
    () => solveOldhamCoupling({ shaftOffset: 30, inputAngleDeg: phaseDeg, discRadius: 42 }),
    [phaseDeg]
  );

  const genevaState = useMemo(
    () => solveGenevaMechanism({ slotsZ: 4, crankRadius: 34, driveAngleDeg: ((phaseDeg + 180) % 360) - 180 }),
    [phaseDeg]
  );

  const toggleAlpha = 6 + 16 * (0.5 + 0.5 * osc);
  const toggleState = useMemo(
    () => solveToggleMechanism({ linkLength: 60, angleDeg: toggleAlpha, inputForceN: 100 }),
    [toggleAlpha]
  );

  const renderToolbar = (title: string, pills: string[], extra?: React.ReactNode) => (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2 text-xs dark:border-slate-800">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="inline-flex items-center gap-1 rounded-md bg-brand-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-brand-700"
        >
          {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          {playing ? 'Pause Motion' : 'Animate'}
        </button>
        <span className="font-bold text-slate-700 dark:text-slate-200">{title}</span>
        {extra}
      </div>
      <div className="flex flex-wrap gap-1">
        {pills.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setFocusKey(idx)}
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold transition ${
              focusKey === idx
                ? 'bg-amber-500 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Eye className="h-3 w-3" /> {label}
          </button>
        ))}
      </div>
    </div>
  );

  if (topicId === 'u1-t1') {
    const camScale = 1 + 0.35 * Math.sin(rad);
    const followerY = 58 - 14 * Math.sin(rad);
    const bendY = 48 + 14 * osc;
    const notes = [
      'Revolute Pin Pair (j₁ = 1, 1 DOF): Full surface cylindrical bore contact constrains X & Y translations; permits pure rotation θ.',
      'Higher Pair Cam-Follower (j₂ = 1, 2 DOF): Line/point contact combines rolling + sliding; kept closed by external return spring.',
      'Compliant Living Hinge: Elastic flexural bending eliminates pin backlash, assembly bolts, and joint lubrication.',
    ];
    return (
      <div className="mx-auto w-full max-w-3xl">
        {renderToolbar('Interactive Pair & Link Inspector', ['Revolute Pair', 'Higher Pair Cam', 'Compliant Flexure'])}
        <svg viewBox="0 0 540 190" className="w-full" role="img" aria-label="Animated lower vs higher pairs and compliant flexure">
          {/* Revolute */}
          <g transform="translate(15,15)">
            <rect
              x="0" y="0" width="155" height="160" rx="10"
              className={`stroke-2 transition ${focusKey === 0 ? 'fill-amber-50/70 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`}
            />
            <line x1="28" y1="95" x2="78" y2="62" className="stroke-brand-600" strokeWidth="6" strokeLinecap="round" />
            <line
              x1="78" y1="62"
              x2={78 + 48 * Math.cos(0.45 * osc)}
              y2={62 + 48 * Math.sin(0.45 * osc)}
              className="stroke-emerald-600" strokeWidth="6" strokeLinecap="round"
            />
            <circle cx="78" cy="62" r="7" className="fill-white stroke-slate-900" strokeWidth="2.5" />
            <text x="77" y="138" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">
              Revolute (j₁ = 1, 1 DOF)
            </text>
          </g>

          {/* Animated Cam Higher Pair */}
          <g transform="translate(190,15)">
            <rect
              x="0" y="0" width="160" height="160" rx="10"
              className={`stroke-2 transition ${focusKey === 1 ? 'fill-amber-50/70 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`}
            />
            <g transform={`translate(76,88) rotate(${phaseDeg})`}>
              <ellipse cx="0" cy="0" rx="30" ry="18" className="fill-brand-500/20 stroke-brand-600" strokeWidth="2.5" />
              <circle cx="14" cy="0" r="2.5" className="fill-brand-700" />
            </g>
            <circle cx="76" cy="88" r="4" className="fill-slate-900 dark:fill-white" />
            <line x1="76" y1={followerY - 34} x2="76" y2={followerY + (camScale > 1 ? 4 : 8)} className="stroke-emerald-600" strokeWidth="5" strokeLinecap="round" />
            <circle cx="76" cy={followerY + 10} r="4.5" className="fill-rose-600 stroke-white" strokeWidth="1.5" />
            <text x="80" y="138" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">
              Higher Pair Cam (j₂ = 1)
            </text>
          </g>

          {/* Flexing Living Hinge */}
          <g transform="translate(370,15)">
            <rect
              x="0" y="0" width="155" height="160" rx="10"
              className={`stroke-2 transition ${focusKey === 2 ? 'fill-amber-50/70 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`}
            />
            <rect x="20" y="54" width="24" height="44" rx="3" className="fill-slate-700" />
            <path d={`M 44 76 Q 76 76 102 ${bendY + 14}`} className="fill-none stroke-amber-500" strokeWidth="4" />
            <rect x="102" y={bendY} width="30" height="28" rx="4" className="fill-emerald-600" />
            <text x="77" y="138" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">
              Compliant Flexure
            </text>
          </g>
        </svg>
        <div className="mt-2 rounded-lg bg-brand-50/70 px-3 py-2 text-xs text-brand-950 dark:bg-brand-950/40 dark:text-brand-200">
          {notes[focusKey % notes.length]}
        </div>
      </div>
    );
  }

  if (topicId === 'u1-apps') {
    const boomAng = -0.75 + 0.22 * osc;
    const stickAng = 0.45 - 0.3 * osc;
    const bx = 42 + 72 * Math.cos(boomAng);
    const by = 112 + 72 * Math.sin(boomAng);
    const sx = bx + 66 * Math.cos(stickAng);
    const sy = by + 66 * Math.sin(stickAng);
    const deployT = 0.5 + 0.5 * osc; // 0 retracted .. 1 over-centre locked
    const strutAngle = 0.2 + 1.37 * deployT; // sweeps up to vertical
    const wheelX = 68 + 62 * Math.cos(strutAngle);
    const wheelY = 30 + 78 * Math.sin(strutAngle);
    return (
      <div className="mx-auto w-full max-w-3xl">
        {renderToolbar('Animated Machine Abstractions', ['Excavator 3-DOF Arm', 'Landing Gear Toggle'])}
        <svg viewBox="0 0 540 185" className="w-full" role="img" aria-label="Animated excavator and aircraft landing gear">
          <g transform="translate(15,12)">
            <rect
              x="0" y="0" width="245" height="160" rx="10"
              className={`stroke-2 ${focusKey === 0 ? 'fill-amber-50/60 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`}
            />
            <line x1="20" y1="114" x2="88" y2="114" className="stroke-slate-700" strokeWidth="6" strokeLinecap="round" />
            <line x1="42" y1="112" x2={bx} y2={by} className="stroke-brand-600" strokeWidth="6" strokeLinecap="round" />
            <line x1={bx} y1={by} x2={sx} y2={sy} className="stroke-emerald-600" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="72" y1="112" x2={(42 + bx) / 2} y2={(112 + by) / 2} className="stroke-amber-500" strokeWidth="4" />
            <polygon points={`${sx},${sy} ${sx + 26},${sy + 6} ${sx + 14},${sy + 26} ${sx - 4},${sy + 14}`} className="fill-rose-500/30 stroke-rose-600" strokeWidth="2.5" />
            <circle cx="42" cy="112" r="5" className="fill-slate-900 dark:fill-white" />
            <circle cx={bx} cy={by} r="4.5" className="fill-white stroke-slate-900" strokeWidth="2" />
            <text x="122" y="146" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold dark:fill-slate-200">
              Excavator: Serial Arm + Cylinder Loops (M = 3)
            </text>
          </g>
          <g transform="translate(280,12)">
            <rect
              x="0" y="0" width="245" height="160" rx="10"
              className={`stroke-2 ${focusKey === 1 ? 'fill-amber-50/60 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`}
            />
            <line x1="30" y1="30" x2="215" y2="30" className="stroke-slate-400" strokeDasharray="4 3" strokeWidth="2" />
            <line x1="68" y1="30" x2={wheelX} y2={wheelY} className="stroke-brand-600" strokeWidth="6" strokeLinecap="round" />
            <line x1={(68 + wheelX) / 2} y1={(30 + wheelY) / 2} x2="128" y2={30 + 26 * deployT} className="stroke-emerald-600" strokeWidth="4" />
            <line x1="128" y1={30 + 26 * deployT} x2="180" y2="30" className="stroke-amber-500" strokeWidth="4" />
            <circle cx={wheelX} cy={wheelY} r="13" className="fill-slate-800 stroke-slate-900" strokeWidth="2" />
            <circle cx="128" cy={30 + 26 * deployT} r="4.5" className="fill-rose-600 stroke-white" strokeWidth="1.5" />
            <text x="122" y="146" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold dark:fill-slate-200">
              Landing Gear: {deployT > 0.85 ? 'LOCKED Over-Centre!' : 'Retracting Cycle'}
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (topicId === 'u1-t2') {
    const leanX = 28 * osc;
    return (
      <div className="mx-auto w-full max-w-3xl">
        {renderToolbar('Mobility Counting vs. Redundant Paradox', ['Coincident Pin (k=3)', 'Parallel Exception'])}
        <svg viewBox="0 0 540 185" className="w-full" role="img" aria-label="Animated ternary joint vs parallelogram exception">
          <g transform="translate(15,15)">
            <rect
              x="0" y="0" width="240" height="155" rx="10"
              className={`stroke-2 ${focusKey === 0 ? 'fill-amber-50/70 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`}
            />
            <line x1="35" y1="100" x2="115" y2="52" className="stroke-brand-600" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="115" y1="52" x2={185 + 10 * osc} y2={78 - 12 * osc} className="stroke-emerald-600" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="115" y1="52" x2={115 - 12 * osc} y2="110" className="stroke-amber-500" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="115" cy="52" r="7.5" className="fill-white stroke-rose-600" strokeWidth="3" />
            <text x="120" y="138" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">
              Ternary Pin (k = 3 ⇒ j₁ = 2)
            </text>
          </g>
          <g transform="translate(275,15)">
            <rect
              x="0" y="0" width="250" height="155" rx="10"
              className={`stroke-2 ${focusKey === 1 ? 'fill-amber-50/70 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`}
            />
            <line x1="40" y1="105" x2="205" y2="105" className="stroke-slate-500" strokeDasharray="4 3" strokeWidth="2.5" />
            {[45, 118, 191].map((bx) => (
              <line key={bx} x1={bx} y1="105" x2={bx + leanX} y2="42" className="stroke-brand-600" strokeWidth="4.5" strokeLinecap="round" />
            ))}
            <line x1={45 + leanX} y1="42" x2={191 + leanX} y2="42" className="stroke-emerald-600" strokeWidth="6" strokeLinecap="round" />
            <text x="125" y="138" textAnchor="middle" className="fill-rose-600 text-[11px] font-bold">
              Paradox: M_Kutzbach = 0, Moves at F = 1!
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (topicId === 'u1-t3') {
    const sc = 1.65;
    const ox = 135;
    const oy = 148;
    const fx = (x: number) => ox + x * sc;
    const fy = (y: number) => oy - y * sc;
    return (
      <div className="mx-auto w-full max-w-3xl">
        {renderToolbar(
          'Live Grashof Crank-Rocker & Assembly Modes',
          [],
          <button
            type="button"
            onClick={() => setBranch((b) => (b === 1 ? -1 : 1))}
            className="rounded border border-emerald-400 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
          >
            Mode: {branch === 1 ? 'Open (+1)' : 'Crossed (−1)'}
          </button>
        )}
        <svg viewBox="0 0 520 190" className="w-full" role="img" aria-label="Live four-bar assembly and transmission angle">
          <rect x="10" y="6" width="500" height="178" rx="10" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" />
          <line x1={fx(fourBarState.O2.x)} y1={fy(fourBarState.O2.y)} x2={fx(fourBarState.O4.x)} y2={fy(fourBarState.O4.y)} className="stroke-slate-400" strokeDasharray="5 4" strokeWidth="2" />
          <line x1={fx(fourBarState.O2.x)} y1={fy(fourBarState.O2.y)} x2={fx(fourBarState.A.x)} y2={fy(fourBarState.A.y)} className="stroke-brand-600" strokeWidth="6" strokeLinecap="round" />
          <line x1={fx(fourBarState.A.x)} y1={fy(fourBarState.A.y)} x2={fx(fourBarState.B.x)} y2={fy(fourBarState.B.y)} className="stroke-emerald-600" strokeWidth="6" strokeLinecap="round" />
          <line x1={fx(fourBarState.O4.x)} y1={fy(fourBarState.O4.y)} x2={fx(fourBarState.B.x)} y2={fy(fourBarState.B.y)} className="stroke-amber-500" strokeWidth="6" strokeLinecap="round" />
          <circle cx={fx(fourBarState.O2.x)} cy={fy(fourBarState.O2.y)} r="6" className="fill-slate-900 dark:fill-white" />
          <circle cx={fx(fourBarState.O4.x)} cy={fy(fourBarState.O4.y)} r="6" className="fill-slate-900 dark:fill-white" />
          <circle cx={fx(fourBarState.A.x)} cy={fy(fourBarState.A.y)} r="5" className="fill-white stroke-brand-700" strokeWidth="2" />
          <circle cx={fx(fourBarState.B.x)} cy={fy(fourBarState.B.y)} r="5" className="fill-white stroke-rose-600" strokeWidth="2" />
          <text x="20" y="28" className="fill-brand-700 text-xs font-bold dark:fill-brand-300">
            θ₂ = {Math.round(phaseDeg)}°  |  γ = {fourBarState.transmissionAngleDeg.toFixed(1)}°
          </text>
          <text x="260" y="172" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold dark:fill-slate-400">
            Click "Mode: Open / Crossed" above to flip closure branches live!
          </text>
        </svg>
      </div>
    );
  }

  if (topicId === 'u1-t4') {
    const cx = 260;
    const cy = 78;
    const cr = 36;
    const ax = cx + cr * Math.cos(rad);
    const ay = cy - cr * Math.sin(rad);
    const px = 260;
    const py = 148;
    const dirAng = Math.atan2(ay - py, ax - px);
    const tx = px + 130 * Math.cos(dirAng);
    const ty = py + 130 * Math.sin(dirAng);
    const isReturn = Math.sin(rad) < -cr / 70;
    return (
      <div className="mx-auto w-full max-w-3xl">
        {renderToolbar('Animated Quick-Return Cutting vs. Return Stroke', [])}
        <svg viewBox="0 0 520 175" className="w-full" role="img" aria-label="Animated quick return geometry">
          <rect x="10" y="5" width="500" height="165" rx="10" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" />
          <circle cx={cx} cy={cy} r={cr} className="fill-none stroke-slate-300 dark:stroke-slate-700" strokeDasharray="3 3" strokeWidth="1.5" />
          <line x1={px} y1={py} x2={tx} y2={ty} className="stroke-emerald-600" strokeWidth="5.5" strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={ax} y2={ay} className="stroke-brand-600" strokeWidth="4" strokeLinecap="round" />
          <circle cx={ax} cy={ay} r="4.5" className="fill-rose-600 stroke-white" strokeWidth="1.5" />
          <circle cx={px} cy={py} r="5" className="fill-slate-900 dark:fill-white" />
          <circle cx={cx} cy={cy} r="5" className="fill-slate-900 dark:fill-white" />
          <text x="260" y="22" textAnchor="middle" className={`text-xs font-bold ${isReturn ? 'fill-rose-600' : 'fill-emerald-600'}`}>
            {isReturn ? 'FAST RETURN ARC (β = 120°)' : 'WORKING CUTTING ARC (α = 240°, Q = 2.0)'}
          </text>
        </svg>
      </div>
    );
  }

  if (topicId === 'u1-doubleslider') {
    const trx = 120;
    const trY = 84;
    const ocx = 395;
    const ocY = 84;
    return (
      <div className="mx-auto w-full max-w-3xl">
        {renderToolbar('Animated 2R2P Double Slider-Crank Inversions', ['Elliptical Trammel', 'Oldham Thales Orbit'])}
        <svg viewBox="0 0 540 175" className="w-full" role="img" aria-label="Animated double slider mechanisms">
          <g transform="translate(10,8)">
            <rect x="0" y="0" width="248" height="158" rx="10" className={`stroke-2 ${focusKey === 0 ? 'fill-amber-50/60 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`} />
            <ellipse cx={trx} cy={trY - 8} rx="58" ry="26" className="fill-none stroke-emerald-500" strokeDasharray="4 3" strokeWidth="2" />
            <line x1={trx - 92} y1={trY - 8} x2={trx + 92} y2={trY - 8} className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="7" />
            <line x1={trx} y1={trY - 62} x2={trx} y2={trY + 46} className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="7" />
            <line x1={trx + trammelState.sliderA.x} y1={trY - 8 - trammelState.sliderA.y} x2={trx + trammelState.sliderB.x} y2={trY - 8 - trammelState.sliderB.y} className="stroke-brand-600" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx={trx + trammelState.tracerP.x} cy={trY - 8 - trammelState.tracerP.y} r="5" className="fill-emerald-600 stroke-white" strokeWidth="1.5" />
            <text x="124" y="144" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold dark:fill-slate-200">
              Trammel Tracing Ellipse (x/a)² + (y/b)² = 1
            </text>
          </g>
          <g transform="translate(278,8)">
            <rect x="0" y="0" width="250" height="158" rx="10" className={`stroke-2 ${focusKey === 1 ? 'fill-amber-50/60 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`} />
            <circle cx={ocx - 278} cy={ocY - 8} r="15" className="fill-none stroke-rose-400" strokeDasharray="3 3" strokeWidth="1.5" />
            <circle cx={ocx - 278 + oldhamState.discCenter.x} cy={ocY - 8 - oldhamState.discCenter.y} r="36" className="fill-amber-500/15 stroke-amber-500" strokeWidth="2" />
            <circle cx={ocx - 278 - 15} cy={ocY - 8} r="4.5" className="fill-brand-700" />
            <circle cx={ocx - 278 + 15} cy={ocY - 8} r="4.5" className="fill-emerald-700" />
            <circle cx={ocx - 278 + oldhamState.discCenter.x} cy={ocY - 8 - oldhamState.discCenter.y} r="4" className="fill-rose-600" />
            <text x="125" y="144" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold dark:fill-slate-200">
              Oldham: C Orbits Thales Circle at 2ω
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (topicId === 'u1-special') {
    const peauTh = 0.45 * osc;
    const ox = 25;
    const oy = 74;
    const cdist = 52;
    const cx = ox + cdist * Math.cos(peauTh);
    const cy = oy + cdist * Math.sin(peauTh);
    // Inversor bar lengths r_long=88, r_rhom=34
    const pdist = (88 * 88 - 34 * 34) / Math.max(2 * cdist * Math.cos(peauTh), 1);
    const px = ox + Math.min(130, pdist);
    const py = oy;
    return (
      <div className="mx-auto w-full max-w-3xl">
        {renderToolbar('Live Special Mechanisms', ['Toggle Press', 'Geneva Wheel', 'Peaucellier Inversor'])}
        <svg viewBox="0 0 540 175" className="w-full" role="img" aria-label="Animated special purpose mechanisms">
          {/* Toggle */}
          <g transform="translate(10,10)">
            <rect x="0" y="0" width="166" height="155" rx="10" className={`stroke-2 ${focusKey === 0 ? 'fill-amber-50/60 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`} />
            <line x1="16" y1="95" x2={16 + toggleState.pinJoint.x} y2={95 - toggleState.pinJoint.y} className="stroke-brand-600" strokeWidth="5" />
            <line x1={16 + toggleState.pinJoint.x} y1={95 - toggleState.pinJoint.y} x2={16 + toggleState.jawPositionX} y2="95" className="stroke-emerald-600" strokeWidth="5" />
            <circle cx={16 + toggleState.pinJoint.x} cy={95 - toggleState.pinJoint.y} r="4" className="fill-rose-600" />
            <text x="83" y="138" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold dark:fill-slate-200">
              Toggle IMA = {toggleState.idealMA.toFixed(2)}×
            </text>
          </g>
          {/* Geneva */}
          <g transform="translate(187,10)">
            <rect x="0" y="0" width="166" height="155" rx="10" className={`stroke-2 ${focusKey === 1 ? 'fill-amber-50/60 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`} />
            <circle cx="102" cy="72" r="36" className="fill-emerald-500/15 stroke-emerald-600" strokeWidth="2" />
            {[0, 90, 180, 270].map((a) => {
              const gRad = ((a + genevaState.wheelAngleDeg) * Math.PI) / 180;
              return <line key={a} x1="102" y1="72" x2={102 + 34 * Math.cos(gRad)} y2={72 - 34 * Math.sin(gRad)} className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2.5" />;
            })}
            <line x1="48" y1="72" x2={48 + genevaState.drivePinPos.x} y2={72 - genevaState.drivePinPos.y} className="stroke-brand-600" strokeWidth="4" />
            <circle cx={48 + genevaState.drivePinPos.x} cy={72 - genevaState.drivePinPos.y} r="4" className="fill-rose-600" />
            <text x="83" y="138" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold dark:fill-slate-200">
              Geneva: {genevaState.isEngaged ? 'INDEXING' : 'DWELL LOCK'}
            </text>
          </g>
          {/* Peaucellier */}
          <g transform="translate(364,10)">
            <rect x="0" y="0" width="166" height="155" rx="10" className={`stroke-2 ${focusKey === 2 ? 'fill-amber-50/60 stroke-amber-500 dark:fill-amber-950/30' : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700'}`} />
            <line x1={px} y1="22" x2={px} y2="122" className="stroke-rose-500" strokeDasharray="3 3" strokeWidth="2" />
            <line x1={ox} y1={oy} x2={cx} y2={cy} className="stroke-brand-600" strokeWidth="3.5" />
            <line x1={cx} y1={cy} x2={px} y2={py} className="stroke-emerald-600" strokeWidth="3.5" />
            <circle cx={px} cy={py} r="4.5" className="fill-rose-600" />
            <text x="83" y="138" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold dark:fill-slate-200">
              Peaucellier Exact Line
            </text>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      {renderToolbar('Animated Transmission Angle Zone (45°–135°)', [])}
      <svg viewBox="0 0 520 175" className="w-full" role="img" aria-label="Animated transmission angle quality indicator">
        <rect x="10" y="5" width="500" height="165" rx="10" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" />
        <line x1={135 + fourBarState.O2.x * 1.5} y1={142 - fourBarState.O2.y * 1.5} x2={135 + fourBarState.A.x * 1.5} y2={142 - fourBarState.A.y * 1.5} className="stroke-brand-600" strokeWidth="5.5" strokeLinecap="round" />
        <line x1={135 + fourBarState.A.x * 1.5} y1={142 - fourBarState.A.y * 1.5} x2={135 + fourBarState.B.x * 1.5} y2={142 - fourBarState.B.y * 1.5} className="stroke-emerald-600" strokeWidth="5.5" strokeLinecap="round" />
        <line x1={135 + fourBarState.O4.x * 1.5} y1={142 - fourBarState.O4.y * 1.5} x2={135 + fourBarState.B.x * 1.5} y2={142 - fourBarState.B.y * 1.5} className="stroke-amber-500" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx={135 + fourBarState.B.x * 1.5} cy={142 - fourBarState.B.y * 1.5} r="5.5" className={fourBarState.transmissionAngleDeg >= 45 && fourBarState.transmissionAngleDeg <= 135 ? 'fill-emerald-500' : 'fill-rose-600'} />
        <text x="260" y="28" textAnchor="middle" className="fill-slate-800 text-xs font-bold dark:fill-slate-200">
          Live γ = {fourBarState.transmissionAngleDeg.toFixed(1)}° ({fourBarState.transmissionAngleDeg >= 45 ? 'Optimal Safe Zone' : 'Binding Risk!'})
        </text>
      </svg>
    </div>
  );
};
