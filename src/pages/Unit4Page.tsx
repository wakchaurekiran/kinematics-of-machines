import React, { useState } from 'react';
import { CaseStudy4BottleFilling } from '../case-studies/CaseStudy4BottleFilling';
import { SolvedNumericalsSection } from '../components/SolvedNumericalsSection';
import { StatusBadge } from '../components/StatusBadge';
import { TopicLayout } from '../components/TopicLayout';
import { Unit4Diagram } from '../components/Unit4Diagrams';
import { UnitQuizRunner } from '../components/UnitQuizRunner';
import { UNIT4_NUMERICALS } from '../content/unit-04/unit4Numericals';
import { UNIT4_TOPICS } from '../content/unit-04/unit4Topics';
import { UNIT4_QUESTIONS } from '../quizzes/unit4Questions';
import { AnimatedCamAssemblySim } from '../simulations/unit4/AnimatedCamAssemblySim';
import { CamProfileSim } from '../simulations/unit4/CamProfileSim';
import { CamUndercuttingSim } from '../simulations/unit4/CamUndercuttingSim';
import { MotionLawComparisonSim } from '../simulations/unit4/MotionLawComparisonSim';
import { PressureAngleSim } from '../simulations/unit4/PressureAngleSim';
import { RollerFollowerSim } from '../simulations/unit4/RollerFollowerSim';
import { SvajDiagramSim } from '../simulations/unit4/SvajDiagramSim';
import { StudentProgressState } from '../types/kinelab';

interface Props {
  progress: StudentProgressState;
  onToggleProgress: (
    field: 'completedTopics' | 'completedSimulations' | 'bookmarks' | 'revisionList',
    id: string
  ) => void;
  onSaveQuizScore: (quizId: string, score: number, total: number) => void;
}

type Unit4Tab = 'lessons' | 'simulations' | 'case-study' | 'numericals' | 'quiz';

export const Unit4Page: React.FC<Props> = ({ progress, onToggleProgress, onSaveQuizScore }) => {
  const [activeTab, setActiveTab] = useState<Unit4Tab>('lessons');
  const [topicIdx, setTopicIdx] = useState<number>(0);

  const activeTopic = UNIT4_TOPICS[topicIdx] ?? UNIT4_TOPICS[0];

  const renderTopicSim = (id: string) => {
    switch (id) {
      case 'u4-t1':
        return (
          <AnimatedCamAssemblySim
            isCompleted={progress.completedSimulations.includes('u4-animated-assembly')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-animated-assembly')}
          />
        );
      case 'u4-t2':
        return (
          <SvajDiagramSim
            isCompleted={progress.completedSimulations.includes('u4-svaj-diagram')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-svaj-diagram')}
          />
        );
      case 'u4-t3':
        return (
          <MotionLawComparisonSim
            isCompleted={progress.completedSimulations.includes('u4-motion-comparison')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-motion-comparison')}
          />
        );
      case 'u4-t4':
        return (
          <CamProfileSim
            isCompleted={progress.completedSimulations.includes('u4-cam-profile')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-cam-profile')}
          />
        );
      case 'u4-t5':
        return (
          <PressureAngleSim
            isCompleted={progress.completedSimulations.includes('u4-pressure-angle')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-pressure-angle')}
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
          <StatusBadge variant="verified" label="Phase 5 Active • Verified" />
          <span className="text-xs font-semibold text-slate-500">
            CO4 • Lectures 28–36 (9 Hours) • BTL 4
          </span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Unit IV: Cams and Follower Mechanisms
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Cam & follower nomenclature, SVAJ motion laws (UV, SHM, UAD, Cycloidal), radial/offset/flat-faced profile
          synthesis, pressure angle limits (φ ≤ 30°), undercutting prevention, and Bottle-Filling Plant automation.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {(
            [
              ['lessons', 'Lessons (L28–L35)'],
              ['simulations', '7 Interactive Simulators'],
              ['case-study', 'Case Study: Bottle-Filling Plant'],
              ['numericals', '10 Solved Numericals'],
              ['quiz', 'Quizzes 4.1–4.5 (55 Qs)'],
            ] as [Unit4Tab, string][]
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
            {UNIT4_TOPICS.map((t, idx) => (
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
            diagramSlot={<Unit4Diagram topicId={activeTopic.id} />}
            simulationSlot={renderTopicSim(activeTopic.id)}
          />
        </div>
      )}

      {activeTab === 'simulations' && (
        <div className="space-y-6">
          <CamProfileSim
            isCompleted={progress.completedSimulations.includes('u4-cam-profile')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-cam-profile')}
          />
          <SvajDiagramSim
            isCompleted={progress.completedSimulations.includes('u4-svaj-diagram')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-svaj-diagram')}
          />
          <AnimatedCamAssemblySim
            isCompleted={progress.completedSimulations.includes('u4-animated-assembly')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-animated-assembly')}
          />
          <PressureAngleSim
            isCompleted={progress.completedSimulations.includes('u4-pressure-angle')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-pressure-angle')}
          />
          <MotionLawComparisonSim
            isCompleted={progress.completedSimulations.includes('u4-motion-comparison')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-motion-comparison')}
          />
          <RollerFollowerSim
            isCompleted={progress.completedSimulations.includes('u4-roller-follower')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-roller-follower')}
          />
          <CamUndercuttingSim
            isCompleted={progress.completedSimulations.includes('u4-undercutting')}
            onMarkCompleted={() => onToggleProgress('completedSimulations', 'u4-undercutting')}
          />
        </div>
      )}

      {activeTab === 'case-study' && <CaseStudy4BottleFilling />}

      {activeTab === 'numericals' && <SolvedNumericalsSection problems={UNIT4_NUMERICALS} />}

      {activeTab === 'quiz' && (
        <UnitQuizRunner
          unitId="unit-4"
          unitTitle="Unit IV"
          questions={UNIT4_QUESTIONS}
          onSaveScore={onSaveQuizScore}
        />
      )}
    </div>
  );
};
