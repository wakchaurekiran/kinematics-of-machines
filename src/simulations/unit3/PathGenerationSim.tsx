import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { evaluateFourBarPathError } from '../../solvers/unit3Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

const TARGET_PRESETS = {
  'Straight-Line Dwell': [
    { x: 30, y: 120 },
    { x: 65, y: 120 },
    { x: 100, y: 120 },
  ],
  'D-Shape Feeder': [
    { x: 35, y: 105 },
    { x: 75, y: 135 },
    { x: 115, y: 105 },
  ],
};

export const PathGenerationSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [presetName, setPresetName] = useState<keyof typeof TARGET_PRESETS>('Straight-Line Dwell');
  const [L2, setL2] = useState(48);
  const [L3, setL3] = useState(125);
  const [L4, setL4] = useState(95);
  const [cDist, setCDist] = useState(82);
  const [cAng, setCAng] = useState(32);

  const targets = TARGET_PRESETS[presetName];
  const evalRes = useMemo(
    () => evaluateFourBarPathError(140, L2, L3, L4, cDist, cAng, targets),
    [L2, L3, L4, cDist, cAng, targets]
  );

  const reset = () => {
    setPresetName('Straight-Line Dwell');
    setL2(48);
    setL3(125);
    setL4(95);
    setCDist(82);
    setCAng(32);
  };

  const sc = 1.25;
  const ox = 115;
  const oy = 215;
  const toSvg = (p: { x: number; y: number }) => ({ x: ox + p.x * sc, y: oy - p.y * sc });

  const warnings: string[] = [];
  if (!evalRes.isGrashofCrankRocker) warnings.push('Current proportions are NOT a Grashof Crank-Rocker.');
  if (evalRes.minGammaDeg < 40) warnings.push(`Low minimum transmission angle γ_min = ${evalRes.minGammaDeg.toFixed(1)}°.`);

  return (
    <SimulationShell
      id="u3-path-generation"
      title="Sim 3.2: Coupler Curve Path Generation & Target Error Evaluator"
      subtitle="Trace 6th-order coupler paths against prescribed target coordinates and inspect real-time RMSE path error."
      equations={['\\text{RMSE} = \\sqrt{\\frac{1}{k}\\sum_{i=1}^{k} \\min_{\\theta_2} \\|\\vec{P}(\\theta_2) - \\vec{T}_i\\|^2}']}
      warnings={warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'path-generation-curve.csv',
          ['PointIdx', 'TargetX', 'TargetY', 'ClosestX', 'ClosestY'],
          targets.map((t, i) => [
            i + 1,
            t.x,
            t.y,
            evalRes.closestPoints[i]?.x.toFixed(2) ?? '0',
            evalRes.closestPoints[i]?.y.toFixed(2) ?? '0',
          ])
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-1.5">
            {(Object.keys(TARGET_PRESETS) as (keyof typeof TARGET_PRESETS)[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setPresetName(k)}
                className={`flex-1 rounded-lg py-1.5 text-[11px] font-semibold ${
                  presetName === k ? 'bg-brand-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          {[
            { label: 'Crank L₂ (mm)', val: L2, set: setL2, min: 25, max: 110 },
            { label: 'Coupler L₃ (mm)', val: L3, set: setL3, min: 60, max: 200 },
            { label: 'Rocker L₄ (mm)', val: L4, set: setL4, min: 60, max: 200 },
            { label: 'Coupler Radius c (mm)', val: cDist, set: setCDist, min: 20, max: 150 },
            { label: 'Coupler Offset Angle (°)', val: cAng, set: setCAng, min: -60, max: 80 },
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
        <svg viewBox="0 0 460 270" className="w-full max-w-xl" role="img" aria-label="Coupler curve vs target points">
          {evalRes.couplerCurve.length > 2 && (
            <polyline
              fill="none"
              className="stroke-brand-600"
              strokeWidth="2.5"
              points={evalRes.couplerCurve.map((p) => `${toSvg(p).x.toFixed(1)},${toSvg(p).y.toFixed(1)}`).join(' ')}
            />
          )}
          {targets.map((t, idx) => {
            const st = toSvg(t);
            const scClosest = evalRes.closestPoints[idx] ? toSvg(evalRes.closestPoints[idx]) : st;
            return (
              <g key={idx}>
                <line x1={st.x} y1={st.y} x2={scClosest.x} y2={scClosest.y} className="stroke-rose-500" strokeDasharray="3 2" strokeWidth="1.5" />
                <circle cx={st.x} cy={st.y} r="5.5" className="fill-emerald-500 stroke-white" strokeWidth="1.5" />
                <text x={st.x + 7} y={st.y - 5} className="fill-emerald-700 text-[11px] font-bold dark:fill-emerald-300">T{idx + 1}</text>
              </g>
            );
          })}
          <circle cx={ox} cy={oy} r="4.5" className="fill-slate-800 dark:fill-white" />
          <circle cx={ox + 140 * sc} cy={oy} r="4.5" className="fill-slate-800 dark:fill-white" />
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Path Error (RMSE)</div>
            <div className="font-mono text-base font-extrabold text-brand-600">{evalRes.rmseMm.toFixed(2)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Min γ</div>
            <div className="font-mono font-bold">{evalRes.minGammaDeg.toFixed(1)}°</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Grashof Crank-Rocker</div>
            <div className={`font-bold ${evalRes.isGrashofCrankRocker ? 'text-emerald-600' : 'text-rose-600'}`}>
              {evalRes.isGrashofCrankRocker ? 'Valid' : 'Invalid'}
            </div>
          </div>
        </div>
      }
    />
  );
};
