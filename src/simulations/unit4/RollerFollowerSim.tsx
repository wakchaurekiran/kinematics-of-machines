import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { generateCamProfile, generateSvajProgram } from '../../solvers/unit4Solvers';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const RollerFollowerSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [Rb, setRb] = useState(40);
  const [Rf, setRf] = useState(12);
  const [lift, setLift] = useState(25);
  const [offset, setOffset] = useState(0);

  const svaj = useMemo(
    () =>
      generateSvajProgram({
        segments: [
          { type: 'rise', durationDeg: 100, liftMm: lift, law: 'SHM' },
          { type: 'dwell', durationDeg: 80, liftMm: 0, law: 'SHM' },
          { type: 'return', durationDeg: 100, liftMm: lift, law: 'SHM' },
          { type: 'dwell', durationDeg: 80, liftMm: 0, law: 'SHM' },
        ],
        omegaCamRadS: 10,
        stepDeg: 6,
      }),
    [lift]
  );

  const prof = useMemo(
    () => generateCamProfile({ followerType: 'roller', baseRadiusMm: Rb, rollerRadiusMm: Rf, offsetMm: offset, svaj: svaj.samples }),
    [Rb, Rf, offset, svaj]
  );

  const sc = 1.25;
  const cx = 215;
  const cy = 140;

  return (
    <SimulationShell
      id="u4-roller-follower"
      title="Sim 4.6: Roller Follower Geometry, Prime Circle & Pitch-to-Cam Surface Offset"
      subtitle="Inspect how roller radius R_f shifts the inner cam flank inward normal from the trace-point pitch curve."
      equations={['R_p = R_b + R_f, \\qquad \\vec{R}_{\\text{cam}} = \\vec{R}_{\\text{pitch}} - R_f\\hat{n}']}
      warnings={prof.warnings}
      onReset={() => {
        setRb(40);
        setRf(12);
        setLift(25);
        setOffset(0);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          {[
            { label: 'Base Radius R_b (mm)', val: Rb, set: setRb, min: 20, max: 75 },
            { label: 'Roller Radius R_f (mm)', val: Rf, set: setRf, min: 4, max: 25 },
            { label: 'Lift h (mm)', val: lift, set: setLift, min: 10, max: 40 },
            { label: 'Offset e (mm)', val: offset, set: setOffset, min: -20, max: 20 },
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
        <svg viewBox="0 0 430 280" className="w-full max-w-xl" role="img" aria-label="Roller pitch curve vs cam envelope">
          <circle cx={cx} cy={cy} r={Rb * sc} className="fill-none stroke-slate-300 dark:stroke-slate-700" strokeDasharray="3 3" />
          <circle cx={cx} cy={cy} r={(Rb + Rf) * sc} className="fill-none stroke-emerald-400/50" strokeDasharray="3 3" />
          <polygon
            fill="none"
            className="stroke-emerald-600"
            strokeDasharray="4 2"
            strokeWidth="1.8"
            points={prof.profile.map((p) => `${(cx + p.pitchX * sc).toFixed(1)},${(cy - p.pitchY * sc).toFixed(1)}`).join(' ')}
          />
          <polygon
            className="fill-brand-500/20 stroke-brand-700"
            strokeWidth="2.5"
            points={prof.profile.map((p) => `${(cx + p.camX * sc).toFixed(1)},${(cy - p.camY * sc).toFixed(1)}`).join(' ')}
          />
          <circle cx={cx} cy={cy - (Rb + Rf) * sc} r={Rf * sc} className="fill-amber-500/40 stroke-amber-600" strokeWidth="2" />
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Prime Circle R_p</div>
            <div className="font-mono font-bold text-emerald-600">{prof.primeRadiusMm} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Max φ</div>
            <div className="font-mono font-bold">{prof.maxPressureAngleDeg.toFixed(1)}°</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Min Pitch ρ_min</div>
            <div className={`font-mono font-bold ${prof.isUndercut ? 'text-rose-600' : 'text-brand-600'}`}>
              {prof.minCurvatureRadiusMm.toFixed(1)} mm
            </div>
          </div>
        </div>
      }
    />
  );
};
