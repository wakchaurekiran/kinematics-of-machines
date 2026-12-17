import React, { useMemo, useState } from 'react';
import { ClipboardCheck, Download } from 'lucide-react';
import { UnitQuizRunner } from '../components/UnitQuizRunner';
import { UNIT1_QUESTIONS } from '../quizzes/unit1Questions';
import { UNIT2_QUESTIONS } from '../quizzes/unit2Questions';
import { UNIT3_QUESTIONS } from '../quizzes/unit3Questions';
import { UNIT4_QUESTIONS } from '../quizzes/unit4Questions';
import { UNIT5_QUESTIONS } from '../quizzes/unit5Questions';
import { StudentProgressState } from '../types/kinelab';
import { downloadCsv } from '../utils/csvExport';

interface Props {
  progress: StudentProgressState;
  onSaveScore: (quizId: string, score: number, total: number) => void;
}

type ExamTrack = 'unit-1' | 'unit-2' | 'unit-3' | 'unit-4' | 'unit-5' | 'cia-1' | 'cia-2' | 'end-sem';

export const QuizzesHubPage: React.FC<Props> = ({ progress, onSaveScore }) => {
  const [track, setTrack] = useState<ExamTrack>('unit-1');
  const [variant, setVariant] = useState<1 | 2 | 3>(1);

  const allQuestions = useMemo(
    () => [
      ...UNIT1_QUESTIONS,
      ...UNIT2_QUESTIONS,
      ...UNIT3_QUESTIONS,
      ...UNIT4_QUESTIONS,
      ...UNIT5_QUESTIONS,
    ],
    []
  );

  const { title, questions, defaultLimit, defaultMode } = useMemo(() => {
    if (track === 'unit-1') return { title: 'Unit I: Mechanisms, Mobility & Inversions', questions: UNIT1_QUESTIONS, defaultLimit: 10, defaultMode: 'learning' as const };
    if (track === 'unit-2') return { title: 'Unit II: Position, Velocity & Acceleration', questions: UNIT2_QUESTIONS, defaultLimit: 10, defaultMode: 'learning' as const };
    if (track === 'unit-3') return { title: 'Unit III: Kinematic Synthesis', questions: UNIT3_QUESTIONS, defaultLimit: 10, defaultMode: 'learning' as const };
    if (track === 'unit-4') return { title: 'Unit IV: Cams & Followers (Quizzes 4.1–4.5)', questions: UNIT4_QUESTIONS, defaultLimit: 10, defaultMode: 'learning' as const };
    if (track === 'unit-5') return { title: 'Unit V: Gears, Gear Trains & Universal Joint (Quizzes 5.1–5.5)', questions: UNIT5_QUESTIONS, defaultLimit: 10, defaultMode: 'learning' as const };

    if (track === 'cia-1') {
      const pool = [...UNIT1_QUESTIONS, ...UNIT2_QUESTIONS];
      const offset = (variant - 1) * 19;
      const subset = Array.from({ length: 25 }, (_, i) => pool[(offset + i * 3) % pool.length]);
      return { title: `CIA-1 Mock Test #${variant} (Units I–II, 25 Qs)`, questions: subset, defaultLimit: 25, defaultMode: 'test' as const };
    }
    if (track === 'cia-2') {
      const pool = [...UNIT3_QUESTIONS, ...UNIT4_QUESTIONS];
      const offset = (variant - 1) * 23;
      const subset = Array.from({ length: 25 }, (_, i) => pool[(offset + i * 3) % pool.length]);
      return { title: `CIA-2 Mock Test #${variant} (Units III–IV, 25 Qs)`, questions: subset, defaultLimit: 25, defaultMode: 'test' as const };
    }
    const offset = (variant - 1) * 29;
    const subset = Array.from({ length: 30 }, (_, i) => allQuestions[(offset + i * 7) % allQuestions.length]);
    return { title: `End-Semester Mock Exam #${variant} (Units I–V, 30 Qs)`, questions: subset, defaultLimit: 30, defaultMode: 'test' as const };
  }, [track, variant, allQuestions]);

  const exportCsvScores = () => {
    const entries = Object.entries(progress.quizScores);
    downloadCsv(
      `kinelab-quiz-results-${progress.lastActiveDate}.csv`,
      ['Assessment_ID', 'Score', 'Total', 'Percentage', 'Date'],
      entries.map(([id, v]) => [id, v.score, v.total, `${Math.round((v.score / Math.max(1, v.total)) * 100)}%`, v.date])
    );
  };

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <ClipboardCheck className="h-4 w-4" /> Section 22 Assessment System ({allQuestions.length} Validated Questions)
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Quizzes, Unit Assessments, CIA-1 / CIA-2 & End-Sem Mock Exams
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Select a unit topic quiz (`Quiz 4.1–5.5`) or launch a timed CIA-1, CIA-2, or End-Semester mock battery.
            </p>
          </div>
          <button
            type="button"
            onClick={exportCsvScores}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <Download className="h-4 w-4" /> Export Scores CSV
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {(
            [
              ['unit-1', 'Unit I Bank (52 Qs)'],
              ['unit-2', 'Unit II Bank (52 Qs)'],
              ['unit-3', 'Unit III Bank (52 Qs)'],
              ['unit-4', 'Unit IV (Quizzes 4.1–4.5 • 55 Qs)'],
              ['unit-5', 'Unit V (Quizzes 5.1–5.5 • 55 Qs)'],
              ['cia-1', 'CIA-1 Mock (Units I–II, 25 Qs)'],
              ['cia-2', 'CIA-2 Mock (Units III–IV, 25 Qs)'],
              ['end-sem', 'End-Semester Mock (Units I–V, 30 Qs)'],
            ] as [ExamTrack, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTrack(id)}
              className={`rounded-lg px-3 py-2 font-bold ${
                track === id
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {(track === 'cia-1' || track === 'cia-2' || track === 'end-sem') && (
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-400">Mock Paper Set:</span>
            {([1, 2, 3] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVariant(v)}
                className={`rounded px-2.5 py-1 font-bold ${
                  variant === v ? 'bg-indigo-600 text-white' : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                Paper #{v}
              </button>
            ))}
          </div>
        )}
      </header>

      <UnitQuizRunner
        key={`${track}-${variant}`}
        unitId={track === 'cia-1' || track === 'cia-2' || track === 'end-sem' ? `${track}-set${variant}` : track}
        unitTitle={title}
        questions={questions}
        defaultLimit={defaultLimit}
        defaultMode={defaultMode}
        onSaveScore={onSaveScore}
      />
    </div>
  );
};
