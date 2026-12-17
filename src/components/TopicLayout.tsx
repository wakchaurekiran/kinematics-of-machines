import React from 'react';
import { Bookmark, CheckCircle2, ExternalLink, ListPlus } from 'lucide-react';
import { EXTERNAL_OER_TOOLS } from '../data/syllabusData';
import { StandardTopicContent } from '../types/kinelab';
import { MathBlock } from './MathBlock';

interface TopicLayoutProps {
  topic: StandardTopicContent;
  isCompleted: boolean;
  isBookmarked: boolean;
  inRevision: boolean;
  onToggleComplete: () => void;
  onToggleBookmark: () => void;
  onToggleRevision: () => void;
  diagramSlot?: React.ReactNode;
  simulationSlot?: React.ReactNode;
}

const SectionCard: React.FC<{ letter: string; title: string; children: React.ReactNode }> = ({
  letter,
  title,
  children,
}) => (
  <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
    <h3 className="mb-3 flex items-center gap-2.5 text-base font-bold text-slate-900 dark:text-white">
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-brand-600 font-mono text-xs font-bold text-white">
        {letter}
      </span>
      {title}
    </h3>
    <div className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{children}</div>
  </article>
);

export const TopicLayout: React.FC<TopicLayoutProps> = ({
  topic,
  isCompleted,
  isBookmarked,
  inRevision,
  onToggleComplete,
  onToggleBookmark,
  onToggleRevision,
  diagramSlot,
  simulationSlot,
}) => {
  return (
    <div className="space-y-5">
      {/* Topic Header & Action Pills */}
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded bg-brand-100 px-2 py-0.5 text-brand-700 dark:bg-brand-900/50 dark:text-brand-200">
                {topic.co}
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {topic.btl}
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Target: {topic.hours} Theory Hrs
              </span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{topic.title}</h2>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onToggleComplete}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                isCompleted
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isCompleted ? 'Completed' : 'Mark Complete'}
            </button>
            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                isBookmarked
                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
            <button
              type="button"
              onClick={onToggleRevision}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                inRevision
                  ? 'border-indigo-400 bg-indigo-50 text-indigo-800 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                  : 'border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
              }`}
            >
              <ListPlus className="h-4 w-4" />
              {inRevision ? 'In Revision List' : 'Add to Revision'}
            </button>
          </div>
        </div>
      </header>

      {/* 18-Part Standard Topic Structure (A through R) */}
      <div className="grid gap-5 md:grid-cols-2">
        <SectionCard letter="A" title="Learning Objectives">
          <ul className="list-disc space-y-1 pl-5">
            {topic.A_learningObjectives.map((obj, i) => (
              <li key={i}>{obj}</li>
            ))}
          </ul>
        </SectionCard>
        <SectionCard letter="B" title="Prerequisite Concepts">
          <ul className="list-disc space-y-1 pl-5">
            {topic.B_prerequisites.map((pre, i) => (
              <li key={i}>{pre}</li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <SectionCard letter="C" title="Real-World Motivation">
        <p>{topic.C_realWorldMotivation}</p>
      </SectionCard>

      <SectionCard letter="D" title="Fundamental Theory">
        <p>{topic.D_fundamentalTheory}</p>
      </SectionCard>

      <SectionCard letter="E" title="Definitions and Terminology">
        <dl className="grid gap-3 md:grid-cols-2">
          {topic.E_definitions.map((item, i) => (
            <div key={i} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <dt className="font-semibold text-slate-900 dark:text-white">
                {item.term} {item.symbol && <span className="font-mono text-xs text-brand-600">({item.symbol})</span>}
              </dt>
              <dd className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.definition}</dd>
            </div>
          ))}
        </dl>
      </SectionCard>

      <SectionCard letter="F" title="Original Labelled Engineering Diagrams">
        <p>{topic.F_diagramNote}</p>
        {diagramSlot && <div className="mt-3">{diagramSlot}</div>}
      </SectionCard>

      <SectionCard letter="G" title="Mathematical Formulation">
        <div className="space-y-3">
          {topic.G_equations.map((eq, i) => (
            <div key={i}>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {eq.label} {eq.units ? `— Units: ${eq.units}` : ''}
              </div>
              <MathBlock latex={eq.latex} displayMode />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard letter="H" title="Step-by-Step Derivation">
        <ol className="list-decimal space-y-1.5 pl-5">
          {topic.H_derivationSteps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </SectionCard>

      <SectionCard letter="I" title="Interactive Simulation">
        <p>{topic.I_simulationNote}</p>
        {simulationSlot && <div className="mt-3">{simulationSlot}</div>}
      </SectionCard>

      <SectionCard letter="J" title="Real-Life Applications">
        <ul className="list-disc space-y-1 pl-5">
          {topic.J_applications.map((app, i) => (
            <li key={i}>{app}</li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard letter="K" title="Fully Solved Numerical Examples">
        <p>{topic.K_workedExamplesNote}</p>
      </SectionCard>

      <SectionCard letter="L" title="Common Misconceptions and Mistakes">
        <div className="space-y-2">
          {topic.L_misconceptions.map((m, i) => (
            <div key={i} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
              <div className="text-xs font-semibold text-rose-700 dark:text-rose-300">Misconception: {m.myth}</div>
              <div className="mt-1 text-xs text-emerald-700 dark:text-emerald-300">Correction: {m.correction}</div>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid gap-5 md:grid-cols-2">
        <SectionCard letter="M" title="Practice Problems">
          <ul className="list-disc space-y-1 pl-5">
            {topic.M_practiceProblems.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </SectionCard>
        <SectionCard letter="N" title="Conceptual Questions">
          <ul className="list-disc space-y-1 pl-5">
            {topic.N_conceptualQuestions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <SectionCard letter="O" title="Interactive Quiz">
        <p>{topic.O_quizNote}</p>
      </SectionCard>

      <SectionCard letter="P" title="Summary">
        <p>{topic.P_summary}</p>
      </SectionCard>

      <SectionCard letter="Q" title="Formula Sheet">
        <div className="space-y-2">
          {topic.Q_formulaSheet.map((f, i) => (
            <div key={i} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-xs font-semibold">{f.name}</div>
              <MathBlock latex={f.latex} displayMode />
              <div className="text-xs text-slate-500">Applicability: {f.applicability}</div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard letter="R" title="Verified Textbook References">
        <ul className="space-y-1.5 text-xs">
          {topic.R_references.map((ref, idx) => (
            <li key={idx} className="font-mono">
              [{ref.author}, <em>{ref.bookTitle}</em>, {ref.edition}, {ref.chapter}{' '}
              {ref.section ? `(${ref.section})` : ''}, Printed pp. {ref.printedPages}
              {ref.pdfPages ? ` (PDF pp. ${ref.pdfPages})` : ''}]
            </li>
          ))}
        </ul>
      </SectionCard>

      {/* Master Prompt §21: Online OER & External Simulation Resources */}
      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-3 text-base font-bold text-slate-900 dark:text-white">
          Online Resources & Companion Open Simulators
        </h3>
        <div className="grid gap-2.5 md:grid-cols-2">
          {EXTERNAL_OER_TOOLS.filter((r) => {
            if (topic.unitId === 'unit-1') return r.units.includes('Units I') || r.units.includes('Unit I,');
            if (topic.unitId === 'unit-2') return r.units.includes('II') || r.units.includes('Units I–V') || r.units.includes('Units I–III');
            if (topic.unitId === 'unit-3') return r.units.includes('III') || r.units.includes('Units I–V');
            if (topic.unitId === 'unit-4') return r.units.includes('IV') || r.units.includes('Units I–V');
            if (topic.unitId === 'unit-5') return r.units.includes('V') || r.units.includes('Units I–V');
            return true;
          }).map((res) => (
            <a
              key={res.id}
              href={res.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-start justify-between gap-2 rounded-lg border border-slate-200 p-3 text-xs hover:border-brand-500 dark:border-slate-800"
            >
              <div>
                <div className="font-bold text-slate-900 dark:text-white">{res.title}</div>
                <div className="text-[11px] text-slate-500">
                  {res.institution} • {res.category} • License: {res.license}
                </div>
              </div>
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
            </a>
          ))}
        </div>
      </article>
    </div>
  );
};
