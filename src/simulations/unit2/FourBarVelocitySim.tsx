import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveFourBarFullKinematics } from '../../solvers/unit2Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const FourBarVelocitySim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [L1, setL1] = useState(140);
  const [L2, setL2] = useState(55);
  const [L3, setL3] = useState(125);
  const [L4, setL4] = useState(95);
  const [theta2, setTheta2] = useState(60);
  const [omega2, setOmega2] = useState(10);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setTheta2((t) => (t + 65 * dt * speed) % 360);
  });

  const state = useMemo(
    () => solveFourBarFullKinematics({ L1, L2, L3, L4, theta2Deg: theta2, omega2 }),
    [L1, L2, L3, L4, theta2, omega2]
  );

  const reset = () => {
    setIsRunning(false);
    setL1(140);
    setL2(55);
    setL3(125);
    setL4(95);
    setTheta2(60);
    setOmega2(10);
  };

  // Config space transform (left panel 0..240)
  const sc = 0.95;
  const cx = 62;
  const cy = 155;
  const cfgPt = (p: { x: number; y: number }) => ({ x: cx + p.x * sc, y: cy - p.y * sc });

  // Velocity polygon transform (right panel 260..460, centered at pole o=(360, 130))
  const vMax = Math.max(100, Math.hypot(state.vA.x, state.vA.y), Math.hypot(state.vB.x, state.vB.y));
  const vs = 78 / vMax;
  const ox = 365;
  const oy = 135;
  const pO = { x: ox, y: oy };
  const pA_vel = { x: ox + state.vA.x * vs, y: oy - state.vA.y * vs };
  const pB_vel = { x: ox + state.vB.x * vs, y: oy - state.vB.y * vs };

  return (
    <SimulationShell
      id="u2-fourbar-velocity"
      title="Sim 2.2: Four-Bar Velocity Analysis & Synchronized Velocity Polygon"
      subtitle="Configuration linkage (left) paired with polar velocity polygon o–a–b (right) solving V_B = V_A + V_{B/A}."
      equations={['\\vec{V}_B = \\vec{V}_A + \\vec{V}_{B/A}, \\quad V_A = \\omega_2 L_2 \\perp O_2 A, \\quad V_{B/A} \\perp AB, \\quad V_B \\perp O_4 B']}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setTheta2((t) => (t + 10) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() =>
        downloadCsv(
          'fourbar-velocity-polygon.csv',
          ['theta2_deg', 'VA_mms', 'VBA_mms', 'VB_mms', 'omega3_rads', 'omega4_rads'],
          [[theta2.toFixed(1), Math.hypot(state.vA.x, state.vA.y).toFixed(2), Math.hypot(state.vBA.x, state.vBA.y).toFixed(2), Math.hypot(state.vB.x, state.vB.y).toFixed(2), state.omega3.toFixed(3), state.omega4.toFixed(3)]]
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
            { label: 'Crank Angle θ₂ (°)', val: Math.round(theta2), set: setTheta2, min: 0, max: 359 },
            { label: 'Input Speed ω₂ (rad/s)', val: omega2, set: setOmega2, min: 2, max: 20 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <input type="number" value={c.val} onChange={(e) => c.set(Number(e.target.value) || c.min)} className="w-16 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-right font-mono dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <input type="range" min={c.min} max={c.max} value={c.val} onChange={(e) => c.set(Number(e.target.value))} className="w-full accent-brand-600" />
            </label>
          ))}
        </div>
      }
      visualization={
        <svg viewBox="0 0 480 250" className="w-full max-w-2xl" role="img" aria-label="Configuration diagram and velocity polygon">
          <line x1="250" y1="15" x2="250" y2="235" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" />
          <text x="125" y="20" textAnchor="middle" className="fill-slate-500 text-[11px] font-bold">Configuration Diagram</text>
          <text x="365" y="20" textAnchor="middle" className="fill-slate-500 text-[11px] font-bold">Velocity Polygon (pole o)</text>

          {state.valid && (
            <>
              {/* Config Links */}
              <line x1={cfgPt(state.O2).x} y1={cfgPt(state.O2).y} x2={cfgPt(state.A).x} y2={cfgPt(state.A).y} className="stroke-brand-600" strokeWidth="4.5" strokeLinecap="round" />
              <line x1={cfgPt(state.A).x} y1={cfgPt(state.A).y} x2={cfgPt(state.B).x} y2={cfgPt(state.B).y} className="stroke-emerald-600" strokeWidth="4.5" strokeLinecap="round" />
              <line x1={cfgPt(state.O4).x} y1={cfgPt(state.O4).y} x2={cfgPt(state.B).x} y2={cfgPt(state.B).y} className="stroke-amber-500" strokeWidth="4.5" strokeLinecap="round" />

              {/* Overlaid Velocity Vectors on Joints */}
              <line x1={cfgPt(state.A).x} y1={cfgPt(state.A).y} x2={cfgPt(state.A).x + state.vA.x * 0.06} y2={cfgPt(state.A).y - state.vA.y * 0.06} className="stroke-rose-600" strokeWidth="2.2" />
              <line x1={cfgPt(state.B).x} y1={cfgPt(state.B).y} x2={cfgPt(state.B).x + state.vB.x * 0.06} y2={cfgPt(state.B).y - state.vB.y * 0.06} className="stroke-rose-600" strokeWidth="2.2" />

              <circle cx={cfgPt(state.O2).x} cy={cfgPt(state.O2).y} r="4.5" className="fill-slate-900 dark:fill-white" />
              <circle cx={cfgPt(state.O4).x} cy={cfgPt(state.O4).y} r="4.5" className="fill-slate-900 dark:fill-white" />
              <circle cx={cfgPt(state.A).x} cy={cfgPt(state.A).y} r="4" className="fill-white stroke-slate-900" strokeWidth="2" />
              <circle cx={cfgPt(state.B).x} cy={cfgPt(state.B).y} r="4" className="fill-white stroke-slate-900" strokeWidth="2" />

              {/* Velocity Polygon Vectors */}
              <line x1={pO.x} y1={pO.y} x2={pA_vel.x} y2={pA_vel.y} className="stroke-brand-600" strokeWidth="3" />
              <line x1={pA_vel.x} y1={pA_vel.y} x2={pB_vel.x} y2={pB_vel.y} className="stroke-emerald-600" strokeWidth="3" />
              <line x1={pO.x} y1={pO.y} x2={pB_vel.x} y2={pB_vel.y} className="stroke-amber-500" strokeWidth="3" />

              <circle cx={pO.x} cy={pO.y} r="4" className="fill-slate-900 dark:fill-white" />
              <circle cx={pA_vel.x} cy={pA_vel.y} r="3.5" className="fill-brand-600" />
              <circle cx={pB_vel.x} cy={pB_vel.y} r="3.5" className="fill-amber-500" />
              <text x={pO.x + 6} y={pO.y + 12} className="fill-slate-700 text-xs font-bold dark:fill-slate-300">o</text>
              <text x={pA_vel.x + 6} y={pA_vel.y} className="fill-brand-600 text-xs font-bold">a</text>
              <text x={pB_vel.x + 6} y={pB_vel.y} className="fill-amber-600 text-xs font-bold">b</text>
            </>
          )}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-5">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">|V_A| (oa)</div>
            <div className="font-mono font-bold text-brand-600">{Math.hypot(state.vA.x, state.vA.y).toFixed(1)} mm/s</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">|V_{'{B/A}'}| (ab)</div>
            <div className="font-mono font-bold text-emerald-600">{Math.hypot(state.vBA.x, state.vBA.y).toFixed(1)} mm/s</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">|V_B| (ob)</div>
            <div className="font-mono font-bold text-amber-600">{Math.hypot(state.vB.x, state.vB.y).toFixed(1)} mm/s</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Coupler ω₃</div>
            <div className="font-mono font-bold">{state.omega3.toFixed(3)} rad/s</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Rocker ω₄</div>
            <div className="font-mono font-bold">{state.omega4.toFixed(3)} rad/s</div>
          </div>
        </div>
      }
    />
  );
};
