import React, { useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const KennedyTheoremSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  // I12 at (100,150), I13 at (340,150), test candidate point I23 shifted off line by offsetY
  const [xPos, setXPos] = useState(210);
  const [offsetY, setOffsetY] = useState(0);

  const p12 = { x: 100, y: 150 };
  const p13 = { x: 340, y: 150 };
  const pTest = { x: xPos, y: 150 - offsetY };

  // Orthogonal direction vectors from p12->pTest and p13->pTest
  const dir2 = { dx: -(pTest.y - p12.y), dy: pTest.x - p12.x };
  const len2 = Math.hypot(dir2.dx, dir2.dy) || 1;
  const u2 = { x: (dir2.dx / len2) * 38, y: (dir2.dy / len2) * 38 };

  const dir3 = { dx: -(pTest.y - p13.y), dy: pTest.x - p13.x };
  const len3 = Math.hypot(dir3.dx, dir3.dy) || 1;
  const u3 = { x: (dir3.dx / len3) * 38, y: (dir3.dy / len3) * 38 };

  const isCollinear = Math.abs(offsetY) <= 1;
  const warnings = isCollinear
    ? []
    : [`Contradiction! Point P sits ${Math.abs(offsetY)} px off line I₁₂–I₁₃, so velocity perpendicular to I₁₂P (on Body 2) CANNOT align with velocity perpendicular to I₁₃P (on Body 3).`];

  return (
    <SimulationShell
      id="u2-kennedy-theorem"
      title="Sim 2.5: Aronhold–Kennedy Theorem of Three Centres"
      subtitle="Interactive geometric proof-by-contradiction showing I₁₂, I₁₃, and I₂₃ MUST lie on one straight line."
      equations={['\\vec{V}_{P_2} \\perp \\overline{I_{12}P}, \\quad \\vec{V}_{P_3} \\perp \\overline{I_{13}P} \\implies \\vec{V}_{P_2} \\parallel \\vec{V}_{P_3} \\iff I_{12}, I_{13}, I_{23} \\text{ collinear}']}
      warnings={warnings}
      onReset={() => {
        setXPos(210);
        setOffsetY(0);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <div className="flex justify-between">
              <span>Horizontal Position of Test Pin P</span>
              <span className="font-mono font-bold">{xPos} px</span>
            </div>
            <input type="range" min={130} max={310} value={xPos} onChange={(e) => setXPos(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Vertical Offset Δy Off Collinear Line</span>
              <span className="font-mono font-bold">{offsetY} px</span>
            </div>
            <input type="range" min={-55} max={55} value={offsetY} onChange={(e) => setOffsetY(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-2.5 text-[11px] text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
            <strong>Proof Test:</strong> Drag Δy away from 0 px and watch the Body 2 (blue) and Body 3 (emerald) velocity
            arrows diverge—proving relative velocity cannot vanish unless Δy = 0!
          </div>
        </div>
      }
      visualization={
        <svg viewBox="0 0 440 240" className="w-full max-w-xl" role="img" aria-label="Kennedy theorem three-centre collinearity proof">
          {/* Collinear axis */}
          <line x1="60" y1="150" x2="380" y2="150" className="stroke-slate-400" strokeDasharray="5 4" strokeWidth="1.5" />
          {/* Rays */}
          <line x1={p12.x} y1={p12.y} x2={pTest.x} y2={pTest.y} className="stroke-brand-600" strokeWidth="2.5" />
          <line x1={p13.x} y1={p13.y} x2={pTest.x} y2={pTest.y} className="stroke-emerald-600" strokeWidth="2.5" />

          {/* Velocity arrows at test point */}
          <line x1={pTest.x} y1={pTest.y} x2={pTest.x + u2.x} y2={pTest.y + u2.y} className="stroke-brand-600" strokeWidth="3" />
          <line x1={pTest.x} y1={pTest.y} x2={pTest.x + u3.x} y2={pTest.y + u3.y} className="stroke-emerald-600" strokeWidth="3" />

          <circle cx={p12.x} cy={p12.y} r="6" className="fill-brand-600 stroke-white" strokeWidth="2" />
          <circle cx={p13.x} cy={p13.y} r="6" className="fill-emerald-600 stroke-white" strokeWidth="2" />
          <circle cx={pTest.x} cy={pTest.y} r="6" className={isCollinear ? 'fill-amber-500 stroke-white' : 'fill-rose-600 stroke-white'} strokeWidth="2" />

          <text x={p12.x - 10} y={p12.y + 20} className="fill-brand-700 text-xs font-bold dark:fill-brand-300">I₁₂</text>
          <text x={p13.x - 8} y={p13.y + 20} className="fill-emerald-700 text-xs font-bold dark:fill-emerald-300">I₁₃</text>
          <text x={pTest.x + 10} y={pTest.y - 6} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">
            {isCollinear ? 'I₂₃ (Valid Collinear Centre)' : 'Candidate P (Invalid)'}
          </text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Collinearity Status</div>
            <div className={`font-bold ${isCollinear ? 'text-emerald-600' : 'text-rose-600'}`}>
              {isCollinear ? 'Verified Collinear (Valid I₂₃)' : 'Non-Collinear Contradiction'}
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Perpendicular Distance Δy</div>
            <div className="font-mono font-bold">{offsetY} px</div>
          </div>
        </div>
      }
    />
  );
};
