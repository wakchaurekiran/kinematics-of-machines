import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  Printer,
} from 'lucide-react';
import { CaseStudy1Robots } from '../case-studies/CaseStudy1Robots';
import { CaseStudy2MotionCad } from '../case-studies/CaseStudy2MotionCad';
import { CaseStudy3PickAndPlace } from '../case-studies/CaseStudy3PickAndPlace';
import { CaseStudy4BottleFilling } from '../case-studies/CaseStudy4BottleFilling';
import { SolvedNumericalsSection } from '../components/SolvedNumericalsSection';
import { TopicLayout } from '../components/TopicLayout';
import { Unit1Diagram } from '../components/Unit1Diagrams';
import { Unit2Diagram } from '../components/Unit2Diagrams';
import { Unit3Diagram } from '../components/Unit3Diagrams';
import { Unit4Diagram } from '../components/Unit4Diagrams';
import { UnitQuizRunner } from '../components/UnitQuizRunner';
import { UNIT1_NUMERICALS } from '../content/unit-01/unit1Numericals';
import { UNIT1_TOPICS } from '../content/unit-01/unit1Topics';
import { UNIT2_NUMERICALS } from '../content/unit-02/unit2Numericals';
import { UNIT2_TOPICS } from '../content/unit-02/unit2Topics';
import { UNIT3_NUMERICALS } from '../content/unit-03/unit3Numericals';
import { UNIT3_TOPICS } from '../content/unit-03/unit3Topics';
import { UNIT4_NUMERICALS } from '../content/unit-04/unit4Numericals';
import { UNIT4_TOPICS } from '../content/unit-04/unit4Topics';
import { LECTURE_PLAN_45 } from '../data/lecturePlan45';
import { UNIT1_QUESTIONS } from '../quizzes/unit1Questions';
import { UNIT2_QUESTIONS } from '../quizzes/unit2Questions';
import { UNIT3_QUESTIONS } from '../quizzes/unit3Questions';
import { UNIT4_QUESTIONS } from '../quizzes/unit4Questions';
import { DofCalculatorSim } from '../simulations/unit1/DofCalculatorSim';
import { FourBarSim } from '../simulations/unit1/FourBarSim';
import { PantographSim } from '../simulations/unit1/PantographSim';
import { QuickReturnSim } from '../simulations/unit1/QuickReturnSim';
import { RoboticArmSim } from '../simulations/unit1/RoboticArmSim';
import { ScotchYokeSim } from '../simulations/unit1/ScotchYokeSim';
import { ToggleMechanismSim } from '../simulations/unit1/ToggleMechanismSim';
import { AccelerationPolygonSim } from '../simulations/unit2/AccelerationPolygonSim';
import { CoriolisSim } from '../simulations/unit2/CoriolisSim';
import { FourBarVelocitySim } from '../simulations/unit2/FourBarVelocitySim';
import { InstantCentreSim } from '../simulations/unit2/InstantCentreSim';
import { KennedyTheoremSim } from '../simulations/unit2/KennedyTheoremSim';
import { KleinsConstructionSim } from '../simulations/unit2/KleinsConstructionSim';
import { SliderCrankKinematicsSim } from '../simulations/unit2/SliderCrankKinematicsSim';
import { VectorLoopSolverSim } from '../simulations/unit2/VectorLoopSolverSim';
import { ChebyshevSpacingSim } from '../simulations/unit3/ChebyshevSpacingSim';
import { FourBarDesignerSim } from '../simulations/unit3/FourBarDesignerSim';
import { FreudensteinSim } from '../simulations/unit3/FreudensteinSim';
import { MechanismOptimizerSim } from '../simulations/unit3/MechanismOptimizerSim';
import { PathGenerationSim } from '../simulations/unit3/PathGenerationSim';
import { QuickReturnDesignerSim } from '../simulations/unit3/QuickReturnDesignerSim';
import { ThreePositionSynthesisSim } from '../simulations/unit3/ThreePositionSynthesisSim';
import { TwoPositionSynthesisSim } from '../simulations/unit3/TwoPositionSynthesisSim';
import { AnimatedCamAssemblySim } from '../simulations/unit4/AnimatedCamAssemblySim';
import { CamProfileSim } from '../simulations/unit4/CamProfileSim';
import { CamUndercuttingSim } from '../simulations/unit4/CamUndercuttingSim';
import { MotionLawComparisonSim } from '../simulations/unit4/MotionLawComparisonSim';
import { PressureAngleSim } from '../simulations/unit4/PressureAngleSim';
import { RollerFollowerSim } from '../simulations/unit4/RollerFollowerSim';
import { SvajDiagramSim } from '../simulations/unit4/SvajDiagramSim';
import { CaseStudy5Transmissions } from '../case-studies/CaseStudy5Transmissions';
import { Unit5Diagram } from '../components/Unit5Diagrams';
import { UNIT5_NUMERICALS } from '../content/unit-05/unit5Numericals';
import { UNIT5_TOPICS } from '../content/unit-05/unit5Topics';
import { UNIT5_QUESTIONS } from '../quizzes/unit5Questions';
import { AutomotiveDifferentialSim } from '../simulations/unit5/AutomotiveDifferentialSim';
import { CompoundGearTrainSim } from '../simulations/unit5/CompoundGearTrainSim';
import { DoubleHookesJointSim } from '../simulations/unit5/DoubleHookesJointSim';
import { HookesJointSim } from '../simulations/unit5/HookesJointSim';
import { InvoluteGearSim } from '../simulations/unit5/InvoluteGearSim';
import { PlanetaryGearTrainSim } from '../simulations/unit5/PlanetaryGearTrainSim';
import { RevertedGearTrainSim } from '../simulations/unit5/RevertedGearTrainSim';
import { SimpleGearTrainSim } from '../simulations/unit5/SimpleGearTrainSim';
import { SpurGearMeshSim } from '../simulations/unit5/SpurGearMeshSim';
import { StudentProgressState } from '../types/kinelab';

interface LecturePageProps {
  progress: StudentProgressState;
  onToggleProgress: (
    field: 'completedTopics' | 'completedSimulations' | 'bookmarks' | 'revisionList',
    id: string
  ) => void;
  onToggleLecture: (lectureNumber: number) => void;
  onSaveQuizScore: (quizId: string, score: number, total: number) => void;
}

export const LecturePage: React.FC<LecturePageProps> = ({
  progress,
  onToggleProgress,
  onToggleLecture,
  onSaveQuizScore,
}) => {
  const { num } = useParams();
  const lecNumber = Math.min(45, Math.max(1, Number(num) || 1));
  const lec = LECTURE_PLAN_45.find((l) => l.number === lecNumber) ?? LECTURE_PLAN_45[0];
  const isCompleted = (progress.completedLectures ?? []).includes(lec.number);

  const topic = useMemo(() => {
    const allTopics = [...UNIT1_TOPICS, ...UNIT2_TOPICS, ...UNIT3_TOPICS, ...UNIT4_TOPICS, ...UNIT5_TOPICS];
    return allTopics.find((t) => t.id === lec.topicId);
  }, [lec.topicId]);

  const unitQuestions = useMemo(() => {
    const pool =
      lec.unitId === 'unit-1'
        ? UNIT1_QUESTIONS
        : lec.unitId === 'unit-2'
          ? UNIT2_QUESTIONS
          : lec.unitId === 'unit-3'
            ? UNIT3_QUESTIONS
            : lec.unitId === 'unit-4'
              ? UNIT4_QUESTIONS
              : UNIT5_QUESTIONS;
    const byLecture = pool.filter((q) => q.lectureNumber === lec.number);
    if (byLecture.length >= 5) return byLecture;
    const offset = ((lec.number - 1) % 9) * 5;
    return pool.slice(offset, offset + 5).length > 0 ? pool.slice(offset, offset + 5) : pool.slice(0, 5);
  }, [lec]);

  const unitNumericals = useMemo(() => {
    const all =
      lec.unitId === 'unit-1'
        ? UNIT1_NUMERICALS
        : lec.unitId === 'unit-2'
          ? UNIT2_NUMERICALS
          : lec.unitId === 'unit-3'
            ? UNIT3_NUMERICALS
            : lec.unitId === 'unit-4'
              ? UNIT4_NUMERICALS
              : UNIT5_NUMERICALS;
    const posInUnit = (lec.number - 1) % 9;
    return all.slice(posInUnit, posInUnit + 2).length > 0 ? all.slice(posInUnit, posInUnit + 2) : all.slice(0, 2);
  }, [lec]);

  const renderDiagram = () => {
    if (!lec.topicId) return null;
    if (lec.unitId === 'unit-1') return <Unit1Diagram topicId={lec.topicId} />;
    if (lec.unitId === 'unit-2') return <Unit2Diagram topicId={lec.topicId} />;
    if (lec.unitId === 'unit-3') return <Unit3Diagram topicId={lec.topicId} />;
    if (lec.unitId === 'unit-4') return <Unit4Diagram topicId={lec.topicId} />;
    if (lec.unitId === 'unit-5') return <Unit5Diagram topicId={lec.topicId} />;
    return null;
  };

  const renderSim = () => {
    const key = lec.simKey;
    if (!key) return null;
    const done = progress.completedSimulations.includes(key);
    const mark = () => onToggleProgress('completedSimulations', key);
    switch (key) {
      case 'u1-dof-calculator':
        return <DofCalculatorSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u1-fourbar-sim':
        return <FourBarSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u1-quick-return':
        return <QuickReturnSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u1-scotch-yoke':
        return <ScotchYokeSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u1-pantograph':
        return <PantographSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u1-toggle-mechanism':
        return <ToggleMechanismSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u1-robotic-arm':
        return <RoboticArmSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u2-vector-loop':
        return <VectorLoopSolverSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u2-fourbar-velocity':
        return <FourBarVelocitySim isCompleted={done} onMarkCompleted={mark} />;
      case 'u2-slider-crank-kin':
        return <SliderCrankKinematicsSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u2-icr-locator':
        return <InstantCentreSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u2-kennedy':
        return <KennedyTheoremSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u2-accel-polygon':
        return <AccelerationPolygonSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u2-coriolis':
        return <CoriolisSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u2-klein-construction':
        return <KleinsConstructionSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u3-fourbar-designer':
        return <FourBarDesignerSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u3-path-generation':
        return <PathGenerationSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u3-two-position':
        return <TwoPositionSynthesisSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u3-three-position':
        return <ThreePositionSynthesisSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u3-freudenstein':
        return <FreudensteinSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u3-chebyshev-spacing':
        return <ChebyshevSpacingSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u3-quick-return-designer':
        return <QuickReturnDesignerSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u3-optimizer':
        return <MechanismOptimizerSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u4-animated-assembly':
        return <AnimatedCamAssemblySim isCompleted={done} onMarkCompleted={mark} />;
      case 'u4-svaj-diagram':
        return <SvajDiagramSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u4-motion-comparison':
        return <MotionLawComparisonSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u4-cam-profile':
        return <CamProfileSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u4-roller-follower':
        return <RollerFollowerSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u4-undercutting':
        return <CamUndercuttingSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u4-pressure-angle':
        return <PressureAngleSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u5-involute-gear':
        return <InvoluteGearSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u5-spur-mesh':
        return <SpurGearMeshSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u5-simple-train':
        return <SimpleGearTrainSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u5-compound-train':
        return <CompoundGearTrainSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u5-reverted-train':
        return <RevertedGearTrainSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u5-planetary-train':
        return <PlanetaryGearTrainSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u5-differential':
        return <AutomotiveDifferentialSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u5-hookes-joint':
        return <HookesJointSim isCompleted={done} onMarkCompleted={mark} />;
      case 'u5-double-hookes':
        return <DoubleHookesJointSim isCompleted={done} onMarkCompleted={mark} />;
      default:
        return null;
    }
  };

  const renderCaseStudy = () => {
    if (lec.caseStudyKey === 'cs-1') return <CaseStudy1Robots />;
    if (lec.caseStudyKey === 'cs-2') return <CaseStudy2MotionCad />;
    if (lec.caseStudyKey === 'cs-3') return <CaseStudy3PickAndPlace />;
    if (lec.caseStudyKey === 'cs-4') return <CaseStudy4BottleFilling />;
    if (lec.caseStudyKey === 'cs-5') return <CaseStudy5Transmissions />;
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2 font-bold">
            <Link to="/lectures" className="inline-flex items-center gap-1 text-brand-600 hover:underline dark:text-brand-400">
              <ArrowLeft className="h-3.5 w-3.5" /> 45-Lecture Index
            </Link>
            <span className="text-slate-400">/</span>
            <Link to={`/${lec.unitId}`} className="text-slate-600 hover:underline dark:text-slate-300">
              Unit {lec.unitNumber}
            </Link>
            <span className="rounded bg-brand-600 px-2 py-0.5 text-white">Lecture {lec.number} of 45</span>
            <span className="rounded bg-slate-200 px-2 py-0.5 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
              {lec.co}
            </span>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            {lec.status === 'active' && (
              <button
                type="button"
                onClick={() => onToggleLecture(lec.number)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold ${
                  isCompleted
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'
                }`}
              >
                {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                {isCompleted ? 'Lecture Completed' : 'Mark Lecture Complete'}
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <Printer className="h-4 w-4" /> Print Notes
            </button>
          </div>
        </div>

        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{lec.title}</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{lec.detailedContent}</p>

        {/* 60-min instructional breakdown */}
        <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium text-slate-600 dark:text-slate-300">
          <span className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">5m Motivation</span>
          <span className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">15m Core Theory</span>
          <span className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">10m Equations</span>
          <span className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">10m Simulation</span>
          <span className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">10m Numericals</span>
          <span className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">5m Quiz</span>
          <span className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800">5m Self-Learning</span>
        </div>
      </header>

      {lec.status === 'scheduled-phase-6' ? (
        <section className="rounded-xl border border-amber-300 bg-amber-50 p-6 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          <div className="mb-2 flex items-center gap-2 font-bold">
            <Clock className="h-5 w-5" />
            Scheduled for Phase 6 — Unit V (Gears, Gear Trains & Universal Joint)
          </div>
          <p className="leading-relaxed">
            In compliance with KineLab validation policy (no placeholder textbook prose or unverified numbers),
            comprehensive reference notes, deterministic involute/epicyclic/Hooke solvers, and validated numericals for{' '}
            <strong>Lecture {lec.number} ({lec.title})</strong> are scheduled for Phase 6 implementation.
          </p>
          <p className="mt-2 text-xs">
            <strong>Planned Scope:</strong> {lec.detailedContent}
          </p>
        </section>
      ) : (
        <>
          {topic && (
            <TopicLayout
              topic={topic}
              isCompleted={progress.completedTopics.includes(topic.id)}
              isBookmarked={progress.bookmarks.includes(topic.id)}
              inRevision={progress.revisionList.includes(topic.id)}
              onToggleComplete={() => onToggleProgress('completedTopics', topic.id)}
              onToggleBookmark={() => onToggleProgress('bookmarks', topic.id)}
              onToggleRevision={() => onToggleProgress('revisionList', topic.id)}
              diagramSlot={renderDiagram()}
              simulationSlot={renderSim()}
            />
          )}

          {lec.isCaseStudyLecture && renderCaseStudy()}

          {unitNumericals.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Lecture {lec.number} Worked Numerical Examples ({unitNumericals.length})
              </h2>
              <SolvedNumericalsSection problems={unitNumericals} />
            </section>
          )}

          {unitQuestions.length > 0 && (
            <UnitQuizRunner
              unitId={`${lec.unitId}-l${lec.number}`}
              unitTitle={`Lecture ${lec.number} Check`}
              questions={unitQuestions}
              defaultMode="learning"
              defaultLimit={5}
              onSaveScore={onSaveQuizScore}
            />
          )}

          {/* Self-Learning & Academic Software Links */}
          <section className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <BookOpen className="h-4 w-4 text-brand-600" /> Self-Learning Assignment (5 min brief)
              </h3>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">{lec.selfLearningTask}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-2 text-sm font-bold text-slate-900 dark:text-white">
                Recommended Academic Software & OER
              </h3>
              <ul className="space-y-1.5 text-xs">
                {lec.externalTools.map((t) => (
                  <li key={t.name}>
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline dark:text-brand-400"
                    >
                      {t.name} <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}

      {/* Previous / Next Lecture Navigation */}
      <nav className="no-print flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-xs font-bold dark:border-slate-800 dark:bg-slate-900">
        {lec.number > 1 ? (
          <Link
            to={`/lecture/${lec.number - 1}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" /> Previous: Lecture {lec.number - 1}
          </Link>
        ) : (
          <span />
        )}
        {lec.number < 45 ? (
          <Link
            to={`/lecture/${lec.number + 1}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-white hover:bg-brand-700"
          >
            Next: Lecture {lec.number + 1} <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <Link
            to="/lectures"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-white hover:bg-emerald-700"
          >
            All 45 Lectures Overview
          </Link>
        )}
      </nav>
    </div>
  );
};
