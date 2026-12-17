import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  RotateCcw,
  Shuffle,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { UnitQuizQuestion } from '../quizzes/unit1Questions';

interface Props {
  unitId: string;
  unitTitle: string;
  questions: UnitQuizQuestion[];
  onSaveScore: (quizId: string, score: number, total: number) => void;
  defaultQuizTag?: string;
  defaultMode?: 'learning' | 'test';
  defaultLimit?: number;
}

export const UnitQuizRunner: React.FC<Props> = ({
  unitId,
  unitTitle,
  questions,
  onSaveScore,
  defaultQuizTag = 'ALL',
  defaultMode = 'learning',
  defaultLimit = 10,
}) => {
  const [mode, setMode] = useState<'learning' | 'test'>(defaultMode);
  const [selectedQuizTag, setSelectedQuizTag] = useState<string>(defaultQuizTag);
  const [countLimit, setCountLimit] = useState<number>(defaultLimit);
  const [seed, setSeed] = useState<number>(1);
  const [retryIds, setRetryIds] = useState<string[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, number | number[] | string>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(defaultLimit * 60);

  const availableQuizTags = useMemo(() => {
    const tags = Array.from(new Set(questions.map((q) => q.quizTag).filter((t): t is string => Boolean(t))));
    return tags.sort();
  }, [questions]);

  const activeQuestions = useMemo(() => {
    let pool = retryIds
      ? questions.filter((q) => retryIds.includes(q.id))
      : selectedQuizTag === 'ALL'
        ? [...questions]
        : questions.filter((q) => q.quizTag === selectedQuizTag);

    // Deterministic seeded shuffle
    pool.sort((a, b) => {
      const ha = ((a.number * 2654435761 + seed * 97) % 1009) - ((b.number * 2654435761 + seed * 97) % 1009);
      return ha;
    });
    return retryIds ? pool : pool.slice(0, Math.min(countLimit, pool.length));
  }, [questions, selectedQuizTag, countLimit, seed, retryIds]);

  useEffect(() => {
    if (mode !== 'test' || submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, submitted]);

  const isQuestionCorrect = (q: UnitQuizQuestion): boolean => {
    const ans = answers[q.id];
    if (q.type === 'Numerical') {
      const num = Number(ans);
      if (!Number.isFinite(num) || q.correctNumeric === undefined) return false;
      const tol = q.tolerance ?? 0.05;
      return Math.abs(num - q.correctNumeric) <= tol;
    }
    if (q.type === 'MSQ') {
      const picked = Array.isArray(ans) ? [...ans].sort((a, b) => a - b) : [];
      const expected = [...(q.correctIndices ?? [])].sort((a, b) => a - b);
      return picked.length === expected.length && picked.every((v, idx) => v === expected[idx]);
    }
    return ans === q.correctIndex;
  };

  const results = useMemo(() => {
    if (!submitted) return null;
    let score = 0;
    const wrongIds: string[] = [];
    const weakTopics = new Set<string>();
    const recommendedLectures = new Set<number>();
    const diffBreakdown: Record<string, { ok: number; total: number }> = {};

    for (const q of activeQuestions) {
      diffBreakdown[q.difficulty] = diffBreakdown[q.difficulty] ?? { ok: 0, total: 0 };
      diffBreakdown[q.difficulty].total += 1;

      if (isQuestionCorrect(q)) {
        score += 1;
        diffBreakdown[q.difficulty].ok += 1;
      } else {
        wrongIds.push(q.id);
        weakTopics.add(q.topic);
        if (q.lectureNumber) recommendedLectures.add(q.lectureNumber);
      }
    }
    return {
      score,
      total: activeQuestions.length,
      wrongIds,
      weakTopics: Array.from(weakTopics),
      recommendedLectures: Array.from(recommendedLectures).sort((a, b) => a - b),
      diffBreakdown,
    };
  }, [submitted, activeQuestions, answers]);

  const handleSubmit = () => {
    setSubmitted(true);
    let score = 0;
    for (const q of activeQuestions) {
      if (isQuestionCorrect(q)) score += 1;
    }
    const quizKey = selectedQuizTag === 'ALL' ? `${unitId}-quiz` : `${unitId}-quiz-${selectedQuizTag}`;
    onSaveScore(quizKey, score, activeQuestions.length);
  };

  const restart = (onlyWrongIds: string[] | null = null) => {
    setRetryIds(onlyWrongIds);
    setAnswers({});
    setRevealedHints({});
    setSubmitted(false);
    setSecondsLeft(Math.max(120, activeQuestions.length * 60));
    if (!onlyWrongIds) setSeed((s) => s + 1);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <section className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {unitTitle} Interactive Quiz System ({questions.length} Validated Questions)
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Learning Mode (hints, unlimited retries, citations) & Timed Test Mode across BTL 1–6 formats.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="flex rounded-lg border border-slate-300 dark:border-slate-700">
            <button
              type="button"
              onClick={() => {
                setMode('learning');
                restart(null);
              }}
              className={`inline-flex items-center gap-1 rounded-l-lg px-3 py-1.5 font-semibold ${
                mode === 'learning' ? 'bg-brand-600 text-white' : ''
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" /> Learning Mode
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('test');
                restart(null);
              }}
              className={`inline-flex items-center gap-1 rounded-r-lg px-3 py-1.5 font-semibold ${
                mode === 'test' ? 'bg-brand-600 text-white' : ''
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" /> Timed Test Mode
            </button>
          </div>

          {availableQuizTags.length > 0 && (
            <select
              value={selectedQuizTag}
              onChange={(e) => {
                setSelectedQuizTag(e.target.value);
                restart(null);
              }}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="ALL">All Unit Topics ({questions.length} Qs)</option>
              {availableQuizTags.map((tag) => (
                <option key={tag} value={tag}>
                  Quiz {tag}
                </option>
              ))}
            </select>
          )}

          <select
            value={countLimit}
            onChange={(e) => {
              const lim = Number(e.target.value);
              setCountLimit(lim);
              setSecondsLeft(lim * 60);
              restart(null);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-800"
          >
            <option value={5}>5 Questions</option>
            <option value={10}>10 Questions (Topic Quiz)</option>
            <option value={20}>20 Questions (Unit Mock)</option>
            <option value={questions.length}>Full {questions.length} Bank</option>
          </select>

          <button
            type="button"
            onClick={() => restart(null)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <Shuffle className="h-3.5 w-3.5" /> Reshuffle
          </button>

          {mode === 'test' && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1.5 font-mono font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
              <Clock className="h-3.5 w-3.5" />
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-600 dark:bg-slate-800/60 dark:text-slate-400">
        <AlertCircle className="h-3.5 w-3.5 shrink-0 text-brand-600" />
        <span>
          {mode === 'learning'
            ? 'Learning Mode: hints enabled, immediate explanation after each choice. Scores saved in browser storage for self-assessment only.'
            : 'Test Mode: hints disabled, timer active, randomized order. Detailed analytics unlock on submission. Self-assessment only (not official exam grades).'}
        </span>
      </div>

      {results && (
        <div className="space-y-3 rounded-xl border border-brand-200 bg-brand-50 p-4 text-xs dark:border-brand-800 dark:bg-brand-950/50">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-base font-extrabold text-brand-800 dark:text-brand-200">
              Score: {results.score} / {results.total} ({Math.round((results.score / Math.max(results.total, 1)) * 100)}%)
            </div>
            {results.wrongIds.length > 0 && (
              <button
                type="button"
                onClick={() => restart(results.wrongIds)}
                className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 font-semibold text-white hover:bg-rose-700"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Retry {results.wrongIds.length} Incorrect
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.entries(results.diffBreakdown).map(([diff, stat]) => (
              <span key={diff} className="rounded bg-white px-2.5 py-1 font-semibold text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                {diff}: {stat.ok}/{stat.total}
              </span>
            ))}
          </div>
          {results.weakTopics.length > 0 && (
            <div className="text-slate-700 dark:text-slate-300">
              <strong>Recommended Revision Topics:</strong> {results.weakTopics.join(' • ')}
              {results.recommendedLectures.length > 0 && (
                <span className="ml-2 font-mono text-[11px] text-brand-700 dark:text-brand-300">
                  (Review Lectures: {results.recommendedLectures.map((l) => `L${l}`).join(', ')})
                </span>
              )}
            </div>
          )}
        </div>
      )}

      <div className="space-y-4">
        {activeQuestions.map((q, idx) => {
          const userVal = answers[q.id];
          const showFeedback =
            submitted || (mode === 'learning' && userVal !== undefined && q.type !== 'Numerical' && q.type !== 'MSQ');
          const ok = isQuestionCorrect(q);

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/50"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 font-semibold">
                  <span className="rounded bg-brand-600 px-2 py-0.5 text-white">Q{idx + 1}</span>
                  {q.quizTag && (
                    <span className="rounded bg-indigo-100 px-2 py-0.5 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
                      Quiz {q.quizTag}
                    </span>
                  )}
                  {q.lectureNumber && (
                    <span className="rounded bg-teal-100 px-2 py-0.5 text-teal-800 dark:bg-teal-950 dark:text-teal-200">
                      L{q.lectureNumber}
                    </span>
                  )}
                  <span className="rounded bg-slate-200 px-2 py-0.5 dark:bg-slate-800">{q.type}</span>
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                    BTL {q.btl}
                  </span>
                  <span className="text-slate-500">
                    {q.difficulty} • {q.topic}
                  </span>
                  {q.estTimeSec && <span className="font-mono text-[10px] text-slate-400">~{q.estTimeSec}s</span>}
                </div>
                {showFeedback && (
                  <span className={`inline-flex items-center gap-1 font-bold ${ok ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {ok ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                    {ok ? 'Correct' : 'Incorrect'}
                  </span>
                )}
              </div>

              <p className="text-sm font-medium text-slate-900 dark:text-white">{q.prompt}</p>

              {mode === 'learning' && q.hint && !submitted && (
                <div className="mt-2">
                  <button
                    type="button"
                    onClick={() => setRevealedHints((h) => ({ ...h, [q.id]: !h[q.id] }))}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-600 hover:underline dark:text-brand-400"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    {revealedHints[q.id] ? 'Hide Hint' : 'Show Hint'}
                  </button>
                  {revealedHints[q.id] && (
                    <div className="mt-1 rounded border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                      {q.hint}
                    </div>
                  )}
                </div>
              )}

              {q.type === 'Numerical' ? (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    step="any"
                    disabled={submitted}
                    value={typeof userVal === 'string' ? userVal : ''}
                    onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                    placeholder="Enter numerical value"
                    className="w-48 rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
                  />
                  {q.unitLabel && <span className="font-mono text-slate-500">{q.unitLabel}</span>}
                  {mode === 'learning' && !submitted && userVal !== undefined && userVal !== '' && (
                    <span className={`font-semibold ${ok ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {ok ? 'Within tolerance!' : 'Not yet matching tolerance — adjust or submit to view solution'}
                    </span>
                  )}
                </div>
              ) : q.type === 'MSQ' ? (
                <div className="mt-2.5 space-y-1.5">
                  {q.options?.map((opt, oIdx) => {
                    const arr = Array.isArray(userVal) ? userVal : [];
                    const checked = arr.includes(oIdx);
                    return (
                      <label
                        key={oIdx}
                        className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900"
                      >
                        <input
                          type="checkbox"
                          disabled={submitted}
                          checked={checked}
                          onChange={() => {
                            const next = checked ? arr.filter((x) => x !== oIdx) : [...arr, oIdx];
                            setAnswers((p) => ({ ...p, [q.id]: next }));
                          }}
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-2.5 space-y-1.5">
                  {q.options?.map((opt, oIdx) => (
                    <label
                      key={oIdx}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 ${
                        userVal === oIdx
                          ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/40'
                          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        disabled={submitted}
                        checked={userVal === oIdx}
                        onChange={() => setAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              )}

              {showFeedback && (
                <div className="mt-3 space-y-1.5 rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  <div>
                    <strong>Explanation:</strong> {q.explanation}
                  </div>
                  {q.steps && q.steps.length > 0 && (
                    <ol className="list-inside list-decimal space-y-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                      {q.steps.map((s, si) => (
                        <li key={si}>{s}</li>
                      ))}
                    </ol>
                  )}
                  <div className="font-mono text-[11px] text-slate-500">Reference: {q.reference}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-lg bg-brand-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-700"
          >
            Submit Assessment ({Object.keys(answers).length}/{activeQuestions.length} Answered)
          </button>
        </div>
      )}
    </section>
  );
};
