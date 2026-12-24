import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { computePlanarMobility } from '../../solvers/mobility';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

interface SandboxPreset {
  id: string;
  name: string;
  links: number;
  binaryPins: number;
  ternaryPins: number;
  higherPairs: number;
  redundantDof: number;
  note: string;
  nodes: { x: number; y: number; grounded?: boolean }[];
  edges: [number, number, string][];
}

const SANDBOX_PRESETS: SandboxPreset[] = [
  {
    id: '4r',
    name: 'Four-Bar Chain (4R)',
    links: 4,
    binaryPins: 4,
    ternaryPins: 0,
    higherPairs: 0,
    redundantDof: 0,
    note: 'Standard constrained planar 1-DOF loop: n = 4, j₁ = 4 ⇒ M = 3(3) − 2(4) = 1.',
    nodes: [
      { x: 120, y: 210, grounded: true },
      { x: 165, y: 110 },
      { x: 325, y: 85 },
      { x: 390, y: 210, grounded: true },
    ],
    edges: [
      [0, 1, 'L2 Crank'],
      [1, 2, 'L3 Coupler'],
      [2, 3, 'L4 Rocker'],
      [0, 3, 'L1 Ground'],
    ],
  },
  {
    id: 'stephenson-6',
    name: 'Stephenson Six-Bar Chain',
    links: 6,
    binaryPins: 7,
    ternaryPins: 0,
    higherPairs: 0,
    redundantDof: 0,
    note: 'Two non-adjacent ternary links connected via binary links: n = 6, j₁ = 7 ⇒ M = 15 − 14 = 1.',
    nodes: [
      { x: 100, y: 210, grounded: true },
      { x: 135, y: 105 },
      { x: 245, y: 75 },
      { x: 255, y: 150 },
      { x: 390, y: 110 },
      { x: 380, y: 210, grounded: true },
    ],
    edges: [
      [0, 1, 'Crank'],
      [1, 2, 'Ternary-A'],
      [2, 3, 'Ternary-A'],
      [1, 3, 'Ternary-A'],
      [2, 4, 'Link 4'],
      [3, 5, 'Link 5'],
      [4, 5, 'Ternary-B'],
    ],
  },
  {
    id: 'parallelogram-exception',
    name: 'Redundant Parallelogram (5 Links)',
    links: 5,
    binaryPins: 6,
    ternaryPins: 0,
    higherPairs: 0,
    redundantDof: 0,
    note: 'Kutzbach predicts M = 3(4) − 2(6) = 0, yet equal-length parallel cranks produce M_actual = 1 (special dimension exception).',
    nodes: [
      { x: 110, y: 205, grounded: true },
      { x: 255, y: 205, grounded: true },
      { x: 400, y: 205, grounded: true },
      { x: 145, y: 95 },
      { x: 290, y: 95 },
      { x: 435, y: 95 },
    ],
    edges: [
      [0, 3, 'Crank A'],
      [1, 4, 'Redundant B'],
      [2, 5, 'Crank C'],
      [3, 4, 'Top Rail'],
      [4, 5, 'Top Rail'],
    ],
  },
  {
    id: '3rrr-parallel',
    name: 'Planar 3-RRR Parallel Platform',
    links: 8,
    binaryPins: 9,
    ternaryPins: 0,
    higherPairs: 0,
    redundantDof: 0,
    note: '8 links & 9 single pins ⇒ M = 3(7) − 18 = 3 independent pose DOFs (X, Y, φ).',
    nodes: [
      { x: 115, y: 220, grounded: true },
      { x: 405, y: 220, grounded: true },
      { x: 260, y: 40, grounded: true },
      { x: 165, y: 155 },
      { x: 355, y: 155 },
      { x: 260, y: 95 },
      { x: 230, y: 145 },
      { x: 290, y: 145 },
    ],
    edges: [
      [0, 3, 'Leg 1a'],
      [3, 6, 'Leg 1b'],
      [1, 4, 'Leg 2a'],
      [4, 7, 'Leg 2b'],
      [2, 5, 'Leg 3a'],
      [5, 6, 'Leg 3b'],
      [6, 7, 'Platform'],
    ],
  },
];

export const LinkageSandboxSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [presetIdx, setPresetIdx] = useState(0);
  const [links, setLinks] = useState(SANDBOX_PRESETS[0].links);
  const [binaryPins, setBinaryPins] = useState(SANDBOX_PRESETS[0].binaryPins);
  const [ternaryPins, setTernaryPins] = useState(SANDBOX_PRESETS[0].ternaryPins);
  const [higherPairs, setHigherPairs] = useState(SANDBOX_PRESETS[0].higherPairs);
  const [redundantDof, setRedundantDof] = useState(SANDBOX_PRESETS[0].redundantDof);

  const loadPreset = (idx: number) => {
    const p = SANDBOX_PRESETS[idx];
    setPresetIdx(idx);
    setLinks(p.links);
    setBinaryPins(p.binaryPins);
    setTernaryPins(p.ternaryPins);
    setHigherPairs(p.higherPairs);
    setRedundantDof(p.redundantDof);
  };

  const totalLowerPairs = binaryPins + 2 * ternaryPins;
  const result = useMemo(
    () => computePlanarMobility({ links, lowerPairs: totalLowerPairs, higherPairs, redundantDof }),
    [links, totalLowerPairs, higherPairs, redundantDof]
  );

  const activePreset = SANDBOX_PRESETS[presetIdx];

  return (
    <SimulationShell
      id="u1-linkage-sandbox"
      title="Sim 1.16: Planar Linkage Topology & Coincident-Joint Sandbox"
      subtitle="Build or inspect planar topologies, convert coincident ternary pins (j_eq = 2), and diagnose Gruebler mobility exceptions."
      equations={[
        'j_1 = j_{\\text{binary}} + 2\\, j_{\\text{ternary}} + \\dots',
        'M = 3(n - 1) - 2j_1 - j_2 - F_r',
      ]}
      warnings={result.warnings}
      onReset={() => loadPreset(0)}
      onExportCsv={() => {
        downloadCsv(
          'linkage-sandbox.csv',
          ['preset', 'links_n', 'binary_j', 'ternary_j', 'j1_eq', 'higher_j2', 'Fr', 'mobility_M', 'classification'],
          [[activePreset.name, links, binaryPins, ternaryPins, totalLowerPairs, higherPairs, redundantDof, result.mobility, result.classification]]
        );
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          <div className="grid grid-cols-1 gap-1.5">
            {SANDBOX_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => loadPreset(idx)}
                className={`rounded border px-2.5 py-1.5 text-left font-semibold ${
                  presetIdx === idx
                    ? 'border-brand-500 bg-brand-50 text-brand-800 dark:bg-brand-950/60 dark:text-brand-200'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>

          {[
            { label: 'Links n (incl. ground)', val: links, set: setLinks, min: 2, max: 16 },
            { label: 'Binary Lower Pairs (R/P)', val: binaryPins, set: setBinaryPins, min: 0, max: 24 },
            { label: 'Ternary Coincident Pins (k=3)', val: ternaryPins, set: setTernaryPins, min: 0, max: 6 },
            { label: 'Higher Pairs j₂', val: higherPairs, set: setHigherPairs, min: 0, max: 6 },
            { label: 'Idle / Redundant DOF F_r', val: redundantDof, set: setRedundantDof, min: 0, max: 4 },
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <span className="font-mono font-bold">{c.val}</span>
              </div>
              <input type="range" min={c.min} max={c.max} value={c.val} onChange={(e) => c.set(Number(e.target.value))} className="w-full accent-brand-600" />
            </label>
          ))}
        </div>
      }
      visualization={
        <div className="w-full space-y-2">
          <svg viewBox="0 0 520 245" className="h-60 w-full" role="img" aria-label="Custom linkage topology diagram">
            {activePreset.edges.map(([a, b], i) => {
              const na = activePreset.nodes[a];
              const nb = activePreset.nodes[b];
              return (
                <line
                  key={i}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  className={na.grounded && nb.grounded ? 'stroke-slate-400' : 'stroke-brand-600'}
                  strokeDasharray={na.grounded && nb.grounded ? '5 4' : undefined}
                  strokeWidth={na.grounded && nb.grounded ? 2.5 : 5}
                  strokeLinecap="round"
                />
              );
            })}
            {activePreset.nodes.map((n, i) => (
              <g key={i}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={n.grounded ? 6.5 : 5}
                  className={n.grounded ? 'fill-slate-900 dark:fill-white' : 'fill-white stroke-emerald-600'}
                  strokeWidth="2.5"
                />
                {n.grounded && (
                  <line x1={n.x - 10} y1={n.y + 9} x2={n.x + 10} y2={n.y + 9} className="stroke-slate-500" strokeWidth="2" />
                )}
              </g>
            ))}
          </svg>
          <p className="rounded bg-slate-100 px-3 py-2 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <strong>Topology Note:</strong> {activePreset.note}
          </p>
        </div>
      }
      readout={
        <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Equivalent j₁:</span> <strong className="font-mono">{totalLowerPairs}</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Mobility Count M:</span>{' '}
            <strong className="font-mono text-brand-700 dark:text-brand-300">{result.mobility}</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Classification:</span> <strong>{result.classification}</strong>
          </div>
        </div>
      }
    />
  );
};
