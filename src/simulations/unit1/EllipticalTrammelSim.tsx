import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveEllipticalTrammel } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const EllipticalTrammelSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [L, setL] = useState(110);
  const [a, setA] = useState(75);
  const [theta, setTheta] = useState(35);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setTheta((prev) => (prev + 60 * dt * speed) % 360);
  });

  const state = useMemo(
    () => solveEllipticalTrammel({ linkLengthAB: L, distFromSliderB: a, thetaDeg: theta }),
    [L, a, theta]
  );

  const ellipsePts = useMemo(() => {
    const pts: string[] = [];
    for (let deg = 0; deg <= 360; deg += 4) {
      const s = solveEllipticalTrammel({ linkLengthAB: L, distFromSliderB: a, thetaDeg: deg });
      if (s.valid) pts.push(`${260 + s.tracerP.x * 1.05},${140 - s.tracerP.y * 1.05}`);
    }
    return pts.join(' ');
  }, [L, a]);

  const scale = 1.05;
  const cx = 260;
  const cy = 140;
  const sx = (x: number) => cx + x * scale;
  const sy = (y: number) => cy - y * scale;

  const reset = () => {
    setIsRunning(false);
    setL(110);
    setA(75);
    setTheta(35);
  };

  return (
    <SimulationShell
      id="u1-elliptical-trammel"
      title="Sim 1.11: Elliptical Trammel (Double Slider-Crank Inversion I)"
      subtitle="Two perpendicular sliders constrain bar AB; any point P off the midpoint traces an exact mathematical ellipse."
      equations={[
        'x_P = a\\cos\\theta,\\quad y_P = b\\sin\\theta\\quad (a = BP,\\; b = AP = L - a)',
        '\\left(\\frac{x_P}{a}\\right)^2 + \\left(\\frac{y_P}{b}\\right)^2 = 1',
      ]}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setTheta((t) => (t + 10) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let deg = 0; deg <= 360; deg += 15) {
          const s = solveEllipticalTrammel({ linkLengthAB: L, distFromSliderB: a, thetaDeg: deg });
          if (s.valid) {
            rows.push([deg, s.sliderA.x.toFixed(2), s.sliderB.y.toFixed(2), s.tracerP.x.toFixed(2), s.tracerP.y.toFixed(2)]);
          }
        }
        downloadCsv('elliptical-trammel.csv', ['theta_deg', 'sliderA_x_mm', 'sliderB_y_mm', 'xP_mm', 'yP_mm'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <div className="flex justify-between">
              <span>Connecting Bar L = AB (mm)</span>
              <span className="font-mono font-bold">{L}</span>
            </div>
            <input
              type="range"
              min={50}
              max={150}
              value={L}
              onChange={(e) => {
                const nextL = Number(e.target.value);
                setL(nextL);
                if (a > nextL) setA(nextL);
              }}
              className="w-full accent-brand-600"
            />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Semi-axis a = BP (mm) [b = {L - a}]</span>
              <span className="font-mono font-bold">{a}</span>
            </div>
            <input
              type="range"
              min={0}
              max={L}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="w-full accent-brand-600"
            />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Bar Angle θ (°)</span>
              <span className="font-mono font-bold">{Math.round(theta)}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={359}
              value={Math.round(theta)}
              onChange={(e) => setTheta(Number(e.target.value))}
              className="w-full accent-brand-600"
            />
          </label>
          <button
            type="button"
            onClick={() => setA(Math.round(L / 2))}
            className="w-full rounded border border-slate-300 px-2 py-1 text-[11px] font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Set Midpoint (a = b = L/2 → Exact Circle)
          </button>
        </div>
      }
      visualization={
        <svg viewBox="0 0 520 280" className="h-72 w-full" role="img" aria-label="Elliptical trammel simulation">
          {/* Slotted Cross Tracks */}
          <rect x={cx - 170} y={cy - 9} width="340" height="18" rx="4" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700" />
          <rect x={cx - 9} y={20} width="18" height="240" rx="4" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700" />
          {/* Ellipse Trace */}
          <polyline points={ellipsePts} className="fill-none stroke-emerald-500" strokeWidth="2.5" strokeDasharray="5 3" />
          {/* Link AB */}
          <line x1={sx(state.sliderA.x)} y1={sy(state.sliderA.y)} x2={sx(state.sliderB.x)} y2={sy(state.sliderB.y)} className="stroke-brand-600" strokeWidth="6" strokeLinecap="round" />
          {/* Sliders A & B */}
          <rect x={sx(state.sliderA.x) - 11} y={sy(state.sliderA.y) - 7} width="22" height="14" rx="2" className="fill-amber-500 stroke-slate-900" strokeWidth="1.5" />
          <rect x={sx(state.sliderB.x) - 7} y={sy(state.sliderB.y) - 11} width="14" height="22" rx="2" className="fill-amber-500 stroke-slate-900" strokeWidth="1.5" />
          {/* Tracer P */}
          <circle cx={sx(state.tracerP.x)} cy={sy(state.tracerP.y)} r="5.5" className="fill-emerald-600 stroke-white" strokeWidth="2" />
          <text x={sx(state.sliderA.x) + 14} y={sy(state.sliderA.y) - 8} className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">Slider A</text>
          <text x={sx(state.sliderB.x) + 10} y={sy(state.sliderB.y) + 4} className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">Slider B</text>
          <text x={sx(state.tracerP.x) + 8} y={sy(state.tracerP.y) - 6} className="fill-emerald-700 text-[11px] font-bold dark:fill-emerald-300">P ({a}, {L - a})</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Tracer x_P:</span> <strong className="font-mono">{state.tracerP.x.toFixed(1)} mm</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Tracer y_P:</span> <strong className="font-mono">{state.tracerP.y.toFixed(1)} mm</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Semi-Major Axis:</span> <strong className="font-mono">{state.semiMajor.toFixed(1)} mm</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Semi-Minor Axis:</span> <strong className="font-mono">{state.semiMinor.toFixed(1)} mm</strong>
          </div>
        </div>
      }
    />
  );
};
