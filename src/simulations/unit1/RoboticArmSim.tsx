import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { RobotConfigType, solveRoboticArm } from '../../solvers/unit1Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const RoboticArmSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [config, setConfig] = useState<RobotConfigType>('2R');
  const [L1, setL1] = useState(95);
  const [L2, setL2] = useState(75);
  const [L3, setL3] = useState(45);
  const [q1, setQ1] = useState(35);
  const [q2, setQ2] = useState(65);
  const [q3, setQ3] = useState(-30);

  const state = useMemo(
    () => solveRoboticArm({ config, L1, L2, L3, q1, q2Deg: q2, q3Deg: q3 }),
    [config, L1, L2, L3, q1, q2, q3]
  );

  const reset = () => {
    setConfig('2R');
    setL1(95);
    setL2(75);
    setL3(45);
    setQ1(35);
    setQ2(65);
    setQ3(-30);
  };

  const ox = 220;
  const oy = 170;
  const scale = 0.72;
  const toSvg = (p: { x: number; y: number }) => ({ x: ox + p.x * scale, y: oy - p.y * scale });
  const svgJoints = state.joints.map(toSvg);

  return (
    <SimulationShell
      id="u1-robotic-arm"
      title="Sim 1.9: Planar Robotic Manipulator (2R / 3R / PR) & Workspace"
      subtitle="Explore open-chain robot kinematics, annular workspace limits (R_min to R_max), and Jacobian singularities."
      equations={[
        '\\mathbf{p}_{2R} = \\begin{bmatrix} L_1\\cos\\theta_1 + L_2\\cos(\\theta_1+\\theta_2) \\\\ L_1\\sin\\theta_1 + L_2\\sin(\\theta_1+\\theta_2) \\end{bmatrix}, \\quad \\det(\\mathbf{J}) = L_1 L_2 \\sin\\theta_2',
      ]}
      warnings={state.warnings}
      onReset={reset}
      onExportCsv={() =>
        downloadCsv(
          'robot-kinematics.csv',
          ['Config', 'DOF', 'q1', 'q2_deg', 'q3_deg', 'EE_x_mm', 'EE_y_mm', 'detJ'],
          [[config, state.dof, q1, q2, config === '3R' ? q3 : 0, state.endEffector.x.toFixed(2), state.endEffector.y.toFixed(2), state.jacobianDet.toFixed(1)]]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <div className="flex gap-1.5">
            {(['2R', '3R', 'PR'] as const).map((cfg) => (
              <button
                key={cfg}
                type="button"
                onClick={() => setConfig(cfg)}
                className={`flex-1 rounded-lg py-1.5 font-semibold ${
                  config === cfg ? 'bg-brand-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                {cfg} Robot
              </button>
            ))}
          </div>

          {[
            { label: config === 'PR' ? 'Column Height L₁ (mm)' : 'Link L₁ (mm)', val: L1, set: setL1, min: 40, max: 130 },
            { label: 'Link L₂ (mm)', val: L2, set: setL2, min: 30, max: 120 },
            ...(config === '3R' ? [{ label: 'Wrist Link L₃ (mm)', val: L3, set: setL3, min: 20, max: 80 }] : []),
            {
              label: config === 'PR' ? 'Prismatic Stroke d₁ (mm)' : 'Joint Angle θ₁ (°)',
              val: q1,
              set: setQ1,
              min: config === 'PR' ? 0 : -180,
              max: config === 'PR' ? L1 : 180,
            },
            { label: 'Joint Angle θ₂ (°)', val: q2, set: setQ2, min: -180, max: 180 },
            ...(config === '3R' ? [{ label: 'Wrist Angle θ₃ (°)', val: q3, set: setQ3, min: -180, max: 180 }] : []),
          ].map((c) => (
            <label key={c.label} className="block">
              <div className="flex justify-between">
                <span>{c.label}</span>
                <span className="font-mono font-bold">{c.val}</span>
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
        </div>
      }
      visualization={
        <svg viewBox="0 0 440 310" className="w-full max-w-xl" role="img" aria-label="Robotic arm reachable workspace">
          {/* Reachable workspace annulus for 2R/3R */}
          {config !== 'PR' && (
            <>
              <circle cx={ox} cy={oy} r={state.rMax * scale} className="fill-brand-500/10 stroke-brand-400" strokeDasharray="4 4" />
              {state.rMin > 0 && (
                <circle cx={ox} cy={oy} r={state.rMin * scale} className="fill-slate-100 stroke-slate-400 dark:fill-slate-950" strokeDasharray="3 3" />
              )}
            </>
          )}
          {config === 'PR' && (
            <rect
              x={ox - L2 * scale}
              y={oy - (L1 + L2) * scale}
              width={2 * L2 * scale}
              height={(L1 + 2 * L2) * scale}
              className="fill-brand-500/10 stroke-brand-400"
              strokeDasharray="4 4"
            />
          )}

          {/* Links */}
          {svgJoints.slice(0, -1).map((pt, i) => {
            const next = svgJoints[i + 1];
            const colors = ['stroke-brand-600', 'stroke-emerald-600', 'stroke-amber-500'];
            return (
              <line
                key={i}
                x1={pt.x}
                y1={pt.y}
                x2={next.x}
                y2={next.y}
                className={colors[i % colors.length]}
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            );
          })}
          {svgJoints.map((pt, i) => (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r={i === svgJoints.length - 1 ? 5.5 : 4.5}
              className={i === svgJoints.length - 1 ? 'fill-rose-600 stroke-white' : 'fill-white stroke-slate-900'}
              strokeWidth="2"
            />
          ))}
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Planar DOF</div>
            <div className="font-mono font-bold text-brand-600">{state.dof} DOF</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">End Effector (X, Y)</div>
            <div className="font-mono font-bold">
              ({state.endEffector.x.toFixed(1)}, {state.endEffector.y.toFixed(1)}) mm
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Workspace Bounds</div>
            <div className="font-mono font-bold">
              {state.rMin} – {state.rMax} mm
            </div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Jacobian det(J)</div>
            <div className="font-mono font-bold">{state.jacobianDet.toFixed(0)}</div>
          </div>
        </div>
      }
    />
  );
};
