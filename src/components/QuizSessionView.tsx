import { useState } from 'react';
import { ArrowLeft, BrainCircuit, Flame, Shuffle, Star, Trophy } from 'lucide-react';
import type { AdaptiveDeckResult, Question } from '../types/game';
import { QuestionStage } from './QuestionStage';

interface QuizSessionViewProps {
  title: string;
  subtitle: string;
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
  subtitle,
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
      <div className="container">
        <div className="summary-card">
          <Trophy size={42} color="var(--accent-emerald)" style={{ marginInline: 'auto' }} aria-hidden="true" />
          <h1>¡Banco de fallos limpio!</h1>
          <p className="hero-panel__lead" style={{ marginInline: 'auto' }}>
            No tienes ninguna pregunta pendiente de repaso. Cada vez que falles un reto en cualquier módulo o en el
            contrarreloj, aparecerá aquí automáticamente para reforzarlo.
          </p>
          <button type="button" className="btn btn--primary" onClick={onExit}>
            Volver al Mapa de Planta
          </button>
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
      <div className="container">
        <section className="summary-card" aria-labelledby="summary-heading">
          <div className="summary-stars" aria-label={`${stars} de 3 estrellas`}>
            {[1, 2, 3].map((n) => (
              <Star key={n} size={36} fill={stars >= n ? 'currentColor' : 'none'} aria-hidden="true" />
            ))}
          </div>
          <span className="eyebrow">Informe de Turno · {title}</span>
          <h1 id="summary-heading">
            {pct >= 90
              ? '¡Dominio de Planta!'
              : pct >= 70
                ? '¡Buen diagnóstico técnico!'
                : pct >= 50
                  ? 'Tanda superada · Motor adaptativo actualizado'
                  : 'Puntos débiles detectados para tu próxima tanda'}
          </h1>
          <p className="summary-score">{pct}%</p>
          <p className="hero-panel__lead" style={{ marginInline: 'auto' }}>
            Has acertado <strong>{correctCount}</strong> de <strong>{questions.length}</strong> retos · Mejor racha:{' '}
            <strong>{bestSessionStreak}</strong>. Tu perfil de competencias ya se ha actualizado para personalizar la
            siguiente tanda.
          </p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            {onPlayNewSet && (
              <button type="button" className="btn btn--primary" onClick={onPlayNewSet}>
                <Shuffle size={16} aria-hidden="true" />
                Siguiente tanda (10 retos distintos)
              </button>
            )}
            <button type="button" className="btn btn--secondary" onClick={onExit}>
              Volver al Mapa
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="container stage-shell">
      <div className="stage-topbar">
        <div>
          <button type="button" className="btn btn--ghost" onClick={onExit}>
            <ArrowLeft size={16} aria-hidden="true" />
            Mapa de Planta
          </button>
        </div>

        <div className="stage-metrics">
          <span className="metric-pill">
            Reto {index + 1} / {questions.length}
          </span>
          <span className="metric-pill metric-pill--streak">
            <Flame size={15} aria-hidden="true" />
            Racha {streak}
          </span>
        </div>
      </div>

      <div style={{ marginBlockEnd: '1rem' }}>
        <h1 style={{ margin: '0 0 0.25rem', fontSize: '1.25rem' }}>{title}</h1>
        <p className="module-meta" style={{ margin: '0 0 0.55rem' }}>
          {subtitle}
        </p>

        {adaptiveMeta && (
          <div className="adaptive-banner">
            <BrainCircuit size={15} aria-hidden="true" />
            <span>
              <strong>Selección Inteligente:</strong> {adaptiveMeta.freshCount} nuevas ·{' '}
              {adaptiveMeta.reinforceCount} refuerzo adaptativo
              {adaptiveMeta.targetedSkills.length > 0
                ? ` (${adaptiveMeta.targetedSkills.slice(0, 3).join(', ')})`
                : ''}
              {adaptiveMeta.reviewCount > 0 ? ` · ${adaptiveMeta.reviewCount} consolidación` : ''}
            </span>
          </div>
        )}

        <div
          className="progress-track"
          role="progressbar"
          aria-label="Progreso de la tanda"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="progress-fill" style={{ inlineSize: `${progressPct}%` }} />
        </div>
      </div>

      <QuestionStage
        key={currentQuestion.id}
        question={currentQuestion}
        onAnswered={handleAnswered}
        onNext={handleNext}
        isLast={index + 1 >= questions.length}
        onOpenGlossary={onOpenGlossary}
      />
    </div>
  );
}
