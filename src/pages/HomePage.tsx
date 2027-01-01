import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookCheck, Compass, Cpu, FlaskConical, Gauge, Layers } from 'lucide-react';
import { ALL_NAV_SECTIONS, INSTITUTIONAL_META } from '../data/navigation';
import { COURSE_OUTCOMES } from '../data/syllabusData';
import { StatusBadge } from '../components/StatusBadge';
import { AuthorProfileSection } from '../components/AuthorProfileSection';

export const HomePage: React.FC = () => {
  const unitItems = ALL_NAV_SECTIONS.filter((n) => n.category === 'Learning Units');

  return (
    <div className="space-y-8">
      {/* Institutional Hero */}
      <section className="bg-engineering-grid relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900 p-6 text-white shadow-lg sm:p-10 dark:border-slate-800">
        <div className="flex flex-col-reverse gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
              <span>{INSTITUTIONAL_META.university}</span>
              <span>•</span>
              <span>{INSTITUTIONAL_META.pattern} ({INSTITUTIONAL_META.courseCode})</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {INSTITUTIONAL_META.platformName}: {INSTITUTIONAL_META.courseTitle}
            </h1>
            <p className="text-sm font-medium text-amber-300 sm:text-base">{INSTITUTIONAL_META.tagline}</p>
            <p className="text-sm leading-relaxed text-slate-200">
              An Open Educational Resource (OER) digital textbook and deterministic virtual mechanism laboratory for
              Second-Year B.Tech. Mechanical Engineering students. Built by{' '}
              <strong>{INSTITUTIONAL_META.developer}</strong> ({INSTITUTIONAL_META.department}).
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/syllabus"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
              >
                Explore Curriculum Matrix <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/simulations"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Open Simulation Lab
              </Link>
              <Link
                to="/real-world-mechanisms"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/20 px-4 py-2 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/30"
              >
                Real-World Mechanisms Lab (6 Machines)
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Student Dashboard
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-center">
            <img
              src="./images/sanjivani-university-logo.png"
              alt="Sanjivani University Logo"
              className="h-28 w-28 rounded-2xl bg-white p-2 shadow-xl sm:h-36 sm:w-36 object-contain"
            />
          </div>
        </div>
      </section>

      {/* Pedagogical Learning Pipeline */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
            Pedagogical Learning Loop & Phase 7 Delivery Status
          </h2>
          <StatusBadge variant="active" label="Phases 1–7 Active (All 22 Sections, 45 Lectures & Labs Live)" />
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {['Learn', 'Visualize', 'Calculate', 'Simulate', 'Design', 'Test', 'Evaluate'].map((step, idx) => (
            <div
              key={step}
              className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div className="text-[10px] font-bold text-brand-600 dark:text-brand-400">STEP 0{idx + 1}</div>
              <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">{step}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Five Curriculum Units */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Five-Unit Curriculum (CO1–CO5)</h2>
          <Link to="/course-overview" className="text-xs font-semibold text-brand-600 hover:underline">
            View CO–PO–PSO Matrix →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {unitItems.map((unit, idx) => {
            const coInfo = COURSE_OUTCOMES[idx];
            return (
              <Link
                key={unit.id}
                to={unit.path}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded bg-brand-100 px-2 py-0.5 text-xs font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                      {coInfo?.co} • BTL {coInfo?.btl}
                    </span>
                    <StatusBadge
                      variant={unit.phaseStatus === 'active' ? 'active' : 'unit-phase'}
                      label={
                        idx === 0
                          ? 'Active (Unit I Complete)'
                          : idx === 1
                          ? 'Active (Unit II Complete)'
                          : idx === 2
                          ? 'Active (Unit III Complete)'
                          : idx === 3
                          ? 'Active (Unit IV Complete)'
                          : 'Active (Unit V Complete)'
                      }
                    />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-600 dark:text-white">
                    {unit.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {coInfo?.statement}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-brand-600 dark:border-slate-800 dark:text-brand-400">
                  <span>{coInfo?.unit}</span>
                  <span>Inspect 18-Part Syllabus →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Active Phase 1 Hubs vs Upcoming Targets */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center gap-2 text-brand-600">
            <Compass className="h-5 w-5" />
            <h3 className="font-bold text-slate-900 dark:text-white">Verified Citations</h3>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Six complete digital reference volumes audited (`Myszka 4e`, `Uicker/Pennock/Shigley 3e`, `Stanišić`,
            `Simón Mata et al.`, `Khurmi & Gupta`, `Sadhu Singh 3e`) with distinct printed & PDF page ranges.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center gap-2 text-emerald-600">
            <Cpu className="h-5 w-5" />
            <h3 className="font-bold text-slate-900 dark:text-white">Deterministic Solvers</h3>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Mathematical solvers live cleanly in `src/solvers/` separate from UI components and are verified with
            Vitest unit tests against analytical closed-form benchmarks.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center gap-2 text-amber-600">
            <FlaskConical className="h-5 w-5" />
            <h3 className="font-bold text-slate-900 dark:text-white">22-Section Architecture</h3>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Static GitHub Pages routing (`HashRouter`, base `/kinematics-of-machines/`), zero backend, KaTeX math
            rendering, light/dark modes, and local JSON-exportable student tracking.
          </p>
        </div>
      </section>

      {/* Author & Institutional Profile */}
      <AuthorProfileSection />

      {/* Resource Targets Summary */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center gap-2">
          <Layers className="h-5 w-5 text-brand-600" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            KineLab Delivered Open Educational Resources
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
          {[
            { icon: BookCheck, label: 'Learning Units & Lectures', target: '5 Units (45 Lectures)' },
            { icon: Gauge, label: 'Interactive Simulators', target: '41 Deterministic Sims' },
            { icon: FlaskConical, label: 'Virtual Labs / Case Studies', target: '10 Exps / 5 Cases' },
            { icon: Layers, label: 'Numericals / Quizzes', target: '50 Num / 266+ Qs' },
          ].map((item) => (
            <div key={item.label} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800/60">
              <div className="font-bold text-slate-900 dark:text-white">{item.target}</div>
              <div className="text-slate-500 dark:text-slate-400">{item.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
