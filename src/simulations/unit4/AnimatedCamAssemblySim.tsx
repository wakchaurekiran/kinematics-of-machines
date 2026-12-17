import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { evaluateFollowerAtAngle, generateCamProfile, generateSvajProgram } from '../../solvers/unit4Solvers';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const AnimatedCamAssemblySim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [thetaDeg, setThetaDeg] = useState(30);
  const [offsetMm, setOffsetMm] = useState(12);
  const [Rb, setRb] = useState(45);
  const [Rf, setRf] = useState(10);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setThetaDeg((t) => (t + 75 * dt * speed) % 360);
  });

  const svaj = useMemo(
    () =>
      generateSvajProgram({
        segments: [
          { type: 'rise', durationDeg: 110, liftMm: 26, law: 'Cycloidal' },
          { type: 'dwell', durationDeg: 60, liftMm: 0, law: 'Cycloidal' },
          { type: 'return', durationDeg: 110, liftMm: 26, law: 'Cycloidal' },
          { type: 'dwell', durationDeg: 80, liftMm: 0, law: 'Cycloidal' },
        ],
        omegaCamRadS: 8,
        stepDeg: 4,
      }),
    []
  );

  const prof = useMemo(
    () =>
      generateCamProfile({
        followerType: 'roller',
        baseRadiusMm: Rb,
        rollerRadiusMm: Rf,
        offsetMm,
        svaj: svaj.samples,
      }),
    [Rb, Rf, offsetMm, svaj]
  );

  const currentSvaj = useMemo(() => evaluateFollowerAtAngle(svaj.samples, thetaDeg), [svaj, thetaDeg]);
  const Rp = Rb + Rf;
  const y0 = Math.sqrt(Math.max(1, Rp * Rp - offsetMm * offsetMm));
  const sc = 1.25;
  const cx = 210;
  const cy = 180;

  return (
    <SimulationShell
      id="u4-animated-assembly"
      title="Sim 4.3: Animated Cam-Follower Assembly with Offset Control"
      subtitle="Animate rotating disk cam driving an offset translating roller follower; inspect real-time lift and pressure angle."
      equations={['\\tan\\phi = \\frac{ds/d\\theta - e}{\\sqrt{R_p^2 - e^2} + s(\\theta)}']}
      warnings={prof.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setThetaDeg((t) => (t + 10) % 360)}
      onReset={() => {
        setIsRunning(false);
        setThetaDeg(30);
        setOffsetMm(12);
        setRb(45);
        setRf(10);
      }}
      speed={speed}
      onSpeedChange={setSpeed}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          {[
            { label: 'Cam Shaft Angle θ (°)', val: Math.round(thetaDeg), set: setThetaDeg, min: 0, max: 359 },
            { label: 'Follower Offset e (mm)', val: offsetMm, set: setOffsetMm, min: -25, max: 25 },
            { label: 'Base Radius R_b (mm)', val: Rb, set: setRb, min: 30, max: 70 },
            { label: 'Roller Radius R_f (mm)', val: Rf, set: setRf, min: 6, max: 18 },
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
        <svg viewBox="0 0 430 280" className="w-full max-w-xl" role="img" aria-label="Animated cam follower mechanism">
          {/* Offset guide axis */}
          <line x1={cx + offsetMm * sc} y1="20" x2={cx + offsetMm * sc} y2="255" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 3" />
          {/* Rotating cam */}
          <g transform={`rotate(${-thetaDeg} ${cx} ${cy})`}>
            <polygon
              className="fill-brand-500/25 stroke-brand-700 dark:stroke-brand-400"
              strokeWidth="2.5"
              points={prof.profile.map((p) => `${(cx + p.camX * sc).toFixed(1)},${(cy - p.camY * sc).toFixed(1)}`).join(' ')}
            />
            <line x1={cx} y1={cy} x2={cx} y2={cy - Rb * sc} className="stroke-brand-600" strokeDasharray="3 2" />
          </g>
          {/* Translating roller + stem */}
          <line
            x1={cx + offsetMm * sc}
            y1={cy - (y0 + currentSvaj.sMm) * sc}
            x2={cx + offsetMm * sc}
            y2="25"
            className="stroke-emerald-600"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle
            cx={cx + offsetMm * sc}
            cy={cy - (y0 + currentSvaj.sMm) * sc}
            r={Rf * sc}
            className="fill-amber-500/80 stroke-slate-900"
            strokeWidth="2"
          />
          <circle cx={cx} cy={cy} r="5" className="fill-slate-900 dark:fill-white" />
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Current Lift s</div>
            <div className="font-mono font-bold text-emerald-600">{currentSvaj.sMm.toFixed(2)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Max Pressure Angle</div>
            <div className={`font-mono font-bold ${prof.maxPressureAngleDeg > 30 ? 'text-rose-600' : 'text-brand-600'}`}>
              {prof.maxPressureAngleDeg.toFixed(1)}°
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Follower Velocity</div>
            <div className="font-mono font-bold">{(currentSvaj.vMmS / 1000).toFixed(3)} m/s</div>
          </div>
        </div>
      }
    />
  );
};
