import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { MathBlock } from './MathBlock';
import { SolvedNumericalProblem } from '../content/unit-01/unit1Numericals';

interface Props {
  problems: SolvedNumericalProblem[];
}

export const SolvedNumericalsSection: React.FC<Props> = ({ problems }) => {
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Foundation' | 'Intermediate' | 'Advanced'>('All');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const visible =
    difficultyFilter === 'All' ? problems : problems.filter((p) => p.difficulty === difficultyFilter);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Solved Numerical Problems ({problems.length} Step-by-Step Worked Examples)
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Attempt independently first using the given data & equations before expanding full analytical solutions.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          {(['All', 'Foundation', 'Intermediate', 'Advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setDifficultyFilter(lvl)}
              className={`rounded-lg px-3 py-1.5 font-semibold ${
                difficultyFilter === lvl
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 dark:border-slate-700'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {visible.map((prob) => {
          const isOpen = !!revealedIds[prob.id];
          return (
            <article
              key={prob.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="rounded bg-brand-100 px-2 py-0.5 text-brand-800 dark:bg-brand-950 dark:text-brand-200">
                    Problem #{prob.number}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 ${
                      prob.difficulty === 'Foundation'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : prob.difficulty === 'Intermediate'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    }`}
                  >
                    {prob.difficulty}
                  </span>
                  <span className="text-slate-500">{prob.topic}</span>
                </div>
              </div>

              <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white">{prob.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{prob.statement}</p>

              <div className="mt-3 grid gap-3 rounded-lg bg-slate-50 p-3 text-xs md:grid-cols-3 dark:bg-slate-950/60">
                <div>
                  <div className="font-bold text-slate-500">Given Data</div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">
                    {prob.givenData.map((g, i) => (
                      <li key={i}>{g}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-bold text-slate-500">Required Results</div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">
                    {prob.required.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-bold text-slate-500">Assumptions</div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4">
                    {prob.assumptions.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleReveal(prob.id)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-brand-300 bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800 hover:bg-brand-100 dark:border-brand-800 dark:bg-brand-950/50 dark:text-brand-200"
              >
                {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                {isOpen ? 'Hide Step-by-Step Solution' : 'Reveal Step-by-Step Solution'}
              </button>

              {isOpen && (
                <div className="mt-4 space-y-3 border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
                  <div>
                    <div className="font-bold text-slate-500">Governing Equations</div>
                    {prob.equationsLatex.map((eq, i) => (
                      <MathBlock key={i} latex={eq} displayMode />
                    ))}
                  </div>

                  <div>
                    <div className="font-bold text-slate-500">Step-by-Step Calculations</div>
                    <ol className="mt-1 list-decimal space-y-1 pl-5 text-slate-700 dark:text-slate-300">
                      {prob.steps.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 font-semibold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
                    Final Answer: {prob.finalAnswer}
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
                      <div className="font-bold text-slate-700 dark:text-slate-200">Engineering Interpretation</div>
                      <p className="mt-1 text-slate-600 dark:text-slate-400">{prob.interpretation}</p>
                    </div>
                    <div className="rounded-lg bg-rose-50 p-3 dark:bg-rose-950/40">
                      <div className="font-bold text-rose-800 dark:text-rose-300">Common Mistakes to Avoid</div>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-rose-900 dark:text-rose-200">
                        {prob.commonMistakes.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="font-mono text-[11px] text-slate-500">Verified Reference: {prob.citation}</div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
