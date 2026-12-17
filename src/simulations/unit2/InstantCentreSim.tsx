import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveFourBarInstantCentres } from '../../solvers/unit2Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const InstantCentreSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [L1, setL1] = useState(140);
  const [L2, setL2] = useState(55);
  const [L3, setL3] = useState(125);
  const [L4, setL4] = useState(95);
  const [theta2, setTheta2] = useState(65);
  const [omega2, setOmega2] = useState(10);

  const icr = useMemo(
    () => solveFourBarInstantCentres({ L1, L2, L3, L4, theta2Deg: theta2, omega2 }),
    [L1, L2, L3, L4, theta2, omega2]
  );

  const reset = () => {
    setL1(140);
    setL2(55);
    setL3(125);
    setL4(95);
    setTheta2(65);
    setOmega2(10);
  };

  // Auto-centered SVG scaling for potentially distant I13 / I24
  const sc = 0.78;
  const ox = 165;
  const oy = 185;
  const toSvg = (p: { x: number; y: number }) => ({ x: ox + p.x * sc, y: oy - p.y * sc });

  const p12 = toSvg(icr.I12);
  const p23 = toSvg(icr.I23);
  const p34 = toSvg(icr.I34);
  const p14 = toSvg(icr.I14);
  const p13 = icr.I13 ? toSvg(icr.I13) : null;
  const p24 = icr.I24 ? toSvg(icr.I24) : null;

  return (
    <SimulationShell
      id="u2-icr-locator"
      title="Sim 2.4: Instantaneous Centre Locator (N = 6 Centres of a Four-Bar)"
      subtitle="Locate all primary pin centres (I₁₂, I₂₃, I₃₄, I₁₄) and secondary Kennedy intersections (I₁₃, I₂₄) to solve ω₄."
      equations={[
        'N = \\frac{n(n - 1)}{2} = 6, \\qquad \\omega_4 = \\omega_2\\left(\\frac{I_{12} I_{24}}{I_{14} I_{24}}\\right)',
      ]}
      warnings={icr.warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'fourbar-instant-centres.csv',
          ['Centre', 'X_mm', 'Y_mm'],
          [
            ['I12', icr.I12.x.toFixed(2), icr.I12.y.toFixed(2)],
            ['I23', icr.I23.x.toFixed(2), icr.I23.y.toFixed(2)],
            ['I34', icr.I34.x.toFixed(2), icr.I34.y.toFixed(2)],
            ['I14', icr.I14.x.toFixed(2), icr.I14.y.toFixed(2)],
            ['I13', icr.I13 ? icr.I13.x.toFixed(2) : 'INF', icr.I13 ? icr.I13.y.toFixed(2) : 'INF'],
            ['I24', icr.I24 ? icr.I24.x.toFixed(2) : 'INF', icr.I24 ? icr.I24.y.toFixed(2) : 'INF'],
          ]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          {[
            { label: 'Ground L₁ (mm)', val: L1, set: setL1, min: 60, max: 200 },
            { label: 'Crank L₂ (mm)', val: L2, set: setL2, min: 25, max: 110 },
            { label: 'Coupler L₃ (mm)', val: L3, set: setL3, min: 50, max: 200 },
            { label: 'Follower L₄ (mm)', val: L4, set: setL4, min: 50, max: 200 },
            { label: 'Crank Angle θ₂ (°)', val: theta2, set: setTheta2, min: 0, max: 359 },
            { label: 'Input ω₂ (rad/s)', val: omega2, set: setOmega2, min: 1, max: 20 },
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
        <svg viewBox="0 0 460 280" className="w-full max-w-xl" role="img" aria-label="Instantaneous centres ray diagram">
          {icr.valid && (
            <>
              {/* Dashed Kennedy rays */}
              {p13 && (
                <>
                  <line x1={p12.x} y1={p12.y} x2={p13.x} y2={p13.y} className="stroke-slate-400" strokeDasharray="3 3" strokeWidth="1.2" />
                  <line x1={p14.x} y1={p14.y} x2={p13.x} y2={p13.y} className="stroke-slate-400" strokeDasharray="3 3" strokeWidth="1.2" />
                </>
              )}
              {p24 && (
                <>
                  <line x1={p12.x} y1={p12.y} x2={p24.x} y2={p24.y} className="stroke-amber-400/70" strokeDasharray="3 3" strokeWidth="1.2" />
                  <line x1={p23.x} y1={p23.y} x2={p24.x} y2={p24.y} className="stroke-amber-400/70" strokeDasharray="3 3" strokeWidth="1.2" />
                </>
              )}

              {/* Mechanism links */}
              <line x1={p12.x} y1={p12.y} x2={p23.x} y2={p23.y} className="stroke-brand-600" strokeWidth="4.5" />
              <line x1={p23.x} y1={p23.y} x2={p34.x} y2={p34.y} className="stroke-emerald-600" strokeWidth="4.5" />
              <line x1={p14.x} y1={p14.y} x2={p34.x} y2={p34.y} className="stroke-amber-500" strokeWidth="4.5" />

              {/* Primary pins */}
              {[
                { p: p12, lbl: 'I₁₂' },
                { p: p23, lbl: 'I₂₃' },
                { p: p34, lbl: 'I₃₄' },
                { p: p14, lbl: 'I₁₄' },
              ].map((item) => (
                <g key={item.lbl}>
                  <circle cx={item.p.x} cy={item.p.y} r="4.5" className="fill-white stroke-slate-900" strokeWidth="2" />
                  <text x={item.p.x + 6} y={item.p.y + 12} className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">{item.lbl}</text>
                </g>
              ))}

              {/* Secondary ICRs */}
              {p13 && (
                <g>
                  <circle cx={p13.x} cy={p13.y} r="5" className="fill-rose-600 stroke-white" strokeWidth="1.5" />
                  <text x={p13.x + 6} y={p13.y - 4} className="fill-rose-600 text-xs font-bold">I₁₃</text>
                </g>
              )}
              {p24 && (
                <g>
                  <circle cx={p24.x} cy={p24.y} r="5" className="fill-indigo-600 stroke-white" strokeWidth="1.5" />
                  <text x={p24.x + 6} y={p24.y - 4} className="fill-indigo-600 text-xs font-bold">I₂₄</text>
                </g>
              )}
            </>
          )}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">I₁₃ (Coupler ICR)</div>
            <div className="font-mono font-bold text-rose-600">
              {icr.I13 ? `(${icr.I13.x.toFixed(1)}, ${icr.I13.y.toFixed(1)}) mm` : '∞ (Parallel)'}
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">I₂₄ (Transfer Centre)</div>
            <div className="font-mono font-bold text-indigo-600">
              {icr.I24 ? `(${icr.I24.x.toFixed(1)}, ${icr.I24.y.toFixed(1)}) mm` : '∞ (Parallel)'}
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">ω₄ via ICR Ratio</div>
            <div className="font-mono font-bold text-brand-600">
              {icr.omega4FromIcr !== null ? `${icr.omega4FromIcr.toFixed(3)} rad/s` : 'N/A'}
            </div>
          </div>
        </div>
      }
    />
  );
};
