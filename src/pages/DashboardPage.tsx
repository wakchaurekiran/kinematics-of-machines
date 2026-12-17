import React, { useRef, useState } from 'react';
import { AlertCircle, Download, Flame, RotateCcw, Upload } from 'lucide-react';
import { StudentProgressState } from '../types/kinelab';
import { SYLLABUS_TOPICS } from '../data/syllabusData';
import { validateAndImportProgress } from '../utils/progressStorage';

interface DashboardPageProps {
  progress: StudentProgressState;
  onImportProgress: (next: StudentProgressState) => void;
  onResetProgress: () => void;
  onRemoveBookmark: (id: string) => void;
  onRemoveRevision: (id: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  progress,
  onImportProgress,
  onResetProgress,
  onRemoveBookmark,
  onRemoveRevision,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMessage, setImportMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const handleExport = () => {
    const json = JSON.stringify(progress, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kinelab-progress-${progress.lastActiveDate}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = validateAndImportProgress(text);
    if (res.ok) {
      onImportProgress(res.state);
      setImportMessage({ ok: true, text: 'Progress backup imported successfully into localStorage.' });
    } else {
      setImportMessage({ ok: false, text: res.error });
    }
    e.target.value = '';
  };

  const totalModules = SYLLABUS_TOPICS.length;
  const completionPct = Math.round((progress.completedTopics.length / Math.max(totalModules, 1)) * 100);

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Learning Progress Dashboard</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Client-side academic tracker persisted in browser <code>localStorage</code> with JSON backup support.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-700"
            >
              <Download className="h-3.5 w-3.5" /> Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <Upload className="h-3.5 w-3.5" /> Import JSON
            </button>
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-300 dark:hover:bg-rose-950/50"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Clear Local Data
            </button>
            <input ref={fileInputRef} type="file" accept="application/json" onChange={handleImportFile} className="hidden" />
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50 p-3 text-xs text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Self-Assessment Notice:</strong> Quiz scores, lab logs, bookmarks, and completion metrics stored
            here are strictly for personal self-assessment on this browser and do <strong>not</strong> constitute official
            Sanjivani University examination or CIA/term-work records.
          </p>
        </div>

        {importMessage && (
          <div
            className={`mt-3 rounded-lg p-3 text-xs font-medium ${
              importMessage.ok
                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                : 'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
            }`}
          >
            {importMessage.text}
          </div>
        )}
      </header>

      {/* Summary KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold text-slate-500">Lectures Completed</div>
          <div className="mt-1 text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {(progress.completedLectures ?? []).length} / 45
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold text-slate-500">Syllabus Modules Logged</div>
          <div className="mt-1 text-2xl font-extrabold text-brand-700 dark:text-brand-300">
            {progress.completedTopics.length} / {totalModules} ({completionPct}%)
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold text-slate-500">Completed Simulations</div>
          <div className="mt-1 text-2xl font-extrabold text-emerald-600">
            {progress.completedSimulations.length}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold text-slate-500">Learning Streak</div>
          <div className="mt-1 flex items-center gap-1.5 text-2xl font-extrabold text-amber-600">
            <Flame className="h-6 w-6" /> {progress.streakDays} Day(s)
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-semibold text-slate-500">Last Active</div>
          <div className="mt-1 font-mono text-lg font-bold text-slate-800 dark:text-slate-200">
            {progress.lastActiveDate}
          </div>
        </div>
      </div>

      {/* Bookmarks & Personal Revision List */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-white">Bookmarked Topics</h2>
          {progress.bookmarks.length === 0 ? (
            <p className="text-xs text-slate-500">No bookmarks saved yet. Bookmark topics from Unit pages.</p>
          ) : (
            <ul className="space-y-2 text-xs">
              {progress.bookmarks.map((id) => (
                <li
                  key={id}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800/60"
                >
                  <span className="font-mono font-medium">{id}</span>
                  <button
                    type="button"
                    onClick={() => onRemoveBookmark(id)}
                    className="text-rose-600 hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-white">Personal Revision List</h2>
          {progress.revisionList.length === 0 ? (
            <p className="text-xs text-slate-500">Your revision queue is currently empty.</p>
          ) : (
            <ul className="space-y-2 text-xs">
              {progress.revisionList.map((id) => (
                <li
                  key={id}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800/60"
                >
                  <span className="font-mono font-medium">{id}</span>
                  <button
                    type="button"
                    onClick={() => onRemoveRevision(id)}
                    className="text-rose-600 hover:underline"
                  >
                    Done
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-white">Self-Assessment Quiz Scores</h2>
        {Object.keys(progress.quizScores).length === 0 ? (
          <p className="text-xs text-slate-500">No unit quizzes submitted yet.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3">
            {Object.entries(progress.quizScores).map(([qId, info]) => (
              <div key={qId} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/60">
                <div className="font-mono font-bold uppercase text-brand-600">{qId}</div>
                <div className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
                  {info.score} / {info.total} ({Math.round((info.score / Math.max(info.total, 1)) * 100)}%)
                </div>
                <div className="text-[11px] text-slate-500">Recorded {info.date}</div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
