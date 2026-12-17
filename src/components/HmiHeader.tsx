import {
  Award,
  BookOpen,
  Code2,
  Compass,
  Cpu,
  Flame,
  Info,
  Moon,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import type { AppView, UserProgress } from '../types/game';

interface HmiHeaderProps {
  view: AppView;
  progress: UserProgress;
  onNavigate: (view: AppView) => void;
  onToggleSound: () => void;
  onToggleTheme: () => void;
  onOpenInfo: () => void;
}

export function HmiHeader({
  view,
  progress,
  onNavigate,
  onToggleSound,
  onToggleTheme,
  onOpenInfo,
}: HmiHeaderProps) {
  const wrongCount = progress.wrongQuestionIds.length;

  return (
    <header className="top-nav">
      <a href="#main-content" className="skip-link visually-hidden">
        Saltar al contenido principal
      </a>
      <div className="container top-nav__inner">
        <button
          type="button"
          className="brand-mark"
          onClick={() => onNavigate({ name: 'dashboard' })}
          aria-label="Inicio de AutoQuiz Industrial"
        >
          <span className="brand-mark__badge" aria-hidden="true">
            <Cpu size={21} />
          </span>
          <span className="brand-mark__name">AutoQuiz</span>
        </button>

        <nav className="nav-tabs" aria-label="Principal">
          <button
            type="button"
            className={`nav-tab ${view.name === 'dashboard' ? 'nav-tab--active' : ''}`}
            onClick={() => onNavigate({ name: 'dashboard' })}
            aria-current={view.name === 'dashboard' ? 'page' : undefined}
          >
            <Compass size={17} aria-hidden="true" />
            <span>Jugar</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${view.name === 'python-home' ? 'nav-tab--active' : ''}`}
            onClick={() => onNavigate({ name: 'python-home' })}
            aria-current={view.name === 'python-home' ? 'page' : undefined}
          >
            <Code2 size={17} aria-hidden="true" />
            <span>Python OT</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${view.name === 'challenges' ? 'nav-tab--active' : ''}`}
            onClick={() => onNavigate({ name: 'challenges' })}
            aria-current={view.name === 'challenges' ? 'page' : undefined}
          >
            <Trophy size={17} aria-hidden="true" />
            <span>Retos</span>
            {wrongCount > 0 && (
              <span className="nav-tab__dot" aria-label={`${wrongCount} fallos pendientes`}>
                {wrongCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className={`nav-tab ${view.name === 'encyclopedia' ? 'nav-tab--active' : ''}`}
            onClick={() => onNavigate({ name: 'encyclopedia' })}
            aria-current={view.name === 'encyclopedia' ? 'page' : undefined}
          >
            <BookOpen size={17} aria-hidden="true" />
            <span>Enciclopedia</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${view.name === 'progress' ? 'nav-tab--active' : ''}`}
            onClick={() => onNavigate({ name: 'progress' })}
            aria-current={view.name === 'progress' ? 'page' : undefined}
          >
            <Award size={17} aria-hidden="true" />
            <span>Mi Progreso</span>
          </button>
        </nav>

        <div className="nav-stats">
          <span className="stat-pill stat-pill--streak" title="Mejor racha">
            <Flame size={15} aria-hidden="true" />
            {progress.bestStreak}
          </span>
          <span className="stat-pill stat-pill--xp" title="Puntos de experiencia">
            <Zap size={15} aria-hidden="true" />
            {progress.xp}
          </span>

          <button
            type="button"
            className="round-icon-btn"
            onClick={onToggleSound}
            aria-label={progress.soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
            aria-pressed={progress.soundEnabled}
          >
            {progress.soundEnabled ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="round-icon-btn"
            onClick={onToggleTheme}
            aria-label={progress.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          >
            {progress.theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="round-icon-btn"
            onClick={onOpenInfo}
            aria-label="Información y opciones"
          >
            <Info size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
