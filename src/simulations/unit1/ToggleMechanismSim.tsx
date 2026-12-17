import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveToggleMechanism } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const ToggleMechanismSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [linkLength, setLinkLength] = useState(120);
  const [angleDeg, setAngleDeg] = useState(15);
  const [inputForceN, setInputForceN] = useState(150);

  const state = useMemo(
    () => solveToggleMechanism({ linkLength, angleDeg, inputForceN }),
    [linkLength, angleDeg, inputForceN]
  );

  const reset = () => {
    setLinkLength(120);
    setAngleDeg(15);
    setInputForceN(150);
  };

  const ox = 85;
  const oy = 170;
  const scale = 1.15;
  const pinX = ox + state.pinJoint.x * scale;
  const pinY = oy - state.pinJoint.y * scale;
  const jawX = ox + state.jawPositionX * scale;

  return (
    <SimulationShell
      id="u1-toggle-mechanism"
      title="Sim 1.8: Toggle Clamping & Stone-Crusher Mechanism"
      subtitle="Demonstrate hyperbolic force amplification (Mechanical Advantage → ∞) as links approach collinear dead-centre."
      equations={[
        'F_{\\text{in}} = 2 F_{\\text{out}} \\tan\\alpha \\implies \\text{Ideal MA} = \\frac{F_{\\text{out}}}{F_{\\text{in}}} = \\frac{1}{2\\tan\\alpha}',
      ]}
      warnings={state.warnings}
      onReset={reset}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let a = 2; a <= 45; a += 3) {
          const s = solveToggleMechanism({ linkLength, angleDeg: a, inputForceN });
          rows.push([a, s.idealMA.toFixed(3), s.outputForce.toFixed(1), s.jawPositionX.toFixed(2)]);
        }
        downloadCsv('toggle-mechanical-advantage.csv', ['alpha_deg', 'ideal_MA', 'output_force_N', 'jaw_span_mm'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          {[
            { label: 'Toggle Link Length L (mm)', val: linkLength, set: setLinkLength, min: 60, max: 160 },
            { label: 'Toggle Angle α (°)', val: angleDeg, set: setAngleDeg, min: 1, max: 60 },
            { label: 'Input Force F_in (N)', val: inputForceN, set: setInputForceN, min: 10, max: 1000 },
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
            <strong>Guided Challenge:</strong> Lower toggle angle α from 30° down to 4°. Observe Ideal MA rise from 0.87 to
            over 7.15!
          </div>
        </div>
      }
      visualization={
        <svg viewBox="0 0 430 220" className="w-full max-w-xl" role="img" aria-label="Toggle mechanism schematic">
          {/* Slide axis */}
          <line x1="60" y1={oy} x2="395" y2={oy} className="stroke-slate-400" strokeDasharray="4 4" strokeWidth="1.5" />
          {/* Two toggle links */}
          <line x1={ox} y1={oy} x2={pinX} y2={pinY} className="stroke-brand-600" strokeWidth="6" strokeLinecap="round" />
          <line x1={pinX} y1={pinY} x2={jawX} y2={oy} className="stroke-emerald-600" strokeWidth="6" strokeLinecap="round" />
          {/* Input force arrow */}
          <line x1={pinX} y1={pinY - 40} x2={pinX} y2={pinY - 10} className="stroke-rose-600" strokeWidth="3" />
          <polygon points={`${pinX - 5},${pinY - 15} ${pinX + 5},${pinY - 15} ${pinX},${pinY - 5}`} className="fill-rose-600" />
          <text x={pinX + 10} y={pinY - 22} className="fill-rose-600 text-xs font-bold">F_in = {inputForceN} N</text>

          {/* Clamping Jaw Slider */}
          <rect x={jawX - 14} y={oy - 16} width="28" height="32" rx="4" className="fill-amber-500/85 stroke-slate-900" strokeWidth="2" />
          <text x={jawX + 20} y={oy + 4} className="fill-amber-700 text-xs font-bold dark:fill-amber-300">
            F_out = {state.outputForce.toFixed(0)} N
          </text>

          <circle cx={ox} cy={oy} r="5.5" className="fill-slate-900 dark:fill-white" />
          <circle cx={pinX} cy={pinY} r="5.5" className="fill-white stroke-slate-900" strokeWidth="2" />
          <text x={ox + 26} y={oy - 8} className="fill-slate-600 text-[11px] font-bold dark:fill-slate-300">α = {angleDeg}°</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Ideal MA</div>
            <div className="font-mono text-base font-extrabold text-brand-600">{state.idealMA.toFixed(2)}×</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Clamping Force</div>
            <div className="font-mono text-base font-extrabold text-emerald-600">{state.outputForce.toFixed(1)} N</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Jaw Span</div>
            <div className="font-mono font-bold">{state.jawPositionX.toFixed(1)} mm</div>
          </div>
        </div>
      }
    />
  );
};
