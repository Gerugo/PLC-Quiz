import { useEffect, useMemo } from 'react';
import {
  Check,
  Clock,
  Code2,
  Play,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import {
  ALL_PYTHON_LESSONS,
  AVAILABLE_PYTHON_MODULES,
  PYTHON_MODULES,
} from '../data/pythonCourse';
import type { AppView, UserProgress } from '../types/game';
import { pythonRunner } from '../utils/pythonRunner';

interface PythonCourseViewProps {
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
}

export function PythonCourseView({ progress, onNavigate }: PythonCourseViewProps) {
  // Start warming up Pyodide quietly in the background only when entering Python OT
  useEffect(() => {
    pythonRunner.preload();
  }, []);

  const completedSet = useMemo(
    () => new Set(progress.completedPythonLessonIds),
    [progress.completedPythonLessonIds]
  );

  const completedCount = useMemo(
    () => ALL_PYTHON_LESSONS.filter((l) => completedSet.has(l.id)).length,
    [completedSet]
  );

  const nextLesson = useMemo(
    () => ALL_PYTHON_LESSONS.find((l) => !completedSet.has(l.id)) ?? ALL_PYTHON_LESSONS[0],
    [completedSet]
  );

  const upcomingModules = PYTHON_MODULES.filter((m) => m.status === 'coming-soon');
  const totalPct = Math.round((completedCount / ALL_PYTHON_LESSONS.length) * 100);

  return (
    <div className="container">
      {/* Top Spotlight Banner */}
      <section className="play-spotlight py-hero" aria-labelledby="py-hero-title">
        <div>
          <span className="spotlight-pill">
            <Sparkles size={14} aria-hidden="true" />
            Curso interactivo desde cero · Python 3 real en tu navegador
          </span>
          <h1 id="py-hero-title">Python OT: de cero a Automatización y Robótica</h1>
          <p>
            Pensado para aprender <strong>sin experiencia previa en programación</strong>. Cada lección explica un
            concepto en 2 minutos, lo conecta con PLCs y sensores reales y te deja escribir y ejecutar Python de verdad
            con corrección automática.
          </p>

          <div className="spotlight-actions">
            <button
              type="button"
              className="btn-3d btn-3d--green"
              onClick={() => onNavigate({ name: 'python-lesson', lessonId: nextLesson.id })}
            >
              <Play size={18} aria-hidden="true" fill="currentColor" />
              {completedCount === 0
                ? `Empezar desde cero (${nextLesson.code})`
                : `Continuar (${nextLesson.code} · ${nextLesson.title})`}
            </button>

            <button
              type="button"
              className="btn-3d btn-3d--neutral"
              onClick={() => onNavigate({ name: 'python-sandbox' })}
            >
              <Terminal size={17} aria-hidden="true" />
              Laboratorio libre
            </button>
          </div>
        </div>

        <div className="py-hero-card" aria-label="Resumen de avance en Python OT">
          <div className="py-hero-card__code" aria-hidden="true">
            <span className="py-code-cmt"># Tu primer script industrial</span>
            <code>voltios = 6.5</code>
            <code>temp = (voltios / 10) * 100</code>
            <code>print(f"Horno: {'{temp}'} C")</code>
            <span className="py-code-out">▶ Horno: 65.0 C</span>
          </div>

          <div className="py-hero-card__progress">
            <div className="py-hero-card__progress-row">
              <strong>Tu progreso Fase 1</strong>
              <span>
                {completedCount}/{ALL_PYTHON_LESSONS.length} lecciones ({totalPct}%)
              </span>
            </div>
            <div
              className="progress-bar progress-bar--wide"
              role="progressbar"
              aria-label="Progreso total del curso Python OT"
              aria-valuenow={totalPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="progress-bar__fill"
                style={{ inlineSize: `${Math.max(totalPct, completedCount > 0 ? 6 : 0)}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-step Modules (P0 to P3) */}
      <section aria-labelledby="py-path-heading">
        <div className="path-section-head">
          <div>
            <h2 id="py-path-heading">Fase 1 · Fundamentos de Python para Planta (P0–P3)</h2>
            <p style={{ margin: '0.2rem 0 0', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Todas las lecciones están abiertas: puedes seguir el orden recomendado o saltar a practicar cualquier tema.
            </p>
          </div>
        </div>

        <div className="py-modules-stack">
          {AVAILABLE_PYTHON_MODULES.map((mod) => {
            const modDone = mod.lessons.filter((l) => completedSet.has(l.id)).length;
            const modPct = Math.round((modDone / mod.lessons.length) * 100);

            return (
              <article key={mod.id} className="py-module-card">
                <div className="py-module-card__head">
                  <div className="py-module-badge" data-accent={mod.accent}>
                    <Code2 size={18} aria-hidden="true" />
                    <span>{mod.code}</span>
                  </div>
                  <div className="py-module-card__meta">
                    <span className="py-module-level">{mod.levelLabel}</span>
                    <h3>{mod.title}</h3>
                    <p>{mod.subtitle}</p>
                  </div>
                  <div className="py-module-card__stat">
                    <span>
                      {modDone}/{mod.lessons.length} completadas
                    </span>
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-label={`Avance en ${mod.title}`}
                      aria-valuenow={modPct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="progress-bar__fill"
                        style={{ inlineSize: `${modPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="py-lesson-list">
                  {mod.lessons.map((lesson) => {
                    const isDone = completedSet.has(lesson.id);
                    const isNext = lesson.id === nextLesson.id;

                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        className={`py-lesson-row ${isDone ? 'py-lesson-row--done' : ''} ${isNext ? 'py-lesson-row--next' : ''}`}
                        onClick={() => onNavigate({ name: 'python-lesson', lessonId: lesson.id })}
                      >
                        <span className="py-lesson-row__icon" aria-hidden="true">
                          {isDone ? <Check size={16} strokeWidth={3} /> : lesson.code}
                        </span>

                        <span className="py-lesson-row__text">
                          <strong>{lesson.title}</strong>
                          <span>{lesson.summary}</span>
                        </span>

                        <span className="py-lesson-row__tags">
                          <span className="py-mini-pill">
                            <Clock size={12} aria-hidden="true" />
                            {lesson.durationMinutes} min
                          </span>
                          <span className="py-mini-pill py-mini-pill--xp">
                            <Zap size={12} aria-hidden="true" />
                            +{lesson.xpReward} XP
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Upcoming Phase 2 Roadmap */}
      <section className="roadmap-strip" aria-labelledby="py-roadmap-title">
        <h2 id="py-roadmap-title">Próxima Fase 2 · Python Industrial Avanzado (P4–P6)</h2>
        <p className="roadmap-strip__sub">
          En cuanto domines las bases de Fase 1, desbloquearemos los módulos avanzados de comunicaciones y robótica:
        </p>
        <div className="roadmap-pills">
          {upcomingModules.map((mod) => (
            <div key={mod.id} className="roadmap-item">
              <span>
                {mod.code} · {mod.levelLabel}
              </span>
              <strong>{mod.title}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
