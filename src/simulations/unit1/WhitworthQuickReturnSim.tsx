import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveWhitworthQuickReturn } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const WhitworthQuickReturnSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [fixedDist, setFixedDist] = useState(50);
  const [crankRadius, setCrankRadius] = useState(75);
  const [armPinRadius, setArmPinRadius] = useState(75);
  const [conrodLength, setConrodLength] = useState(135);
  const [theta, setTheta] = useState(25);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setTheta((prev) => (prev + 60 * dt * speed) % 360);
  });

  const state = useMemo(
    () =>
      solveWhitworthQuickReturn({
        fixedDist,
        crankRadius,
        armPinRadius,
        conrodLength,
        crankAngleDeg: theta,
      }),
    [fixedDist, crankRadius, armPinRadius, conrodLength, theta]
  );

  const reset = () => {
    setIsRunning(false);
    setFixedDist(50);
    setCrankRadius(75);
    setArmPinRadius(75);
    setConrodLength(135);
    setTheta(25);
  };

  // Map solver world mm (O=(0,0), C=(0,d), R~(ramX,0)) to SVG
  const scale = 1.35;
  const ox = 155;
  const oy = 175;
  const sx = (x: number) => ox + x * scale;
  const sy = (y: number) => oy - y * scale;

  return (
    <SimulationShell
      id="u1-whitworth"
      title="Sim 1.10: Whitworth Quick-Return Mechanism (Inversion II)"
      subtitle="Crank-fixed slider-crank inversion where both C-A and slotted bar O-A rotate 360°; cutting stroke exceeds return stroke."
      equations={[
        '\\cos(\\beta/2) = \\frac{d}{r} \\quad (r > d)',
        'Q = \\frac{t_{\\text{cutting}}}{t_{\\text{return}}} = \\frac{360^\\circ - \\beta}{\\beta}, \\qquad S = 2 r_p',
      ]}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setTheta((t) => (t + 15) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let deg = 0; deg < 360; deg += 15) {
          const s = solveWhitworthQuickReturn({
            fixedDist,
            crankRadius,
            armPinRadius,
            conrodLength,
            crankAngleDeg: deg,
          });
          if (s.valid) {
            rows.push([deg, s.slottedAngleDeg.toFixed(2), s.ramX.toFixed(2), s.timeRatio.toFixed(3)]);
          }
        }
        downloadCsv('whitworth-quick-return.csv', ['crank_deg', 'slotted_arm_deg', 'ram_x_mm', 'time_ratio_Q'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          {[
            { label: 'Fixed Centres d = CO (mm)', val: fixedDist, set: setFixedDist, min: 15, max: 80 },
            { label: 'Driving Crank r = CA (mm)', val: crankRadius, set: setCrankRadius, min: 30, max: 110 },
            { label: 'Lever Stroke Radius r_p (mm)', val: armPinRadius, set: setArmPinRadius, min: 25, max: 110 },
            { label: 'Connecting Rod l_c (mm)', val: conrodLength, set: setConrodLength, min: 80, max: 220 },
            { label: 'Crank Angle θ (°)', val: Math.round(theta), set: setTheta, min: 0, max: 359 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <input
                  type="number"
                  value={c.val}
                  onChange={(e) => c.set(Number(e.target.value) || 0)}
                  className="w-16 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-right font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <input
                type="range"
                min={c.min}
                max={c.max}
                value={c.val}
                onChange={(e) => c.set(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </label>
          ))}
          <button
            type="button"
            onClick={reset}
            className="w-full rounded border border-slate-300 px-2 py-1 text-[11px] font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Load PPTX Slide 78 Numerical (d=50, r=75)
          </button>
        </div>
      }
      visualization={
        <svg viewBox="0 0 540 280" className="h-72 w-full" role="img" aria-label="Whitworth quick-return simulation">
          {/* Ram Guide Track */}
          <line x1={30} y1={sy(0)} x2={515} y2={sy(0)} className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="5 4" strokeWidth="2" />
          {/* Fixed link CO */}
          <line x1={sx(state.O.x)} y1={sy(state.O.y)} x2={sx(state.C.x)} y2={sy(state.C.y)} className="stroke-slate-500" strokeWidth="4" />
          {/* Crank circle around C */}
          <circle cx={sx(state.C.x)} cy={sy(state.C.y)} r={crankRadius * scale} className="fill-none stroke-slate-300 dark:stroke-slate-700" strokeDasharray="3 3" />
          {/* Driving crank CA */}
          <line x1={sx(state.C.x)} y1={sy(state.C.y)} x2={sx(state.A.x)} y2={sy(state.A.y)} className="stroke-brand-600" strokeWidth="5" strokeLinecap="round" />
          {/* Slotted bar P-O-A */}
          <line x1={sx(state.P.x)} y1={sy(state.P.y)} x2={sx(state.A.x)} y2={sy(state.A.y)} className="stroke-amber-500" strokeWidth="6" strokeLinecap="round" />
          {/* Connecting rod PR */}
          <line x1={sx(state.P.x)} y1={sy(state.P.y)} x2={sx(state.R.x)} y2={sy(state.R.y)} className="stroke-emerald-600" strokeWidth="5" strokeLinecap="round" />
          {/* Tool Ram */}
          <rect x={sx(state.R.x) - 20} y={sy(state.R.y) - 12} width="40" height="24" rx="4" className="fill-emerald-500/25 stroke-emerald-700" strokeWidth="2" />
          {/* Ground Pivots */}
          <circle cx={sx(state.O.x)} cy={sy(state.O.y)} r="5.5" className="fill-slate-900 dark:fill-white" />
          <circle cx={sx(state.C.x)} cy={sy(state.C.y)} r="5.5" className="fill-slate-900 dark:fill-white" />
          <circle cx={sx(state.A.x)} cy={sy(state.A.y)} r="4.5" className="fill-white stroke-brand-700" strokeWidth="2" />
          <circle cx={sx(state.P.x)} cy={sy(state.P.y)} r="4.5" className="fill-white stroke-amber-700" strokeWidth="2" />
          <text x={sx(state.O.x) - 18} y={sy(state.O.y) + 16} className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">O</text>
          <text x={sx(state.C.x) - 18} y={sy(state.C.y) - 4} className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">C</text>
          <text x={sx(state.A.x) + 6} y={sy(state.A.y) - 6} className="fill-brand-700 text-[10px] font-bold dark:fill-brand-300">A</text>
          <text x={sx(state.P.x) + 6} y={sy(state.P.y) + 12} className="fill-amber-700 text-[10px] font-bold dark:fill-amber-300">P</text>
          <text x={sx(state.R.x) - 12} y={sy(state.R.y) - 17} className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">Ram R</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Time Ratio Q:</span>{' '}
            <strong className="font-mono text-brand-700 dark:text-brand-300">{state.timeRatio.toFixed(3)}</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Return β / Cut α:</span>{' '}
            <strong className="font-mono">{state.betaDeg.toFixed(1)}° / {state.alphaDeg.toFixed(1)}°</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Ram Pos x_R:</span>{' '}
            <strong className="font-mono">{state.ramX.toFixed(1)} mm</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Effective Stroke (2r_p):</span>{' '}
            <strong className="font-mono">{state.effectiveStroke.toFixed(1)} mm</strong>
          </div>
        </div>
      }
    />
  );
};
