import React, { useState } from 'react';
import { CaseStudy3PickAndPlace } from '../case-studies/CaseStudy3PickAndPlace';
import { SolvedNumericalsSection } from '../components/SolvedNumericalsSection';
import { StatusBadge } from '../components/StatusBadge';
import { TopicLayout } from '../components/TopicLayout';
import { Unit3Diagram } from '../components/Unit3Diagrams';
import { UnitQuizRunner } from '../components/UnitQuizRunner';
import { UNIT3_NUMERICALS } from '../content/unit-03/unit3Numericals';
import { UNIT3_TOPICS } from '../content/unit-03/unit3Topics';
import { UNIT3_QUESTIONS } from '../quizzes/unit3Questions';
import { ChebyshevSpacingSim } from '../simulations/unit3/ChebyshevSpacingSim';
import { FourBarDesignerSim } from '../simulations/unit3/FourBarDesignerSim';
import { FreudensteinSim } from '../simulations/unit3/FreudensteinSim';
import { MechanismOptimizerSim } from '../simulations/unit3/MechanismOptimizerSim';
import { PathGenerationSim } from '../simulations/unit3/PathGenerationSim';
import { QuickReturnDesignerSim } from '../simulations/unit3/QuickReturnDesignerSim';
import { ThreePositionSynthesisSim } from '../simulations/unit3/ThreePositionSynthesisSim';
import { TwoPositionSynthesisSim } from '../simulations/unit3/TwoPositionSynthesisSim';
import { StudentProgressState } from '../types/kinelab';

interface Props {
  progress: StudentProgressState;
  onToggleProgress: (
    field: 'completedTopics' | 'completedSimulations' | 'bookmarks' | 'revisionList',
    id: string
  ) => void;
  onSaveQuizScore: (quizId: string, score: number, total: number) => void;
}

type Unit3Tab = 'lessons' | 'simulations' | 'case-study' | 'numericals' | 'quiz';

export const Unit3Page: React.FC<Props> = ({ progress, onToggleProgress, onSaveQuizScore }) => {
  const [activeTab, setActiveTab] = useState<Unit3Tab>('lessons');
  const [topicIdx, setTopicIdx] = useState<number>(0);

  const activeTopic = UNIT3_TOPICS[topicIdx] ?? UNIT3_TOPICS[0];

  const renderTopicSim = (id: string) => {
    switch (id) {
      case 'u3-t1':
        return (
          <FourBarDesignerSim
            isCompleted={progress.completedSimulations.includes('u3-fourbar-designer')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-fourbar-designer')}
          />
        );
      case 'u3-t2':
        return (
          <TwoPositionSynthesisSim
            isCompleted={progress.completedSimulations.includes('u3-two-position')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-two-position')}
          />
        );
      case 'u3-t3':
        return (
          <ThreePositionSynthesisSim
            isCompleted={progress.completedSimulations.includes('u3-three-position')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-three-position')}
          />
        );
      case 'u3-t4':
        return (
          <FreudensteinSim
            isCompleted={progress.completedSimulations.includes('u3-freudenstein')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-freudenstein')}
          />
        );
      case 'u3-t5':
        return (
          <ChebyshevSpacingSim
            isCompleted={progress.completedSimulations.includes('u3-chebyshev-spacing')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-chebyshev-spacing')}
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
            CO3 • BTL 4 • 9 Theory Hours • Phase 4 Complete
          </span>
          <StatusBadge variant="active" label="Unit III Verified & Complete" />
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
          Unit III: Kinematic Synthesis of Mechanisms
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          5 full 18-part lessons, 8 synthesis simulators (Freudenstein, Chebyshev, 2/3-position, path optimization), Case
          Study 3 (Open-tool Pick-and-Place), 10 solved numericals, and 52 BTL 3–5 quiz questions.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
          {[
            { id: 'lessons' as const, label: 'Lessons (5 Topics × 18 Parts)' },
            { id: 'simulations' as const, label: 'All 8 Synthesis Simulators' },
            { id: 'case-study' as const, label: 'Case Study 3: Open-Tool Synthesis' },
            { id: 'numericals' as const, label: '10 Solved Numericals' },
            { id: 'quiz' as const, label: '52-Question Unit III Quiz' },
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
            {UNIT3_TOPICS.map((t, idx) => (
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
                <div className="text-[11px] font-bold text-brand-600">Topic 3.{idx + 1}</div>
                <div className="mt-0.5 line-clamp-2">{t.title.replace(/^3\.\d+\s*/, '')}</div>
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
            diagramSlot={<Unit3Diagram topicId={activeTopic.id} />}
            simulationSlot={renderTopicSim(activeTopic.id)}
          />
        </div>
      )}

      {activeTab === 'simulations' && (
        <div className="space-y-6">
          <FourBarDesignerSim
            isCompleted={progress.completedSimulations.includes('u3-fourbar-designer')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-fourbar-designer')}
          />
          <PathGenerationSim
            isCompleted={progress.completedSimulations.includes('u3-path-generation')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-path-generation')}
          />
          <TwoPositionSynthesisSim
            isCompleted={progress.completedSimulations.includes('u3-two-position')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-two-position')}
          />
          <ThreePositionSynthesisSim
            isCompleted={progress.completedSimulations.includes('u3-three-position')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-three-position')}
          />
          <FreudensteinSim
            isCompleted={progress.completedSimulations.includes('u3-freudenstein')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-freudenstein')}
          />
          <ChebyshevSpacingSim
            isCompleted={progress.completedSimulations.includes('u3-chebyshev-spacing')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-chebyshev-spacing')}
          />
          <QuickReturnDesignerSim
            isCompleted={progress.completedSimulations.includes('u3-quickreturn-designer')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-quickreturn-designer')}
          />
          <MechanismOptimizerSim
            isCompleted={progress.completedSimulations.includes('u3-path-optimizer')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u3-path-optimizer')}
          />
        </div>
      )}

      {activeTab === 'case-study' && <CaseStudy3PickAndPlace />}
      {activeTab === 'numericals' && <SolvedNumericalsSection problems={UNIT3_NUMERICALS} />}
      {activeTab === 'quiz' && (
        <UnitQuizRunner
          unitId="unit-3"
          unitTitle="Unit III: Kinematic Synthesis of Mechanisms"
          questions={UNIT3_QUESTIONS}
          onSaveScore={onSaveQuizScore}
        />
      )}
    </div>
  );
};
