import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveScotchYoke } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const ScotchYokeSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [r, setR] = useState(50);
  const [omega, setOmega] = useState(6);
  const [theta, setTheta] = useState(30);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setTheta((t) => (t + omega * (180 / Math.PI) * dt * speed) % 360);
  });

  const state = useMemo(() => solveScotchYoke({ crankRadius: r, omegaRadS: omega, thetaDeg: theta }), [r, omega, theta]);

  const harmonicPath = useMemo(() => {
    const pts: string[] = [];
    for (let deg = 0; deg <= 360; deg += 10) {
      const res = solveScotchYoke({ crankRadius: r, omegaRadS: omega, thetaDeg: deg });
      const px = 225 + (deg / 360) * 185;
      const py = 110 - (res.displacement / Math.max(r, 1)) * 45;
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [r, omega]);

  const reset = () => {
    setIsRunning(false);
    setR(50);
    setOmega(6);
    setTheta(30);
  };

  const cx = 105;
  const cy = 110;
  const pinX = cx + state.crankPin.x * 0.9;
  const pinY = cy - state.crankPin.y * 0.9;

  return (
    <SimulationShell
      id="u1-scotch-yoke"
      title="Sim 1.6: Scotch Yoke Mechanism (Exact Simple Harmonic Motion)"
      subtitle="Double slider-crank inversion generating zero-harmonic-distortion sinusoidal motion."
      equations={[
        'x = r\\cos\\theta, \\quad v = -r\\omega\\sin\\theta, \\quad a = -r\\omega^2\\cos\\theta',
      ]}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((run) => !run)}
      onStep={() => setTheta((t) => (t + 15) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let deg = 0; deg <= 360; deg += 15) {
          const s = solveScotchYoke({ crankRadius: r, omegaRadS: omega, thetaDeg: deg });
          rows.push([deg, s.displacement.toFixed(2), s.velocity.toFixed(2), s.acceleration.toFixed(1)]);
        }
        downloadCsv('scotch-yoke-shm.csv', ['theta_deg', 'x_mm', 'v_mms', 'a_mms2'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          {[
            { label: 'Crank Radius r (mm)', val: r, set: setR, min: 20, max: 80 },
            { label: 'Angular Velocity ω (rad/s)', val: omega, set: setOmega, min: 1, max: 20 },
            { label: 'Crank Angle θ (°)', val: Math.round(theta), set: setTheta, min: 0, max: 359 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <input
                  type="number"
                  value={c.val}
                  onChange={(e) => c.set(Number(e.target.value) || c.min)}
                  className="w-16 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-right font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <input
                type="range"
                min={c.min}
                max={c.max}
                value={c.val}
                onChange={(e) => c.set(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </label>
          ))}
        </div>
      }
      visualization={
        <svg viewBox="0 0 430 220" className="w-full max-w-xl" role="img" aria-label="Scotch yoke mechanism and SHM wave">
          {/* Crank circle */}
          <circle cx={cx} cy={cy} r={r * 0.9} className="fill-none stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          {/* Slotted Yoke moving horizontally at pinX */}
          <rect x={pinX - 8} y={cy - 65} width="16" height="130" rx="3" className="fill-emerald-500/20 stroke-emerald-600" strokeWidth="2.5" />
          {/* Horizontal yoke rod */}
          <line x1={pinX + 8} y1={cy} x2={pinX + 60} y2={cy} className="stroke-emerald-600" strokeWidth="5" />
          {/* Crank */}
          <line x1={cx} y1={cy} x2={pinX} y2={pinY} className="stroke-brand-600" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="5" className="fill-slate-800 dark:fill-white" />
          <circle cx={pinX} cy={pinY} r="5" className="fill-amber-500 stroke-slate-900" strokeWidth="2" />

          {/* Right side SHM Displacement Plot */}
          <line x1="225" y1="110" x2="412" y2="110" className="stroke-slate-400" strokeWidth="1" />
          <polyline fill="none" className="stroke-brand-600" strokeWidth="2.5" points={harmonicPath} />
          <circle
            cx={225 + (theta / 360) * 185}
            cy={110 - (state.displacement / Math.max(r, 1)) * 45}
            r="4.5"
            className="fill-amber-500"
          />
          <text x="315" y="34" textAnchor="middle" className="fill-slate-500 text-[11px] font-bold">
            Pure Harmonic x(θ) = r cos θ
          </text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Displacement x</div>
            <div className="font-mono font-bold">{state.displacement.toFixed(2)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Velocity v</div>
            <div className="font-mono font-bold">{(state.velocity / 1000).toFixed(3)} m/s</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Acceleration a</div>
            <div className="font-mono font-bold">{(state.acceleration / 1000).toFixed(2)} m/s²</div>
          </div>
        </div>
      }
    />
  );
};
