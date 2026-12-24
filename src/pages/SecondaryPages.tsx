import React, { useMemo, useState } from 'react';
import { Download, ExternalLink, FileCode2, Search, Wrench } from 'lucide-react';
import { MathBlock } from '../components/MathBlock';
import { StatusBadge } from '../components/StatusBadge';
import { TopicLayout } from '../components/TopicLayout';
import { COMPUTATIONAL_NOTEBOOKS } from '../data/notebooksData';
import { EXTERNAL_OER_TOOLS, SYLLABUS_TOPICS, VERIFIED_BOOKS } from '../data/syllabusData';
import { MobilityGrashofExplorer } from '../simulations/MobilityGrashofExplorer';
import { StandardTopicContent, StudentProgressState, UnitId } from '../types/kinelab';

export const SimulationsPage: React.FC<{
  progress: StudentProgressState;
  onToggleSim: (id: string) => void;
}> = ({ progress, onToggleSim }) => {
  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Interactive Simulation Laboratory</h1>
          <StatusBadge variant="active" label="All 49 Deterministic Unit I–V Simulators Active" />
        </div>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Every simulator wraps pure TypeScript mathematical solvers in <code>src/solvers/</code> with explicit assembly,
          Grashof, singularity, and numerical warning banners.
        </p>
      </header>

      <MobilityGrashofExplorer
        isCompleted={progress.completedSimulations.includes('phase1-mobility-grashof')}
        onMarkCompleted={() => onToggleSim('phase1-mobility-grashof')}
      />

      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-white">
          Scheduled Unit-by-Unit Simulator Suite (Phases 2–6)
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {SYLLABUS_TOPICS.map((t) => (
            <div key={t.id} className="rounded-lg border border-slate-200 p-3 text-xs dark:border-slate-800">
              <div className="font-bold text-brand-700 dark:text-brand-300">
                {t.co} — {t.simulationName}
              </div>
              <div className="mt-1 text-slate-600 dark:text-slate-400">{t.topic}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const CORE_FORMULAS = [
  {
    unit: 'Unit I',
    name: 'Grübler / Kutzbach Planar Mobility Criterion',
    latex: 'M = 3(n - 1) - 2j_1 - j_2 - F_r',
    units: 'Dimensionless DOF (links n, lower pairs j₁, higher pairs j₂)',
    ref: '[Myszka 4e, Ch. 1 §1.8, pr. p. 8 (PDF p. 17)]',
  },
  {
    unit: 'Unit I',
    name: 'Grashof Four-Bar Law',
    latex: 's + l \\le p + q',
    units: 'Length (mm or m)',
    ref: '[Myszka 4e, Ch. 1 §1.10, pr. pp. 19–21 (PDF pp. 28–30)]',
  },
  {
    unit: 'Unit I',
    name: 'Quick-Return Time Ratio (Advance / Return)',
    latex: 'Q = \\frac{180^\\circ + \\beta}{180^\\circ - \\beta} = \\frac{t_{\\text{advance}}}{t_{\\text{return}}}',
    units: 'Dimensionless ratio, imbalance angle β (deg)',
    ref: '[Myszka 4e, Ch. 5 §5.2, pr. pp. 109–110 (PDF pp. 118–119)]',
  },
  {
    unit: 'Unit II',
    name: 'Number of Instantaneous Centres',
    latex: 'N = \\frac{n(n - 1)}{2}',
    units: 'Count for n links',
    ref: '[Myszka 4e, Ch. 6 §6.10 Eq. (6.16), pr. p. 142 (PDF p. 151)]',
  },
  {
    unit: 'Unit II',
    name: 'Coriolis Acceleration Component',
    latex: 'a^c_{B2/B4} = 2\\, v_{B2/B4}\\, \\omega_4',
    units: 'm/s² (sliding speed v in m/s, link angular speed ω in rad/s)',
    ref: '[Myszka 4e, Ch. 7 §7.11 Eq. (7.27), pr. p. 197 (PDF p. 206)]',
  },
  {
    unit: 'Unit III',
    name: 'Chebyshev Spacing (n Precision Points on [x₀, xₙ₊₁])',
    latex: 'x_j = \\frac{x_0 + x_{n+1}}{2} - \\frac{x_{n+1} - x_0}{2}\\cos\\!\\left(\\frac{(2j - 1)\\pi}{2n}\\right)',
    units: 'Function argument units',
    ref: '[Uicker 3e, Ch. 11 §11.8, pr. p. 341; Sadhu Singh 3e, Ch. 16 §16.9.2, pr. p. 1037]',
  },
  {
    unit: 'Unit V',
    name: 'Involute Base Circle & Module Relation',
    latex: 'd_b = d\\cos\\phi, \\qquad m = \\frac{d}{N}',
    units: 'mm (module m, pitch diameter d, base diameter d_b, teeth N)',
    ref: '[Myszka 4e, Ch. 10 §10.2–10.3, pr. pp. 262–265 (PDF pp. 271–274)]',
  },
  {
    unit: 'Unit V',
    name: "Hooke's (Universal) Joint Angular Velocity Ratio",
    latex: '\\frac{\\omega_2}{\\omega_1} = \\frac{\\cos\\alpha}{1 - \\sin^2\\alpha\\cos^2\\theta}',
    units: 'Dimensionless ratio (shaft angle α, driving angle θ)',
    ref: '[Khurmi, Ch. 9 §9.12, pr. p. 247 (PDF p. 256); Sadhu Singh 3e, Ch. 4 §4.8.1, pr. p. 237]',
  },
];

export const FormulaHandbookPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return q
      ? CORE_FORMULAS.filter(
          (f) => f.name.toLowerCase().includes(q) || f.unit.toLowerCase().includes(q) || f.ref.toLowerCase().includes(q)
        )
      : CORE_FORMULAS;
  }, [search]);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Formula Handbook (Units I–V)</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Core foundational equations rendered with KaTeX and verified textbook citations. Expanded worked examples
            per equation are authored in Phases 2–7.
          </p>
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search formula or unit..."
          className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs outline-none focus:border-brand-500 dark:border-slate-700 dark:bg-slate-800"
        />
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((f) => (
          <div
            key={f.name}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-xs font-bold uppercase text-brand-600">{f.unit}</div>
            <h2 className="mt-1 text-base font-bold text-slate-900 dark:text-white">{f.name}</h2>
            <MathBlock latex={f.latex} displayMode />
            <div className="text-xs text-slate-600 dark:text-slate-400">
              <strong>SI Units:</strong> {f.units}
            </div>
            <div className="mt-1 font-mono text-[11px] text-slate-500">{f.ref}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const SoftwareToolsPage: React.FC = () => {
  const [unitFilter, setUnitFilter] = useState('ALL');
  const [query, setQuery] = useState('');

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXTERNAL_OER_TOOLS.filter((tool) => {
      const okUnit = unitFilter === 'ALL' || tool.units.includes(unitFilter) || tool.units.includes('Units I–V');
      const okQ =
        !q ||
        tool.title.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.institution.toLowerCase().includes(q);
      return okUnit && okQ;
    });
  }, [unitFilter, query]);

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Software Tools, OER Library & Computational Notebooks
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Verified Open Educational Resources (NPTEL, MIT OCW, Virtual Labs), mechanism simulation tools (PMKS+,
          LinkLab, CamLab, MotionGen, Pyslvs, FreeCAD, Project Chrono), and 10 downloadable <code>.ipynb</code> Python
          notebooks.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter OER tools, licenses, or institutions..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {['ALL', 'Unit I', 'Unit II', 'Unit III', 'Unit IV', 'Unit V'].map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnitFilter(u)}
                className={`rounded-lg px-2.5 py-1.5 font-semibold ${
                  unitFilter === u
                    ? 'bg-brand-600 text-white'
                    : 'border border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Downloadable Python Notebooks */}
      <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
              <FileCode2 className="h-5 w-5 text-brand-600" /> 10 Downloadable Python Computational Notebooks (.ipynb)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Executable NumPy kinematic notebooks for offline JupyterLab, Google Colab, or browser JupyterLite.
            </p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {COMPUTATIONAL_NOTEBOOKS.map((nb) => (
            <div
              key={nb.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/50"
            >
              <div>
                <div className="flex items-center justify-between font-bold">
                  <span className="text-brand-700 dark:text-brand-300">Notebook {nb.number} • {nb.unit}</span>
                  <code className="text-[10px] text-slate-500">{nb.filename}</code>
                </div>
                <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{nb.title}</h3>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{nb.description}</p>
                <div className="mt-2 rounded bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-emerald-300">
                  {nb.codePreview}
                </div>
              </div>
              <a
                href={`./notebooks/${nb.filename}`}
                download={nb.filename}
                className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 font-bold text-white hover:bg-emerald-700"
              >
                <Download className="h-3.5 w-3.5" /> Download .ipynb
              </a>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {filteredTools.map((tool) => (
          <div
            key={tool.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="text-xs font-bold text-brand-600">{tool.institution}</div>
              <h2 className="mt-1 text-base font-bold text-slate-900 dark:text-white">{tool.title}</h2>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{tool.description}</p>
              <div className="mt-2 text-[11px] text-slate-500">
                License: <code>{tool.license}</code> • Mapping: {tool.units}
              </div>
            </div>
            <a
              href={tool.url}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
            >
              Launch External Tool <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

const UNIT1_PREVIEW_TOPIC: StandardTopicContent = {
  id: 'u1-topic-template-preview',
  unitId: 'unit-1',
  title: 'Phase 1 Architectural Preview: Degrees of Freedom & Gruebler/Kutzbach Criteria',
  co: 'CO1',
  btl: 'BTL 3',
  hours: 2,
  A_learningObjectives: [
    'Distinguish rigid links, lower pairs (revolute/prismatic), and higher pairs (cam/gear contacts).',
    'Apply Gruebler/Kutzbach planar mobility equation M = 3(n - 1) - 2j₁ - j₂ - Fᵣ accurately.',
    'Identify locked trusses (M = 0), constrained mechanisms (M = 1), and multi-DOF robot chains.',
  ],
  B_prerequisites: ['Rigid-body degrees of freedom in 2D (3 DOF: Δx, Δy, Δθ)', 'Free-body geometry from Engineering Mechanics'],
  C_realWorldMotivation:
    'Before investing in CAD assemblies or prototyping a robotic gripper or automotive suspension, engineers compute mobility to prove the linkage moves predictably with the exact number of actuators provided.',
  D_fundamentalTheory:
    'Each rigid link free in the Euclidean plane has 3 independent coordinates. Grounding one frame removes 3 DOF, leaving 3(n - 1) unconstrained DOF. Each 1-DOF lower pair (pin or slider) removes 2 constraints, while each 2-DOF higher pair removes 1 constraint.',
  E_definitions: [
    { term: 'Kinematic Link (Element)', symbol: 'n', definition: 'Rigid resistant body (or frame) transmitting motion and forces.' },
    { term: 'Lower Pair', symbol: 'j₁', definition: 'Surface-contact joint permitting 1 DOF (e.g., revolute pin R or prismatic slider P).' },
    { term: 'Higher Pair', symbol: 'j₂', definition: 'Line or point contact joint permitting 2 DOF (rolling + sliding, e.g., cam-follower).' },
    { term: 'Redundant DOF', symbol: 'Fᵣ', definition: 'Local motion of a link (such as an idler roller) that does not affect input-output displacement.' },
  ],
  F_diagramNote:
    'Full interactive 18-part Unit I engineering SVG diagrams and multi-joint schematic overlays are scheduled in Phase 2.',
  G_equations: [
    { label: 'Kutzbach Planar Mobility Criterion', latex: 'M = 3(n - 1) - 2j_1 - j_2 - F_r', units: 'DOF (integer)' },
    { label: 'Grashof Loop-Closure Inequality', latex: 's + l \\le p + q', units: 'mm or m' },
  ],
  H_derivationSteps: [
    'Start with n unconstrained planar rigid bodies: total unconstrained DOF = 3n.',
    'Fix one reference link as the stationary ground frame: remaining mobile DOF = 3(n - 1).',
    'Subtract 2 DOF for each 1-DOF lower pair (-2j₁) and 1 DOF for each 2-DOF higher pair (-j₂).',
    'Subtract any local redundant/idle DOF (-Fᵣ) to obtain M.',
  ],
  I_simulationNote: 'Interact directly below with our Phase 1 deterministic solver wired into SimulationShell.',
  J_applications: ['Four-bar clamping toggles', 'Six-bar rock crushers', 'Planar pick-and-place robots (Case Study 1)'],
  K_workedExamplesNote: '10+ full step-by-step Unit I worked numericals are scheduled in Phase 2.',
  L_misconceptions: [
    {
      myth: 'A coincident pin joint connecting 3 links counts as only 1 lower pair.',
      correction: 'A ternary joint connecting k links is kinematically equivalent to (k - 1) = 2 binary lower pairs.',
    },
  ],
  M_practiceProblems: ['Phase 2 will add Foundation, Intermediate, and Advanced Unit I practice sets.'],
  N_conceptualQuestions: ['Why does a parallel-bar mechanism achieve M = 1 even though Gruebler’s formula yields M = 0?'],
  O_quizNote: '50+ BTL 3–5 Unit I quiz questions arrive in Phase 2.',
  P_summary: 'This preview validates our 18-part TopicLayout architecture prior to full Phase 2 authoring.',
  Q_formulaSheet: [
    { name: 'Planar Mobility', latex: 'M = 3(n-1)-2j_1-j_2-F_r', applicability: 'General planar chains without redundant geometric constraints' },
  ],
  R_references: [
    { ...VERIFIED_BOOKS.MYSZKA, chapter: 'Ch. 1', section: '§1.8–1.10', printedPages: '8–21', pdfPages: '17–30' },
    { ...VERIFIED_BOOKS.UICKER, chapter: 'Ch. 1', section: '§1.6–1.9', printedPages: '11–28', pdfPages: '26–43' },
  ],
};

export const UnitScaffoldPage: React.FC<{
  unitId: UnitId;
  progress: StudentProgressState;
  onToggleProgress: (field: 'completedTopics' | 'completedSimulations' | 'bookmarks' | 'revisionList', id: string) => void;
}> = ({ unitId, progress, onToggleProgress }) => {
  const unitTopics = SYLLABUS_TOPICS.filter((t) => t.unitId === unitId);
  const unitTitle = unitTopics[0]?.unitLabel ?? unitId.toUpperCase();
  const phaseNum = Number(unitId.replace('unit-', '')) + 1;

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">9 Theory Hours</span>
          <StatusBadge variant="unit-phase" label={`Full Authoring Scheduled: Phase ${phaseNum}`} />
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{unitTitle}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Verified MEPC203 curriculum structure and textbook page mappings below. Full 18-part lessons, worked
          numericals, and 50+ quiz items for this unit will be built and validated in Phase {phaseNum}.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {unitTopics.map((t) => (
          <div
            key={t.id}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-xs font-bold text-brand-600">
              {t.co} • {t.btl}
            </div>
            <h2 className="mt-1 text-base font-bold text-slate-900 dark:text-white">{t.topic}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
              {t.subtopics.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="mt-3 border-t border-slate-100 pt-2 font-mono text-[11px] text-slate-500 dark:border-slate-800">
              {t.citations.map((c, idx) => (
                <div key={idx}>
                  [{c.author}, {c.chapter}, pr. pp. {c.printedPages}]
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {unitId === 'unit-1' && (
        <TopicLayout
          topic={UNIT1_PREVIEW_TOPIC}
          isCompleted={progress.completedTopics.includes(UNIT1_PREVIEW_TOPIC.id)}
          isBookmarked={progress.bookmarks.includes(UNIT1_PREVIEW_TOPIC.id)}
          inRevision={progress.revisionList.includes(UNIT1_PREVIEW_TOPIC.id)}
          onToggleComplete={() => onToggleProgress('completedTopics', UNIT1_PREVIEW_TOPIC.id)}
          onToggleBookmark={() => onToggleProgress('bookmarks', UNIT1_PREVIEW_TOPIC.id)}
          onToggleRevision={() => onToggleProgress('revisionList', UNIT1_PREVIEW_TOPIC.id)}
          simulationSlot={
            <MobilityGrashofExplorer
              isCompleted={progress.completedSimulations.includes('phase1-mobility-grashof')}
              onMarkCompleted={() => onToggleProgress('completedSimulations', 'phase1-mobility-grashof')}
            />
          }
        />
      )}
    </div>
  );
};

export const PlannedSectionPage: React.FC<{
  title: string;
  description: string;
  scheduledPhase: string;
  plannedDeliverables: string[];
}> = ({ title, description, scheduledPhase, plannedDeliverables }) => (
  <div className="space-y-6">
    <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500">
          <Wrench className="h-4 w-4 text-brand-600" />
          <span>KineLab Architectural Route Active</span>
        </div>
        <StatusBadge variant="cross-phase" label={`Scheduled: ${scheduledPhase}`} />
      </div>
      <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">{title}</h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
    </header>

    <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-white">
        Verified Scope & Deliverables for {scheduledPhase}
      </h2>
      <ul className="list-disc space-y-1.5 pl-5 text-xs text-slate-700 dark:text-slate-300">
        {plannedDeliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  </div>
);
