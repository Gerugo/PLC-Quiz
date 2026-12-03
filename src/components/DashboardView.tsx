import {
  AlertTriangle,
  BookOpen,
  Compass,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { AVAILABLE_MODULES, MODULES, ZONES } from '../data/curriculum';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import type { AppView, UserProgress } from '../types/game';
import { getOperatorRank } from '../utils/storage';
import { ComponentVisual } from './visuals/ComponentVisual';

interface DashboardViewProps {
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
  onToggleFreeMode: (freeMode: boolean) => void;
}

export function DashboardView({ progress, onNavigate, onToggleFreeMode }: DashboardViewProps) {
  const rank = getOperatorRank(progress.xp);
  const accuracyPct =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  const xpProgressPct = rank.nextXp
    ? Math.min(100, Math.round(((progress.xp - rank.minXp) / (rank.nextXp - rank.minXp)) * 100))
    : 100;

  const isModuleUnlocked = (moduleId: string): boolean => {
    if (progress.freeMode) return true;
    const idx = AVAILABLE_MODULES.findIndex((m) => m.id === moduleId);
    if (idx <= 0) return true;
    const prevId = AVAILABLE_MODULES[idx - 1].id;
    return (progress.moduleResults[prevId]?.bestScorePct ?? 0) >= 60;
  };

  return (
    <div className="container">
      <section className="hero-panel" aria-labelledby="hero-heading">
        <div>
          <span className="eyebrow">
            <ShieldCheck size={15} aria-hidden="true" />
            Entrenador Visual · Automatización y Robótica Industrial
          </span>
          <h1 id="hero-heading">Aprende a leer la planta como un ingeniero de automatización</h1>
          <p className="hero-panel__lead">
            Identifica aparamenta dentro de un cuadro eléctrico interactivo, empareja sensores con sus principios físicos,
            ordena la pirámide CIM y resuelve casos reales de taller. Diseñado siguiendo el temario completo de
            Automatización y Robótica.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onNavigate({ name: 'play-module', moduleId: 'cuadro-electrico' })}
            >
              <Play size={17} aria-hidden="true" />
              Empezar por Cuadro Eléctrico
            </button>
            <button
              type="button"
              className="btn btn--emergency"
              onClick={() => onNavigate({ name: 'play-emergency' })}
            >
              <AlertTriangle size={17} aria-hidden="true" />
              Parada de Emergencia (60s)
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => onNavigate({ name: 'play-review' })}
            >
              <RotateCcw size={17} aria-hidden="true" />
              Repasar Fallos ({progress.wrongQuestionIds.length})
            </button>
          </div>
        </div>

        <aside className="telemetry-box" aria-label="Telemetría del operador">
          <div>
            <div className="rank-header">
              <span className="rank-title">{rank.title}</span>
              <span className="rank-code">{rank.code}</span>
            </div>
            <p className="module-meta" style={{ margin: '0.25rem 0 0.55rem' }}>
              {rank.nextXp
                ? `${progress.xp} / ${rank.nextXp} XP para el siguiente rango`
                : `${progress.xp} XP · Rango máximo alcanzado`}
            </p>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Progreso al siguiente rango de operador"
              aria-valuenow={xpProgressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="progress-fill" style={{ inlineSize: `${xpProgressPct}%` }} />
            </div>
          </div>

          <div className="kpi-grid">
            <div className="kpi-card">
              <span className="kpi-card__val">{accuracyPct}%</span>
              <span className="kpi-card__label">Precisión</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-card__val">{progress.bestStreak}</span>
              <span className="kpi-card__label">Mejor racha</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-card__val">
                {progress.unlockedGlossaryIds.length}/{GLOSSARY_ENTRIES.length}
              </span>
              <span className="kpi-card__label">Enciclopedia</span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => onNavigate({ name: 'encyclopedia' })}
          >
            <BookOpen size={16} aria-hidden="true" />
            Explorar Enciclopedia de Componentes
          </button>
        </aside>
      </section>

      {/* Campaign vs Free mode toggle */}
      <div className="mode-bar">
        <div className="mode-bar__info">
          <Compass size={18} aria-hidden="true" />
          <span>
            {progress.freeMode
              ? 'Modo Libre activo: accede a cualquier módulo disponible en el orden que prefieras.'
              : 'Modo Campaña activo: supera cada semana con ≥ 60% para desbloquear la siguiente.'}
          </span>
        </div>
        <div className="segmented-toggle" role="group" aria-label="Modo de navegación del temario">
          <button
            type="button"
            aria-pressed={progress.freeMode}
            onClick={() => onToggleFreeMode(true)}
          >
            Modo Libre
          </button>
          <button
            type="button"
            aria-pressed={!progress.freeMode}
            onClick={() => onToggleFreeMode(false)}
          >
            Modo Campaña
          </button>
        </div>
      </div>

      {/* Zones & Modules */}
      {ZONES.map((zone) => {
        const zoneModules = MODULES.filter((m) => m.zoneId === zone.id);
        const isLiveZone = zoneModules.some((m) => m.status === 'available');

        return (
          <section key={zone.id} className="zone-section" aria-labelledby={`zone-${zone.id}`}>
            <div className="zone-header">
              <h2 id={`zone-${zone.id}`}>{zone.title}</h2>
              <span className={`zone-period ${isLiveZone ? 'zone-period--live' : ''}`}>
                {zone.period}
              </span>
            </div>
            <p className="zone-desc">{zone.description}</p>

            <div className="module-grid">
              {zoneModules.map((mod) => {
                const res = progress.moduleResults[mod.id];
                const unlocked = mod.status === 'available' && isModuleUnlocked(mod.id);
                const isSoon = mod.status === 'coming-soon';

                return (
                  <div key={mod.id} className="module-card-wrap">
                    <article
                      className={`module-card ${
                        isSoon
                          ? 'module-card--soon'
                          : unlocked
                            ? 'module-card--available'
                            : 'module-card--locked'
                      }`}
                    >
                      <div className="module-card__top">
                        <span className="module-code">
                          {mod.code} · {mod.weekLabel}
                        </span>
                        {!isSoon && (
                          <span
                            className="star-row"
                            aria-label={`${res?.stars ?? 0} de 3 estrellas obtenidas`}
                          >
                            {[1, 2, 3].map((n) => (
                              <Star
                                key={n}
                                size={16}
                                aria-hidden="true"
                                fill={(res?.stars ?? 0) >= n ? 'currentColor' : 'none'}
                              />
                            ))}
                          </span>
                        )}
                      </div>

                      <ComponentVisual visualId={mod.visualId} label={mod.title} compact />

                      <div>
                        <h3>{mod.title}</h3>
                        <p className="module-card__sub">{mod.subtitle}</p>
                      </div>

                      <div className="topic-chips">
                        {mod.syllabusTopics.map((topic) => (
                          <span key={topic} className="topic-chip">
                            {topic}
                          </span>
                        ))}
                      </div>

                      <div className="module-card__footer">
                        <span className="module-meta">
                          {isSoon
                            ? 'En hoja de ruta'
                            : res
                              ? `Mejor: ${res.bestScorePct}% · ${mod.questions.length} retos`
                              : `${mod.questions.length} retos · ~${mod.estimatedMinutes} min`}
                        </span>

                        {isSoon ? (
                          <span className="difficulty-badge">Próximamente</span>
                        ) : unlocked ? (
                          <button
                            type="button"
                            className="btn btn--primary"
                            onClick={() => onNavigate({ name: 'play-module', moduleId: mod.id })}
                          >
                            <Play size={15} aria-hidden="true" />
                            {res ? 'Rejugar' : 'Jugar'}
                          </button>
                        ) : (
                          <button type="button" className="btn btn--ghost" disabled>
                            <Lock size={15} aria-hidden="true" />
                            Bloqueado
                          </button>
                        )}
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
