import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { computePlanarMobility } from '../../solvers/mobility';
import { computeSpatialMobility } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

const PRESETS = [
  { name: 'Four-Bar Linkage', mode: 'planar' as const, n: 4, j1: 4, j2: 0, j3: 0, fr: 0 },
  { name: 'Watt 6-Bar Chain', mode: 'planar' as const, n: 6, j1: 7, j2: 0, j3: 0, fr: 0 },
  { name: 'Cam + Roller Follower', mode: 'planar' as const, n: 4, j1: 3, j2: 1, j3: 0, fr: 1 },
  { name: 'Triangular Truss', mode: 'planar' as const, n: 3, j1: 3, j2: 0, j3: 0, fr: 0 },
  { name: 'SCARA Robot (Spatial RRPR)', mode: 'spatial' as const, n: 5, j1: 4, j2: 0, j3: 0, fr: 0 },
  { name: '6-Axis Industrial Robot (6R)', mode: 'spatial' as const, n: 7, j1: 6, j2: 0, j3: 0, fr: 0 },
];

export const DofCalculatorSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [mode, setMode] = useState<'planar' | 'spatial'>('planar');
  const [n, setN] = useState(4);
  const [j1, setJ1] = useState(4);
  const [j2, setJ2] = useState(0);
  const [j3, setJ3] = useState(0);
  const [fr, setFr] = useState(0);

  const planarRes = useMemo(
    () => computePlanarMobility({ links: n, lowerPairs: j1, higherPairs: j2, redundantDof: fr }),
    [n, j1, j2, fr]
  );
  const spatialRes = useMemo(
    () => computeSpatialMobility({ links: n, j1_1dof: j1, j2_2dof: j2, j3_3dof: j3, redundantDof: fr }),
    [n, j1, j2, j3, fr]
  );

  const activeWarnings = mode === 'planar' ? planarRes.warnings : spatialRes.warnings;
  const dof = mode === 'planar' ? planarRes.mobility : spatialRes.mobility;

  const reset = () => {
    setMode('planar');
    setN(4);
    setJ1(4);
    setJ2(0);
    setJ3(0);
    setFr(0);
  };

  return (
    <SimulationShell
      id="u1-dof-calculator"
      title="Sim 1.1: Degrees of Freedom & Kutzbach Mobility Calculator"
      subtitle="Evaluate planar (λ = 3) and spatial (λ = 6) kinematic chains with higher/lower pairs and idle DOF."
      equations={[
        mode === 'planar'
          ? 'M = 3(n - 1) - 2j_1 - j_2 - F_r'
          : 'M = 6(n - 1) - 5j_1 - 4j_2 - 3j_3 - F_r',
      ]}
      warnings={activeWarnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'unit1-dof-mobility.csv',
          ['Criterion', 'Links (n)', 'j1 (1-DOF)', 'j2 (2-DOF)', 'j3 (3-DOF)', 'Redundant Fr', 'Mobility M'],
          [[mode.toUpperCase(), n, j1, j2, j3, fr, dof]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <div className="flex gap-2">
            {(['planar', 'spatial'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`flex-1 rounded-lg py-1.5 font-semibold capitalize ${
                  mode === m
                    ? 'bg-brand-600 text-white'
                    : 'border border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {m} (λ = {m === 'planar' ? 3 : 6})
              </button>
            ))}
          </div>

          <div>
            <div className="mb-1 text-[11px] font-bold uppercase text-slate-500">Mechanism Presets</div>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setMode(p.mode);
                    setN(p.n);
                    setJ1(p.j1);
                    setJ2(p.j2);
                    setJ3(p.j3);
                    setFr(p.fr);
                  }}
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {[
            { label: 'Total Links (n)', val: n, set: setN, min: 2, max: 16 },
            { label: '1-DOF Pairs j₁ (R, P, H)', val: j1, set: setJ1, min: 0, max: 24 },
            { label: '2-DOF Pairs j₂ (Cam/Gear/Cylindrical)', val: j2, set: setJ2, min: 0, max: 12 },
            ...(mode === 'spatial' ? [{ label: '3-DOF Pairs j₃ (Spherical S)', val: j3, set: setJ3, min: 0, max: 6 }] : []),
            { label: 'Redundant / Idle DOF (Fᵣ)', val: fr, set: setFr, min: 0, max: 4 },
          ].map((ctrl) => (
            <label key={ctrl.label} className="block space-y-1">
              <div className="flex items-center justify-between">
                <span>{ctrl.label}</span>
                <input
                  type="number"
                  min={ctrl.min}
                  max={ctrl.max}
                  value={ctrl.val}
                  onChange={(e) => ctrl.set(Math.max(ctrl.min, Math.min(ctrl.max, Number(e.target.value) || ctrl.min)))}
                  className="w-14 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-right font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <input
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                value={ctrl.val}
                onChange={(e) => ctrl.set(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </label>
          ))}

          <div className="rounded-lg border border-blue-200 bg-blue-50 p-2.5 text-[11px] text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
            <strong>Guided Challenge:</strong> Model a 6-bar Stephenson chain ($n=6$) connected entirely by pin joints. How
            many binary joints $j_1$ are needed for $M = 1$? (Verify: $j_1 = 7$.)
          </div>
        </div>
      }
      visualization={
        <div className="w-full space-y-4">
          <svg viewBox="0 0 420 220" className="mx-auto w-full max-w-md" role="img" aria-label="Mobility schematic breakdown">
            <rect x="20" y="20" width="380" height="180" rx="12" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-700" />
            <text x="210" y="54" textAnchor="middle" className="fill-slate-500 text-[11px] font-bold uppercase">
              {mode === 'planar' ? 'Planar Mobility Output' : 'Spatial Mobility Output'}
            </text>
            <text
              x="210"
              y="112"
              textAnchor="middle"
              className={`font-mono text-5xl font-extrabold ${
                dof === 1 ? 'fill-emerald-600' : dof <= 0 ? 'fill-rose-600' : 'fill-brand-600'
              }`}
            >
              M = {dof}
            </text>
            <text x="210" y="148" textAnchor="middle" className="fill-slate-700 text-xs font-semibold dark:fill-slate-300">
              {mode === 'planar'
                ? planarRes.classification
                : dof > 0
                ? `${dof}-DOF Spatial Manipulator`
                : 'Overconstrained Spatial Chain'}
            </text>
            <text x="210" y="176" textAnchor="middle" className="fill-slate-500 font-mono text-[11px]">
              {mode === 'planar' ? planarRes.equationText : spatialRes.equationText}
            </text>
          </svg>
        </div>
      }
      readout={
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Unconstrained DOF</div>
            <div className="font-mono text-sm font-bold">{(mode === 'planar' ? 3 : 6) * (n - 1)}</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Joint Constraints</div>
            <div className="font-mono text-sm font-bold">
              {mode === 'planar' ? 2 * j1 + j2 + fr : 5 * j1 + 4 * j2 + 3 * j3 + fr}
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Net Mobility (M)</div>
            <div className="font-mono text-sm font-bold text-brand-600">{dof}</div>
          </div>
        </div>
      }
    />
  );
};
