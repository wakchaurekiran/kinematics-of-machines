import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { computeChebyshevNodes } from '../../solvers/unit3Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const ChebyshevSpacingSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [xMin, setXMin] = useState(0);
  const [xMax, setXMax] = useState(10);
  const [nPts, setNPts] = useState(3);

  const res = useMemo(() => computeChebyshevNodes(xMin, xMax, nPts), [xMin, xMax, nPts]);

  const reset = () => {
    setXMin(0);
    setXMax(10);
    setNPts(3);
  };

  const cx = 215;
  const cy = 165;
  const R = 135;

  return (
    <SimulationShell
      id="u3-chebyshev-spacing"
      title="Sim 3.6: Chebyshev Precision-Point Spacing Simulator"
      subtitle="Graphical semicircle projection locating optimal precision points to minimize peak minimax structural error."
      equations={[
        'x_j = \\frac{x_{\\min} + x_{\\max}}{2} - \\frac{x_{\\max} - x_{\\min}}{2}\\cos\\!\\left(\\frac{(2j - 1)\\pi}{2n}\\right), \\quad j = 1\\dots n',
      ]}
      warnings={res.warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'chebyshev-precision-nodes.csv',
          ['Index_j', 'Chebyshev_x_j', 'Uniform_Node'],
          res.nodes.map((val, idx) => [idx + 1, val.toFixed(4), res.uniformNodes[idx].toFixed(4)])
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <span className="text-slate-600 dark:text-slate-400">Interval Start x_min</span>
            <input type="number" value={xMin} onChange={(e) => setXMin(Number(e.target.value) || 0)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-900" />
          </label>
          <label className="block">
            <span className="text-slate-600 dark:text-slate-400">Interval End x_max</span>
            <input type="number" value={xMax} onChange={(e) => setXMax(Number(e.target.value) || 1)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-900" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Precision Points (n)</span>
              <span className="font-mono font-bold">{nPts}</span>
            </div>
            <input type="range" min={2} max={6} value={nPts} onChange={(e) => setNPts(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 430 215" className="w-full max-w-xl" role="img" aria-label="Chebyshev semicircle graphical projection">
          {/* Semicircle of diameter 2R */}
          <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} className="fill-brand-500/10 stroke-brand-600" strokeWidth="2" />
          <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="2" />
          <text x={cx - R} y={cy + 18} textAnchor="middle" className="fill-slate-600 font-mono text-xs">{xMin}</text>
          <text x={cx + R} y={cy + 18} textAnchor="middle" className="fill-slate-600 font-mono text-xs">{xMax}</text>

          {res.valid &&
            res.nodes.map((node, j) => {
              const alpha = ((2 * (j + 1) - 1) * Math.PI) / (2 * nPts);
              const px = cx - R * Math.cos(alpha);
              const py = cy - R * Math.sin(alpha);
              return (
                <g key={j}>
                  <line x1={px} y1={py} x2={px} y2={cy} className="stroke-amber-500" strokeDasharray="3 2" strokeWidth="1.5" />
                  <circle cx={px} cy={py} r="4.5" className="fill-brand-600 stroke-white" strokeWidth="1.5" />
                  <circle cx={px} cy={cy} r="5" className="fill-rose-600 stroke-white" strokeWidth="1.5" />
                  <text x={px} y={cy + 34} textAnchor="middle" className="fill-rose-600 font-mono text-[11px] font-bold">
                    {node.toFixed(2)}
                  </text>
                </g>
              );
            })}
        </svg>
      }
      readout={
        <div className="text-xs">
          <div className="mb-1 font-bold text-slate-500">Chebyshev Precision Nodes x_j</div>
          <div className="flex flex-wrap gap-2 font-mono">
            {res.nodes.map((val, idx) => (
              <span key={idx} className="rounded bg-white px-2.5 py-1 font-bold text-brand-700 dark:bg-slate-900 dark:text-brand-300">
                x_{idx + 1} = {val.toFixed(4)}
              </span>
            ))}
          </div>
        </div>
      }
    />
  );
};
