import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solveCoriolisSystem } from '../../solvers/unit2Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const CoriolisSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [angleDeg, setAngleDeg] = useState(35);
  const [radiusMm, setRadiusMm] = useState(110);
  const [omega, setOmega] = useState(8);
  const [alpha, setAlpha] = useState(0);
  const [vRel, setVRel] = useState(400);
  const [aRel, setARel] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setAngleDeg((a) => (a + omega * 20 * dt * speed) % 360);
    setRadiusMm((r) => {
      const next = r + vRel * 0.08 * dt * speed;
      if (next > 165) return 55;
      if (next < 55) return 165;
      return next;
    });
  });

  const res = useMemo(
    () =>
      solveCoriolisSystem({
        armAngleDeg: angleDeg,
        radialDistanceMm: radiusMm,
        omegaRadS: omega,
        alphaRadS2: alpha,
        vRelMmS: vRel,
        aRelMmS2: aRel,
      }),
    [angleDeg, radiusMm, omega, alpha, vRel, aRel]
  );

  const reset = () => {
    setIsRunning(false);
    setAngleDeg(35);
    setRadiusMm(110);
    setOmega(8);
    setAlpha(0);
    setVRel(400);
    setARel(0);
  };

  const cx = 200;
  const cy = 140;
  const th = (angleDeg * Math.PI) / 180;
  const bx = cx + radiusMm * 0.72 * Math.cos(th);
  const by = cy - radiusMm * 0.72 * Math.sin(th);
  const armEndX = cx + 185 * 0.72 * Math.cos(th);
  const armEndY = cy - 185 * 0.72 * Math.sin(th);

  const vScale = 55 / Math.max(1000, res.totalAccelMagnitudeMmS2);

  return (
    <SimulationShell
      id="u2-coriolis"
      title="Sim 2.7: Coriolis Acceleration Visualizer (Rotating & Sliding Collar)"
      subtitle="Animate a sliding block on a rotating slotted arm to observe orthogonal 2vω Coriolis deflection."
      equations={[
        'a^c = 2\\, v_{\\text{rel}}\\, \\omega \\quad (\\text{rotated } 90^\\circ \\text{ in sense of } \\omega)',
        '\\vec{a}_P = (a_{\\text{rel}} - r\\omega^2)\\hat{e}_r + (r\\alpha + 2\\omega v_{\\text{rel}})\\hat{e}_\\theta',
      ]}
      warnings={res.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setAngleDeg((a) => (a + 15) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() =>
        downloadCsv(
          'coriolis-acceleration.csv',
          ['angle_deg', 'r_mm', 'omega_rads', 'vRel_mms', 'Coriolis_ms2', 'TotalAccel_ms2'],
          [[angleDeg.toFixed(1), radiusMm.toFixed(1), omega, vRel, (res.coriolisMagnitudeMmS2 / 1000).toFixed(3), (res.totalAccelMagnitudeMmS2 / 1000).toFixed(3)]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          {[
            { label: 'Arm Angle θ (°)', val: Math.round(angleDeg), set: setAngleDeg, min: 0, max: 359 },
            { label: 'Collar Radius r (mm)', val: Math.round(radiusMm), set: setRadiusMm, min: 40, max: 170 },
            { label: 'Arm ω (rad/s, +CCW/-CW)', val: omega, set: setOmega, min: -15, max: 15 },
            { label: 'Arm α (rad/s²)', val: alpha, set: setAlpha, min: -30, max: 30 },
            { label: 'Sliding Speed v_rel (mm/s)', val: vRel, set: setVRel, min: -800, max: 800 },
            { label: 'Sliding Accel a_rel (mm/s²)', val: aRel, set: setARel, min: -2000, max: 2000 },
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
        <svg viewBox="0 0 430 270" className="w-full max-w-xl" role="img" aria-label="Coriolis rotating slot acceleration vectors">
          {/* Slotted rotating link */}
          <line x1={cx} y1={cy} x2={armEndX} y2={armEndY} className="stroke-slate-400" strokeWidth="9" strokeLinecap="round" opacity="0.45" />
          <line x1={cx} y1={cy} x2={armEndX} y2={armEndY} className="stroke-brand-600" strokeWidth="3" strokeLinecap="round" />

          {/* Sliding Block */}
          <circle cx={bx} cy={by} r="8" className="fill-amber-500 stroke-slate-900" strokeWidth="2" />

          {/* Vector Arrows from block B: Centripetal (blue dashed), Coriolis (rose thick), Resultant (emerald thick) */}
          <line x1={bx} y1={by} x2={bx + res.centripetalVec.x * vScale} y2={by - res.centripetalVec.y * vScale} className="stroke-blue-600" strokeDasharray="3 2" strokeWidth="2.5" />
          <line x1={bx} y1={by} x2={bx + res.coriolisVec.x * vScale} y2={by - res.coriolisVec.y * vScale} className="stroke-rose-600" strokeWidth="3.5" />
          <line x1={bx} y1={by} x2={bx + res.totalAccelVec.x * vScale} y2={by - res.totalAccelVec.y * vScale} className="stroke-emerald-600" strokeWidth="3" />

          <circle cx={cx} cy={cy} r="5.5" className="fill-slate-900 dark:fill-white" />
          <text x="16" y="24" className="fill-rose-600 text-[11px] font-bold">Rose: Coriolis aᶜ = 2v_rel ω</text>
          <text x="16" y="40" className="fill-blue-600 text-[11px] font-bold">Blue Dashed: Centripetal −rω²</text>
          <text x="16" y="56" className="fill-emerald-600 text-[11px] font-bold">Emerald: Resultant a_total</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Coriolis |aᶜ|</div>
            <div className="font-mono text-base font-extrabold text-rose-600">
              {(res.coriolisMagnitudeMmS2 / 1000).toFixed(3)} m/s²
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Centripetal rω²</div>
            <div className="font-mono font-bold text-blue-600">
              {((radiusMm * omega * omega) / 1000).toFixed(3)} m/s²
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Resultant |a_total|</div>
            <div className="font-mono text-base font-extrabold text-emerald-600">
              {(res.totalAccelMagnitudeMmS2 / 1000).toFixed(3)} m/s²
            </div>
          </div>
        </div>
      }
    />
  );
};
