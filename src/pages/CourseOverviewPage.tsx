import React from 'react';
import { AuthorProfileSection } from '../components/AuthorProfileSection';
import { INSTITUTIONAL_META } from '../data/navigation';
import { CO_PO_PSO_MATRIX, COURSE_OUTCOMES } from '../data/syllabusData';

export const CourseOverviewPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex-1">
          <div className="text-xs font-bold uppercase tracking-wider text-brand-600">
            {INSTITUTIONAL_META.university} • {INSTITUTIONAL_META.school}
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            Course Overview: {INSTITUTIONAL_META.courseCode} — {INSTITUTIONAL_META.courseTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {INSTITUTIONAL_META.programme} ({INSTITUTIONAL_META.pattern}) • Category: Professional Core Course (PCC) •
            Type: Theory + Laboratory • Prerequisites: Engineering Mechanics, Engineering Graphics/CAD, Basic Mathematics.
          </p>
          <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
            <strong>Curriculum Record Note (For Faculty Review):</strong> The official syllabus PDF/DOCX records{' '}
            <code>Credit: 3 (3:0:0:0)</code>, <code>L: 3, T: 0, P: 2</code> (45 Classroom Instruction + 45 Self-Learning
            hrs), whereas the KineLab Master Prompt specifies 4 Credits and 30 Laboratory Hours (corresponding to 2
            hrs/week across 10 experiments). Both metrics are preserved transparently pending faculty confirmation.
          </div>
        </div>
        <img
          src="./images/sanjivani-university-logo.png"
          alt="Sanjivani University Logo"
          className="h-24 w-24 shrink-0 rounded-xl border border-slate-200 bg-white object-contain p-1.5 shadow-sm"
        />
      </header>

      <AuthorProfileSection />

      {/* Course Outcomes Table */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">Course Outcomes (CO1–CO5)</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                <th className="p-3 font-bold">CO</th>
                <th className="p-3 font-bold">Unit</th>
                <th className="p-3 font-bold">Outcome Statement</th>
                <th className="p-3 font-bold">BTL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {COURSE_OUTCOMES.map((row) => (
                <tr key={row.co}>
                  <td className="p-3 font-bold text-brand-700 dark:text-brand-300">{row.co}</td>
                  <td className="p-3 font-medium">{row.unit}</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">{row.statement}</td>
                  <td className="p-3 font-mono font-semibold">BTL {row.btl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CO-PO-PSO Matrix */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">CO–PO / PSO Articulation Matrix</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center font-mono text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60">
                <th className="p-2">CO</th>
                {['PO1', 'PO2', 'PO3', 'PO4', 'PO5', 'PO6', 'PO7', 'PO8', 'PO9', 'PO10', 'PO11', 'PSO1', 'PSO2', 'PSO3'].map(
                  (col) => (
                    <th key={col} className="p-2">{col}</th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {CO_PO_PSO_MATRIX.map((r) => (
                <tr key={r.co}>
                  <td className="p-2 font-bold text-brand-700 dark:text-brand-300">{r.co}</td>
                  {[r.po1, r.po2, r.po3, r.po4, r.po5, r.po6, r.po7, r.po8, r.po9, r.po10, r.po11, r.pso1, r.pso2, r.pso3].map(
                    (val, idx) => (
                      <td key={idx} className="p-2">{val}</td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Legend: High (3), Medium (2), Low (1), No Mapping (-). PSO3 provisional pending approved definition.
        </p>
      </section>

      {/* Assessment & Self Learning */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-white">Official Assessment Pattern</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-xs text-slate-700 dark:text-slate-300">
            <li>Continuous Internal Assessment (CIA): 50 Marks (10 marks/unit across 5 units)</li>
            <li>Capstone Project: 20 Marks (3 physical/simulation models per unit rubric)</li>
            <li>End-Semester Theory Exam: 60 Marks scaled to 30 Marks (2.5 Hours)</li>
            <li>Term Work: Ten Experiments (2 marks each) + End Laboratory (30 Marks: Execution 10, Analysis 10, Viva 5, Documentation 5)</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-white">Self-Learning Hours (45 Hrs)</h3>
          <ul className="list-disc space-y-1.5 pl-5 text-xs text-slate-700 dark:text-slate-300">
            <li>Drawing & Design Assignments (15 Hrs): Graphical velocity/accel polygons, cam profiles, gear drawings</li>
            <li>Advanced Self-Study Topics (15 Hrs): Singularities, compliant mechanisms, Geneva & ratchet, non-circular gears, Python animation</li>
            <li>Micro Projects (15 Hrs): 3D-printed/laser-cut mechanism prototypes & Arduino timing integration</li>
          </ul>
        </div>
      </section>
    </div>
  );
};
