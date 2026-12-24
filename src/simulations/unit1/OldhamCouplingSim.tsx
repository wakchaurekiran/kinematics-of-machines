import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveOldhamCoupling } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const OldhamCouplingSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [shaftOffset, setShaftOffset] = useState(32);
  const [discRadius, setDiscRadius] = useState(65);
  const [theta, setTheta] = useState(25);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setTheta((prev) => (prev + 65 * dt * speed) % 360);
  });

  const state = useMemo(
    () => solveOldhamCoupling({ shaftOffset, inputAngleDeg: theta, discRadius }),
    [shaftOffset, theta, discRadius]
  );

  const reset = () => {
    setIsRunning(false);
    setShaftOffset(32);
    setDiscRadius(65);
    setTheta(25);
  };

  const scale = 1.45;
  const cx = 260;
  const cy = 140;
  const sx = (x: number) => cx + x * scale;
  const sy = (y: number) => cy - y * scale;
  const thRad = (theta * Math.PI) / 180;

  return (
    <SimulationShell
      id="u1-oldham-coupling"
      title="Sim 1.12: Oldham's Coupling (Double Slider-Crank Inversion III)"
      subtitle="Connects parallel offset shafts with exact constant 1:1 angular velocity ratio while center C orbits at 2ω on the Thales circle."
      equations={[
        '\\omega_2 = \\omega_1 \\quad (1{:}1\\;\\text{synchronous transmission})',
        'C(\\theta) = \\left(\\frac{e}{2}\\cos 2\\theta,\\; \\frac{e}{2}\\sin 2\\theta\\right),\\quad v_{\\text{max,slide}} = e\\omega',
      ]}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setTheta((t) => (t + 15) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let deg = 0; deg <= 360; deg += 15) {
          const s = solveOldhamCoupling({ shaftOffset, inputAngleDeg: deg, discRadius });
          rows.push([deg, s.outputAngleDeg.toFixed(1), s.discCenter.x.toFixed(2), s.discCenter.y.toFixed(2)]);
        }
        downloadCsv('oldham-coupling.csv', ['theta1_deg', 'theta2_deg', 'disc_cx_mm', 'disc_cy_mm'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <div className="flex justify-between">
              <span>Parallel Shaft Offset e (mm)</span>
              <span className="font-mono font-bold">{shaftOffset}</span>
            </div>
            <input type="range" min={0} max={80} value={shaftOffset} onChange={(e) => setShaftOffset(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Intermediate Disc Radius R (mm)</span>
              <span className="font-mono font-bold">{discRadius}</span>
            </div>
            <input type="range" min={35} max={85} value={discRadius} onChange={(e) => setDiscRadius(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Input Shaft Angle θ₁ (°)</span>
              <span className="font-mono font-bold">{Math.round(theta)}°</span>
            </div>
            <input type="range" min={0} max={359} value={Math.round(theta)} onChange={(e) => setTheta(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 520 280" className="h-72 w-full" role="img" aria-label="Oldham coupling Thales orbit simulation">
          {/* Thales Circle diameter O1-O2 */}
          <circle cx={cx} cy={cy} r={(shaftOffset / 2) * scale} className="fill-none stroke-rose-400" strokeDasharray="4 3" strokeWidth="1.5" />
          {/* Intermediate floating disc centered at C */}
          <circle cx={sx(state.discCenter.x)} cy={sy(state.discCenter.y)} r={discRadius * scale} className="fill-amber-500/15 stroke-amber-500" strokeWidth="2.5" />
          {/* Perpendicular slot bars rotating with shaft angle theta */}
          <line
            x1={sx(state.discCenter.x - discRadius * Math.cos(thRad))}
            y1={sy(state.discCenter.y - discRadius * Math.sin(thRad))}
            x2={sx(state.discCenter.x + discRadius * Math.cos(thRad))}
            y2={sy(state.discCenter.y + discRadius * Math.sin(thRad))}
            className="stroke-brand-600"
            strokeWidth="5"
          />
          <line
            x1={sx(state.discCenter.x + discRadius * Math.sin(thRad))}
            y1={sy(state.discCenter.y - discRadius * Math.cos(thRad))}
            x2={sx(state.discCenter.x - discRadius * Math.sin(thRad))}
            y2={sy(state.discCenter.y + discRadius * Math.cos(thRad))}
            className="stroke-emerald-600"
            strokeWidth="5"
          />
          {/* Shaft centers O1 & O2 */}
          <circle cx={sx(state.shaftO1.x)} cy={sy(state.shaftO1.y)} r="5.5" className="fill-brand-700 stroke-white" strokeWidth="1.5" />
          <circle cx={sx(state.shaftO2.x)} cy={sy(state.shaftO2.y)} r="5.5" className="fill-emerald-700 stroke-white" strokeWidth="1.5" />
          <circle cx={sx(state.discCenter.x)} cy={sy(state.discCenter.y)} r="4" className="fill-rose-600" />
          <text x={sx(state.shaftO1.x) - 24} y={sy(state.shaftO1.y) + 18} className="fill-brand-700 text-[10px] font-bold dark:fill-brand-300">O₁ (In)</text>
          <text x={sx(state.shaftO2.x) + 6} y={sy(state.shaftO2.y) + 18} className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">O₂ (Out)</text>
          <text x={sx(state.discCenter.x) + 8} y={sy(state.discCenter.y) - 8} className="fill-rose-600 text-[10px] font-bold">Disc C (2θ)</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Output Angle θ₂:</span>{' '}
            <strong className="font-mono text-emerald-700 dark:text-emerald-300">{state.outputAngleDeg.toFixed(1)}°</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Velocity Ratio ω₂/ω₁:</span> <strong className="font-mono">1.000</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Disc Orbit Radius (e/2):</span>{' '}
            <strong className="font-mono">{(shaftOffset / 2).toFixed(1)} mm</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Peak Slide Speed/ω:</span>{' '}
            <strong className="font-mono">{state.slotSlideSpeedRatio.toFixed(1)} mm/rad</strong>
          </div>
        </div>
      }
    />
  );
};
