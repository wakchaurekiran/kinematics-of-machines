import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { evaluateFourBarPathError, optimizeFourBarPath } from '../../solvers/unit3Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

const TARGET_POINTS = [
  { x: 35, y: 122 },
  { x: 68, y: 122 },
  { x: 102, y: 122 },
];

export const MechanismOptimizerSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [minGamma, setMinGamma] = useState(40);
  const [runCount, setRunCount] = useState(0);

  const initial = { L1: 140, L2: 50, L3: 125, L4: 95, couplerDist: 75, couplerOffsetDeg: 35 };

  const baseline = useMemo(
    () =>
      evaluateFourBarPathError(
        initial.L1,
        initial.L2,
        initial.L3,
        initial.L4,
        initial.couplerDist,
        initial.couplerOffsetDeg,
        TARGET_POINTS
      ),
    []
  );

  const optimized = useMemo(() => {
    if (runCount === 0) return null;
    return optimizeFourBarPath({ initial, targets: TARGET_POINTS, minTransmissionDeg: minGamma });
  }, [runCount, minGamma]);

  const active = optimized ?? baseline;
  const sc = 1.25;
  const ox = 115;
  const oy = 215;
  const toSvg = (p: { x: number; y: number }) => ({ x: ox + p.x * sc, y: oy - p.y * sc });

  return (
    <SimulationShell
      id="u3-path-optimizer"
      title="Sim 3.8: Constrained Linkage Path Optimizer"
      subtitle="Run deterministic pattern-search optimization minimizing path RMSE while strictly enforcing Grashof Crank-Rocker & γ_min constraints."
      equations={['\\min_{L_2, L_3, L_4, c, \\phi} \\text{RMSE}(P, T) \\quad \\text{subject to } s+l<p+q,\\; \\gamma_{\\min} \\ge ' + minGamma + '^\\circ']}
      onReset={() => {
        setMinGamma(40);
        setRunCount(0);
      }}
      onExportCsv={() =>
        downloadCsv(
          'optimized-linkage.csv',
          ['Stage', 'L1', 'L2', 'L3', 'L4', 'c_mm', 'phi_deg', 'RMSE_mm', 'MinGamma_deg'],
          [
            ['Initial', baseline.L1, baseline.L2, baseline.L3, baseline.L4, baseline.couplerDist, baseline.couplerOffsetDeg, baseline.rmseMm.toFixed(3), baseline.minGammaDeg.toFixed(2)],
            ...(optimized ? [['Optimized', optimized.L1, optimized.L2, optimized.L3, optimized.L4, optimized.couplerDist, optimized.couplerOffsetDeg, optimized.rmseMm.toFixed(3), optimized.minGammaDeg.toFixed(2)]] : []),
          ]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <div className="flex justify-between">
              <span>Min Allowable Transmission Angle γ_min (°)</span>
              <span className="font-mono font-bold">{minGamma}°</span>
            </div>
            <input type="range" min={25} max={50} value={minGamma} onChange={(e) => setMinGamma(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <button
            type="button"
            onClick={() => setRunCount((c) => c + 1)}
            className="w-full rounded-lg bg-brand-600 px-3 py-2 text-xs font-bold text-white hover:bg-brand-700"
          >
            {optimized ? 'Re-Run Optimization' : 'Run Bounded Path Optimization'}
          </button>
          <div className="rounded bg-slate-100 p-2.5 text-[11px] dark:bg-slate-800">
            Baseline RMSE: <strong>{baseline.rmseMm.toFixed(2)} mm</strong> (γ_min = {baseline.minGammaDeg.toFixed(1)}°)
            {optimized && (
              <div className="mt-1 font-bold text-emerald-700 dark:text-emerald-300">
                Optimized RMSE: {optimized.rmseMm.toFixed(2)} mm (γ_min = {optimized.minGammaDeg.toFixed(1)}°)
              </div>
            )}
          </div>
        </div>
      }
      visualization={
        <svg viewBox="0 0 460 260" className="w-full max-w-xl" role="img" aria-label="Optimized vs baseline coupler curve">
          <polyline
            fill="none"
            className="stroke-slate-400"
            strokeDasharray="4 4"
            strokeWidth="1.8"
            points={baseline.couplerCurve.map((p) => `${toSvg(p).x.toFixed(1)},${toSvg(p).y.toFixed(1)}`).join(' ')}
          />
          {optimized && (
            <polyline
              fill="none"
              className="stroke-emerald-600"
              strokeWidth="2.8"
              points={optimized.couplerCurve.map((p) => `${toSvg(p).x.toFixed(1)},${toSvg(p).y.toFixed(1)}`).join(' ')}
            />
          )}
          {TARGET_POINTS.map((t, i) => (
            <circle key={i} cx={toSvg(t).x} cy={toSvg(t).y} r="5.5" className="fill-rose-600 stroke-white" strokeWidth="1.5" />
          ))}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Active RMSE Error</div>
            <div className="font-mono font-bold text-emerald-600">{active.rmseMm.toFixed(2)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Links (L₂ / L₃ / L₄)</div>
            <div className="font-mono font-bold">
              {active.L2.toFixed(0)} / {active.L3.toFixed(0)} / {active.L4.toFixed(0)}
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Coupler Point</div>
            <div className="font-mono font-bold">
              c={active.couplerDist.toFixed(0)} mm @ {active.couplerOffsetDeg.toFixed(0)}°
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Min γ</div>
            <div className="font-mono font-bold text-brand-600">{active.minGammaDeg.toFixed(1)}°</div>
          </div>
        </div>
      }
    />
  );
};
