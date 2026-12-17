import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { CamMotionLaw, generateCamProfile, generateSvajProgram } from '../../solvers/unit4Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const PressureAngleSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [law, setLaw] = useState<CamMotionLaw>('SHM');
  const [Rb, setRb] = useState(40);
  const [offset, setOffset] = useState(0);
  const [riseDeg, setRiseDeg] = useState(75);
  const [lift, setLift] = useState(30);

  const dwell = Math.max(10, 180 - riseDeg);
  const svaj = useMemo(
    () =>
      generateSvajProgram({
        segments: [
          { type: 'rise', durationDeg: riseDeg, liftMm: lift, law },
          { type: 'dwell', durationDeg: dwell, liftMm: 0, law },
          { type: 'return', durationDeg: riseDeg, liftMm: lift, law },
          { type: 'dwell', durationDeg: dwell, liftMm: 0, law },
        ],
        omegaCamRadS: 10,
        stepDeg: 4,
      }),
    [riseDeg, dwell, lift, law]
  );

  const prof = useMemo(
    () => generateCamProfile({ followerType: 'roller', baseRadiusMm: Rb, rollerRadiusMm: 10, offsetMm: offset, svaj: svaj.samples }),
    [Rb, offset, svaj]
  );

  const maxPhiScale = 50;
  const pts = prof.profile
    .map((p) => {
      const x = 35 + (p.thetaDeg / 360) * 380;
      const y = 115 - Math.max(-maxPhiScale, Math.min(maxPhiScale, p.pressureAngleDeg)) * 1.8;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <SimulationShell
      id="u4-pressure-angle"
      title="Sim 4.4: Cam Pressure Angle Analyzer (±30° Side-Thrust Guard)"
      subtitle="Evaluate how base circle radius, rise angle β, and eccentricity offset e shape peak pressure angle φ."
      equations={['\\tan\\phi(\\theta) = \\frac{ds/d\\theta - e}{\\sqrt{(R_b+R_f)^2 - e^2} + s(\\theta)}, \\qquad |\\phi_{\\max}| \\le 30^\\circ']}
      warnings={prof.warnings}
      onReset={() => {
        setLaw('SHM');
        setRb(40);
        setOffset(0);
        setRiseDeg(75);
        setLift(30);
      }}
      onExportCsv={() =>
        downloadCsv(
          'pressure-angle-curve.csv',
          ['theta_deg', 'pressure_angle_deg'],
          prof.profile.map((p) => [p.thetaDeg, p.pressureAngleDeg.toFixed(3)])
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          <select value={law} onChange={(e) => setLaw(e.target.value as CamMotionLaw)} className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-900">
            <option value="SHM">SHM</option>
            <option value="Cycloidal">Cycloidal</option>
            <option value="UAD">UAD</option>
          </select>
          {[
            { label: 'Base Radius R_b (mm)', val: Rb, set: setRb, min: 20, max: 90 },
            { label: 'Follower Offset e (mm)', val: offset, set: setOffset, min: -20, max: 25 },
            { label: 'Rise Interval β (°)', val: riseDeg, set: setRiseDeg, min: 45, max: 140 },
            { label: 'Lift h (mm)', val: lift, set: setLift, min: 10, max: 45 },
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
        <svg viewBox="0 0 435 230" className="w-full max-w-xl" role="img" aria-label="Pressure angle across cycle with +/- 30 degree bounds">
          {/* Safe ±30° band */}
          <rect x="35" y={115 - 30 * 1.8} width="380" height={60 * 1.8} className="fill-emerald-500/10" />
          <line x1="35" y1={115 - 30 * 1.8} x2="415" y2={115 - 30 * 1.8} className="stroke-rose-500" strokeDasharray="4 3" />
          <line x1="35" y1={115 + 30 * 1.8} x2="415" y2={115 + 30 * 1.8} className="stroke-rose-500" strokeDasharray="4 3" />
          <line x1="35" y1="115" x2="415" y2="115" className="stroke-slate-400" />
          <polyline fill="none" className="stroke-brand-600" strokeWidth="2.5" points={pts} />
          <text x="40" y={115 - 32 * 1.8} className="fill-rose-600 text-[10px] font-bold">+30° Jamming Limit</text>
          <text x="40" y={115 + 36 * 1.8} className="fill-rose-600 text-[10px] font-bold">−30° Return Limit</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Peak Pressure Angle |φ|_max</div>
            <div className={`font-mono text-base font-extrabold ${prof.maxPressureAngleDeg > 30 ? 'text-rose-600' : 'text-emerald-600'}`}>
              {prof.maxPressureAngleDeg.toFixed(2)}°
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Design Recommendation</div>
            <div className="font-semibold">
              {prof.maxPressureAngleDeg > 30 ? 'Increase R_b or offset e toward +ds/dθ' : 'Within 30° industrial limit'}
            </div>
          </div>
        </div>
      }
    />
  );
};
