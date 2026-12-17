import { useCallback, useEffect, useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { ChallengesView } from './components/ChallengesView';
import { DashboardView } from './components/DashboardView';
import { EmergencyBlitzView } from './components/EmergencyBlitzView';
import { EncyclopediaView } from './components/EncyclopediaView';
import { HmiDialog } from './components/HmiDialog';
import { HmiHeader } from './components/HmiHeader';
import { ProgressView } from './components/ProgressView';
import { PythonCheatsheetDialog } from './components/PythonCheatsheetDialog';
import { PythonCourseView } from './components/PythonCourseView';
import { PythonLessonView } from './components/PythonLessonView';
import { QuizSessionView } from './components/QuizSessionView';
import { ComponentVisual } from './components/visuals/ComponentVisual';
import { ALL_QUESTIONS, MODULE_BY_ID, QUESTION_BY_ID } from './data/curriculum';
import { GLOSSARY_BY_ID } from './data/glossary';
import { PYTHON_BLITZ_QUESTIONS } from './data/modules/pythonRetos';
import { ALL_PYTHON_LESSONS, PYTHON_LESSON_BY_ID } from './data/pythonCourse';
import type { AppView, GlossaryEntry, Question, UserProgress } from './types/game';
import { selectAdaptiveDeck, selectSmartWorkoutDeck } from './utils/adaptiveEngine';
import { playHmiSound } from './utils/sound';
import { loadProgress, resetProgress, saveProgress } from './utils/storage';

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>({ name: 'dashboard' });
  const [activeGlossary, setActiveGlossary] = useState<GlossaryEntry | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);
  const [cheatsheetOpen, setCheatsheetOpen] = useState(false);

  const isImmersivePlay =
    view.name === 'play-module' ||
    view.name === 'play-adaptive' ||
    view.name === 'play-review' ||
    view.name === 'play-emergency' ||
    view.name === 'play-python-blitz' ||
    view.name === 'python-lesson' ||
    view.name === 'python-sandbox';

  useEffect(() => {
    document.documentElement.dataset.theme = progress.theme;
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    if (view.name === 'dashboard') {
      document.title = 'Jugar · Ruta de Aprendizaje | AutoQuiz Industrial';
    } else if (view.name === 'challenges') {
      document.title = 'Retos y Contrarreloj | AutoQuiz Industrial';
    } else if (view.name === 'progress') {
      document.title = 'Mi Progreso | AutoQuiz Industrial';
    } else if (view.name === 'play-module') {
      const mod = MODULE_BY_ID[view.moduleId];
      document.title = `${mod?.title ?? 'Módulo'} | AutoQuiz Industrial`;
    } else if (view.name === 'play-adaptive') {
      document.title = 'Repaso de puntos débiles | AutoQuiz Industrial';
    } else if (view.name === 'play-review') {
      document.title = 'Repaso de Fallos | AutoQuiz Industrial';
    } else if (view.name === 'play-emergency') {
      document.title = 'Parada de Emergencia (60s) | AutoQuiz Industrial';
    } else if (view.name === 'encyclopedia') {
      document.title = 'Enciclopedia 3D | AutoQuiz Industrial';
    } else if (view.name === 'python-home') {
      document.title = 'Python OT · Curso desde cero | AutoQuiz Industrial';
    } else if (view.name === 'python-lesson') {
      const l = PYTHON_LESSON_BY_ID[view.lessonId];
      document.title = `${l ? `${l.code} ${l.title}` : 'Lección Python'} | AutoQuiz Industrial`;
    } else if (view.name === 'python-sandbox') {
      document.title = 'Laboratorio libre Python 3 | AutoQuiz Industrial';
    } else if (view.name === 'play-python-blitz') {
      document.title = 'Retos Rápidos Python · Móvil | AutoQuiz Industrial';
    }
  }, [view]);

  const handleNavigate = useCallback(
    (next: AppView) => {
      playHmiSound('click', progress.soundEnabled);
      setView(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress.soundEnabled]
  );

  const handleRecordAnswer = useCallback(
    (question: Question, isCorrect: boolean, currentStreak: number) => {
      playHmiSound(isCorrect ? 'correct' : 'wrong', progress.soundEnabled);
      setProgress((prev) => {
        const wrongSet = new Set(prev.wrongQuestionIds);
        if (isCorrect) {
          wrongSet.delete(question.id);
        } else {
          wrongSet.add(question.id);
        }

        const glossarySet = new Set(prev.unlockedGlossaryIds);
        if (question.glossaryId) {
          glossarySet.add(question.glossaryId);
        }

        const prevStat = prev.questionStats[question.id] ?? {
          attempts: 0,
          correct: 0,
          wrong: 0,
          consecutiveCorrect: 0,
          lastSeenAt: 0,
          lastCorrect: true,
        };

        const nextStat = {
          attempts: prevStat.attempts + 1,
          correct: prevStat.correct + (isCorrect ? 1 : 0),
          wrong: prevStat.wrong + (isCorrect ? 0 : 1),
          consecutiveCorrect: isCorrect ? prevStat.consecutiveCorrect + 1 : 0,
          lastSeenAt: Date.now(),
          lastCorrect: isCorrect,
        };

        const recentNext = [...prev.recentQuestionIds.filter((id) => id !== question.id), question.id].slice(-30);

        return {
          ...prev,
          xp: prev.xp + (isCorrect ? 25 : 5),
          totalAnswered: prev.totalAnswered + 1,
          totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
          bestStreak: Math.max(prev.bestStreak, currentStreak),
          questionStats: {
            ...prev.questionStats,
            [question.id]: nextStat,
          },
          recentQuestionIds: recentNext,
          wrongQuestionIds: Array.from(wrongSet),
          unlockedGlossaryIds: Array.from(glossarySet),
        };
      });
    },
    [progress.soundEnabled]
  );

  const handleCompleteModule = useCallback(
    (moduleId: string, scorePct: number, stars: 0 | 1 | 2 | 3) => {
      playHmiSound('complete', progress.soundEnabled);
      setProgress((prev) => {
        const prevRes = prev.moduleResults[moduleId];
        return {
          ...prev,
          xp: prev.xp + 50,
          moduleResults: {
            ...prev.moduleResults,
            [moduleId]: {
              bestScorePct: Math.max(prevRes?.bestScorePct ?? 0, scorePct),
              stars: Math.max(prevRes?.stars ?? 0, stars) as 0 | 1 | 2 | 3,
              completions: (prevRes?.completions ?? 0) + 1,
              lastPlayedIso: new Date().toISOString(),
            },
          },
        };
      });
    },
    [progress.soundEnabled]
  );

  const handleFinishBlitz = useCallback(
    (score: number) => {
      playHmiSound('complete', progress.soundEnabled);
      setProgress((prev) => ({
        ...prev,
        emergencyBestScore: Math.max(prev.emergencyBestScore, score),
      }));
    },
    [progress.soundEnabled]
  );

  const handleCompletePythonLesson = useCallback(
    (lessonId: string, xpReward: number) => {
      playHmiSound('complete', progress.soundEnabled);
      setProgress((prev) => {
        if (prev.completedPythonLessonIds.includes(lessonId)) return prev;
        return {
          ...prev,
          xp: prev.xp + xpReward,
          completedPythonLessonIds: [...prev.completedPythonLessonIds, lessonId],
        };
      });
    },
    [progress.soundEnabled]
  );

  const handlePythonQuizBonus = useCallback(() => {
    playHmiSound('correct', progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + 15,
    }));
  }, [progress.soundEnabled]);

  const moduleSessionNonce = view.name === 'play-module' ? `${view.moduleId}:${view.sessionNonce}` : '';
  const moduleDeck = useMemo(() => {
    if (view.name !== 'play-module') return null;
    const mod = MODULE_BY_ID[view.moduleId];
    if (!mod) return null;
    return selectAdaptiveDeck(mod.questions, progress, mod.sessionSize, ALL_QUESTIONS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleSessionNonce]);

  const adaptiveSessionNonce = view.name === 'play-adaptive' ? view.sessionNonce : 0;
  const adaptiveDeck = useMemo(() => {
    if (view.name !== 'play-adaptive') return null;
    return selectSmartWorkoutDeck(ALL_QUESTIONS, progress, 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adaptiveSessionNonce]);

  const reviewSessionNonce = view.name === 'play-review' ? view.sessionNonce : 0;
  const allQuestionMap = useMemo<Record<string, Question>>(
    () => ({
      ...QUESTION_BY_ID,
      ...Object.fromEntries(PYTHON_BLITZ_QUESTIONS.map((q) => [q.id, q])),
    }),
    []
  );
  const reviewQuestions = useMemo(
    () =>
      progress.wrongQuestionIds
        .map((id) => allQuestionMap[id])
        .filter((q): q is Question => Boolean(q)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [reviewSessionNonce, allQuestionMap]
  );

  const pythonBlitzNonce = view.name === 'play-python-blitz' ? view.sessionNonce : 0;
  const pythonBlitzDeck = useMemo(() => {
    if (view.name !== 'play-python-blitz') return null;
    return selectAdaptiveDeck(
      PYTHON_BLITZ_QUESTIONS,
      progress,
      10,
      [...ALL_QUESTIONS, ...PYTHON_BLITZ_QUESTIONS]
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pythonBlitzNonce]);

  const openGlossaryById = useCallback((glossaryId: string) => {
    const found = GLOSSARY_BY_ID[glossaryId];
    if (found) setActiveGlossary(found);
  }, []);

  return (
    <div className={`app-shell ${isImmersivePlay ? 'app-shell--immersive' : ''}`}>
      {!isImmersivePlay && (
        <HmiHeader
          view={view}
          progress={progress}
          onNavigate={handleNavigate}
          onToggleSound={() => setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))}
          onToggleTheme={() =>
            setProgress((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }))
          }
          onOpenInfo={() => setInfoOpen(true)}
        />
      )}

      <main id="main-content" className={isImmersivePlay ? '' : 'main-area'} tabIndex={-1}>
        {view.name === 'dashboard' && (
          <DashboardView
            progress={progress}
            onNavigate={handleNavigate}
            onToggleFreeMode={(freeMode) => setProgress((p) => ({ ...p, freeMode }))}
          />
        )}

        {view.name === 'challenges' && (
          <ChallengesView progress={progress} onNavigate={handleNavigate} />
        )}

        {view.name === 'progress' && (
          <ProgressView progress={progress} onNavigate={handleNavigate} />
        )}

        {view.name === 'play-module' && moduleDeck && (() => {
          const mod = MODULE_BY_ID[view.moduleId];
          if (!mod) return null;
          return (
            <QuizSessionView
              key={`${mod.id}-${view.sessionNonce}`}
              title={mod.title}
              questions={moduleDeck.questions}
              adaptiveMeta={{
                freshCount: moduleDeck.freshCount,
                reinforceCount: moduleDeck.reinforceCount,
                reviewCount: moduleDeck.reviewCount,
                targetedSkills: moduleDeck.targetedSkills,
              }}
              onRecordAnswer={handleRecordAnswer}
              onCompleteSession={(pct, stars) => handleCompleteModule(mod.id, pct, stars)}
              onPlayNewSet={() =>
                handleNavigate({
                  name: 'play-module',
                  moduleId: mod.id,
                  sessionNonce: Date.now(),
                })
              }
              onExit={() => handleNavigate({ name: 'dashboard' })}
              onOpenGlossary={openGlossaryById}
            />
          );
        })()}

        {view.name === 'play-adaptive' && adaptiveDeck && (
          <QuizSessionView
            key={`adaptive-${view.sessionNonce}`}
            title="Repaso de puntos débiles"
            questions={adaptiveDeck.questions}
            adaptiveMeta={{
              freshCount: adaptiveDeck.freshCount,
              reinforceCount: adaptiveDeck.reinforceCount,
              reviewCount: adaptiveDeck.reviewCount,
              targetedSkills: adaptiveDeck.targetedSkills,
            }}
            onRecordAnswer={handleRecordAnswer}
            onCompleteSession={() => {
              playHmiSound('complete', progress.soundEnabled);
              setProgress((p) => ({ ...p, xp: p.xp + 60 }));
            }}
            onPlayNewSet={() =>
              handleNavigate({ name: 'play-adaptive', sessionNonce: Date.now() })
            }
            onExit={() => handleNavigate({ name: 'dashboard' })}
            onOpenGlossary={openGlossaryById}
          />
        )}

        {view.name === 'play-review' && (
          <QuizSessionView
            key={`review-${view.sessionNonce}`}
            title="Repaso de Fallos"
            questions={reviewQuestions}
            onRecordAnswer={handleRecordAnswer}
            onCompleteSession={() => playHmiSound('complete', progress.soundEnabled)}
            onExit={() => handleNavigate({ name: 'challenges' })}
            onOpenGlossary={openGlossaryById}
          />
        )}

        {view.name === 'play-emergency' && (
          <EmergencyBlitzView
            bestScore={progress.emergencyBestScore}
            onRecordAnswer={handleRecordAnswer}
            onFinishBlitz={handleFinishBlitz}
            onExit={() => handleNavigate({ name: 'challenges' })}
          />
        )}

        {view.name === 'encyclopedia' && (
          <EncyclopediaView
            unlockedIds={progress.unlockedGlossaryIds}
            onSelectEntry={(entry) => setActiveGlossary(entry)}
          />
        )}

        {view.name === 'python-home' && (
          <PythonCourseView
            progress={progress}
            onNavigate={handleNavigate}
            onOpenCheatsheet={() => setCheatsheetOpen(true)}
          />
        )}

        {view.name === 'play-python-blitz' && pythonBlitzDeck && (
          <QuizSessionView
            key={`pyblitz-${view.sessionNonce}`}
            title="Retos Rápidos Python · Caza el Bug"
            questions={pythonBlitzDeck.questions}
            adaptiveMeta={{
              freshCount: pythonBlitzDeck.freshCount,
              reinforceCount: pythonBlitzDeck.reinforceCount,
              reviewCount: pythonBlitzDeck.reviewCount,
              targetedSkills: pythonBlitzDeck.targetedSkills,
            }}
            onRecordAnswer={handleRecordAnswer}
            onCompleteSession={() => {
              playHmiSound('complete', progress.soundEnabled);
              setProgress((p) => ({ ...p, xp: p.xp + 50 }));
            }}
            onPlayNewSet={() =>
              handleNavigate({ name: 'play-python-blitz', sessionNonce: Date.now() })
            }
            onExit={() => handleNavigate({ name: 'python-home' })}
            onOpenGlossary={openGlossaryById}
          />
        )}

        {view.name === 'python-lesson' && (
          <PythonLessonView
            mode="lesson"
            lessonId={view.lessonId}
            completedLessonIds={progress.completedPythonLessonIds}
            onCompleteLesson={handleCompletePythonLesson}
            onQuizBonus={handlePythonQuizBonus}
            onNavigateLesson={(nextId) => handleNavigate({ name: 'python-lesson', lessonId: nextId })}
            onOpenCheatsheet={() => setCheatsheetOpen(true)}
            onExit={() => handleNavigate({ name: 'python-home' })}
          />
        )}

        {view.name === 'python-sandbox' && (
          <PythonLessonView
            mode="sandbox"
            completedLessonIds={progress.completedPythonLessonIds}
            onCompleteLesson={handleCompletePythonLesson}
            onQuizBonus={handlePythonQuizBonus}
            onNavigateLesson={(nextId) => handleNavigate({ name: 'python-lesson', lessonId: nextId })}
            onOpenCheatsheet={() => setCheatsheetOpen(true)}
            onExit={() => handleNavigate({ name: 'python-home' })}
          />
        )}
      </main>

      {!isImmersivePlay && (
        <footer className="app-footer">
          <div className="container app-footer__inner">
            <span>
              <strong>AutoQuiz Industrial</strong> · Aprende Automatización y Robótica jugando
            </span>
            <span>
              {ALL_QUESTIONS.length + PYTHON_BLITZ_QUESTIONS.length} retos · {ALL_PYTHON_LESSONS.length} lecciones Python OT · Gemelo Digital
            </span>
          </div>
        </footer>
      )}

      {/* Native <dialog> — Glossary Component Detail */}
      <HmiDialog
        open={Boolean(activeGlossary)}
        title={activeGlossary?.name ?? ''}
        subtitle={activeGlossary?.category}
        onClose={() => setActiveGlossary(null)}
      >
        {activeGlossary && (
          <>
            <ComponentVisual visualId={activeGlossary.visualId} label={activeGlossary.name} />
            <dl className="spec-list">
              <div className="spec-item">
                <dt>Resumen técnico</dt>
                <dd>{activeGlossary.shortSummary}</dd>
              </div>
              <div className="spec-item">
                <dt>Principio físico / funcionamiento</dt>
                <dd>{activeGlossary.physicalPrinciple}</dd>
              </div>
              <div className="spec-item">
                <dt>Aplicaciones habituales en planta</dt>
                <dd>{activeGlossary.typicalUse}</dd>
              </div>
              <div className="spec-item">
                <dt>Truco de taller</dt>
                <dd>{activeGlossary.workshopTip}</dd>
              </div>
            </dl>
          </>
        )}
      </HmiDialog>

      {/* Native <dialog> — Python ↔ PLC Pocket Cheatsheet */}
      <PythonCheatsheetDialog
        open={cheatsheetOpen}
        onClose={() => setCheatsheetOpen(false)}
      />

      {/* Native <dialog> — Info & Reset */}
      <HmiDialog
        open={infoOpen}
        title="AutoQuiz Industrial"
        subtitle="v6.0 · Automatización + Python OT Completo + Gemelo Digital"
        onClose={() => setInfoOpen(false)}
      >
        <p style={{ marginTop: 0, color: 'var(--text-secondary)' }}>
          Juego educativo abierto de Automatización Industrial y Robótica. Guarda tu progreso y tu perfil de competencias
          en local sin necesidad de registro.
        </p>

        <dl className="spec-list">
          <div className="spec-item">
            <dt>Educación Inteligente ({ALL_QUESTIONS.length} retos)</dt>
            <dd>
              Cada tanda de 10 preguntas prioriza retos que aún no has visto y refuerza automáticamente los subtemas con
              menor puntuación en <strong>Mi Progreso</strong>.
            </dd>
          </div>
          <div className="spec-item">
            <dt>Atajos de teclado</dt>
            <dd>
              En partida pulsa <kbd>1</kbd>–<kbd>4</kbd> para responder rápido y <kbd>Enter</kbd> para continuar.
            </dd>
          </div>
        </dl>

        <div style={{ marginBlockStart: '1.35rem', display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-3d btn-3d--rose"
            onClick={() => {
              setProgress(resetProgress());
              setInfoOpen(false);
              setView({ name: 'dashboard' });
            }}
          >
            <Trash2 size={16} aria-hidden="true" />
            Reiniciar progreso
          </button>

          <button type="button" className="btn-3d btn-3d--primary" onClick={() => setInfoOpen(false)}>
            Listo
          </button>
        </div>
      </HmiDialog>
    </div>
  );
}

export default App;
