import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { CamMotionLaw, FollowerType, generateCamProfile, generateSvajProgram } from '../../solvers/unit4Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const CamProfileSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [followerType, setFollowerType] = useState<FollowerType>('roller');
  const [law, setLaw] = useState<CamMotionLaw>('Cycloidal');
  const [Rb, setRb] = useState(45);
  const [Rf, setRf] = useState(10);
  const [lift, setLift] = useState(25);
  const [riseDeg, setRiseDeg] = useState(100);

  const returnDeg = riseDeg;
  const dwellTop = Math.max(20, Math.round((360 - 2 * riseDeg) / 2));
  const dwellBot = 360 - 2 * riseDeg - dwellTop;

  const svaj = useMemo(
    () =>
      generateSvajProgram({
        segments: [
          { type: 'rise', durationDeg: riseDeg, liftMm: lift, law },
          { type: 'dwell', durationDeg: dwellTop, liftMm: 0, law },
          { type: 'return', durationDeg: returnDeg, liftMm: lift, law },
          { type: 'dwell', durationDeg: dwellBot, liftMm: 0, law },
        ],
        omegaCamRadS: 10,
        stepDeg: 5,
      }),
    [riseDeg, dwellTop, returnDeg, dwellBot, lift, law]
  );

  const profileRes = useMemo(
    () =>
      generateCamProfile({
        followerType,
        baseRadiusMm: Rb,
        rollerRadiusMm: Rf,
        offsetMm: 0,
        svaj: svaj.samples,
      }),
    [followerType, Rb, Rf, svaj]
  );

  const reset = () => {
    setFollowerType('roller');
    setLaw('Cycloidal');
    setRb(45);
    setRf(10);
    setLift(25);
    setRiseDeg(100);
  };

  const cx = 215;
  const cy = 140;
  const sc = 1.25;

  return (
    <SimulationShell
      id="u4-cam-profile"
      title="Sim 4.1: Analytical Disk Cam Profile Generator (Knife-Edge / Roller / Flat-Faced)"
      subtitle="Compute exact pitch curve and CNC cam surface coordinates from base radius, lift, follower type, and motion law."
      equations={[
        'R_p = R_b + R_f, \\qquad \\phi = \\tan^{-1}\\!\\left(\\frac{ds/d\\theta}{R_p + s}\\right)',
      ]}
      warnings={[...svaj.warnings, ...profileRes.warnings]}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'cam-cnc-profile.csv',
          ['CamAngle_deg', 'Lift_mm', 'CamX_mm', 'CamY_mm', 'PressureAngle_deg', 'CurvatureRadius_mm'],
          profileRes.profile.map((p, idx) => [
            p.thetaDeg,
            svaj.samples[idx]?.sMm.toFixed(3) ?? '0',
            p.camX.toFixed(3),
            p.camY.toFixed(3),
            p.pressureAngleDeg.toFixed(2),
            p.curvatureRadiusMm.toFixed(2),
          ])
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          <div className="flex gap-1">
            {(['knife-edge', 'roller', 'flat-faced'] as const).map((ft) => (
              <button
                key={ft}
                type="button"
                onClick={() => setFollowerType(ft)}
                className={`flex-1 rounded-lg py-1.5 text-[11px] font-semibold capitalize ${
                  followerType === ft ? 'bg-brand-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                {ft}
              </button>
            ))}
          </div>

          <label className="block">
            <span className="text-slate-500">Motion Law</span>
            <select value={law} onChange={(e) => setLaw(e.target.value as CamMotionLaw)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-900">
              <option value="Cycloidal">Cycloidal (Smooth High Speed)</option>
              <option value="SHM">Simple Harmonic Motion (SHM)</option>
              <option value="UAD">Uniform Accel-Decel (UAD)</option>
              <option value="UV">Uniform Velocity (Low Speed Only)</option>
            </select>
          </label>

          {[
            { label: 'Base Radius R_b (mm)', val: Rb, set: setRb, min: 20, max: 80 },
            ...(followerType === 'roller' ? [{ label: 'Roller Radius R_f (mm)', val: Rf, set: setRf, min: 4, max: 22 }] : []),
            { label: 'Follower Lift h (mm)', val: lift, set: setLift, min: 10, max: 45 },
            { label: 'Rise Angle β (°)', val: riseDeg, set: setRiseDeg, min: 50, max: 140 },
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
        <svg viewBox="0 0 430 280" className="w-full max-w-xl" role="img" aria-label="Generated disk cam surface profile">
          {/* Base & Prime circles */}
          <circle cx={cx} cy={cy} r={Rb * sc} className="fill-none stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 3" />
          {followerType === 'roller' && (
            <polygon
              fill="none"
              className="stroke-emerald-500/60"
              strokeDasharray="3 3"
              strokeWidth="1.5"
              points={profileRes.profile.map((p) => `${(cx + p.pitchX * sc).toFixed(1)},${(cy - p.pitchY * sc).toFixed(1)}`).join(' ')}
            />
          )}
          <polygon
            className="fill-brand-500/20 stroke-brand-700 dark:stroke-brand-400"
            strokeWidth="2.5"
            points={profileRes.profile.map((p) => `${(cx + p.camX * sc).toFixed(1)},${(cy - p.camY * sc).toFixed(1)}`).join(' ')}
          />
          <circle cx={cx} cy={cy} r="5" className="fill-slate-900 dark:fill-white" />
          <text x="16" y="24" className="fill-brand-700 text-[11px] font-bold dark:fill-brand-300">Solid Blue: Actual Cam Surface</text>
          {followerType === 'roller' && (
            <text x="16" y="40" className="fill-emerald-600 text-[11px] font-bold">Dashed Green: Roller Pitch Curve</text>
          )}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Prime Radius R_p</div>
            <div className="font-mono font-bold">{profileRes.primeRadiusMm} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Max Pressure Angle φ</div>
            <div className={`font-mono font-bold ${profileRes.maxPressureAngleDeg > 30 ? 'text-rose-600' : 'text-emerald-600'}`}>
              {profileRes.maxPressureAngleDeg.toFixed(1)}°
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Min Curvature ρ_min</div>
            <div className="font-mono font-bold">{profileRes.minCurvatureRadiusMm.toFixed(1)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Undercut Status</div>
            <div className={`font-bold ${profileRes.isUndercut ? 'text-rose-600' : 'text-emerald-600'}`}>
              {profileRes.isUndercut ? 'UNDERCUT!' : 'Smooth / Valid'}
            </div>
          </div>
        </div>
      }
    />
  );
};
