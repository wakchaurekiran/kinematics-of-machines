import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { synthesizeQuickReturnFromRatio } from '../../solvers/unit3Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const QuickReturnDesignerSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [timeRatio, setTimeRatio] = useState(2.0);
  const [strokeMm, setStrokeMm] = useState(320);
  const [centreDistMm, setCentreDistMm] = useState(280);

  const syn = useMemo(
    () => synthesizeQuickReturnFromRatio({ timeRatio, strokeMm, centreDistMm }),
    [timeRatio, strokeMm, centreDistMm]
  );

  const reset = () => {
    setTimeRatio(2.0);
    setStrokeMm(320);
    setCentreDistMm(280);
  };

  return (
    <SimulationShell
      id="u3-quickreturn-designer"
      title="Sim 3.7: Quick-Return Shaper Dimensional Designer"
      subtitle="Specify target Time Ratio Q, ram stroke S, and housing centre distance AC to synthesize crank r and slotted lever AP."
      equations={[
        '\\beta = \\frac{360^\\circ}{Q + 1}, \\qquad r = AC \\cos\\!\\left(\\frac{\\beta}{2}\\right), \\qquad AP = \\frac{S \\cdot AC}{2 r}',
      ]}
      warnings={syn.warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'quick-return-synthesis.csv',
          ['TimeRatio_Q', 'CuttingSweep_deg', 'ReturnSweep_deg', 'AC_mm', 'Crank_r_mm', 'Lever_AP_mm', 'Stroke_mm'],
          [[timeRatio, syn.alphaDeg.toFixed(2), syn.betaDeg.toFixed(2), centreDistMm, syn.crankRadiusR.toFixed(2), syn.leverLengthAP.toFixed(2), strokeMm]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          {[
            { label: 'Target Time Ratio (Q = α/β)', val: timeRatio, set: setTimeRatio, min: 1.2, max: 3.2, step: 0.1 },
            { label: 'Required Ram Stroke S (mm)', val: strokeMm, set: setStrokeMm, min: 150, max: 600, step: 10 },
            { label: 'Fixed Centre Distance AC (mm)', val: centreDistMm, set: setCentreDistMm, min: 150, max: 450, step: 10 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <span className="font-mono font-bold">{c.val}</span>
              </div>
              <input type="range" min={c.min} max={c.max} step={c.step} value={c.val} onChange={(e) => c.set(Number(e.target.value))} className="w-full accent-brand-600" />
            </label>
          ))}
        </div>
      }
      visualization={
        <svg viewBox="0 0 430 225" className="w-full max-w-xl" role="img" aria-label="Quick-return synthesis extreme geometry">
          <circle cx="215" cy="95" r={Math.min(72, Math.max(15, (syn.crankRadiusR / centreDistMm) * 85))} className="fill-brand-500/10 stroke-brand-600" strokeWidth="2" />
          <line x1="215" y1="195" x2="130" y2="35" className="stroke-emerald-600" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="215" y1="195" x2="300" y2="35" className="stroke-amber-500" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="130" y1="35" x2="300" y2="35" className="stroke-rose-500" strokeDasharray="4 3" strokeWidth="2" />
          <circle cx="215" cy="195" r="5" className="fill-slate-900 dark:fill-white" />
          <circle cx="215" cy="95" r="5" className="fill-slate-900 dark:fill-white" />
          <text x="215" y="25" textAnchor="middle" className="fill-rose-600 text-xs font-bold">Stroke S = {strokeMm} mm</text>
          <text x="225" y="198" className="fill-slate-700 text-xs font-bold dark:fill-slate-300">A</text>
          <text x="225" y="99" className="fill-slate-700 text-xs font-bold dark:fill-slate-300">C</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Crank r (CB)</div>
            <div className="font-mono font-bold text-brand-600">{syn.crankRadiusR.toFixed(2)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Lever AP</div>
            <div className="font-mono font-bold text-emerald-600">{syn.leverLengthAP.toFixed(2)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Cutting Sweep α</div>
            <div className="font-mono font-bold">{syn.alphaDeg.toFixed(1)}°</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Return Sweep β</div>
            <div className="font-mono font-bold">{syn.betaDeg.toFixed(1)}°</div>
          </div>
        </div>
      }
    />
  );
};
