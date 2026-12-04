import {
  AlertTriangle,
  BookOpen,
  BrainCircuit,
  Cpu,
  Info,
  LayoutGrid,
  Moon,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import type { AppView, UserProgress } from '../types/game';
import { GLOSSARY_ENTRIES } from '../data/glossary';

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
  const unlockedCount = progress.unlockedGlossaryIds.length;

  return (
    <header className="hmi-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Saltar al contenido principal
      </a>
      <div className="container hmi-header__inner">
        <button
          type="button"
          className="brand-btn"
          onClick={() => onNavigate({ name: 'dashboard' })}
          aria-label="Ir al Mapa de Planta de AutoQuiz Industrial"
        >
          <span className="brand-btn__icon" aria-hidden="true">
            <Cpu size={20} />
          </span>
          <span>
            <span className="brand-btn__title">AutoQuiz Industrial</span>
            <span className="brand-btn__status">
              <span className="led-dot" aria-hidden="true" />
              HMI v2.0 · EDUCACIÓN INTELIGENTE
            </span>
          </span>
        </button>

        <nav className="hmi-nav" aria-label="Principal">
          <button
            type="button"
            className={`nav-pill ${view.name === 'dashboard' || view.name === 'play-module' ? 'nav-pill--active' : ''}`}
            onClick={() => onNavigate({ name: 'dashboard' })}
            aria-current={view.name === 'dashboard' ? 'page' : undefined}
          >
            <LayoutGrid size={16} aria-hidden="true" />
            <span>Mapa</span>
          </button>

          <button
            type="button"
            className={`nav-pill nav-pill--smart ${view.name === 'play-adaptive' ? 'nav-pill--active' : ''}`}
            onClick={() => onNavigate({ name: 'play-adaptive', sessionNonce: Date.now() })}
            aria-current={view.name === 'play-adaptive' ? 'page' : undefined}
          >
            <BrainCircuit size={16} aria-hidden="true" />
            <span>Plan IA</span>
          </button>

          <button
            type="button"
            className={`nav-pill nav-pill--alert ${view.name === 'play-emergency' ? 'nav-pill--active' : ''}`}
            onClick={() => onNavigate({ name: 'play-emergency' })}
            aria-current={view.name === 'play-emergency' ? 'page' : undefined}
          >
            <AlertTriangle size={16} aria-hidden="true" />
            <span>Contrarreloj</span>
          </button>

          <button
            type="button"
            className={`nav-pill ${view.name === 'play-review' ? 'nav-pill--active' : ''}`}
            onClick={() => onNavigate({ name: 'play-review', sessionNonce: Date.now() })}
            aria-current={view.name === 'play-review' ? 'page' : undefined}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Fallos</span>
            <span className={`nav-pill__badge ${wrongCount > 0 ? 'nav-pill__badge--warn' : ''}`}>
              {wrongCount}
            </span>
          </button>

          <button
            type="button"
            className={`nav-pill ${view.name === 'encyclopedia' ? 'nav-pill--active' : ''}`}
            onClick={() => onNavigate({ name: 'encyclopedia' })}
            aria-current={view.name === 'encyclopedia' ? 'page' : undefined}
          >
            <BookOpen size={16} aria-hidden="true" />
            <span>Enciclopedia</span>
            <span className="nav-pill__badge">
              {unlockedCount}/{GLOSSARY_ENTRIES.length}
            </span>
          </button>
        </nav>

        <div className="hmi-tools">
          <span className="xp-chip" aria-label={`Experiencia acumulada: ${progress.xp} XP`}>
            <Zap size={14} aria-hidden="true" />
            {progress.xp} XP
          </span>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleSound}
            aria-label={progress.soundEnabled ? 'Silenciar efectos HMI' : 'Activar efectos HMI'}
            aria-pressed={progress.soundEnabled}
          >
            {progress.soundEnabled ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={progress.theme === 'dark' ? 'Cambiar a tema claro Blueprint' : 'Cambiar a tema oscuro HMI'}
          >
            {progress.theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onOpenInfo}
            aria-label="Información del proyecto, imágenes y reinicio de progreso"
          >
            <Info size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
