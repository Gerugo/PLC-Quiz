import { useMemo } from 'react';
import { Award, BrainCircuit, Code2, Play } from 'lucide-react';
import { ALL_QUESTIONS, AVAILABLE_ZONES } from '../data/curriculum';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { PYTHON_BLITZ_QUESTIONS } from '../data/modules/pythonRetos';
import { ALL_PYTHON_LESSONS } from '../data/pythonCourse';
import { SKILLS } from '../data/skills';
import type { AppView, UserProgress } from '../types/game';
import { computeSkillMastery, countExploredQuestions } from '../utils/adaptiveEngine';
import { getOperatorRank } from '../utils/storage';

interface ProgressViewProps {
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
}

export function ProgressView({ progress, onNavigate }: ProgressViewProps) {
  const rank = getOperatorRank(progress.xp);
  const accuracyPct =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;
  const xpProgressPct = rank.nextXp
    ? Math.min(100, Math.round(((progress.xp - rank.minXp) / (rank.nextXp - rank.minXp)) * 100))
    : 100;

  const allTrackedQuestions = useMemo(
    () => [...ALL_QUESTIONS, ...PYTHON_BLITZ_QUESTIONS],
    []
  );

  const skillMasteries = useMemo(
    () => computeSkillMastery(allTrackedQuestions, progress),
    [allTrackedQuestions, progress]
  );

  const groupedByZone = useMemo(() => {
    const groups = AVAILABLE_ZONES.map((zone) => ({
      id: zone.id,
      title: zone.shortTitle,
      items: skillMasteries.filter((sm) => sm.skill.zoneId === zone.id),
    }));
    const pythonItems = skillMasteries.filter((sm) => sm.skill.zoneId === 'python-ot');
    if (pythonItems.length > 0) {
      groups.push({
        id: 'python-ot',
        title: 'Python OT · Retos de Código',
        items: pythonItems,
      });
    }
    return groups;
  }, [skillMasteries]);

  const exploredCount = useMemo(
    () => countExploredQuestions(ALL_QUESTIONS, progress),
    [progress]
  );

  const pythonDoneCount = useMemo(
    () =>
      ALL_PYTHON_LESSONS.filter((l) => progress.completedPythonLessonIds.includes(l.id)).length,
    [progress.completedPythonLessonIds]
  );
  const pythonPct = Math.round((pythonDoneCount / ALL_PYTHON_LESSONS.length) * 100);

  return (
    <div className="container">
      <div className="page-intro">
        <h1>Mi Progreso y Competencias</h1>
        <p>Seguimiento detallado de tu evolución, dominio por subtemas y recomendaciones del motor adaptativo.</p>
      </div>

      <section className="rank-banner" aria-label="Resumen de rango y estadísticas">
        <div>
          <span className="spotlight-pill">
            <Award size={14} aria-hidden="true" />
            {rank.code}
          </span>
          <h2 style={{ margin: '0 0 0.35rem', fontSize: '1.5rem', fontWeight: 800 }}>
            {rank.title}
          </h2>
          <p style={{ margin: '0 0 0.9rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            {rank.nextXp
              ? `Llevas ${progress.xp} XP · Te faltan ${rank.nextXp - progress.xp} XP para el siguiente nivel.`
              : `Has alcanzado el rango máximo con ${progress.xp} XP.`}
          </p>
          <div
            className="progress-bar progress-bar--wide"
            role="progressbar"
            aria-label="Progreso de experiencia hacia el siguiente nivel"
            aria-valuenow={xpProgressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="progress-bar__fill" style={{ inlineSize: `${xpProgressPct}%` }} />
          </div>
        </div>

        <div className="kpi-row">
          <div className="kpi-tile">
            <strong>{accuracyPct}%</strong>
            <span>Precisión global</span>
          </div>
          <div className="kpi-tile">
            <strong>
              {exploredCount}/{ALL_QUESTIONS.length}
            </strong>
            <span>Retos explorados</span>
          </div>
          <div className="kpi-tile">
            <strong>{progress.bestStreak}</strong>
            <span>Mejor racha</span>
          </div>
          <div className="kpi-tile">
            <strong>
              {progress.unlockedGlossaryIds.length}/{GLOSSARY_ENTRIES.length}
            </strong>
            <span>Enciclopedia 3D</span>
          </div>
        </div>
      </section>

      <section className="py-progress-strip" aria-label="Avance en el curso Python OT">
        <div className="py-progress-strip__info">
          <div className="py-progress-strip__title">
            <Code2 size={18} aria-hidden="true" />
            <strong>Curso Python OT · Completo (Fase 1 + Fase 2)</strong>
            <span className="py-progress-strip__count">
              {pythonDoneCount}/{ALL_PYTHON_LESSONS.length} lecciones ({pythonPct}%)
            </span>
          </div>
          <div
            className="progress-bar progress-bar--wide"
            role="progressbar"
            aria-label="Progreso en el curso Python OT"
            aria-valuenow={pythonPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-bar__fill"
              style={{ inlineSize: `${Math.max(pythonPct, pythonDoneCount > 0 ? 6 : 0)}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          className="btn-3d btn-3d--green"
          onClick={() => onNavigate({ name: 'python-home' })}
        >
          <Play size={15} aria-hidden="true" fill="currentColor" />
          Ir a Python OT
        </button>
      </section>

      <section className="skills-card" aria-labelledby="skills-heading">
        <div className="path-section-head" style={{ marginBlockEnd: 0 }}>
          <div>
            <h2 id="skills-heading" style={{ margin: '0 0 0.25rem', fontSize: '1.2rem' }}>
              Diagnóstico de Educación Inteligente ({SKILLS.length} Competencias)
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              El juego refuerza automáticamente las competencias marcadas en rojo o ámbar en todas las zonas.
            </p>
          </div>
          <button
            type="button"
            className="btn-3d btn-3d--violet"
            onClick={() => onNavigate({ name: 'play-adaptive', sessionNonce: Date.now() })}
          >
            <BrainCircuit size={17} aria-hidden="true" />
            <Play size={14} aria-hidden="true" fill="currentColor" />
            Entrenar puntos débiles
          </button>
        </div>

        {groupedByZone.map(({ id, title, items }) => (
          <div key={id} className="skills-zone-group">
            <h3 className="skills-zone-title">
              <span>{title}</span>
              <span className="skills-zone-count">{items.length} competencias</span>
            </h3>

            <div className="skills-grid">
              {items.map((sm) => {
                const label =
                  sm.status === 'new'
                    ? 'Sin evaluar'
                    : sm.status === 'weak'
                      ? `Reforzar · ${sm.masteryPct}%`
                      : sm.status === 'developing'
                        ? `En progreso · ${sm.masteryPct}%`
                        : `Dominado · ${sm.masteryPct}%`;

                return (
                  <div key={sm.skill.id} className={`skill-tile skill-tile--${sm.status}`}>
                    <div className="skill-tile__top">
                      <span className="skill-tile__name">{sm.skill.shortLabel}</span>
                      <span className="skill-tile__badge">{label}</span>
                    </div>
                    <div className="progress-bar" aria-hidden="true">
                      <div
                        className={`progress-bar__fill ${
                          sm.status === 'weak'
                            ? 'progress-bar__fill--rose'
                            : sm.status === 'developing'
                              ? 'progress-bar__fill--brand'
                              : ''
                        }`}
                        style={{ inlineSize: `${sm.masteryPct < 0 ? 0 : sm.masteryPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
