import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveKleinsConstruction } from '../../solvers/unit2Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

const STEPS = [
  'Step 1: Draw OAB mechanism; extend BA to hit perpendicular at O → point C (Velocity Δ OAC).',
  'Step 2: Draw Circle 1 centered at A with radius AC.',
  'Step 3: Locate midpoint D of AB; draw Circle 2 centered at D with radius DA = AB/2.',
  'Step 4: Join intersection chord EF of Circles 1 & 2 (meets AB at G and stroke OB at H).',
  'Step 5: Complete Klein Acceleration Quadrilateral O–A–G–H (a_B = ω² · OH, α_AB = ω² · GH / AB).',
];

export const KleinsConstructionSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [r, setR] = useState(50);
  const [l, setL] = useState(180);
  const [theta, setTheta] = useState(60);
  const [omega, setOmega] = useState(31.42);
  const [stepIdx, setStepIdx] = useState(5);

  const state = useMemo(
    () => solveKleinsConstruction({ crankRadiusMm: r, conrodLengthMm: l, thetaDeg: theta, omegaRadS: omega }),
    [r, l, theta, omega]
  );

  const reset = () => {
    setR(50);
    setL(180);
    setTheta(60);
    setOmega(31.42);
    setStepIdx(5);
  };

  const sc = 1.15;
  const ox = 115;
  const oy = 145;
  const p = (pt: { x: number; y: number }) => ({ x: ox + pt.x * sc, y: oy - pt.y * sc });

  const pO = p(state.O);
  const pA = p(state.A);
  const pB = p(state.B);
  const pC = p(state.C);
  const pD = p(state.D);
  const pE = state.E ? p(state.E) : null;
  const pF = state.F ? p(state.F) : null;
  const pG = state.G ? p(state.G) : null;
  const pH = state.H ? p(state.H) : null;

  const pctError =
    Math.abs(state.analyticalSliderAccelMS2) > 1e-4
      ? (Math.abs(state.kleinSliderAccelMS2 - state.analyticalSliderAccelMS2) / Math.abs(state.analyticalSliderAccelMS2)) * 100
      : 0;

  return (
    <SimulationShell
      id="u2-klein-construction"
      title="Sim 2.8: Klein’s Construction Step-by-Step Simulator"
      subtitle="Graphical velocity & acceleration directly overlaid on the slider-crank diagram, cross-checked against closed-form math."
      equations={[
        'V_B = \\omega\\, OC, \\qquad a_B = \\omega^2\\, OH, \\qquad \\alpha_{AB} = \\frac{\\omega^2\\, GH}{AB}',
      ]}
      warnings={state.warnings}
      onStep={() => setStepIdx((s) => (s >= 5 ? 1 : s + 1))}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'kleins-construction.csv',
          ['r_mm', 'l_mm', 'theta_deg', 'omega_rads', 'Klein_aB_ms2', 'Analytical_aB_ms2', 'Klein_alphaAB', 'Analytical_alphaAB'],
          [[r, l, theta, omega, state.kleinSliderAccelMS2.toFixed(4), state.analyticalSliderAccelMS2.toFixed(4), state.kleinConrodAlphaRadS2.toFixed(3), state.analyticalConrodAlphaRadS2.toFixed(3)]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          <div>
            <div className="mb-1 flex justify-between font-bold">
              <span>Construction Stage ({stepIdx}/5)</span>
            </div>
            <input type="range" min={1} max={5} value={stepIdx} onChange={(e) => setStepIdx(Number(e.target.value))} className="w-full accent-brand-600" />
            <div className="mt-1 rounded bg-slate-100 p-2 text-[11px] dark:bg-slate-800">{STEPS[stepIdx - 1]}</div>
          </div>

          {[
            { label: 'Crank r (mm)', val: r, set: setR, min: 25, max: 80 },
            { label: 'Conrod l (mm)', val: l, set: setL, min: 95, max: 240 },
            { label: 'Crank Angle θ (°)', val: theta, set: setTheta, min: 15, max: 165 },
            { label: 'Speed ω (rad/s)', val: omega, set: setOmega, min: 5, max: 50 },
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
        <svg viewBox="0 0 460 270" className="w-full max-w-2xl" role="img" aria-label="Step-by-step Klein construction diagram">
          <line x1="40" y1={oy} x2="430" y2={oy} className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" />
          <line x1={pO.x} y1="20" x2={pO.x} y2="250" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="3 3" />

          {state.valid && (
            <>
              {/* Step 1: Velocity Triangle OAC */}
              <line x1={pO.x} y1={pO.y} x2={pC.x} y2={pC.y} className="stroke-indigo-500" strokeDasharray="3 2" strokeWidth="1.5" />
              <line x1={pC.x} y1={pC.y} x2={pA.x} y2={pA.y} className="stroke-indigo-500" strokeDasharray="3 2" strokeWidth="1.5" />

              {/* Step 2: Circle centered at A, radius AC */}
              {stepIdx >= 2 && (
                <circle cx={pA.x} cy={pA.y} r={state.radiusAC * sc} className="fill-none stroke-rose-400" strokeDasharray="4 3" strokeWidth="1.5" />
              )}
              {/* Step 3: Circle centered at D, diameter AB */}
              {stepIdx >= 3 && (
                <circle cx={pD.x} cy={pD.y} r={state.radiusDA * sc} className="fill-none stroke-emerald-400" strokeDasharray="4 3" strokeWidth="1.5" />
              )}
              {/* Step 4: Radical chord EF extended to H */}
              {stepIdx >= 4 && pE && pF && (
                <line x1={pE.x} y1={pE.y} x2={pF.x} y2={pF.y} className="stroke-amber-500" strokeWidth="2" />
              )}
              {stepIdx >= 4 && pG && pH && (
                <line x1={pG.x} y1={pG.y} x2={pH.x} y2={pH.y} className="stroke-amber-600" strokeWidth="2.5" />
              )}
              {/* Step 5: Completed Acceleration Quadrilateral O-A-G-H */}
              {stepIdx >= 5 && pG && pH && (
                <polygon
                  points={`${pO.x},${pO.y} ${pA.x},${pA.y} ${pG.x},${pG.y} ${pH.x},${pH.y}`}
                  className="fill-amber-500/20 stroke-amber-600"
                  strokeWidth="2.5"
                />
              )}

              {/* Base Mechanism OAB */}
              <line x1={pO.x} y1={pO.y} x2={pA.x} y2={pA.y} className="stroke-brand-600" strokeWidth="4.5" />
              <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} className="stroke-emerald-600" strokeWidth="4.5" />
              <rect x={pB.x - 14} y={pB.y - 10} width="28" height="20" rx="3" className="fill-slate-700/80" />

              {[
                { pt: pO, lbl: 'O' },
                { pt: pA, lbl: 'A' },
                { pt: pB, lbl: 'B' },
                { pt: pC, lbl: 'C' },
                ...(stepIdx >= 4 && pG ? [{ pt: pG, lbl: 'G' }] : []),
                ...(stepIdx >= 4 && pH ? [{ pt: pH, lbl: 'H' }] : []),
              ].map((m) => (
                <g key={m.lbl}>
                  <circle cx={m.pt.x} cy={m.pt.y} r="3.5" className="fill-white stroke-slate-900" strokeWidth="1.8" />
                  <text x={m.pt.x + 5} y={m.pt.y - 5} className="fill-slate-800 text-[11px] font-bold dark:fill-slate-200">{m.lbl}</text>
                </g>
              ))}
            </>
          )}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Klein a_B (ω²·OH)</div>
            <div className="font-mono font-bold text-amber-600">{state.kleinSliderAccelMS2.toFixed(2)} m/s²</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Exact Analytical a_B</div>
            <div className="font-mono font-bold text-brand-600">{state.analyticalSliderAccelMS2.toFixed(2)} m/s²</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Conrod α_AB</div>
            <div className="font-mono font-bold">{state.kleinConrodAlphaRadS2.toFixed(2)} rad/s²</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Geometric vs Exact Error</div>
            <div className="font-mono font-bold text-emerald-600">{pctError.toFixed(4)} %</div>
          </div>
        </div>
      }
    />
  );
};
