import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Eye,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import {
  ALL_PYTHON_LESSONS,
  PYTHON_LESSON_BY_ID,
  PYTHON_SANDBOX_PRESETS,
} from '../data/pythonCourse';
import { PythonCodeWorkspace } from './PythonCodeWorkspace';

interface PythonLessonViewProps {
  mode: 'lesson' | 'sandbox';
  lessonId?: string;
  completedLessonIds: string[];
  onCompleteLesson: (lessonId: string, xpReward: number) => void;
  onQuizBonus: () => void;
  onNavigateLesson: (lessonId: string) => void;
  onExit: () => void;
}

export function PythonLessonView({
  mode,
  lessonId,
  completedLessonIds,
  onCompleteLesson,
  onQuizBonus,
  onNavigateLesson,
  onExit,
}: PythonLessonViewProps) {
  const lesson = mode === 'lesson' && lessonId ? PYTHON_LESSON_BY_ID[lessonId] : undefined;

  const [code, setCode] = useState<string>(() =>
    lesson ? lesson.starterCode : PYTHON_SANDBOX_PRESETS[0].code
  );
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [quizRewarded, setQuizRewarded] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const [solutionShown, setSolutionShown] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const [earnedXpThisVisit, setEarnedXpThisVisit] = useState<number | null>(null);

  const alreadyCompleted = Boolean(lesson && completedLessonIds.includes(lesson.id));

  // Reset per-lesson state cleanly whenever lesson changes
  useEffect(() => {
    if (mode === 'lesson' && lesson) {
      setCode(lesson.starterCode);
      setQuizChoice(null);
      setQuizRewarded(false);
      setHintIndex(0);
      setSolutionShown(false);
      setJustCompleted(false);
      setEarnedXpThisVisit(null);
    } else if (mode === 'sandbox') {
      setCode(PYTHON_SANDBOX_PRESETS[0].code);
    }
  }, [mode, lesson?.id]);

  const lessonIdx = useMemo(
    () => (lesson ? ALL_PYTHON_LESSONS.findIndex((l) => l.id === lesson.id) : -1),
    [lesson]
  );

  const nextLesson =
    lessonIdx >= 0 && lessonIdx + 1 < ALL_PYTHON_LESSONS.length
      ? ALL_PYTHON_LESSONS[lessonIdx + 1]
      : null;

  if (mode === 'sandbox') {
    return (
      <div className="play-shell">
        <div className="play-topbar">
          <div className="container play-topbar__inner">
            <button
              type="button"
              className="round-icon-btn"
              onClick={onExit}
              aria-label="Volver al curso Python OT"
            >
              <X size={20} aria-hidden="true" />
            </button>
            <div className="play-topbar__progress">
              <strong style={{ fontSize: '1rem', fontWeight: 800 }}>
                Laboratorio libre · Python 3 en tu navegador
              </strong>
            </div>
            <span className="play-counter">Sandbox</span>
          </div>
        </div>

        <div className="container py-sandbox-wrap">
          <div className="py-sandbox-presets" role="group" aria-label="Plantillas rápidas de ejemplo">
            <span className="py-sandbox-presets__label">
              <Terminal size={15} aria-hidden="true" />
              Plantillas de taller:
            </span>
            {PYTHON_SANDBOX_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="nav-tab"
                onClick={() => setCode(preset.code)}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <PythonCodeWorkspace
            code={code}
            onChangeCode={setCode}
            starterCode={PYTHON_SANDBOX_PRESETS[0].code}
            runLabel="Ejecutar Python 3"
          />
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="container" style={{ paddingBlock: '2.5rem' }}>
        <p>No encontramos esa lección.</p>
        <button type="button" className="btn-3d btn-3d--primary" onClick={onExit}>
          Volver a Python OT
        </button>
      </div>
    );
  }

  const pct = Math.round(((lessonIdx + 1) / ALL_PYTHON_LESSONS.length) * 100);
  const quizIsCorrect = quizChoice === lesson.quickQuiz.correctIndex;

  return (
    <div className="play-shell">
      {/* Top Distraction-Free Progress Bar */}
      <div className="play-topbar">
        <div className="container play-topbar__inner">
          <button
            type="button"
            className="round-icon-btn"
            onClick={onExit}
            aria-label="Salir al índice de Python OT"
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div className="play-topbar__progress">
            <div
              className="progress-bar progress-bar--wide"
              role="progressbar"
              aria-label={`Lección ${lessonIdx + 1} de ${ALL_PYTHON_LESSONS.length}`}
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="progress-bar__fill" style={{ inlineSize: `${pct}%` }} />
            </div>
          </div>

          <span className="play-counter">
            {lesson.code} · {lessonIdx + 1}/{ALL_PYTHON_LESSONS.length}
          </span>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="container py-lesson-layout">
        {/* Left Column: Beginner Guide + Mini Quiz + Challenge */}
        <article className="py-guide-col">
          <div className="py-guide-header">
            <span className="spotlight-pill">
              <BookOpen size={14} aria-hidden="true" />
              Lección guiada · {lesson.code}
            </span>
            {(alreadyCompleted || justCompleted) && (
              <span className="py-done-badge">
                <CheckCircle2 size={14} aria-hidden="true" />
                Completada
              </span>
            )}
          </div>

          <h1 className="py-lesson-title">{lesson.title}</h1>

          <div className="py-concept-card">
            {lesson.conceptParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}

            <div className="py-rules-box">
              <h2>
                <Sparkles size={15} aria-hidden="true" />
                Reglas de oro
              </h2>
              <ul>
                {lesson.keyRules.map((rule, idx) => (
                  <li key={idx}>{rule}</li>
                ))}
              </ul>
            </div>

            <div className="py-example-box">
              <div className="py-example-box__head">{lesson.exampleTitle}</div>
              <pre>
                <code>{lesson.exampleCode}</code>
              </pre>
            </div>

            <div className="py-plc-box">
              <Cpu size={18} aria-hidden="true" />
              <div>
                <strong>¿Para qué sirve en Automatización / PLC?</strong>
                <p>{lesson.plcConnection}</p>
              </div>
            </div>
          </div>

          {/* Step 1: Quick Comprehension Check */}
          <section className="py-step-card" aria-labelledby="py-quiz-heading">
            <div className="py-step-badge">Paso 1 · Comprueba que lo entiendes (+15 XP)</div>
            <h2 id="py-quiz-heading">{lesson.quickQuiz.prompt}</h2>

            {lesson.quickQuiz.codeSnippet && (
              <pre className="py-snippet">
                <code>{lesson.quickQuiz.codeSnippet}</code>
              </pre>
            )}

            <div className="py-quiz-options">
              {lesson.quickQuiz.options.map((opt, idx) => {
                const selected = quizChoice === idx;
                const isCorrectOpt = idx === lesson.quickQuiz.correctIndex;
                let stateClass = '';
                if (quizChoice !== null) {
                  if (isCorrectOpt) stateClass = 'py-quiz-opt--correct';
                  else if (selected) stateClass = 'py-quiz-opt--wrong';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    className={`py-quiz-opt ${stateClass}`}
                    aria-pressed={selected}
                    onClick={() => {
                      setQuizChoice(idx);
                      if (idx === lesson.quickQuiz.correctIndex && !quizRewarded) {
                        setQuizRewarded(true);
                        onQuizBonus();
                      }
                    }}
                  >
                    <span className="py-quiz-opt__idx">{idx + 1}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {quizChoice !== null && (
              <div
                className={`py-quiz-feedback ${quizIsCorrect ? 'py-quiz-feedback--ok' : 'py-quiz-feedback--err'}`}
                aria-live="polite"
              >
                <strong>{quizIsCorrect ? '¡Exacto! ' : 'Casi — fíjate bien: '}</strong>
                {lesson.quickQuiz.explanation}
              </div>
            )}
          </section>

          {/* Step 2: Practical Challenge Instructions + Progressive Hints */}
          <section className="py-step-card py-step-card--challenge" aria-labelledby="py-challenge-heading">
            <div className="py-step-badge py-step-badge--green">
              Paso 2 · Tu reto práctico (+{lesson.xpReward} XP)
            </div>
            <h2 id="py-challenge-heading">{lesson.challengeTitle}</h2>
            <p className="py-challenge-goal">{lesson.challengeGoal}</p>

            <ol className="py-challenge-steps">
              {lesson.challengeSteps.map((st, idx) => (
                <li key={idx}>{st}</li>
              ))}
            </ol>

            <div className="py-help-actions">
              {hintIndex < lesson.hints.length && (
                <button
                  type="button"
                  className="btn-3d btn-3d--neutral py-btn-sm"
                  onClick={() => setHintIndex((h) => Math.min(lesson.hints.length, h + 1))}
                >
                  <Lightbulb size={15} aria-hidden="true" />
                  <span>
                    {hintIndex === 0
                      ? 'Ver una pista'
                      : `Otra pista (${hintIndex}/${lesson.hints.length})`}
                  </span>
                </button>
              )}

              {!solutionShown && (
                <button
                  type="button"
                  className="btn-3d btn-3d--neutral py-btn-sm"
                  onClick={() => {
                    setSolutionShown(true);
                    setCode(lesson.solutionCode);
                  }}
                >
                  <Eye size={15} aria-hidden="true" />
                  <span>Ver solución guiada</span>
                </button>
              )}
            </div>

            {hintIndex > 0 && (
              <div className="py-hints-stack">
                {lesson.hints.slice(0, hintIndex).map((h, i) => (
                  <div key={i} className="py-hint-pill">
                    <HelpCircle size={16} aria-hidden="true" />
                    <span>
                      <strong>Pista {i + 1}:</strong> {h}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </article>

        {/* Right Column: Live Real Python 3 Workspace */}
        <div className="py-editor-col">
          <PythonCodeWorkspace
            code={code}
            onChangeCode={setCode}
            starterCode={lesson.starterCode}
            testCode={lesson.testCode}
            runLabel="Ejecutar y comprobar"
            onRunSuccess={() => {
              if (!alreadyCompleted && earnedXpThisVisit === null) {
                setEarnedXpThisVisit(lesson.xpReward);
              }
              setJustCompleted(true);
              onCompleteLesson(lesson.id, lesson.xpReward);
            }}
          />

          {(justCompleted || alreadyCompleted) && (
            <div className="py-success-banner" aria-live="polite">
              <div>
                <strong>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  {earnedXpThisVisit !== null
                    ? `¡Reto superado! Has ganado +${earnedXpThisVisit} XP`
                    : '¡Lección completada!'}
                </strong>
                <p>
                  {nextLesson
                    ? `Siguiente paso: ${nextLesson.code} · ${nextLesson.title}`
                    : '¡Has completado toda la Fase 1 de Python OT! Prueba el Laboratorio libre o sigue en Jugar.'}
                </p>
              </div>

              {nextLesson ? (
                <button
                  type="button"
                  className="btn-3d btn-3d--green"
                  onClick={() => onNavigateLesson(nextLesson.id)}
                >
                  <span>Siguiente lección</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-3d btn-3d--primary"
                  onClick={onExit}
                >
                  <Zap size={16} aria-hidden="true" />
                  <span>Volver al índice</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
