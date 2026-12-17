import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveFourBarFullKinematics } from '../../solvers/unit2Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const AccelerationPolygonSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [L1, setL1] = useState(140);
  const [L2, setL2] = useState(55);
  const [L3, setL3] = useState(125);
  const [L4, setL4] = useState(95);
  const [theta2, setTheta2] = useState(55);
  const [omega2, setOmega2] = useState(10);
  const [alpha2, setAlpha2] = useState(20);

  const state = useMemo(
    () => solveFourBarFullKinematics({ L1, L2, L3, L4, theta2Deg: theta2, omega2, alpha2 }),
    [L1, L2, L3, L4, theta2, omega2, alpha2]
  );

  const reset = () => {
    setL1(140);
    setL2(55);
    setL3(125);
    setL4(95);
    setTheta2(55);
    setOmega2(10);
    setAlpha2(20);
  };

  // Scale acceleration polygon into 250..465 panel
  const pts = [state.aAn, state.aA, state.aB, { x: state.aA.x + state.aBAn.x, y: state.aA.y + state.aBAn.y }, state.aBn];
  const maxMag = Math.max(500, ...pts.map((p) => Math.hypot(p.x, p.y)));
  const asc = 88 / maxMag;
  const opx = 355;
  const opy = 140;
  const toAP = (v: { x: number; y: number }) => ({ x: opx + v.x * asc, y: opy - v.y * asc });

  const pO = { x: opx, y: opy };
  const pA_n = toAP(state.aAn);
  const pA = toAP(state.aA);
  const pBA_n = toAP({ x: state.aA.x + state.aBAn.x, y: state.aA.y + state.aBAn.y });
  const pB_n = toAP(state.aBn);
  const pB = toAP(state.aB);

  const sc = 0.9;
  const cx = 60;
  const cy = 155;
  const cfgPt = (p: { x: number; y: number }) => ({ x: cx + p.x * sc, y: cy - p.y * sc });

  return (
    <SimulationShell
      id="u2-accel-polygon"
      title="Sim 2.6: Four-Bar Radial & Tangential Acceleration Polygon"
      subtitle="Synchronized configuration linkage (left) & acceleration polygon o'–a'–b' separating centripetal (n) vs. tangential (t) vectors."
      equations={[
        '\\vec{a}_A^n + \\vec{a}_A^t + \\vec{a}_{B/A}^n + \\vec{a}_{B/A}^t = \\vec{a}_B^n + \\vec{a}_B^t',
        'a^n = \\omega^2 L \\;(\\text{parallel}), \\qquad a^t = \\alpha L \\;(\\perp\\text{ link})',
      ]}
      warnings={state.warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'fourbar-acceleration-polygon.csv',
          ['theta2_deg', 'aA_mms2', 'aBAn_mms2', 'aBAt_mms2', 'aB_mms2', 'alpha3', 'alpha4'],
          [[theta2, Math.hypot(state.aA.x, state.aA.y).toFixed(1), Math.hypot(state.aBAn.x, state.aBAn.y).toFixed(1), Math.hypot(state.aBAt.x, state.aBAt.y).toFixed(1), Math.hypot(state.aB.x, state.aB.y).toFixed(1), state.alpha3.toFixed(2), state.alpha4.toFixed(2)]]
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
            { label: 'Crank θ₂ (°)', val: theta2, set: setTheta2, min: 0, max: 359 },
            { label: 'Input ω₂ (rad/s)', val: omega2, set: setOmega2, min: 2, max: 20 },
            { label: 'Input α₂ (rad/s²)', val: alpha2, set: setAlpha2, min: -60, max: 60 },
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
        <svg viewBox="0 0 480 265" className="w-full max-w-2xl" role="img" aria-label="Acceleration polygon generator">
          <line x1="240" y1="15" x2="240" y2="245" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" />
          <text x="120" y="20" textAnchor="middle" className="fill-slate-500 text-[11px] font-bold">Configuration</text>
          <text x="360" y="20" textAnchor="middle" className="fill-slate-500 text-[11px] font-bold">Acceleration Polygon (pole o&apos;)</text>

          {state.valid && (
            <>
              <line x1={cfgPt(state.O2).x} y1={cfgPt(state.O2).y} x2={cfgPt(state.A).x} y2={cfgPt(state.A).y} className="stroke-brand-600" strokeWidth="4" />
              <line x1={cfgPt(state.A).x} y1={cfgPt(state.A).y} x2={cfgPt(state.B).x} y2={cfgPt(state.B).y} className="stroke-emerald-600" strokeWidth="4" />
              <line x1={cfgPt(state.O4).x} y1={cfgPt(state.O4).y} x2={cfgPt(state.B).x} y2={cfgPt(state.B).y} className="stroke-amber-500" strokeWidth="4" />

              {/* Radial components dashed; tangential solid; resultant thick */}
              <line x1={pO.x} y1={pO.y} x2={pA_n.x} y2={pA_n.y} className="stroke-brand-400" strokeDasharray="3 2" strokeWidth="2" />
              <line x1={pA_n.x} y1={pA_n.y} x2={pA.x} y2={pA.y} className="stroke-brand-500" strokeDasharray="2 2" strokeWidth="2" />
              <line x1={pO.x} y1={pO.y} x2={pA.x} y2={pA.y} className="stroke-brand-700" strokeWidth="3" />

              <line x1={pA.x} y1={pA.y} x2={pBA_n.x} y2={pBA_n.y} className="stroke-emerald-400" strokeDasharray="3 2" strokeWidth="2" />
              <line x1={pBA_n.x} y1={pBA_n.y} x2={pB.x} y2={pB.y} className="stroke-emerald-600" strokeWidth="2.5" />

              <line x1={pO.x} y1={pO.y} x2={pB_n.x} y2={pB_n.y} className="stroke-amber-400" strokeDasharray="3 2" strokeWidth="2" />
              <line x1={pB_n.x} y1={pB_n.y} x2={pB.x} y2={pB.y} className="stroke-amber-500" strokeWidth="2.5" />
              <line x1={pO.x} y1={pO.y} x2={pB.x} y2={pB.y} className="stroke-rose-600" strokeWidth="3" />

              <circle cx={pO.x} cy={pO.y} r="4" className="fill-slate-900 dark:fill-white" />
              <circle cx={pA.x} cy={pA.y} r="3.5" className="fill-brand-700" />
              <circle cx={pB.x} cy={pB.y} r="3.5" className="fill-rose-600" />
              <text x={pO.x + 5} y={pO.y + 12} className="fill-slate-700 text-xs font-bold dark:fill-slate-300">o&apos;</text>
              <text x={pA.x + 5} y={pA.y} className="fill-brand-700 text-xs font-bold">a&apos;</text>
              <text x={pB.x + 5} y={pB.y} className="fill-rose-600 text-xs font-bold">b&apos;</text>
            </>
          )}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">|a_A| Total</div>
            <div className="font-mono font-bold text-brand-600">{(Math.hypot(state.aA.x, state.aA.y) / 1000).toFixed(2)} m/s²</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">|a_B| Total</div>
            <div className="font-mono font-bold text-rose-600">{(Math.hypot(state.aB.x, state.aB.y) / 1000).toFixed(2)} m/s²</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Coupler α₃</div>
            <div className="font-mono font-bold">{state.alpha3.toFixed(2)} rad/s²</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Follower α₄</div>
            <div className="font-mono font-bold text-amber-600">{state.alpha4.toFixed(2)} rad/s²</div>
          </div>
        </div>
      }
    />
  );
};
