import React, { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { CamMotionLaw, generateCamProfile, generateSvajProgram } from '../solvers/unit4Solvers';

export const CaseStudy4BottleFilling: React.FC = () => {
  const [law, setLaw] = useState<CamMotionLaw>('Cycloidal');
  const [camRpm, setCamRpm] = useState(60); // 1 bottle/sec = 60 bottles/min
  const [liftMm, setLiftMm] = useState(80);
  const [riseDeg, setRiseDeg] = useState(70);
  const [fillDwellDeg, setFillDwellDeg] = useState(140);
  const [returnDeg, setReturnDeg] = useState(70);
  const [Rb, setRb] = useState(95);

  const indexDwellDeg = Math.max(0, 360 - riseDeg - fillDwellDeg - returnDeg);
  const omega = (2 * Math.PI * camRpm) / 60;
  const cycleTimeSec = 60 / camRpm;
  const bottlesPerHour = camRpm * 60;
  const fillWindowSec = (fillDwellDeg / 360) * cycleTimeSec;

  const svaj = useMemo(
    () =>
      generateSvajProgram({
        segments: [
          { type: 'return', durationDeg: riseDeg, liftMm: 0, law }, // wait: nozzle lowers into bottle (0->80 drop or lift down-dwell-up): model stroke 0 -> liftMm -> dwell -> 0!
        ].length
          ? [
              { type: 'rise' as const, durationDeg: riseDeg, liftMm, law },
              { type: 'dwell' as const, durationDeg: fillDwellDeg, liftMm: 0, law },
              { type: 'return' as const, durationDeg: returnDeg, liftMm, law },
              { type: 'dwell' as const, durationDeg: indexDwellDeg, liftMm: 0, law },
            ]
          : [],
        omegaCamRadS: omega,
        stepDeg: 5,
      }),
    [riseDeg, fillDwellDeg, returnDeg, indexDwellDeg, liftMm, law, omega]
  );

  const camProf = useMemo(
    () =>
      generateCamProfile({
        followerType: 'roller',
        baseRadiusMm: Rb,
        rollerRadiusMm: 15,
        offsetMm: 0,
        svaj: svaj.samples,
      }),
    [Rb, svaj]
  );

  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold uppercase text-amber-800 dark:bg-amber-950 dark:text-amber-300">
            Advanced Case Study 4 (Syllabus-Mandated • CO4)
          </span>
          <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
            Automated Bottle-Filling Plant: Synchronized Cam Nozzle & Conveyor Timing
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Coordinate nozzle lowering/lifting rise ({riseDeg}°), filling top dwell ({fillDwellDeg}°), nozzle retraction (
            {returnDeg}°), and conveyor indexing bottom dwell ({indexDwellDeg}°). Evaluate SVAJ jerk, pressure angle φ,
            and production throughput.
          </p>
        </div>

        <a
          href="https://mechsim.dev/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-100 dark:border-brand-800 dark:bg-brand-950/60 dark:text-brand-300"
        >
          Open CamLab (GPL-3.0 External) <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-2.5 text-xs lg:col-span-5">
          <label className="block">
            <span className="text-slate-500">Nozzle Cam Motion Law</span>
            <select value={law} onChange={(e) => setLaw(e.target.value as CamMotionLaw)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-900">
              <option value="Cycloidal">Cycloidal (Recommended — Zero End Shock)</option>
              <option value="SHM">SHM (Moderate Speed)</option>
              <option value="UAD">UAD (Minimum Peak Accel)</option>
            </select>
          </label>
          {[
            { label: 'Line Speed (Cam rpm = bottles/min)', val: camRpm, set: setCamRpm, min: 20, max: 180 },
            { label: 'Nozzle Travel Stroke h (mm)', val: liftMm, set: setLiftMm, min: 40, max: 120 },
            { label: 'Cam Base Radius R_b (mm)', val: Rb, set: setRb, min: 55, max: 150 },
            { label: 'Nozzle Stroke Duration β₁ (°)', val: riseDeg, set: setRiseDeg, min: 40, max: 100 },
            { label: 'Filling Station Dwell β₂ (°)', val: fillDwellDeg, set: setFillDwellDeg, min: 60, max: 180 },
            { label: 'Retraction Duration β₃ (°)', val: returnDeg, set: setReturnDeg, min: 40, max: 100 },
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

        <div className="space-y-4 lg:col-span-7">
          {/* Synchronized Timing Wheel & Metrics */}
          <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-slate-500">Theoretical Capacity</div>
              <div className="font-mono text-lg font-extrabold text-brand-600">{bottlesPerHour} bph</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-slate-500">Net Filling Time / Bottle</div>
              <div className="font-mono text-lg font-extrabold text-emerald-600">{fillWindowSec.toFixed(2)} s</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-slate-500">Conveyor Indexing Dwell</div>
              <div className="font-mono text-lg font-extrabold">{indexDwellDeg}°</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-slate-500">Max Pressure Angle φ</div>
              <div className={`font-mono text-base font-bold ${camProf.maxPressureAngleDeg > 30 ? 'text-rose-600' : 'text-emerald-600'}`}>
                {camProf.maxPressureAngleDeg.toFixed(1)}°
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-slate-500">Peak Nozzle Accel</div>
              <div className="font-mono text-base font-bold">{(svaj.peakAccelMmS2 / 1000).toFixed(2)} m/s²</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="text-slate-500">Peak Nozzle Jerk</div>
              <div className="font-mono text-base font-bold">{(svaj.peakJerkMmS3 / 1000).toFixed(1)} m/s³</div>
            </div>
          </div>

          {/* Timing Cycle Bar */}
          <div className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
            <div className="mb-2 font-bold">Synchronized 360° Cycle Timing Allocation</div>
            <div className="flex h-7 w-full overflow-hidden rounded-lg font-mono text-[10px] font-bold text-white">
              <div style={{ width: `${(riseDeg / 360) * 100}%` }} className="flex items-center justify-center bg-brand-600">
                Rise {riseDeg}°
              </div>
              <div style={{ width: `${(fillDwellDeg / 360) * 100}%` }} className="flex items-center justify-center bg-emerald-600">
                Fill Dwell {fillDwellDeg}°
              </div>
              <div style={{ width: `${(returnDeg / 360) * 100}%` }} className="flex items-center justify-center bg-amber-500">
                Retract {returnDeg}°
              </div>
              <div style={{ width: `${(indexDwellDeg / 360) * 100}%` }} className="flex items-center justify-center bg-slate-600">
                Index {indexDwellDeg}°
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
