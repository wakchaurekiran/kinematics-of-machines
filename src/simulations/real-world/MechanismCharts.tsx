import React from 'react';
import { Download } from 'lucide-react';
import { downloadCsv } from '../../utils/csvExport';

export interface ChartSeries {
  name: string;
  color: string;
  points: { x: number; y: number }[];
  dashed?: boolean;
}

export interface MechanismChartSpec {
  id: string;
  title: string;
  xLabel: string;
  yLabel: string;
  cursorX: number;
  series: ChartSeries[];
}

interface ChartsProps {
  charts: MechanismChartSpec[];
  csvFilename: string;
  csvHeaders: string[];
  csvRows: (string | number)[][];
}

const SingleSvgPlot: React.FC<{ spec: MechanismChartSpec }> = ({ spec }) => {
  const allPts = spec.series.flatMap((s) => s.points);
  if (allPts.length < 2) {
    return (
      <div className="rounded-lg border border-slate-200 p-4 text-xs text-slate-500 dark:border-slate-800">
        No valid sweep points to plot for {spec.title}.
      </div>
    );
  }
  const minX = Math.min(...allPts.map((p) => p.x));
  const maxX = Math.max(...allPts.map((p) => p.x));
  let minY = Math.min(...allPts.map((p) => p.y));
  let maxY = Math.max(...allPts.map((p) => p.y));
  if (Math.abs(maxY - minY) < 1e-4) {
    minY -= 1;
    maxY += 1;
  }
  const spanX = Math.max(maxX - minX, 1e-5);
  const spanY = Math.max(maxY - minY, 1e-5);

  const sx = (x: number) => 46 + ((x - minX) / spanX) * 260;
  const sy = (y: number) => 145 - ((y - minY) / spanY) * 115;

  const cursorPx = sx(Math.max(minX, Math.min(maxX, spec.cursorX)));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-slate-900 dark:text-white">{spec.title}</span>
        <div className="flex flex-wrap gap-2 text-[10px]">
          {spec.series.map((s) => (
            <span key={s.name} className="inline-flex items-center gap-1 font-semibold">
              <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
              {s.name}
            </span>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 330 175" className="w-full" role="img" aria-label={spec.title}>
        {/* Zero Y horizontal line if inside range */}
        {minY < 0 && maxY > 0 && (
          <line x1="46" y1={sy(0)} x2="306" y2={sy(0)} stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
        )}
        <line x1="46" y1="145" x2="306" y2="145" stroke="#64748b" strokeWidth="1.2" />
        <line x1="46" y1="30" x2="46" y2="145" stroke="#64748b" strokeWidth="1.2" />

        {spec.series.map((s) => (
          <polyline
            key={s.name}
            fill="none"
            stroke={s.color}
            strokeWidth="2.2"
            strokeDasharray={s.dashed ? '4 3' : undefined}
            points={s.points.map((pt) => `${sx(pt.x).toFixed(1)},${sy(pt.y).toFixed(1)}`).join(' ')}
          />
        ))}

        {/* Current simulation cursor line + markers */}
        <line x1={cursorPx} y1="30" x2={cursorPx} y2="145" stroke="#dc2626" strokeDasharray="3 2" strokeWidth="1.4" />
        {spec.series.map((s) => {
          const nearest = s.points.reduce(
            (best, cur) => (Math.abs(cur.x - spec.cursorX) < Math.abs(best.x - spec.cursorX) ? cur : best),
            s.points[0]
          );
          return (
            <circle
              key={`dot-${s.name}`}
              cx={sx(nearest.x)}
              cy={sy(nearest.y)}
              r="3.8"
              fill={s.color}
              stroke="#ffffff"
              strokeWidth="1.3"
            />
          );
        })}

        <text x="6" y="34" className="fill-slate-500 text-[9px]">{maxY.toFixed(1)}</text>
        <text x="6" y="147" className="fill-slate-500 text-[9px]">{minY.toFixed(1)}</text>
        <text x="46" y="160" className="fill-slate-500 text-[9px]">{minX.toFixed(0)}</text>
        <text x="292" y="160" className="fill-slate-500 text-[9px]">{maxX.toFixed(0)}</text>
        <text x="176" y="169" textAnchor="middle" className="fill-slate-600 text-[9px] font-semibold dark:fill-slate-400">
          {spec.xLabel}
        </text>
        <text x="48" y="20" className="fill-slate-600 text-[9px] font-semibold dark:fill-slate-400">
          {spec.yLabel}
        </text>
      </svg>
    </div>
  );
};

export const MechanismCharts: React.FC<ChartsProps> = ({ charts, csvFilename, csvHeaders, csvRows }) => {
  return (
    <section className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Synchronized Kinematic Engineering Plots
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Red vertical hairline tracks current simulation state in real time across every curve.
          </p>
        </div>
        <button
          type="button"
          onClick={() => downloadCsv(csvFilename, csvHeaders, csvRows)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
        >
          <Download className="h-3.5 w-3.5" /> Export CSV Data
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {charts.map((c) => (
          <SingleSvgPlot key={c.id} spec={c} />
        ))}
      </div>
    </section>
  );
};
