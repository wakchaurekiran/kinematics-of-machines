import React, { useEffect, useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { solveSpurGearPair } from '../../solvers/unit5Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

export const SpurGearMeshSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [moduleMm, setModuleMm] = useState(4);
  const [z1, setZ1] = useState(18);
  const [z2, setZ2] = useState(32);
  const [phiDeg, setPhiDeg] = useState(20);
  const [rpm1, setRpm1] = useState(60);
  const [theta1, setTheta1] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (!isRunning) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTheta1((t) => (t + rpm1 * 6 * dt * speed) % 360);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isRunning, rpm1, speed]);

  const mesh = useMemo(
    () => solveSpurGearPair({ moduleMm, pinionTeeth: z1, gearTeeth: z2, pressureAngleDeg: phiDeg, inputRpm: rpm1 }),
    [moduleMm, z1, z2, phiDeg, rpm1]
  );

  const scale = mesh.valid ? 260 / Math.max(mesh.centerDistanceMm + mesh.ra1Mm + mesh.ra2Mm, 50) : 1;
  const x1 = 90 + mesh.ra1Mm * scale * 0.65;
  const x2 = x1 + mesh.centerDistanceMm * scale;
  const cy = 165;
  const theta2 = -(theta1 * z1) / z2;

  const drawSpokes = (cx: number, r: number, angDeg: number, count: number, color: string) =>
    Array.from({ length: count }).map((_, idx) => {
      const a = ((angDeg + (idx * 360) / count) * Math.PI) / 180;
      return (
        <line
          key={idx}
          x1={cx}
          y1={cy}
          x2={cx + r * Math.cos(a)}
          y2={cy + r * Math.sin(a)}
          stroke={color}
          strokeWidth={2}
          strokeOpacity={0.7}
        />
      );
    });

  // Line of action through pitch point at (x1 + rp1*scale, cy) inclined at (90 - phi)
  const xp = x1 + mesh.rp1Mm * scale;
  const phiRad = (phiDeg * Math.PI) / 180;
  const loaLen = 95;
  const dxLoa = loaLen * Math.sin(phiRad);
  const dyLoa = loaLen * Math.cos(phiRad);

  return (
    <SimulationShell
      id="u5-spur-mesh"
      title="Spur Gear Meshing, Contact Ratio & Interference Lab"
      subtitle="Evaluate path of approach/recess, contact ratio m_c, sliding velocity & involute interference limits"
      equations={[
        'm_c = \\frac{\\sqrt{R_{a2}^2-R_{b2}^2} + \\sqrt{R_{a1}^2-R_{b1}^2} - C\\sin\\phi}{\\pi m\\cos\\phi}',
        'Z_{\\min,\\text{rack}} = \\frac{2}{\\sin^2\\phi}',
      ]}
      warnings={mesh.warnings}
      isRunning={isRunning}
      onToggleRun={() => setIsRunning((r) => !r)}
      onStep={() => setTheta1((t) => (t + 5) % 360)}
      onReset={() => {
        setModuleMm(4);
        setZ1(18);
        setZ2(32);
        setPhiDeg(20);
        setRpm1(60);
        setTheta1(0);
      }}
      speed={speed}
      onSpeedChange={setSpeed}
      onExportCsv={() =>
        downloadCsv(
          'spur_gear_mesh_summary.csv',
          ['Param', 'Value', 'Units'],
          [
            ['Center Distance C', mesh.centerDistanceMm.toFixed(3), 'mm'],
            ['Path of Approach', mesh.pathOfApproachMm.toFixed(3), 'mm'],
            ['Path of Recess', mesh.pathOfRecessMm.toFixed(3), 'mm'],
            ['Total Path of Contact', mesh.pathOfContactMm.toFixed(3), 'mm'],
            ['Contact Ratio m_c', mesh.contactRatio.toFixed(4), '-'],
            ['Max Sliding Vel', mesh.maxSlidingVelocityMmS.toFixed(2), 'mm/s'],
            ['Interference', mesh.interferenceDetected ? 'YES' : 'NO', 'flag'],
          ]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <label className="block">
            <span className="font-semibold">Pinion Teeth Z₁: {z1}</span>
            <input type="range" min={8} max={40} value={z1} onChange={(e) => setZ1(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Gear Teeth Z₂: {z2}</span>
            <input type="range" min={14} max={72} value={z2} onChange={(e) => setZ2(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Module m: {moduleMm} mm</span>
            <input type="range" min={2} max={8} step={0.5} value={moduleMm} onChange={(e) => setModuleMm(Number(e.target.value))} className="mt-1 w-full" />
          </label>
          <label className="block">
            <span className="font-semibold">Pressure Angle φ: {phiDeg}°</span>
            <select value={phiDeg} onChange={(e) => setPhiDeg(Number(e.target.value))} className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-700 dark:bg-slate-800">
              <option value={14.5}>14.5° (Z_min rack = 32)</option>
              <option value={20}>20° (Z_min rack = 18)</option>
              <option value={25}>25° (Z_min rack = 12)</option>
            </select>
          </label>
          <label className="block">
            <span className="font-semibold">Pinion Speed N₁: {rpm1} rpm</span>
            <input type="range" min={10} max={300} step={10} value={rpm1} onChange={(e) => setRpm1(Number(e.target.value))} className="mt-1 w-full" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 460 330" className="h-80 w-full rounded-lg bg-slate-950">
          {/* Addendum & Pitch circles */}
          <circle cx={x1} cy={cy} r={mesh.ra1Mm * scale} fill="#0284c7" fillOpacity={0.14} stroke="#38bdf8" strokeWidth={1.2} />
          <circle cx={x1} cy={cy} r={mesh.rp1Mm * scale} fill="none" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth={1.3} />
          <circle cx={x1} cy={cy} r={mesh.rb1Mm * scale} fill="none" stroke="#22d3ee" strokeDasharray="2 3" strokeWidth={1} />
          {drawSpokes(x1, mesh.rp1Mm * scale, theta1, z1 > 20 ? 6 : 4, '#38bdf8')}

          <circle cx={x2} cy={cy} r={mesh.ra2Mm * scale} fill="#059669" fillOpacity={0.14} stroke="#34d399" strokeWidth={1.2} />
          <circle cx={x2} cy={cy} r={mesh.rp2Mm * scale} fill="none" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth={1.3} />
          <circle cx={x2} cy={cy} r={mesh.rb2Mm * scale} fill="none" stroke="#22d3ee" strokeDasharray="2 3" strokeWidth={1} />
          {drawSpokes(x2, mesh.rp2Mm * scale, theta2, 6, '#34d399')}

          {/* Line of Action */}
          <line x1={xp - dxLoa} y1={cy - dyLoa} x2={xp + dxLoa} y2={cy + dyLoa} stroke="#f43f5e" strokeWidth={1.8} />
          <circle cx={xp} cy={cy} r={4} fill="#fbbf24" />
          <text x={xp - 16} y={cy - 10} fontSize={10} fill="#fbbf24" fontWeight="bold">Pitch P</text>
          <text x={14} y={22} fontSize={10.5} fill={mesh.interferenceDetected ? '#f87171' : '#34d399'} fontWeight="bold">
            {mesh.interferenceDetected ? 'WARNING: INVOLUTION INTERFERENCE' : `Safe Mesh • Contact Ratio m_c = ${mesh.contactRatio.toFixed(2)}`}
          </text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Contact Ratio m_c</div>
            <div className="font-mono font-bold text-brand-700 dark:text-brand-300">{mesh.contactRatio.toFixed(3)}</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Path of Contact</div>
            <div className="font-mono font-bold">{mesh.pathOfContactMm.toFixed(2)} mm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Center Distance C</div>
            <div className="font-mono font-bold">{mesh.centerDistanceMm.toFixed(1)} mm</div>
          </div>
          <div className="rounded bg-slate-100 p-2 dark:bg-slate-800">
            <div className="text-slate-500">Max Sliding Vel</div>
            <div className="font-mono font-bold">{mesh.maxSlidingVelocityMmS.toFixed(1)} mm/s</div>
          </div>
        </div>
      }
    />
  );
};
