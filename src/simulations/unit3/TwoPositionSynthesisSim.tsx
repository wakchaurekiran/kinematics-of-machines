import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveTwoPositionBodyGuidance } from '../../solvers/unit3Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const TwoPositionSynthesisSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [x1, setX1] = useState(40);
  const [y1, setY1] = useState(45);
  const [ang1, setAng1] = useState(15);
  const [x2, setX2] = useState(95);
  const [y2, setY2] = useState(80);
  const [ang2, setAng2] = useState(65);
  const [pivA, setPivA] = useState(1.2);
  const [pivB, setPivB] = useState(-1.1);

  const syn = useMemo(
    () =>
      solveTwoPositionBodyGuidance({
        pose1: { x: x1, y: y1, angleDeg: ang1 },
        pose2: { x: x2, y: y2, angleDeg: ang2 },
        couplerLen: 70,
        pivotScaleA: pivA,
        pivotScaleB: pivB,
      }),
    [x1, y1, ang1, x2, y2, ang2, pivA, pivB]
  );

  const reset = () => {
    setX1(40);
    setY1(45);
    setAng1(15);
    setX2(95);
    setY2(80);
    setAng2(65);
    setPivA(1.2);
    setPivB(-1.1);
  };

  const sc = 1.15;
  const ox = 140;
  const oy = 210;
  const toSvg = (p: { x: number; y: number }) => ({ x: ox + p.x * sc, y: oy - p.y * sc });

  return (
    <SimulationShell
      id="u3-two-position"
      title="Sim 3.3: Two-Position Rigid-Body Guidance (Perpendicular Bisector Synthesis)"
      subtitle="Specify initial & final coupler poses (A₁B₁ → A₂B₂); choose pivots O₂ & O₄ along the A and B perpendicular bisectors."
      equations={['O_2 \\in \\text{Bisector}(A_1 A_2), \\qquad O_4 \\in \\text{Bisector}(B_1 B_2)']}
      warnings={syn.warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'two-position-synthesis.csv',
          ['O2_x', 'O2_y', 'O4_x', 'O4_y', 'L1_mm', 'L2_mm', 'L3_mm', 'L4_mm'],
          [[syn.O2.x.toFixed(2), syn.O2.y.toFixed(2), syn.O4.x.toFixed(2), syn.O4.y.toFixed(2), syn.L1.toFixed(2), syn.L2.toFixed(2), syn.L3.toFixed(2), syn.L4.toFixed(2)]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2 text-xs">
          {[
            { label: 'Pose 1 X₁ (mm)', val: x1, set: setX1, min: -20, max: 120 },
            { label: 'Pose 1 Y₁ (mm)', val: y1, set: setY1, min: 10, max: 120 },
            { label: 'Pose 1 Angle (°)', val: ang1, set: setAng1, min: -45, max: 90 },
            { label: 'Pose 2 X₂ (mm)', val: x2, set: setX2, min: 10, max: 160 },
            { label: 'Pose 2 Angle (°)', val: ang2, set: setAng2, min: -30, max: 120 },
            { label: 'Pivot O₂ Offset Along Bisector', val: pivA, set: setPivA, min: -2.5, max: 2.5, step: 0.1 },
            { label: 'Pivot O₄ Offset Along Bisector', val: pivB, set: setPivB, min: -2.5, max: 2.5, step: 0.1 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <span className="font-mono font-bold">{c.val}</span>
              </div>
              <input type="range" min={c.min} max={c.max} step={c.step ?? 1} value={c.val} onChange={(e) => c.set(Number(e.target.value))} className="w-full accent-brand-600" />
            </label>
          ))}
        </div>
      }
      visualization={
        <svg viewBox="0 0 460 270" className="w-full max-w-xl" role="img" aria-label="Two position body guidance construction">
          {/* Chord lines A1A2 and B1B2 */}
          <line x1={toSvg(syn.A1).x} y1={toSvg(syn.A1).y} x2={toSvg(syn.A2).x} y2={toSvg(syn.A2).y} className="stroke-slate-300" strokeDasharray="3 3" />
          <line x1={toSvg(syn.B1).x} y1={toSvg(syn.B1).y} x2={toSvg(syn.B2).x} y2={toSvg(syn.B2).y} className="stroke-slate-300" strokeDasharray="3 3" />

          {/* Synthesized Cranks & Rockers in Pose 1 and Pose 2 */}
          <line x1={toSvg(syn.O2).x} y1={toSvg(syn.O2).y} x2={toSvg(syn.A1).x} y2={toSvg(syn.A1).y} className="stroke-brand-500/70" strokeWidth="2.5" />
          <line x1={toSvg(syn.O4).x} y1={toSvg(syn.O4).y} x2={toSvg(syn.B1).x} y2={toSvg(syn.B1).y} className="stroke-brand-500/70" strokeWidth="2.5" />
          <line x1={toSvg(syn.O2).x} y1={toSvg(syn.O2).y} x2={toSvg(syn.A2).x} y2={toSvg(syn.A2).y} className="stroke-amber-500/70" strokeWidth="2.5" />
          <line x1={toSvg(syn.O4).x} y1={toSvg(syn.O4).y} x2={toSvg(syn.B2).x} y2={toSvg(syn.B2).y} className="stroke-amber-500/70" strokeWidth="2.5" />

          {/* Pose 1 Coupler & Pose 2 Coupler */}
          <line x1={toSvg(syn.A1).x} y1={toSvg(syn.A1).y} x2={toSvg(syn.B1).x} y2={toSvg(syn.B1).y} className="stroke-brand-700" strokeWidth="5.5" strokeLinecap="round" />
          <line x1={toSvg(syn.A2).x} y1={toSvg(syn.A2).y} x2={toSvg(syn.B2).x} y2={toSvg(syn.B2).y} className="stroke-amber-600" strokeWidth="5.5" strokeLinecap="round" />

          <circle cx={toSvg(syn.O2).x} cy={toSvg(syn.O2).y} r="5.5" className="fill-slate-900 dark:fill-white" />
          <circle cx={toSvg(syn.O4).x} cy={toSvg(syn.O4).y} r="5.5" className="fill-slate-900 dark:fill-white" />
          <text x={toSvg(syn.O2).x + 6} y={toSvg(syn.O2).y + 12} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">O₂</text>
          <text x={toSvg(syn.O4).x + 6} y={toSvg(syn.O4).y + 12} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">O₄</text>
          {syn.poleP12 && (
            <>
              <circle cx={toSvg(syn.poleP12).x} cy={toSvg(syn.poleP12).y} r="4" className="fill-rose-600" />
              <text x={toSvg(syn.poleP12).x + 6} y={toSvg(syn.poleP12).y - 4} className="fill-rose-600 text-[11px] font-bold">P₁₂</text>
            </>
          )}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Ground L₁</div>
            <div className="font-mono font-bold">{syn.L1.toFixed(1)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Crank L₂</div>
            <div className="font-mono font-bold text-brand-600">{syn.L2.toFixed(1)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Coupler L₃</div>
            <div className="font-mono font-bold">{syn.L3.toFixed(1)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Rocker L₄</div>
            <div className="font-mono font-bold text-amber-600">{syn.L4.toFixed(1)} mm</div>
          </div>
        </div>
      }
    />
  );
};
