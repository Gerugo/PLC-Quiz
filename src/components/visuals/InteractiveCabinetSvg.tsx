import { Check, X } from 'lucide-react';
import type { CabinetHotspotId } from '../../types/game';

interface HotspotMeta {
  id: CabinetHotspotId;
  code: string;
  realName: string;
  zone: 'fuerza' | 'control' | 'seguridad';
  // Percentage bounds matching the 640x400 SVG coordinate space
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

export const CABINET_HOTSPOTS: HotspotMeta[] = [
  // Fila superior izquierda: FUERZA 400V AC
  { id: 'magnetotermico', code: 'F1', realName: 'Interruptor Magnetotérmico', zone: 'fuerza', leftPct: 6.2, topPct: 16.5, widthPct: 9.2, heightPct: 24.5 },
  { id: 'diferencial', code: 'F2', realName: 'Interruptor Diferencial (30 mA)', zone: 'fuerza', leftPct: 16.5, topPct: 16.5, widthPct: 10.5, heightPct: 24.5 },
  { id: 'guardamotor', code: 'F3', realName: 'Guardamotor', zone: 'fuerza', leftPct: 28.2, topPct: 16.5, widthPct: 10.5, heightPct: 24.5 },
  { id: 'contactor', code: 'KM1', realName: 'Contactor de Potencia', zone: 'fuerza', leftPct: 40.0, topPct: 16.5, widthPct: 11.2, heightPct: 24.5 },

  // Fila superior derecha: CONTROL 24V DC
  { id: 'fuente-24v', code: 'PS1', realName: 'Fuente 24V DC', zone: 'control', leftPct: 55.2, topPct: 16.5, widthPct: 13.0, heightPct: 24.5 },
  { id: 'fusible-electronico', code: 'EF1', realName: 'Fusible Electrónico 24V', zone: 'control', leftPct: 69.5, topPct: 16.5, widthPct: 11.5, heightPct: 24.5 },

  // Carril intermedio: PLC + Switch + Termostato
  { id: 'plc', code: 'PLC', realName: 'PLC (Autómata Programable)', zone: 'control', leftPct: 8.0, topPct: 48.0, widthPct: 27.5, heightPct: 24.0 },
  { id: 'switch', code: 'SW1', realName: 'Switch Ethernet Industrial', zone: 'control', leftPct: 39.0, topPct: 48.0, widthPct: 16.5, heightPct: 24.0 },
  { id: 'termostato', code: 'TH1', realName: 'Termostato de Cuadro', zone: 'control', leftPct: 60.0, topPct: 49.0, widthPct: 13.5, heightPct: 22.0 },

  // Carril inferior: Bornas Tierra + Repartidores
  { id: 'bornas-tierra', code: 'X-PE', realName: 'Bornas de Tierra (PE)', zone: 'control', leftPct: 22.0, topPct: 77.5, widthPct: 20.0, heightPct: 14.5 },
  { id: 'repartidores', code: 'X24', realName: 'Repartidores +24V / 0V', zone: 'control', leftPct: 46.5, topPct: 77.5, widthPct: 24.5, heightPct: 14.5 },

  // Panel lateral / Puerta: Seta Emergencia (exact match to SVG x=550, y=182, w=74, h=84 on 640x400)
  { id: 'seta-emergencia', code: 'ES1', realName: 'Seta de Emergencia', zone: 'seguridad', leftPct: 85.9, topPct: 45.5, widthPct: 11.6, heightPct: 21.0 },
];

interface InteractiveCabinetSvgProps {
  targetId: CabinetHotspotId;
  selectedId: CabinetHotspotId | null;
  locked: boolean;
  hintZone?: 'fuerza' | 'control' | 'seguridad';
  onSelect: (id: CabinetHotspotId) => void;
}

export function InteractiveCabinetSvg({
  targetId,
  selectedId,
  locked,
  hintZone,
  onSelect,
}: InteractiveCabinetSvgProps) {
  return (
    <div className="cabinet-inspector">
      <div className="cabinet-inspector__canvas">
        <svg
          aria-hidden="true"
          viewBox="0 0 640 400"
          className="cabinet-inspector__svg"
        >
          {/* Steel cabinet shell */}
          <rect x="6" y="6" width="526" height="388" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="3" />
          <rect x="16" y="16" width="506" height="368" rx="6" fill="#131e30" stroke="#334155" strokeWidth="1.5" />

          {/* Zone Highlights (Force vs Control) */}
          <rect
            x="28"
            y="26"
            width="304"
            height="146"
            rx="6"
            fill={hintZone === 'fuerza' ? 'rgba(245, 158, 11, 0.12)' : 'rgba(245, 158, 11, 0.04)'}
            stroke="#f59e0b"
            strokeWidth={hintZone === 'fuerza' ? '2' : '1'}
            strokeDasharray="6 4"
          />
          <text x="38" y="44" fill="#fde68a" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            CIRCUITO DE FUERZA · 400V / 230V AC
          </text>

          <rect
            x="342"
            y="26"
            width="172"
            height="146"
            rx="6"
            fill={hintZone === 'control' ? 'rgba(56, 189, 248, 0.12)' : 'rgba(56, 189, 248, 0.04)'}
            stroke="#38bdf8"
            strokeWidth={hintZone === 'control' ? '2' : '1'}
            strokeDasharray="6 4"
          />
          <text x="352" y="44" fill="#7dd3fc" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ALIMENTACIÓN 24V DC
          </text>

          {/* Slotted cable ducts */}
          <rect x="28" y="176" width="486" height="12" rx="2" fill="#1e293b" stroke="#475569" />
          <rect x="28" y="294" width="486" height="12" rx="2" fill="#1e293b" stroke="#475569" />

          {/* 3 DIN Rails */}
          <rect x="34" y="108" width="474" height="10" fill="#64748b" />
          <rect x="34" y="236" width="474" height="10" fill="#64748b" />
          <rect x="34" y="336" width="474" height="10" fill="#64748b" />

          {/* ---- TOP LEFT COMPONENTS (FUERZA) ---- */}
          {/* Magnetotermico */}
          <rect x="42" y="68" width="54" height="94" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          <rect x="52" y="82" width="34" height="16" rx="2" fill="#0f172a" />
          <text x="69" y="94" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="JetBrains Mono, monospace">C16</text>
          <rect x="55" y="112" width="28" height="18" rx="2" fill="#1e293b" />

          {/* Diferencial */}
          <rect x="108" y="68" width="64" height="94" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          <rect x="116" y="80" width="30" height="18" rx="2" fill="#0f172a" />
          <text x="131" y="92" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="JetBrains Mono, monospace">30mA</text>
          <rect x="150" y="80" width="16" height="18" rx="2" fill="#f59e0b" />
          <text x="158" y="93" textAnchor="middle" fill="#0f172a" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="800">T</text>
          <rect x="122" y="112" width="36" height="18" rx="2" fill="#0284c7" />

          {/* Guardamotor */}
          <rect x="184" y="68" width="64" height="94" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="194" y="78" width="18" height="16" rx="2" fill="#ef4444" />
          <rect x="218" y="78" width="18" height="16" rx="2" fill="#10b981" />
          <circle cx="216" cy="126" r="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
          <line x1="216" y1="126" x2="226" y2="116" stroke="#f59e0b" strokeWidth="2.5" />

          {/* Contactor */}
          <rect x="259" y="68" width="66" height="94" rx="4" fill="#475569" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="292" y="84" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontFamily="JetBrains Mono, monospace">L1 L2 L3</text>
          <rect x="274" y="98" width="36" height="24" rx="3" fill="#0ea5e9" />
          <text x="292" y="114" textAnchor="middle" fill="#0f172a" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="800">A1-A2</text>
          <text x="292" y="152" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontFamily="JetBrains Mono, monospace">T1 T2 T3</text>

          {/* ---- TOP RIGHT COMPONENTS (ALIMENTACIÓN) ---- */}
          {/* Fuente 24V */}
          <rect x="356" y="68" width="78" height="94" rx="4" fill="#334155" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="395" y="90" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">230V~</text>
          <text x="395" y="106" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="800">→ 24V=</text>
          <circle cx="378" cy="132" r="4.5" fill="#10b981" />
          <text x="388" y="135" fill="#6ee7b7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">DC OK</text>

          {/* Fusible Electrónico */}
          <rect x="448" y="68" width="68" height="94" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <circle cx={460 + i * 14} cy="92" r="3.5" fill={i === 2 ? '#ef4444' : '#10b981'} />
              <rect x={456 + i * 14} y="108" width="8" height="16" rx="1" fill="#475569" />
            </g>
          ))}
          <text x="482" y="148" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="JetBrains Mono, monospace">4CH 24V</text>

          {/* ---- MIDDLE RAIL (PLC + SWITCH + TERMOSTATO) ---- */}
          {/* PLC */}
          <rect x="54" y="196" width="170" height="90" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={70 + i * 19} cy="210" r="3" fill={i % 2 === 0 ? '#10b981' : '#334155'} />
          ))}
          <rect x="66" y="224" width="64" height="34" rx="3" fill="#0f172a" />
          <circle cx="78" cy="235" r="3.5" fill="#10b981" />
          <text x="86" y="238" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono, monospace">RUN</text>
          <circle cx="78" cy="249" r="3.5" fill="#f59e0b" />
          <text x="86" y="252" fill="#fde68a" fontSize="8" fontFamily="JetBrains Mono, monospace">CPU</text>
          <rect x="142" y="224" width="68" height="34" rx="3" fill="#0c4a6e" />
          <text x="176" y="245" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="800">I/O CPU</text>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={70 + i * 19} cy="272" r="3" fill={i === 1 || i === 5 ? '#f59e0b' : '#334155'} />
          ))}

          {/* Switch Industrial */}
          <rect x="252" y="196" width="102" height="90" rx="5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.8" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={264 + i * 21} y="214" width="15" height="16" rx="1.5" fill="#0f172a" stroke="#64748b" />
              <circle cx={271 + i * 21} cy="210" r="2.2" fill="#10b981" />
              <rect x={264 + i * 21} y="248" width="15" height="16" rx="1.5" fill="#0f172a" stroke="#64748b" />
              <circle cx={271 + i * 21} cy="244" r="2.2" fill={i < 2 ? '#f59e0b' : '#334155'} />
            </g>
          ))}
          <text x="303" y="278" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">RJ45 · OT</text>

          {/* Termostato */}
          <rect x="388" y="200" width="80" height="82" rx="5" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" />
          <circle cx="428" cy="238" r="22" fill="#0284c7" stroke="#0f172a" strokeWidth="2" />
          <line x1="428" y1="238" x2="440" y2="226" stroke="#ffffff" strokeWidth="3" />
          <text x="428" y="274" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">0–60°C</text>

          {/* ---- BOTTOM RAIL (BORNAS & REPARTIDORES) ---- */}
          {/* Feed-through grey terminals (context) */}
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={56 + i * 18} y="314" width="14" height="52" rx="2" fill="#94a3b8" stroke="#334155" />
          ))}
          {/* PE Ground green-yellow terminals */}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={146 + i * 23} y="314" width="19" height="52" rx="2" fill="#eab308" stroke="#15803d" strokeWidth="1.5" />
              <rect x={146 + i * 23} y="330" width="19" height="20" fill="#16a34a" />
            </g>
          ))}
          {/* Potential distributors Red + Black */}
          <rect x="302" y="314" width="70" height="52" rx="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
          <text x="337" y="344" textAnchor="middle" fill="#ffffff" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="800">+24V</text>
          <rect x="382" y="314" width="70" height="52" rx="4" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
          <text x="417" y="344" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="800">0V</text>

          {/* ---- EXTERIOR DOOR PANEL (SETA EMERGENCIA) ---- */}
          <rect x="540" y="130" width="94" height="190" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <text x="587" y="150" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">PUERTA</text>
          <rect x="550" y="182" width="74" height="84" rx="8" fill="#facc15" stroke="#a16207" strokeWidth="2" />
          <circle cx="587" cy="224" r="24" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" />
          <circle cx="587" cy="224" r="16" fill="#ef4444" />
        </svg>

        {/* Accessible semantic button overlay for mouse & keyboard interaction */}
        {CABINET_HOTSPOTS.map((spot) => {
          const isTarget = spot.id === targetId;
          const isSelected = spot.id === selectedId;
          let stateClass = '';
          if (locked) {
            if (isTarget) stateClass = 'cabinet-hotspot--correct';
            else if (isSelected && !isTarget) stateClass = 'cabinet-hotspot--wrong';
            else stateClass = 'cabinet-hotspot--dim';
          }

          return (
            <button
              key={spot.id}
              type="button"
              disabled={locked}
              className={`cabinet-hotspot ${stateClass}`}
              style={{
                left: `${spot.leftPct}%`,
                top: `${spot.topPct}%`,
                width: `${spot.widthPct}%`,
                height: `${spot.heightPct}%`,
              }}
              aria-label={
                locked
                  ? `${spot.realName}${isTarget ? ' (Respuesta correcta)' : ''}`
                  : `Seleccionar componente ${spot.code} en zona de ${spot.zone}`
              }
              onClick={() => onSelect(spot.id)}
            >
              <span className="cabinet-hotspot__badge">
                {locked && isTarget && <Check size={12} aria-hidden="true" />}
                {locked && isSelected && !isTarget && <X size={12} aria-hidden="true" />}
                <span>{locked && (isTarget || isSelected) ? spot.realName : spot.code}</span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="cabinet-inspector__hint">
        Haz clic (o navega con <kbd>Tab</kbd> + <kbd>Enter</kbd>) directamente sobre el componente correcto dentro del armario.
      </p>
    </div>
  );
}
