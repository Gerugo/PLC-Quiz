import { Activity } from 'lucide-react';
import type { DigitalTwinSnapshot, TwinVisualMode } from '../types/python';

interface PythonDigitalTwinProps {
  mode: TwinVisualMode;
  twin?: DigitalTwinSnapshot;
}

const MODE_LABELS: Record<TwinVisualMode, string> = {
  tank: 'Gemelo Digital · Depósito y Sensórica',
  conveyor: 'Gemelo Digital · Línea y Enclavamiento',
  modbus: 'Gemelo Digital · PLC Modbus / MQTT / OPC UA',
  robot: 'Gemelo Digital · Célula Robot Pick & Place',
  vision: 'Gemelo Digital · Cámara de Visión Artificial',
};

export function PythonDigitalTwin({ mode, twin }: PythonDigitalTwinProps) {
  return (
    <section className="py-twin" aria-label={MODE_LABELS[mode]}>
      <div className="py-twin__head">
        <Activity size={15} aria-hidden="true" />
        <span>{MODE_LABELS[mode]}</span>
        <span className="py-twin__live">
          {twin ? 'Conectado a tu código' : 'Pulsa Ejecutar para simular'}
        </span>
      </div>

      <div className="py-twin__body">
        {mode === 'tank' && <TankTwin twin={twin} />}
        {mode === 'conveyor' && <ConveyorTwin twin={twin} />}
        {mode === 'modbus' && <ModbusTwin twin={twin} />}
        {mode === 'robot' && <RobotTwin twin={twin} />}
        {mode === 'vision' && <VisionTwin twin={twin} />}
      </div>
    </section>
  );
}

function TankTwin({ twin }: { twin?: DigitalTwinSnapshot }) {
  const t = twin?.tank;
  const rawNivel = t?.nivel ?? (t?.temperatura !== null && t?.temperatura !== undefined ? Math.min(100, Math.max(0, t.temperatura)) : 45);
  const clampedNivel = Math.max(0, Math.min(100, rawNivel));
  const liquidH = Math.round((clampedNivel / 100) * 102);
  const liquidY = 132 - liquidH;

  const isAlarm =
    t?.alarma === true ||
    t?.estado === 'HILO ROTO' ||
    t?.estado === 'SOBRECARGA' ||
    t?.estado === 'ALARMA';
  const badgeText =
    t?.estado ??
    t?.accion ??
    (t?.alarma === true ? 'ALARMA' : t?.alarma === false ? 'NORMAL' : 'EN ESPERA');

  const fillColor = isAlarm ? '#ef4444' : t?.accion === 'VACIAR' ? '#f59e0b' : '#0ea5e9';

  return (
    <div className="py-twin-grid">
      <svg viewBox="0 0 260 156" className="py-twin-svg" role="img" aria-label={`Depósito al ${Math.round(clampedNivel)}%, estado ${badgeText}`}>
        <rect width="260" height="156" rx="10" fill="#0f172a" />
        {/* Tank vessel */}
        <rect x="34" y="24" width="96" height="112" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
        {/* Animated liquid */}
        <rect
          x="38"
          y={liquidY}
          width="88"
          height={liquidH}
          rx="6"
          fill={fillColor}
          opacity="0.88"
          style={{ transition: 'all 320ms ease' }}
        />
        {/* Scale ticks */}
        {[20, 50, 80].map((mark) => {
          const y = 132 - Math.round((mark / 100) * 102);
          return (
            <g key={mark}>
              <line x1="34" y1={y} x2="46" y2={y} stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="16" y={y + 3} fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono, monospace">
                {mark}
              </text>
            </g>
          );
        })}
        <text x="82" y="84" textAnchor="middle" fill="#ffffff" fontSize="15" fontFamily="JetBrains Mono, monospace" fontWeight="800">
          {t?.nivel !== null && t?.nivel !== undefined
            ? `${Math.round(t.nivel * 10) / 10}%`
            : t?.temperatura !== null && t?.temperatura !== undefined
              ? `${Math.round(t.temperatura * 10) / 10}°C`
              : '--'}
        </text>

        {/* Status lamp & telemetry cards */}
        <circle cx="196" cy="40" r="14" fill={isAlarm ? '#ef4444' : twin ? '#22c55e' : '#475569'} />
        <circle cx="196" cy="40" r="19" fill="none" stroke={isAlarm ? '#fca5a5' : '#86efac'} strokeWidth="1.5" opacity={twin ? 0.7 : 0.2} />
        <text x="196" y="74" textAnchor="middle" fill={isAlarm ? '#fca5a5' : '#e2e8f0'} fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="800">
          {badgeText}
        </text>
        <rect x="148" y="88" width="96" height="46" rx="7" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
        <text x="196" y="106" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono, monospace">
          SEÑAL CAMPO
        </text>
        <text x="196" y="124" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          {t?.corriente_ma !== null && t?.corriente_ma !== undefined
            ? `${t.corriente_ma} mA`
            : t?.voltios !== null && t?.voltios !== undefined
              ? `${t.voltios} V`
              : t?.temperatura !== null && t?.temperatura !== undefined
                ? `${t.temperatura} °C`
                : 'Simulador listo'}
        </text>
      </svg>
    </div>
  );
}

function ConveyorTwin({ twin }: { twin?: DigitalTwinSnapshot }) {
  const c = twin?.conveyor;
  const running = c?.arrancar === true;
  const blocked = c?.arrancar === false || c?.seta_pulsada === true || c?.puerta_cerrada === false;
  const oee = c?.oee_pct;

  return (
    <div className="py-twin-grid">
      <svg viewBox="0 0 260 156" className="py-twin-svg" role="img" aria-label={`Línea industrial ${running ? 'en marcha' : blocked ? 'detenida' : 'en espera'}`}>
        <rect width="260" height="156" rx="10" fill="#0f172a" />
        {/* Stack light (3-color industrial beacon) */}
        <rect x="208" y="24" width="24" height="62" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
        <circle cx="220" cy="38" r="7" fill={blocked ? '#ef4444' : '#334155'} />
        <circle cx="220" cy="55" r="7" fill={!running && !blocked ? '#f59e0b' : '#334155'} />
        <circle cx="220" cy="72" r="7" fill={running || (oee !== null && oee !== undefined && oee >= 70) ? '#22c55e' : '#334155'} />
        <rect x="217" y="86" width="6" height="44" fill="#64748b" />

        {/* Conveyor belt */}
        <rect x="20" y="96" width="172" height="22" rx="11" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
        <circle cx="34" cy="107" r="6" fill="#94a3b8" />
        <circle cx="178" cy="107" r="6" fill="#94a3b8" />
        {/* Boxes on belt */}
        <rect x={running ? 56 : 44} y="68" width="32" height="26" rx="4" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.5" style={{ transition: 'all 320ms ease' }} />
        <rect x={running ? 116 : 104} y="68" width="32" height="26" rx="4" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="1.5" style={{ transition: 'all 320ms ease' }} />

        {/* Top status badge */}
        <rect x="20" y="18" width="172" height="36" rx="7" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
        <text x="106" y="40" textAnchor="middle" fill={running ? '#4ade80' : blocked ? '#fca5a5' : '#38bdf8'} fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="800">
          {oee !== null && oee !== undefined
            ? `OEE TURNO: ${oee}%`
            : running
              ? 'MARCHA SEGURA: ON'
              : blocked
                ? 'ENCLAVAMIENTO: STOP'
                : 'LISTO PARA EJECUTAR'}
        </text>
      </svg>
    </div>
  );
}

function ModbusTwin({ twin }: { twin?: DigitalTwinSnapshot }) {
  const regs = twin?.modbus.regs ?? { '40001': 685, '40002': 84, '40003': 1450 };
  const coils = twin?.modbus.coils ?? { '1': false, '2': false, '3': false, '4': false };
  const mqtt = twin?.mqtt ?? [];
  const opc = twin?.opcua ?? {};

  return (
    <div className="py-twin-panel">
      <div className="py-twin-row">
        <div className="py-twin-block">
          <span className="py-twin-label">PLC Modbus · Holding Registers</span>
          <div className="py-chip-grid">
            {Object.entries(regs).slice(0, 4).map(([addr, val]) => (
              <span key={addr} className="py-reg-chip">
                <em>{addr}</em>
                <strong>{val}</strong>
              </span>
            ))}
          </div>
        </div>

        <div className="py-twin-block">
          <span className="py-twin-label">Salidas Digitales (Coils)</span>
          <div className="py-chip-grid">
            {Object.entries(coils).map(([addr, on]) => (
              <span key={addr} className={`py-coil-chip ${on ? 'py-coil-chip--on' : ''}`}>
                <span className="py-coil-dot" aria-hidden="true" />
                Q{addr}: {on ? 'ON' : 'OFF'}
              </span>
            ))}
          </div>
        </div>
      </div>

      {Object.keys(opc).length > 0 && (
        <div className="py-twin-block">
          <span className="py-twin-label">Nodos OPC UA</span>
          <div className="py-opc-list">
            {Object.entries(opc).map(([k, v]) => (
              <span key={k} className="py-opc-chip">
                <code>{k.replace('ns=2;s=', '')}</code> = <strong>{v}</strong>
              </span>
            ))}
          </div>
        </div>
      )}

      {mqtt.length > 0 && (
        <div className="py-twin-block">
          <span className="py-twin-label">Broker MQTT (último publicado)</span>
          {mqtt.slice(-2).map((m, idx) => (
            <div key={idx} className="py-mqtt-line">
              <span className="py-mqtt-topic">{m.topic}</span>
              <code>{m.payload}</code>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function RobotTwin({ twin }: { twin?: DigitalTwinSnapshot }) {
  const r = twin?.robot ?? {
    x: 20,
    y: 20,
    z: 80,
    pinza_cerrada: false,
    lleva_pieza: false,
    pieza_pos: [60, 130] as [number, number],
    destino_pos: [160, 50] as [number, number],
    trayectoria: [{ x: 20, y: 20, z: 80, pinza: false }],
    handshake: { pieza_lista: true, robot_ocupado: false, ciclo_fin: false },
  };

  // Map 0..200 cell coords to SVG 20..240 x 16..140
  const sx = (x: number) => 24 + (x / 200) * 212;
  const sy = (y: number) => 140 - (y / 200) * 120;

  const pathPoints = r.trayectoria.map((pt) => `${sx(pt.x).toFixed(1)},${sy(pt.y).toFixed(1)}`).join(' ');
  const atTarget =
    Math.hypot(r.pieza_pos[0] - r.destino_pos[0], r.pieza_pos[1] - r.destino_pos[1]) <= 12 &&
    !r.lleva_pieza;

  return (
    <div className="py-twin-panel">
      <svg viewBox="0 0 260 156" className="py-twin-svg" role="img" aria-label={`Célula robot en (${Math.round(r.x)}, ${Math.round(r.y)}), pinza ${r.pinza_cerrada ? 'cerrada' : 'abierta'}`}>
        <rect width="260" height="156" rx="10" fill="#0f172a" />
        {/* Subtle coordinate grid */}
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v} opacity="0.22">
            <line x1={sx(v)} y1="16" x2={sx(v)} y2="140" stroke="#64748b" strokeWidth="1" />
            <line x1="24" y1={sy(v)} x2="236" y2={sy(v)} stroke="#64748b" strokeWidth="1" />
          </g>
        ))}

        {/* Pick origin pad */}
        <rect x={sx(60) - 16} y={sy(130) - 12} width="32" height="24" rx="4" fill="#1e293b" stroke="#94a3b8" strokeDasharray="3 2" />
        <text x={sx(60)} y={sy(130) + 22} textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          PICK (60,130)
        </text>

        {/* Palet destination pad */}
        <rect
          x={sx(160) - 18}
          y={sy(50) - 14}
          width="36"
          height="28"
          rx="5"
          fill={atTarget ? '#064e3b' : '#1e293b'}
          stroke={atTarget ? '#4ade80' : '#38bdf8'}
          strokeWidth="2"
        />
        <text x={sx(160)} y={sy(50) + 24} textAnchor="middle" fill={atTarget ? '#4ade80' : '#7dd3fc'} fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          PALET (160,50)
        </text>

        {/* Trajectory trail */}
        {r.trayectoria.length > 1 && (
          <polyline
            points={pathPoints}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.4"
            strokeDasharray="5 3"
          />
        )}

        {/* Workpiece */}
        <rect
          x={sx(r.pieza_pos[0]) - 8}
          y={sy(r.pieza_pos[1]) - 8}
          width="16"
          height="16"
          rx="3"
          fill={atTarget ? '#22c55e' : '#f59e0b'}
          stroke="#ffffff"
          strokeWidth="1.5"
        />

        {/* Robot TCP head */}
        <circle
          cx={sx(r.x)}
          cy={sy(r.y)}
          r="10"
          fill={r.pinza_cerrada ? '#0ea5e9' : 'rgba(14,165,233,0.22)'}
          stroke="#38bdf8"
          strokeWidth="2.5"
        />
        <circle cx={sx(r.x)} cy={sy(r.y)} r="3" fill="#ffffff" />

        {/* Live coordinates readout */}
        <text x="12" y="14" fill="#cbd5e1" fontSize="8" fontFamily="JetBrains Mono, monospace">
          TCP ({Math.round(r.x)}, {Math.round(r.y)}, Z={Math.round(r.z)}) · Pinza: {r.pinza_cerrada ? 'CERRADA' : 'ABIERTA'}
        </text>
      </svg>

      <div className="py-chip-grid">
        <span className={`py-coil-chip ${r.handshake.pieza_lista ? 'py-coil-chip--on' : ''}`}>
          <span className="py-coil-dot" aria-hidden="true" />
          PIEZA_LISTA
        </span>
        <span className={`py-coil-chip ${r.handshake.robot_ocupado ? 'py-coil-chip--amber' : ''}`}>
          <span className="py-coil-dot" aria-hidden="true" />
          ROBOT_OCUPADO
        </span>
        <span className={`py-coil-chip ${r.handshake.ciclo_fin ? 'py-coil-chip--on' : ''}`}>
          <span className="py-coil-dot" aria-hidden="true" />
          CICLO_FIN
        </span>
      </div>
    </div>
  );
}

function VisionTwin({ twin }: { twin?: DigitalTwinSnapshot }) {
  const items = twin?.vision ?? [];

  return (
    <div className="py-twin-grid">
      <svg viewBox="0 0 260 156" className="py-twin-svg" role="img" aria-label={`Cámara de visión artificial con ${items.length} detecciones`}>
        <rect width="260" height="156" rx="10" fill="#09111f" />
        {/* Camera crosshair */}
        <line x1="130" y1="12" x2="130" y2="144" stroke="#1e293b" strokeWidth="1" />
        <line x1="12" y1="78" x2="248" y2="78" stroke="#1e293b" strokeWidth="1" />
        <text x="14" y="18" fill="#38bdf8" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          CAM_INSPECCION · TOLERANCIA 400–600 px
        </text>

        {items.length === 0 ? (
          <text x="130" y="84" textAnchor="middle" fill="#64748b" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Pulsa Ejecutar para inspeccionar piezas
          </text>
        ) : (
          items.map((p) => {
            const cx = 24 + (Math.min(200, Math.max(0, p.x)) / 200) * 212;
            const cy = 28 + (Math.min(200, Math.max(0, p.y)) / 200) * 110;
            const size = Math.max(14, Math.min(34, Math.sqrt(p.area) * 1.1));
            const color = p.ok ? '#22c55e' : '#ef4444';
            return (
              <g key={p.id}>
                <rect
                  x={cx - size / 2}
                  y={cy - size / 2}
                  width={size}
                  height={size}
                  rx="3"
                  fill={color}
                  fillOpacity="0.18"
                  stroke={color}
                  strokeWidth="2"
                  strokeDasharray={p.ok ? undefined : '4 2'}
                />
                <circle cx={cx} cy={cy} r="2.5" fill={color} />
                <text x={cx} y={cy - size / 2 - 4} textAnchor="middle" fill={color} fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="800">
                  {p.id} · {p.ok ? 'OK' : 'NOK'}
                </text>
              </g>
            );
          })
        )}
      </svg>
    </div>
  );
}
