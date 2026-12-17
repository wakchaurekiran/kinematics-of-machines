import React, { useEffect, useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveHookesJoint } from '../../solvers/unit5Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const HookesJointSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [alphaDeg, setAlphaDeg] = useState(25);
  const [omega1, setOmega1] = useState(50);
  const [thetaDeg, setThetaDeg] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setThetaDeg((t) => (t + 75 * dt) % 360);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isRunning]);

  const current = useMemo(() => solveHookesJoint({ alphaDeg, omega1RadS: omega1, thetaDeg }), [alphaDeg, omega1, thetaDeg]);

  const curvePts = useMemo(() => {
    const pts: { th: number; ratio: number }[] = [];
    for (let th = 0; th <= 360; th += 5) {
      const r = solveHookesJoint({ alphaDeg, omega1RadS: omega1, thetaDeg: th });
      pts.push({ th, ratio: r.omegaRatio });
    }
    return pts;
  }, [alphaDeg, omega1]);

  const polyline = useMemo(() => {
    return curvePts
      .map((p) => {
        const x = 36 + (p.th / 360) * 350;
        const y = 130 - (p.ratio - 1.0) * 140;
        return `${x.toFixed(1)},${Math.max(18, Math.min(242, y)).toFixed(1)}`;
      })
      .join(' ');
  }, [curvePts]);

  const curX = 36 + (thetaDeg / 360) * 350;
  const curY = Math.max(18, Math.min(242, 130 - (current.omegaRatio - 1.0) * 140));

  return (
    <SimulationShell
      id="u5-hookes-joint"
      title="Single Hooke's (Universal) Joint Velocity Fluctuation"
      subtitle="Observe cyclic ω₂/ω₁ variation between cos α and sec α as shaft inclination angle α increases"
      equations={[
        '\\frac{\\omega_2}{\\omega_1} = \\frac{\\cos\\alpha}{1 - \\sin^2\\alpha\\cos^2\\theta}',
        'K = \\frac{\\omega_{2,\\max} - \\omega_{2,\\min}}{\\omega_1} = \\tan\\alpha\\sin\\alpha',
      ]}
      warnings={current.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setThetaDeg((t) => (t + 10) % 360)}
      onReset={() => {
        setAlphaDeg(25);
        setOmega1(50);
        setThetaDeg(0);
      }}
      onExportCsv={() =>
        downloadCsv(
          `hookes_joint_alpha_${alphaDeg}.csv`,
          ['theta_deg', 'omega2_over_omega1', 'omega2_rad_s'],
          curvePts.map((p) => [p.th, p.ratio.toFixed(5), (p.ratio * omega1).toFixed(3)])
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <span className="font-semibold">Shaft Inclination α: {alphaDeg}°</span>
            <input type="range" min={0} max={45} step={1} value={alphaDeg} onChange={(e) => setAlphaDeg(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Input Shaft Speed ω₁: {omega1} rad/s</span>
            <input type="range" min={10} max={200} step={5} value={omega1} onChange={(e) => setOmega1(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Driving Shaft Angle θ: {thetaDeg.toFixed(0)}°</span>
            <input type="range" min={0} max={360} step={5} value={thetaDeg} onChange={(e) => setThetaDeg(Number(e.target.value))} className="mt-1 w-full" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 410 260" className="h-64 w-full rounded-lg bg-slate-950">
          <line x1={36} y1={130} x2={386} y2={130} stroke="#475569" strokeDasharray="4 4" strokeWidth={1.2} />
          <line x1={36} y1={20} x2={36} y2={240} stroke="#475569" strokeWidth={1.2} />
          <polyline fill="none" stroke="#38bdf8" strokeWidth={2.4} points={polyline} />
          <circle cx={curX} cy={curY} r={5} fill="#fbbf24" />
          <text x={44} y={24} fontSize={10} fill="#38bdf8">ω₂ / ω₁ over 360° (dashed line = 1.00)</text>
          <text x={44} y={246} fontSize={10} fill="#94a3b8">
            Max ratio = {(1 / Math.cos((alphaDeg * Math.PI) / 180)).toFixed(3)} at 0°, 180° | Min = {Math.cos((alphaDeg * Math.PI) / 180).toFixed(3)} at 90°, 270°
          </text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Current ω₂</div>
            <div className="font-mono font-bold text-brand-700 dark:text-brand-300">{current.omega2RadS.toFixed(2)} rad/s</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Max / Min ω₂</div>
            <div className="font-mono font-bold">{current.omega2MaxRadS.toFixed(1)} / {current.omega2MinRadS.toFixed(1)}</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Fluctuation K</div>
            <div className="font-mono font-bold text-amber-600">{(current.fluctuationCoefficient * 100).toFixed(1)}%</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Angular Accel α₂</div>
            <div className="font-mono font-bold">{current.alpha2RadS2.toFixed(1)} rad/s²</div>
          </div>
        </div>
      }
    />
  );
};
