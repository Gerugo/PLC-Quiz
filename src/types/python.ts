export interface PythonErrorInfo {
  type: string;
  line: number | null;
  raw: string;
  friendly: string;
}

export interface PythonTestResult {
  label: string;
  passed: boolean;
  detail?: string;
}

export interface PythonRunResult {
  stdout: string;
  stderr: string;
  error: PythonErrorInfo | null;
  tests: PythonTestResult[];
  allPassed: boolean;
  timedOut?: boolean;
}

export type PythonEngineStatus = 'idle' | 'loading' | 'ready' | 'running' | 'error';

export interface PythonLessonQuiz {
  prompt: string;
  codeSnippet?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface PythonLesson {
  id: string;
  moduleId: string;
  code: string;
  title: string;
  durationMinutes: number;
  summary: string;
  /** Short, beginner-friendly paragraphs explaining the concept from scratch */
  conceptParagraphs: string[];
  /** Key takeaways / rules of thumb */
  keyRules: string[];
  /** Commented example code that the user can inspect or copy */
  exampleTitle: string;
  exampleCode: string;
  /** Real factory/PLC connection explaining WHY this matters in industrial automation */
  plcConnection: string;
  /** Quick 1-question comprehension check before or alongside coding */
  quickQuiz: PythonLessonQuiz;
  /** Hands-on coding challenge */
  challengeTitle: string;
  challengeGoal: string;
  challengeSteps: string[];
  starterCode: string;
  hints: string[];
  solutionCode: string;
  /** Python snippet executed in the worker using check(label, passed, detail) and run_with_vars(...) */
  testCode: string;
  xpReward: number;
}

export interface PythonModule {
  id: string;
  code: string;
  levelLabel: string;
  title: string;
  subtitle: string;
  status: 'available' | 'coming-soon';
  accent: 'green' | 'brand' | 'violet' | 'amber';
  topics: string[];
  lessons: PythonLesson[];
}
