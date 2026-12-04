import { useState } from 'react';
import { BrainCircuit, Flame, Shuffle, Star, Trophy, X } from 'lucide-react';
import type { AdaptiveDeckResult, Question } from '../types/game';
import { QuestionStage } from './QuestionStage';

interface QuizSessionViewProps {
  title: string;
  questions: Question[];
  adaptiveMeta?: Omit<AdaptiveDeckResult, 'questions'>;
  onRecordAnswer: (question: Question, isCorrect: boolean, currentStreak: number) => void;
  onCompleteSession: (scorePct: number, stars: 0 | 1 | 2 | 3) => void;
  onPlayNewSet?: () => void;
  onExit: () => void;
  onOpenGlossary: (glossaryId: string) => void;
}

export function QuizSessionView({
  title,
  questions,
  adaptiveMeta,
  onRecordAnswer,
  onCompleteSession,
  onPlayNewSet,
  onExit,
  onOpenGlossary,
}: QuizSessionViewProps) {
  const [index, setIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestSessionStreak, setBestSessionStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  if (questions.length === 0) {
    return (
      <div className="play-shell">
        <div className="container--narrow">
          <div className="celebration-card">
            <Trophy size={48} color="var(--green)" style={{ marginInline: 'auto', marginBlockEnd: '0.75rem' }} aria-hidden="true" />
            <h1 style={{ margin: '0 0 0.5rem' }}>¡Cero fallos pendientes!</h1>
            <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.4rem' }}>
              Has limpiado por completo tu lista de repaso. Cada vez que falles una pregunta en cualquier módulo,
              aparecerá aquí para reforzarla.
            </p>
            <button type="button" className="btn-3d btn-3d--primary" onClick={onExit}>
              Volver a la Ruta
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[index];
  const progressPct = Math.round(((index + (finished ? 1 : 0)) / questions.length) * 100);

  const handleAnswered = (isCorrect: boolean) => {
    const nextStreak = isCorrect ? streak + 1 : 0;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setBestSessionStreak((b) => Math.max(b, nextStreak));
    }
    setStreak(nextStreak);
    onRecordAnswer(currentQuestion, isCorrect, nextStreak);
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      const pct = Math.round((correctCount / questions.length) * 100);
      const stars: 0 | 1 | 2 | 3 = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
      setFinished(true);
      onCompleteSession(pct, stars);
    } else {
      setIndex((i) => i + 1);
    }
  };

  if (finished) {
    const pct = Math.round((correctCount / questions.length) * 100);
    const stars: 0 | 1 | 2 | 3 = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    return (
      <div className="play-shell">
        <div className="container--narrow">
          <section className="celebration-card" aria-labelledby="summary-heading">
            <div className="celebration-stars" aria-label={`${stars} de 3 estrellas`}>
              {[1, 2, 3].map((n) => (
                <Star key={n} size={40} fill={stars >= n ? 'currentColor' : 'none'} aria-hidden="true" />
              ))}
            </div>
            <span className="spotlight-pill">{title}</span>
            <h1 id="summary-heading" style={{ margin: '0.25rem 0 0' }}>
              {pct >= 90
                ? '¡Nivel dominado!'
                : pct >= 70
                  ? '¡Muy buen trabajo!'
                  : pct >= 50
                    ? 'Tanda completada'
                    : '¡Buen calentamiento!'}
            </h1>
            <p className="celebration-score">{pct}%</p>
            <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.5rem' }}>
              Aciertos: <strong>{correctCount}/{questions.length}</strong> · Mejor racha: <strong>{bestSessionStreak}</strong>.
              Tu mapa de competencias ya se ha actualizado.
            </p>
            <div className="spotlight-actions" style={{ justifyContent: 'center' }}>
              {onPlayNewSet && (
                <button type="button" className="btn-3d btn-3d--green" onClick={onPlayNewSet}>
                  <Shuffle size={17} aria-hidden="true" />
                  Siguiente tanda (10 retos nuevos)
                </button>
              )}
              <button type="button" className="btn-3d btn-3d--neutral" onClick={onExit}>
                Volver a la Ruta
              </button>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="play-shell">
      <div className="play-topbar">
        <div className="container--narrow play-topbar__inner">
          <button
            type="button"
            className="round-icon-btn"
            onClick={onExit}
            aria-label="Salir de la sesión y volver a la ruta"
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div className="play-topbar__progress">
            <div
              className="progress-bar progress-bar--wide"
              role="progressbar"
              aria-label={`Progreso de ${title}`}
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="progress-bar__fill" style={{ inlineSize: `${Math.max(progressPct, 4)}%` }} />
            </div>
          </div>

          <span className="play-counter">
            {index + 1}/{questions.length}
          </span>

          <span className="stat-pill stat-pill--streak" aria-label={`Racha actual: ${streak}`}>
            <Flame size={15} aria-hidden="true" />
            {streak}
          </span>
        </div>
      </div>

      <div className="container--narrow">
        {adaptiveMeta && index === 0 && (
          <div className="adaptive-chip">
            <BrainCircuit size={15} aria-hidden="true" />
            <span>
              Tanda inteligente: {adaptiveMeta.freshCount} nuevas · {adaptiveMeta.reinforceCount} de refuerzo
              {adaptiveMeta.targetedSkills.length > 0
                ? ` (${adaptiveMeta.targetedSkills.slice(0, 2).join(', ')})`
                : ''}
            </span>
          </div>
        )}

        <QuestionStage
          key={currentQuestion.id}
          question={currentQuestion}
          onAnswered={handleAnswered}
          onNext={handleNext}
          isLast={index + 1 >= questions.length}
          onOpenGlossary={onOpenGlossary}
        />
      </div>
    </div>
  );
}
