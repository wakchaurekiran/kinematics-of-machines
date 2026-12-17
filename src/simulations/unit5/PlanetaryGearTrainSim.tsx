import React, { useEffect, useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solvePlanetaryGearTrain } from '../../solvers/unit5Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const PlanetaryGearTrainSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [zSun, setZSun] = useState(24);
  const [zRing, setZRing] = useState(72);
  const [numPlanets, setNumPlanets] = useState(3);
  const [fixedMember, setFixedMember] = useState<'ring' | 'sun' | 'carrier'>('ring');
  const [inputRpm, setInputRpm] = useState(300);
  const [tSec, setTSec] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTSec((s) => s + dt * 0.25);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isRunning]);

  const res = useMemo(
    () => solvePlanetaryGearTrain({ sunTeeth: zSun, ringTeeth: zRing, fixedMember, inputRpm, numPlanets }),
    [zSun, zRing, fixedMember, inputRpm, numPlanets]
  );

  const cx = 200;
  const cy = 160;
  const scale = 135 / Math.max(zRing / 2, 20);
  const rSun = (zSun / 2) * scale;
  const rPlanet = (res.zPlanet / 2) * scale;
  const rRing = (zRing / 2) * scale;
  const rCarrier = rSun + rPlanet;

  const angSunDeg = res.omegaSunRpm * 6 * tSec;
  const angCarrierDeg = res.omegaCarrierRpm * 6 * tSec;
  const angRingDeg = res.omegaRingRpm * 6 * tSec;
  const angPlanetDeg = res.omegaPlanetAbsoluteRpm * 6 * tSec;

  return (
    <SimulationShell
      id="u5-planetary-train"
      title="Epicyclic / Planetary Gear Train & Willis Tabular Solver"
      subtitle="Configure Fixed Ring, Fixed Sun, or Fixed Carrier modes with live assembly & planet-spacing verification"
      equations={[
        'e = \\frac{\\omega_R - \\omega_C}{\\omega_S - \\omega_C} = -\\frac{Z_S}{Z_R}',
        'Z_R = Z_S + 2 Z_P, \\quad \\frac{Z_S + Z_R}{N_{\\text{planets}}} \\in \\mathbb{Z}',
      ]}
      warnings={res.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setTSec((s) => s + 0.05)}
      onReset={() => {
        setZSun(24);
        setZRing(72);
        setNumPlanets(3);
        setFixedMember('ring');
        setInputRpm(300);
        setTSec(0);
      }}
      onExportCsv={() =>
        downloadCsv(
          'planetary_gear_table.csv',
          ['Step', 'Carrier', 'Sun', 'Planet', 'Ring'],
          res.tableRows.map((r) => [r.step, r.carrier, r.sun, r.planet, r.ring])
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <span className="font-semibold">Fixed Reaction Member</span>
            <select
              value={fixedMember}
              onChange={(e) => setFixedMember(e.target.value as 'ring' | 'sun' | 'carrier')}
              className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="ring">Ring Fixed (Input: Sun, Output: Carrier)</option>
              <option value="sun">Sun Fixed (Input: Ring, Output: Carrier)</option>
              <option value="carrier">Carrier Fixed / Star Train (Input: Sun, Output: Ring)</option>
            </select>
          </label>
          <label className="block">
            <span className="font-semibold">Sun Teeth Z_S: {zSun}</span>
            <input type="range" min={12} max={48} step={2} value={zSun} onChange={(e) => setZSun(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Ring Teeth Z_R: {zRing} (Z_P = {res.zPlanet.toFixed(1)})</span>
            <input type="range" min={Math.max(36, zSun + 16)} max={108} step={2} value={zRing} onChange={(e) => setZRing(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="block">
              <span className="font-semibold">Planets N: {numPlanets}</span>
              <input type="range" min={2} max={5} value={numPlanets} onChange={(e) => setNumPlanets(Number(e.target.value))} className="mt-1 w-full" />
            </label>
            <label className="block">
              <span className="font-semibold">Input RPM: {inputRpm}</span>
              <input type="range" min={60} max={1200} step={60} value={inputRpm} onChange={(e) => setInputRpm(Number(e.target.value))} className="mt-1 w-full" />
            </label>
          </div>
        </div>
      }
      visualization={
        <div className="space-y-3">
          <svg viewBox="0 0 400 320" className="h-72 w-full rounded-lg bg-slate-950">
            {/* Ring gear */}
            <g transform={`rotate(${angRingDeg} ${cx} ${cy})`}>
              <circle cx={cx} cy={cy} r={rRing} fill="none" stroke={fixedMember === 'ring' ? '#f43f5e' : '#a78bfa'} strokeWidth={8} strokeDasharray="8 4" />
            </g>
            {/* Carrier Spider Arms */}
            {Array.from({ length: numPlanets }).map((_, i) => {
              const a = ((angCarrierDeg + (i * 360) / numPlanets) * Math.PI) / 180;
              const px = cx + rCarrier * Math.cos(a);
              const py = cy + rCarrier * Math.sin(a);
              return (
                <g key={i}>
                  <line x1={cx} y1={cy} x2={px} y2={py} stroke="#94a3b8" strokeWidth={3} />
                  <g transform={`rotate(${angPlanetDeg} ${px} ${py})`}>
                    <circle cx={px} cy={py} r={Math.max(4, rPlanet)} fill="#fbbf24" fillOpacity={0.28} stroke="#fbbf24" strokeWidth={2} />
                    <line x1={px} y1={py} x2={px + Math.max(4, rPlanet)} y2={py} stroke="#fbbf24" strokeWidth={1.5} />
                  </g>
                </g>
              );
            })}
            {/* Sun gear */}
            <g transform={`rotate(${angSunDeg} ${cx} ${cy})`}>
              <circle cx={cx} cy={cy} r={rSun} fill="#0284c7" fillOpacity={0.35} stroke={fixedMember === 'sun' ? '#f43f5e' : '#38bdf8'} strokeWidth={2} />
              <line x1={cx} y1={cy} x2={cx + rSun} y2={cy} stroke="#38bdf8" strokeWidth={2} />
            </g>
            <text x={12} y={20} fontSize={10} fill="#38bdf8">Sun: {res.omegaSunRpm.toFixed(1)} rpm</text>
            <text x={12} y={34} fontSize={10} fill="#fbbf24">Carrier: {res.omegaCarrierRpm.toFixed(1)} rpm</text>
            <text x={12} y={48} fontSize={10} fill="#a78bfa">Ring: {res.omegaRingRpm.toFixed(1)} rpm</text>
          </svg>

          {/* Willis Tabular Method Live Table */}
          <div className="overflow-x-auto rounded-lg border border-slate-200 text-[11px] dark:border-slate-800">
            <table className="w-full text-left">
              <thead className="bg-slate-100 font-bold dark:bg-slate-800">
                <tr>
                  <th className="px-2 py-1.5">Tabular Step</th>
                  <th className="px-2 py-1.5">Carrier C</th>
                  <th className="px-2 py-1.5">Sun S</th>
                  <th className="px-2 py-1.5">Planet P</th>
                  <th className="px-2 py-1.5">Ring R</th>
                </tr>
              </thead>
              <tbody>
                {res.tableRows.map((row) => (
                  <tr key={row.step} className="border-t border-slate-200 font-mono dark:border-slate-800">
                    <td className="px-2 py-1 font-sans font-semibold">{row.step}</td>
                    <td className="px-2 py-1">{row.carrier}</td>
                    <td className="px-2 py-1">{row.sun}</td>
                    <td className="px-2 py-1">{row.planet}</td>
                    <td className="px-2 py-1">{row.ring}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Speed Ratio</div>
            <div className="font-mono font-bold text-brand-700 dark:text-brand-300">{res.speedRatioInputToOutput.toFixed(3)} : 1</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Carrier Speed</div>
            <div className="font-mono font-bold">{res.omegaCarrierRpm.toFixed(1)} rpm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Planet Spin (Abs)</div>
            <div className="font-mono font-bold">{res.omegaPlanetAbsoluteRpm.toFixed(1)} rpm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Spacing Check</div>
            <div className={`font-bold ${res.equalPlanetSpacingOk ? 'text-emerald-600' : 'text-rose-600'}`}>
              {res.equalPlanetSpacingOk ? 'Symmetric OK' : 'Phase Conflict!'}
            </div>
          </div>
        </div>
      }
    />
  );
};
