export type UnitId = 'unit-1' | 'unit-2' | 'unit-3' | 'unit-4' | 'unit-5';

export type NavCategory =
  | 'Core'
  | 'Learning Units'
  | 'Laboratories & Gallery'
  | 'Practice & Assessment'
  | 'Resources & Progress';

export interface NavItem {
  id: string;
  title: string;
  shortTitle?: string;
  path: string;
  category: NavCategory;
  phaseStatus: 'active' | 'unit-phase' | 'cross-phase';
  description: string;
}

export interface TextbookCitation {
  id: string;
  author: string;
  bookTitle: string;
  edition: string;
  chapter: string;
  section?: string;
  printedPages: string;
  pdfPages?: string;
  status: 'verified' | 'pending-faculty-review';
}

export interface SyllabusTopicEntry {
  id: string;
  unitId: UnitId;
  unitLabel: string;
  topic: string;
  subtopics: string[];
  co: 'CO1' | 'CO2' | 'CO3' | 'CO4' | 'CO5';
  btl: string;
  citations: TextbookCitation[];
  simulationName: string;
  industrialApplication: string;
  labMapping: string;
}

export interface StandardTopicContent {
  id: string;
  unitId: UnitId;
  title: string;
  co: string;
  btl: string;
  hours: number;
  A_learningObjectives: string[];
  B_prerequisites: string[];
  C_realWorldMotivation: string;
  D_fundamentalTheory: string;
  E_definitions: { term: string; symbol?: string; definition: string }[];
  F_diagramNote: string;
  G_equations: { label: string; latex: string; units?: string }[];
  H_derivationSteps: string[];
  I_simulationNote: string;
  J_applications: string[];
  K_workedExamplesNote: string;
  L_misconceptions: { myth: string; correction: string }[];
  M_practiceProblems: string[];
  N_conceptualQuestions: string[];
  O_quizNote: string;
  P_summary: string;
  Q_formulaSheet: { name: string; latex: string; applicability: string }[];
  R_references: TextbookCitation[];
}

export interface StudentProgressState {
  version: number;
  completedTopics: string[];
  completedLectures?: number[];
  completedSimulations: string[];
  completedLabs: string[];
  bookmarks: string[];
  revisionList: string[];
  quizScores: Record<string, { score: number; total: number; date: string }>;
  streakDays: number;
  lastActiveDate: string;
}
