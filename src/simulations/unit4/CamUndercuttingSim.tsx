import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { generateCamProfile, generateSvajProgram } from '../../solvers/unit4Solvers';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const CamUndercuttingSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [followerType, setFollowerType] = useState<'roller' | 'flat-faced'>('roller');
  const [Rb, setRb] = useState(22);
  const [Rf, setRf] = useState(14);
  const [riseDeg, setRiseDeg] = useState(55);

  const dwell = 180 - riseDeg;
  const svaj = useMemo(
    () =>
      generateSvajProgram({
        segments: [
          { type: 'rise', durationDeg: riseDeg, liftMm: 35, law: 'SHM' },
          { type: 'dwell', durationDeg: dwell, liftMm: 0, law: 'SHM' },
          { type: 'return', durationDeg: riseDeg, liftMm: 35, law: 'SHM' },
          { type: 'dwell', durationDeg: dwell, liftMm: 0, law: 'SHM' },
        ],
        omegaCamRadS: 10,
        stepDeg: 3,
      }),
    [riseDeg, dwell]
  );

  const prof = useMemo(
    () => generateCamProfile({ followerType, baseRadiusMm: Rb, rollerRadiusMm: Rf, svaj: svaj.samples }),
    [followerType, Rb, Rf, svaj]
  );

  const sc = 1.25;
  const cx = 215;
  const cy = 140;

  return (
    <SimulationShell
      id="u4-undercutting"
      title="Sim 4.7: Cam Undercutting & Curvature Cusp Visualizer"
      subtitle="Trigger and cure cam flank undercutting by inspecting pitch radius of curvature ρ_min vs roller radius R_f (or ρ_min > 0 for flat-faced)."
      equations={[
        followerType === 'roller'
          ? '\\text{No Undercut} \\iff \\rho_{\\text{pitch, min}} > R_f'
          : '\\text{No Undercut (Flat)} \\iff R_b + s(\\theta) + \\frac{d^2 s}{d\\theta^2} > 0',
      ]}
      warnings={prof.warnings}
      onReset={() => {
        setFollowerType('roller');
        setRb(22);
        setRf(14);
        setRiseDeg(55);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-2">
            {(['roller', 'flat-faced'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFollowerType(t)}
                className={`flex-1 rounded-lg py-1.5 font-semibold capitalize ${
                  followerType === t ? 'bg-brand-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          {[
            { label: 'Base Radius R_b (mm)', val: Rb, set: setRb, min: 15, max: 75 },
            ...(followerType === 'roller' ? [{ label: 'Roller Radius R_f (mm)', val: Rf, set: setRf, min: 4, max: 22 }] : []),
            { label: 'Rise Angle β (°)', val: riseDeg, set: setRiseDeg, min: 35, max: 130 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <span className="font-mono font-bold">{c.val}</span>
              </div>
              <input type="range" min={c.min} max={c.max} value={c.val} onChange={(e) => c.set(Number(e.target.value))} className="w-full accent-brand-600" />
            </label>
          ))}
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-2.5 text-[11px] text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
            <strong>Fix the Cusp Challenge:</strong> Increase Base Radius R_b from 22 mm upward until ρ_min clears R_f (or
            &gt; 0 for flat-faced) and the undercut warning turns green!
          </div>
        </div>
      }
      visualization={
        <svg viewBox="0 0 430 270" className="w-full max-w-xl" role="img" aria-label="Cam undercutting cusp visualization">
          <polygon
            className={prof.isUndercut ? 'fill-rose-500/20 stroke-rose-600' : 'fill-emerald-500/20 stroke-emerald-600'}
            strokeWidth="2.5"
            points={prof.profile.map((p) => `${(cx + p.camX * sc).toFixed(1)},${(cy - p.camY * sc).toFixed(1)}`).join(' ')}
          />
          {prof.profile
            .filter((p) => p.isUndercut)
            .map((p, idx) => (
              <circle key={idx} cx={cx + p.camX * sc} cy={cy - p.camY * sc} r="3" className="fill-rose-600" />
            ))}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Min Radius of Curvature ρ_min</div>
            <div className={`font-mono text-base font-extrabold ${prof.isUndercut ? 'text-rose-600' : 'text-emerald-600'}`}>
              {prof.minCurvatureRadiusMm.toFixed(2)} mm
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Cusp / Self-Intersection Check</div>
            <div className={`font-bold ${prof.isUndercut ? 'text-rose-600' : 'text-emerald-600'}`}>
              {prof.isUndercut ? 'UNDERCUTTING PRESENT' : 'Zero Undercutting (Safe)'}
            </div>
          </div>
        </div>
      }
    />
  );
};
