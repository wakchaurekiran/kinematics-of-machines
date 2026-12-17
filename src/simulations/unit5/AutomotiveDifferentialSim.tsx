import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveAutomotiveDifferential } from '../../solvers/unit5Solvers';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const AutomotiveDifferentialSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [propellerRpm, setPropellerRpm] = useState(2400);
  const [finalRatio, setFinalRatio] = useState(4.0);
  const [trackMm, setTrackMm] = useState(1500);
  const [turnRadiusMm, setTurnRadiusMm] = useState(7500);
  const [straightAhead, setStraightAhead] = useState(false);

  const res = useMemo(
    () =>
      solveAutomotiveDifferential({
        propellerRpm,
        finalDriveRatio: finalRatio,
        trackWidthMm: trackMm,
        turnRadiusMm,
        straightAhead,
      }),
    [propellerRpm, finalRatio, trackMm, turnRadiusMm, straightAhead]
  );

  const maxBar = Math.max(res.leftWheelRpm, res.rightWheelRpm, 1);

  return (
    <SimulationShell
      id="u5-differential"
      title="Automotive Bevel Differential Cornering Lab"
      subtitle="Verify epicyclic wheel-speed division N_Left + N_Right = 2 N_Crown during straight driving and turns"
      equations={[
        'N_{\\text{crown}} = \\frac{N_{\\text{prop}}}{r_{\\text{final}}}, \\quad N_{\\text{left}} + N_{\\text{right}} = 2 N_{\\text{crown}}',
        'N_{\\text{inner/outer}} = N_{\\text{crown}}\\left(1 \\mp \\frac{W}{2R}\\right)',
      ]}
      warnings={res.warnings}
      onReset={() => {
        setPropellerRpm(2400);
        setFinalRatio(4.0);
        setTrackMm(1500);
        setTurnRadiusMm(7500);
        setStraightAhead(false);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <span className="font-semibold">Propeller Shaft Speed: {propellerRpm} rpm</span>
            <input type="range" min={600} max={4800} step={200} value={propellerRpm} onChange={(e) => setPropellerRpm(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Crown–Pinion Final Ratio: {finalRatio.toFixed(1)} : 1</span>
            <input type="range" min={2.5} max={5.5} step={0.1} value={finalRatio} onChange={(e) => setFinalRatio(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="flex cursor-pointer items-center gap-2 font-semibold">
            <input type="checkbox" checked={straightAhead} onChange={(e) => setStraightAhead(e.target.checked)} />
            Straight-Ahead Driving (Equal Wheel Speeds)
          </label>
          {!straightAhead && (
            <>
              <label className="block">
                <span className="font-semibold">Axle Track Width W: {trackMm} mm</span>
                <input type="range" min={1000} max={2000} step={50} value={trackMm} onChange={(e) => setTrackMm(Number(e.target.value))} className="mt-1 w-full" />
              </label>
              <label className="block">
                <span className="font-semibold">Right-Turn Radius R: {turnRadiusMm} mm</span>
                <input type="range" min={600} max={15000} step={100} value={turnRadiusMm} onChange={(e) => setTurnRadiusMm(Number(e.target.value))} className="mt-1 w-full" />
              </label>
            </>
          )}
        </div>
      }
      visualization={
        <svg viewBox="0 0 420 260" className="h-64 w-full rounded-lg bg-slate-950">
          {/* Propeller shaft */}
          <rect x={200} y={18} width={20} height={85} fill="#64748b" rx={3} />
          <text x={228} y={45} fontSize={10} fill="#cbd5e1">Propeller: {propellerRpm} rpm</text>
          {/* Differential cage & crown */}
          <rect x={165} y={102} width={90} height={70} rx={8} fill="#1e293b" stroke="#fbbf24" strokeWidth={2} />
          <rect x={165} y={102} width={14} height={70} fill="#f59e0b" />
          <text x={178} y={190} fontSize={10} fill="#fbbf24">Crown N_c = {res.carrierRpm.toFixed(1)} rpm</text>
          {/* Left & Right Half Axles */}
          <line x1={55} y1={137} x2={165} y2={137} stroke="#38bdf8" strokeWidth={6} />
          <line x1={255} y1={137} x2={365} y2={137} stroke="#34d399" strokeWidth={6} />
          {/* Wheel speed bar indicators */}
          <rect x={35} y={105} width={22} height={64} fill="#0284c7" stroke="#38bdf8" strokeWidth={2} rx={3} />
          <rect x={365} y={105} width={22} height={64} fill="#059669" stroke="#34d399" strokeWidth={2} rx={3} />
          {/* Bar Comparison */}
          <rect x={70} y={210} width={Math.max(5, (res.leftWheelRpm / maxBar) * 120)} height={14} fill="#38bdf8" rx={2} />
          <text x={70} y={205} fontSize={10} fill="#38bdf8">Outer Left Wheel: {res.leftWheelRpm.toFixed(1)} rpm</text>
          <rect x={230} y={210} width={Math.max(5, (Math.abs(res.rightWheelRpm) / maxBar) * 120)} height={14} fill="#34d399" rx={2} />
          <text x={230} y={205} fontSize={10} fill="#34d399">Inner Right Wheel: {res.rightWheelRpm.toFixed(1)} rpm</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Crown N_C</div>
            <div className="font-mono font-bold">{res.carrierRpm.toFixed(1)} rpm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Left Wheel N_L</div>
            <div className="font-mono font-bold text-sky-600">{res.leftWheelRpm.toFixed(1)} rpm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Right Wheel N_R</div>
            <div className="font-mono font-bold text-emerald-600">{res.rightWheelRpm.toFixed(1)} rpm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Check N_L + N_R</div>
            <div className="font-mono font-bold">{res.sumCheckRpm.toFixed(1)} (= 2 N_C)</div>
          </div>
        </div>
      }
    />
  );
};
