import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import type {
  CabinetHotspotId,
  MatchPairsQuestion,
  Question,
  SequenceOrderQuestion,
  VisualQuizQuestion,
} from '../types/game';
import { ComponentVisual } from './visuals/ComponentVisual';
import { InteractiveCabinetSvg } from './visuals/InteractiveCabinetSvg';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleGuaranteedDifferent<T extends { id: string }>(items: T[]): T[] {
  if (items.length <= 1) return [...items];
  let attempt = shuffleArray(items);
  let tries = 0;
  while (attempt.every((el, idx) => el.id === items[idx].id) && tries < 6) {
    attempt = shuffleArray(items);
    tries++;
  }
  if (attempt.every((el, idx) => el.id === items[idx].id)) {
    [attempt[0], attempt[1]] = [attempt[1], attempt[0]];
  }
  return attempt;
}

interface QuestionStageProps {
  question: Question;
  onAnswered: (isCorrect: boolean) => void;
  onNext: () => void;
  isLast: boolean;
  onOpenGlossary?: (glossaryId: string) => void;
  autoAdvanceMs?: number;
}

export function QuestionStage({
  question,
  onAnswered,
  onNext,
  isLast,
  onOpenGlossary,
  autoAdvanceMs,
}: QuestionStageProps) {
  const [locked, setLocked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const shuffledOptions = useMemo(() => {
    if (question.type !== 'visual-quiz') return [];
    const indexed = question.options.map((text, originalIdx) => ({ text, originalIdx }));
    return shuffleArray(indexed);
  }, [question]);

  const [selectedVisualIdx, setSelectedVisualIdx] = useState<number | null>(null);
  const [selectedHotspot, setSelectedHotspot] = useState<CabinetHotspotId | null>(null);

  const shuffledRightPairs = useMemo(() => {
    if (question.type !== 'match-pairs') return [];
    return shuffleArray(question.pairs);
  }, [question]);
  const [activeLeftId, setActiveLeftId] = useState<string | null>(null);
  const [pairMap, setPairMap] = useState<Record<string, string>>({});

  const [orderedSteps, setOrderedSteps] = useState(() =>
    question.type === 'sequence-order' ? shuffleGuaranteedDifferent(question.steps) : []
  );

  const finalize = (correct: boolean) => {
    if (locked) return;
    setLocked(true);
    setIsCorrect(correct);
    onAnswered(correct);
  };

  useEffect(() => {
    if (!locked || !autoAdvanceMs) return;
    const t = window.setTimeout(() => onNext(), autoAdvanceMs);
    return () => window.clearTimeout(t);
  }, [locked, autoAdvanceMs, onNext]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (locked && e.key === 'Enter' && !autoAdvanceMs) {
        e.preventDefault();
        onNext();
        return;
      }
      if (!locked && question.type === 'visual-quiz') {
        const idx = ['1', '2', '3', '4'].indexOf(e.key);
        if (idx !== -1 && shuffledOptions[idx]) {
          e.preventDefault();
          const chosen = shuffledOptions[idx];
          setSelectedVisualIdx(chosen.originalIdx);
          finalize(chosen.originalIdx === question.correctIndex);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const handleSelectVisualOption = (q: VisualQuizQuestion, originalIdx: number) => {
    if (locked) return;
    setSelectedVisualIdx(originalIdx);
    finalize(originalIdx === q.correctIndex);
  };

  const handleSelectHotspot = (targetId: CabinetHotspotId, pickedId: CabinetHotspotId) => {
    if (locked) return;
    setSelectedHotspot(pickedId);
    finalize(pickedId === targetId);
  };

  const handlePairRight = (rightPairId: string) => {
    if (locked || !activeLeftId) return;
    setPairMap((prev) => {
      const next = { ...prev };
      for (const [k, v] of Object.entries(next)) {
        if (v === rightPairId) delete next[k];
      }
      next[activeLeftId] = rightPairId;
      return next;
    });
    setActiveLeftId(null);
  };

  const handleCheckPairs = (q: MatchPairsQuestion) => {
    const allCorrect = q.pairs.every((p) => pairMap[p.id] === p.id);
    finalize(allCorrect);
  };

  const moveStep = (index: number, delta: -1 | 1) => {
    if (locked) return;
    const target = index + delta;
    if (target < 0 || target >= orderedSteps.length) return;
    setOrderedSteps((prev) => {
      const copy = [...prev];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  const handleCheckSequence = (q: SequenceOrderQuestion) => {
    const allMatch = orderedSteps.every((step, idx) => step.id === q.steps[idx].id);
    finalize(allMatch);
  };

  const difficultyLabel =
    question.difficulty === 'basico'
      ? 'Básico'
      : question.difficulty === 'medio'
        ? 'Intermedio'
        : 'Taller';

  const keys = ['A', 'B', 'C', 'D'];

  return (
    <article className="question-sheet" aria-labelledby="question-heading">
      <div className="question-sheet__meta">
        <span className="question-tag">{question.tag}</span>
        <span className="difficulty-pill">{difficultyLabel}</span>
      </div>

      <h1 id="question-heading" className="question-prompt">
        {question.prompt}
      </h1>

      {/* 1. VISUAL QUIZ */}
      {question.type === 'visual-quiz' && (
        <>
          {(!question.codeSnippet || question.visualId !== 'python-ot-codigo') && (
            <figure className="question-visual-figure">
              <ComponentVisual visualId={question.visualId} label={question.visualCaption} />
              <figcaption className="visual-caption">{question.visualCaption}</figcaption>
            </figure>
          )}

          {question.codeSnippet && (
            <div className="quiz-code-card">
              <div className="quiz-code-card__head">Python 3 · {question.visualCaption}</div>
              <pre className="quiz-code-snippet">
                <code>{question.codeSnippet}</code>
              </pre>
            </div>
          )}

          <div className="option-list" role="group" aria-label="Opciones de respuesta">
            {shuffledOptions.map((opt, displayIdx) => {
              const isRightOpt = opt.originalIdx === question.correctIndex;
              const isPicked = selectedVisualIdx === opt.originalIdx;
              let stateClass = '';
              if (locked) {
                if (isRightOpt) stateClass = 'option-btn--correct';
                else if (isPicked) stateClass = 'option-btn--wrong';
              }

              return (
                <button
                  key={opt.originalIdx}
                  type="button"
                  disabled={locked}
                  className={`option-btn ${stateClass}`}
                  onClick={() => handleSelectVisualOption(question, opt.originalIdx)}
                >
                  <span className="option-btn__key" aria-hidden="true">
                    {keys[displayIdx]}
                  </span>
                  <span className="option-btn__text">{opt.text}</span>
                  {locked && isRightOpt && (
                    <span className="option-btn__state">
                      <CheckCircle2 size={18} aria-hidden="true" />
                      CORRECTA
                    </span>
                  )}
                  {locked && isPicked && !isRightOpt && (
                    <span className="option-btn__state">
                      <XCircle size={18} aria-hidden="true" />
                      TU ELECCIÓN
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* 2. INTERACTIVE ELECTRICAL CABINET HOTSPOT */}
      {question.type === 'cabinet-hotspot' && (
        <InteractiveCabinetSvg
          targetId={question.targetId}
          selectedId={selectedHotspot}
          locked={locked}
          hintZone={question.hintZone}
          onSelect={(picked) => handleSelectHotspot(question.targetId, picked)}
        />
      )}

      {/* 3. MATCH PAIRS */}
      {question.type === 'match-pairs' && (
        <>
          {question.visualId && (
            <div className="question-visual-figure">
              <ComponentVisual visualId={question.visualId} label={question.prompt} compact />
            </div>
          )}
          <p className="instruction-hint">
            Toca un elemento de la izquierda y después su pareja correcta de la derecha.
          </p>
          <div className="match-grid">
            <div>
              <h2 className="match-col__title">{question.leftHeading}</h2>
              <div className="match-list">
                {question.pairs.map((pair, idx) => {
                  const pairedRight = pairMap[pair.id];
                  const isActive = activeLeftId === pair.id;
                  const pairOk = locked && pairedRight === pair.id;
                  const pairBad = locked && pairedRight !== pair.id;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={locked}
                      aria-pressed={isActive}
                      className={`match-item ${
                        pairOk
                          ? 'match-item--correct'
                          : pairBad
                            ? 'match-item--wrong'
                            : isActive
                              ? 'match-item--selected'
                              : pairedRight
                                ? 'match-item--paired'
                                : ''
                      }`}
                      onClick={() => setActiveLeftId(isActive ? null : pair.id)}
                    >
                      <span>{pair.left}</span>
                      <span className="pair-tag" aria-label={`Pareja ${idx + 1}`}>
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="match-col__title">{question.rightHeading}</h2>
              <div className="match-list">
                {shuffledRightPairs.map((pair) => {
                  const pairedLeftEntry = Object.entries(pairMap).find(([, r]) => r === pair.id);
                  const pairedLeftId = pairedLeftEntry?.[0];
                  const leftIdx = pairedLeftId
                    ? question.pairs.findIndex((p) => p.id === pairedLeftId)
                    : -1;
                  const isCorrectPair = locked && pairedLeftId === pair.id;
                  const isWrongPair = locked && pairedLeftId !== pair.id;

                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={locked || !activeLeftId}
                      className={`match-item ${
                        isCorrectPair
                          ? 'match-item--correct'
                          : isWrongPair
                            ? 'match-item--wrong'
                            : leftIdx !== -1
                              ? 'match-item--paired'
                              : ''
                      }`}
                      onClick={() => handlePairRight(pair.id)}
                    >
                      <span>{pair.right}</span>
                      {leftIdx !== -1 && (
                        <span className="pair-tag" aria-label={`Emparejado con número ${leftIdx + 1}`}>
                          {leftIdx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {!locked && (
            <button
              type="button"
              className="btn-3d btn-3d--green"
              disabled={Object.keys(pairMap).length < question.pairs.length}
              onClick={() => handleCheckPairs(question)}
            >
              Comprobar parejas ({Object.keys(pairMap).length}/{question.pairs.length})
            </button>
          )}
        </>
      )}

      {/* 4. SEQUENCE ORDER */}
      {question.type === 'sequence-order' && (
        <>
          {question.visualId && (
            <div className="question-visual-figure">
              <ComponentVisual visualId={question.visualId} label={question.prompt} compact />
            </div>
          )}
          <p className="instruction-hint">{question.directionHint}</p>
          <ol className="sequence-list">
            {orderedSteps.map((step, idx) => {
              const isRightPos = locked && question.steps[idx].id === step.id;
              const isWrongPos = locked && question.steps[idx].id !== step.id;
              return (
                <li
                  key={step.id}
                  className={`sequence-row ${
                    isRightPos ? 'sequence-row--correct' : isWrongPos ? 'sequence-row--wrong' : ''
                  }`}
                >
                  <span className="sequence-index" aria-hidden="true">
                    {idx + 1}
                  </span>
                  <div className="sequence-copy">
                    <strong>{step.label}</strong>
                    <span>{step.detail}</span>
                  </div>
                  {!locked && (
                    <div className="sequence-controls">
                      <button
                        type="button"
                        className="step-move-btn"
                        disabled={idx === 0}
                        aria-label={`Subir "${step.label}"`}
                        onClick={() => moveStep(idx, -1)}
                      >
                        <ArrowUp size={17} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        className="step-move-btn"
                        disabled={idx === orderedSteps.length - 1}
                        aria-label={`Bajar "${step.label}"`}
                        onClick={() => moveStep(idx, 1)}
                      >
                        <ArrowDown size={17} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                  {locked && (
                    <span className="option-btn__state">
                      {isRightPos ? (
                        <CheckCircle2 size={18} aria-label="Posición correcta" />
                      ) : (
                        <XCircle size={18} aria-label="Posición incorrecta" />
                      )}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
          {!locked && (
            <button
              type="button"
              className="btn-3d btn-3d--green"
              onClick={() => handleCheckSequence(question)}
            >
              Comprobar orden
            </button>
          )}
        </>
      )}

      {/* PLAYFUL FEEDBACK BANNER */}
      {locked && isCorrect !== null && (
        <div
          className={`feedback-banner ${isCorrect ? 'feedback-banner--correct' : 'feedback-banner--wrong'}`}
          role="status"
          aria-live="polite"
        >
          <div className="feedback-banner__title">
            {isCorrect ? (
              <>
                <CheckCircle2 size={22} aria-hidden="true" />
                <span>¡Excelente! +25 XP</span>
              </>
            ) : (
              <>
                <XCircle size={22} aria-hidden="true" />
                <span>Casi — lo guardamos para reforzarlo</span>
              </>
            )}
          </div>

          <p>{question.explanation}</p>

          {question.proTip && (
            <div className="protip-note">
              <Lightbulb
                size={15}
                aria-hidden="true"
                style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: '6px' }}
              />
              <strong>Truco de taller:</strong> {question.proTip}
            </div>
          )}

          {!autoAdvanceMs && (
            <div className="feedback-banner__actions">
              {question.glossaryId && onOpenGlossary ? (
                <button
                  type="button"
                  className="btn-3d btn-3d--neutral"
                  onClick={() => onOpenGlossary(question.glossaryId!)}
                >
                  <BookOpen size={16} aria-hidden="true" />
                  Ver ficha 3D
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                className={`btn-3d ${isCorrect ? 'btn-3d--green' : 'btn-3d--primary'}`}
                onClick={onNext}
              >
                <span>{isLast ? 'Ver resumen' : 'Continuar'}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
