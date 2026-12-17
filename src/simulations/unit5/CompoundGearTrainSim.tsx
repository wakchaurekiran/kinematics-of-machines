import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveSimpleOrCompoundTrain } from '../../solvers/unit5Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const CompoundGearTrainSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [z1, setZ1] = useState(20);
  const [z2, setZ2] = useState(50);
  const [z3, setZ3] = useState(18);
  const [z4, setZ4] = useState(45);
  const [inputRpm, setInputRpm] = useState(1500);

  const res = useMemo(
    () =>
      solveSimpleOrCompoundTrain({
        stages: [
          { driverTeeth: z1, drivenTeeth: z2 },
          { driverTeeth: z3, drivenTeeth: z4 },
        ],
        inputRpm,
      }),
    [z1, z2, z3, z4, inputRpm]
  );

  return (
    <SimulationShell
      id="u5-compound-train"
      title="Two-Stage Compound Gear Train Calculator"
      subtitle="Analyze keyed countershaft stages (Z2 & Z3 rotate at identical speed) to achieve high multi-stage reduction"
      equations={['e = \\frac{\\omega_4}{\\omega_1} = \\frac{Z_1 \\cdot Z_3}{Z_2 \\cdot Z_4}, \\quad N_2 = N_3']}
      warnings={res.warnings}
      onReset={() => {
        setZ1(20);
        setZ2(50);
        setZ3(18);
        setZ4(45);
        setInputRpm(1500);
      }}
      onExportCsv={() =>
        downloadCsv(
          'compound_train_stages.csv',
          ['Stage', 'Driver Teeth', 'Driven Teeth', 'Stage Ratio', 'Driven RPM'],
          [
            [1, z1, z2, (z2 / z1).toFixed(3), ((inputRpm * z1) / z2).toFixed(2)],
            [2, z3, z4, (z4 / z3).toFixed(3), res.outputRpm.toFixed(2)],
          ]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="grid grid-cols-2 gap-2 text-xs">
          <label className="block">
            <span className="font-semibold">Stage 1 Driver Z₁: {z1}</span>
            <input type="range" min={12} max={40} value={z1} onChange={(e) => setZ1(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Stage 1 Driven Z₂: {z2}</span>
            <input type="range" min={20} max={80} value={z2} onChange={(e) => setZ2(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Stage 2 Driver Z₃: {z3}</span>
            <input type="range" min={12} max={40} value={z3} onChange={(e) => setZ3(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Stage 2 Driven Z₄: {z4}</span>
            <input type="range" min={20} max={90} value={z4} onChange={(e) => setZ4(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="col-span-2 block">
            <span className="font-semibold">Input Motor Speed N₁: {inputRpm} rpm</span>
            <input type="range" min={300} max={3000} step={50} value={inputRpm} onChange={(e) => setInputRpm(Number(e.target.value))} className="mt-1 w-full" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 440 240" className="h-60 w-full rounded-lg bg-slate-950">
          {/* Input shaft */}
          <line x1={30} y1={70} x2={150} y2={70} stroke="#94a3b8" strokeWidth={5} />
          <rect x={110} y={70 - z1 * 0.9} width={14} height={z1 * 1.8} fill="#38bdf8" rx={2} />
          <text x={40} y={55} fontSize={10} fill="#38bdf8">Input N₁ = {inputRpm} rpm</text>
          {/* Keyed countershaft */}
          <line x1={90} y1={130} x2={310} y2={130} stroke="#cbd5e1" strokeWidth={5} />
          <rect x={110} y={130 - z2 * 0.7} width={14} height={z2 * 1.4} fill="#fbbf24" rx={2} />
          <rect x={250} y={130 - z3 * 0.9} width={14} height={z3 * 1.8} fill="#fbbf24" rx={2} />
          <text x={150} y={155} fontSize={10} fill="#fbbf24">Countershaft N₂ = N₃ = {((inputRpm * z1) / z2).toFixed(1)} rpm</text>
          {/* Output shaft */}
          <line x1={220} y1={195} x2={400} y2={195} stroke="#94a3b8" strokeWidth={5} />
          <rect x={250} y={195 - z4 * 0.7} width={14} height={z4 * 1.4} fill="#34d399" rx={2} />
          <text x={295} y={182} fontSize={10} fill="#34d399">Output N₄ = {res.outputRpm.toFixed(1)} rpm</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Train Value e</div>
            <div className="font-mono font-bold">+{res.trainValue.toFixed(4)}</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Overall Reduction</div>
            <div className="font-mono font-bold text-brand-700 dark:text-brand-300">{res.speedRatio.toFixed(2)} : 1</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Output Speed</div>
            <div className="font-mono font-bold text-emerald-600">{res.outputRpm.toFixed(1)} rpm</div>
          </div>
        </div>
      }
    />
  );
};
