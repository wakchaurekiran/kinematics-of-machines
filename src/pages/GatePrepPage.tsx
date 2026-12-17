import React, { useMemo, useState } from 'react';
import { Award, BrainCircuit } from 'lucide-react';
import { UnitQuizRunner } from '../components/UnitQuizRunner';
import { UNIT1_QUESTIONS } from '../quizzes/unit1Questions';
import { UNIT2_QUESTIONS } from '../quizzes/unit2Questions';
import { UNIT3_QUESTIONS } from '../quizzes/unit3Questions';
import { UNIT4_QUESTIONS } from '../quizzes/unit4Questions';
import { UNIT5_QUESTIONS } from '../quizzes/unit5Questions';

interface Props {
  onSaveScore: (quizId: string, score: number, total: number) => void;
}

export const GatePrepPage: React.FC<Props> = ({ onSaveScore }) => {
  const [selectedSet, setSelectedSet] = useState<'ALL' | 'SET1' | 'SET2' | 'SET3' | 'SET4' | 'SET5'>('SET1');

  const highRigorPool = useMemo(() => {
    const all = [
      ...UNIT1_QUESTIONS,
      ...UNIT2_QUESTIONS,
      ...UNIT3_QUESTIONS,
      ...UNIT4_QUESTIONS,
      ...UNIT5_QUESTIONS,
    ];
    return all.filter((q) => q.type === 'GATE-Style' || q.btl >= 4);
  }, []);

  const activeQuestions = useMemo(() => {
    if (selectedSet === 'ALL') return highRigorPool;
    const idxMap = { SET1: 0, SET2: 1, SET3: 2, SET4: 3, SET5: 4 };
    const start = (idxMap[selectedSet] * 20) % Math.max(1, highRigorPool.length - 20);
    // Wrap cleanly around highRigorPool to always deliver 20 multi-unit BTL 4-5 questions
    const slice: typeof highRigorPool = [];
    for (let i = 0; i < 20; i++) {
      slice.push(highRigorPool[(start + i * 3) % highRigorPool.length]);
    }
    // Deduplicate ids cleanly while preserving 20 unique items
    const uniq = Array.from(new Map(slice.map((q) => [q.id, q])).values());
    for (const q of highRigorPool) {
      if (uniq.length >= 20) break;
      if (!uniq.some((u) => u.id === q.id)) uniq.push(q);
    }
    return uniq;
  }, [selectedSet, highRigorPool]);

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          <Award className="h-4 w-4" /> GATE Mechanical Engineering (ME) Kinematics Practice Hub
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          GATE Preparation — BTL 4–5 Analytical & Multi-Concept Bank ({highRigorPool.length} High-Rigor Questions)
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Practice original multi-concept analytical & numerical items spanning mobility exceptions, ICR velocity ratios, Coriolis acceleration, Freudenstein synthesis, cam SVAJ limits, and planetary/Hooke dynamics.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {(
            [
              ['SET1', 'GATE Mock Set 1 (20 Qs)'],
              ['SET2', 'GATE Mock Set 2 (20 Qs)'],
              ['SET3', 'GATE Mock Set 3 (20 Qs)'],
              ['SET4', 'GATE Mock Set 4 (20 Qs)'],
              ['SET5', 'GATE Mock Set 5 (20 Qs)'],
              ['ALL', `Full BTL 4–5 Bank (${highRigorPool.length} Qs)`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedSet(key)}
              className={`rounded-lg px-3 py-2 font-bold ${
                selectedSet === key
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="flex items-start gap-2 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-xs text-indigo-950 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
        <BrainCircuit className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          <strong>GATE Exam Strategy Tip:</strong> Switch between <strong>Learning Mode</strong> to inspect step-by-step trap notes and textbook proofs, and <strong>Timed Test Mode</strong> to simulate 1-question/minute speed pacing.
        </span>
      </div>

      <UnitQuizRunner
        key={selectedSet}
        unitId={`gate-${selectedSet.toLowerCase()}`}
        unitTitle={`GATE ME Practice — ${selectedSet}`}
        questions={activeQuestions}
        defaultLimit={selectedSet === 'ALL' ? 25 : 20}
        onSaveScore={onSaveScore}
      />
    </div>
  );
};
