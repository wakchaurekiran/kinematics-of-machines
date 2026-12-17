import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveFreudenstein3Point } from '../../solvers/unit3Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const FreudensteinSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [th2_1, setTh2_1] = useState(40);
  const [th2_2, setTh2_2] = useState(85);
  const [th2_3, setTh2_3] = useState(130);
  const [th4_1, setTh4_1] = useState(65);
  const [th4_2, setTh4_2] = useState(92);
  const [th4_3, setTh4_3] = useState(125);
  const [L1, setL1] = useState(100);

  const res = useMemo(
    () =>
      solveFreudenstein3Point({
        theta2Deg: [th2_1, th2_2, th2_3],
        theta4Deg: [th4_1, th4_2, th4_3],
        groundLengthL1: L1,
      }),
    [th2_1, th2_2, th2_3, th4_1, th4_2, th4_3, L1]
  );

  const reset = () => {
    setTh2_1(40);
    setTh2_2(85);
    setTh2_3(130);
    setTh4_1(65);
    setTh4_2(92);
    setTh4_3(125);
    setL1(100);
  };

  return (
    <SimulationShell
      id="u3-freudenstein"
      title="Sim 3.5: Freudenstein Equation Function-Generation Calculator"
      subtitle="Solve K₁, K₂, K₃ and dimensional link lengths L₂, L₃, L₄ analytically from three precision angle pairs (θ₂ᵢ, θ₄ᵢ)."
      equations={[
        'K_1\\cos\\theta_4 - K_2\\cos\\theta_2 + K_3 = \\cos(\\theta_2 - \\theta_4)',
        'K_1 = \\frac{L_1}{L_2}, \\quad K_2 = \\frac{L_1}{L_4}, \\quad K_3 = \\frac{L_1^2 + L_2^2 - L_3^2 + L_4^2}{2 L_2 L_4}',
      ]}
      warnings={res.warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'freudenstein-synthesis.csv',
          ['K1', 'K2', 'K3', 'L1_mm', 'L2_mm', 'L3_mm', 'L4_mm'],
          [[res.K1.toFixed(5), res.K2.toFixed(5), res.K3.toFixed(5), res.L1, res.L2.toFixed(2), res.L3.toFixed(2), res.L4.toFixed(2)]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          <div className="grid grid-cols-2 gap-2">
            {[
              { lbl: 'θ₂₁ (°)', val: th2_1, set: setTh2_1 },
              { lbl: 'θ₄₁ (°)', val: th4_1, set: setTh4_1 },
              { lbl: 'θ₂₂ (°)', val: th2_2, set: setTh2_2 },
              { lbl: 'θ₄₂ (°)', val: th4_2, set: setTh4_2 },
              { lbl: 'θ₂₃ (°)', val: th2_3, set: setTh2_3 },
              { lbl: 'θ₄₃ (°)', val: th4_3, set: setTh4_3 },
            ].map((item) => (
              <label key={item.lbl} className="block">
                <span className="text-[11px] text-slate-500">{item.lbl}</span>
                <input
                  type="number"
                  value={item.val}
                  onChange={(e) => item.set(Number(e.target.value) || 0)}
                  className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
                />
              </label>
            ))}
          </div>
          <label className="block">
            <div className="flex justify-between">
              <span>Chosen Ground Length L₁ (mm)</span>
              <span className="font-mono font-bold">{L1}</span>
            </div>
            <input type="range" min={50} max={250} value={L1} onChange={(e) => setL1(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 430 220" className="w-full max-w-xl" role="img" aria-label="Freudenstein bar lengths summary">
          <rect x="20" y="20" width="390" height="180" rx="10" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" />
          <text x="215" y="48" textAnchor="middle" className="fill-slate-500 text-xs font-bold uppercase">
            Synthesized Four-Bar Dimensions
          </text>
          {[
            { name: 'Ground L₁', val: res.L1, y: 78, cls: 'fill-slate-600' },
            { name: 'Input L₂', val: res.L2, y: 112, cls: 'fill-brand-600' },
            { name: 'Coupler L₃', val: res.L3, y: 146, cls: 'fill-emerald-600' },
            { name: 'Output L₄', val: res.L4, y: 180, cls: 'fill-amber-500' },
          ].map((b) => (
            <g key={b.name}>
              <text x="35" y={b.y} className="fill-slate-700 text-xs font-bold dark:fill-slate-300">{b.name}</text>
              <rect x="125" y={b.y - 12} width={Math.min(230, Math.max(8, (b.val / Math.max(res.L1, res.L2, res.L3, res.L4, 1)) * 210))} height="16" rx="4" className={b.cls} />
              <text x="368" y={b.y} textAnchor="end" className="fill-slate-800 font-mono text-xs font-bold dark:fill-slate-200">
                {b.val.toFixed(1)} mm
              </text>
            </g>
          ))}
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">K₁ = L₁/L₂</div>
            <div className="font-mono font-bold">{res.K1.toFixed(4)}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">K₂ = L₁/L₄</div>
            <div className="font-mono font-bold">{res.K2.toFixed(4)}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">K₃ Constant</div>
            <div className="font-mono font-bold text-brand-600">{res.K3.toFixed(4)}</div>
          </div>
        </div>
      }
    />
  );
};
