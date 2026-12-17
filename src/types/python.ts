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

export interface DigitalTwinSnapshot {
  tank: {
    nivel: number | null;
    temperatura: number | null;
    voltios: number | null;
    corriente_ma: number | null;
    accion: string | null;
    estado: string | null;
    alarma: boolean | null;
  };
  conveyor: {
    arrancar: boolean | null;
    boton_marcha: boolean | null;
    puerta_cerrada: boolean | null;
    seta_pulsada: boolean | null;
    oee_pct: number | null;
    alertas: number | null;
  };
  modbus: {
    regs: Record<string, number>;
    coils: Record<string, boolean>;
  };
  mqtt: Array<{ topic: string; payload: string; qos: number }>;
  opcua: Record<string, string>;
  robot: {
    x: number;
    y: number;
    z: number;
    pinza_cerrada: boolean;
    lleva_pieza: boolean;
    pieza_pos: [number, number];
    destino_pos: [number, number];
    trayectoria: Array<{ x: number; y: number; z: number; pinza: boolean }>;
    handshake: {
      pieza_lista: boolean;
      robot_ocupado: boolean;
      ciclo_fin: boolean;
    };
  };
  vision: Array<{ id: string; x: number; y: number; area: number; ok: boolean }>;
}

export type TwinVisualMode = 'tank' | 'conveyor' | 'modbus' | 'robot' | 'vision';

export interface PythonRunResult {
  stdout: string;
  stderr: string;
  error: PythonErrorInfo | null;
  tests: PythonTestResult[];
  allPassed: boolean;
  timedOut?: boolean;
  twin?: DigitalTwinSnapshot;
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
  /** Optional side-by-side ST/SCL IEC 61131-3 comparison snippet */
  plcCodeExample?: {
    title: string;
    code: string;
  };
  /** Real factory/PLC connection explaining WHY this matters in industrial automation */
  plcConnection: string;
  /** Optional live Digital Twin visualization wired to this lesson's code */
  twinMode?: TwinVisualMode;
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
  phase: 1 | 2;
  levelLabel: string;
  title: string;
  subtitle: string;
  status: 'available' | 'coming-soon';
  accent: 'green' | 'brand' | 'violet' | 'amber';
  topics: string[];
  lessons: PythonLesson[];
}
