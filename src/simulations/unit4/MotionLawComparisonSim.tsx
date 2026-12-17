import React, { useMemo, useState } from 'react';
import { SimulationShell } from '../../components/SimulationShell';
import { CamMotionLaw, evalMotionLawNormalized } from '../../solvers/unit4Solvers';
import { downloadCsv } from '../../utils/csvExport';

interface Props {
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
}

const LAWS: { id: CamMotionLaw; color: string; label: string }[] = [
  { id: 'UV', color: 'stroke-slate-500', label: 'UV (Uniform Vel)' },
  { id: 'SHM', color: 'stroke-brand-600', label: 'SHM (Harmonic)' },
  { id: 'UAD', color: 'stroke-amber-500', label: 'UAD (Parabolic)' },
  { id: 'Cycloidal', color: 'stroke-emerald-600', label: 'Cycloidal' },
];

export const MotionLawComparisonSim: React.FC<Props> = ({ isCompleted, onMarkCompleted }) => {
  const [lift, setLift] = useState(40);
  const [betaDeg, setBetaDeg] = useState(90);
  const [metric, setMetric] = useState<'s' | 'v' | 'a'>('a');

  const betaRad = (betaDeg * Math.PI) / 180;

  const series = useMemo(() => {
    const out: Record<CamMotionLaw, string> = { UV: '', SHM: '', UAD: '', Cycloidal: '' };
    const peakV = (2 * lift) / betaRad;
    const peakA = (2 * Math.PI * lift) / (betaRad * betaRad);

    for (const l of LAWS) {
      const pts: string[] = [];
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const ev = evalMotionLawNormalized(l.id, u, betaRad, lift);
        const val = metric === 's' ? ev.s : metric === 'v' ? ev.ds_dth : ev.d2s_dth2;
        const norm = metric === 's' ? val / lift : metric === 'v' ? val / peakV : val / peakA;
        const x = 35 + u * 375;
        const y = (metric === 'a' ? 115 : 180) - norm * (metric === 'a' ? 75 : 135);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      out[l.id] = pts.join(' ');
    }
    return out;
  }, [lift, betaRad, metric]);

  return (
    <SimulationShell
      id="u4-motion-comparison"
      title="Sim 4.5: Cam Motion Law Overlay (UV vs. SHM vs. UAD vs. Cycloidal)"
      subtitle="Compare dimensionless displacement, velocity, and acceleration curves side by side on identical rise intervals."
      equations={[
        'V_{\\max,\\text{UV}} = \\frac{h}{\\beta} < \\frac{1.57h}{\\beta} (\\text{SHM}) < \\frac{2h}{\\beta} (\\text{UAD/Cyc})',
        'A_{\\max,\\text{UAD}} = \\frac{4h}{\\beta^2} < \\frac{4.93h}{\\beta^2} (\\text{SHM}) < \\frac{6.28h}{\\beta^2} (\\text{Cyc})',
      ]}
      onReset={() => {
        setLift(40);
        setBetaDeg(90);
        setMetric('a');
      }}
      onExportCsv={() =>
        downloadCsv(
          'cam-motion-law-benchmarks.csv',
          ['Law', 'Max_Vel_Factor_(h/beta)', 'Max_Accel_Factor_(h/beta^2)', 'Jerk_Boundary_Behavior'],
          [
            ['UV', '1.00', 'Infinite impulses', 'Infinite jumps at start & end'],
            ['SHM', '1.571 (pi/2)', '4.935 (pi^2/2)', 'Infinite jerk jumps at start & end'],
            ['UAD', '2.000', '4.000', 'Infinite jerk at start, midpoint, end'],
            ['Cycloidal', '2.000', '6.283 (2*pi)', 'FINITE continuous jerk everywhere'],
          ]
        )
      }
      isCompleted={isCompleted}
      onMarkCompleted={onMarkCompleted}
      controls={
        <div className="space-y-3 text-xs">
          <div className="flex gap-1.5">
            {[
              { id: 's' as const, lbl: 'Disp s' },
              { id: 'v' as const, lbl: 'Velocity v' },
              { id: 'a' as const, lbl: 'Accel a' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMetric(m.id)}
                className={`flex-1 rounded-lg py-1.5 font-semibold ${
                  metric === m.id ? 'bg-brand-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                {m.lbl}
              </button>
            ))}
          </div>
          <label className="block">
            <div className="flex justify-between">
              <span>Lift h (mm)</span>
              <span className="font-mono font-bold">{lift}</span>
            </div>
            <input type="range" min={10} max={60} value={lift} onChange={(e) => setLift(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
          <label className="block">
            <div className="flex justify-between">
              <span>Rise Angle β (°)</span>
              <span className="font-mono font-bold">{betaDeg}°</span>
            </div>
            <input type="range" min={45} max={150} value={betaDeg} onChange={(e) => setBetaDeg(Number(e.target.value))} className="w-full accent-brand-600" />
          </label>
        </div>
      }
      visualization={
        <svg viewBox="0 0 430 225" className="w-full max-w-xl" role="img" aria-label="Cam motion law overlay">
          <line x1="35" y1={metric === 'a' ? 115 : 180} x2="410" y2={metric === 'a' ? 115 : 180} className="stroke-slate-300 dark:stroke-slate-700" />
          {LAWS.map((l) => (
            <polyline key={l.id} fill="none" className={l.color} strokeWidth="2.5" points={series[l.id]} />
          ))}
          <text x="35" y="20" className="fill-emerald-600 text-[10px] font-bold">Green: Cycloidal |</text>
          <text x="128" y="20" className="fill-brand-600 text-[10px] font-bold">Blue: SHM |</text>
          <text x="188" y="20" className="fill-amber-600 text-[10px] font-bold">Amber: UAD |</text>
          <text x="255" y="20" className="fill-slate-500 text-[10px] font-bold">Gray: UV</text>
        </svg>
      }
      readout={
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Lowest Peak Accel</div>
            <div className="font-bold text-amber-600">UAD (4h/β²)</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Lowest Peak Vel</div>
            <div className="font-bold">UV (h/β) — Shocks!</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">Finite Boundary Jerk</div>
            <div className="font-bold text-emerald-600">Cycloidal ONLY</div>
          </div>
          <div className="rounded bg-white p-2 dark:bg-slate-900">
            <div className="text-slate-500">High-Speed Winner</div>
            <div className="font-bold text-emerald-600">Cycloidal</div>
          </div>
        </div>
      }
    />
  );
};
