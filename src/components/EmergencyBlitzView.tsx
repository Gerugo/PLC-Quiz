import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Clock, Flame, Play, RotateCcw, Trophy, X } from 'lucide-react';
import { ALL_QUESTIONS } from '../data/curriculum';
import type { Question } from '../types/game';
import { QuestionStage } from './QuestionStage';

interface EmergencyBlitzViewProps {
  bestScore: number;
  onRecordAnswer: (question: Question, isCorrect: boolean, currentStreak: number) => void;
  onFinishBlitz: (score: number) => void;
  onExit: () => void;
}

const BLITZ_SECONDS = 60;

function shuffleQuestions(list: Question[]): Question[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function EmergencyBlitzView({
  bestScore,
  onRecordAnswer,
  onFinishBlitz,
  onExit,
}: EmergencyBlitzViewProps) {
  const blitzPool = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.type === 'visual-quiz' || q.type === 'cabinet-hotspot'),
    []
  );

  const [phase, setPhase] = useState<'ready' | 'running' | 'ended'>('ready');
  const [deck, setDeck] = useState<Question[]>(() => shuffleQuestions(blitzPool));
  const [cursor, setCursor] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(BLITZ_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);

  const startBlitz = () => {
    setDeck(shuffleQuestions(blitzPool));
    setCursor(0);
    setSecondsLeft(BLITZ_SECONDS);
    setScore(0);
    setStreak(0);
    setHits(0);
    setMisses(0);
    setPhase('running');
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setPhase('ended');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'ended') {
      onFinishBlitz(score);
    }
  }, [phase, score, onFinishBlitz]);

  const currentQuestion = deck[cursor % deck.length];
  const multiplier = streak >= 6 ? 3 : streak >= 3 ? 2 : 1;

  const handleAnswered = (isCorrect: boolean) => {
    const nextStreak = isCorrect ? streak + 1 : 0;
    setStreak(nextStreak);
    if (isCorrect) {
      const gained = 100 * (nextStreak >= 6 ? 3 : nextStreak >= 3 ? 2 : 1);
      setScore((s) => s + gained);
      setHits((h) => h + 1);
      if (nextStreak > 0 && nextStreak % 3 === 0) {
        setSecondsLeft((t) => Math.min(BLITZ_SECONDS, t + 4));
      }
    } else {
      setMisses((m) => m + 1);
      setSecondsLeft((t) => Math.max(1, t - 3));
    }
    onRecordAnswer(currentQuestion, isCorrect, nextStreak);
  };

  const handleNext = useCallback(() => {
    setCursor((c) => {
      const next = c + 1;
      if (next % deck.length === 0) {
        setDeck(shuffleQuestions(blitzPool));
      }
      return next;
    });
  }, [blitzPool, deck.length]);

  if (phase === 'ready') {
    return (
      <div className="play-shell">
        <div className="container--narrow">
          <section className="celebration-card" aria-labelledby="blitz-ready-title">
            <AlertTriangle size={48} color="var(--rose)" style={{ marginInline: 'auto', marginBlockEnd: '0.75rem' }} aria-hidden="true" />
            <span className="spotlight-pill" style={{ background: 'var(--rose-soft)', color: 'var(--rose)' }}>
              Contrarreloj · 60 segundos
            </span>
            <h1 id="blitz-ready-title" style={{ margin: '0.25rem 0 0.6rem' }}>
              Parada de Emergencia
            </h1>
            <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.25rem' }}>
              Resuelve tantos retos visuales como puedas antes de llegar a 0. Cada 3 aciertos seguidos activan{' '}
              <strong>×2 / ×3</strong> y suman <strong>+4 s</strong>; cada fallo resta <strong>−3 s</strong>.
            </p>
            <p className="challenge-card__stat" style={{ margin: '0 0 1.5rem' }}>
              Récord actual: {bestScore} pts · {blitzPool.length} retos visuales disponibles
            </p>
            <div className="spotlight-actions" style={{ justifyContent: 'center' }}>
              <button type="button" className="btn-3d btn-3d--rose" onClick={startBlitz}>
                <Play size={17} aria-hidden="true" fill="currentColor" />
                ¡Empezar 60s!
              </button>
              <button type="button" className="btn-3d btn-3d--neutral" onClick={onExit}>
                Volver
              </button>
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (phase === 'ended') {
    const isNewRecord = score > 0 && score >= bestScore;
    return (
      <div className="play-shell">
        <div className="container--narrow">
          <section className="celebration-card" aria-labelledby="blitz-end-title">
            <Trophy size={48} color="var(--amber)" style={{ marginInline: 'auto', marginBlockEnd: '0.75rem' }} aria-hidden="true" />
            <span className="spotlight-pill">
              {isNewRecord ? '¡Nuevo récord!' : 'Tiempo agotado'}
            </span>
            <h1 id="blitz-end-title" style={{ margin: '0.25rem 0 0' }}>
              Resultado Contrarreloj
            </h1>
            <p className="celebration-score">{score} pts</p>
            <p style={{ color: 'var(--text-secondary)', margin: '0 0 1.5rem' }}>
              Aciertos: <strong>{hits}</strong> · Fallos: <strong>{misses}</strong> · Mejor récord:{' '}
              <strong>{Math.max(bestScore, score)} pts</strong>
            </p>
            <div className="spotlight-actions" style={{ justifyContent: 'center' }}>
              <button type="button" className="btn-3d btn-3d--rose" onClick={startBlitz}>
                <RotateCcw size={16} aria-hidden="true" />
                Jugar de nuevo
              </button>
              <button type="button" className="btn-3d btn-3d--neutral" onClick={onExit}>
                Volver a Retos
              </button>
            </div>
          </section>
        </div>
      </div>
    );
  }

  const timePct = Math.round((secondsLeft / BLITZ_SECONDS) * 100);

  return (
    <div className="play-shell">
      <div className="play-topbar">
        <div className="container--narrow play-topbar__inner">
          <button type="button" className="round-icon-btn" onClick={onExit} aria-label="Salir del contrarreloj">
            <X size={20} aria-hidden="true" />
          </button>

          <div className="play-topbar__progress">
            <div
              className="progress-bar progress-bar--wide"
              role="progressbar"
              aria-label="Tiempo restante"
              aria-valuenow={timePct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={`progress-bar__fill ${secondsLeft <= 15 ? 'progress-bar__fill--rose' : 'progress-bar__fill--brand'}`}
                style={{ inlineSize: `${timePct}%` }}
              />
            </div>
          </div>

          <span className="stat-pill stat-pill--streak">
            <Clock size={15} aria-hidden="true" />
            {secondsLeft}s
          </span>

          <span className="stat-pill stat-pill--xp">
            <Flame size={15} aria-hidden="true" />
            ×{multiplier} · {score}
          </span>
        </div>
      </div>

      <div className="container--narrow">
        <QuestionStage
          key={`${currentQuestion.id}-${cursor}`}
          question={currentQuestion}
          onAnswered={handleAnswered}
          onNext={handleNext}
          isLast={false}
          autoAdvanceMs={900}
        />
      </div>
    </div>
  );
}
