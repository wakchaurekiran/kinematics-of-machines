import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveHookesJoint } from '../../solvers/unit5Solvers';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const DoubleHookesJointSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [alpha1Deg, setAlpha1Deg] = useState(25);
  const [alpha2Deg, setAlpha2Deg] = useState(25);
  const [misalignmentDeg, setMisalignmentDeg] = useState(0); // 0 = properly phased CV, 90 = worst error
  const [omega1, setOmega1] = useState(100);

  const sweep = useMemo(() => {
    const pts: { th: number; w2Ratio: number; w3Ratio: number }[] = [];
    let maxErrPct = 0;
    for (let th = 0; th <= 360; th += 5) {
      const r = solveHookesJoint({
        alphaDeg: alpha1Deg,
        omega1RadS: omega1,
        thetaDeg: th,
        alpha2Deg,
        phasingMisalignmentDeg: misalignmentDeg,
      });
      const w3Ratio = r.doubleJointOutOmegaRadS / omega1;
      maxErrPct = Math.max(maxErrPct, Math.abs(w3Ratio - 1) * 100);
      pts.push({ th, w2Ratio: r.omegaRatio, w3Ratio });
    }
    const sample = solveHookesJoint({
      alphaDeg: alpha1Deg,
      omega1RadS: omega1,
      thetaDeg: 0,
      alpha2Deg,
      phasingMisalignmentDeg: misalignmentDeg,
    });
    return { pts, maxErrPct, warnings: sample.warnings, isCV: sample.doubleJointConstantVelocity };
  }, [alpha1Deg, alpha2Deg, misalignmentDeg, omega1]);

  const mapY = (ratio: number) => Math.max(16, Math.min(234, 125 - (ratio - 1.0) * 180));
  const w2Poly = sweep.pts.map((p) => `${(34 + (p.th / 360) * 356).toFixed(1)},${mapY(p.w2Ratio).toFixed(1)}`).join(' ');
  const w3Poly = sweep.pts.map((p) => `${(34 + (p.th / 360) * 356).toFixed(1)},${mapY(p.w3Ratio).toFixed(1)}`).join(' ');

  return (
    <SimulationShell
      id="u5-double-hookes"
      title="Double Hooke's Joint Phasing & Constant-Velocity Canceling"
      subtitle="Verify why coplanar intermediate-shaft yokes (Δφ = 0°) and |α₁| = |α₂| yield ω₃ ≡ ω₁ everywhere"
      equations={[
        '\\alpha_1 = \\alpha_2 \\;\\land\\; \\text{Coplanar Intermediate Yokes } (\\Delta\\phi = 0^\\circ) \\implies \\omega_3 \\equiv \\omega_1',
      ]}
      warnings={sweep.warnings}
      onReset={() => {
        setAlpha1Deg(25);
        setAlpha2Deg(25);
        setMisalignmentDeg(0);
        setOmega1(100);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <span className="font-semibold">Joint 1 Angle α₁: {alpha1Deg}°</span>
            <input type="range" min={0} max={40} value={alpha1Deg} onChange={(e) => setAlpha1Deg(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Joint 2 Angle α₂: {alpha2Deg}°</span>
            <input type="range" min={0} max={40} value={alpha2Deg} onChange={(e) => setAlpha2Deg(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <div>
            <span className="font-semibold">Intermediate Yoke Phasing Offset Δφ: {misalignmentDeg}°</span>
            <div className="mt-1 flex gap-1.5">
              {[0, 45, 90].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMisalignmentDeg(m)}
                  className={`flex-1 rounded border py-1 font-bold ${
                    misalignmentDeg === m ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {m === 0 ? '0° (Coplanar CV)' : `${m}° Error`}
                </button>
              ))}
            </div>
          </div>
        </div>
      }
      visualization={
        <svg viewBox="0 0 410 250" className="h-64 w-full rounded-lg bg-slate-950">
          <line x1={34} y1={125} x2={390} y2={125} stroke="#475569" strokeDasharray="4 4" strokeWidth={1.2} />
          <polyline fill="none" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth={1.8} points={w2Poly} />
          <polyline fill="none" stroke="#34d399" strokeWidth={2.8} points={w3Poly} />
          <text x={40} y={20} fontSize={10} fill="#f59e0b">Dashed Amber: Intermediate Shaft ω₂ / ω₁</text>
          <text x={40} y={35} fontSize={10} fill="#34d399">Solid Green: Final Output Shaft ω₃ / ω₁</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">CV Condition Met</div>
            <div className={`font-bold ${sweep.isCV ? 'text-emerald-600' : 'text-rose-600'}`}>
              {sweep.isCV ? 'Exact CV (ω₃ = ω₁)' : 'Fluctuating Output!'}
            </div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Peak Output Error</div>
            <div className="font-mono font-bold">{sweep.maxErrPct.toFixed(2)}%</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Input Speed ω₁</div>
            <div className="font-mono font-bold">{omega1} rad/s</div>
          </div>
        </div>
      }
    />
  );
};
