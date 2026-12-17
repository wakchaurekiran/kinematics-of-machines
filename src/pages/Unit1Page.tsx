import React, { useState } from 'react';
import { CaseStudy1Robots } from '../case-studies/CaseStudy1Robots';
import { SolvedNumericalsSection } from '../components/SolvedNumericalsSection';
import { StatusBadge } from '../components/StatusBadge';
import { TopicLayout } from '../components/TopicLayout';
import { Unit1Diagram } from '../components/Unit1Diagrams';
import { UnitQuizRunner } from '../components/UnitQuizRunner';
import { UNIT1_NUMERICALS } from '../content/unit-01/unit1Numericals';
import { UNIT1_TOPICS } from '../content/unit-01/unit1Topics';
import { UNIT1_QUESTIONS } from '../quizzes/unit1Questions';
import { DofCalculatorSim } from '../simulations/unit1/DofCalculatorSim';
import { FourBarSim } from '../simulations/unit1/FourBarSim';
import { GrashofExplorerSim } from '../simulations/unit1/GrashofExplorerSim';
import { PantographSim } from '../simulations/unit1/PantographSim';
import { QuickReturnSim } from '../simulations/unit1/QuickReturnSim';
import { RoboticArmSim } from '../simulations/unit1/RoboticArmSim';
import { ScotchYokeSim } from '../simulations/unit1/ScotchYokeSim';
import { SliderCrankSim } from '../simulations/unit1/SliderCrankSim';
import { ToggleMechanismSim } from '../simulations/unit1/ToggleMechanismSim';
import { StudentProgressState } from '../types/kinelab';

interface Props {
  progress: StudentProgressState;
  onToggleProgress: (
    field: 'completedTopics' | 'completedSimulations' | 'bookmarks' | 'revisionList',
    id: string
  ) => void;
  onSaveQuizScore: (quizId: string, score: number, total: number) => void;
}

type Unit1Tab = 'lessons' | 'simulations' | 'case-study' | 'numericals' | 'quiz';

export const Unit1Page: React.FC<Props> = ({ progress, onToggleProgress, onSaveQuizScore }) => {
  const [activeTab, setActiveTab] = useState<Unit1Tab>('lessons');
  const [topicIdx, setTopicIdx] = useState<number>(0);

  const activeTopic = UNIT1_TOPICS[topicIdx] ?? UNIT1_TOPICS[0];

  const renderTopicSim = (id: string) => {
    switch (id) {
      case 'u1-t1':
      case 'u1-t2':
        return (
          <DofCalculatorSim
            isCompleted={progress.completedSimulations.includes('u1-dof-calculator')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-dof-calculator')}
          />
        );
      case 'u1-t3':
        return (
          <FourBarSim
            isCompleted={progress.completedSimulations.includes('u1-fourbar-sim')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-fourbar-sim')}
          />
        );
      case 'u1-t4':
        return (
          <QuickReturnSim
            isCompleted={progress.completedSimulations.includes('u1-quick-return')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-quick-return')}
          />
        );
      case 'u1-t5':
        return (
          <ToggleMechanismSim
            isCompleted={progress.completedSimulations.includes('u1-toggle-mechanism')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-toggle-mechanism')}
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
            CO1 • BTL 3 • 9 Theory Hours • Phase 2 Complete
          </span>
          <StatusBadge variant="active" label="Unit I Verified & Complete" />
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
          Unit I: Mechanisms, Mobility and Kinematic Inversions
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          5 full 18-part lessons, 9 validated simulations, Robot DOF Case Study 1, 10 solved numericals, and 52 BTL 3–5
          assessment questions.
        </p>

        {/* Unit Section Tabs */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
          {[
            { id: 'lessons' as const, label: 'Lessons (5 Topics × 18 Parts)' },
            { id: 'simulations' as const, label: 'All 9 Interactive Simulations' },
            { id: 'case-study' as const, label: 'Case Study 1: Industrial Robots' },
            { id: 'numericals' as const, label: '10 Solved Numericals' },
            { id: 'quiz' as const, label: '52-Question Unit I Quiz' },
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
          {/* Topic Switcher */}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {UNIT1_TOPICS.map((t, idx) => (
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
                <div className="text-[11px] font-bold text-brand-600">Topic 1.{idx + 1}</div>
                <div className="mt-0.5 line-clamp-2">{t.title.replace(/^1\.\d+\s*/, '')}</div>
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
            diagramSlot={<Unit1Diagram topicId={activeTopic.id} />}
            simulationSlot={renderTopicSim(activeTopic.id)}
          />
        </div>
      )}

      {activeTab === 'simulations' && (
        <div className="space-y-6">
          <DofCalculatorSim
            isCompleted={progress.completedSimulations.includes('u1-dof-calculator')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-dof-calculator')}
          />
          <FourBarSim
            isCompleted={progress.completedSimulations.includes('u1-fourbar-sim')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-fourbar-sim')}
          />
          <GrashofExplorerSim
            isCompleted={progress.completedSimulations.includes('u1-grashof-explorer')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-grashof-explorer')}
          />
          <SliderCrankSim
            isCompleted={progress.completedSimulations.includes('u1-slider-crank')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-slider-crank')}
          />
          <QuickReturnSim
            isCompleted={progress.completedSimulations.includes('u1-quick-return')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-quick-return')}
          />
          <ScotchYokeSim
            isCompleted={progress.completedSimulations.includes('u1-scotch-yoke')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-scotch-yoke')}
          />
          <PantographSim
            isCompleted={progress.completedSimulations.includes('u1-pantograph')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-pantograph')}
          />
          <ToggleMechanismSim
            isCompleted={progress.completedSimulations.includes('u1-toggle-mechanism')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-toggle-mechanism')}
          />
          <RoboticArmSim
            isCompleted={progress.completedSimulations.includes('u1-robotic-arm')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u1-robotic-arm')}
          />
        </div>
      )}

      {activeTab === 'case-study' && <CaseStudy1Robots />}
      {activeTab === 'numericals' && <SolvedNumericalsSection problems={UNIT1_NUMERICALS} />}
      {activeTab === 'quiz' && (
        <UnitQuizRunner
          unitId="unit-1"
          unitTitle="Unit I: Mechanisms, Mobility & Inversions"
          questions={UNIT1_QUESTIONS}
          onSaveScore={onSaveQuizScore}
        />
      )}
    </div>
  );
};
