import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveSliderCrank } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const SliderCrankSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [r, setR] = useState(50);
  const [l, setL] = useState(150);
  const [e, setE] = useState(0);
  const [theta2, setTheta2] = useState(45);
  const [omega2, setOmega2] = useState(10);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setTheta2((prev) => (prev + omega2 * (180 / Math.PI) * dt * speed) % 360);
  });

  const state = useMemo(
    () => solveSliderCrank({ crankRadius: r, conrodLength: l, offset: e, theta2Deg: theta2, omega2RadS: omega2 }),
    [r, l, e, theta2, omega2]
  );

  const reset = () => {
    setIsRunning(false);
    setR(50);
    setL(150);
    setE(0);
    setTheta2(45);
    setOmega2(10);
  };

  const scale = 1.25;
  const ox = 110;
  const oy = 140;
  const sx = (x: number) => ox + x * scale;
  const sy = (y: number) => oy - y * scale;

  return (
    <SimulationShell
      id="u1-slider-crank"
      title="Sim 1.4: Single Slider-Crank Mechanism (In-Line & Offset)"
      subtitle="Exact closed-form piston displacement, velocity, acceleration, stroke, and dead-centre limits."
      equations={[
        'x(\\theta) = r\\cos\\theta + \\sqrt{l^2 - (r\\sin\\theta - e)^2}',
        'S_{\\text{offset}} = \\sqrt{(l+r)^2 - e^2} - \\sqrt{(l-r)^2 - e^2}',
      ]}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((run) => !run)}
      onStep={() => setTheta2((t) => (t + 10) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let deg = 0; deg <= 360; deg += 15) {
          const s = solveSliderCrank({ crankRadius: r, conrodLength: l, offset: e, theta2Deg: deg, omega2RadS: omega2 });
          if (s.valid) {
            rows.push([deg, s.pistonX.toFixed(2), s.pistonVelocity.toFixed(2), s.pistonAcceleration.toFixed(1), s.transmissionAngleDeg.toFixed(2)]);
          }
        }
        downloadCsv('slider-crank.csv', ['theta2_deg', 'piston_x_mm', 'vel_mms', 'acc_mms2', 'gamma_deg'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          {[
            { label: 'Crank Radius r (mm)', val: r, set: setR, min: 15, max: 90 },
            { label: 'Conrod Length l (mm)', val: l, set: setL, min: 40, max: 240 },
            { label: 'Offset Eccentricity e (mm)', val: e, set: setE, min: -40, max: 40 },
            { label: 'Crank Angle θ₂ (°)', val: Math.round(theta2), set: setTheta2, min: 0, max: 359 },
            { label: 'Crank Speed ω₂ (rad/s)', val: omega2, set: setOmega2, min: 1, max: 30 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <input
                  type="number"
                  value={c.val}
                  onChange={(e2) => c.set(Number(e2.target.value) || 0)}
                  className="w-16 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-right font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <input
                type="range"
                min={c.min}
                max={c.max}
                value={c.val}
                onChange={(e2) => c.set(Number(e2.target.value))}
                className="w-full accent-brand-600"
              />
            </label>
          ))}
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-2.5 text-[11px] text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
            <strong>Guided Challenge:</strong> Set offset e = 25 mm with r = 50, l = 150 mm. Notice stroke increases beyond
            2r = 100 mm, creating an inherent quick-return imbalance!
          </div>
        </div>
      }
      visualization={
        <svg viewBox="0 0 460 250" className="w-full max-w-xl" role="img" aria-label="Animated slider crank mechanism">
          {/* Cylinder guide line at y = e */}
          <line x1="60" y1={sy(e)} x2="430" y2={sy(e)} className="stroke-slate-400" strokeDasharray="5 4" strokeWidth="1.5" />
          {/* Crank circle */}
          <circle cx={sx(0)} cy={sy(0)} r={r * scale} className="fill-none stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          {state.valid && (
            <>
              <line x1={sx(0)} y1={sy(0)} x2={sx(state.A.x)} y2={sy(state.A.y)} className="stroke-brand-600" strokeWidth="5" strokeLinecap="round" />
              <line x1={sx(state.A.x)} y1={sy(state.A.y)} x2={sx(state.B.x)} y2={sy(state.B.y)} className="stroke-emerald-600" strokeWidth="5" strokeLinecap="round" />
              <rect x={sx(state.B.x) - 20} y={sy(state.B.y) - 14} width="40" height="28" rx="4" className="fill-amber-500/80 stroke-slate-900" strokeWidth="2" />
              <circle cx={sx(state.A.x)} cy={sy(state.A.y)} r="4.5" className="fill-white stroke-slate-900" strokeWidth="2" />
              <circle cx={sx(state.B.x)} cy={sy(state.B.y)} r="4" className="fill-white stroke-slate-900" strokeWidth="2" />
              <text x={sx(state.A.x) - 6} y={sy(state.A.y) - 10} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">A</text>
              <text x={sx(state.B.x) - 5} y={sy(state.B.y) - 20} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">B</text>
            </>
          )}
          <circle cx={sx(0)} cy={sy(0)} r="5.5" className="fill-slate-800 dark:fill-slate-200" />
          <text x={sx(0) - 10} y={sy(0) + 18} className="fill-slate-700 text-xs font-bold dark:fill-slate-300">O₂</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-5">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Piston x</div>
            <div className="font-mono font-bold">{state.valid ? `${state.pistonX.toFixed(1)} mm` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Velocity v</div>
            <div className="font-mono font-bold">{state.valid ? `${(state.pistonVelocity / 1000).toFixed(3)} m/s` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Accel a</div>
            <div className="font-mono font-bold">{state.valid ? `${(state.pistonAcceleration / 1000).toFixed(2)} m/s²` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Total Stroke</div>
            <div className="font-mono font-bold text-brand-600">{state.valid ? `${state.stroke.toFixed(2)} mm` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Trans. Angle γ</div>
            <div className="font-mono font-bold">{state.valid ? `${state.transmissionAngleDeg.toFixed(1)}°` : 'N/A'}</div>
          </div>
        </div>
      }
    />
  );
};
