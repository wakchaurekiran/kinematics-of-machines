import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveSliderCrank } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const SliderCrankKinematicsSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [r, setR] = useState(50);
  const [l, setL] = useState(150);
  const [e, setE] = useState(0);
  const [omega2, setOmega2] = useState(20);
  const [theta2, setTheta2] = useState(45);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setTheta2((t) => (t + 75 * dt * speed) % 360);
  });

  const current = useMemo(
    () => solveSliderCrank({ crankRadius: r, conrodLength: l, offset: e, theta2Deg: theta2, omega2RadS: omega2 }),
    [r, l, e, theta2, omega2]
  );

  const plots = useMemo(() => {
    const arr: { deg: number; x: number; v: number; a: number }[] = [];
    for (let d = 0; d <= 360; d += 10) {
      const s = solveSliderCrank({ crankRadius: r, conrodLength: l, offset: e, theta2Deg: d, omega2RadS: omega2 });
      if (s.valid) arr.push({ deg: d, x: s.pistonX, v: s.pistonVelocity, a: s.pistonAcceleration });
    }
    const minX = Math.min(...arr.map((i) => i.x));
    const maxX = Math.max(...arr.map((i) => i.x), minX + 1);
    const maxV = Math.max(1, ...arr.map((i) => Math.abs(i.v)));
    const maxA = Math.max(1, ...arr.map((i) => Math.abs(i.a)));

    const xPts = arr.map((i) => `${(35 + (i.deg / 360) * 380).toFixed(1)},${(75 - ((i.x - minX) / (maxX - minX)) * 45).toFixed(1)}`).join(' ');
    const vPts = arr.map((i) => `${(35 + (i.deg / 360) * 380).toFixed(1)},${(130 - (i.v / maxV) * 32).toFixed(1)}`).join(' ');
    const aPts = arr.map((i) => `${(35 + (i.deg / 360) * 380).toFixed(1)},${(205 - (i.a / maxA) * 32).toFixed(1)}`).join(' ');
    return { xPts, vPts, aPts, peakV: maxV, peakA: maxA };
  }, [r, l, e, omega2]);

  const reset = () => {
    setIsRunning(false);
    setR(50);
    setL(150);
    setE(0);
    setOmega2(20);
    setTheta2(45);
  };

  return (
    <SimulationShell
      id="u2-slider-crank-pva"
      title="Sim 2.3: Slider-Crank Position, Velocity & Acceleration (P-V-A) Graphs"
      subtitle="Exact multi-harmonic piston displacement, velocity, and acceleration curves across a full 360° crank revolution."
      equations={[
        'x \\approx r\\cos\\theta + l - \\frac{r^2}{2l}\\sin^2\\theta, \\quad v = \\frac{dx}{d\\theta}\\omega_2, \\quad a = \\frac{d^2 x}{d\\theta^2}\\omega_2^2',
      ]}
      warnings={current.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((run) => !run)}
      onStep={() => setTheta2((t) => (t + 10) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let d = 0; d <= 360; d += 10) {
          const s = solveSliderCrank({ crankRadius: r, conrodLength: l, offset: e, theta2Deg: d, omega2RadS: omega2 });
          if (s.valid) rows.push([d, (s.pistonX / 1000).toFixed(5), (s.pistonVelocity / 1000).toFixed(4), (s.pistonAcceleration / 1000).toFixed(2)]);
        }
        downloadCsv('slider-crank-pva.csv', ['theta2_deg', 'x_m', 'v_ms', 'a_ms2'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          {[
            { label: 'Crank r (mm)', val: r, set: setR, min: 15, max: 90 },
            { label: 'Conrod l (mm)', val: l, set: setL, min: 45, max: 240 },
            { label: 'Offset e (mm)', val: e, set: setE, min: -35, max: 35 },
            { label: 'Speed ω₂ (rad/s)', val: omega2, set: setOmega2, min: 5, max: 150 },
            { label: 'Crank Angle θ₂ (°)', val: Math.round(theta2), set: setTheta2, min: 0, max: 359 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <input type="number" value={c.val} onChange={(ev) => c.set(Number(ev.target.value) || 0)} className="w-16 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-right font-mono dark:border-slate-700 dark:bg-slate-900" />
              </div>
              <input type="range" min={c.min} max={c.max} value={c.val} onChange={(ev) => c.set(Number(ev.target.value))} className="w-full accent-brand-600" />
            </label>
          ))}
        </div>
      }
      visualization={
        <svg viewBox="0 0 435 250" className="w-full max-w-2xl" role="img" aria-label="Slider crank P-V-A synchronized graphs">
          <polyline fill="none" className="stroke-brand-600" strokeWidth="2.5" points={plots.xPts} />
          <text x="38" y="20" className="fill-brand-700 text-[11px] font-bold dark:fill-brand-300">Position x(θ)</text>

          <line x1="35" y1="130" x2="415" y2="130" className="stroke-slate-300 dark:stroke-slate-700" />
          <polyline fill="none" className="stroke-emerald-600" strokeWidth="2.5" points={plots.vPts} />
          <text x="38" y="96" className="fill-emerald-700 text-[11px] font-bold dark:fill-emerald-300">Velocity v(θ) — Peak: {(plots.peakV / 1000).toFixed(2)} m/s</text>

          <line x1="35" y1="205" x2="415" y2="205" className="stroke-slate-300 dark:stroke-slate-700" />
          <polyline fill="none" className="stroke-amber-500" strokeWidth="2.5" points={plots.aPts} />
          <text x="38" y="172" className="fill-amber-700 text-[11px] font-bold dark:fill-amber-300">Acceleration a(θ) — Peak: {(plots.peakA / 1000).toFixed(1)} m/s²</text>

          <line x1={35 + (theta2 / 360) * 380} y1="15" x2={35 + (theta2 / 360) * 380} y2="238" className="stroke-rose-500" strokeDasharray="4 3" strokeWidth="1.5" />
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Position x</div>
            <div className="font-mono font-bold text-brand-600">{current.valid ? `${current.pistonX.toFixed(2)} mm` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Velocity v</div>
            <div className="font-mono font-bold text-emerald-600">{current.valid ? `${(current.pistonVelocity / 1000).toFixed(3)} m/s` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Acceleration a</div>
            <div className="font-mono font-bold text-amber-600">{current.valid ? `${(current.pistonAcceleration / 1000).toFixed(2)} m/s²` : 'N/A'}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Peak |a|</div>
            <div className="font-mono font-bold">{(plots.peakA / 1000).toFixed(2)} m/s²</div>
          </div>
        </div>
      }
    />
  );
};
