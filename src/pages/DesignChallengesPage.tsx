import React, { useState } from 'react';
import { Award, CheckCircle2, Cpu, Hammer, Layers } from 'lucide-react';
import { DESIGN_CHALLENGES_10, TinkerersProject } from '../data/designChallengesData';

interface Props {
  variant?: 'design-challenges' | 'mini-projects';
}

export const DesignChallengesPage: React.FC<Props> = ({ variant = 'design-challenges' }) => {
  const [selectedNum, setSelectedNum] = useState(1);
  const project: TinkerersProject =
    DESIGN_CHALLENGES_10.find((p) => p.number === selectedNum) ?? DESIGN_CHALLENGES_10[0];

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          <Hammer className="h-4 w-4" />
          {variant === 'mini-projects'
            ? 'MEPC203 Pattern 2026 • 15-Hr Self-Learning Capstone & Mini Projects (20 Marks)'
            : "Sanjivani Tinkerers' Lab • 10 Physical Mechanism Design & Fabrication Challenges"}
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {variant === 'mini-projects'
            ? 'Course Mini Projects & Physical Prototype Rubrics'
            : "Tinkerers' Lab Design & Fabrication Challenges (10 Projects)"}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Bridge theoretical kinematics (`KineLab Solvers`) → CAD motion (`SOLIDWORKS / FreeCAD`) → FDM 3D printing /
          laser cutting → experimental validation in Sanjivani Tinkerers’ Lab.
        </p>

        {variant === 'mini-projects' && (
          <div className="mt-4 rounded-lg border border-indigo-200 bg-indigo-50 p-3 text-xs text-indigo-950 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
            <strong>Pattern 2026 Capstone Alignment (20 Marks / 15-Hr Self-Learning Block):</strong> Teams design,
            analyze, and build at least 3 physical or CAD-validated mechanism models across Units I–V, comparing measured
            kinematic performance against KineLab analytical solver outputs.
          </div>
        )}

        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {DESIGN_CHALLENGES_10.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedNum(p.number)}
              className={`rounded-lg border p-2.5 text-left text-xs transition ${
                selectedNum === p.number
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/50'
                  : 'border-slate-200 bg-slate-50 hover:border-brand-300 dark:border-slate-800 dark:bg-slate-950/50'
              }`}
            >
              <div className="font-bold text-brand-700 dark:text-brand-300">Project #{p.number}</div>
              <div className="mt-0.5 line-clamp-2 font-semibold text-slate-900 dark:text-white">{p.title}</div>
            </button>
          ))}
        </div>
      </header>

      <article className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <span className="rounded bg-brand-100 px-2 py-0.5 text-xs font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-200">
              Challenge #{project.number} • {project.mappedUnits}
            </span>
            <h2 className="mt-1.5 text-xl font-extrabold text-slate-900 dark:text-white">{project.title}</h2>
          </div>
          <span className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
            {project.cadAndFabrication.process}
          </span>
        </div>

        <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-800 dark:bg-slate-950/50 dark:text-slate-200">
          <strong>Problem Statement:</strong> {project.problemStatement}
        </p>

        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="mb-2 flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Functional Requirements
            </h3>
            <ul className="list-inside list-disc space-y-1 text-slate-700 dark:text-slate-300">
              {project.functionalRequirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="mb-2 flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-amber-600" /> Design Constraints
            </h3>
            <ul className="list-inside list-disc space-y-1 text-slate-700 dark:text-slate-300">
              {project.designConstraints.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="mb-2 flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <Cpu className="h-4 w-4 text-brand-600" /> Required Kinematic Verification & CAD
            </h3>
            <ul className="list-inside list-disc space-y-1 text-slate-700 dark:text-slate-300">
              {project.kinematicCalculations.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
            <p className="mt-2 font-mono text-[11px] text-slate-500">
              CAD Workflow: {project.cadAndFabrication.cadTool}
            </p>
            <p className="mt-1 text-slate-600 dark:text-slate-400">
              <strong>Sensors / Actuation:</strong> {project.cadAndFabrication.electronicsOptional}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="mb-2 flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <Award className="h-4 w-4 text-indigo-600" /> Assessment Rubric (20 Marks Total)
            </h3>
            <div className="space-y-1.5">
              {project.rubricSummary.map((rb) => (
                <div key={rb.criterion} className="flex items-center justify-between rounded bg-slate-50 px-2.5 py-1.5 dark:bg-slate-950/60">
                  <span>{rb.criterion}</span>
                  <span className="font-mono font-bold text-brand-700 dark:text-brand-300">{rb.marks} M</span>
                </div>
              ))}
            </div>
            <p className="mt-3 rounded bg-emerald-50 p-2 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
              <strong>Testing & Validation Goal:</strong> {project.testingAndValidation}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};
