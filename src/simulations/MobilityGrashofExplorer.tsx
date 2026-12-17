import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../components/SimulationShell';
import { classifyFourBarGrashof, computePlanarMobility } from '../solvers/mobility';

interface MobilityGrashofExplorerProps {
  isCompleted: boolean;
  onMarkCompleted: () => void;
}

export const MobilityGrashofExplorer: React.FC<MobilityGrashofExplorerProps> = ({
  isCompleted,
  onMarkCompleted,
}) => {
  const [links, setLinks] = useState(4);
  const [lowerPairs, setLowerPairs] = useState(4);
  const [higherPairs, setHigherPairs] = useState(0);
  const [redundantDof, setRedundantDof] = useState(0);

  const [l1, setL1] = useState(120); // Ground
  const [l2, setL2] = useState(45);  // Crank / Link 2
  const [l3, setL3] = useState(105); // Coupler
  const [l4, setL4] = useState(85);  // Rocker / Link 4
  const [fixedIdx, setFixedIdx] = useState<0 | 1 | 2 | 3>(0);

  const mobilityResult = useMemo(
    () => computePlanarMobility({ links, lowerPairs, higherPairs, redundantDof }),
    [links, lowerPairs, higherPairs, redundantDof]
  );

  const grashofResult = useMemo(
    () => classifyFourBarGrashof([l1, l2, l3, l4], fixedIdx),
    [l1, l2, l3, l4, fixedIdx]
  );

  const warnings = [...mobilityResult.warnings, ...grashofResult.warnings];

  const handleReset = () => {
    setLinks(4);
    setLowerPairs(4);
    setHigherPairs(0);
    setRedundantDof(0);
    setL1(120);
    setL2(45);
    setL3(105);
    setL4(85);
    setFixedIdx(0);
  };

  const handleExportCsv = () => {
    const rows = [
      ['Metric', 'Value', 'Unit/Notes'],
      ['Links (n)', String(links), 'count'],
      ['Lower Pairs (j1)', String(lowerPairs), 'count'],
      ['Higher Pairs (j2)', String(higherPairs), 'count'],
      ['Redundant DOF (Fr)', String(redundantDof), 'count'],
      ['Planar Mobility (M)', String(mobilityResult.mobility), mobilityResult.classification],
      ['Four-Bar L1 (Ground)', String(l1), 'mm'],
      ['Four-Bar L2 (Input)', String(l2), 'mm'],
      ['Four-Bar L3 (Coupler)', String(l3), 'mm'],
      ['Four-Bar L4 (Follower)', String(l4), 'mm'],
      ['s + l', grashofResult.sPlusL.toFixed(2), 'mm'],
      ['p + q', grashofResult.pPlusQ.toFixed(2), 'mm'],
      ['Grashof Result', grashofResult.classification, grashofResult.mechanismType],
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kinelab-mobility-grashof-check.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Schematic coordinates for bar-length visualization
  const scale = 2.0;
  const maxBar = Math.max(l1, l2, l3, l4, 1);
  const norm = (val: number) => Math.max(16, (val / maxBar) * 180 * (scale / 2));

  return (
    <SimulationShell
      id="phase1-mobility-grashof"
      title="Foundation Solver Lab: Gruebler Mobility & Four-Bar Grashof Classifier"
      subtitle="Phase 1 verified deterministic solver (src/solvers/mobility.ts) with real-time boundary & assembly guards."
      equations={[
        'M = 3(n - 1) - 2j_1 - j_2 - F_r',
        's + l \\le p + q \\quad (\\text{Grashof Criterion})',
      ]}
      warnings={warnings}
      onReset={handleReset}
      onExportCsv={handleExportCsv}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-4 text-xs">
          <div>
            <div className="mb-2 font-bold text-slate-900 dark:text-white">Part A: Planar Mobility (Gruebler)</div>
            <div className="space-y-2">
              <label className="block">
                <span className="flex justify-between">
                  <span>Links (n)</span>
                  <span className="font-mono font-semibold">{links}</span>
                </span>
                <input
                  type="range"
                  min={2}
                  max={12}
                  value={links}
                  onChange={(e) => setLinks(Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </label>
              <label className="block">
                <span className="flex justify-between">
                  <span>1-DOF Lower Pairs (j₁)</span>
                  <span className="font-mono font-semibold">{lowerPairs}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={18}
                  value={lowerPairs}
                  onChange={(e) => setLowerPairs(Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </label>
              <label className="block">
                <span className="flex justify-between">
                  <span>2-DOF Higher Pairs (j₂)</span>
                  <span className="font-mono font-semibold">{higherPairs}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={6}
                  value={higherPairs}
                  onChange={(e) => setHigherPairs(Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </label>
              <label className="block">
                <span className="flex justify-between">
                  <span>Redundant DOF (Fᵣ)</span>
                  <span className="font-mono font-semibold">{redundantDof}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={3}
                  value={redundantDof}
                  onChange={(e) => setRedundantDof(Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </label>
            </div>
          </div>

          <hr className="border-slate-200 dark:border-slate-800" />

          <div>
            <div className="mb-2 font-bold text-slate-900 dark:text-white">Part B: Four-Bar Lengths (mm)</div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'L₁ (Link 0)', val: l1, set: setL1 },
                { label: 'L₂ (Link 1)', val: l2, set: setL2 },
                { label: 'L₃ (Link 2)', val: l3, set: setL3 },
                { label: 'L₄ (Link 3)', val: l4, set: setL4 },
              ].map((item, idx) => (
                <label key={idx} className="block">
                  <span className="text-[11px] text-slate-500">{item.label}</span>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={item.val}
                    onChange={(e) => item.set(Math.max(1, Number(e.target.value) || 1))}
                    className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
                  />
                </label>
              ))}
            </div>
            <label className="mt-2 block">
              <span className="text-[11px] text-slate-500">Fixed Frame (Inversion)</span>
              <select
                value={fixedIdx}
                onChange={(e) => setFixedIdx(Number(e.target.value) as 0 | 1 | 2 | 3)}
                className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-900"
              >
                <option value={0}>Fix Link 0 (L₁ = {l1} mm)</option>
                <option value={1}>Fix Link 1 (L₂ = {l2} mm)</option>
                <option value={2}>Fix Link 2 (L₃ = {l3} mm)</option>
                <option value={3}>Fix Link 3 (L₄ = {l4} mm)</option>
              </select>
            </label>
          </div>
        </div>
      }
      visualization={
        <div className="w-full space-y-4">
          <svg viewBox="0 0 420 180" className="mx-auto w-full max-w-md" role="img" aria-label="Link length comparison schematic">
            {[
              { name: 'L₁', len: l1, idx: 0, y: 30, color: '#475569' },
              { name: 'L₂', len: l2, idx: 1, y: 68, color: '#2563eb' },
              { name: 'L₃', len: l3, idx: 2, y: 106, color: '#059669' },
              { name: 'L₄', len: l4, idx: 3, y: 144, color: '#d97706' },
            ].map((bar) => (
              <g key={bar.name}>
                <text x="12" y={bar.y + 4} className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">
                  {bar.name} {bar.idx === fixedIdx ? '(Ground)' : ''}
                </text>
                <rect
                  x="95"
                  y={bar.y - 8}
                  width={norm(bar.len)}
                  height={16}
                  rx={4}
                  fill={bar.color}
                  opacity={bar.idx === fixedIdx ? 0.55 : 0.9}
                />
                <text
                  x={102 + norm(bar.len)}
                  y={bar.y + 4}
                  className="fill-slate-700 font-mono text-[11px] dark:fill-slate-300"
                >
                  {bar.len} mm
                </text>
              </g>
            ))}
          </svg>
          <p className="text-center text-xs text-slate-500 dark:text-slate-400">
            Animated 2D vector-loop crank sweep for all inversions arrives in <strong>Phase 2 (Unit I)</strong>.
          </p>
        </div>
      }
      readout={
        <div className="grid gap-3 text-xs sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-[11px] font-semibold uppercase text-slate-500">Mobility Evaluation</div>
            <div className="mt-1 font-mono text-sm font-bold text-brand-700 dark:text-brand-300">
              {mobilityResult.equationText}
            </div>
            <div className="mt-1 font-medium text-slate-700 dark:text-slate-300">
              {mobilityResult.classification}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-[11px] font-semibold uppercase text-slate-500">Grashof Criterion</div>
            <div className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
              s + l = {grashofResult.sPlusL} mm | p + q = {grashofResult.pPlusQ} mm
            </div>
            <div className="mt-1 font-medium text-slate-700 dark:text-slate-300">
              {grashofResult.classification} → <strong>{grashofResult.mechanismType}</strong>
            </div>
          </div>
        </div>
      }
    />
  );
};
