import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { CamMotionLaw, generateSvajProgram } from '../../solvers/unit4Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const SvajDiagramSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [law, setLaw] = useState<CamMotionLaw>('Cycloidal');
  const [lift, setLift] = useState(30);
  const [riseDeg, setRiseDeg] = useState(90);
  const [dwellDeg, setDwellDeg] = useState(90);
  const [returnDeg, setReturnDeg] = useState(90);
  const [rpm, setRpm] = useState(120);

  const dwellEnd = Math.max(0, 360 - riseDeg - dwellDeg - returnDeg);
  const omega = (2 * Math.PI * rpm) / 60;

  const svaj = useMemo(
    () =>
      generateSvajProgram({
        segments: [
          { type: 'rise', durationDeg: riseDeg, liftMm: lift, law },
          { type: 'dwell', durationDeg: dwellDeg, liftMm: 0, law },
          { type: 'return', durationDeg: returnDeg, liftMm: lift, law },
          { type: 'dwell', durationDeg: dwellEnd, liftMm: 0, law },
        ],
        omegaCamRadS: omega,
        stepDeg: 4,
      }),
    [riseDeg, dwellDeg, returnDeg, dwellEnd, lift, law, omega]
  );

  const reset = () => {
    setLaw('Cycloidal');
    setLift(30);
    setRiseDeg(90);
    setDwellDeg(90);
    setReturnDeg(90);
    setRpm(120);
  };

  const maxV = Math.max(1, svaj.peakVelocityMmS);
  const maxA = Math.max(1, svaj.peakAccelMmS2);
  const maxJ = Math.max(1, svaj.peakJerkMmS3);

  const mapPts = (getVal: (p: (typeof svaj.samples)[0]) => number, baseline: number, amp: number, maxAbs: number) =>
    svaj.samples
      .map((p) => `${(35 + (p.thetaDeg / 360) * 395).toFixed(1)},${(baseline - (getVal(p) / maxAbs) * amp).toFixed(1)}`)
      .join(' ');

  return (
    <SimulationShell
      id="u4-svaj-diagram"
      title="Sim 4.2: S–V–A–J Displacement, Velocity, Acceleration & Jerk Generator"
      subtitle="Build custom rise-dwell-return motion programs and inspect S, V, A, and J continuity across transitions."
      equations={[
        's(\\theta), \\quad v = \\omega\\frac{ds}{d\\theta}, \\quad a = \\omega^2\\frac{d^2s}{d\\theta^2}, \\quad j = \\omega^3\\frac{d^3s}{d\\theta^3}',
      ]}
      warnings={svaj.warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'cam-svaj-curves.csv',
          ['theta_deg', 's_mm', 'v_mms', 'a_mms2', 'j_mms3'],
          svaj.samples.map((p) => [p.thetaDeg, p.sMm.toFixed(3), p.vMmS.toFixed(2), p.aMmS2.toFixed(1), p.jMmS3.toFixed(0)])
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          <label className="block">
            <span className="text-slate-500">Follower Motion Law</span>
            <select value={law} onChange={(e) => setLaw(e.target.value as CamMotionLaw)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-900">
              <option value="Cycloidal">Cycloidal (Zero Boundary Accel)</option>
              <option value="SHM">Simple Harmonic Motion (SHM)</option>
              <option value="UAD">Uniform Accel-Decel (UAD)</option>
              <option value="UV">Uniform Velocity (UV)</option>
            </select>
          </label>
          {[
            { label: 'Total Lift h (mm)', val: lift, set: setLift, min: 10, max: 60 },
            { label: 'Rise β₁ (°)', val: riseDeg, set: setRiseDeg, min: 40, max: 160 },
            { label: 'Top Dwell β₂ (°)', val: dwellDeg, set: setDwellDeg, min: 0, max: 140 },
            { label: 'Return β₃ (°)', val: returnDeg, set: setReturnDeg, min: 40, max: 160 },
            { label: 'Cam Speed (rpm)', val: rpm, set: setRpm, min: 30, max: 600 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <span className="font-mono font-bold">{c.val}</span>
              </div>
              <input type="range" min={c.min} max={c.max} value={c.val} onChange={(e) => c.set(Number(e.target.value))} className="w-full accent-brand-600" />
            </label>
          ))}
          <div className="rounded bg-slate-100 p-2 font-mono text-[11px] dark:bg-slate-800">
            Bottom Dwell β₄ = {dwellEnd}°
          </div>
        </div>
      }
      visualization={
        <svg viewBox="0 0 445 275" className="w-full max-w-2xl" role="img" aria-label="SVAJ stacked cam motion diagrams">
          <text x="38" y="16" className="fill-brand-700 text-[10px] font-bold dark:fill-brand-300">S — Displacement (mm)</text>
          <polyline fill="none" className="stroke-brand-600" strokeWidth="2.2" points={mapPts((p) => p.sMm, 58, 36, Math.max(1, lift))} />

          <line x1="35" y1="102" x2="430" y2="102" className="stroke-slate-300 dark:stroke-slate-700" />
          <text x="38" y="76" className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">V — Velocity (mm/s)</text>
          <polyline fill="none" className="stroke-emerald-600" strokeWidth="2.2" points={mapPts((p) => p.vMmS, 102, 22, maxV)} />

          <line x1="35" y1="168" x2="430" y2="168" className="stroke-slate-300 dark:stroke-slate-700" />
          <text x="38" y="140" className="fill-amber-700 text-[10px] font-bold dark:fill-amber-300">A — Acceleration (mm/s²)</text>
          <polyline fill="none" className="stroke-amber-500" strokeWidth="2.2" points={mapPts((p) => p.aMmS2, 168, 22, maxA)} />

          <line x1="35" y1="234" x2="430" y2="234" className="stroke-slate-300 dark:stroke-slate-700" />
          <text x="38" y="206" className="fill-rose-700 text-[10px] font-bold dark:fill-rose-300">J — Jerk (mm/s³)</text>
          <polyline fill="none" className="stroke-rose-600" strokeWidth="2" points={mapPts((p) => p.jMmS3, 234, 22, maxJ)} />
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Peak Velocity |V|</div>
            <div className="font-mono font-bold text-emerald-600">{(svaj.peakVelocityMmS / 1000).toFixed(3)} m/s</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Peak Acceleration |A|</div>
            <div className="font-mono font-bold text-amber-600">{(svaj.peakAccelMmS2 / 1000).toFixed(2)} m/s²</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Peak Jerk |J|</div>
            <div className="font-mono font-bold text-rose-600">{(svaj.peakJerkMmS3 / 1000).toFixed(1)} m/s³</div>
          </div>
        </div>
      }
    />
  );
};
