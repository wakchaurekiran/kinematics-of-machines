import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { Point2D, solveQuickReturn } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const QuickReturnSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [centreDist, setCentreDist] = useState(140);
  const [crankRadius, setCrankRadius] = useState(70);
  const [leverLength, setLeverLength] = useState(240);
  const [crankAngle, setCrankAngle] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(1);

  useAnimationLoop(isRunning, (dt) => {
    setCrankAngle((a) => (a + 90 * dt * speed) % 360);
  });

  const state = useMemo(
    () => solveQuickReturn({ centreDist, crankRadius, leverLength, crankAngleDeg: crankAngle }),
    [centreDist, crankRadius, leverLength, crankAngle]
  );

  const reset = () => {
    setIsRunning(false);
    setCentreDist(140);
    setCrankRadius(70);
    setLeverLength(240);
    setCrankAngle(60);
  };

  const scale = 0.85;
  const ox = 220;
  const oy = 250;
  const toSvg = (p: Point2D) => ({ x: ox + p.x * scale, y: oy - p.y * scale });

  const pA = toSvg(state.A);
  const pC = toSvg(state.C);
  const pB = toSvg(state.B);
  const pP = toSvg(state.P);

  return (
    <SimulationShell
      id="u1-quick-return"
      title="Sim 1.5: Crank & Slotted-Lever Quick-Return Mechanism"
      subtitle="Shaping machine inversion of single slider-crank showing cutting vs. return arcs, Time Ratio Q, and stroke."
      equations={[
        '\\cos\\left(\\frac{\\beta}{2}\\right) = \\frac{CB}{AC} = \\frac{r}{C}, \\qquad Q = \\frac{\\alpha}{\\beta} = \\frac{360^\\circ - \\beta}{\\beta}',
        'S_{\\text{ram}} = 2\\, AP \\left(\\frac{r}{C}\\right)',
      ]}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setCrankAngle((a) => (a + 10) % 360)}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let deg = 0; deg <= 360; deg += 15) {
          const s = solveQuickReturn({ centreDist, crankRadius, leverLength, crankAngleDeg: deg });
          rows.push([deg, s.leverAngleDeg.toFixed(2), s.ramX.toFixed(2), s.phase, s.timeRatio.toFixed(3)]);
        }
        downloadCsv('quick-return-shaper.csv', ['crank_deg', 'lever_deg', 'ram_x_mm', 'stroke_phase', 'time_ratio_Q'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          {[
            { label: 'Fixed Centres AC (mm)', val: centreDist, set: setCentreDist, min: 60, max: 200 },
            { label: 'Crank Radius CB (mm)', val: crankRadius, set: setCrankRadius, min: 20, max: 160 },
            { label: 'Slotted Lever AP (mm)', val: leverLength, set: setLeverLength, min: 150, max: 320 },
            { label: 'Crank Angle θ (°)', val: Math.round(crankAngle), set: setCrankAngle, min: 0, max: 359 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <input
                  type="number"
                  value={c.val}
                  onChange={(e) => c.set(Number(e.target.value) || c.min)}
                  className="w-16 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-right font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <input
                type="range"
                min={c.min}
                max={c.max}
                value={c.val}
                onChange={(e) => c.set(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </label>
          ))}
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-2.5 text-[11px] text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
            <strong>Guided Challenge:</strong> Match Sadhu Singh Ex. 1.16 by setting AC = 160 mm and CB = 80 mm (r/C =
            0.5). Verify that Time Ratio Q equals exactly 2.00!
          </div>
        </div>
      }
      visualization={
        <svg viewBox="0 0 440 280" className="w-full max-w-xl" role="img" aria-label="Animated quick-return mechanism">
          {/* Ram tool line at top */}
          <line x1="40" y1="36" x2="400" y2="36" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" strokeWidth="2" />
          {/* Crank circle */}
          <circle cx={pC.x} cy={pC.y} r={crankRadius * scale} className="fill-none stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          {/* Fixed line AC */}
          <line x1={pA.x} y1={pA.y} x2={pC.x} y2={pC.y} className="stroke-slate-400" strokeDasharray="3 3" strokeWidth="1.5" />

          {state.valid && (
            <>
              {/* Slotted Lever A-P */}
              <line x1={pA.x} y1={pA.y} x2={pP.x} y2={pP.y} className="stroke-emerald-600" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
              {/* Driving Crank C-B */}
              <line x1={pC.x} y1={pC.y} x2={pB.x} y2={pB.y} className="stroke-brand-600" strokeWidth="4.5" strokeLinecap="round" />
              {/* Connecting Rod to Ram at y=36 */}
              <line x1={pP.x} y1={pP.y} x2={pP.x} y2="36" className="stroke-amber-500" strokeWidth="3.5" />
              <rect x={pP.x - 22} y="24" width="44" height="22" rx="4" className={state.phase === 'Return' ? 'fill-rose-500' : 'fill-amber-500'} />
              <circle cx={pB.x} cy={pB.y} r="5" className="fill-white stroke-slate-900" strokeWidth="2" />
              <circle cx={pP.x} cy={pP.y} r="4" className="fill-white stroke-slate-900" strokeWidth="2" />
              <text x={pB.x + 8} y={pB.y} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">B</text>
              <text x={pP.x + 8} y={pP.y - 6} className="fill-slate-800 text-xs font-bold dark:fill-slate-200">P</text>
            </>
          )}

          <circle cx={pA.x} cy={pA.y} r="5.5" className="fill-slate-900 dark:fill-white" />
          <circle cx={pC.x} cy={pC.y} r="5.5" className="fill-slate-900 dark:fill-white" />
          <text x={pA.x + 8} y={pA.y + 4} className="fill-slate-700 text-xs font-bold dark:fill-slate-300">A</text>
          <text x={pC.x + 8} y={pC.y + 4} className="fill-slate-700 text-xs font-bold dark:fill-slate-300">C</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-5">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Time Ratio (Q)</div>
            <div className="font-mono font-bold text-brand-600">{state.timeRatio.toFixed(3)} : 1</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Cutting / Return</div>
            <div className="font-mono font-bold">
              {state.alphaDeg.toFixed(1)}° / {state.betaDeg.toFixed(1)}°
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Ram Stroke (S)</div>
            <div className="font-mono font-bold">{state.stroke.toFixed(1)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Ram Pos X</div>
            <div className="font-mono font-bold">{state.ramX.toFixed(1)} mm</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Active Stroke</div>
            <div className={`font-bold ${state.phase === 'Return' ? 'text-rose-600' : 'text-emerald-600'}`}>
              {state.phase}
            </div>
          </div>
        </div>
      }
    />
  );
};
