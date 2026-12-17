import React, { useMemo, useState } from 'react';
import { Car, Gauge } from 'lucide-react';
import { solveAutomotiveDifferential, solveVehicleTransmissionCaseStudy } from '../solvers/unit5Solvers';

type VehiclePreset = 'motorcycle-5spd' | 'car-manual-5spd' | 'ev-planetary-final';

const GEAR_PRESETS: Record<
  VehiclePreset,
  {
    name: string;
    primaryRatio: number;
    finalDriveRatio: number;
    tireDiameterMm: number;
    gears: { label: string; ratio: number }[];
    notes: string;
  }
> = {
  'motorcycle-5spd': {
    name: 'Two-Wheeler Constant-Mesh Gearbox (5-Speed)',
    primaryRatio: 3.35,
    finalDriveRatio: 2.86, // Chain sprocket 40/14
    tireDiameterMm: 610,
    gears: [
      { label: '1st Gear', ratio: 2.64 },
      { label: '2nd Gear', ratio: 1.78 },
      { label: '3rd Gear', ratio: 1.32 },
      { label: '4th Gear', ratio: 1.04 },
      { label: '5th Overdrive', ratio: 0.89 },
    ],
    notes: 'Dog-clutch constant-mesh helical primary + roller chain final drive (no differential on single rear wheel).',
  },
  'car-manual-5spd': {
    name: 'Four-Wheeler 5-Speed Manual + Bevel Differential',
    primaryRatio: 1.0,
    finalDriveRatio: 4.1,
    tireDiameterMm: 635,
    gears: [
      { label: '1st Gear', ratio: 3.65 },
      { label: '2nd Gear', ratio: 2.05 },
      { label: '3rd Gear', ratio: 1.35 },
      { label: '4th Direct (Reverted)', ratio: 1.0 },
      { label: '5th Overdrive', ratio: 0.78 },
    ],
    notes: 'Synchronizer-engaged reverted layshaft transmission feeding a bevel crown-and-pinion differential.',
  },
  'ev-planetary-final': {
    name: 'Planetary Automatic / EV Two-Stage Reduction + Differential',
    primaryRatio: 1.0,
    finalDriveRatio: 3.9,
    tireDiameterMm: 650,
    gears: [
      { label: 'Low (Carrier Output, Ring Fixed)', ratio: 2.5 },
      { label: 'Drive Direct (Clutch Locked 1:1)', ratio: 1.0 },
      { label: 'Overdrive (Sun Fixed, Ring Driven)', ratio: 0.72 },
    ],
    notes: 'Ravigneaux/Simpson epicyclic cluster feeding rear differential.',
  },
};

export const CaseStudy5Transmissions: React.FC = () => {
  const [preset, setPreset] = useState<VehiclePreset>('car-manual-5spd');
  const [gearIdx, setGearIdx] = useState<number>(2);
  const [engineRpm, setEngineRpm] = useState<number>(3000);
  const [turnRadiusMm, setTurnRadiusMm] = useState<number>(9000);

  const cfg = GEAR_PRESETS[preset];
  const safeGear = cfg.gears[Math.min(gearIdx, cfg.gears.length - 1)] ?? cfg.gears[0];

  const speedRes = useMemo(
    () =>
      solveVehicleTransmissionCaseStudy({
        engineRpm,
        primaryRatio: cfg.primaryRatio,
        gearRatio: safeGear.ratio,
        finalDriveRatio: cfg.finalDriveRatio,
        tireOuterDiameterMm: cfg.tireDiameterMm,
      }),
    [engineRpm, cfg, safeGear]
  );

  const diffRes = useMemo(
    () =>
      solveAutomotiveDifferential({
        propellerRpm: speedRes.gearboxOutputRpm,
        finalDriveRatio: cfg.finalDriveRatio,
        trackWidthMm: 1520,
        turnRadiusMm,
        straightAhead: preset === 'motorcycle-5spd',
      }),
    [speedRes.gearboxOutputRpm, cfg.finalDriveRatio, turnRadiusMm, preset]
  );

  return (
    <section className="space-y-4 rounded-xl border border-indigo-200 bg-white p-6 shadow-sm dark:border-indigo-900 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1 rounded bg-indigo-100 px-2 py-0.5 text-[11px] font-bold uppercase text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
            <Car className="h-3.5 w-3.5" /> Advanced Case Study 5 • Unit V (Lecture 45)
          </span>
          <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
            Two-Wheeler & Four-Wheeler Transmission Systems & Differential
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Explore constant-mesh motorcycle gearboxes, manual reverted car transmissions, planetary automatic trains, and cornering wheel-speed division.
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-3 rounded-lg bg-slate-50 p-4 text-xs dark:bg-slate-950/60">
          <label className="block font-semibold">
            Transmission Architecture
            <select
              value={preset}
              onChange={(e) => {
                setPreset(e.target.value as VehiclePreset);
                setGearIdx(1);
              }}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="motorcycle-5spd">Motorcycle 5-Speed Constant-Mesh</option>
              <option value="car-manual-5spd">Car 5-Speed Manual + Differential</option>
              <option value="ev-planetary-final">Planetary Automatic Transmission</option>
            </select>
          </label>

          <div>
            <span className="font-semibold">Selected Gear</span>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {cfg.gears.map((g, i) => (
                <button
                  key={g.label}
                  type="button"
                  onClick={() => setGearIdx(i)}
                  className={`rounded border px-2 py-1 font-bold ${
                    safeGear.label === g.label
                      ? 'border-brand-600 bg-brand-600 text-white'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {g.label} ({g.ratio}:1)
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="font-semibold">Engine Speed: {engineRpm} rpm</span>
            <input type="range" min={1000} max={8000} step={250} value={engineRpm} onChange={(e) => setEngineRpm(Number(e.target.value))} className="mt-1 w-full" />
          </label>

          {preset !== 'motorcycle-5spd' && (
            <label className="block">
              <span className="font-semibold">Right-Turn Radius R: {turnRadiusMm} mm</span>
              <input type="range" min={3000} max={20000} step={500} value={turnRadiusMm} onChange={(e) => setTurnRadiusMm(Number(e.target.value))} className="mt-1 w-full" />
            </label>
          )}
        </div>

        <div className="space-y-4 lg:col-span-2">
          <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300">
            <strong>Architecture Note:</strong> {cfg.notes} (Primary ratio = {cfg.primaryRatio}:1, Final drive = {cfg.finalDriveRatio}:1, Tire Ø = {cfg.tireDiameterMm} mm).
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-slate-500">Overall Reduction</div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white">{speedRes.overallRatio.toFixed(2)} : 1</div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-slate-500">Mean Wheel Speed</div>
              <div className="text-lg font-extrabold text-brand-600">{speedRes.wheelRpm.toFixed(1)} rpm</div>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900 dark:bg-emerald-950/40">
              <div className="flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                <Gauge className="h-3.5 w-3.5" /> Theoretical Road Speed
              </div>
              <div className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300">
                {speedRes.vehicleSpeedKmH.toFixed(1)} km/h
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-slate-500">Torque Gain (Ideal)</div>
              <div className="text-lg font-extrabold text-amber-600">{speedRes.overallRatio.toFixed(2)}×</div>
            </div>
          </div>

          {preset !== 'motorcycle-5spd' && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/50">
              <div className="font-bold text-slate-900 dark:text-white">Cornering Differential Split (W = 1520 mm, R = {(turnRadiusMm / 1000).toFixed(1)} m)</div>
              <div className="mt-1 flex flex-wrap gap-4 font-mono">
                <span>Outer Left Wheel: <strong>{diffRes.leftWheelRpm.toFixed(1)} rpm</strong></span>
                <span>Inner Right Wheel: <strong>{diffRes.rightWheelRpm.toFixed(1)} rpm</strong></span>
                <span>Crown Avg: <strong>{diffRes.carrierRpm.toFixed(1)} rpm</strong></span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
