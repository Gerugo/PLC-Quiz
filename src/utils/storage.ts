import type { UserProgress } from '../types/game';

const STORAGE_KEY = 'autoquiz-industrial:progress:v1';

export const DEFAULT_PROGRESS: UserProgress = {
  schemaVersion: 1,
  xp: 0,
  bestStreak: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  moduleResults: {},
  wrongQuestionIds: [],
  unlockedGlossaryIds: ['plc-s7', 'cuadro-fuerza-control', 'piramide-cim'],
  emergencyBestScore: 0,
  freeMode: true,
  soundEnabled: true,
  theme: 'dark',
};

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    if (parsed.schemaVersion !== 1) return DEFAULT_PROGRESS;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      moduleResults: parsed.moduleResults ?? {},
      wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
      unlockedGlossaryIds: Array.isArray(parsed.unlockedGlossaryIds)
        ? parsed.unlockedGlossaryIds
        : DEFAULT_PROGRESS.unlockedGlossaryIds,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

export function resetProgress(): UserProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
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
  { title: 'Aprendiz de Taller', code: 'LVL-01', minXp: 0, nextXp: 250 },
  { title: 'Técnico de Cuadros', code: 'LVL-02', minXp: 250, nextXp: 650 },
  { title: 'Especialista en Sensórica', code: 'LVL-03', minXp: 650, nextXp: 1200 },
  { title: 'Programador PLC', code: 'LVL-04', minXp: 1200, nextXp: 2000 },
  { title: 'Integrador de Celdas', code: 'LVL-05', minXp: 2000, nextXp: 3200 },
  { title: 'Ingeniero Planta 4.0', code: 'LVL-06', minXp: 3200, nextXp: null },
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
