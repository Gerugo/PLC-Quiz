import { useMemo } from 'react';
import { BrainCircuit, Check, Lock, Play, Sparkles, Star } from 'lucide-react';
import { AVAILABLE_MODULES, MODULES } from '../data/curriculum';
import type { AppView, UserProgress } from '../types/game';
import { countExploredQuestions } from '../utils/adaptiveEngine';
import { ComponentVisual } from './visuals/ComponentVisual';

interface DashboardViewProps {
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
  onToggleFreeMode: (freeMode: boolean) => void;
}

export function DashboardView({ progress, onNavigate, onToggleFreeMode }: DashboardViewProps) {
  const isModuleUnlocked = (moduleId: string): boolean => {
    if (progress.freeMode) return true;
    const idx = AVAILABLE_MODULES.findIndex((m) => m.id === moduleId);
    if (idx <= 0) return true;
    const prevId = AVAILABLE_MODULES[idx - 1].id;
    return (progress.moduleResults[prevId]?.bestScorePct ?? 0) >= 60;
  };

  // Pick the best recommended module to highlight in the top spotlight card
  const spotlightModule = useMemo(() => {
    for (const mod of AVAILABLE_MODULES) {
      const explored = countExploredQuestions(mod.questions, progress);
      if (explored < mod.questions.length) return mod;
    }
    return AVAILABLE_MODULES[0];
  }, [progress]);

  const upcomingModules = MODULES.filter((m) => m.status === 'coming-soon');

  return (
    <div className="container">
      {/* Clean 1-click Play Spotlight */}
      <section className="play-spotlight" aria-labelledby="spotlight-title">
        <div>
          <span className="spotlight-pill">
            <Sparkles size={14} aria-hidden="true" />
            Siguiente paso recomendado · {spotlightModule.weekLabel}
          </span>
          <h1 id="spotlight-title">{spotlightModule.title}</h1>
          <p>{spotlightModule.subtitle}</p>
          <div className="spotlight-actions">
            <button
              type="button"
              className="btn-3d btn-3d--green"
              onClick={() =>
                onNavigate({
                  name: 'play-module',
                  moduleId: spotlightModule.id,
                  sessionNonce: Date.now(),
                })
              }
            >
              <Play size={18} aria-hidden="true" fill="currentColor" />
              Jugar ahora (10 retos)
            </button>

            <button
              type="button"
              className="btn-3d btn-3d--violet"
              onClick={() => onNavigate({ name: 'play-adaptive', sessionNonce: Date.now() })}
            >
              <BrainCircuit size={18} aria-hidden="true" />
              Plan IA · Puntos débiles
            </button>
          </div>
        </div>

        <div className="spotlight-visual">
          <ComponentVisual visualId={spotlightModule.visualId} label={spotlightModule.title} />
        </div>
      </section>

      {/* Clean Learning Path */}
      <section aria-labelledby="path-heading">
        <div className="path-section-head">
          <h2 id="path-heading">Ruta de Aprendizaje · Zona 1</h2>
          <div className="mode-switch" role="group" aria-label="Modo de acceso">
            <button
              type="button"
              aria-pressed={progress.freeMode}
              onClick={() => onToggleFreeMode(true)}
            >
              Acceso libre
            </button>
            <button
              type="button"
              aria-pressed={!progress.freeMode}
              onClick={() => onToggleFreeMode(false)}
            >
              Por niveles
            </button>
          </div>
        </div>

        <div className="learning-path">
          {AVAILABLE_MODULES.map((mod, idx) => {
            const res = progress.moduleResults[mod.id];
            const unlocked = isModuleUnlocked(mod.id);
            const explored = countExploredQuestions(mod.questions, progress);
            const pctExplored = Math.round((explored / mod.questions.length) * 100);
            const completed = (res?.bestScorePct ?? 0) >= 70;

            return (
              <article
                key={mod.id}
                className={`path-node ${!unlocked ? 'path-node--locked' : ''}`}
              >
                <div className="node-step">
                  <div className={`node-circle ${completed ? 'node-circle--done' : ''}`}>
                    {completed ? <Check size={24} strokeWidth={3} aria-hidden="true" /> : `0${idx + 1}`}
                  </div>
                  <div className="node-stars" aria-label={`${res?.stars ?? 0} de 3 estrellas`}>
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        size={15}
                        aria-hidden="true"
                        fill={(res?.stars ?? 0) >= n ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                </div>

                <ComponentVisual visualId={mod.visualId} label={mod.title} compact />

                <div className="node-body">
                  <h3>{mod.title}</h3>
                  <p>{mod.subtitle}</p>
                  <div className="node-progress">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-label={`Preguntas exploradas en ${mod.title}`}
                      aria-valuenow={pctExplored}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="progress-bar__fill progress-bar__fill--brand"
                        style={{ inlineSize: `${Math.max(pctExplored, explored > 0 ? 6 : 0)}%` }}
                      />
                    </div>
                    <span className="node-progress__label">
                      {explored}/{mod.questions.length} retos
                    </span>
                  </div>
                </div>

                <div>
                  {unlocked ? (
                    <button
                      type="button"
                      className="btn-3d btn-3d--primary"
                      onClick={() =>
                        onNavigate({
                          name: 'play-module',
                          moduleId: mod.id,
                          sessionNonce: Date.now(),
                        })
                      }
                    >
                      <Play size={16} aria-hidden="true" fill="currentColor" />
                      {explored > 0 ? 'Nueva tanda' : 'Empezar'}
                    </button>
                  ) : (
                    <button type="button" className="btn-3d btn-3d--neutral" disabled>
                      <Lock size={16} aria-hidden="true" />
                      Bloqueado
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Compact Upcoming Zones Preview */}
      <section className="roadmap-strip" aria-labelledby="roadmap-title">
        <h2 id="roadmap-title">Próximas Zonas del Temario</h2>
        <p className="roadmap-strip__sub">
          Conforme avances en la Doble Titulación se irán desbloqueando las siguientes zonas:
        </p>
        <div className="roadmap-pills">
          {upcomingModules.map((mod) => (
            <div key={mod.id} className="roadmap-item">
              <span>{mod.weekLabel}</span>
              <strong>{mod.title}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
