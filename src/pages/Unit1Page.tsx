import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  FlaskConical,
  Lightbulb,
  ListPlus,
  Printer,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { CaseStudy1Robots } from '../case-studies/CaseStudy1Robots';
import { MathBlock } from '../components/MathBlock';
import { SolvedNumericalsSection } from '../components/SolvedNumericalsSection';
import { StatusBadge } from '../components/StatusBadge';
import { Unit1Diagram } from '../components/Unit1Diagrams';
import { UnitQuizRunner } from '../components/UnitQuizRunner';
import {
  UNIT1_DESIGN_CHALLENGES,
  UNIT1_DOWNLOAD_PDFS,
  UNIT1_VIRTUAL_LAB_TOOLS,
} from '../content/unit-01/unit1Extras';
import {
  CURIOSITY_QUESTIONS,
  UNIT1_CORRECTION_LOG,
  UNIT1_IEEE_REFERENCES,
  UNIT1_REFERENCE_MAPPING,
  WHY_STUDY_DOMAINS,
} from '../content/unit-01/unit1MotivationAndOverview';
import { UNIT1_NUMERICALS_26 } from '../content/unit-01/unit1Numericals25';
import {
  RESEARCH_AREAS_TABLE,
  UNIT1_RESEARCH_SPOTLIGHTS,
} from '../content/unit-01/unit1ResearchSpotlights';
import { UNIT1_SESSIONS_11 } from '../content/unit-01/unit1Sessions11';
import { UNIT1_QUESTIONS } from '../quizzes/unit1Questions';
import { AckermannSteeringSim } from '../simulations/unit1/AckermannSteeringSim';
import { DofCalculatorSim } from '../simulations/unit1/DofCalculatorSim';
import { EllipticalTrammelSim } from '../simulations/unit1/EllipticalTrammelSim';
import { FourBarSim } from '../simulations/unit1/FourBarSim';
import { GenevaMechanismSim } from '../simulations/unit1/GenevaMechanismSim';
import { GrashofExplorerSim } from '../simulations/unit1/GrashofExplorerSim';
import { LinkageSandboxSim } from '../simulations/unit1/LinkageSandboxSim';
import { OldhamCouplingSim } from '../simulations/unit1/OldhamCouplingSim';
import { PantographSim } from '../simulations/unit1/PantographSim';
import { PlanarParallelRobotSim } from '../simulations/unit1/PlanarParallelRobotSim';
import { QuickReturnSim } from '../simulations/unit1/QuickReturnSim';
import { RoboticArmSim } from '../simulations/unit1/RoboticArmSim';
import { ScotchYokeSim } from '../simulations/unit1/ScotchYokeSim';
import { SliderCrankSim } from '../simulations/unit1/SliderCrankSim';
import { ToggleMechanismSim } from '../simulations/unit1/ToggleMechanismSim';
import { TransmissionAngleExplorerSim } from '../simulations/unit1/TransmissionAngleExplorerSim';
import { WhitworthQuickReturnSim } from '../simulations/unit1/WhitworthQuickReturnSim';
import { StudentProgressState } from '../types/kinelab';

interface Props {
  progress: StudentProgressState;
  onToggleProgress: (
    field: 'completedTopics' | 'completedSimulations' | 'bookmarks' | 'revisionList',
    id: string
  ) => void;
  onSaveQuizScore: (quizId: string, score: number, total: number) => void;
}

type Unit1Tab =
  | 'overview'
  | 'sessions'
  | 'simulations'
  | 'numericals'
  | 'case-study'
  | 'research'
  | 'lab-challenges'
  | 'quizzes'
  | 'downloads';

export const Unit1Page: React.FC<Props> = ({ progress, onToggleProgress, onSaveQuizScore }) => {
  const [activeTab, setActiveTab] = useState<Unit1Tab>('sessions');
  const [sessionIdx, setSessionIdx] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedDerivations, setExpandedDerivations] = useState<Record<number, boolean>>({ 0: true });
  const [simCategory, setSimCategory] = useState<'all' | 'mobility' | 'sliders' | 'special' | 'robotics'>('all');
  const [selectedQuizTag, setSelectedQuizTag] = useState<string>('ALL');

  const activeSession = UNIT1_SESSIONS_11[sessionIdx] ?? UNIT1_SESSIONS_11[0];
  const sessionProgressId = `u1-s${activeSession.sessionNumber}`;

  const matchingSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return UNIT1_SESSIONS_11.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.fundamentalConcepts.some((c) => c.toLowerCase().includes(q)) ||
        s.definitions.some((d) => d.term.toLowerCase().includes(q) || d.meaning.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const jumpToSession = (num: number) => {
    const idx = Math.max(0, Math.min(UNIT1_SESSIONS_11.length - 1, num - 1));
    setSessionIdx(idx);
    setActiveTab('sessions');
  };

  const renderSimByKey = (simKey: string) => {
    const done = (id: string) => progress.completedSimulations.includes(id);
    const mark = (id: string) => () => onToggleProgress('completedSimulations', id);
    switch (simKey) {
      case 'u1-dof-calculator':
        return <DofCalculatorSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-fourbar-sim':
        return <FourBarSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-grashof-explorer':
        return <GrashofExplorerSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-slider-crank':
        return <SliderCrankSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-quick-return':
        return <QuickReturnSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-scotch-yoke':
        return <ScotchYokeSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-pantograph':
        return <PantographSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-toggle-mechanism':
        return <ToggleMechanismSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-robotic-arm':
        return <RoboticArmSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-whitworth':
        return <WhitworthQuickReturnSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-elliptical-trammel':
        return <EllipticalTrammelSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-oldham-coupling':
        return <OldhamCouplingSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-geneva-mechanism':
        return <GenevaMechanismSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-ackermann-steering':
        return <AckermannSteeringSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-planar-parallel-robot':
        return <PlanarParallelRobotSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-linkage-sandbox':
        return <LinkageSandboxSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      case 'u1-transmission-angle':
        return <TransmissionAngleExplorerSim key={simKey} isCompleted={done(simKey)} onMarkCompleted={mark(simKey)} />;
      default:
        return null;
    }
  };

  const completedSessionsCount = UNIT1_SESSIONS_11.filter((s) =>
    progress.completedTopics.includes(`u1-s${s.sessionNumber}`)
  ).length;

  const baseUrl = './';

  return (
    <div className="space-y-6">
      {/* Unit I Hero Header */}
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            CO1 • Unit I Digital Textbook • Sanjivani University (AY 2026–27)
          </span>
          <div className="no-print flex items-center gap-2">
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              {completedSessionsCount}/11 Sessions Complete
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" /> Print Notes
            </button>
            <StatusBadge variant="active" label="Unit I Enhanced" />
          </div>
        </div>

        <h1 className="mt-1.5 text-2xl font-extrabold text-slate-900 dark:text-white">
          Unit I: Fundamentals of Kinematics and Mechanisms
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          11 academic sessions, 17 deterministic simulators, 26 real-life solved numericals, Industrial Robot DOF Case
          Study, 5 research spotlights, 7 Tinkerers’ Lab fabrication challenges, 65 interactive quiz questions across 5
          quizzes, and 7 downloadable A4 PDF packs.
        </p>

        {/* Unit I Quick Keyword Search */}
        <div className="no-print relative mt-4">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Unit I sessions, definitions, Grashof, Hooke 4R, Ackermann, Geneva, 3-RRR..."
            className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
          />
          {matchingSessions.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {matchingSessions.map((ms) => (
                <button
                  key={ms.sessionNumber}
                  type="button"
                  onClick={() => {
                    jumpToSession(ms.sessionNumber);
                    setSearchQuery('');
                  }}
                  className="rounded border border-brand-300 bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-800 hover:bg-brand-100 dark:border-brand-800 dark:bg-brand-950/60 dark:text-brand-200"
                >
                  Session {ms.sessionNumber}: {ms.title}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sticky/Wrapped Navigation Tabs */}
        <nav className="no-print mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
          {[
            { id: 'overview' as const, label: 'Why Kinematics & Pre-Theory Demo' },
            { id: 'sessions' as const, label: '11 Academic Sessions' },
            { id: 'simulations' as const, label: '17 Mechanism Simulations' },
            { id: 'numericals' as const, label: '26 Solved Numericals' },
            { id: 'case-study' as const, label: 'Robot DOF Case Study' },
            { id: 'research' as const, label: 'Research Spotlights' },
            { id: 'lab-challenges' as const, label: 'Virtual Lab & Challenges' },
            { id: 'quizzes' as const, label: 'Quizzes 1–5 (65 Qs)' },
            { id: 'downloads' as const, label: 'Downloads → Unit I (7 PDFs + PPTX)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {/* TAB 1: MOTIVATION, PRE-THEORY DEMO, CORRECTION LOG & REFERENCE TABLE */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900 dark:text-white">
              <Sparkles className="h-5 w-5 text-brand-600" /> Why Should an Engineer Study Kinematics of Machines?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Whether you design a robotic surgical grasper, an earthmoving excavator, an automotive Ackermann rack, or a
              deployable spacecraft array, the identical rules of planar/spatial loop constraints govern whether links
              move cleanly or jam fatally.
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                    <th className="p-2.5">Engineering Domain</th>
                    <th className="p-2.5">Real-World Machines &amp; Systems</th>
                    <th className="p-2.5">Core Unit I Kinematic Principle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {WHY_STUDY_DOMAINS.map((d) => (
                    <tr key={d.domain}>
                      <td className="p-2.5 font-bold text-brand-700 dark:text-brand-300">{d.domain}</td>
                      <td className="p-2.5">{d.applications}</td>
                      <td className="p-2.5 text-slate-600 dark:text-slate-400">{d.kinematicPrinciple}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-6 text-sm font-extrabold text-slate-900 dark:text-white">
              Six Guiding Questions to Explore Before Formal Theory
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {CURIOSITY_QUESTIONS.map((cq, idx) => (
                <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/50">
                  <div className="font-bold text-slate-900 dark:text-white">{cq.question}</div>
                  <p className="mt-1.5 text-slate-600 dark:text-slate-400">{cq.intuitionAnswer}</p>
                  <button
                    type="button"
                    onClick={() => jumpToSession(cq.linkedSession)}
                    className="mt-2 font-semibold text-brand-600 hover:underline dark:text-brand-400"
                  >
                    Explore in Session {cq.linkedSession} →
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Opening Pre-Theory Interactive Mechanism Manipulation Demo */}
          <section className="space-y-3">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              <strong>Pre-Theory Discovery Sandbox:</strong> Before diving into Kutzbach or Grashof equations, press{' '}
              <strong>Play</strong> below or drag link lengths directly to see when a crank rotates 360° vs. when the
              mechanism hits a physical impossible closure!
            </div>
            <FourBarSim
              isCompleted={progress.completedSimulations.includes('u1-fourbar-sim')}
              onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-fourbar-sim')}
            />
          </section>

          {/* Academic Correction Log */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Unit I Academic Correction Log (vs. Legacy Lecture Presentation)
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Consolidated from faculty presentation <code>unit_1_final.pptx</code> and verified against IIT Kharagpur
              NPTEL Lectures 1–7 &amp; 9 and Myszka 4e.
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                    <th className="p-2">ID</th>
                    <th className="p-2">Original Source</th>
                    <th className="p-2">Identified Technical Gap</th>
                    <th className="p-2">Verified Correction</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {UNIT1_CORRECTION_LOG.map((c) => (
                    <tr key={c.id}>
                      <td className="p-2 font-mono font-bold text-rose-700 dark:text-rose-300">{c.id}</td>
                      <td className="p-2">{c.sourceLocation}</td>
                      <td className="p-2 text-slate-600 dark:text-slate-400">{c.technicalIssue}</td>
                      <td className="p-2 text-emerald-800 dark:text-emerald-300">{c.correctedFormulation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Reference Mapping Table */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Unit I Reference-Mapping Table
            </h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                    <th className="p-2">Sessions</th>
                    <th className="p-2">Concept / Adapted Figure</th>
                    <th className="p-2">Verified Primary Sources</th>
                    <th className="p-2">Editorial Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {UNIT1_REFERENCE_MAPPING.map((m, i) => (
                    <tr key={i}>
                      <td className="p-2 font-semibold">{m.sessionRange}</td>
                      <td className="p-2">{m.conceptOrDiagram}</td>
                      <td className="p-2 font-mono text-[11px]">{m.primarySources}</td>
                      <td className="p-2 text-slate-600 dark:text-slate-400">{m.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: 11 ACADEMIC SESSIONS TEXTBOOK */}
      {activeTab === 'sessions' && (
        <div className="space-y-5">
          {/* Interactive Table of Contents / 11-Session Switcher */}
          <div className="no-print grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {UNIT1_SESSIONS_11.map((s, idx) => {
              const isDone = progress.completedTopics.includes(`u1-s${s.sessionNumber}`);
              return (
                <button
                  key={s.sessionNumber}
                  type="button"
                  onClick={() => setSessionIdx(idx)}
                  className={`rounded-xl border p-2.5 text-left text-xs transition ${
                    idx === sessionIdx
                      ? 'border-brand-500 bg-brand-50 font-bold text-brand-900 dark:bg-brand-950/60 dark:text-brand-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-bold text-brand-600 dark:text-brand-400">
                    <span>Session {s.sessionNumber}</span>
                    {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                  </div>
                  <div className="mt-0.5 line-clamp-2">{s.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Session Textbook Header & Progress Controls */}
          <article className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded bg-brand-100 px-2 py-0.5 text-brand-800 dark:bg-brand-950 dark:text-brand-200">
                    Session {activeSession.sessionNumber} of 11
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {activeSession.co} • {activeSession.durationHours} hr
                  </span>
                  {activeSession.crossRefNote && (
                    <span className="text-[11px] font-normal italic text-slate-500">{activeSession.crossRefNote}</span>
                  )}
                </div>
                <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 dark:text-white">
                  {activeSession.title}
                </h2>
              </div>

              <div className="no-print flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onToggleProgress('completedTopics', sessionProgressId)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    progress.completedTopics.includes(sessionProgressId)
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {progress.completedTopics.includes(sessionProgressId) ? 'Completed' : 'Mark Complete'}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleProgress('bookmarks', sessionProgressId)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    progress.bookmarks.includes(sessionProgressId)
                      ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark className="h-4 w-4" /> Bookmark
                </button>
                <button
                  type="button"
                  onClick={() => onToggleProgress('revisionList', sessionProgressId)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    progress.revisionList.includes(sessionProgressId)
                      ? 'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                      : 'border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'
                  }`}
                >
                  <ListPlus className="h-4 w-4" /> Revision List
                </button>
              </div>
            </div>

            {/* Learning Outcomes + Engineering Motivation */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/50">
                <h3 className="font-bold uppercase tracking-wide text-brand-700 dark:text-brand-300">
                  Learning Outcomes
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                  {activeSession.learningOutcomes.map((lo, i) => (
                    <li key={i}>{lo}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/50">
                <h3 className="font-bold uppercase tracking-wide text-brand-700 dark:text-brand-300">
                  Engineering Motivation
                </h3>
                <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeSession.engineeringMotivation}
                </p>
              </div>
            </div>

            {/* Diagram */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 dark:border-slate-800 dark:bg-slate-950/40">
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                Engineering Schematic &amp; Kinematic Diagram
              </div>
              <Unit1Diagram topicId={activeSession.diagramKey} />
            </div>

            {/* Fundamental Concepts & Definitions */}
            <div className="space-y-2 text-sm">
              <h3 className="font-bold text-slate-900 dark:text-white">Fundamental Concepts &amp; Theory</h3>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-slate-700 dark:text-slate-300">
                {activeSession.fundamentalConcepts.map((fc, i) => (
                  <li key={i}>{fc}</li>
                ))}
              </ul>
            </div>

            {activeSession.definitions.length > 0 && (
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {activeSession.definitions.map((d) => (
                  <div key={d.term} className="rounded-lg border border-slate-200 p-3 text-xs dark:border-slate-800">
                    <div className="font-bold text-brand-700 dark:text-brand-300">{d.term}</div>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">{d.meaning}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Expandable Step-by-Step Derivations */}
            {activeSession.derivations.map((drv, idx) => {
              const isOpen = !!expandedDerivations[idx];
              return (
                <div key={idx} className="rounded-xl border border-brand-200 bg-brand-50/40 p-4 dark:border-brand-900 dark:bg-brand-950/30">
                  <button
                    type="button"
                    onClick={() => setExpandedDerivations((p) => ({ ...p, [idx]: !p[idx] }))}
                    className="flex w-full items-center justify-between text-left text-sm font-bold text-brand-900 dark:text-brand-200"
                  >
                    <span>Mathematical Formulation &amp; Derivation: {drv.title}</span>
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  {isOpen && (
                    <div className="mt-3 space-y-2 text-xs">
                      {drv.equationsLatex.map((eq, k) => (
                        <MathBlock key={k} latex={eq} displayMode />
                      ))}
                      <ol className="list-decimal space-y-1 pl-5 text-slate-700 dark:text-slate-300">
                        {drv.steps.map((st, k) => (
                          <li key={k}>{st}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Applications, Misconceptions & Practice Prompts */}
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg bg-slate-50 p-3.5 text-xs dark:bg-slate-800/60">
                <div className="font-bold text-slate-900 dark:text-white">Real-World Applications</div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-600 dark:text-slate-400">
                  {activeSession.realWorldApplications.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-rose-50 p-3.5 text-xs dark:bg-rose-950/40">
                <div className="font-bold text-rose-800 dark:text-rose-300">Common Misconceptions</div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-rose-900 dark:text-rose-200">
                  {activeSession.commonMisconceptions.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-emerald-50 p-3.5 text-xs dark:bg-emerald-950/40">
                <div className="font-bold text-emerald-800 dark:text-emerald-300">Practice Prompts &amp; Takeaways</div>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-emerald-950 dark:text-emerald-200">
                  {activeSession.practicePrompts.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                  {activeSession.keyTakeaways.map((kt, i) => (
                    <li key={`k-${i}`} className="font-semibold">
                      {kt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Research Bridge & IEEE References */}
            <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-3.5 text-xs dark:border-indigo-900 dark:bg-indigo-950/30">
              <strong className="text-indigo-900 dark:text-indigo-200">Research Connection:</strong>{' '}
              <span className="text-slate-700 dark:text-slate-300">{activeSession.researchConnection}</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
              <div className="font-mono text-[11px] text-slate-500">
                <strong>Verified IEEE Citations:</strong> {activeSession.ieeeCitations.join(' • ')}
              </div>
              <div className="no-print flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedQuizTag(activeSession.quizTag);
                    setActiveTab('quizzes');
                  }}
                  className="rounded-lg bg-brand-600 px-3 py-1.5 font-semibold text-white hover:bg-brand-700"
                >
                  Practice Quiz {activeSession.quizTag} →
                </button>
              </div>
            </div>

            {/* Previous / Next Session Navigation */}
            <div className="no-print flex items-center justify-between pt-2 text-xs">
              <button
                type="button"
                disabled={sessionIdx === 0}
                onClick={() => setSessionIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 font-semibold disabled:opacity-40 dark:border-slate-700"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Previous Session
              </button>
              <button
                type="button"
                disabled={sessionIdx >= UNIT1_SESSIONS_11.length - 1}
                onClick={() => setSessionIdx((i) => Math.min(UNIT1_SESSIONS_11.length - 1, i + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 font-semibold disabled:opacity-40 dark:border-slate-700"
              >
                Next Session <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>

          {/* Session Inline Interactive Simulators */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-600 dark:text-slate-400">
              Interactive Simulators Linked to Session {activeSession.sessionNumber}
            </h3>
            {activeSession.simKeys.map((k) => renderSimByKey(k))}
          </div>
        </div>
      )}

      {/* TAB 3: ALL 17 INTERACTIVE SIMULATIONS */}
      {activeTab === 'simulations' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="font-bold text-slate-900 dark:text-white">
              Filter Unit I Mechanism Simulators (17 Active Solvers):
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all' as const, label: 'All 17' },
                { id: 'mobility' as const, label: 'Mobility & 4-Bar (5)' },
                { id: 'sliders' as const, label: 'Sliders & Quick-Return (5)' },
                { id: 'special' as const, label: 'Special Mechanisms (5)' },
                { id: 'robotics' as const, label: 'Robotics & Parallel (2)' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSimCategory(cat.id)}
                  className={`rounded-lg px-3 py-1 font-semibold ${
                    simCategory === cat.id
                      ? 'bg-brand-600 text-white'
                      : 'border border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {(simCategory === 'all' || simCategory === 'mobility') && (
            <>
              {renderSimByKey('u1-dof-calculator')}
              {renderSimByKey('u1-linkage-sandbox')}
              {renderSimByKey('u1-fourbar-sim')}
              {renderSimByKey('u1-grashof-explorer')}
              {renderSimByKey('u1-transmission-angle')}
            </>
          )}
          {(simCategory === 'all' || simCategory === 'sliders') && (
            <>
              {renderSimByKey('u1-slider-crank')}
              {renderSimByKey('u1-quick-return')}
              {renderSimByKey('u1-whitworth')}
              {renderSimByKey('u1-scotch-yoke')}
              {renderSimByKey('u1-elliptical-trammel')}
            </>
          )}
          {(simCategory === 'all' || simCategory === 'special') && (
            <>
              {renderSimByKey('u1-oldham-coupling')}
              {renderSimByKey('u1-geneva-mechanism')}
              {renderSimByKey('u1-toggle-mechanism')}
              {renderSimByKey('u1-pantograph')}
              {renderSimByKey('u1-ackermann-steering')}
            </>
          )}
          {(simCategory === 'all' || simCategory === 'robotics') && (
            <>
              {renderSimByKey('u1-robotic-arm')}
              {renderSimByKey('u1-planar-parallel-robot')}
            </>
          )}
        </div>
      )}

      {/* TAB 4: 26 SOLVED REAL-LIFE NUMERICALS */}
      {activeTab === 'numericals' && <SolvedNumericalsSection problems={UNIT1_NUMERICALS_26} />}

      {/* TAB 5: CASE STUDY 1 (ROBOT DOF) */}
      {activeTab === 'case-study' && (
        <div className="space-y-6">
          <CaseStudy1Robots />
          {renderSimByKey('u1-planar-parallel-robot')}
          {renderSimByKey('u1-robotic-arm')}
        </div>
      )}

      {/* TAB 6: BEYOND THE TEXTBOOK RESEARCH SPOTLIGHTS */}
      {activeTab === 'research' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="inline-flex items-center gap-1.5 rounded bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold uppercase text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
              <Lightbulb className="h-3.5 w-3.5" /> Advanced Learning – Beyond the Syllabus
            </div>
            <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
              Beyond the Textbook: Research and Emerging Mechanism Technologies
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Undergraduate research pathways linking Unit I planar/spatial mobility directly to published literature.
              Only verified literature and DOI citations are included.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70">
                    <th className="p-2">Research Frontier</th>
                    <th className="p-2">Suggested Exploration</th>
                    <th className="p-2">Unit I Syllabus Connection</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {RESEARCH_AREAS_TABLE.map((row) => (
                    <tr key={row.area}>
                      <td className="p-2 font-bold text-indigo-700 dark:text-indigo-300">{row.area}</td>
                      <td className="p-2">{row.explorationFocus}</td>
                      <td className="p-2 text-slate-600 dark:text-slate-400">{row.syllabusBridge}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="space-y-4">
            {UNIT1_RESEARCH_SPOTLIGHTS.map((sp) => (
              <article key={sp.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <span className="rounded bg-indigo-100 px-2 py-0.5 text-[10px] font-bold uppercase text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
                  {sp.badge}
                </span>
                <h3 className="mt-2 text-base font-extrabold text-slate-900 dark:text-white">{sp.title}</h3>
                <div className="mt-3 grid gap-3 text-xs md:grid-cols-2">
                  <div><strong>Research Problem:</strong> {sp.researchProblem}</div>
                  <div><strong>Why It Matters:</strong> {sp.whyItMatters}</div>
                  <div><strong>Relation to Unit I:</strong> {sp.relationToUnit1}</div>
                  <div>
                    <strong>Mathematical Principles:</strong>
                    <ul className="mt-1 list-disc pl-4">
                      {sp.principlesInvolved.map((pr, idx) => (
                        <li key={idx}>{pr}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs dark:bg-slate-800/70">
                  <strong>Undergraduate Mini-Investigation:</strong> {sp.undergradInvestigation}
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span><strong>Verified Source:</strong> {sp.verifiedResource}</span>
                  {sp.resourceUrl && (
                    <a
                      href={sp.resourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline"
                    >
                      Open Source Link <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: VIRTUAL LAB TOOLS & 7 TINKERERS' LAB CHALLENGES */}
      {activeTab === 'lab-challenges' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900 dark:text-white">
              <FlaskConical className="h-5 w-5 text-brand-600" /> Virtual Mechanism Laboratory &amp; Engineering Software
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Verified simulation tools paired with Sanjivani University’s <strong>Tinkerers’ Lab</strong> and{' '}
              <strong>Advanced Robotics Laboratory</strong>. Note: SOLIDWORKS Motion is explicitly marked commercial
              software (university license), not open source.
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {UNIT1_VIRTUAL_LAB_TOOLS.map((tool) => (
                <div key={tool.id} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/50">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{tool.name}</h3>
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                          tool.licenseType.startsWith('Commercial')
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        {tool.licenseType}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">{tool.licenseDetail}</p>
                    <p><strong>Academic Application:</strong> {tool.application}</p>
                    <ol className="list-decimal space-y-0.5 pl-4 text-slate-600 dark:text-slate-400">
                      {tool.setupSteps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ol>
                    <div className="rounded bg-white p-2 dark:bg-slate-900">
                      <strong>Guided Exercise:</strong> {tool.beginnerExercise}
                      <div className="mt-1 text-emerald-700 dark:text-emerald-300">
                        <strong>Outcome:</strong> {tool.expectedOutcome}
                      </div>
                    </div>
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 font-semibold text-white hover:bg-brand-700"
                  >
                    Official Portal <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900 dark:text-white">
              <Wrench className="h-5 w-5 text-brand-600" /> Seven Hands-On CAD &amp; Fabrication Challenges (Tinkerers’ Lab)
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {UNIT1_DESIGN_CHALLENGES.map((ch) => (
                <article key={ch.number} className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
                  <div className="font-bold text-brand-600">Design Challenge #{ch.number}</div>
                  <h3 className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white">{ch.title}</h3>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">{ch.problemStatement}</p>
                  <div className="mt-2 space-y-1.5">
                    <div><strong>Constraints:</strong> {ch.designConstraints.join(' • ')}</div>
                    <div><strong>Materials:</strong> {ch.suggestedMaterials.join(' • ')}</div>
                    <div><strong>Simulation:</strong> {ch.simulationProcedure}</div>
                    <div><strong>Fabrication:</strong> {ch.fabricationGuidance}</div>
                    <div><strong>Validation:</strong> {ch.validationMethod}</div>
                    <div className="rounded bg-slate-50 p-2 font-medium dark:bg-slate-800">
                      <strong>Rubric:</strong> {ch.rubricSummary}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 8: QUIZZES 1-5 */}
      {activeTab === 'quizzes' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
            {[
              { tag: 'ALL', label: 'Comprehensive Pool (65 Qs)' },
              { tag: '1.1', label: 'Quiz 1: Pairs & Chains (10 Qs)' },
              { tag: '1.2', label: 'Quiz 2: DOF & Paradoxes (10 Qs)' },
              { tag: '1.3', label: 'Quiz 3: Four-Bar & Grashof (12 Qs)' },
              { tag: '1.4', label: 'Quiz 4: Inversions & Mechanisms (23 Qs)' },
              { tag: '1.5', label: 'Quiz 5: Industrial Robots (10 Qs)' },
            ].map((qbtn) => (
              <button
                key={qbtn.tag}
                type="button"
                onClick={() => setSelectedQuizTag(qbtn.tag)}
                className={`rounded-lg px-3 py-1.5 font-semibold ${
                  selectedQuizTag === qbtn.tag
                    ? 'bg-brand-600 text-white'
                    : 'border border-slate-300 dark:border-slate-700'
                }`}
              >
                {qbtn.label}
              </button>
            ))}
          </div>

          <UnitQuizRunner
            key={selectedQuizTag}
            unitId="unit-1"
            unitTitle={`Unit I Assessment — ${selectedQuizTag === 'ALL' ? 'Complete Bank' : `Quiz ${selectedQuizTag}`}`}
            questions={UNIT1_QUESTIONS}
            onSaveScore={onSaveQuizScore}
            defaultQuizTag={selectedQuizTag}
            defaultLimit={selectedQuizTag === 'ALL' ? 20 : 12}
          />
        </div>
      )}

      {/* TAB 9: DOWNLOADS -> UNIT I (7 PDF PACKS) & IEEE REFERENCES */}
      {activeTab === 'downloads' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900 dark:text-white">
              <Download className="h-5 w-5 text-emerald-600" /> Downloads → Unit I Original Academic Packs (A4 PDFs)
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              All 7 A4 textbook-formatted PDFs below are freshly generated directly from this verified Unit I content by{' '}
              <strong>Dr. Kiran N. Wakchaure</strong> (Sanjivani University, AY 2026–27). Zero copyrighted third-party
              PDFs are redistributed.
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {UNIT1_DOWNLOAD_PDFS.map((pdf) => (
                <div
                  key={pdf.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-brand-700 dark:text-brand-300">
                        {pdf.filename}
                      </span>
                      <span className="rounded bg-slate-200 px-2 py-0.5 text-[10px] font-semibold dark:bg-slate-800">
                        {pdf.pagesNote}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">{pdf.title}</h3>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">{pdf.description}</p>
                    <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[11px] text-slate-500">
                      {pdf.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={`${baseUrl}downloads/unit-01/${pdf.filename}`}
                      download={pdf.filename}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 font-bold text-white hover:bg-emerald-700"
                    >
                      <Download className="h-3.5 w-3.5" /> Download PDF
                    </a>
                    <a
                      href={`${baseUrl}downloads/unit-01/${pdf.filename}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                    >
                      Open in Tab <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
              <BookOpen className="h-5 w-5 text-brand-600" /> Verified IEEE-Style Academic Reference List (Unit I)
            </h2>
            <ol className="mt-3 space-y-2 text-xs">
              {UNIT1_IEEE_REFERENCES.map((r) => (
                <li key={r.id} className="rounded-lg border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono font-bold text-brand-700 dark:text-brand-300">[{r.id}]</span>
                    <span className="rounded bg-slate-200 px-2 py-0.5 text-[10px] font-semibold dark:bg-slate-800">
                      {r.verificationStatus}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">{r.citationText}</p>
                  {r.url && (
                    <a href={r.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-brand-600 hover:underline">
                      {r.url} <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </div>
  );
};
