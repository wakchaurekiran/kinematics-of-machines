import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  StepForward,
} from 'lucide-react';
import { MathBlock } from './MathBlock';

interface SimulationShellProps {
  id: string;
  title: string;
  subtitle: string;
  equations?: string[];
  warnings?: string[];
  isRunning?: boolean;
  onToggleRun?: () => void;
  onStep?: () => void;
  onReset: () => void;
  speed?: number;
  onSpeedChange?: (speed: number) => void;
  onExportCsv?: () => void;
  isCompleted?: boolean;
  onMarkCompleted?: () => void;
  controls: React.ReactNode;
  visualization: React.ReactNode;
  readout?: React.ReactNode;
}

export const SimulationShell: React.FC<SimulationShellProps> = ({
  title,
  subtitle,
  equations = [],
  warnings = [],
  isRunning = false,
  onToggleRun,
  onStep,
  onReset,
  speed = 1,
  onSpeedChange,
  onExportCsv,
  isCompleted = false,
  onMarkCompleted,
  controls,
  visualization,
  readout,
}) => {
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <section
      className={`rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 ${
        fullscreen ? 'fixed inset-3 z-50 flex flex-col overflow-y-auto p-4 shadow-2xl' : 'p-5'
      }`}
    >
      {/* Header Toolbar */}
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          {onToggleRun && (
            <button
              type="button"
              onClick={onToggleRun}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
            >
              {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isRunning ? 'Pause' : 'Play'}
            </button>
          )}
          {onStep && (
            <button
              type="button"
              onClick={onStep}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <StepForward className="h-3.5 w-3.5" />
              Step
            </button>
          )}
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          {onSpeedChange && (
            <label className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-2.5 py-1 text-xs dark:border-slate-700">
              <span className="text-slate-500 dark:text-slate-400">Speed</span>
              <select
                aria-label="Playback speed"
                value={speed}
                onChange={(e) => onSpeedChange(Number(e.target.value))}
                className="bg-transparent font-mono text-xs font-semibold outline-none"
              >
                <option value={0.5}>0.5x</option>
                <option value={1}>1x</option>
                <option value={2}>2x</option>
              </select>
            </label>
          )}
          {onExportCsv && (
            <button
              type="button"
              onClick={onExportCsv}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              CSV
            </button>
          )}
          {onMarkCompleted && (
            <button
              type="button"
              onClick={onMarkCompleted}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                isCompleted
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isCompleted ? 'Completed' : 'Log Lab'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? 'Exit full screen' : 'Full screen simulation'}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Kinematic Warnings / Singularity Guards */}
      {warnings.length > 0 && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <ul className="list-disc space-y-1 pl-4">
            {warnings.map((w, idx) => (
              <li key={idx}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Main Split: Controls + Visualization */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
            {controls}
          </div>
          {equations.length > 0 && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/50">
              <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Governing Equations
              </div>
              {equations.map((eq, idx) => (
                <MathBlock key={idx} latex={eq} displayMode />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4 lg:col-span-8">
          <div className="bg-engineering-grid flex min-h-[280px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/70">
            {visualization}
          </div>
          {readout && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              {readout}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
