import { useMemo, useState } from 'react';
import { Eye, EyeOff, Lock, Search } from 'lucide-react';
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
  'PLC y CNC',
  'Redes y Protocolos',
  'Seguridad e Industria 4.0',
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
      <div className="path-section-head">
        <div>
          <h1 style={{ margin: '0 0 0.25rem', fontSize: 'clamp(1.45rem, 3vw, 1.9rem)', fontWeight: 800 }}>
            Enciclopedia 3D
          </h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
            {unlockedIds.length} de {GLOSSARY_ENTRIES.length} fichas descubiertas jugando · Haz clic en cualquiera para ver su principio físico.
          </p>
        </div>

        <button
          type="button"
          className="btn-3d btn-3d--neutral"
          aria-pressed={revealAll}
          onClick={() => setRevealAll((r) => !r)}
        >
          {revealAll ? <Eye size={16} aria-hidden="true" /> : <EyeOff size={16} aria-hidden="true" />}
          <span>{revealAll ? 'Ver todas' : 'Solo descubiertas'}</span>
        </button>
      </div>

      <div className="gallery-toolbar">
        <div className="search-pill">
          <Search size={17} aria-hidden="true" color="var(--text-muted)" />
          <label htmlFor="encyclopedia-search" className="visually-hidden">
            Buscar componente, sensor o principio físico
          </label>
          <input
            id="encyclopedia-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar diferencial, PLC, CNC, PROFINET, OPC UA, LOTO, SIL, Cobot…"
          />
        </div>

        <div className="nav-tabs" role="group" aria-label="Filtrar por categoría">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`nav-tab ${category === cat ? 'nav-tab--active' : ''}`}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="celebration-card">
          <p style={{ margin: 0 }}>No encontramos fichas para "{query}".</p>
        </div>
      ) : (
        <div className="gallery-grid">
          {filtered.map((entry) => {
            const isUnlocked = unlockedSet.has(entry.id);
            const canOpen = revealAll || isUnlocked;

            return (
              <button
                key={entry.id}
                type="button"
                disabled={!canOpen}
                className={`gallery-card ${!isUnlocked && !revealAll ? 'gallery-card--locked' : ''}`}
                onClick={() => onSelectEntry(entry)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <span className="gallery-card__cat">{entry.category}</span>
                  {!isUnlocked && !revealAll && <Lock size={14} aria-label="Bloqueada" />}
                </div>

                {canOpen ? (
                  <>
                    <ComponentVisual visualId={entry.visualId} label={entry.name} compact />
                    <h3>{entry.name}</h3>
                    <p>{entry.shortSummary}</p>
                  </>
                ) : (
                  <div style={{ paddingBlock: '1.5rem', textAlign: 'center', width: '100%' }}>
                    <Lock size={28} style={{ marginInline: 'auto', marginBlockEnd: '0.5rem' }} aria-hidden="true" />
                    <h3>Por descubrir</h3>
                    <p>Juega el módulo para desbloquear esta lámina.</p>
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
