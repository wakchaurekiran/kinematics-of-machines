import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { classifyFourBarGrashof } from '../../solvers/mobility';
import { Point2D, solveFourBarKinematics } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const FourBarSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [L1, setL1] = useState(140);
  const [L2, setL2] = useState(55);
  const [L3, setL3] = useState(125);
  const [L4, setL4] = useState(95);
  const [theta2, setTheta2] = useState(45);
  const [omega2, setOmega2] = useState(2); // rad/s
  const [branch, setBranch] = useState<1 | -1>(1);
  const [couplerDist, setCouplerDist] = useState(65);
  const [couplerOffsetDeg, setCouplerOffsetDeg] = useState(28);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setTheta2((prev) => (prev + (omega2 * (180 / Math.PI) * dt * speed)) % 360);
  });

  const grashof = useMemo(() => classifyFourBarGrashof([L1, L2, L3, L4], 0), [L1, L2, L3, L4]);
  const state = useMemo(
    () =>
      solveFourBarKinematics({
        L1,
        L2,
        L3,
        L4,
        theta2Deg: theta2,
        omega2RadS: omega2,
        branch,
        couplerDist,
        couplerOffsetDeg,
      }),
    [L1, L2, L3, L4, theta2, omega2, branch, couplerDist, couplerOffsetDeg]
  );

  // Coupler curve trace over 0..360 (valid closure samples)
  const couplerTrace = useMemo(() => {
    const pts: Point2D[] = [];
    for (let deg = 0; deg < 360; deg += 3) {
      const s = solveFourBarKinematics({
        L1,
        L2,
        L3,
        L4,
        theta2Deg: deg,
        branch,
        couplerDist,
        couplerOffsetDeg,
      });
      if (s.valid) pts.push(s.couplerPoint);
    }
    return pts;
  }, [L1, L2, L3, L4, branch, couplerDist, couplerOffsetDeg]);

  const warnings = [...new Set([...grashof.warnings, ...state.warnings])];

  const reset = () => {
    setIsRunning(false);
    setL1(140);
    setL2(55);
    setL3(125);
    setL4(95);
    setTheta2(45);
    setOmega2(2);
    setBranch(1);
    setCouplerDist(65);
    setCouplerOffsetDeg(28);
  };

  // Auto-scale SVG viewbox smoothly around linkage
  const scale = 1.45;
  const ox = 110;
  const oy = 185;
  const toSvg = (p: Point2D) => ({ x: ox + p.x * scale, y: oy - p.y * scale });

  const pO2 = toSvg(state.O2);
  const pA = toSvg(state.A);
  const pB = toSvg(state.B);
  const pO4 = toSvg(state.O4);
  const pC = toSvg(state.couplerPoint);

  return (
    <SimulationShell
      id="u1-fourbar-sim"
      title="Sim 1.2: Four-Bar Mechanism, Coupler Curve & Transmission Angle"
      subtitle="Closed-form vector-loop kinematics with live coupler trace, transmission angle γ, and angular velocity ratios."
      equations={[
        'L_2 e^{i\\theta_2} + L_3 e^{i\\theta_3} = L_1 + L_4 e^{i\\theta_4}',
        '\\gamma = \\cos^{-1}\\!\\left(\\frac{L_3^2 + L_4^2 - S^2}{2 L_3 L_4}\\right)',
      ]}
      warnings={warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setTheta2((t) => (t + 5) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let deg = 0; deg <= 360; deg += 10) {
          const s = solveFourBarKinematics({ L1, L2, L3, L4, theta2Deg: deg, omega2RadS: omega2, branch });
          if (s.valid) {
            rows.push([
              deg,
              s.theta3Deg.toFixed(2),
              s.theta4Deg.toFixed(2),
              s.transmissionAngleDeg.toFixed(2),
              s.omega3.toFixed(3),
              s.omega4.toFixed(3),
            ]);
          }
        }
        downloadCsv('four-bar-cycle.csv', ['theta2_deg', 'theta3_deg', 'theta4_deg', 'gamma_deg', 'omega3_rads', 'omega4_rads'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Crank-Rocker', v: [140, 55, 125, 95] },
              { label: 'Double-Crank', v: [50, 110, 95, 120] },
              { label: 'Non-Grashof', v: [130, 60, 75, 80] },
            ].map((pre) => (
              <button
                key={pre.label}
                type="button"
                onClick={() => {
                  setL1(pre.v[0]);
                  setL2(pre.v[1]);
                  setL3(pre.v[2]);
                  setL4(pre.v[3]);
                }}
                className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900"
              >
                {pre.label}
              </button>
            ))}
          </div>

          {[
            { label: 'Ground L₁ (mm)', val: L1, set: setL1, min: 30, max: 240 },
            { label: 'Crank L₂ (mm)', val: L2, set: setL2, min: 20, max: 180 },
            { label: 'Coupler L₃ (mm)', val: L3, set: setL3, min: 30, max: 240 },
            { label: 'Follower L₄ (mm)', val: L4, set: setL4, min: 30, max: 240 },
            { label: 'Crank Angle θ₂ (°)', val: Math.round(theta2), set: setTheta2, min: 0, max: 359 },
            { label: 'Input Speed ω₂ (rad/s)', val: omega2, set: setOmega2, min: 0.5, max: 10 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex items-center justify-between">
                <span>{c.label}</span>
                <input
                  type="number"
                  step={c.label.includes('ω₂') ? 0.5 : 1}
                  value={c.val}
                  onChange={(e) => c.set(Number(e.target.value) || c.min)}
                  className="w-16 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-right font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <input
                type="range"
                min={c.min}
                max={c.max}
                step={c.label.includes('ω₂') ? 0.5 : 1}
                value={c.val}
                onChange={(e) => c.set(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </label>
          ))}

          <div className="flex items-center justify-between pt-1">
            <span>Assembly Branch</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setBranch(1)}
                className={`rounded px-2 py-0.5 font-semibold ${branch === 1 ? 'bg-brand-600 text-white' : 'border border-slate-300 dark:border-slate-700'}`}
              >
                Open (+1)
              </button>
              <button
                type="button"
                onClick={() => setBranch(-1)}
                className={`rounded px-2 py-0.5 font-semibold ${branch === -1 ? 'bg-brand-600 text-white' : 'border border-slate-300 dark:border-slate-700'}`}
              >
                Crossed (-1)
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-blue-200 bg-blue-50 p-2.5 text-[11px] text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
            <strong>Guided Challenge:</strong> Test Crank-Rocker preset and drag θ₂ through 0° and 180°. Observe where
            transmission angle γ reaches its minimum and maximum values!
          </div>
        </div>
      }
      visualization={
        <svg viewBox="0 0 460 320" className="w-full max-w-xl" role="img" aria-label="Animated four-bar linkage">
          {/* Ground datum */}
          <line x1={pO2.x - 15} y1={pO2.y} x2={pO4.x + 15} y2={pO4.y} className="stroke-slate-400" strokeDasharray="4 4" strokeWidth="1.5" />

          {/* Coupler trace points */}
          {couplerTrace.map((pt, idx) => {
            const sp = toSvg(pt);
            return <circle key={idx} cx={sp.x} cy={sp.y} r="1.4" className="fill-amber-500/70" />;
          })}

          {state.valid && (
            <>
              {/* Coupler triangle shading */}
              <polygon
                points={`${pA.x},${pA.y} ${pB.x},${pB.y} ${pC.x},${pC.y}`}
                className="fill-emerald-500/15 stroke-emerald-600/60"
                strokeWidth="1.5"
              />
              {/* Links */}
              <line x1={pO2.x} y1={pO2.y} x2={pA.x} y2={pA.y} className="stroke-brand-600" strokeWidth="5" strokeLinecap="round" />
              <line x1={pA.x} y1={pA.y} x2={pB.x} y2={pB.y} className="stroke-emerald-600" strokeWidth="5" strokeLinecap="round" />
              <line x1={pO4.x} y1={pO4.y} x2={pB.x} y2={pB.y} className="stroke-amber-500" strokeWidth="5" strokeLinecap="round" />

              {/* Joints & Labels */}
              <circle cx={pA.x} cy={pA.y} r="5" className="fill-white stroke-slate-800" strokeWidth="2" />
              <circle cx={pB.x} cy={pB.y} r="5" className="fill-white stroke-slate-800" strokeWidth="2" />
              <circle cx={pC.x} cy={pC.y} r="4.5" className="fill-amber-500 stroke-white" strokeWidth="1.5" />
              <text x={pA.x - 6} y={pA.y - 10} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">A</text>
              <text x={pB.x + 8} y={pB.y - 6} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">B (γ={state.transmissionAngleDeg.toFixed(0)}°)</text>
              <text x={pC.x + 7} y={pC.y + 4} className="fill-amber-700 text-[11px] font-bold dark:fill-amber-300">P</text>
            </>
          )}

          {/* Ground pivots */}
          <circle cx={pO2.x} cy={pO2.y} r="6" className="fill-slate-800 stroke-white dark:fill-slate-200" strokeWidth="2" />
          <circle cx={pO4.x} cy={pO4.y} r="6" className="fill-slate-800 stroke-white dark:fill-slate-200" strokeWidth="2" />
          <text x={pO2.x - 10} y={pO2.y + 18} className="fill-slate-700 text-xs font-bold dark:fill-slate-300">O₂</text>
          <text x={pO4.x - 8} y={pO4.y + 18} className="fill-slate-700 text-xs font-bold dark:fill-slate-300">O₄</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-5">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Classification</div>
            <div className="font-bold text-brand-700 dark:text-brand-300">{grashof.mechanismType}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Coupler θ₃</div>
            <div className="font-mono font-bold">{state.valid ? `${state.theta3Deg.toFixed(1)}°` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Follower θ₄</div>
            <div className="font-mono font-bold">{state.valid ? `${state.theta4Deg.toFixed(1)}°` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Trans. Angle γ</div>
            <div className="font-mono font-bold">{state.valid ? `${state.transmissionAngleDeg.toFixed(1)}°` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">ω₃ / ω₄ (rad/s)</div>
            <div className="font-mono font-bold">
              {state.valid ? `${state.omega3.toFixed(2)} / ${state.omega4.toFixed(2)}` : 'N/A'}
            </div>
          </div>
        </div>
      }
    />
  );
};
