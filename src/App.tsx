import React, { useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { CourseOverviewPage } from './pages/CourseOverviewPage';
import { DashboardPage } from './pages/DashboardPage';
import { HomePage } from './pages/HomePage';
import { ReferencesPage } from './pages/ReferencesPage';
import {
  SimulationsPage,
  SoftwareToolsPage,
} from './pages/SecondaryPages';
import { FormulaHandbookPage } from './pages/FormulaHandbookPage';
import { VirtualLabPage } from './pages/VirtualLabPage';
import { MechanismGalleryPage } from './pages/MechanismGalleryPage';
import { RealWorldMechanismsPage } from './pages/RealWorldMechanismsPage';
import { DesignChallengesPage } from './pages/DesignChallengesPage';
import { PracticeProblemsPage } from './pages/PracticeProblemsPage';
import { GatePrepPage } from './pages/GatePrepPage';
import { QuizzesHubPage } from './pages/QuizzesHubPage';
import { SyllabusPage } from './pages/SyllabusPage';
import { StudentProgressState } from './types/kinelab';
import {
  getDefaultProgress,
  loadProgress,
  saveProgress,
  toggleLectureProgress,
  toggleProgressItem,
} from './utils/progressStorage';
import { LecturePlanPage } from './pages/LecturePlanPage';
import { LecturePage } from './pages/LecturePage';
import { CaseStudy1Robots } from './case-studies/CaseStudy1Robots';
import { SolvedNumericalsSection } from './components/SolvedNumericalsSection';
import { UNIT1_NUMERICALS } from './content/unit-01/unit1Numericals';
import { AckermannSteeringSim } from './simulations/unit1/AckermannSteeringSim';
import { DofCalculatorSim } from './simulations/unit1/DofCalculatorSim';
import { EllipticalTrammelSim } from './simulations/unit1/EllipticalTrammelSim';
import { FourBarSim } from './simulations/unit1/FourBarSim';
import { GenevaMechanismSim } from './simulations/unit1/GenevaMechanismSim';
import { GrashofExplorerSim } from './simulations/unit1/GrashofExplorerSim';
import { LinkageSandboxSim } from './simulations/unit1/LinkageSandboxSim';
import { OldhamCouplingSim } from './simulations/unit1/OldhamCouplingSim';
import { PantographSim } from './simulations/unit1/PantographSim';
import { PlanarParallelRobotSim } from './simulations/unit1/PlanarParallelRobotSim';
import { QuickReturnSim } from './simulations/unit1/QuickReturnSim';
import { RoboticArmSim } from './simulations/unit1/RoboticArmSim';
import { ScotchYokeSim } from './simulations/unit1/ScotchYokeSim';
import { SliderCrankSim } from './simulations/unit1/SliderCrankSim';
import { ToggleMechanismSim } from './simulations/unit1/ToggleMechanismSim';
import { TransmissionAngleExplorerSim } from './simulations/unit1/TransmissionAngleExplorerSim';
import { WhitworthQuickReturnSim } from './simulations/unit1/WhitworthQuickReturnSim';
import { Unit1Page } from './pages/Unit1Page';
import { CaseStudy2MotionCad } from './case-studies/CaseStudy2MotionCad';
import { UNIT2_NUMERICALS } from './content/unit-02/unit2Numericals';
import { AccelerationPolygonSim } from './simulations/unit2/AccelerationPolygonSim';
import { CoriolisSim } from './simulations/unit2/CoriolisSim';
import { FourBarVelocitySim } from './simulations/unit2/FourBarVelocitySim';
import { InstantCentreSim } from './simulations/unit2/InstantCentreSim';
import { KennedyTheoremSim } from './simulations/unit2/KennedyTheoremSim';
import { CaseStudy3PickAndPlace } from './case-studies/CaseStudy3PickAndPlace';
import { UNIT3_NUMERICALS } from './content/unit-03/unit3Numericals';
import { ChebyshevSpacingSim } from './simulations/unit3/ChebyshevSpacingSim';
import { FourBarDesignerSim } from './simulations/unit3/FourBarDesignerSim';
import { FreudensteinSim } from './simulations/unit3/FreudensteinSim';
import { MechanismOptimizerSim } from './simulations/unit3/MechanismOptimizerSim';
import { PathGenerationSim } from './simulations/unit3/PathGenerationSim';
import { QuickReturnDesignerSim } from './simulations/unit3/QuickReturnDesignerSim';
import { ThreePositionSynthesisSim } from './simulations/unit3/ThreePositionSynthesisSim';
import { TwoPositionSynthesisSim } from './simulations/unit3/TwoPositionSynthesisSim';
import { Unit3Page } from './pages/Unit3Page';
import { KleinsConstructionSim } from './simulations/unit2/KleinsConstructionSim';
import { SliderCrankKinematicsSim } from './simulations/unit2/SliderCrankKinematicsSim';
import { VectorLoopSolverSim } from './simulations/unit2/VectorLoopSolverSim';
import { Unit2Page } from './pages/Unit2Page';
import { CaseStudy4BottleFilling } from './case-studies/CaseStudy4BottleFilling';
import { UNIT4_NUMERICALS } from './content/unit-04/unit4Numericals';
import { AnimatedCamAssemblySim } from './simulations/unit4/AnimatedCamAssemblySim';
import { CamProfileSim } from './simulations/unit4/CamProfileSim';
import { CamUndercuttingSim } from './simulations/unit4/CamUndercuttingSim';
import { MotionLawComparisonSim } from './simulations/unit4/MotionLawComparisonSim';
import { PressureAngleSim } from './simulations/unit4/PressureAngleSim';
import { RollerFollowerSim } from './simulations/unit4/RollerFollowerSim';
import { SvajDiagramSim } from './simulations/unit4/SvajDiagramSim';
import { Unit4Page } from './pages/Unit4Page';
import { CaseStudy5Transmissions } from './case-studies/CaseStudy5Transmissions';
import { UNIT5_NUMERICALS } from './content/unit-05/unit5Numericals';
import { AutomotiveDifferentialSim } from './simulations/unit5/AutomotiveDifferentialSim';
import { CompoundGearTrainSim } from './simulations/unit5/CompoundGearTrainSim';
import { DoubleHookesJointSim } from './simulations/unit5/DoubleHookesJointSim';
import { HookesJointSim } from './simulations/unit5/HookesJointSim';
import { InvoluteGearSim } from './simulations/unit5/InvoluteGearSim';
import { PlanetaryGearTrainSim } from './simulations/unit5/PlanetaryGearTrainSim';
import { RevertedGearTrainSim } from './simulations/unit5/RevertedGearTrainSim';
import { SimpleGearTrainSim } from './simulations/unit5/SimpleGearTrainSim';
import { SpurGearMeshSim } from './simulations/unit5/SpurGearMeshSim';
import { Unit5Page } from './pages/Unit5Page';

export const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('kinelab_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [progress, setProgress] = useState<StudentProgressState>(() => loadProgress());

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('kinelab_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  const handleToggleProgress = (
    field: 'completedTopics' | 'completedSimulations' | 'completedLabs' | 'bookmarks' | 'revisionList',
    id: string
  ) => {
    setProgress((prev) => toggleProgressItem(prev, field, id));
  };

  const handleToggleLecture = (lectureNumber: number) => {
    setProgress((prev) => toggleLectureProgress(prev, lectureNumber));
  };

  const handleSaveQuizScore = (quizId: string, score: number, total: number) => {
    setProgress((prev) => {
      const updated: StudentProgressState = {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [quizId]: { score, total, date: new Date().toISOString().slice(0, 10) },
        },
        lastActiveDate: new Date().toISOString().slice(0, 10),
      };
      saveProgress(updated);
      return updated;
    });
  };

  return (
    <HashRouter>
      <AppLayout darkMode={darkMode} onToggleDarkMode={() => setDarkMode((d) => !d)}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/course-overview" element={<CourseOverviewPage />} />
          <Route path="/syllabus" element={<SyllabusPage />} />
          <Route
            path="/lectures"
            element={<LecturePlanPage progress={progress} onToggleLecture={handleToggleLecture} />}
          />
          <Route
            path="/lecture/:num"
            element={
              <LecturePage
                progress={progress}
                onToggleProgress={handleToggleProgress}
                onToggleLecture={handleToggleLecture}
                onSaveQuizScore={handleSaveQuizScore}
              />
            }
          />

          <Route
            path="/unit-1"
            element={
              <Unit1Page
                progress={progress}
                onToggleProgress={handleToggleProgress}
                onSaveQuizScore={handleSaveQuizScore}
              />
            }
          />
          <Route
            path="/unit-2"
            element={
              <Unit2Page
                progress={progress}
                onToggleProgress={handleToggleProgress}
                onSaveQuizScore={handleSaveQuizScore}
              />
            }
          />
          <Route
            path="/unit-3"
            element={
              <Unit3Page
                progress={progress}
                onToggleProgress={handleToggleProgress}
                onSaveQuizScore={handleSaveQuizScore}
              />
            }
          />
          <Route
            path="/unit-4"
            element={
              <Unit4Page
                progress={progress}
                onToggleProgress={handleToggleProgress}
                onSaveQuizScore={handleSaveQuizScore}
              />
            }
          />
          <Route
            path="/unit-5"
            element={
              <Unit5Page
                progress={progress}
                onToggleProgress={handleToggleProgress}
                onSaveQuizScore={handleSaveQuizScore}
              />
            }
          />

          <Route
            path="/simulations"
            element={
              <div className="space-y-6">
                <SimulationsPage
                  progress={progress}
                  onToggleSim={(id) => handleToggleProgress('completedSimulations', id)}
                />
                <DofCalculatorSim
                  isCompleted={progress.completedSimulations.includes('u1-dof-calculator')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-dof-calculator')}
                />
                <FourBarSim
                  isCompleted={progress.completedSimulations.includes('u1-fourbar-sim')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-fourbar-sim')}
                />
                <GrashofExplorerSim
                  isCompleted={progress.completedSimulations.includes('u1-grashof-explorer')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-grashof-explorer')}
                />
                <SliderCrankSim
                  isCompleted={progress.completedSimulations.includes('u1-slider-crank')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-slider-crank')}
                />
                <QuickReturnSim
                  isCompleted={progress.completedSimulations.includes('u1-quick-return')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-quick-return')}
                />
                <ScotchYokeSim
                  isCompleted={progress.completedSimulations.includes('u1-scotch-yoke')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-scotch-yoke')}
                />
                <PantographSim
                  isCompleted={progress.completedSimulations.includes('u1-pantograph')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-pantograph')}
                />
                <ToggleMechanismSim
                  isCompleted={progress.completedSimulations.includes('u1-toggle-mechanism')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-toggle-mechanism')}
                />
                <RoboticArmSim
                  isCompleted={progress.completedSimulations.includes('u1-robotic-arm')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-robotic-arm')}
                />
                <WhitworthQuickReturnSim
                  isCompleted={progress.completedSimulations.includes('u1-whitworth')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-whitworth')}
                />
                <EllipticalTrammelSim
                  isCompleted={progress.completedSimulations.includes('u1-elliptical-trammel')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-elliptical-trammel')}
                />
                <OldhamCouplingSim
                  isCompleted={progress.completedSimulations.includes('u1-oldham-coupling')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-oldham-coupling')}
                />
                <GenevaMechanismSim
                  isCompleted={progress.completedSimulations.includes('u1-geneva-mechanism')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-geneva-mechanism')}
                />
                <AckermannSteeringSim
                  isCompleted={progress.completedSimulations.includes('u1-ackermann-steering')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-ackermann-steering')}
                />
                <PlanarParallelRobotSim
                  isCompleted={progress.completedSimulations.includes('u1-planar-parallel-robot')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-planar-parallel-robot')}
                />
                <LinkageSandboxSim
                  isCompleted={progress.completedSimulations.includes('u1-linkage-sandbox')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-linkage-sandbox')}
                />
                <TransmissionAngleExplorerSim
                  isCompleted={progress.completedSimulations.includes('u1-transmission-angle')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u1-transmission-angle')}
                />
                <VectorLoopSolverSim
                  isCompleted={progress.completedSimulations.includes('u2-vector-loop')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u2-vector-loop')}
                />
                <FourBarVelocitySim
                  isCompleted={progress.completedSimulations.includes('u2-fourbar-velocity')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u2-fourbar-velocity')}
                />
                <SliderCrankKinematicsSim
                  isCompleted={progress.completedSimulations.includes('u2-slider-crank-pva')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u2-slider-crank-pva')}
                />
                <InstantCentreSim
                  isCompleted={progress.completedSimulations.includes('u2-icr-locator')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u2-icr-locator')}
                />
                <KennedyTheoremSim
                  isCompleted={progress.completedSimulations.includes('u2-kennedy-theorem')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u2-kennedy-theorem')}
                />
                <AccelerationPolygonSim
                  isCompleted={progress.completedSimulations.includes('u2-accel-polygon')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u2-accel-polygon')}
                />
                <CoriolisSim
                  isCompleted={progress.completedSimulations.includes('u2-coriolis')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u2-coriolis')}
                />
                <KleinsConstructionSim
                  isCompleted={progress.completedSimulations.includes('u2-klein-construction')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u2-klein-construction')}
                />
                <FourBarDesignerSim
                  isCompleted={progress.completedSimulations.includes('u3-fourbar-designer')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u3-fourbar-designer')}
                />
                <PathGenerationSim
                  isCompleted={progress.completedSimulations.includes('u3-path-generation')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u3-path-generation')}
                />
                <TwoPositionSynthesisSim
                  isCompleted={progress.completedSimulations.includes('u3-two-position')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u3-two-position')}
                />
                <ThreePositionSynthesisSim
                  isCompleted={progress.completedSimulations.includes('u3-three-position')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u3-three-position')}
                />
                <FreudensteinSim
                  isCompleted={progress.completedSimulations.includes('u3-freudenstein')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u3-freudenstein')}
                />
                <ChebyshevSpacingSim
                  isCompleted={progress.completedSimulations.includes('u3-chebyshev-spacing')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u3-chebyshev-spacing')}
                />
                <QuickReturnDesignerSim
                  isCompleted={progress.completedSimulations.includes('u3-quickreturn-designer')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u3-quickreturn-designer')}
                />
                <MechanismOptimizerSim
                  isCompleted={progress.completedSimulations.includes('u3-path-optimizer')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u3-path-optimizer')}
                />
                <CamProfileSim
                  isCompleted={progress.completedSimulations.includes('u4-cam-profile')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u4-cam-profile')}
                />
                <SvajDiagramSim
                  isCompleted={progress.completedSimulations.includes('u4-svaj-diagram')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u4-svaj-diagram')}
                />
                <AnimatedCamAssemblySim
                  isCompleted={progress.completedSimulations.includes('u4-animated-assembly')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u4-animated-assembly')}
                />
                <PressureAngleSim
                  isCompleted={progress.completedSimulations.includes('u4-pressure-angle')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u4-pressure-angle')}
                />
                <MotionLawComparisonSim
                  isCompleted={progress.completedSimulations.includes('u4-motion-comparison')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u4-motion-comparison')}
                />
                <RollerFollowerSim
                  isCompleted={progress.completedSimulations.includes('u4-roller-follower')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u4-roller-follower')}
                />
                <CamUndercuttingSim
                  isCompleted={progress.completedSimulations.includes('u4-undercutting')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u4-undercutting')}
                />
                <InvoluteGearSim
                  isCompleted={progress.completedSimulations.includes('u5-involute-gear')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u5-involute-gear')}
                />
                <SpurGearMeshSim
                  isCompleted={progress.completedSimulations.includes('u5-spur-mesh')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u5-spur-mesh')}
                />
                <SimpleGearTrainSim
                  isCompleted={progress.completedSimulations.includes('u5-simple-train')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u5-simple-train')}
                />
                <CompoundGearTrainSim
                  isCompleted={progress.completedSimulations.includes('u5-compound-train')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u5-compound-train')}
                />
                <RevertedGearTrainSim
                  isCompleted={progress.completedSimulations.includes('u5-reverted-train')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u5-reverted-train')}
                />
                <PlanetaryGearTrainSim
                  isCompleted={progress.completedSimulations.includes('u5-planetary-train')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u5-planetary-train')}
                />
                <AutomotiveDifferentialSim
                  isCompleted={progress.completedSimulations.includes('u5-differential')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u5-differential')}
                />
                <HookesJointSim
                  isCompleted={progress.completedSimulations.includes('u5-hookes-joint')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u5-hookes-joint')}
                />
                <DoubleHookesJointSim
                  isCompleted={progress.completedSimulations.includes('u5-double-hookes')}
                  onMarkCompleted={() => handleToggleProgress('completedSimulations', 'u5-double-hookes')}
                />
              </div>
            }
          />
          <Route path="/mechanism-gallery" element={<MechanismGalleryPage />} />
          <Route path="/real-world-mechanisms" element={<RealWorldMechanismsPage />} />
          <Route path="/real-world-mechanisms/:mechanismId" element={<RealWorldMechanismsPage />} />
          <Route
            path="/case-studies"
            element={
              <div className="space-y-6">
                <CaseStudy1Robots />
                <CaseStudy2MotionCad />
                <CaseStudy3PickAndPlace />
                <CaseStudy4BottleFilling />
                <CaseStudy5Transmissions />
              </div>
            }
          />
          <Route
            path="/virtual-lab"
            element={
              <VirtualLabPage
                progress={progress}
                onToggleLab={(id) => handleToggleProgress('completedLabs', id)}
              />
            }
          />

          <Route path="/formula-handbook" element={<FormulaHandbookPage />} />
          <Route
            path="/solved-problems"
            element={
              <div className="space-y-6">
                <SolvedNumericalsSection
                  problems={[
                    ...UNIT1_NUMERICALS,
                    ...UNIT2_NUMERICALS,
                    ...UNIT3_NUMERICALS,
                    ...UNIT4_NUMERICALS,
                    ...UNIT5_NUMERICALS,
                  ]}
                />
              </div>
            }
          />
          <Route path="/practice-problems" element={<PracticeProblemsPage />} />
          <Route
            path="/quizzes"
            element={<QuizzesHubPage progress={progress} onSaveScore={handleSaveQuizScore} />}
          />
          <Route path="/gate-prep" element={<GatePrepPage onSaveScore={handleSaveQuizScore} />} />
          <Route path="/design-challenges" element={<DesignChallengesPage variant="design-challenges" />} />
          <Route path="/mini-projects" element={<DesignChallengesPage variant="mini-projects" />} />

          <Route path="/software-tools" element={<SoftwareToolsPage />} />
          <Route path="/references" element={<ReferencesPage />} />
          <Route
            path="/dashboard"
            element={
              <DashboardPage
                progress={progress}
                onImportProgress={(next) => setProgress(next)}
                onResetProgress={() => {
                  const def = getDefaultProgress();
                  saveProgress(def);
                  setProgress(def);
                }}
                onRemoveBookmark={(id) => handleToggleProgress('bookmarks', id)}
                onRemoveRevision={(id) => handleToggleProgress('revisionList', id)}
              />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </HashRouter>
  );
};
export default App;
