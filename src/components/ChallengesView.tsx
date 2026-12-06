import { AlertTriangle, BrainCircuit, Play, RotateCcw } from 'lucide-react';
import { ALL_QUESTIONS } from '../data/curriculum';
import { SKILLS } from '../data/skills';
import type { AppView, UserProgress } from '../types/game';
import { computeSkillMastery } from '../utils/adaptiveEngine';

interface ChallengesViewProps {
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
}

export function ChallengesView({ progress, onNavigate }: ChallengesViewProps) {
  const weakSkills = computeSkillMastery(ALL_QUESTIONS, progress).filter(
    (s) => s.status === 'weak'
  );

  return (
    <div className="container">
      <div className="page-intro">
        <h1>Modos de Entrenamiento</h1>
        <p>Pon a prueba tus reflejos, repasa fallos acumulados o deja que el motor adaptativo elija por ti.</p>
      </div>

      <div className="challenge-grid">
        <article className="challenge-card">
          <div className="challenge-card__icon challenge-card__icon--violet" aria-hidden="true">
            <BrainCircuit size={28} />
          </div>
          <h2>Plan IA · Educación Inteligente</h2>
          <p>
            Genera una tanda personalizada de 10 retos atacando tus subtemas más débiles con preguntas nuevas para
            consolidar lo que más te cuesta.
          </p>
          <span className="challenge-card__stat">
            {weakSkills.length > 0
              ? `Enfoque actual: ${weakSkills.map((w) => w.skill.shortLabel).slice(0, 2).join(', ')}`
              : `Analiza las ${SKILLS.length} competencias técnicas en vivo`}
          </span>
          <button
            type="button"
            className="btn-3d btn-3d--violet"
            onClick={() => onNavigate({ name: 'play-adaptive', sessionNonce: Date.now() })}
          >
            <Play size={17} aria-hidden="true" fill="currentColor" />
            Iniciar Plan IA
          </button>
        </article>

        <article className="challenge-card">
          <div className="challenge-card__icon challenge-card__icon--rose" aria-hidden="true">
            <AlertTriangle size={28} />
          </div>
          <h2>Parada de Emergencia (60s)</h2>
          <p>
            Contrarreloj rápido de identificación visual y hotspots. Acumula rachas para activar multiplicadores ×2 / ×3
            y sumar +4 segundos extra.
          </p>
          <span className="challenge-card__stat">
            Mejor récord: {progress.emergencyBestScore} puntos
          </span>
          <button
            type="button"
            className="btn-3d btn-3d--rose"
            onClick={() => onNavigate({ name: 'play-emergency' })}
          >
            <Play size={17} aria-hidden="true" fill="currentColor" />
            Jugar Contrarreloj
          </button>
        </article>

        <article className="challenge-card">
          <div className="challenge-card__icon challenge-card__icon--amber" aria-hidden="true">
            <RotateCcw size={28} />
          </div>
          <h2>Repaso de Fallos</h2>
          <p>
            Cada error que cometes se guarda aquí automáticamente. Cuando logres acertarlo en este modo, desaparecerá de
            tu lista de pendientes.
          </p>
          <span className="challenge-card__stat">
            {progress.wrongQuestionIds.length === 0
              ? '¡Sin fallos pendientes ahora mismo!'
              : `${progress.wrongQuestionIds.length} retos esperando repaso`}
          </span>
          <button
            type="button"
            className="btn-3d btn-3d--primary"
            onClick={() => onNavigate({ name: 'play-review', sessionNonce: Date.now() })}
          >
            <RotateCcw size={17} aria-hidden="true" />
            Repasar Fallos ({progress.wrongQuestionIds.length})
          </button>
        </article>
      </div>
    </div>
  );
}
