import { useCallback, useEffect, useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { DashboardView } from './components/DashboardView';
import { EmergencyBlitzView } from './components/EmergencyBlitzView';
import { EncyclopediaView } from './components/EncyclopediaView';
import { HmiDialog } from './components/HmiDialog';
import { HmiHeader } from './components/HmiHeader';
import { QuizSessionView } from './components/QuizSessionView';
import { ComponentVisual } from './components/visuals/ComponentVisual';
import { MODULE_BY_ID, QUESTION_BY_ID } from './data/curriculum';
import { GLOSSARY_BY_ID } from './data/glossary';
import type { AppView, GlossaryEntry, Question, UserProgress } from './types/game';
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
    } else if (view.name === 'play-review') {
      document.title = 'Repaso de Fallos | AutoQuiz Industrial';
    } else if (view.name === 'play-emergency') {
      document.title = 'Parada de Emergencia (60s) | AutoQuiz Industrial';
    } else if (view.name === 'encyclopedia') {
      document.title = 'Enciclopedia Técnica | AutoQuiz Industrial';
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

        return {
          ...prev,
          xp: prev.xp + (isCorrect ? 25 : 5),
          totalAnswered: prev.totalAnswered + 1,
          totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
          bestStreak: Math.max(prev.bestStreak, currentStreak),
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

  const reviewQuestions = useMemo(
    () =>
      progress.wrongQuestionIds
        .map((id) => QUESTION_BY_ID[id])
        .filter((q): q is Question => Boolean(q)),
    // Snapshot only when entering review view so clearing wrongQuestionIds mid-session doesn't shift array indices
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [view.name === 'play-review']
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

        {view.name === 'play-module' && (() => {
          const mod = MODULE_BY_ID[view.moduleId];
          if (!mod) return null;
          return (
            <QuizSessionView
              key={mod.id}
              title={`${mod.code} · ${mod.title}`}
              subtitle={mod.subtitle}
              questions={mod.questions}
              onRecordAnswer={handleRecordAnswer}
              onCompleteSession={(pct, stars) => handleCompleteModule(mod.id, pct, stars)}
              onExit={() => handleNavigate({ name: 'dashboard' })}
              onOpenGlossary={openGlossaryById}
            />
          );
        })()}

        {view.name === 'play-review' && (
          <QuizSessionView
            key="review-session"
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
            <strong>AutoQuiz Industrial</strong> · Proyecto educativo abierto de Automatización y Robótica
          </span>
          <span>Ilustraciones vectoriales SVG libres · Progreso guardado localmente en tu navegador</span>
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

      {/* Native <dialog> — Project Info, Asset Override Note & Reset Progress */}
      <HmiDialog
        open={infoOpen}
        title="Acerca de AutoQuiz Industrial"
        subtitle="v1.0 · Zona 1 Activa"
        onClose={() => setInfoOpen(false)}
      >
        <p style={{ marginTop: 0, color: 'var(--text-secondary)' }}>
          Entrenador web educativo de código abierto inspirado en el temario completo de Automatización Industrial,
          PLCs, SCADA y Robótica. Funciona 100 % en el navegador (listo para GitHub Pages) y guarda tu avance en{' '}
          <code>localStorage</code>.
        </p>

        <dl className="spec-list">
          <div className="spec-item">
            <dt>Banco gráfico abierto y extensible</dt>
            <dd>
              Esta versión pública emplea esquemas e ilustraciones vectoriales SVG 100 % originales. La arquitectura
              incorpora un registro (<code>src/data/assetOverrides.ts</code>) preparado para sustituir cualquier esquema
              por fotografías reales si un centro educativo autoriza su uso.
            </dd>
          </div>
          <div className="spec-item">
            <dt>Atajos de teclado</dt>
            <dd>
              En preguntas tipo test visual puedes pulsar <kbd>1</kbd>–<kbd>4</kbd> para responder rápido y{' '}
              <kbd>Enter</kbd> para pasar al siguiente reto.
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
