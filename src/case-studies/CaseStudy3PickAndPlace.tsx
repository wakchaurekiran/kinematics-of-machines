import React, { useMemo, useState } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { optimizeFourBarPath } from '../solvers/unit3Solvers';
import { downloadCsv } from '../utils/csvExport';

export const CaseStudy3PickAndPlace: React.FC = () => {
  const [pickX, setPickX] = useState(30);
  const [pickY, setPickY] = useState(115);
  const [midX, setMidX] = useState(72);
  const [midY, setMidY] = useState(145);
  const [placeX, setPlaceX] = useState(112);
  const [placeY, setPlaceY] = useState(115);

  const targets = useMemo(
    () => [
      { x: pickX, y: pickY },
      { x: midX, y: midY },
      { x: placeX, y: placeY },
    ],
    [pickX, pickY, midX, midY, placeX, placeY]
  );

  const candidate = useMemo(
    () =>
      optimizeFourBarPath({
        initial: { L1: 140, L2: 52, L3: 125, L4: 98, couplerDist: 78, couplerOffsetDeg: 34 },
        targets,
        minTransmissionDeg: 38,
      }),
    [targets]
  );

  const sc = 1.25;
  const ox = 115;
  const oy = 215;
  const toSvg = (p: { x: number; y: number }) => ({ x: ox + p.x * sc, y: oy - p.y * sc });

  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold uppercase text-amber-800 dark:bg-amber-950 dark:text-amber-300">
          Advanced Case Study 3 (Syllabus-Mandated • CO3)
        </span>
        <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
          Open-Tool Four-Bar Pick-and-Place Mechanism Synthesis & Prototyping
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Define conveyor pick, clearance, and drop target coordinates; refine candidate dimensions for path accuracy
          and transmission angle; cross-verify inside companion tools (MotionGen, PMKS+, LinkLab GPL-3.0 external); and
          export fabrication cut sheets for Tinkerers&apos; Lab laser cutting or 3D printing.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-3 text-xs lg:col-span-5">
          <div className="grid grid-cols-2 gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <label>
              <span>Pick X₁ (mm)</span>
              <input type="number" value={pickX} onChange={(e) => setPickX(Number(e.target.value) || 0)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label>
              <span>Pick Y₁ (mm)</span>
              <input type="number" value={pickY} onChange={(e) => setPickY(Number(e.target.value) || 0)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label>
              <span>Clearance X₂ (mm)</span>
              <input type="number" value={midX} onChange={(e) => setMidX(Number(e.target.value) || 0)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label>
              <span>Clearance Y₂ (mm)</span>
              <input type="number" value={midY} onChange={(e) => setMidY(Number(e.target.value) || 0)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label>
              <span>Place X₃ (mm)</span>
              <input type="number" value={placeX} onChange={(e) => setPlaceX(Number(e.target.value) || 0)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label>
              <span>Place Y₃ (mm)</span>
              <input type="number" value={placeY} onChange={(e) => setPlaceY(Number(e.target.value) || 0)} className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
          </div>

          <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
            <div className="font-bold text-slate-800 dark:text-slate-200">Synthesized Tinkerers&apos; Lab Linkage</div>
            <ul className="mt-1.5 space-y-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
              <li>Ground L₁ = {candidate.L1} mm | Crank L₂ = {candidate.L2.toFixed(1)} mm</li>
              <li>Coupler L₃ = {candidate.L3.toFixed(1)} mm | Rocker L₄ = {candidate.L4.toFixed(1)} mm</li>
              <li>Coupler Bracket: c = {candidate.couplerDist.toFixed(1)} mm @ φ = {candidate.couplerOffsetDeg.toFixed(1)}°</li>
              <li className="font-bold text-emerald-600">
                RMSE Path Error = {candidate.rmseMm.toFixed(2)} mm | γ_min = {candidate.minGammaDeg.toFixed(1)}°
              </li>
            </ul>
            <button
              type="button"
              onClick={() =>
                downloadCsv(
                  'tinkerers-lab-pick-and-place.csv',
                  ['Part', 'PinSpacing_mm', 'Notes'],
                  [
                    ['Ground Frame', candidate.L1, 'O2=(0,0), O4=(L1,0)'],
                    ['Input Crank', candidate.L2.toFixed(2), 'Driven continuously by DC gearmotor'],
                    ['Coupler Triangle', candidate.L3.toFixed(2), `Tip c=${candidate.couplerDist.toFixed(1)} mm at ${candidate.couplerOffsetDeg.toFixed(1)} deg`],
                    ['Output Rocker', candidate.L4.toFixed(2), `Min trans angle ${candidate.minGammaDeg.toFixed(1)} deg`],
                  ]
                )
              }
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
            >
              <Download className="h-3.5 w-3.5" /> Export Tinkerers&apos; Lab Cut Sheet
            </button>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="bg-engineering-grid rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <svg viewBox="0 0 460 250" className="w-full" role="img" aria-label="Pick and place coupler trajectory">
              <polyline
                fill="none"
                className="stroke-brand-600"
                strokeWidth="2.5"
                points={candidate.couplerCurve.map((p) => `${toSvg(p).x.toFixed(1)},${toSvg(p).y.toFixed(1)}`).join(' ')}
              />
              {targets.map((t, idx) => {
                const st = toSvg(t);
                return (
                  <g key={idx}>
                    <circle cx={st.x} cy={st.y} r="5.5" className="fill-rose-600 stroke-white" strokeWidth="1.5" />
                    <text x={st.x + 8} y={st.y - 4} className="fill-rose-600 text-xs font-bold">
                      {idx === 0 ? 'Pick' : idx === 1 ? 'Lift' : 'Place'}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid gap-2 text-xs sm:grid-cols-3">
            {[
              { name: 'MotionGen Pro', license: 'Proprietary Academic SaaS', url: 'https://motiongen.io/' },
              { name: 'PMKS+ (WPI)', license: 'MIT Open Source', url: 'https://app.pmksplus.com/' },
              { name: 'LinkLab', license: 'GPL-3.0 (External Link)', url: 'https://mechsim.dev/' },
            ].map((ext) => (
              <a
                key={ext.name}
                href={ext.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-slate-200 p-2.5 hover:border-brand-500 dark:border-slate-800"
              >
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{ext.name}</div>
                  <div className="text-[10px] text-slate-500">{ext.license}</div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-brand-600" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
