import { useCallback, useEffect, useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { EmergencyBlitzView } from './components/EmergencyBlitzView';
import { EncyclopediaView } from './components/EncyclopediaView';
import { HmiDialog } from './components/HmiDialog';
import { HmiHeader } from './components/HmiHeader';
import { QuizSessionView } from './components/QuizSessionView';
import { ComponentVisual } from './components/visuals/ComponentVisual';
import { ALL_QUESTIONS, MODULE_BY_ID, QUESTION_BY_ID } from './data/curriculum';
import { GLOSSARY_BY_ID } from './data/glossary';
import type { AppView, GlossaryEntry, Question, UserProgress } from './types/game';
import { selectAdaptiveDeck, selectSmartWorkoutDeck } from './utils/adaptiveEngine';
import { playHmiSound } from './utils/sound';
import { loadProgress, resetProgress, saveProgress } from './utils/storage';

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>({ name: 'dashboard' });
  const [activeGlossary, setActiveGlossary] = useState<GlossaryEntry | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  // Sync theme & localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = progress.theme;
    saveProgress(progress);
  }, [progress]);

  // Dynamic accessible page title per SPA view
  useEffect(() => {
    if (view.name === 'dashboard') {
      document.title = 'Mapa de Planta | AutoQuiz Industrial';
    } else if (view.name === 'play-module') {
      const mod = MODULE_BY_ID[view.moduleId];
      document.title = `${mod?.title ?? 'Módulo'} | AutoQuiz Industrial`;
    } else if (view.name === 'play-adaptive') {
      document.title = 'Plan IA · Educación Inteligente | AutoQuiz Industrial';
    } else if (view.name === 'play-review') {
      document.title = 'Repaso de Fallos | AutoQuiz Industrial';
    } else if (view.name === 'play-emergency') {
      document.title = 'Parada de Emergencia (60s) | AutoQuiz Industrial';
    } else if (view.name === 'encyclopedia') {
      document.title = 'Enciclopedia 3D Técnica | AutoQuiz Industrial';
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

        // Keep rolling window of last 30 distinct-ish question IDs to avoid immediate repetition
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

  // Snapshot adaptive module deck ONLY when entering a module or requesting a new nonce
  const moduleSessionNonce = view.name === 'play-module' ? `${view.moduleId}:${view.sessionNonce}` : '';
  const moduleDeck = useMemo(() => {
    if (view.name !== 'play-module') return null;
    const mod = MODULE_BY_ID[view.moduleId];
    if (!mod) return null;
    return selectAdaptiveDeck(mod.questions, progress, mod.sessionSize, ALL_QUESTIONS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleSessionNonce]);

  // Snapshot cross-module Smart Adaptive Workout deck
  const adaptiveSessionNonce = view.name === 'play-adaptive' ? view.sessionNonce : 0;
  const adaptiveDeck = useMemo(() => {
    if (view.name !== 'play-adaptive') return null;
    return selectSmartWorkoutDeck(ALL_QUESTIONS, progress, 10);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adaptiveSessionNonce]);

  // Snapshot review queue when entering review view
  const reviewSessionNonce = view.name === 'play-review' ? view.sessionNonce : 0;
  const reviewQuestions = useMemo(
    () =>
      progress.wrongQuestionIds
        .map((id) => QUESTION_BY_ID[id])
        .filter((q): q is Question => Boolean(q)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [reviewSessionNonce]
  );

  const openGlossaryById = useCallback((glossaryId: string) => {
    const found = GLOSSARY_BY_ID[glossaryId];
    if (found) setActiveGlossary(found);
  }, []);

  return (
    <div className="app-shell">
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

      <main id="main-content" className="main-area" tabIndex={-1}>
        {view.name === 'dashboard' && (
          <DashboardView
            progress={progress}
            onNavigate={handleNavigate}
            onToggleFreeMode={(freeMode) => setProgress((p) => ({ ...p, freeMode }))}
          />
        )}

        {view.name === 'play-module' && moduleDeck && (() => {
          const mod = MODULE_BY_ID[view.moduleId];
          if (!mod) return null;
          return (
            <QuizSessionView
              key={`${mod.id}-${view.sessionNonce}`}
              title={`${mod.code} · ${mod.title}`}
              subtitle={`Banco de ${mod.questions.length} retos · Tanda dinámica adaptativa de ${moduleDeck.questions.length}`}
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
            title="Plan IA · Educación Inteligente"
            subtitle="Sesión transversal diseñada automáticamente según tus competencias más débiles y temas por explorar."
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
            title="Repaso Inteligente de Fallos"
            subtitle="Al acertar aquí un reto que fallaste antes, se elimina automáticamente de tu lista de pendientes."
            questions={reviewQuestions}
            onRecordAnswer={handleRecordAnswer}
            onCompleteSession={() => playHmiSound('complete', progress.soundEnabled)}
            onExit={() => handleNavigate({ name: 'dashboard' })}
            onOpenGlossary={openGlossaryById}
          />
        )}

        {view.name === 'play-emergency' && (
          <EmergencyBlitzView
            bestScore={progress.emergencyBestScore}
            onRecordAnswer={handleRecordAnswer}
            onFinishBlitz={handleFinishBlitz}
            onExit={() => handleNavigate({ name: 'dashboard' })}
          />
        )}

        {view.name === 'encyclopedia' && (
          <EncyclopediaView
            unlockedIds={progress.unlockedGlossaryIds}
            onSelectEntry={(entry) => setActiveGlossary(entry)}
          />
        )}
      </main>

      <footer className="hmi-footer">
        <div className="container hmi-footer__inner">
          <span>
            <strong>AutoQuiz Industrial v2.0</strong> · Entrenador Adaptativo de Automatización y Robótica
          </span>
          <span>114 retos Zona 1 · Ilustraciones 3D isométricas libres · Progreso local</span>
        </div>
      </footer>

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
                <dt>Consejo práctico de taller</dt>
                <dd>{activeGlossary.workshopTip}</dd>
              </div>
            </dl>
          </>
        )}
      </HmiDialog>

      {/* Native <dialog> — Project Info, Adaptive Engine & Reset Progress */}
      <HmiDialog
        open={infoOpen}
        title="Acerca de AutoQuiz Industrial"
        subtitle="v2.0 · Ilustraciones 3D + Educación Inteligente"
        onClose={() => setInfoOpen(false)}
      >
        <p style={{ marginTop: 0, color: 'var(--text-secondary)' }}>
          Entrenador web educativo de código abierto para Automatización Industrial, PLCs, SCADA y Robótica.
          Funciona 100 % en tu navegador (GitHub Pages) y guarda estadísticas y dominio de competencias en{' '}
          <code>localStorage</code>.
        </p>

        <dl className="spec-list">
          <div className="spec-item">
            <dt>Motor de Educación Inteligente</dt>
            <dd>
              Zona 1 reúne <strong>{ALL_QUESTIONS.length} retos únicos</strong> repartidos en 12 competencias técnicas.
              Al repetir un tema, el algoritmo aplica enfriamiento anti-repetición, prioriza preguntas aún no vistas e
              incide automáticamente en tus subtemas con menor dominio.
            </dd>
          </div>
          <div className="spec-item">
            <dt>Ilustraciones 3D y fotografías autorizadas</dt>
            <dd>
              Combina ilustraciones 3D isométricas originales y vectores 3D técnicos en estética unificada. Además,{' '}
              <code>src/data/assetOverrides.ts</code> permite sustituir cualquier componente por fotografías reales si
              un centro educativo autoriza su uso.
            </dd>
          </div>
          <div className="spec-item">
            <dt>Atajos de teclado</dt>
            <dd>
              Pulsa <kbd>1</kbd>–<kbd>4</kbd> para responder rápido en preguntas tipo test y <kbd>Enter</kbd> para
              avanzar al siguiente reto.
            </dd>
          </div>
        </dl>

        <div style={{ marginBlockStart: '1.25rem', display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn--emergency"
            onClick={() => {
              setProgress(resetProgress());
              setInfoOpen(false);
              setView({ name: 'dashboard' });
            }}
          >
            <Trash2 size={16} aria-hidden="true" />
            Reiniciar progreso local
          </button>

          <button type="button" className="btn btn--primary" onClick={() => setInfoOpen(false)}>
            Entendido
          </button>
        </div>
      </HmiDialog>
    </div>
  );
}

export default App;
