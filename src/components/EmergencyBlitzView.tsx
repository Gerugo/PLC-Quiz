import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeft, Clock, Flame, Play, RotateCcw, Trophy } from 'lucide-react';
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
  // Fast visual + cabinet hotspot challenges are ideal for 60s blitz mode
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
      <div className="container">
        <section className="summary-card" aria-labelledby="blitz-ready-title">
          <AlertTriangle size={44} color="var(--accent-rose)" style={{ marginInline: 'auto' }} aria-hidden="true" />
          <span className="eyebrow" style={{ marginBlockStart: '0.75rem', color: 'var(--accent-rose)' }}>
            Simulacro de Línea · 60 Segundos
          </span>
          <h1 id="blitz-ready-title">Modo Parada de Emergencia</h1>
          <p className="hero-panel__lead" style={{ marginInline: 'auto' }}>
            Responde al mayor número posible de retos visuales y de cuadro eléctrico antes de que el temporizador llegue
            a cero. Cada racha de 3 aciertos activa multiplicador (<strong>×2</strong> / <strong>×3</strong>) y añade{' '}
            <strong>+4 s</strong>; cada fallo resta <strong>−3 s</strong> y se guarda en tu banco de repaso.
          </p>
          <p className="module-meta" style={{ marginBlockEnd: '1.25rem' }}>
            Récord actual: <strong>{bestScore} pts</strong> · Banco activo: {blitzPool.length} retos visuales
          </p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <button type="button" className="btn btn--emergency" onClick={startBlitz}>
              <Play size={17} aria-hidden="true" />
              Activar Contrarreloj (60s)
            </button>
            <button type="button" className="btn btn--ghost" onClick={onExit}>
              <ArrowLeft size={16} aria-hidden="true" />
              Volver al Mapa
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (phase === 'ended') {
    const isNewRecord = score > 0 && score >= bestScore;
    return (
      <div className="container">
        <section className="summary-card" aria-labelledby="blitz-end-title">
          <Trophy size={44} color="var(--accent-amber)" style={{ marginInline: 'auto' }} aria-hidden="true" />
          <span className="eyebrow" style={{ marginBlockStart: '0.75rem' }}>
            {isNewRecord ? '¡Nuevo Récord de Planta!' : 'Tiempo Agotado · Línea Estabilizada'}
          </span>
          <h1 id="blitz-end-title">Resultado Contrarreloj</h1>
          <p className="summary-score">{score} pts</p>
          <p className="hero-panel__lead" style={{ marginInline: 'auto' }}>
            Aciertos: <strong>{hits}</strong> · Fallos: <strong>{misses}</strong> · Mejor récord histórico:{' '}
            <strong>{Math.max(bestScore, score)} pts</strong>
          </p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <button type="button" className="btn btn--emergency" onClick={startBlitz}>
              <RotateCcw size={16} aria-hidden="true" />
              Nuevo Simulacro
            </button>
            <button type="button" className="btn btn--primary" onClick={onExit}>
              Volver al Mapa
            </button>
          </div>
        </section>
      </div>
    );
  }

  const timePct = Math.round((secondsLeft / BLITZ_SECONDS) * 100);

  return (
    <div className="container stage-shell">
      <div className="stage-topbar">
        <button type="button" className="btn btn--ghost" onClick={onExit}>
          <ArrowLeft size={16} aria-hidden="true" />
          Abortar Simulacro
        </button>

        <div className="stage-metrics">
          <span className="metric-pill metric-pill--timer" aria-live="off">
            <Clock size={15} aria-hidden="true" />
            {secondsLeft}s
          </span>
          <span className="metric-pill metric-pill--streak">
            <Flame size={15} aria-hidden="true" />
            Racha {streak} (×{multiplier})
          </span>
          <span className="metric-pill">{score} pts</span>
        </div>
      </div>

      <div style={{ marginBlockEnd: '1rem' }}>
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Tiempo restante"
          aria-valuenow={timePct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="progress-fill"
            style={{
              inlineSize: `${timePct}%`,
              background: secondsLeft <= 12 ? 'var(--accent-rose)' : undefined,
            }}
          />
        </div>
      </div>

      <QuestionStage
        key={`${currentQuestion.id}-${cursor}`}
        question={currentQuestion}
        onAnswered={handleAnswered}
        onNext={handleNext}
        isLast={false}
        autoAdvanceMs={950}
      />
    </div>
  );
}
