import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveFourBarKinematics } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const TransmissionAngleExplorerSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [L1, setL1] = useState(140);
  const [L2, setL2] = useState(50);
  const [L3, setL3] = useState(125);
  const [L4, setL4] = useState(95);
  const [theta2, setTheta2] = useState(45);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setTheta2((prev) => (prev + 70 * dt * speed) % 360);
  });

  const cycle = useMemo(() => {
    const pts: { deg: number; gamma: number }[] = [];
    for (let deg = 0; deg <= 360; deg += 4) {
      const s = solveFourBarKinematics({ L1, L2, L3, L4, theta2Deg: deg });
      if (s.valid) pts.push({ deg, gamma: s.transmissionAngleDeg });
    }
    return pts;
  }, [L1, L2, L3, L4]);

  const current = useMemo(
    () => solveFourBarKinematics({ L1, L2, L3, L4, theta2Deg: theta2 }),
    [L1, L2, L3, L4, theta2]
  );

  const gammas = cycle.map((c) => c.gamma);
  const minGamma = gammas.length ? Math.min(...gammas) : 0;
  const maxGamma = gammas.length ? Math.max(...gammas) : 0;

  const reset = () => {
    setIsRunning(false);
    setL1(140);
    setL2(50);
    setL3(125);
    setL4(95);
    setTheta2(45);
  };

  // Plot geometry: x = 45..495 maps 0..360 deg; y = 240..30 maps 0..180 deg
  const px = (deg: number) => 45 + (deg / 360) * 450;
  const py = (gam: number) => 240 - (gam / 180) * 210;

  return (
    <SimulationShell
      id="u1-transmission-angle"
      title="Sim 1.17: 360° Transmission Angle & Toggle Limit Explorer"
      subtitle="Evaluates force-transmitting efficiency γ(θ₂) across full cycle, highlighting safe 45°–135° industrial operating band and dead-centre extremes."
      equations={[
        '\\cos\\gamma(\\theta_2) = \\frac{L_3^2 + L_4^2 - (L_1^2 + L_2^2 - 2 L_1 L_2\\cos\\theta_2)}{2 L_3 L_4}',
        '\\gamma_{\\min,\\max} \\text{ occur at } \\theta_2 = 0^\\circ \\text{ and } 180^\\circ',
      ]}
      warnings={current.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setTheta2((t) => (t + 15) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        downloadCsv(
          'transmission-angle-curve.csv',
          ['theta2_deg', 'transmission_angle_deg'],
          cycle.map((c) => [c.deg, c.gamma.toFixed(2)])
        );
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          {[
            { label: 'Ground L₁ (mm)', val: L1, set: setL1, min: 60, max: 200 },
            { label: 'Crank L₂ (mm)', val: L2, set: setL2, min: 20, max: 120 },
            { label: 'Coupler L₃ (mm)', val: L3, set: setL3, min: 50, max: 200 },
            { label: 'Rocker L₄ (mm)', val: L4, set: setL4, min: 50, max: 200 },
            { label: 'Crank θ₂ (°)', val: Math.round(theta2), set: setTheta2, min: 0, max: 359 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <span className="font-mono font-bold">{c.val}</span>
              </div>
              <input type="range" min={c.min} max={c.max} value={c.val} onChange={(e) => c.set(Number(e.target.value))} className="w-full accent-brand-600" />
            </label>
          ))}
        </div>
      }
      visualization={
        <svg viewBox="0 0 520 270" className="h-72 w-full" role="img" aria-label="Transmission angle 360 degree plot">
          {/* Recommended 45-135 deg safe band */}
          <rect x={45} y={py(135)} width={450} height={py(45) - py(135)} className="fill-emerald-500/10" />
          <line x1={45} y1={py(135)} x2={495} y2={py(135)} className="stroke-emerald-600/50" strokeDasharray="4 4" />
          <line x1={45} y1={py(90)} x2={495} y2={py(90)} className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="2 3" />
          <line x1={45} y1={py(45)} x2={495} y2={py(45)} className="stroke-emerald-600/50" strokeDasharray="4 4" />
          {/* Axes */}
          <line x1={45} y1={240} x2={495} y2={240} className="stroke-slate-500" strokeWidth="1.5" />
          <line x1={45} y1={30} x2={45} y2={240} className="stroke-slate-500" strokeWidth="1.5" />
          {/* Labels */}
          <text x={12} y={py(135) + 4} className="fill-emerald-700 text-[9px] font-bold dark:fill-emerald-300">135°</text>
          <text x={16} y={py(90) + 4} className="fill-slate-500 text-[9px]">90°</text>
          <text x={16} y={py(45) + 4} className="fill-emerald-700 text-[9px] font-bold dark:fill-emerald-300">45°</text>
          <text x={245} y={258} className="fill-slate-500 text-[10px]">Crank Angle θ₂ (0° → 360°)</text>
          {/* Curve */}
          {cycle.length > 1 && (
            <polyline
              points={cycle.map((c) => `${px(c.deg)},${py(c.gamma)}`).join(' ')}
              className="fill-none stroke-brand-600"
              strokeWidth="3"
            />
          )}
          {/* Active marker */}
          {current.valid && (
            <>
              <line x1={px(theta2)} y1={30} x2={px(theta2)} y2={240} className="stroke-amber-500/60" strokeDasharray="3 3" strokeWidth="1.5" />
              <circle cx={px(theta2)} cy={py(current.transmissionAngleDeg)} r="5.5" className="fill-rose-600 stroke-white" strokeWidth="2" />
            </>
          )}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Current γ(θ₂):</span>{' '}
            <strong className="font-mono text-brand-700 dark:text-brand-300">
              {current.valid ? `${current.transmissionAngleDeg.toFixed(1)}°` : 'Unclosable'}
            </strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Cycle γ_min:</span> <strong className="font-mono">{minGamma.toFixed(1)}°</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Cycle γ_max:</span> <strong className="font-mono">{maxGamma.toFixed(1)}°</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Design Criterion (45°–135°):</span>{' '}
            <strong className={minGamma >= 45 && maxGamma <= 135 ? 'text-emerald-600' : 'text-amber-600'}>
              {minGamma >= 45 && maxGamma <= 135 ? 'PASS' : 'Check Binding Risk'}
            </strong>
          </div>
        </div>
      }
    />
  );
};
