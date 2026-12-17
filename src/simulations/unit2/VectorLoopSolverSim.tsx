import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveFourBarFullKinematics } from '../../solvers/unit2Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const VectorLoopSolverSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [L1, setL1] = useState(140);
  const [L2, setL2] = useState(55);
  const [L3, setL3] = useState(125);
  const [L4, setL4] = useState(95);
  const [theta2, setTheta2] = useState(50);
  const [omega2, setOmega2] = useState(10);
  const [alpha2, setAlpha2] = useState(0);

  const state = useMemo(
    () => solveFourBarFullKinematics({ L1, L2, L3, L4, theta2Deg: theta2, omega2, alpha2 }),
    [L1, L2, L3, L4, theta2, omega2, alpha2]
  );

  // Full cycle ω4 and α4 curves for visual diagnostic plot
  const curves = useMemo(() => {
    const wPts: string[] = [];
    const aPts: string[] = [];
    const samples: { deg: number; w4: number; a4: number }[] = [];
    for (let d = 0; d <= 360; d += 10) {
      const s = solveFourBarFullKinematics({ L1, L2, L3, L4, theta2Deg: d, omega2, alpha2 });
      if (s.valid) samples.push({ deg: d, w4: s.omega4, a4: s.alpha4 });
    }
    const maxW = Math.max(1, ...samples.map((s) => Math.abs(s.w4)));
    const maxA = Math.max(1, ...samples.map((s) => Math.abs(s.a4)));
    for (const s of samples) {
      const x = 35 + (s.deg / 360) * 365;
      wPts.push(`${x.toFixed(1)},${(72 - (s.w4 / maxW) * 48).toFixed(1)}`);
      aPts.push(`${x.toFixed(1)},${(168 - (s.a4 / maxA) * 45).toFixed(1)}`);
    }
    return { wPts: wPts.join(' '), aPts: aPts.join(' ') };
  }, [L1, L2, L3, L4, omega2, alpha2]);

  const reset = () => {
    setL1(140);
    setL2(55);
    setL3(125);
    setL4(95);
    setTheta2(50);
    setOmega2(10);
    setAlpha2(0);
  };

  return (
    <SimulationShell
      id="u2-vector-loop"
      title="Sim 2.1: Analytical Vector-Loop Four-Bar Solver (θ, ω, α)"
      subtitle="Closed-form complex loop derivatives solving θ₃, θ₄, ω₃, ω₄, α₃, α₄ with zero-residual verification."
      equations={[
        'L_2 e^{i\\theta_2} + L_3 e^{i\\theta_3} - L_4 e^{i\\theta_4} - L_1 = 0',
        '\\sum \\vec{a}_{\\text{loop}} = \\mathbf{0} \\quad (\\text{Residual} = ' + state.loopAccelResidual.toExponential(1) + ')',
      ]}
      warnings={state.warnings}
      onReset={reset}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let d = 0; d <= 360; d += 15) {
          const s = solveFourBarFullKinematics({ L1, L2, L3, L4, theta2Deg: d, omega2, alpha2 });
          if (s.valid) {
            rows.push([d, s.theta3Deg.toFixed(2), s.theta4Deg.toFixed(2), s.omega3.toFixed(3), s.omega4.toFixed(3), s.alpha3.toFixed(2), s.alpha4.toFixed(2)]);
          }
        }
        downloadCsv('vector-loop-analytical.csv', ['theta2_deg', 'theta3_deg', 'theta4_deg', 'omega3', 'omega4', 'alpha3', 'alpha4'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          {[
            { label: 'Ground L₁ (mm)', val: L1, set: setL1, min: 40, max: 220 },
            { label: 'Crank L₂ (mm)', val: L2, set: setL2, min: 20, max: 140 },
            { label: 'Coupler L₃ (mm)', val: L3, set: setL3, min: 40, max: 220 },
            { label: 'Follower L₄ (mm)', val: L4, set: setL4, min: 40, max: 220 },
            { label: 'Crank θ₂ (°)', val: theta2, set: setTheta2, min: 0, max: 359 },
            { label: 'Input ω₂ (rad/s)', val: omega2, set: setOmega2, min: -25, max: 25 },
            { label: 'Input α₂ (rad/s²)', val: alpha2, set: setAlpha2, min: -50, max: 50 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <input
                  type="number"
                  value={c.val}
                  onChange={(e) => c.set(Number(e.target.value) || 0)}
                  className="w-16 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-right font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <input type="range" min={c.min} max={c.max} value={c.val} onChange={(e) => c.set(Number(e.target.value))} className="w-full accent-brand-600" />
            </label>
          ))}
        </div>
      }
      visualization={
        <svg viewBox="0 0 420 230" className="w-full max-w-xl" role="img" aria-label="Analytical follower angular velocity and acceleration plots">
          <line x1="35" y1="72" x2="400" y2="72" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
          <polyline fill="none" className="stroke-brand-600" strokeWidth="2.5" points={curves.wPts} />
          <text x="40" y="20" className="fill-brand-700 text-[11px] font-bold dark:fill-brand-300">Output Rocker Angular Velocity ω₄(θ₂)</text>

          <line x1="35" y1="168" x2="400" y2="168" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1" />
          <polyline fill="none" className="stroke-amber-500" strokeWidth="2.5" points={curves.aPts} />
          <text x="40" y="122" className="fill-amber-700 text-[11px] font-bold dark:fill-amber-300">Output Rocker Angular Acceleration α₄(θ₂)</text>

          {/* Current θ₂ cursor */}
          <line
            x1={35 + (theta2 / 360) * 365}
            y1="18"
            x2={35 + (theta2 / 360) * 365}
            y2="215"
            className="stroke-rose-500"
            strokeDasharray="4 3"
            strokeWidth="1.5"
          />
          <text x={35 + (theta2 / 360) * 365} y="226" textAnchor="middle" className="fill-rose-600 font-mono text-[10px] font-bold">
            θ₂={theta2}°
          </text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-6">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">θ₃ / θ₄</div>
            <div className="font-mono font-bold">{state.valid ? `${state.theta3Deg.toFixed(1)}° / ${state.theta4Deg.toFixed(1)}°` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">ω₃ (rad/s)</div>
            <div className="font-mono font-bold">{state.valid ? state.omega3.toFixed(3) : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">ω₄ (rad/s)</div>
            <div className="font-mono font-bold text-brand-600">{state.valid ? state.omega4.toFixed(3) : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">α₃ (rad/s²)</div>
            <div className="font-mono font-bold">{state.valid ? state.alpha3.toFixed(2) : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">α₄ (rad/s²)</div>
            <div className="font-mono font-bold text-amber-600">{state.valid ? state.alpha4.toFixed(2) : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Loop Error</div>
            <div className="font-mono font-bold text-emerald-600">{state.loopAccelResidual.toExponential(1)}</div>
          </div>
        </div>
      }
    />
  );
};
