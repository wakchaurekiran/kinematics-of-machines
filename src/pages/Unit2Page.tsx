import React, { useState } from 'react';
import { CaseStudy2MotionCad } from '../case-studies/CaseStudy2MotionCad';
import { SolvedNumericalsSection } from '../components/SolvedNumericalsSection';
import { StatusBadge } from '../components/StatusBadge';
import { TopicLayout } from '../components/TopicLayout';
import { Unit2Diagram } from '../components/Unit2Diagrams';
import { UnitQuizRunner } from '../components/UnitQuizRunner';
import { UNIT2_NUMERICALS } from '../content/unit-02/unit2Numericals';
import { UNIT2_TOPICS } from '../content/unit-02/unit2Topics';
import { UNIT2_QUESTIONS } from '../quizzes/unit2Questions';
import { AccelerationPolygonSim } from '../simulations/unit2/AccelerationPolygonSim';
import { CoriolisSim } from '../simulations/unit2/CoriolisSim';
import { FourBarVelocitySim } from '../simulations/unit2/FourBarVelocitySim';
import { InstantCentreSim } from '../simulations/unit2/InstantCentreSim';
import { KennedyTheoremSim } from '../simulations/unit2/KennedyTheoremSim';
import { KleinsConstructionSim } from '../simulations/unit2/KleinsConstructionSim';
import { SliderCrankKinematicsSim } from '../simulations/unit2/SliderCrankKinematicsSim';
import { VectorLoopSolverSim } from '../simulations/unit2/VectorLoopSolverSim';
import { StudentProgressState } from '../types/kinelab';

interface Props {
  progress: StudentProgressState;
  onToggleProgress: (
    field: 'completedTopics' | 'completedSimulations' | 'bookmarks' | 'revisionList',
    id: string
  ) => void;
  onSaveQuizScore: (quizId: string, score: number, total: number) => void;
}

type Unit2Tab = 'lessons' | 'simulations' | 'case-study' | 'numericals' | 'quiz';

export const Unit2Page: React.FC<Props> = ({ progress, onToggleProgress, onSaveQuizScore }) => {
  const [activeTab, setActiveTab] = useState<Unit2Tab>('lessons');
  const [topicIdx, setTopicIdx] = useState<number>(0);

  const activeTopic = UNIT2_TOPICS[topicIdx] ?? UNIT2_TOPICS[0];

  const renderTopicSim = (id: string) => {
    switch (id) {
      case 'u2-t1':
        return (
          <VectorLoopSolverSim
            isCompleted={progress.completedSimulations.includes('u2-vector-loop')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-vector-loop')}
          />
        );
      case 'u2-t2':
        return (
          <FourBarVelocitySim
            isCompleted={progress.completedSimulations.includes('u2-fourbar-velocity')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-fourbar-velocity')}
          />
        );
      case 'u2-t3':
        return (
          <InstantCentreSim
            isCompleted={progress.completedSimulations.includes('u2-icr-locator')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-icr-locator')}
          />
        );
      case 'u2-t4':
        return (
          <KleinsConstructionSim
            isCompleted={progress.completedSimulations.includes('u2-klein-construction')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-klein-construction')}
          />
        );
      case 'u2-t5':
        return (
          <CoriolisSim
            isCompleted={progress.completedSimulations.includes('u2-coriolis')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-coriolis')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
            CO2 • BTL 4 • 9 Theory Hours • Phase 3 Complete
          </span>
          <StatusBadge variant="active" label="Unit II Verified & Complete" />
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
          Unit II: Position, Velocity and Acceleration Analysis
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          5 full 18-part lessons, 8 validated simulators (polygons, ICR/Kennedy, Coriolis, Klein), Case Study 2
          (SOLIDWORKS Motion / GeoGebra comparison), 10 solved numericals, and 52 BTL 3–5 quiz questions.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
          {[
            { id: 'lessons' as const, label: 'Lessons (5 Topics × 18 Parts)' },
            { id: 'simulations' as const, label: 'All 8 Interactive Simulations' },
            { id: 'case-study' as const, label: 'Case Study 2: SOLIDWORKS / GeoGebra' },
            { id: 'numericals' as const, label: '10 Solved Numericals' },
            { id: 'quiz' as const, label: '52-Question Unit II Quiz' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3.5 py-2 font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'lessons' && (
        <div className="space-y-5">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {UNIT2_TOPICS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopicIdx(idx)}
                className={`rounded-xl border p-3 text-left text-xs transition ${
                  idx === topicIdx
                    ? 'border-brand-500 bg-brand-50 font-bold text-brand-900 dark:bg-brand-950/60 dark:text-brand-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <div className="text-[11px] font-bold text-brand-600">Topic 2.{idx + 1}</div>
                <div className="mt-0.5 line-clamp-2">{t.title.replace(/^2\.\d+\s*/, '')}</div>
              </button>
            ))}
          </div>

          <TopicLayout
            topic={activeTopic}
            isCompleted={progress.completedTopics.includes(activeTopic.id)}
            isBookmarked={progress.bookmarks.includes(activeTopic.id)}
            inRevision={progress.revisionList.includes(activeTopic.id)}
            onToggleComplete={() => onToggleProgress('completedTopics', activeTopic.id)}
            onToggleBookmark={() => onToggleProgress('bookmarks', activeTopic.id)}
            onToggleRevision={() => onToggleProgress('revisionList', activeTopic.id)}
            diagramSlot={<Unit2Diagram topicId={activeTopic.id} />}
            simulationSlot={renderTopicSim(activeTopic.id)}
          />
        </div>
      )}

      {activeTab === 'simulations' && (
        <div className="space-y-6">
          <VectorLoopSolverSim
            isCompleted={progress.completedSimulations.includes('u2-vector-loop')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-vector-loop')}
          />
          <FourBarVelocitySim
            isCompleted={progress.completedSimulations.includes('u2-fourbar-velocity')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-fourbar-velocity')}
          />
          <SliderCrankKinematicsSim
            isCompleted={progress.completedSimulations.includes('u2-slider-crank-pva')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-slider-crank-pva')}
          />
          <InstantCentreSim
            isCompleted={progress.completedSimulations.includes('u2-icr-locator')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-icr-locator')}
          />
          <KennedyTheoremSim
            isCompleted={progress.completedSimulations.includes('u2-kennedy-theorem')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-kennedy-theorem')}
          />
          <AccelerationPolygonSim
            isCompleted={progress.completedSimulations.includes('u2-accel-polygon')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-accel-polygon')}
          />
          <CoriolisSim
            isCompleted={progress.completedSimulations.includes('u2-coriolis')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-coriolis')}
          />
          <KleinsConstructionSim
            isCompleted={progress.completedSimulations.includes('u2-klein-construction')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u2-klein-construction')}
          />
        </div>
      )}

      {activeTab === 'case-study' && <CaseStudy2MotionCad />}
      {activeTab === 'numericals' && <SolvedNumericalsSection problems={UNIT2_NUMERICALS} />}
      {activeTab === 'quiz' && (
        <UnitQuizRunner
          unitId="unit-2"
          unitTitle="Unit II: Position, Velocity & Acceleration"
          questions={UNIT2_QUESTIONS}
          onSaveScore={onSaveQuizScore}
        />
      )}
    </div>
  );
};
