import React, { useState } from 'react';
import { SYLLABUS_TOPICS } from '../data/syllabusData';
import { UnitId } from '../types/kinelab';

export const SyllabusPage: React.FC = () => {
  const [unitFilter, setUnitFilter] = useState<'all' | UnitId>('all');

  const rows =
    unitFilter === 'all' ? SYLLABUS_TOPICS : SYLLABUS_TOPICS.filter((item) => item.unitId === unitFilter);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Complete MEPC203 Syllabus & Curriculum Coverage Matrix
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Mapped directly from the Official Pattern 2026 Syllabus with verified printed & PDF textbook citations.
          </p>
        </div>

        <label className="text-xs font-semibold">
          <span className="mr-2 text-slate-500">Filter Unit:</span>
          <select
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value as 'all' | UnitId)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            <option value="all">All Five Units (CO1–CO5)</option>
            <option value="unit-1">Unit I — Mechanisms & Mobility (CO1)</option>
            <option value="unit-2">Unit II — Velocity & Acceleration (CO2)</option>
            <option value="unit-3">Unit III — Kinematic Synthesis (CO3)</option>
            <option value="unit-4">Unit IV — Cams & Followers (CO4)</option>
            <option value="unit-5">Unit V — Gears & Hooke’s Joint (CO5)</option>
          </select>
        </label>
      </header>

      <div className="space-y-4">
        {rows.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600">{item.unitLabel}</span>
              <div className="flex gap-2 text-xs font-mono">
                <span className="rounded bg-brand-100 px-2 py-0.5 font-bold text-brand-800 dark:bg-brand-950 dark:text-brand-200">
                  {item.co}
                </span>
                <span className="rounded bg-slate-100 px-2 py-0.5 dark:bg-slate-800">{item.btl}</span>
              </div>
            </div>

            <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">{item.topic}</h2>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.subtopics.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-4 grid gap-3 border-t border-slate-100 pt-3 text-xs md:grid-cols-3 dark:border-slate-800">
              <div>
                <div className="font-bold text-slate-500">Planned Simulation</div>
                <div className="mt-0.5 text-slate-800 dark:text-slate-200">{item.simulationName}</div>
              </div>
              <div>
                <div className="font-bold text-slate-500">Industrial Application & Lab</div>
                <div className="mt-0.5 text-slate-800 dark:text-slate-200">
                  {item.industrialApplication} ({item.labMapping})
                </div>
              </div>
              <div>
                <div className="font-bold text-slate-500">Verified Textbook Citations</div>
                <ul className="mt-0.5 space-y-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                  {item.citations.map((c, idx) => (
                    <li key={idx}>
                      [{c.author}, {c.chapter} {c.section}, pr. pp. {c.printedPages} (PDF pp. {c.pdfPages})]
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
