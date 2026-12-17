import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveThreePositionBodyGuidance } from '../../solvers/unit3Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const ThreePositionSynthesisSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [p2x, setP2x] = useState(55);
  const [p2y, setP2y] = useState(85);
  const [p2a, setP2a] = useState(35);
  const [p3x, setP3x] = useState(110);
  const [p3y, setP3y] = useState(65);
  const [p3a, setP3a] = useState(72);

  const syn = useMemo(
    () =>
      solveThreePositionBodyGuidance({
        poses: [
          { x: 20, y: 40, angleDeg: 10 },
          { x: p2x, y: p2y, angleDeg: p2a },
          { x: p3x, y: p3y, angleDeg: p3a },
        ],
        couplerLen: 70,
      }),
    [p2x, p2y, p2a, p3x, p3y, p3a]
  );

  const reset = () => {
    setP2x(55);
    setP2y(85);
    setP2a(35);
    setP3x(110);
    setP3y(65);
    setP3a(72);
  };

  const sc = 1.0;
  const ox = 140;
  const oy = 180;
  const toSvg = (p: { x: number; y: number }) => ({ x: ox + p.x * sc, y: oy - p.y * sc });

  return (
    <SimulationShell
      id="u3-three-position"
      title="Sim 3.4: Three-Position Rigid-Body Guidance (Unique Circumcentre Synthesis)"
      subtitle="Computes the unique fixed ground pivots O₂ (circumcentre of A₁A₂A₃) and O₄ (circumcentre of B₁B₂B₃)."
      equations={['O_2 = \\text{Circumcentre}(A_1, A_2, A_3), \\qquad O_4 = \\text{Circumcentre}(B_1, B_2, B_3)']}
      warnings={syn.warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'three-position-guidance.csv',
          ['O2_x', 'O2_y', 'O4_x', 'O4_y', 'L1', 'L2', 'L3', 'L4'],
          [[syn.O2?.x.toFixed(2) ?? 'INF', syn.O2?.y.toFixed(2) ?? 'INF', syn.O4?.x.toFixed(2) ?? 'INF', syn.O4?.y.toFixed(2) ?? 'INF', syn.L1.toFixed(2), syn.L2.toFixed(2), syn.L3, syn.L4.toFixed(2)]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2 text-xs">
          <div className="rounded bg-slate-100 p-2 font-mono text-[11px] dark:bg-slate-800">Pose 1 Fixed: (20, 40) mm @ 10°</div>
          {[
            { label: 'Pose 2 X₂ (mm)', val: p2x, set: setP2x, min: 30, max: 100 },
            { label: 'Pose 2 Y₂ (mm)', val: p2y, set: setP2y, min: 40, max: 120 },
            { label: 'Pose 2 Angle (°)', val: p2a, set: setP2a, min: 15, max: 70 },
            { label: 'Pose 3 X₃ (mm)', val: p3x, set: setP3x, min: 70, max: 145 },
            { label: 'Pose 3 Y₃ (mm)', val: p3y, set: setP3y, min: 35, max: 110 },
            { label: 'Pose 3 Angle (°)', val: p3a, set: setP3a, min: 40, max: 110 },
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
        <svg viewBox="0 0 460 270" className="w-full max-w-xl" role="img" aria-label="Three position circumcentre synthesis">
          {syn.O2 && syn.O4 && (
            <>
              <circle cx={toSvg(syn.O2).x} cy={toSvg(syn.O2).y} r={syn.L2 * sc} className="fill-none stroke-brand-300 dark:stroke-brand-800" strokeDasharray="4 4" />
              <circle cx={toSvg(syn.O4).x} cy={toSvg(syn.O4).y} r={syn.L4 * sc} className="fill-none stroke-amber-300 dark:stroke-amber-800" strokeDasharray="4 4" />
              <circle cx={toSvg(syn.O2).x} cy={toSvg(syn.O2).y} r="5.5" className="fill-slate-900 dark:fill-white" />
              <circle cx={toSvg(syn.O4).x} cy={toSvg(syn.O4).y} r="5.5" className="fill-slate-900 dark:fill-white" />
              <text x={toSvg(syn.O2).x + 6} y={toSvg(syn.O2).y + 12} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">O₂</text>
              <text x={toSvg(syn.O4).x + 6} y={toSvg(syn.O4).y + 12} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">O₄</text>
            </>
          )}
          {[0, 1, 2].map((i) => {
            const pA = toSvg(syn.A[i]);
            const pB = toSvg(syn.B[i]);
            const cls = i === 0 ? 'stroke-brand-600' : i === 1 ? 'stroke-emerald-600' : 'stroke-amber-500';
            return (
              <g key={i}>
                <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} className={cls} strokeWidth="5" strokeLinecap="round" />
                <text x={pA.x - 14} y={pA.y} className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">P{i + 1}</text>
              </g>
            );
          })}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Ground L₁</div>
            <div className="font-mono font-bold">{syn.valid ? `${syn.L1.toFixed(1)} mm` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Crank L₂</div>
            <div className="font-mono font-bold text-brand-600">{syn.valid ? `${syn.L2.toFixed(1)} mm` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Coupler L₃</div>
            <div className="font-mono font-bold">{syn.L3.toFixed(1)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Rocker L₄</div>
            <div className="font-mono font-bold text-amber-600">{syn.valid ? `${syn.L4.toFixed(1)} mm` : 'N/A'}</div>
          </div>
        </div>
      }
    />
  );
};
