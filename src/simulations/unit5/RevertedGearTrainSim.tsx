import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveRevertedGearTrain } from '../../solvers/unit5Solvers';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const RevertedGearTrainSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [m1, setM1] = useState(4);
  const [m2, setM2] = useState(4);
  const [z1, setZ1] = useState(20);
  const [z2, setZ2] = useState(60);
  const [z3, setZ3] = useState(24);
  const [rpm, setRpm] = useState(1600);

  const res = useMemo(
    () => solveRevertedGearTrain({ moduleStage1Mm: m1, moduleStage2Mm: m2, z1, z2, z3, inputRpm: rpm }),
    [m1, m2, z1, z2, z3, rpm]
  );

  return (
    <SimulationShell
      id="u5-reverted-train"
      title="Reverted (Coaxial) Gear Train Solver"
      subtitle="Enforce coaxial shaft alignment C₁ = C₂ to synthesize Z₄ = (m₁/m₂)(Z₁ + Z₂) − Z₃ for gearboxes"
      equations={['C = \\frac{m_1(Z_1 + Z_2)}{2} = \\frac{m_2(Z_3 + Z_4)}{2} \\implies Z_4 = \\frac{m_1}{m_2}(Z_1+Z_2) - Z_3']}
      warnings={res.warnings}
      onReset={() => {
        setM1(4);
        setM2(4);
        setZ1(20);
        setZ2(60);
        setZ3(24);
        setRpm(1600);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="grid grid-cols-2 gap-2 text-xs">
          <label className="block">
            <span className="font-semibold">Stage 1 Mod m₁: {m1} mm</span>
            <input type="range" min={2} max={8} step={1} value={m1} onChange={(e) => setM1(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Stage 2 Mod m₂: {m2} mm</span>
            <input type="range" min={2} max={8} step={1} value={m2} onChange={(e) => setM2(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Input Pinion Z₁: {z1}</span>
            <input type="range" min={12} max={40} value={z1} onChange={(e) => setZ1(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Counter Gear Z₂: {z2}</span>
            <input type="range" min={24} max={80} value={z2} onChange={(e) => setZ2(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Counter Pinion Z₃: {z3}</span>
            <input type="range" min={12} max={45} value={z3} onChange={(e) => setZ3(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Input RPM: {rpm}</span>
            <input type="range" min={400} max={3000} step={100} value={rpm} onChange={(e) => setRpm(Number(e.target.value))} className="mt-1 w-full" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 440 240" className="h-60 w-full rounded-lg bg-slate-950">
          {/* Coaxial centerline */}
          <line x1={30} y1={75} x2={410} y2={75} stroke="#475569" strokeDasharray="6 4" strokeWidth={1.2} />
          <line x1={40} y1={75} x2={180} y2={75} stroke="#38bdf8" strokeWidth={5} />
          <line x1={260} y1={75} x2={400} y2={75} stroke="#34d399" strokeWidth={5} />
          {/* Countershaft below */}
          <line x1={120} y1={170} x2={340} y2={170} stroke="#fbbf24" strokeWidth={5} />
          <rect x={150} y={50} width={16} height={50} fill="#38bdf8" rx={2} />
          <rect x={150} y={120} width={16} height={100} fill="#fbbf24" rx={2} />
          <rect x={285} y={145} width={16} height={50} fill="#fbbf24" rx={2} />
          <rect x={285} y={50} width={16} height={50} fill="#34d399" rx={2} />
          <text x={50} y={40} fontSize={10} fill="#38bdf8">Coaxial Input (Z₁={z1})</text>
          <text x={270} y={40} fontSize={10} fill="#34d399">Coaxial Output (Z₄={res.z4Computed.toFixed(1)})</text>
          <text x={155} y={232} fontSize={10} fill="#fbbf24">Center Distance C = {res.centerDistanceMm.toFixed(1)} mm</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Required Gear Z₄</div>
            <div className={`font-mono font-bold ${res.isExactInteger ? 'text-emerald-600' : 'text-amber-600'}`}>
              {res.z4Computed.toFixed(res.isExactInteger ? 0 : 2)} teeth
            </div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Center Distance C</div>
            <div className="font-mono font-bold">{res.centerDistanceMm.toFixed(1)} mm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Output Speed</div>
            <div className="font-mono font-bold text-brand-700 dark:text-brand-300">{res.outputRpm.toFixed(1)} rpm</div>
          </div>
        </div>
      }
    />
  );
};
