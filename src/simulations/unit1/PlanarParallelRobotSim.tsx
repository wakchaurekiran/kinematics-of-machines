import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { useAnimationLoop } from '../../hooks/useAnimationLoop';
import { solvePlanarParallelRobot } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const PlanarParallelRobotSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [px, setPx] = useState(0);
  const [py, setPy] = useState(0);
  const [phiDeg, setPhiDeg] = useState(18);
  const [L1, setL1] = useState(95);
  const [L2, setL2] = useState(95);
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [speed, setSpeed] = useState(1);

  const baseRadius = 150;
  const platformRadius = 45;

  useAnimationLoop(isRunning, (dt) => {
    setPhase((prev) => {
      const next = (prev + 60 * dt * speed) % 360;
      const rad = (next * Math.PI) / 180;
      setPx(Math.round(30 * Math.cos(rad)));
      setPy(Math.round(30 * Math.sin(rad)));
      return next;
    });
  });

  const state = useMemo(
    () =>
      solvePlanarParallelRobot({
        baseRadius,
        platformRadius,
        L1,
        L2,
        x: px,
        y: py,
        phiDeg,
      }),
    [px, py, phiDeg, L1, L2]
  );

  const reset = () => {
    setIsRunning(false);
    setPx(0);
    setPy(0);
    setPhiDeg(18);
    setL1(95);
    setL2(95);
  };

  const scale = 0.8;
  const cx = 260;
  const cy = 148;
  const sx = (x: number) => cx + x * scale;
  const sy = (y: number) => cy - y * scale;

  return (
    <SimulationShell
      id="u1-planar-parallel-robot"
      title="Sim 1.15: Planar 3-RRR Parallel Robot & Singularity Explorer"
      subtitle="Closed-loop 3-DOF parallel manipulator (n = 8, j₁ = 9 → M = 3) with real-time Gosselin–Angeles Type I & Type II singularity lines."
      equations={[
        'M = 3(8 - 1) - 2(9) = 3 \\text{ DOF } (x, y, \\phi)',
        'J_x \\dot{\\mathbf{x}} + J_q \\dot{\\mathbf{q}} = \\mathbf{0} \\quad (\\det J_x \\to 0 \\Rightarrow \\text{Type II Singularity})',
      ]}
      warnings={state.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setPhiDeg((p) => (p + 10 > 70 ? -70 : p + 10))}
      onReset={reset}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() => {
        const rows: (string | number)[][] = [];
        for (let deg = -60; deg <= 60; deg += 10) {
          const s = solvePlanarParallelRobot({ baseRadius, platformRadius, L1, L2, x: px, y: py, phiDeg: deg });
          rows.push([deg, s.valid ? 1 : 0, s.singularityIndex.toFixed(4), s.isSingular ? 'SINGULAR' : 'OK']);
        }
        downloadCsv('planar-3rrr-parallel.csv', ['phi_deg', 'reachable', 'abs_det_Jx', 'status'], rows);
      }}
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-2.5 text-xs">
          <label className="block">
            <div className="flex justify-between">
              <span>Platform X (mm)</span>
              <span className="font-mono font-bold">{px}</span>
            </div>
            <input type="range" min={-70} max={70} value={px} onChange={(e) => setPx(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Platform Y (mm)</span>
              <span className="font-mono font-bold">{py}</span>
            </div>
            <input type="range" min={-70} max={70} value={py} onChange={(e) => setPy(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Platform Orientation φ (°)</span>
              <span className="font-mono font-bold">{phiDeg}°</span>
            </div>
            <input type="range" min={-80} max={80} value={phiDeg} onChange={(e) => setPhiDeg(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Upper / Lower Leg L₁ = L₂ (mm)</span>
              <span className="font-mono font-bold">{L1}</span>
            </div>
            <input
              type="range"
              min={70}
              max={130}
              value={L1}
              onChange={(e) => {
                const v = Number(e.target.value);
                setL1(v);
                setL2(v);
              }}
              className="w-full accent-brand-600"
            />
          </label>
          <div className="text-[11px] text-slate-500">Phase timer angle: {Math.round(phase)}°</div>
        </div>
      }
      visualization={
        <svg viewBox="0 0 520 280" className="h-72 w-full" role="img" aria-label="Planar 3-RRR parallel robot">
          {/* Base triangle */}
          <polygon
            points={state.legs.map((l) => `${sx(l.basePin.x)},${sy(l.basePin.y)}`).join(' ')}
            className="fill-none stroke-slate-300 dark:stroke-slate-700"
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />
          {/* Passive line-of-action rays demonstrating Gosselin-Angeles concurrency */}
          {state.legs.map(
            (l, i) =>
              l.isReachable && (
                <line
                  key={`ray-${i}`}
                  x1={sx(l.elbowPin.x - (l.platformPin.x - l.elbowPin.x) * 0.8)}
                  y1={sy(l.elbowPin.y - (l.platformPin.y - l.elbowPin.y) * 0.8)}
                  x2={sx(l.platformPin.x + (l.platformPin.x - l.elbowPin.x) * 1.4)}
                  y2={sy(l.platformPin.y + (l.platformPin.y - l.elbowPin.y) * 1.4)}
                  className={state.isSingular ? 'stroke-rose-500/70' : 'stroke-amber-400/50'}
                  strokeDasharray="3 3"
                  strokeWidth="1.5"
                />
              )
          )}
          {/* Three RRR legs */}
          {state.legs.map((l, i) => (
            <g key={`leg-${i}`}>
              <line x1={sx(l.basePin.x)} y1={sy(l.basePin.y)} x2={sx(l.elbowPin.x)} y2={sy(l.elbowPin.y)} className="stroke-brand-600" strokeWidth="4.5" strokeLinecap="round" />
              <line x1={sx(l.elbowPin.x)} y1={sy(l.elbowPin.y)} x2={sx(l.platformPin.x)} y2={sy(l.platformPin.y)} className="stroke-emerald-600" strokeWidth="4" strokeLinecap="round" />
              <circle cx={sx(l.basePin.x)} cy={sy(l.basePin.y)} r="5.5" className="fill-slate-900 dark:fill-white" />
              <circle cx={sx(l.elbowPin.x)} cy={sy(l.elbowPin.y)} r="4" className="fill-white stroke-brand-700" strokeWidth="2" />
            </g>
          ))}
          {/* Mobile Platform */}
          <polygon
            points={state.platformVertices.map((v) => `${sx(v.x)},${sy(v.y)}`).join(' ')}
            className={state.isSingular ? 'fill-rose-500/30 stroke-rose-600' : 'fill-emerald-500/25 stroke-emerald-600'}
            strokeWidth="2.5"
          />
          <circle cx={sx(px)} cy={sy(py)} r="4" className="fill-slate-900 dark:fill-white" />
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Reachable Closure:</span>{' '}
            <strong className={state.valid ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600'}>
              {state.valid ? 'Yes (3 Legs)' : 'Outside Workspace'}
            </strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">|det J_x| Index:</span>{' '}
            <strong className={`font-mono ${state.isSingular ? 'text-rose-600' : 'text-brand-700 dark:text-brand-300'}`}>
              {state.singularityIndex.toFixed(3)}
            </strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Pose (X, Y, φ):</span>{' '}
            <strong className="font-mono">({px}, {py}, {phiDeg}°)</strong>
          </div>
          <div className="rounded bg-slate-50 p-2 dark:bg-slate-800">
            <span className="text-slate-500">Planar Mobility M:</span> <strong className="font-mono">3 DOF</strong>
          </div>
        </div>
      }
    />
  );
};
