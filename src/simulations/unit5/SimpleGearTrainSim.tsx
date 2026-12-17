import React, { useEffect, useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveSimpleOrCompoundTrain } from '../../solvers/unit5Solvers';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const SimpleGearTrainSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [zIn, setZIn] = useState(20);
  const [useIdler, setUseIdler] = useState(true);
  const [zIdler, setZIdler] = useState(25);
  const [zOut, setZOut] = useState(40);
  const [inputRpm, setInputRpm] = useState(120);
  const [ang, setAng] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setAng((a) => (a + inputRpm * 2 * dt) % 3600);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isRunning, inputRpm]);

  const stages = useMemo(
    () =>
      useIdler
        ? [
            { driverTeeth: zIn, drivenTeeth: zIdler },
            { driverTeeth: zIdler, drivenTeeth: zOut },
          ]
        : [{ driverTeeth: zIn, drivenTeeth: zOut }],
    [useIdler, zIn, zIdler, zOut]
  );

  const res = useMemo(() => solveSimpleOrCompoundTrain({ stages, inputRpm }), [stages, inputRpm]);

  const r1 = zIn * 1.4;
  const rId = zIdler * 1.4;
  const rOut = zOut * 1.4;
  const cx1 = 80;
  const cxId = cx1 + r1 + rId;
  const cxOut = useIdler ? cxId + rId + rOut : cx1 + r1 + rOut;
  const cy = 150;

  return (
    <SimulationShell
      id="u5-simple-train"
      title="Simple Gear Train & Idler Gear Lab"
      subtitle="Verify that idler teeth Z_idler cancel in magnitude |e| = Z_in/Z_out while inverting output rotation direction"
      equations={['e = (-1)^k \\frac{Z_{\\text{in}}}{Z_{\\text{out}}}, \\quad \\text{Idler cancels magnitude!}']}
      warnings={res.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onReset={() => {
        setZIn(20);
        setUseIdler(true);
        setZIdler(25);
        setZOut(40);
        setInputRpm(120);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <span className="font-semibold">Driver Teeth Z_in: {zIn}</span>
            <input type="range" min={12} max={36} value={zIn} onChange={(e) => setZIn(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="flex cursor-pointer items-center gap-2 font-semibold">
            <input type="checkbox" checked={useIdler} onChange={(e) => setUseIdler(e.target.checked)} />
            Include Intermediate Idler Gear
          </label>
          {useIdler && (
            <label className="block">
              <span className="font-semibold">Idler Teeth Z_idler: {zIdler}</span>
              <input type="range" min={12} max={40} value={zIdler} onChange={(e) => setZIdler(Number(e.target.value))} className="mt-1 w-full" />
            </label>
          )}
          <label className="block">
            <span className="font-semibold">Driven Teeth Z_out: {zOut}</span>
            <input type="range" min={16} max={55} value={zOut} onChange={(e) => setZOut(Number(e.target.value))} className="mt-1 w-full" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 440 300" className="h-72 w-full rounded-lg bg-slate-950">
          <g transform={`rotate(${ang} ${cx1} ${cy})`}>
            <circle cx={cx1} cy={cy} r={r1} fill="#0284c7" fillOpacity={0.22} stroke="#38bdf8" strokeWidth={2} />
            <line x1={cx1} y1={cy} x2={cx1 + r1} y2={cy} stroke="#38bdf8" strokeWidth={2} />
          </g>
          {useIdler && (
            <g transform={`rotate(${-(ang * zIn) / zIdler} ${cxId} ${cy})`}>
              <circle cx={cxId} cy={cy} r={rId} fill="#f59e0b" fillOpacity={0.22} stroke="#fbbf24" strokeWidth={2} />
              <line x1={cxId} y1={cy} x2={cxId + rId} y2={cy} stroke="#fbbf24" strokeWidth={2} />
            </g>
          )}
          <g transform={`rotate(${ang * res.trainValue} ${cxOut} ${cy})`}>
            <circle cx={cxOut} cy={cy} r={rOut} fill="#10b981" fillOpacity={0.22} stroke="#34d399" strokeWidth={2} />
            <line x1={cxOut} y1={cy} x2={cxOut + rOut} y2={cy} stroke="#34d399" strokeWidth={2} />
          </g>
          <text x={cx1 - 24} y={cy + r1 + 18} fontSize={10} fill="#38bdf8">Driver Z={zIn}</text>
          {useIdler && <text x={cxId - 24} y={cy + rId + 18} fontSize={10} fill="#fbbf24">Idler Z={zIdler}</text>}
          <text x={cxOut - 24} y={cy + rOut + 18} fontSize={10} fill="#34d399">Driven Z={zOut}</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Speed Ratio</div>
            <div className="font-mono font-bold">{res.speedRatio.toFixed(3)} : 1</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Output Speed</div>
            <div className="font-mono font-bold text-emerald-600">{res.outputRpm.toFixed(1)} rpm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Rotation Sense</div>
            <div className="font-bold">{res.directionRelativeToInput}</div>
          </div>
        </div>
      }
    />
  );
};
