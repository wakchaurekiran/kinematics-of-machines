import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, Clock, GraduationCap, Wrench } from 'lucide-react';
import { LECTURE_PLAN_45 } from '../data/lecturePlan45';
import { StudentProgressState, UnitId } from '../types/kinelab';

interface LecturePlanPageProps {
  progress: StudentProgressState;
  onToggleLecture: (lectureNumber: number) => void;
}

export const LecturePlanPage: React.FC<LecturePlanPageProps> = ({ progress, onToggleLecture }) => {
  const [unitFilter, setUnitFilter] = useState<'ALL' | UnitId>('ALL');
  const completedSet = useMemo(() => new Set(progress.completedLectures ?? []), [progress.completedLectures]);

  const filtered = useMemo(
    () => (unitFilter === 'ALL' ? LECTURE_PLAN_45 : LECTURE_PLAN_45.filter((l) => l.unitId === unitFilter)),
    [unitFilter]
  );

  const unitSummaries = useMemo(() => {
    const units: { id: UnitId; label: string; co: string }[] = [
      { id: 'unit-1', label: 'Unit I (L1–L9)', co: 'CO1' },
      { id: 'unit-2', label: 'Unit II (L10–L18)', co: 'CO2' },
      { id: 'unit-3', label: 'Unit III (L19–L27)', co: 'CO3' },
      { id: 'unit-4', label: 'Unit IV (L28–L36)', co: 'CO4' },
      { id: 'unit-5', label: 'Unit V (L37–L45)', co: 'CO5' },
    ];
    return units.map((u) => {
      const items = LECTURE_PLAN_45.filter((l) => l.unitId === u.id);
      const done = items.filter((l) => completedSet.has(l.number)).length;
      const activeCount = items.filter((l) => l.status === 'active').length;
      return { ...u, total: items.length, done, activeCount };
    });
  }, [completedSet]);

  const totalCompleted = completedSet.size;

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <GraduationCap className="h-4 w-4" />
              MEPC203 • 45-Hour Theory Teaching Plan
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              45-Lecture Interactive Roadmap & Progress Tracker
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Five units × nine 60-minute structured modules (L1–L45). Every 9th lecture anchors the unit’s advanced
              industrial case study and assessment review.
            </p>
          </div>

          <div className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-right dark:border-brand-800 dark:bg-brand-950/50">
            <div className="text-xs font-semibold text-brand-700 dark:text-brand-300">Lectures Completed</div>
            <div className="text-2xl font-extrabold text-brand-800 dark:text-brand-200">{totalCompleted} / 45</div>
          </div>
        </div>

        {/* Unit summary strip */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {unitSummaries.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => setUnitFilter(unitFilter === u.id ? 'ALL' : u.id)}
              className={`rounded-lg border p-3 text-left text-xs transition ${
                unitFilter === u.id
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/40'
                  : 'border-slate-200 bg-slate-50/70 hover:border-brand-300 dark:border-slate-800 dark:bg-slate-950/50'
              }`}
            >
              <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                <span>{u.label}</span>
                <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] dark:bg-slate-800">{u.co}</span>
              </div>
              <div className="mt-1 text-slate-600 dark:text-slate-400">
                Done: {u.done}/{u.total} • Ready: {u.activeCount}/9
              </div>
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-400">Filter Unit:</span>
          {(['ALL', 'unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnitFilter(u)}
              className={`rounded-lg px-3 py-1.5 font-semibold ${
                unitFilter === u
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              {u === 'ALL' ? 'All 45 Lectures' : u.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((lec) => {
          const isDone = completedSet.has(lec.number);
          const isScheduled = lec.status === 'scheduled-phase-6';
          return (
            <article
              key={lec.number}
              className={`flex flex-col justify-between rounded-xl border p-4 shadow-sm transition ${
                lec.isCaseStudyLecture
                  ? 'border-indigo-200 bg-indigo-50/40 dark:border-indigo-900 dark:bg-indigo-950/20'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5 font-bold">
                    <span className="rounded bg-brand-600 px-2 py-0.5 font-mono text-white">L{lec.number}</span>
                    <span className="rounded bg-slate-200 px-2 py-0.5 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                      Unit {lec.unitNumber} • {lec.co}
                    </span>
                    {lec.isCaseStudyLecture && (
                      <span className="rounded bg-indigo-600 px-2 py-0.5 text-white">Case Study</span>
                    )}
                    {isScheduled ? (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                        <Clock className="h-3 w-3" /> Phase 6 (Unit V)
                      </span>
                    ) : (
                      <span className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
                        Verified Module
                      </span>
                    )}
                  </div>

                  {!isScheduled && (
                    <button
                      type="button"
                      onClick={() => onToggleLecture(lec.number)}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                      {isDone ? 'Completed' : 'Mark Done'}
                    </button>
                  )}
                </div>

                <h2 className="text-base font-bold text-slate-900 dark:text-white">{lec.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{lec.detailedContent}</p>
                <div className="mt-2 flex items-start gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                  <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                  <span>{lec.interactiveApplication}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
                <span className="font-mono text-[11px] text-slate-500">60 min structured plan</span>
                <Link
                  to={`/lecture/${lec.number}`}
                  className="inline-flex items-center gap-1 font-bold text-brand-600 hover:underline dark:text-brand-400"
                >
                  Open Lecture {lec.number} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
