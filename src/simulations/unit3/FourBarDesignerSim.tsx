import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { classifyFourBarGrashof } from '../../solvers/mobility';
import { solveFourBarKinematics } from '../../solvers/unit1Solvers';
import { evaluateFourBarPathError } from '../../solvers/unit3Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const FourBarDesignerSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [L1, setL1] = useState(140);
  const [L2, setL2] = useState(50);
  const [L3, setL3] = useState(125);
  const [L4, setL4] = useState(95);
  const [cDist, setCDist] = useState(75);
  const [cAng, setCAng] = useState(35);
  const [theta2, setTheta2] = useState(40);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setTheta2((t) => (t + 70 * dt * speed) % 360);
  });

  const grashof = useMemo(() => classifyFourBarGrashof([L1, L2, L3, L4], 0), [L1, L2, L3, L4]);
  const metrics = useMemo(() => evaluateFourBarPathError(L1, L2, L3, L4, cDist, cAng, []), [L1, L2, L3, L4, cDist, cAng]);
  const state = useMemo(
    () => solveFourBarKinematics({ L1, L2, L3, L4, theta2Deg: theta2, couplerDist: cDist, couplerOffsetDeg: cAng }),
    [L1, L2, L3, L4, theta2, cDist, cAng]
  );

  const reset = () => {
    setIsRunning(false);
    setL1(140);
    setL2(50);
    setL3(125);
    setL4(95);
    setCDist(75);
    setCAng(35);
    setTheta2(40);
  };

  const sc = 1.3;
  const ox = 115;
  const oy = 185;
  const toSvg = (p: { x: number; y: number }) => ({ x: ox + p.x * sc, y: oy - p.y * sc });

  const warnings = [...new Set([...grashof.warnings, ...state.warnings])];

  return (
    <SimulationShell
      id="u3-fourbar-designer"
      title="Sim 3.1: Interactive Four-Bar Linkage Designer & Quality Grader"
      subtitle="Interactively adjust link dimensions & coupler triangle to inspect full-cycle coupler curves and min transmission angle γ_min."
      equations={['\\gamma_{\\min} \\ge 45^\\circ \\; (\\text{Industrial design quality target}), \\qquad s + l < p + q']}
      warnings={warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setTheta2((t) => (t + 10) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() =>
        downloadCsv(
          'fourbar-design-spec.csv',
          ['L1', 'L2', 'L3', 'L4', 'CouplerDist', 'CouplerOffsetDeg', 'MinGammaDeg', 'Classification'],
          [[L1, L2, L3, L4, cDist, cAng, metrics.minGammaDeg.toFixed(2), grashof.mechanismType]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2 text-xs">
          {[
            { label: 'Ground L₁ (mm)', val: L1, set: setL1, min: 50, max: 220 },
            { label: 'Crank L₂ (mm)', val: L2, set: setL2, min: 20, max: 130 },
            { label: 'Coupler L₃ (mm)', val: L3, set: setL3, min: 45, max: 220 },
            { label: 'Rocker L₄ (mm)', val: L4, set: setL4, min: 45, max: 220 },
            { label: 'Coupler Point Dist (mm)', val: cDist, set: setCDist, min: 15, max: 150 },
            { label: 'Coupler Point Angle (°)', val: cAng, set: setCAng, min: -90, max: 90 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <span className="font-mono font-bold">{c.val}</span>
              </div>
              <input type="range" min={c.min} max={c.max} value={c.val} onChange={(e) => c.set(Number(e.target.value))} className="w-full accent-brand-600" />
            </label>
          ))}
        </div>
      }
      visualization={
        <svg viewBox="0 0 460 290" className="w-full max-w-xl" role="img" aria-label="Interactive four-bar linkage designer">
          {metrics.couplerCurve.length > 2 && (
            <polyline
              fill="none"
              className="stroke-amber-500/80"
              strokeWidth="2"
              points={metrics.couplerCurve.map((pt) => `${toSvg(pt).x.toFixed(1)},${toSvg(pt).y.toFixed(1)}`).join(' ')}
            />
          )}
          {state.valid && (
            <>
              <polygon
                points={`${toSvg(state.A).x},${toSvg(state.A).y} ${toSvg(state.B).x},${toSvg(state.B).y} ${toSvg(state.couplerPoint).x},${toSvg(state.couplerPoint).y}`}
                className="fill-emerald-500/15 stroke-emerald-500/60"
                strokeWidth="1.5"
              />
              <line x1={toSvg(state.O2).x} y1={toSvg(state.O2).y} x2={toSvg(state.A).x} y2={toSvg(state.A).y} className="stroke-brand-600" strokeWidth="5" />
              <line x1={toSvg(state.A).x} y1={toSvg(state.A).y} x2={toSvg(state.B).x} y2={toSvg(state.B).y} className="stroke-emerald-600" strokeWidth="5" />
              <line x1={toSvg(state.O4).x} y1={toSvg(state.O4).y} x2={toSvg(state.B).x} y2={toSvg(state.B).y} className="stroke-amber-500" strokeWidth="5" />
              <circle cx={toSvg(state.couplerPoint).x} cy={toSvg(state.couplerPoint).y} r="5" className="fill-rose-600 stroke-white" strokeWidth="1.5" />
            </>
          )}
          <circle cx={toSvg({ x: 0, y: 0 }).x} cy={toSvg({ x: 0, y: 0 }).y} r="5" className="fill-slate-900 dark:fill-white" />
          <circle cx={toSvg({ x: L1, y: 0 }).x} cy={toSvg({ x: L1, y: 0 }).y} r="5" className="fill-slate-900 dark:fill-white" />
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Inversion</div>
            <div className="font-bold text-brand-600">{grashof.mechanismType}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Min γ Across Cycle</div>
            <div className={`font-mono font-bold ${metrics.minGammaDeg >= 45 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {metrics.minGammaDeg.toFixed(1)}°
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Coupler Point P</div>
            <div className="font-mono font-bold">
              {state.valid ? `(${state.couplerPoint.x.toFixed(1)}, ${state.couplerPoint.y.toFixed(1)}) mm` : 'N/A'}
            </div>
          </div>
        </div>
      }
    />
  );
};
