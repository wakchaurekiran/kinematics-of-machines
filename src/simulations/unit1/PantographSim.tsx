import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solvePantograph } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const PantographSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [scaleFactor, setScaleFactor] = useState(2.2);
  const [shape, setShape] = useState<'circle' | 'square'>('circle');
  const [paramT, setParamT] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setParamT((t) => (t + 0.8 * dt * speed) % (2 * Math.PI));
  });

  const sampleInputPoint = (t: number) => {
    if (shape === 'circle') {
      return { x: 58 + 20 * Math.cos(t), y: 12 + 20 * Math.sin(t) };
    }
    const u = (t / (2 * Math.PI)) * 4;
    const s = 18;
    const cx = 58;
    const cy = 12;
    if (u < 1) return { x: cx - s + 2 * s * u, y: cy - s };
    if (u < 2) return { x: cx + s, y: cy - s + 2 * s * (u - 1) };
    if (u < 3) return { x: cx + s - 2 * s * (u - 2), y: cy + s };
    return { x: cx - s, y: cy + s - 2 * s * (u - 3) };
  };

  const inputPt = sampleInputPoint(paramT);
  const state = useMemo(
    () => solvePantograph({ armLength: 75, scaleFactor, inputPoint: inputPt }),
    [scaleFactor, inputPt.x, inputPt.y]
  );

  const traces = useMemo(() => {
    const inPts: string[] = [];
    const outPts: string[] = [];
    for (let i = 0; i <= 48; i++) {
      const p = sampleInputPoint((i / 48) * 2 * Math.PI);
      const r = solvePantograph({ armLength: 75, scaleFactor, inputPoint: p });
      inPts.push(`${(65 + r.P.x * 1.35).toFixed(1)},${(155 - r.P.y * 1.35).toFixed(1)}`);
      outPts.push(`${(65 + r.Q.x * 1.35).toFixed(1)},${(155 - r.Q.y * 1.35).toFixed(1)}`);
    }
    return { inPts: inPts.join(' '), outPts: outPts.join(' ') };
  }, [scaleFactor, shape]);

  const reset = () => {
    setIsRunning(false);
    setScaleFactor(2.2);
    setShape('circle');
    setParamT(0);
  };

  const toSvg = (p: { x: number; y: number }) => ({ x: 65 + p.x * 1.35, y: 155 - p.y * 1.35 });
  const pO = toSvg(state.O);
  const pB = toSvg(state.B);
  const pC = toSvg(state.C);
  const pP = toSvg(state.P);
  const pQ = toSvg(state.Q);

  return (
    <SimulationShell
      id="u1-pantograph"
      title="Sim 1.7: Pantograph Copying & Scaling Mechanism"
      subtitle="Homothetic parallelogram linkage verifying O–P–Q collinearity and exact magnification Q = k·P."
      equations={['\\frac{OQ}{OP} = k = \\text{constant scale factor}, \\qquad \\vec{Q} = k\\,\\vec{P}']}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setParamT((t) => (t + 0.3) % (2 * Math.PI))}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() =>
        downloadCsv(
          'pantograph-scaling.csv',
          ['Scale_k', 'Input_Px', 'Input_Py', 'Output_Qx', 'Output_Qy'],
          [[scaleFactor, state.P.x.toFixed(2), state.P.y.toFixed(2), state.Q.x.toFixed(2), state.Q.y.toFixed(2)]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <div className="flex gap-2">
            {(['circle', 'square'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setShape(s)}
                className={`flex-1 rounded-lg py-1.5 font-semibold capitalize ${
                  shape === s ? 'bg-brand-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                Trace {s}
              </button>
            ))}
          </div>
          <label className="block">
            <div className="flex justify-between">
              <span>Scaling Ratio k = OQ / OP</span>
              <span className="font-mono font-bold">{scaleFactor.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min={1.4}
              max={2.8}
              step={0.1}
              value={scaleFactor}
              onChange={(e) => setScaleFactor(Number(e.target.value))}
              className="w-full accent-brand-600"
            />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Path Parameter t (rad)</span>
              <span className="font-mono font-bold">{paramT.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={6.28}
              step={0.05}
              value={paramT}
              onChange={(e) => setParamT(Number(e.target.value))}
              className="w-full accent-brand-600"
            />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 430 240" className="w-full max-w-xl" role="img" aria-label="Pantograph linkage trace">
          {/* Ray proving collinearity O-P-Q */}
          <line x1={pO.x} y1={pO.y} x2={pQ.x} y2={pQ.y} className="stroke-slate-400" strokeDasharray="4 4" strokeWidth="1.2" />
          {/* Traced input & scaled output paths */}
          <polygon points={traces.inPts} className="fill-none stroke-emerald-500" strokeWidth="2" />
          <polygon points={traces.outPts} className="fill-none stroke-amber-500" strokeWidth="2" />

          {/* Linkage bars */}
          <line x1={pO.x} y1={pO.y} x2={pC.x} y2={pC.y} className="stroke-brand-600" strokeWidth="4" />
          <line x1={pC.x} y1={pC.y} x2={pQ.x} y2={pQ.y} className="stroke-brand-600" strokeWidth="4" />
          <line x1={pB.x} y1={pB.y} x2={pP.x} y2={pP.y} className="stroke-emerald-600" strokeWidth="3.5" />

          <circle cx={pO.x} cy={pO.y} r="5.5" className="fill-slate-900 dark:fill-white" />
          <circle cx={pP.x} cy={pP.y} r="5" className="fill-emerald-600 stroke-white" strokeWidth="1.5" />
          <circle cx={pQ.x} cy={pQ.y} r="5.5" className="fill-amber-500 stroke-white" strokeWidth="1.5" />
          <text x={pO.x - 12} y={pO.y + 15} className="fill-slate-700 text-xs font-bold dark:fill-slate-300">O</text>
          <text x={pP.x + 6} y={pP.y + 12} className="fill-emerald-700 text-xs font-bold dark:fill-emerald-300">P (Input)</text>
          <text x={pQ.x + 6} y={pQ.y + 4} className="fill-amber-700 text-xs font-bold dark:fill-amber-300">Q ({scaleFactor.toFixed(1)}×)</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Input Point P</div>
            <div className="font-mono font-bold">({state.P.x.toFixed(1)}, {state.P.y.toFixed(1)}) mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Output Point Q</div>
            <div className="font-mono font-bold text-amber-600">({state.Q.x.toFixed(1)}, {state.Q.y.toFixed(1)}) mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Verified Ratio</div>
            <div className="font-mono font-bold text-emerald-600">k = {scaleFactor.toFixed(2)}</div>
          </div>
        </div>
      }
    />
  );
};
