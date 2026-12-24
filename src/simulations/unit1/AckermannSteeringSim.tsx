import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveAckermannSteering } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const AckermannSteeringSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [wheelbase, setWheelbase] = useState(2600);
  const [trackWidth, setTrackWidth] = useState(1500);
  const [innerDeg, setInnerDeg] = useState(28);
  const [isRunning, setIsRunning] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setInnerDeg((prev) => {
      const next = prev + dir * 20 * dt * speed;
      if (next >= 42) {
        setDir(-1);
        return 42;
      }
      if (next <= 2) {
        setDir(1);
        return 2;
      }
      return next;
    });
  });

  const state = useMemo(
    () => solveAckermannSteering({ wheelbaseL: wheelbase, trackWidthW: trackWidth, innerAngleDeg: innerDeg }),
    [wheelbase, trackWidth, innerDeg]
  );

  const reset = () => {
    setIsRunning(false);
    setWheelbase(2600);
    setTrackWidth(1500);
    setInnerDeg(28);
  };

  // Schematic coordinates: Rear axle horizontal at y=220, front axle horizontal at y=95
  const frontY = 95;
  const rearY = 220;
  const halfTrackPx = 56;
  const cx = 195;
  const leftX = cx - halfTrackPx; // Inner left wheel (assuming left turn)
  const rightX = cx + halfTrackPx; // Outer right wheel

  // Scaled ICR position along rearY line (to left of leftX)
  const pixelRatio = (rearY - frontY) / Math.max(wheelbase, 1);
  const icrOffsetFromInnerPx = Number.isFinite(state.innerWheelRadiusMm)
    ? Math.min(270, Math.max(35, state.innerWheelRadiusMm * pixelRatio * 0.45))
    : 500;
  const icrX = leftX - icrOffsetFromInnerPx;

  return (
    <SimulationShell
      id="u1-ackermann-steering"
      title="Sim 1.14: Ackermann Vehicle Steering Geometry"
      subtitle="Ensures inner wheel turns sharper than outer wheel so all four wheel axes intersect at a single Instantaneous Centre of Rotation (ICR)."
      equations={[
        '\\cot\\delta_o - \\cot\\delta_i = \\frac{W}{L}',
        'R_{\\text{CG}} = \\sqrt{\\left(\\frac{L}{2}\\right)^2 + \\left(L\\cot\\delta_i + \\frac{W}{2}\\right)^2}',
      ]}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setInnerDeg((d) => (d + 4 > 45 ? 5 : d + 4))}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let deg = 5; deg <= 45; deg += 5) {
          const s = solveAckermannSteering({ wheelbaseL: wheelbase, trackWidthW: trackWidth, innerAngleDeg: deg });
          rows.push([deg, s.outerAngleDeg.toFixed(2), (s.turningRadiusMidMm / 1000).toFixed(3), s.idealCotDifference.toFixed(4)]);
        }
        downloadCsv('ackermann-steering.csv', ['inner_deg', 'outer_deg', 'turn_radius_m', 'W_over_L'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <div className="flex justify-between">
              <span>Wheelbase L (mm)</span>
              <span className="font-mono font-bold">{wheelbase}</span>
            </div>
            <input type="range" min={1500} max={3600} step={50} value={wheelbase} onChange={(e) => setWheelbase(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Track Width W (mm)</span>
              <span className="font-mono font-bold">{trackWidth}</span>
            </div>
            <input type="range" min={1000} max={2000} step={25} value={trackWidth} onChange={(e) => setTrackWidth(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Inner Wheel Steer δ_i (°)</span>
              <span className="font-mono font-bold">{innerDeg.toFixed(1)}°</span>
            </div>
            <input type="range" min={0} max={50} step={0.5} value={innerDeg} onChange={(e) => setInnerDeg(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 520 280" className="h-72 w-full" role="img" aria-label="Ackermann steering ICR schematic">
          {/* Rear axle projection to ICR */}
          <line x1={30} y1={rearY} x2={470} y2={rearY} className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" strokeWidth="1.5" />
          {/* Vehicle chassis */}
          <rect x={leftX} y={frontY} width={halfTrackPx * 2} height={rearY - frontY} rx="6" className="fill-brand-500/10 stroke-brand-500" strokeWidth="2" />
          {/* Projection rays from wheels to ICR */}
          {innerDeg > 1 && (
            <>
              <line x1={leftX} y1={frontY} x2={Math.max(15, icrX)} y2={rearY} className="stroke-rose-500" strokeDasharray="4 3" strokeWidth="1.5" />
              <line x1={rightX} y1={frontY} x2={Math.max(15, icrX)} y2={rearY} className="stroke-emerald-600" strokeDasharray="4 3" strokeWidth="1.5" />
              {icrX >= 15 && <circle cx={icrX} cy={rearY} r="5.5" className="fill-rose-600 stroke-white" strokeWidth="1.5" />}
              {icrX >= 15 && (
                <text x={icrX - 10} y={rearY - 10} className="fill-rose-600 text-[10px] font-bold">ICR</text>
              )}
            </>
          )}
          {/* Trapezoidal steering arms back of kingpins */}
          <line x1={leftX} y1={frontY} x2={leftX + 18} y2={frontY + 26} className="stroke-amber-500" strokeWidth="3.5" />
          <line x1={rightX} y1={frontY} x2={rightX - 18} y2={frontY + 26} className="stroke-amber-500" strokeWidth="3.5" />
          <line x1={leftX + 18} y1={frontY + 26} x2={rightX - 18} y2={frontY + 26} className="stroke-amber-600" strokeWidth="3" />
          {/* Rear wheels */}
          <rect x={leftX - 8} y={rearY - 16} width="16" height="32" rx="3" className="fill-slate-800 dark:fill-slate-200" />
          <rect x={rightX - 8} y={rearY - 16} width="16" height="32" rx="3" className="fill-slate-800 dark:fill-slate-200" />
          {/* Front steered wheels */}
          <g transform={`translate(${leftX},${frontY}) rotate(${-innerDeg})`}>
            <rect x="-8" y="-16" width="16" height="32" rx="3" className="fill-rose-600" />
          </g>
          <g transform={`translate(${rightX},${frontY}) rotate(${-state.outerAngleDeg})`}>
            <rect x="-8" y="-16" width="16" height="32" rx="3" className="fill-emerald-600" />
          </g>
          <text x={leftX - 24} y={frontY - 24} className="fill-rose-600 text-[10px] font-bold">δᵢ = {state.innerAngleDeg.toFixed(1)}°</text>
          <text x={rightX - 12} y={frontY - 24} className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">δₒ = {state.outerAngleDeg.toFixed(1)}°</text>
          <text x={320} y={55} className="fill-slate-600 text-[10px] dark:fill-slate-400">Four-bar trapezoidal tie-rod</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Outer Angle δ_o:</span>{' '}
            <strong className="font-mono text-emerald-700 dark:text-emerald-300">{state.outerAngleDeg.toFixed(2)}°</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Turning Radius R_CG:</span>{' '}
            <strong className="font-mono">{Number.isFinite(state.turningRadiusMidMm) ? `${(state.turningRadiusMidMm / 1000).toFixed(2)} m` : '∞ (Straight)'}</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Δ(cot δ) = W/L:</span> <strong className="font-mono">{state.idealCotDifference.toFixed(4)}</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Inner − Outer Toe-Out:</span>{' '}
            <strong className="font-mono">{(state.innerAngleDeg - state.outerAngleDeg).toFixed(2)}°</strong>
          </div>
        </div>
      }
    />
  );
};
