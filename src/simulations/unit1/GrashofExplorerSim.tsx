import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { classifyFourBarGrashof } from '../../solvers/mobility';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const GrashofExplorerSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [L1, setL1] = useState(110);
  const [L2, setL2] = useState(40);
  const [L3, setL3] = useState(95);
  const [L4, setL4] = useState(80);
  const [fixedIdx, setFixedIdx] = useState<0 | 1 | 2 | 3>(0);

  const res = useMemo(() => classifyFourBarGrashof([L1, L2, L3, L4], fixedIdx), [L1, L2, L3, L4, fixedIdx]);

  const reset = () => {
    setL1(110);
    setL2(40);
    setL3(95);
    setL4(80);
    setFixedIdx(0);
  };

  return (
    <SimulationShell
      id="u1-grashof-explorer"
      title="Sim 1.3: Grashof Criterion & Four-Bar Inversion Classifier"
      subtitle="Change link lengths and select which link is grounded (Inversions 1–4) to inspect Grashof Class I, II, or III."
      equations={[
        's + l < p + q \\; (\\text{Class I}), \\quad s + l > p + q \\; (\\text{Class II}), \\quad s + l = p + q \\; (\\text{Class III})',
      ]}
      warnings={res.warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'grashof-inversions.csv',
          ['L1', 'L2', 'L3', 'L4', 'FixedIndex', 's+l', 'p+q', 'Classification', 'InversionType'],
          [[L1, L2, L3, L4, fixedIdx, res.sPlusL, res.pPlusQ, res.classification, res.mechanismType]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          {[
            { label: 'Link 0 (L₁) mm', val: L1, set: setL1 },
            { label: 'Link 1 (L₂) mm', val: L2, set: setL2 },
            { label: 'Link 2 (L₃) mm', val: L3, set: setL3 },
            { label: 'Link 3 (L₄) mm', val: L4, set: setL4 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <input
                  type="number"
                  min={10}
                  max={300}
                  value={c.val}
                  onChange={(e) => c.set(Math.max(10, Number(e.target.value) || 10))}
                  className="w-16 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-right font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <input
                type="range"
                min={10}
                max={220}
                value={c.val}
                onChange={(e) => c.set(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </label>
          ))}

          <div>
            <div className="mb-1 font-semibold">Kinematic Inversion (Ground Link)</div>
            <div className="grid grid-cols-2 gap-1.5">
              {([0, 1, 2, 3] as const).map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFixedIdx(idx)}
                  className={`rounded-lg px-2 py-1.5 font-semibold ${
                    fixedIdx === idx
                      ? 'bg-brand-600 text-white'
                      : 'border border-slate-300 dark:border-slate-700'
                  }`}
                >
                  Fix Link {idx}
                </button>
              ))}
            </div>
          </div>
        </div>
      }
      visualization={
        <div className="w-full space-y-4">
          <svg viewBox="0 0 420 190" className="mx-auto w-full max-w-md" role="img" aria-label="Grashof inequality bar balance">
            <text x="20" y="34" className="fill-slate-700 text-xs font-bold dark:fill-slate-200">
              s + l = {res.sPlusL} mm
            </text>
            <rect
              x="20"
              y="44"
              width={Math.min(360, res.sPlusL * 1.1)}
              height="24"
              rx="5"
              className={res.isGrashof ? 'fill-emerald-600' : 'fill-rose-600'}
            />
            <text x="20" y="102" className="fill-slate-700 text-xs font-bold dark:fill-slate-200">
              p + q = {res.pPlusQ} mm
            </text>
            <rect x="20" y="112" width={Math.min(360, res.pPlusQ * 1.1)} height="24" rx="5" className="fill-brand-600" />
            <text x="210" y="168" textAnchor="middle" className="fill-slate-800 text-sm font-extrabold dark:fill-white">
              Result: {res.mechanismType}
            </text>
          </svg>
        </div>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Shortest (s)</div>
            <div className="font-mono font-bold">{res.s} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Longest (l)</div>
            <div className="font-mono font-bold">{res.l} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Grashof Class</div>
            <div className="font-bold">{res.classification}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Inversion Behavior</div>
            <div className="font-bold text-emerald-600">{res.mechanismType}</div>
          </div>
        </div>
      }
    />
  );
};
