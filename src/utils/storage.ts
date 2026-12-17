import type { UserProgress } from '../types/game';

const STORAGE_KEY_V3 = 'autoquiz-industrial:progress:v3';
const STORAGE_KEY_V2 = 'autoquiz-industrial:progress:v2';
const STORAGE_KEY_V1 = 'autoquiz-industrial:progress:v1';

export const DEFAULT_PROGRESS: UserProgress = {
  schemaVersion: 2,
  xp: 0,
  bestStreak: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  moduleResults: {},
  questionStats: {},
  recentQuestionIds: [],
  wrongQuestionIds: [],
  unlockedGlossaryIds: ['plc-s7', 'cuadro-fuerza-control', 'piramide-cim'],
  completedPythonLessonIds: [],
  emergencyBestScore: 0,
  freeMode: true,
  soundEnabled: true,
  theme: 'light',
};

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const rawV3 = window.localStorage.getItem(STORAGE_KEY_V3);
    if (rawV3) {
      const parsed = JSON.parse(rawV3) as Partial<UserProgress>;
      return {
        ...DEFAULT_PROGRESS,
        ...parsed,
        moduleResults: parsed.moduleResults ?? {},
        questionStats: parsed.questionStats ?? {},
        recentQuestionIds: Array.isArray(parsed.recentQuestionIds) ? parsed.recentQuestionIds : [],
        wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
        unlockedGlossaryIds: Array.isArray(parsed.unlockedGlossaryIds)
          ? parsed.unlockedGlossaryIds
          : DEFAULT_PROGRESS.unlockedGlossaryIds,
        completedPythonLessonIds: Array.isArray(parsed.completedPythonLessonIds)
          ? parsed.completedPythonLessonIds
          : [],
      };
    }

    // Preserve all learning progress when upgrading from v2 to v3, adopting the fresh light UI default
    const rawV2 = window.localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<UserProgress>;
      return {
        ...DEFAULT_PROGRESS,
        ...parsed,
        theme: 'light',
        moduleResults: parsed.moduleResults ?? {},
        questionStats: parsed.questionStats ?? {},
        recentQuestionIds: Array.isArray(parsed.recentQuestionIds) ? parsed.recentQuestionIds : [],
        wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
        unlockedGlossaryIds: Array.isArray(parsed.unlockedGlossaryIds)
          ? parsed.unlockedGlossaryIds
          : DEFAULT_PROGRESS.unlockedGlossaryIds,
        completedPythonLessonIds: [],
      };
    }

    const rawV1 = window.localStorage.getItem(STORAGE_KEY_V1);
    if (rawV1) {
      const old = JSON.parse(rawV1) as Record<string, unknown>;
      return {
        ...DEFAULT_PROGRESS,
        xp: typeof old.xp === 'number' ? old.xp : 0,
        bestStreak: typeof old.bestStreak === 'number' ? old.bestStreak : 0,
        totalAnswered: typeof old.totalAnswered === 'number' ? old.totalAnswered : 0,
        totalCorrect: typeof old.totalCorrect === 'number' ? old.totalCorrect : 0,
        moduleResults: (old.moduleResults as UserProgress['moduleResults']) ?? {},
        wrongQuestionIds: Array.isArray(old.wrongQuestionIds) ? (old.wrongQuestionIds as string[]) : [],
        unlockedGlossaryIds: Array.isArray(old.unlockedGlossaryIds)
          ? (old.unlockedGlossaryIds as string[])
          : DEFAULT_PROGRESS.unlockedGlossaryIds,
        emergencyBestScore: typeof old.emergencyBestScore === 'number' ? old.emergencyBestScore : 0,
        freeMode: typeof old.freeMode === 'boolean' ? old.freeMode : true,
        soundEnabled: typeof old.soundEnabled === 'boolean' ? old.soundEnabled : true,
      };
    }

    return DEFAULT_PROGRESS;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY_V3, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

export function resetProgress(): UserProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY_V3);
      window.localStorage.removeItem(STORAGE_KEY_V2);
      window.localStorage.removeItem(STORAGE_KEY_V1);
    } catch {
      // Ignore
    }
  }
  return { ...DEFAULT_PROGRESS };
}

export interface OperatorRank {
  title: string;
  code: string;
  minXp: number;
  nextXp: number | null;
}

const RANKS: OperatorRank[] = [
  { title: 'Aprendiz de Taller', code: 'Nivel 1', minXp: 0, nextXp: 250 },
  { title: 'Técnico de Cuadros', code: 'Nivel 2', minXp: 250, nextXp: 700 },
  { title: 'Especialista en Sensórica', code: 'Nivel 3', minXp: 700, nextXp: 1350 },
  { title: 'Programador PLC', code: 'Nivel 4', minXp: 1350, nextXp: 2200 },
  { title: 'Integrador de Celdas', code: 'Nivel 5', minXp: 2200, nextXp: 3400 },
  { title: 'Ingeniero Planta 4.0', code: 'Nivel 6', minXp: 3400, nextXp: null },
];

export function getOperatorRank(xp: number): OperatorRank {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (xp >= rank.minXp) {
      current = rank;
    }
  }
  return current;
}
