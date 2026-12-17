import React, { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { solveSliderCrank } from '../solvers/unit1Solvers';
import { downloadCsv } from '../utils/csvExport';

// Illustrative benchmark table explicitly flagged as illustrative external-CAD template data
const ILLUSTRATIVE_CAD_SAMPLES = [
  { deg: 0, cadX_mm: 200.0, cadV_ms: 0.0, cadA_ms2: -1052.8 },
  { deg: 45, cadX_mm: 181.2, cadV_ms: -5.32, cadA_ms2: -582.1 },
  { deg: 90, cadX_mm: 141.4, cadV_ms: -6.28, cadA_ms2: 263.9 },
  { deg: 135, cadX_mm: 110.5, cadV_ms: -3.57, cadA_ms2: 598.4 },
  { deg: 180, cadX_mm: 100.0, cadV_ms: 0.0, cadA_ms2: 526.4 },
];

const WORKFLOW_STEPS = [
  '1. Part Modelling: Model Base Frame, Crank (r = 50 mm), Connecting Rod (l = 150 mm), and Piston Block in SOLIDWORKS.',
  '2. Assembly Creation: Insert Base fixed at origin; insert Crank, Conrod, and Piston.',
  '3. Mechanical Mates: Concentric + Coincident hinge mates at O₂, A, B; Concentric/Symmetric guide mate for Piston axis.',
  '4. Rotary Motor: Apply constant CW/CCW rotary motor N = 1200 rpm (ω₂ = 125.66 rad/s) on Crank shaft.',
  '5. Motion Analysis: Enable SOLIDWORKS Motion add-in (or companion GeoGebra slider-crank model); set 360 frames/sec.',
  '6. Plot Kinematics: Create Results Plots for Linear Displacement X(t), Velocity V(t), and Acceleration A(t) of Piston face.',
  '7. Export Simulation Data: Export SOLIDWORKS table to CSV for cross-verification.',
  '8. Analytical Cross-Check: Run KineLab exact closed-form solver below using identical dimensions.',
  '9. Calculate % Error: Compare CAD/GeoGebra numerical time-step differentiation against exact calculus.',
  '10. Interpret Results: Explain why coarse integration time steps cause small errors (~0.2–1.0%) at peak acceleration.',
];

export const CaseStudy2MotionCad: React.FC = () => {
  const [rpm, setRpm] = useState(1200);
  const [userCadAccel, setUserCadAccel] = useState(-1046.5);
  const [testDeg, setTestDeg] = useState(0);

  const omega = (2 * Math.PI * rpm) / 60;

  const comparison = useMemo(() => {
    const exact = solveSliderCrank({ crankRadius: 50, conrodLength: 150, offset: 0, theta2Deg: testDeg, omega2RadS: omega });
    const exactA_ms2 = exact.pistonAcceleration / 1000;
    const pctError =
      Math.abs(exactA_ms2) > 1e-4 ? (Math.abs(userCadAccel - exactA_ms2) / Math.abs(exactA_ms2)) * 100 : 0;
    return {
      exactX_mm: exact.pistonX,
      exactV_ms: exact.pistonVelocity / 1000,
      exactA_ms2,
      pctError,
    };
  }, [omega, testDeg, userCadAccel]);

  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-bold uppercase text-amber-800 dark:bg-amber-950 dark:text-amber-300">
          Advanced Case Study 2 (Syllabus-Mandated • CO2)
        </span>
        <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
          SOLIDWORKS Motion & GeoGebra Slider-Crank Verification Workflow
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Desktop SOLIDWORKS Motion must be executed on university-licensed workstations. Below is the complete
          10-step CAD tutorial, clearly labelled illustrative benchmark data (r = 50 mm, l = 150 mm, 1200 rpm), and a live
          browser analytical comparator.
        </p>
      </div>

      {/* 10-Step Workflow */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="mb-2 text-xs font-bold uppercase text-slate-500">10-Step CAD & Analytical Verification Procedure</div>
        <ol className="grid gap-1.5 text-xs text-slate-700 md:grid-cols-2 dark:text-slate-300">
          {WORKFLOW_STEPS.map((st) => (
            <li key={st} className="rounded bg-white px-3 py-2 dark:bg-slate-900">
              {st}
            </li>
          ))}
        </ol>
      </div>

      {/* Illustrative Benchmark Table + Download */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
            Illustrative Sample CSV Benchmark (r = 50 mm, l = 150 mm, N = 1200 rpm) — Compare Against Exact Analytical Solver
          </div>
          <button
            type="button"
            onClick={() =>
              downloadCsv(
                'illustrative-solidworks-slider-crank.csv',
                ['Note', 'theta2_deg', 'CAD_x_mm', 'CAD_v_ms', 'CAD_a_ms2', 'Analytical_a_ms2'],
                ILLUSTRATIVE_CAD_SAMPLES.map((row) => {
                  const ex = solveSliderCrank({ crankRadius: 50, conrodLength: 150, theta2Deg: row.deg, omega2RadS: (2 * Math.PI * 1200) / 60 });
                  return ['ILLUSTRATIVE SAMPLE', row.deg, row.cadX_mm, row.cadV_ms, row.cadA_ms2, (ex.pistonAcceleration / 1000).toFixed(2)];
                })
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <Download className="h-3.5 w-3.5" /> Download Illustrative CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left font-mono text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60">
                <th className="p-2">θ₂ (°)</th>
                <th className="p-2">Illustrative CAD x (mm)</th>
                <th className="p-2">Exact Solver x (mm)</th>
                <th className="p-2">Illustrative CAD a (m/s²)</th>
                <th className="p-2">Exact Solver a (m/s²)</th>
                <th className="p-2">% Difference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {ILLUSTRATIVE_CAD_SAMPLES.map((row) => {
                const ex = solveSliderCrank({ crankRadius: 50, conrodLength: 150, theta2Deg: row.deg, omega2RadS: (2 * Math.PI * 1200) / 60 });
                const exA = ex.pistonAcceleration / 1000;
                const err = (Math.abs(row.cadA_ms2 - exA) / Math.abs(exA)) * 100;
                return (
                  <tr key={row.deg}>
                    <td className="p-2 font-bold">{row.deg}°</td>
                    <td className="p-2">{row.cadX_mm.toFixed(2)}</td>
                    <td className="p-2 text-brand-600">{ex.pistonX.toFixed(2)}</td>
                    <td className="p-2">{row.cadA_ms2.toFixed(1)}</td>
                    <td className="p-2 text-brand-600">{exA.toFixed(1)}</td>
                    <td className="p-2 text-emerald-600">{err.toFixed(2)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live Student % Error Checker */}
      <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs md:grid-cols-4 dark:border-slate-800 dark:bg-slate-950/60">
        <label className="block">
          <span className="font-semibold">Motor Speed N (rpm)</span>
          <input type="number" value={rpm} onChange={(e) => setRpm(Number(e.target.value) || 100)} className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="font-semibold">Test Angle θ₂ (°)</span>
          <input type="number" value={testDeg} onChange={(e) => setTestDeg(Number(e.target.value) || 0)} className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="font-semibold">Your CAD / Graphical a (m/s²)</span>
          <input type="number" step="0.1" value={userCadAccel} onChange={(e) => setUserCadAccel(Number(e.target.value) || 0)} className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" />
        </label>
        <div className="rounded-lg bg-white p-2.5 dark:bg-slate-900">
          <div className="text-slate-500">Exact Analytical a_B</div>
          <div className="font-mono text-sm font-bold text-brand-600">{comparison.exactA_ms2.toFixed(2)} m/s²</div>
          <div className="mt-0.5 font-semibold text-emerald-600">Error: {comparison.pctError.toFixed(2)}%</div>
        </div>
      </div>
    </section>
  );
};
