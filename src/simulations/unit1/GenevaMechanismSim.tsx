import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveGenevaMechanism } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const GenevaMechanismSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [slotsZ, setSlotsZ] = useState(6);
  const [crankRadius, setCrankRadius] = useState(50);
  const [driveAngle, setDriveAngle] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setDriveAngle((prev) => {
      const next = (prev + 60 * dt * speed) % 360;
      return next > 180 ? next - 360 : next;
    });
  });

  const state = useMemo(
    () => solveGenevaMechanism({ slotsZ, crankRadius, driveAngleDeg: driveAngle }),
    [slotsZ, crankRadius, driveAngle]
  );

  const reset = () => {
    setIsRunning(false);
    setSlotsZ(6);
    setCrankRadius(50);
    setDriveAngle(0);
  };

  const scale = 1.4;
  const cx = 175;
  const cy = 140;
  const wx = cx + state.idealCenterDistance * scale;
  const wy = cy;
  const wheelOuterR = Math.hypot(state.idealCenterDistance * Math.cos(Math.PI / slotsZ), 0) * scale;
  const sx = (x: number) => cx + x * scale;
  const sy = (y: number) => cy - y * scale;

  return (
    <SimulationShell
      id="u1-geneva-mechanism"
      title="Sim 1.13: External Geneva Intermittent Indexing Mechanism"
      subtitle="Converts continuous crank rotation into precise dwell-index stepping via radial wheel slots and tangential pin entry."
      equations={[
        'C = \\frac{R}{\\sin(\\pi/Z)}, \\qquad \\text{Dwell Fraction} = \\frac{Z + 2}{2Z}',
        '\\frac{\\omega_w}{\\omega_d} = -\\frac{\\mu\\cos\\theta - \\mu^2}{1 - 2\\mu\\cos\\theta + \\mu^2}, \\quad \\mu = \\sin(\\pi/Z)',
      ]}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setDriveAngle((d) => (d + 12 > 180 ? d + 12 - 360 : d + 12))}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let deg = -180; deg <= 180; deg += 10) {
          const s = solveGenevaMechanism({ slotsZ, crankRadius, driveAngleDeg: deg });
          rows.push([deg, s.isEngaged ? 1 : 0, s.wheelAngleDeg.toFixed(2), s.omegaRatio.toFixed(3), s.alphaRatio.toFixed(3)]);
        }
        downloadCsv('geneva-indexing.csv', ['drive_deg', 'engaged', 'wheel_deg', 'omega_ratio', 'alpha_ratio'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <div className="flex justify-between">
              <span>Number of Wheel Slots Z</span>
              <span className="font-mono font-bold">{slotsZ}</span>
            </div>
            <input type="range" min={3} max={10} step={1} value={slotsZ} onChange={(e) => setSlotsZ(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Drive Crank Radius R (mm)</span>
              <span className="font-mono font-bold">{crankRadius}</span>
            </div>
            <input type="range" min={30} max={75} value={crankRadius} onChange={(e) => setCrankRadius(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Drive Crank Angle θ (°)</span>
              <span className="font-mono font-bold">{Math.round(driveAngle)}°</span>
            </div>
            <input type="range" min={-180} max={180} value={Math.round(driveAngle)} onChange={(e) => setDriveAngle(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 520 280" className="h-72 w-full" role="img" aria-label="External Geneva mechanism simulation">
          {/* Geneva wheel disc */}
          <circle cx={wx} cy={wy} r={Math.min(115, wheelOuterR)} className="fill-emerald-500/15 stroke-emerald-600" strokeWidth="2.5" />
          {/* Radial slots on Geneva wheel */}
          {Array.from({ length: slotsZ }, (_, i) => {
            const ang = ((i * 360) / slotsZ + 180 + state.wheelAngleDeg) * (Math.PI / 180);
            const x2 = wx + Math.min(112, wheelOuterR) * Math.cos(ang);
            const y2 = wy - Math.min(112, wheelOuterR) * Math.sin(ang);
            return <line key={i} x1={wx} y1={wy} x2={x2} y2={y2} className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="3" strokeLinecap="round" />;
          })}
          {/* Drive crank */}
          <circle cx={cx} cy={cy} r={crankRadius * scale * 0.7} className="fill-brand-500/10 stroke-brand-400" strokeDasharray="3 3" />
          <line x1={cx} y1={cy} x2={sx(state.drivePinPos.x)} y2={sy(state.drivePinPos.y)} className="stroke-brand-600" strokeWidth="5" strokeLinecap="round" />
          {/* Ground pivots & Pin */}
          <circle cx={cx} cy={cy} r="5.5" className="fill-slate-900 dark:fill-white" />
          <circle cx={wx} cy={wy} r="5.5" className="fill-slate-900 dark:fill-white" />
          <circle cx={sx(state.drivePinPos.x)} cy={sy(state.drivePinPos.y)} r="5.5" className={state.isEngaged ? 'fill-rose-600 stroke-white' : 'fill-amber-500 stroke-white'} strokeWidth="2" />
          <text x={cx - 32} y={cy + 20} className="fill-slate-700 text-[10px] font-bold dark:fill-slate-300">Drive Crank</text>
          <text x={wx - 30} y={wy + Math.min(115, wheelOuterR) + 15} className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">
            {state.isEngaged ? 'INDEXING (Slot Engaged)' : 'DWELL (Locked)'}
          </text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Centre Dist C:</span> <strong className="font-mono">{state.idealCenterDistance.toFixed(1)} mm</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Dwell / Motion:</span>{' '}
            <strong className="font-mono">{(state.dwellFraction * 100).toFixed(1)}% / {(state.motionFraction * 100).toFixed(1)}%</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">ω_w / ω_d Ratio:</span> <strong className="font-mono">{state.omegaRatio.toFixed(3)}</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">α_w / ω_d² Ratio:</span> <strong className="font-mono">{state.alphaRatio.toFixed(3)}</strong>
          </div>
        </div>
      }
    />
  );
};
