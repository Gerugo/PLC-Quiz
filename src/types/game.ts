export type VisualId =
  // Cuadro Eléctrico
  | 'cuadro-fuerza-control'
  | 'diferencial'
  | 'magnetotermico'
  | 'guardamotor'
  | 'fusible-electronico'
  | 'fuente-24v'
  | 'contactor'
  | 'plc-s7'
  | 'bornas-tierra'
  | 'seta-emergencia'
  | 'switch-industrial'
  | 'termostato-cuadro'
  // Fundamentos (Semana 1)
  | 'piramide-cim'
  | 'lazo-cerrado'
  | 'automatizacion-tipos'
  | 'continuo-discreto'
  | 'ciclo-scan'
  | 'hmi-scada'
  // Sensores (Semana 2)
  | 'sensor-inductivo'
  | 'sensor-capacitivo'
  | 'sensor-fotoelectrico'
  | 'sensor-ultrasonico'
  | 'sensor-magnetico'
  | 'sensor-temperatura'
  | 'sensor-ir'
  | 'sensor-bourdon'
  | 'sensor-encoder'
  | 'sensor-nivel'
  | 'sensor-pnp-npn'
  | 'sensor-vision'
  // Actuadores (Semana 3)
  | 'cilindro-simple'
  | 'cilindro-doble'
  | 'cilindro-hidraulico'
  | 'actuador-lineal'
  | 'motor-servo'
  | 'motor-paso'
  | 'actuador-piezo'
  | 'solenoide'
  | 'memoria-forma';

export type SkillId =
  | 'protecciones-electricas'
  | 'cableado-montaje'
  | 'maniobra-redes-cuadro'
  | 'arquitectura-cim'
  | 'tipos-y-procesos'
  | 'control-y-scan'
  | 'sensores-proximidad'
  | 'sensores-proceso'
  | 'sensores-posicion-vision'
  | 'actuadores-fluidos'
  | 'actuadores-electricos'
  | 'actuadores-especiales';

export interface SkillDefinition {
  id: SkillId;
  moduleId: string;
  label: string;
  shortLabel: string;
}

export type CabinetHotspotId =
  | 'magnetotermico'
  | 'diferencial'
  | 'guardamotor'
  | 'contactor'
  | 'fuente-24v'
  | 'fusible-electronico'
  | 'plc'
  | 'switch'
  | 'termostato'
  | 'bornas-tierra'
  | 'repartidores'
  | 'seta-emergencia';

export interface BaseQuestion {
  id: string;
  moduleId: string;
  skillId: SkillId;
  tag: string;
  prompt: string;
  explanation: string;
  proTip?: string;
  glossaryId?: string;
  difficulty: 'basico' | 'medio' | 'taller';
}

export interface VisualQuizQuestion extends BaseQuestion {
  type: 'visual-quiz';
  visualId: VisualId;
  visualCaption: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface CabinetHotspotQuestion extends BaseQuestion {
  type: 'cabinet-hotspot';
  targetId: CabinetHotspotId;
  hintZone?: 'fuerza' | 'control' | 'seguridad';
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchPairsQuestion extends BaseQuestion {
  type: 'match-pairs';
  visualId?: VisualId;
  leftHeading: string;
  rightHeading: string;
  pairs: MatchPair[];
}

export interface SequenceStep {
  id: string;
  label: string;
  detail: string;
}

export interface SequenceOrderQuestion extends BaseQuestion {
  type: 'sequence-order';
  visualId?: VisualId;
  directionHint: string;
  /** Correct order from index 0 to N-1 */
  steps: SequenceStep[];
}

export type Question =
  | VisualQuizQuestion
  | CabinetHotspotQuestion
  | MatchPairsQuestion
  | SequenceOrderQuestion;

export interface ModuleDefinition {
  id: string;
  zoneId: string;
  code: string;
  weekLabel: string;
  title: string;
  subtitle: string;
  status: 'available' | 'coming-soon';
  estimatedMinutes: number;
  sessionSize: number;
  visualId: VisualId;
  syllabusTopics: string[];
  questions: Question[];
}

export interface ZoneDefinition {
  id: string;
  number: number;
  title: string;
  period: string;
  description: string;
  accent: 'cyan' | 'emerald' | 'amber' | 'violet' | 'rose';
}

export interface GlossaryEntry {
  id: string;
  name: string;
  category: 'Cuadro Eléctrico' | 'Fundamentos' | 'Sensores' | 'Actuadores';
  moduleId: string;
  visualId: VisualId;
  shortSummary: string;
  physicalPrinciple: string;
  typicalUse: string;
  workshopTip: string;
  keywords: string[];
}

export interface ModuleResult {
  bestScorePct: number;
  stars: 0 | 1 | 2 | 3;
  completions: number;
  lastPlayedIso: string;
}

export interface QuestionStat {
  attempts: number;
  correct: number;
  wrong: number;
  consecutiveCorrect: number;
  lastSeenAt: number;
  lastCorrect: boolean;
}

export interface UserProgress {
  schemaVersion: 2;
  xp: number;
  bestStreak: number;
  totalAnswered: number;
  totalCorrect: number;
  moduleResults: Record<string, ModuleResult>;
  questionStats: Record<string, QuestionStat>;
  recentQuestionIds: string[];
  wrongQuestionIds: string[];
  unlockedGlossaryIds: string[];
  emergencyBestScore: number;
  freeMode: boolean;
  soundEnabled: boolean;
  theme: 'dark' | 'light';
}

export interface SkillMastery {
  skill: SkillDefinition;
  attempts: number;
  correct: number;
  masteryPct: number; // 0-100, or -1 if unassessed
  status: 'new' | 'weak' | 'developing' | 'mastered';
}

export interface AdaptiveDeckResult {
  questions: Question[];
  freshCount: number;
  reinforceCount: number;
  reviewCount: number;
  targetedSkills: string[];
}

export type AppView =
  | { name: 'dashboard' }
  | { name: 'challenges' }
  | { name: 'progress' }
  | { name: 'play-module'; moduleId: string; sessionNonce: number }
  | { name: 'play-adaptive'; sessionNonce: number }
  | { name: 'play-review'; sessionNonce: number }
  | { name: 'play-emergency' }
  | { name: 'encyclopedia' };
