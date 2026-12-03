import { useMemo, useState } from 'react';
import { BookOpen, Eye, EyeOff, Lock, Search } from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import type { GlossaryEntry } from '../types/game';
import { ComponentVisual } from './visuals/ComponentVisual';

interface EncyclopediaViewProps {
  unlockedIds: string[];
  onSelectEntry: (entry: GlossaryEntry) => void;
}

const CATEGORIES: Array<'Todos' | GlossaryEntry['category']> = [
  'Todos',
  'Cuadro Eléctrico',
  'Fundamentos',
  'Sensores',
  'Actuadores',
];

export function EncyclopediaView({ unlockedIds, onSelectEntry }: EncyclopediaViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Todos' | GlossaryEntry['category']>('Todos');
  const [revealAll, setRevealAll] = useState(true);

  const unlockedSet = useMemo(() => new Set(unlockedIds), [unlockedIds]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (category !== 'Todos' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.shortSummary.toLowerCase().includes(q) ||
        entry.physicalPrinciple.toLowerCase().includes(q) ||
        entry.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <div className="container">
      <div className="zone-header" style={{ marginBlockEnd: '1rem' }}>
        <div>
          <span className="eyebrow">
            <BookOpen size={14} aria-hidden="true" />
            Catálogo Técnico de Taller
          </span>
          <h1 style={{ margin: 0, fontSize: '1.6rem' }}>Enciclopedia de Componentes Industriales</h1>
        </div>

        <button
          type="button"
          className="btn btn--secondary"
          aria-pressed={revealAll}
          onClick={() => setRevealAll((r) => !r)}
        >
          {revealAll ? <Eye size={16} aria-hidden="true" /> : <EyeOff size={16} aria-hidden="true" />}
          <span>{revealAll ? 'Consulta libre (todas visibles)' : 'Modo descubrimiento (solo desbloqueadas)'}</span>
        </button>
      </div>

      <p className="zone-desc">
        Fichas desbloqueadas jugando: <strong>{unlockedIds.length}</strong> de <strong>{GLOSSARY_ENTRIES.length}</strong>.
        Haz clic en cualquier ficha para inspeccionar su principio físico, aplicación típica y consejo de taller.
      </p>

      <div className="filter-bar">
        <div className="search-field">
          <Search size={17} aria-hidden="true" color="var(--text-muted)" />
          <label htmlFor="encyclopedia-search" className="visually-hidden">
            Buscar componente, sensor o principio físico
          </label>
          <input
            id="encyclopedia-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar sensor, Seebeck, Bourdon, 4-20 mA, PLC…"
          />
        </div>

        <div className="cat-pills" role="group" aria-label="Filtrar por categoría">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`nav-pill ${category === cat ? 'nav-pill--active' : ''}`}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="summary-card">
          <p>No se encontraron fichas para "{query}". Prueba con otro término técnico.</p>
        </div>
      ) : (
        <div className="glossary-grid">
          {filtered.map((entry) => {
            const isUnlocked = unlockedSet.has(entry.id);
            const canOpen = revealAll || isUnlocked;

            return (
              <button
                key={entry.id}
                type="button"
                disabled={!canOpen}
                className={`glossary-card ${!isUnlocked && !revealAll ? 'glossary-card--locked' : ''}`}
                onClick={() => onSelectEntry(entry)}
              >
                <div className="module-card__top">
                  <span className="glossary-card__cat">{entry.category}</span>
                  {!isUnlocked && (
                    <span className="module-meta" title="Aún no desbloqueada en partida">
                      {revealAll ? 'Vista previa' : <Lock size={14} aria-label="Bloqueada" />}
                    </span>
                  )}
                </div>

                {canOpen ? (
                  <>
                    <ComponentVisual visualId={entry.visualId} label={entry.name} compact />
                    <h3>{entry.name}</h3>
                    <p>{entry.shortSummary}</p>
                  </>
                ) : (
                  <div style={{ paddingBlock: '1.5rem', textAlign: 'center' }}>
                    <Lock size={28} style={{ marginInline: 'auto', marginBlockEnd: '0.5rem' }} aria-hidden="true" />
                    <h3>Componente por descubrir</h3>
                    <p>Completa retos del módulo correspondiente para desbloquear esta ficha.</p>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
