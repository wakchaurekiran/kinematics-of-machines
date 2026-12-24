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
  const [hintIds, setHintIds] = useState<Record<string, boolean>>({});
  const [similarIds, setSimilarIds] = useState<Record<string, boolean>>({});

  const visible =
    difficultyFilter === 'All' ? problems : problems.filter((p) => p.difficulty === difficultyFilter);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const toggleHint = (id: string) => {
    setHintIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const toggleSimilar = (id: string) => {
    setSimilarIds((prev) => ({ ...prev, [id]: !prev[id] }));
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

              <div className="mt-3 flex flex-wrap gap-2">
                {prob.hint && (
                  <button
                    type="button"
                    onClick={() => toggleHint(prob.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
                  >
                    {hintIds[prob.id] ? 'Hide Hint' : 'Show Hint'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => toggleReveal(prob.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-300 bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800 hover:bg-brand-100 dark:border-brand-800 dark:bg-brand-950/50 dark:text-brand-200"
                >
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  {isOpen ? 'Hide Solution' : 'Show Solution'}
                </button>
                {prob.similarVariant && (
                  <button
                    type="button"
                    onClick={() => toggleSimilar(prob.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
                  >
                    {similarIds[prob.id] ? 'Hide Similar Problem' : 'Try a Similar Problem'}
                  </button>
                )}
              </div>

              {hintIds[prob.id] && prob.hint && (
                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                  <strong>Hint:</strong> {prob.hint}
                </div>
              )}

              {similarIds[prob.id] && prob.similarVariant && (
                <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                  <div><strong>Follow-Up Variant:</strong> {prob.similarVariant.question}</div>
                  <div className="mt-1.5 font-mono text-[11px]">
                    <strong>Verified Check:</strong> {prob.similarVariant.answer}
                  </div>
                </div>
              )}

              {isOpen && (
                <div className="mt-4 space-y-3 border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
                  {prob.linkJointTable && prob.linkJointTable.length > 0 && (
                    <div>
                      <div className="mb-1 font-bold text-slate-500">Link &amp; Joint Counting Table</div>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-[11px]">
                          <thead>
                            <tr className="border-b border-slate-200 dark:border-slate-700">
                              <th className="py-1 pr-3">Kinematic Element</th>
                              <th className="py-1 pr-3">Count</th>
                              <th className="py-1">Role / Constraint</th>
                            </tr>
                          </thead>
                          <tbody>
                            {prob.linkJointTable.map((row, idx) => (
                              <tr key={idx} className="border-b border-slate-100 dark:border-slate-800">
                                <td className="py-1 pr-3 font-medium">{row.element}</td>
                                <td className="py-1 pr-3 font-mono font-bold text-brand-700 dark:text-brand-300">{row.count}</td>
                                <td className="py-1 text-slate-600 dark:text-slate-400">{row.role}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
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
