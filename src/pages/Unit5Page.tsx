import React, { useState } from 'react';
import { CaseStudy5Transmissions } from '../case-studies/CaseStudy5Transmissions';
import { SolvedNumericalsSection } from '../components/SolvedNumericalsSection';
import { StatusBadge } from '../components/StatusBadge';
import { TopicLayout } from '../components/TopicLayout';
import { Unit5Diagram } from '../components/Unit5Diagrams';
import { UnitQuizRunner } from '../components/UnitQuizRunner';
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

interface Props {
  progress: StudentProgressState;
  onToggleProgress: (
    field: 'completedTopics' | 'completedSimulations' | 'bookmarks' | 'revisionList',
    id: string
  ) => void;
  onSaveQuizScore: (quizId: string, score: number, total: number) => void;
}

type Unit5Tab = 'lessons' | 'simulations' | 'case-study' | 'numericals' | 'quiz';

export const Unit5Page: React.FC<Props> = ({ progress, onToggleProgress, onSaveQuizScore }) => {
  const [activeTab, setActiveTab] = useState<Unit5Tab>('lessons');
  const [topicIdx, setTopicIdx] = useState<number>(0);

  const activeTopic = UNIT5_TOPICS[topicIdx] ?? UNIT5_TOPICS[0];

  const renderTopicSim = (id: string) => {
    switch (id) {
      case 'u5-t1':
      case 'u5-t2':
        return (
          <InvoluteGearSim
            isCompleted={progress.completedSimulations.includes('u5-involute-gear')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-involute-gear')}
          />
        );
      case 'u5-t3':
        return (
          <SpurGearMeshSim
            isCompleted={progress.completedSimulations.includes('u5-spur-mesh')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-spur-mesh')}
          />
        );
      case 'u5-t4':
        return (
          <PlanetaryGearTrainSim
            isCompleted={progress.completedSimulations.includes('u5-planetary-train')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-planetary-train')}
          />
        );
      case 'u5-t5':
        return (
          <DoubleHookesJointSim
            isCompleted={progress.completedSimulations.includes('u5-double-hookes')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-double-hookes')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <StatusBadge variant="verified" label="Phase 6 Active • Verified" />
          <span className="text-xs font-semibold text-slate-500">
            CO5 • Lectures 37–45 (9 Hours) • BTL 4
          </span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Unit V: Gears, Gear Trains and Universal Joint
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Gear geometry & law of gearing, involute generation, contact ratio & interference, simple/compound/reverted
          & epicyclic planetary trains, automotive bevel differential, Single & Double Hooke’s joint, and Vehicle
          Transmission systems.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {(
            [
              ['lessons', 'Lessons (L37–L44)'],
              ['simulations', '9 Interactive Simulators'],
              ['case-study', 'Case Study: Vehicle Transmissions'],
              ['numericals', '10 Solved Numericals'],
              ['quiz', 'Quizzes 5.1–5.5 (55 Qs)'],
            ] as [Unit5Tab, string][]
          ).map(([tab, label]) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-3.5 py-2 font-bold transition ${
                activeTab === tab
                  ? 'bg-brand-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'lessons' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {UNIT5_TOPICS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopicIdx(idx)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold ${
                  topicIdx === idx
                    ? 'border-brand-500 bg-brand-50 text-brand-800 dark:bg-brand-950/60 dark:text-brand-200'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                Topic {idx + 1}: {t.title}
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
            diagramSlot={<Unit5Diagram topicId={activeTopic.id} />}
            simulationSlot={renderTopicSim(activeTopic.id)}
          />
        </div>
      )}

      {activeTab === 'simulations' && (
        <div className="space-y-6">
          <InvoluteGearSim
            isCompleted={progress.completedSimulations.includes('u5-involute-gear')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-involute-gear')}
          />
          <SpurGearMeshSim
            isCompleted={progress.completedSimulations.includes('u5-spur-mesh')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-spur-mesh')}
          />
          <SimpleGearTrainSim
            isCompleted={progress.completedSimulations.includes('u5-simple-train')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-simple-train')}
          />
          <CompoundGearTrainSim
            isCompleted={progress.completedSimulations.includes('u5-compound-train')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-compound-train')}
          />
          <RevertedGearTrainSim
            isCompleted={progress.completedSimulations.includes('u5-reverted-train')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-reverted-train')}
          />
          <PlanetaryGearTrainSim
            isCompleted={progress.completedSimulations.includes('u5-planetary-train')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-planetary-train')}
          />
          <AutomotiveDifferentialSim
            isCompleted={progress.completedSimulations.includes('u5-differential')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-differential')}
          />
          <HookesJointSim
            isCompleted={progress.completedSimulations.includes('u5-hookes-joint')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-hookes-joint')}
          />
          <DoubleHookesJointSim
            isCompleted={progress.completedSimulations.includes('u5-double-hookes')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u5-double-hookes')}
          />
        </div>
      )}

      {activeTab === 'case-study' && <CaseStudy5Transmissions />}

      {activeTab === 'numericals' && <SolvedNumericalsSection problems={UNIT5_NUMERICALS} />}

      {activeTab === 'quiz' && (
        <UnitQuizRunner
          unitId="unit-5"
          unitTitle="Unit V"
          questions={UNIT5_QUESTIONS}
          onSaveScore={onSaveQuizScore}
        />
      )}
    </div>
  );
};
