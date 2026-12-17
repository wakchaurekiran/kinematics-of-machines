import React, { useMemo, useState } from 'react';
import { Calculator, CheckCircle2, RefreshCw, XCircle } from 'lucide-react';

interface DrillTemplate {
  id: string;
  unitLabel: string;
  title: string;
  generate: (seed: number) => {
    prompt: string;
    expected: number;
    tolerance: number;
    unitLabel: string;
    solutionSteps: string[];
  };
}

function seededInt(seed: number, salt: number, min: number, max: number): number {
  const h = Math.abs(Math.sin(seed * 9301 + salt * 49297) * 233280);
  return min + (Math.floor(h) % (max - min + 1));
}

const DRILL_TEMPLATES: DrillTemplate[] = [
  {
    id: 'drill-u1-qr',
    unitLabel: 'Unit I (CO1)',
    title: 'Quick-Return Mechanism Time Ratio Q',
    generate: (seed) => {
      const beta = seededInt(seed, 1, 110, 160);
      const q = (360 - beta) / beta;
      return {
        prompt: `A crank-and-slotted-lever quick-return mechanism returns over a crank angle β = ${beta}°. Compute its Cutting-to-Return Time Ratio Q.`,
        expected: q,
        tolerance: 0.03,
        unitLabel: 'ratio',
        solutionSteps: [`α_cut = 360° − ${beta}° = ${360 - beta}°`, `Q = ${360 - beta} / ${beta} = ${q.toFixed(3)}`],
      };
    },
  },
  {
    id: 'drill-u2-cor',
    unitLabel: 'Unit II (CO2)',
    title: 'Coriolis Acceleration Magnitude',
    generate: (seed) => {
      const omega = seededInt(seed, 2, 6, 22);
      const vRel = seededInt(seed, 3, 15, 45) / 10;
      const ac = 2 * omega * vRel;
      return {
        prompt: `A block slides radially along a link rotating at ω = ${omega} rad/s with relative sliding speed v_rel = ${vRel.toFixed(1)} m/s. Compute the Coriolis acceleration magnitude (in m/s²).`,
        expected: ac,
        tolerance: 0.1,
        unitLabel: 'm/s²',
        solutionSteps: [`a_Coriolis = 2 × ${omega} × ${vRel.toFixed(1)} = ${ac.toFixed(2)} m/s²`],
      };
    },
  },
  {
    id: 'drill-u3-cheb',
    unitLabel: 'Unit III (CO3)',
    title: 'Chebyshev First Precision Node x₁ (n = 3)',
    generate: (seed) => {
      const a = seededInt(seed, 4, 0, 4);
      const span = seededInt(seed, 5, 4, 12);
      const b = a + span;
      const x1 = 0.5 * (a + b) - 0.5 * (b - a) * Math.cos(Math.PI / 6);
      return {
        prompt: `Determine the FIRST Chebyshev precision point x₁ (k=1 of n=3) on design interval [${a}, ${b}].`,
        expected: x1,
        tolerance: 0.05,
        unitLabel: 'units',
        solutionSteps: [`x₁ = 0.5(${a}+${b}) − 0.5(${span}) cos(30°) = ${(0.5 * (a + b)).toFixed(2)} − ${(0.5 * span * Math.cos(Math.PI / 6)).toFixed(3)} = ${x1.toFixed(3)}`],
      };
    },
  },
  {
    id: 'drill-u4-cyc',
    unitLabel: 'Unit IV (CO4)',
    title: 'Cycloidal Cam Peak Velocity',
    generate: (seed) => {
      const hMm = seededInt(seed, 6, 20, 50);
      const betaDeg = seededInt(seed, 7, 75, 120);
      const rpm = seededInt(seed, 8, 2, 8) * 60;
      const omega = (2 * Math.PI * rpm) / 60;
      const betaRad = (betaDeg * Math.PI) / 180;
      const vMax = 2 * (hMm / 1000) * (omega / betaRad);
      return {
        prompt: `A Cycloidal cam lifts h = ${hMm} mm over β = ${betaDeg}° while spinning at ${rpm} rpm. Calculate peak follower velocity v_max (in m/s).`,
        expected: vMax,
        tolerance: 0.04,
        unitLabel: 'm/s',
        solutionSteps: [
          `ω = 2π(${rpm})/60 = ${omega.toFixed(3)} rad/s, β = ${betaRad.toFixed(4)} rad`,
          `v_max = 2 × ${(hMm / 1000).toFixed(3)} × (${omega.toFixed(2)} / ${betaRad.toFixed(3)}) = ${vMax.toFixed(3)} m/s`,
        ],
      };
    },
  },
  {
    id: 'drill-u5-plan',
    unitLabel: 'Unit V (CO5)',
    title: 'Fixed-Ring Planetary Carrier Output RPM',
    generate: (seed) => {
      const zS = seededInt(seed, 9, 16, 30);
      const zR = zS * seededInt(seed, 10, 2, 4);
      const nSun = seededInt(seed, 11, 5, 15) * 100;
      const nCarrier = (nSun * zS) / (zS + zR);
      return {
        prompt: `An epicyclic planetary train has Z_S = ${zS} teeth and Ring Z_R = ${zR} teeth (Ring held fixed). If Sun turns at +${nSun} rpm, find Carrier speed (in rpm).`,
        expected: nCarrier,
        tolerance: 0.5,
        unitLabel: 'rpm',
        solutionSteps: [`N_C = N_S × Z_S / (Z_S + Z_R) = ${nSun} × ${zS} / ${zS + zR} = ${nCarrier.toFixed(2)} rpm`],
      };
    },
  },
];

export const PracticeProblemsPage: React.FC = () => {
  const [seed, setSeed] = useState(1);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [showSol, setShowSol] = useState<Record<string, boolean>>({});

  const drills = useMemo(
    () =>
      DRILL_TEMPLATES.map((tpl) => ({
        ...tpl,
        instance: tpl.generate(seed),
      })),
    [seed]
  );

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <Calculator className="h-4 w-4" /> Parameterized Practice Drills (Units I–V)
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Practice Problems & Tolerance-Checked Parameterized Drills
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Generate unlimited fresh numerical parameters across all five units and check your hand calculations directly against closed-form answers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 1);
              setInputs({});
              setChecked({});
              setShowSol({});
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-brand-700"
          >
            <RefreshCw className="h-4 w-4" /> Generate Fresh Parameter Set (#{seed})
          </button>
        </div>
      </header>

      <div className="space-y-4">
        {drills.map(({ id, unitLabel, title, instance }) => {
          const val = Number(inputs[id]);
          const isChecked = checked[id];
          const isOk = isChecked && Number.isFinite(val) && Math.abs(val - instance.expected) <= instance.tolerance;

          return (
            <article
              key={id}
              className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 text-xs shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-brand-100 px-2 py-0.5 font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-200">
                  {unitLabel}
                </span>
                {isChecked && (
                  <span className={`inline-flex items-center gap-1 font-bold ${isOk ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {isOk ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                    {isOk ? `Correct! (${instance.expected.toFixed(3)} ${instance.unitLabel})` : 'Out of tolerance — inspect steps'}
                  </span>
                )}
              </div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{title}</h2>
              <p className="text-sm text-slate-800 dark:text-slate-200">{instance.prompt}</p>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  step="any"
                  value={inputs[id] ?? ''}
                  onChange={(e) => {
                    setInputs((p) => ({ ...p, [id]: e.target.value }));
                    setChecked((p) => ({ ...p, [id]: false }));
                  }}
                  placeholder={`Enter answer (${instance.unitLabel})`}
                  className="w-52 rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-800"
                />
                <button
                  type="button"
                  onClick={() => setChecked((p) => ({ ...p, [id]: true }))}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 font-bold text-white hover:bg-emerald-700"
                >
                  Check Answer
                </button>
                <button
                  type="button"
                  onClick={() => setShowSol((p) => ({ ...p, [id]: !p[id] }))}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                  {showSol[id] ? 'Hide Steps' : 'Reveal Steps'}
                </button>
              </div>

              {showSol[id] && (
                <ol className="list-inside list-decimal space-y-1 rounded-lg bg-slate-50 p-3 font-mono text-[11px] text-slate-700 dark:bg-slate-950/60 dark:text-slate-300">
                  {instance.solutionSteps.map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ol>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
