import { useMemo, useState } from 'react';
import { BrainCircuit, Check, Lock, Play, Sparkles, Star } from 'lucide-react';
import { AVAILABLE_MODULES, AVAILABLE_ZONES, MODULES } from '../data/curriculum';
import type { AppView, UserProgress } from '../types/game';
import { countExploredQuestions } from '../utils/adaptiveEngine';
import { ComponentVisual } from './visuals/ComponentVisual';

interface DashboardViewProps {
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
  onToggleFreeMode: (freeMode: boolean) => void;
}

export function DashboardView({ progress, onNavigate, onToggleFreeMode }: DashboardViewProps) {
  const [activeZoneId, setActiveZoneId] = useState<string>(() => {
    const hasZona2Activity = AVAILABLE_MODULES.filter((m) => m.zoneId === 'zona-2').some(
      (m) => countExploredQuestions(m.questions, progress) > 0
    );
    const hasZona1Activity = AVAILABLE_MODULES.filter((m) => m.zoneId === 'zona-1').some(
      (m) => countExploredQuestions(m.questions, progress) > 0
    );
    return hasZona2Activity || hasZona1Activity ? 'zona-2' : 'zona-1';
  });

  const activeZone = useMemo(
    () => AVAILABLE_ZONES.find((z) => z.id === activeZoneId) ?? AVAILABLE_ZONES[0],
    [activeZoneId]
  );

  const zoneModules = useMemo(
    () => AVAILABLE_MODULES.filter((m) => m.zoneId === activeZone.id),
    [activeZone.id]
  );

  const zoneStats = useMemo(() => {
    const allZoneQuestions = zoneModules.flatMap((m) => m.questions);
    const explored = countExploredQuestions(allZoneQuestions, progress);
    return { explored, total: allZoneQuestions.length };
  }, [zoneModules, progress]);

  const isModuleUnlocked = (moduleId: string): boolean => {
    if (progress.freeMode) return true;
    const idx = AVAILABLE_MODULES.findIndex((m) => m.id === moduleId);
    if (idx <= 0) return true;
    const prevId = AVAILABLE_MODULES[idx - 1].id;
    return (progress.moduleResults[prevId]?.bestScorePct ?? 0) >= 60;
  };

  // Pick the best recommended module in the selected zone for the top spotlight card
  const spotlightModule = useMemo(() => {
    for (const mod of zoneModules) {
      const explored = countExploredQuestions(mod.questions, progress);
      if (explored < mod.questions.length) return mod;
    }
    return zoneModules[0] ?? AVAILABLE_MODULES[0];
  }, [zoneModules, progress]);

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

      {/* Clean Multi-Zone Learning Path */}
      <section aria-labelledby="path-heading">
        <div className="path-section-head">
          <h2 id="path-heading">Ruta de Aprendizaje</h2>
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

        {/* Zone Switcher Tabs */}
        <div className="zone-switcher" role="group" aria-label="Zonas del temario">
          {AVAILABLE_ZONES.map((zone) => {
            const count = AVAILABLE_MODULES.filter((m) => m.zoneId === zone.id).length;
            const isSelected = zone.id === activeZone.id;
            return (
              <button
                key={zone.id}
                type="button"
                className={`zone-tab ${isSelected ? 'zone-tab--active' : ''}`}
                aria-pressed={isSelected}
                onClick={() => setActiveZoneId(zone.id)}
              >
                <span>{zone.shortTitle}</span>
                <span className="zone-tab__count">{count} temas</span>
                {zone.id === 'zona-2' && <span className="zone-tab__new">Nuevo</span>}
              </button>
            );
          })}
        </div>

        <div className="zone-summary-bar">
          <div>
            <strong>{activeZone.title}</strong>
            <p>{activeZone.description}</p>
          </div>
          <span className="zone-summary-bar__stat">
            {zoneStats.explored}/{zoneStats.total} retos explorados
          </span>
        </div>

        <div className="learning-path">
          {zoneModules.map((mod, idx) => {
            const res = progress.moduleResults[mod.id];
            const unlocked = isModuleUnlocked(mod.id);
            const explored = countExploredQuestions(mod.questions, progress);
            const pctExplored = Math.round((explored / mod.questions.length) * 100);
            const completed = (res?.bestScorePct ?? 0) >= 70;
            const stepBadge =
              activeZone.id === 'zona-2' ? `S${idx + 4}` : `0${idx + 1}`;

            return (
              <article
                key={mod.id}
                className={`path-node ${!unlocked ? 'path-node--locked' : ''}`}
              >
                <div className="node-step">
                  <div className={`node-circle ${completed ? 'node-circle--done' : ''}`}>
                    {completed ? <Check size={24} strokeWidth={3} aria-hidden="true" /> : stepBadge}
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
