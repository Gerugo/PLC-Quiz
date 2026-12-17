import { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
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
} from '../data/pythonCourse';
import { PYTHON_BLITZ_QUESTIONS } from '../data/modules/pythonRetos';
import type { AppView, UserProgress } from '../types/game';
import { pythonRunner } from '../utils/pythonRunner';

interface PythonCourseViewProps {
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
  onOpenCheatsheet: () => void;
}

export function PythonCourseView({
  progress,
  onNavigate,
  onOpenCheatsheet,
}: PythonCourseViewProps) {
  const [activePhase, setActivePhase] = useState<1 | 2>(() => {
    const phase1Ids = AVAILABLE_PYTHON_MODULES.filter((m) => m.phase === 1).flatMap((m) =>
      m.lessons.map((l) => l.id)
    );
    const phase1AllDone = phase1Ids.every((id) =>
      progress.completedPythonLessonIds.includes(id)
    );
    return phase1AllDone ? 2 : 1;
  });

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

  const phaseModules = useMemo(
    () => AVAILABLE_PYTHON_MODULES.filter((m) => m.phase === activePhase),
    [activePhase]
  );

  const nextLesson = useMemo(() => {
    const phaseLessons = phaseModules.flatMap((m) => m.lessons);
    return (
      phaseLessons.find((l) => !completedSet.has(l.id)) ??
      ALL_PYTHON_LESSONS.find((l) => !completedSet.has(l.id)) ??
      phaseLessons[0] ??
      ALL_PYTHON_LESSONS[0]
    );
  }, [phaseModules, completedSet]);

  const totalPct = Math.round((completedCount / ALL_PYTHON_LESSONS.length) * 100);

  return (
    <div className="container">
      {/* Top Spotlight Banner */}
      <section className="play-spotlight py-hero" aria-labelledby="py-hero-title">
        <div>
          <span className="spotlight-pill">
            <Sparkles size={14} aria-hidden="true" />
            Curso completo · 28 lecciones + Gemelo Digital + Python 3 real
          </span>
          <h1 id="py-hero-title">Python OT: de cero a Modbus, OPC UA y Robótica</h1>
          <p>
            Aprende <strong>desde cero absoluto</strong> hasta programar un PLC Modbus virtual, publicar en MQTT,
            supervisar nodos OPC UA y mover una célula Pick &amp; Place animada en tiempo real con tu código Python.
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
                : `Continuar (${nextLesson.code})`}
            </button>

            <button
              type="button"
              className="btn-3d btn-3d--violet"
              onClick={() =>
                onNavigate({ name: 'play-python-blitz', sessionNonce: Date.now() })
              }
            >
              <Zap size={17} aria-hidden="true" />
              Retos rápidos ({PYTHON_BLITZ_QUESTIONS.length})
            </button>

            <button
              type="button"
              className="btn-3d btn-3d--neutral"
              onClick={() => onNavigate({ name: 'python-sandbox' })}
            >
              <Terminal size={17} aria-hidden="true" />
              Laboratorio libre
            </button>

            <button
              type="button"
              className="btn-3d btn-3d--neutral"
              onClick={onOpenCheatsheet}
            >
              <BookMarked size={17} aria-hidden="true" />
              Chuleta Python ↔ PLC
            </button>
          </div>
        </div>

        <div className="py-hero-card" aria-label="Resumen de avance en Python OT">
          <div className="py-hero-card__code" aria-hidden="true">
            <span className="py-code-cmt"># Gemelo Digital conectado a tu código</span>
            <code>import planta_sim</code>
            <code>plc = planta_sim.ModbusPLC()</code>
            <code>robot = planta_sim.RobotCelda()</code>
            <code>robot.mover(160, 50, 10)</code>
            <span className="py-code-out">▶ Pieza paletizada · Coil Q1 ON</span>
          </div>

          <div className="py-hero-card__progress">
            <div className="py-hero-card__progress-row">
              <strong>Tu progreso Python OT</strong>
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

      {/* Phase 1 / Phase 2 Switcher */}
      <section aria-labelledby="py-path-heading">
        <div className="path-section-head">
          <div>
            <h2 id="py-path-heading">Itinerario Paso a Paso</h2>
            <p style={{ margin: '0.2rem 0 0', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Todas las lecciones están abiertas: sigue el orden guiado o salta directamente a redes y robótica.
            </p>
          </div>
        </div>

        <div className="zone-switcher" role="group" aria-label="Fases del curso Python OT">
          <button
            type="button"
            className={`zone-tab ${activePhase === 1 ? 'zone-tab--active' : ''}`}
            aria-pressed={activePhase === 1}
            onClick={() => setActivePhase(1)}
          >
            <span>Fase 1 · Desde cero a Planta (P0–P3)</span>
            <span className="zone-tab__count">16 lecciones</span>
          </button>

          <button
            type="button"
            className={`zone-tab ${activePhase === 2 ? 'zone-tab--active' : ''}`}
            aria-pressed={activePhase === 2}
            onClick={() => setActivePhase(2)}
          >
            <span>Fase 2 · Redes OT, Robótica y Gemelo Digital (P4–P6)</span>
            <span className="zone-tab__count">12 lecciones</span>
            <span className="zone-tab__new">Nuevo</span>
          </button>
        </div>

        <div className="py-modules-stack">
          {phaseModules.map((mod) => {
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
    </div>
  );
}
