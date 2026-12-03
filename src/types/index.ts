export type Difficulty = 'Basic' | 'Intermediate' | 'Advanced';
export type SyllabusScope = 'HSC' | 'Alim' | 'Common' | 'Extra';
export type ProgramCategory = 'Basic' | 'Conditional' | 'Loop' | 'Advanced' | 'Extra';

export interface CodeAnnotation {
  element: string;
  purpose: string;
  whyUsed: string;
  commonMistake: string;
}

export interface DryRunStep {
  step: number | string;
  variableValues?: string;
  condition?: string;
  output?: string;
  note: string;
}

export interface FlowchartStep {
  id: string;
  type: 'start' | 'stop' | 'input' | 'output' | 'process' | 'decision' | 'connector';
  label: string;
  sublabel?: string;
  branchYes?: string;
  branchNo?: string;
}

export interface ProgramItem {
  id: number;
  num: number;
  titleBn: string;
  titleEn: string;
  category: ProgramCategory;
  difficulty: Difficulty;
  syllabus: SyllabusScope;
  boardQuestion: string;
  conceptTested: string;
  inputDesc: string;
  outputDesc: string;
  cCode: string;
  lineByLineExplanation: {
    line: number;
    code: string;
    explanationBn: string;
    tag?: 'include' | 'main' | 'declaration' | 'input' | 'condition' | 'loop' | 'output' | 'return';
  }[];
  codeAnnotations: CodeAnnotation[];
  sampleInput: string;
  expectedOutput: string;
  dryRunTable: DryRunStep[];
  algorithm: string[];
  flowchartSteps: FlowchartStep[];
  commonMistakes: string[];
  challengingVariation: string;
  memoryTrick: string;
  frequentlyAskedBoards?: string[];
}

export interface AlgorithmItem {
  id: string;
  titleBn: string;
  category: string;
  difficulty: Difficulty;
  problemStatement: string;
  inputAndOutput: string;
  steps: string[];
  explanationBn: string;
  sampleInputOutput: string;
  commonMistakes: string[];
  challengingVariation: string;
  memoryTrick: string;
}

export interface OutputPredictionItem {
  id: string;
  titleBn: string;
  category: string;
  code: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
  correctOutput: string;
  dryRunSteps: {
    step: string;
    variables?: string;
    evaluation?: string;
    output?: string;
    note: string;
  }[];
  distractorExplanations: {
    option: string;
    whyWrong: string;
  }[];
  keyConcept: string;
}

export interface SmartTrickItem {
  id: string;
  titleBn: string;
  patternType: string;
  triggerCondition: string;
  instantApproach: string;
  codeSnippet: string;
  mnemonicBn: string;
  decisionTree: string[];
  examCaution: string;
}

export interface QuestionItem {
  id: string;
  titleBn: string;
  type: 'CQ' | 'MCQ' | 'Short' | 'Debugging' | 'Algorithm' | 'Flowchart';
  boardReference?: string;
  syllabus: SyllabusScope;
  difficulty: Difficulty;
  marks?: number;
  stem?: string; // উদ্দীপক
  subQuestions?: {
    part: 'ক' | 'খ' | 'গ' | 'ঘ';
    marks: number;
    question: string;
    solution: string;
  }[];
  questionText?: string;
  options?: string[];
  correctAnswer?: string | number;
  solution: string;
  solvingStrategy: string;
  commonTraps: string;
  similarPractice?: string;
  practiceSimilar?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'true_false' | 'output' | 'find_error';
  questionBn: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanationBn: string;
  topic: string;
}

export interface AchievementBadge {
  id: string;
  titleBn: string;
  titleEn: string;
  category: 'coding' | 'quiz' | 'logic' | 'visual' | 'explorer';
  icon: string;
  descriptionBn: string;
  requirementBn: string;
  xp: number;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  target: number;
}

export interface UserProgress {
  completedProgramIds: number[];
  bookmarkedProgramIds: number[];
  bookmarkedQuestionIds: string[];
  completedModuleIds: string[];
  unlockedBadgeIds: string[];
  unlockedBadgeTimestamps: Record<string, number>;
  activityCounts: {
    aiQueriesCount: number;
    flowchartBuiltCount: number;
    pdfExportCount: number;
    outputPredictionsCorrect: number;
  };
  quizHistory: {
    id: string;
    timestamp: number;
    mode: 'practice' | 'exam';
    score: number;
    total: number;
    percentage: number;
    topicSummary?: string;
  }[];
  notes: Record<string, string>;
  flowchartDrafts: Record<string, any>;
}
