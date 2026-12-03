import type { ReactNode } from 'react';
import type { VisualId } from '../../types/game';

export function renderCabinetPartSvg(visualId: VisualId): ReactNode | null {
  switch (visualId) {
    case 'cuadro-fuerza-control':
      return (
        <>
          {/* Cabinet frame */}
          <rect x="24" y="16" width="312" height="178" rx="8" fill="#111c2e" stroke="#334155" strokeWidth="2.5" />
          {/* Left: Fuerza */}
          <rect x="34" y="26" width="142" height="158" rx="5" fill="#1e1718" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 3" />
          <rect x="44" y="34" width="122" height="22" rx="3" fill="#78350f" />
          <text x="105" y="49" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">FUERZA · 400V AC</text>
          {/* DIN rail left */}
          <rect x="42" y="96" width="126" height="10" fill="#64748b" />
          {/* Breakers & Contactor */}
          <rect x="48" y="68" width="26" height="58" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
          <rect x="55" y="88" width="12" height="14" rx="1" fill="#0f172a" />
          <rect x="82" y="68" width="32" height="58" rx="2" fill="#e2e8f0" stroke="#334155" strokeWidth="1.5" />
          <circle cx="98" cy="95" r="8" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
          <rect x="122" y="66" width="38" height="62" rx="2" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="130" y="82" width="22" height="12" fill="#0ea5e9" />
          <text x="105" y="152" textAnchor="middle" fill="#fdba74" fontSize="9.5" fontFamily="Inter, sans-serif">Magnetotérmicos, Guardamotor</text>
          <text x="105" y="166" textAnchor="middle" fill="#fdba74" fontSize="9.5" fontFamily="Inter, sans-serif">Contactores y Variadores</text>

          {/* Right: Control */}
          <rect x="184" y="26" width="142" height="158" rx="5" fill="#0f1f2c" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="5 3" />
          <rect x="194" y="34" width="122" height="22" rx="3" fill="#0c4a6e" />
          <text x="255" y="49" textAnchor="middle" fill="#bae6fd" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">CONTROL · 24V DC</text>
          {/* DIN rail right */}
          <rect x="192" y="96" width="126" height="10" fill="#64748b" />
          {/* PSU + PLC + Switch */}
          <rect x="198" y="68" width="30" height="58" rx="2" fill="#334155" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="213" cy="82" r="3.5" fill="#10b981" />
          <rect x="234" y="68" width="46" height="58" rx="2" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="244" cy="80" r="2.8" fill="#10b981" />
          <circle cx="253" cy="80" r="2.8" fill="#f59e0b" />
          <rect x="242" y="90" width="30" height="14" rx="2" fill="#0f172a" />
          <rect x="286" y="72" width="28" height="50" rx="2" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="292" y="80" width="7" height="7" fill="#0f172a" />
          <rect x="302" y="80" width="7" height="7" fill="#0f172a" />
          <rect x="292" y="92" width="7" height="7" fill="#0f172a" />
          <rect x="302" y="92" width="7" height="7" fill="#0f172a" />
          <text x="255" y="152" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="Inter, sans-serif">Fuente 24V, PLC, Switch OT</text>
          <text x="255" y="166" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="Inter, sans-serif">Relés y Bornas de E/S</text>
        </>
      );

    case 'diferencial':
      return (
        <>
          {/* DIN rail */}
          <rect x="20" y="96" width="320" height="16" fill="#475569" opacity="0.6" />
          {/* Main body */}
          <rect x="118" y="24" width="124" height="160" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          <rect x="128" y="34" width="104" height="24" rx="3" fill="#cbd5e1" />
          {/* Terminals top/bottom */}
          <circle cx="148" cy="46" r="6" fill="#334155" />
          <circle cx="212" cy="46" r="6" fill="#334155" />
          <circle cx="148" cy="170" r="6" fill="#334155" />
          <circle cx="212" cy="170" r="6" fill="#334155" />
          {/* Front label & 30mA spec */}
          <rect x="128" y="64" width="104" height="32" rx="3" fill="#0f172a" />
          <text x="133" y="79" fill="#38bdf8" fontSize="9.2" fontFamily="JetBrains Mono, monospace" fontWeight="700">IΔn = 30mA</text>
          <text x="133" y="91" fill="#94a3b8" fontSize="8.2" fontFamily="JetBrains Mono, monospace">230V~ 40A</text>
          {/* Blue/Amber TEST button */}
          <rect x="202" y="69" width="24" height="22" rx="3" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
          <text x="214" y="84" textAnchor="middle" fill="#0f172a" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="800">T</text>
          {/* Toggle lever */}
          <rect x="140" y="106" width="80" height="44" rx="4" fill="#cbd5e1" stroke="#64748b" />
          <rect x="150" y="114" width="60" height="22" rx="4" fill="#0284c7" stroke="#0c4a6e" strokeWidth="1.5" />
          <text x="180" y="129" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">I · ON</text>
          {/* Toroidal schematic callout on right */}
          <circle cx="296" cy="104" r="24" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <path d="M286 72v64M306 72v64" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="296" y="148" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">I₁ ≠ I₂ → TRIP</text>
          {/* Human safety icon left */}
          <circle cx="64" cy="84" r="10" fill="none" stroke="#10b981" strokeWidth="2" />
          <path d="M48 122c0-12 32-12 32 0" fill="none" stroke="#10b981" strokeWidth="2" />
          <text x="64" y="146" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600">Protección</text>
          <text x="64" y="159" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600">Personas</text>
        </>
      );

    case 'magnetotermico':
      return (
        <>
          <rect x="20" y="96" width="320" height="16" fill="#475569" opacity="0.6" />
          <rect x="132" y="24" width="96" height="160" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="158" cy="42" r="5.5" fill="#334155" />
          <circle cx="202" cy="42" r="5.5" fill="#334155" />
          <circle cx="158" cy="168" r="5.5" fill="#334155" />
          <circle cx="202" cy="168" r="5.5" fill="#334155" />
          <rect x="142" y="56" width="76" height="28" rx="3" fill="#0f172a" />
          <text x="180" y="74" textAnchor="middle" fill="#38bdf8" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">C16 · 6kA</text>
          <rect x="148" y="94" width="64" height="52" rx="4" fill="#cbd5e1" stroke="#64748b" />
          <rect x="156" y="104" width="48" height="22" rx="3" fill="#1e293b" />
          <text x="180" y="119" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">I · ON</text>
          {/* Thermal & Magnetic symbols */}
          <path d="M52 62v22h14v18H52v26" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="62" y="148" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600">Térmico</text>
          <text x="62" y="161" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="Inter, sans-serif">Sobrecarga</text>
          <path d="M294 62v18c12 0 12 18 0 18v30" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="296" y="148" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="Inter, sans-serif" fontWeight="600">Magnético</text>
          <text x="296" y="161" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="Inter, sans-serif">Cortocircuito</text>
        </>
      );

    case 'guardamotor':
      return (
        <>
          <rect x="20" y="96" width="320" height="16" fill="#475569" opacity="0.6" />
          {/* 3-phase lines in/out */}
          <path d="M148 10v20M180 10v20M212 10v20M148 180v20M180 180v20M212 180v20" stroke="#f59e0b" strokeWidth="3" />
          {/* Body */}
          <rect x="122" y="28" width="116" height="154" rx="7" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
          <rect x="132" y="38" width="96" height="134" rx="4" fill="#1e293b" />
          {/* Start/Stop rockers */}
          <rect x="142" y="48" width="34" height="28" rx="4" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
          <text x="159" y="66" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">0</text>
          <rect x="184" y="48" width="34" height="28" rx="4" fill="#10b981" stroke="#065f46" strokeWidth="1.5" />
          <text x="201" y="66" textAnchor="middle" fill="#0f172a" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">I</text>
          {/* Current setting dial */}
          <circle cx="180" cy="122" r="24" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
          <line x1="180" y1="122" x2="195" y2="108" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="180" cy="122" r="4" fill="#e2e8f0" />
          <text x="180" y="162" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">4.0 – 6.3 A</text>
          {/* Motor badge */}
          <circle cx="300" cy="104" r="24" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="300" y="109" textAnchor="middle" fill="#38bdf8" fontSize="14" fontFamily="JetBrains Mono, monospace" fontWeight="700">M 3~</text>
          <path d="M238 104h36" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
        </>
      );

    case 'fusible-electronico':
      return (
        <>
          <rect x="20" y="98" width="320" height="14" fill="#475569" opacity="0.6" />
          <rect x="108" y="24" width="144" height="162" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <rect x="118" y="34" width="124" height="24" rx="3" fill="#0f172a" />
          <text x="180" y="50" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">24V DC · 4 CH</text>
          {/* 4 channels with LEDs & reset buttons */}
          {[0, 1, 2, 3].map((ch) => {
            const x = 126 + ch * 29;
            const fault = ch === 2;
            return (
              <g key={ch}>
                <rect x={x} y="68" width="22" height="90" rx="3" fill="#0f172a" stroke="#334155" />
                <text x={x + 11} y="82" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono, monospace">
                  C{ch + 1}
                </text>
                <circle cx={x + 11} cy="98" r="5" fill={fault ? '#ef4444' : '#10b981'} />
                <rect x={x + 4} y="114" width="14" height="14" rx="2" fill={fault ? '#f59e0b' : '#334155'} />
                <text x={x + 11} y="124" textAnchor="middle" fill={fault ? '#0f172a' : '#cbd5e1'} fontSize="7" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                  R
                </text>
                <text x={x + 11} y="149" textAnchor="middle" fill="#7dd3fc" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
                  {fault ? 'TRIP' : '4A'}
                </text>
              </g>
            );
          })}
          <text x="180" y="176" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="Inter, sans-serif">Corte selectivo + Rearme por pulsador</text>
        </>
      );

    case 'fuente-24v':
      return (
        <>
          <rect x="20" y="98" width="320" height="14" fill="#475569" opacity="0.6" />
          <rect x="114" y="22" width="132" height="166" rx="7" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
          {/* Cooling vents */}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={126 + i * 22} y="32" width="14" height="16" rx="2" fill="#0f172a" />
          ))}
          <rect x="126" y="58" width="108" height="84" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="180" y="80" textAnchor="middle" fill="#f8fafc" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">24V DC · 10A</text>
          <text x="180" y="96" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">IN: 230V AC 50Hz</text>
          {/* DC OK LED */}
          <circle cx="152" cy="120" r="6" fill="#10b981" />
          <text x="164" y="124" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">DC OK</text>
          {/* Output terminals */}
          <rect x="128" y="152" width="46" height="24" rx="3" fill="#dc2626" />
          <text x="151" y="168" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">+24V</text>
          <rect x="186" y="152" width="46" height="24" rx="3" fill="#0f172a" stroke="#64748b" />
          <text x="209" y="168" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">0V</text>
          {/* Input/Output flow */}
          <text x="58" y="100" textAnchor="middle" fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">230V~</text>
          <path d="M84 96h24" stroke="#f59e0b" strokeWidth="2.5" markerEnd="none" />
          <path d="M252 96h24" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="308" y="100" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">24V=</text>
        </>
      );

    case 'contactor':
      return (
        <>
          <rect x="116" y="22" width="128" height="166" rx="7" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
          {/* Top power terminals L1 L2 L3 */}
          {['L1', 'L2', 'L3'].map((lbl, idx) => (
            <g key={lbl}>
              <rect x={128 + idx * 36} y="30" width="28" height="24" rx="3" fill="#0f172a" />
              <text x={142 + idx * 36} y="46" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {lbl}
              </text>
            </g>
          ))}
          {/* Center indicator */}
          <rect x="128" y="64" width="104" height="72" rx="4" fill="#1e293b" stroke="#64748b" />
          <rect x="158" y="78" width="44" height="16" rx="2" fill="#0ea5e9" />
          <text x="180" y="90" textAnchor="middle" fill="#0f172a" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">KM1</text>
          <text x="180" y="114" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Bobina A1–A2</text>
          <text x="180" y="128" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">24V DC / 230V~</text>
          {/* Bottom power terminals T1 T2 T3 */}
          {['T1', 'T2', 'T3'].map((lbl, idx) => (
            <g key={lbl}>
              <rect x={128 + idx * 36} y="148" width="28" height="24" rx="3" fill="#0f172a" />
              <text x={142 + idx * 36} y="164" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {lbl}
              </text>
            </g>
          ))}
          {/* Coil side callout */}
          <rect x="268" y="82" width="66" height="44" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="301" y="101" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">A1 ── A2</text>
          <text x="301" y="116" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="Inter, sans-serif">Maniobra</text>
          <path d="M244 104h24" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />
        </>
      );

    case 'plc-s7':
      return (
        <>
          <rect x="20" y="98" width="320" height="14" fill="#475569" opacity="0.55" />
          {/* PLC Chassis */}
          <rect x="86" y="24" width="188" height="162" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          {/* Top I/O strip (Inputs) */}
          <rect x="98" y="34" width="164" height="24" rx="3" fill="#0f172a" stroke="#334155" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={112 + i * 19} cy="46" r="3.5" fill={i % 3 === 0 ? '#10b981' : '#334155'} />
          ))}
          <text x="102" y="70" fill="#7dd3fc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">DI 0.0 – 0.7 (Entradas 24V)</text>
          {/* CPU Status LEDs */}
          <rect x="98" y="78" width="76" height="54" rx="4" fill="#0f172a" stroke="#334155" />
          <circle cx="112" cy="93" r="4" fill="#10b981" />
          <text x="122" y="96" fill="#6ee7b7" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">RUN/STOP</text>
          <circle cx="112" cy="108" r="4" fill="#334155" />
          <text x="122" y="111" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">ERROR</text>
          <circle cx="112" cy="123" r="4" fill="#f59e0b" />
          <text x="122" y="126" fill="#fde68a" fontSize="8.5" fontFamily="JetBrains Mono, monospace">MAINT</text>
          {/* CPU label + RJ45 */}
          <rect x="182" y="78" width="80" height="54" rx="4" fill="#0c4a6e" />
          <text x="222" y="98" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">CPU PLC</text>
          <text x="222" y="112" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">PROFINET</text>
          <rect x="208" y="117" width="28" height="10" rx="1.5" fill="#0f172a" stroke="#38bdf8" />
          {/* Bottom I/O strip (Outputs) */}
          <text x="102" y="148" fill="#fdba74" fontSize="8.5" fontFamily="JetBrains Mono, monospace">DO 0.0 – 0.7 (Salidas)</text>
          <rect x="98" y="154" width="164" height="22" rx="3" fill="#0f172a" stroke="#334155" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={112 + i * 19} cy="165" r="3.5" fill={i === 1 || i === 4 ? '#f59e0b' : '#334155'} />
          ))}
        </>
      );

    case 'bornas-tierra':
      return (
        <>
          {/* DIN Rail */}
          <rect x="24" y="110" width="312" height="18" rx="2" fill="#64748b" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Grey feed-through terminals */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={44 + i * 24} y="46" width="20" height="114" rx="3" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
              <circle cx={54 + i * 24} cy="64" r="4" fill="#0f172a" />
              <circle cx={54 + i * 24} cy="142" r="4" fill="#0f172a" />
            </g>
          ))}
          <text x="88" y="178" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="Inter, sans-serif">Bornas de Paso</text>

          {/* Green-Yellow PE Ground terminals */}
          {[0, 1].map((i) => (
            <g key={i}>
              <rect x={156 + i * 26} y="46" width="22" height="114" rx="3" fill="#eab308" stroke="#15803d" strokeWidth="2" />
              <rect x={156 + i * 26} y="82" width="22" height="40" fill="#16a34a" />
              <circle cx={167 + i * 26} cy="64" r="4" fill="#0f172a" />
              <circle cx={167 + i * 26} cy="142" r="4" fill="#0f172a" />
            </g>
          ))}
          <text x="180" y="178" textAnchor="middle" fill="#86efac" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">PE · TIERRA</text>

          {/* Red (+24V) & Black (0V) distributors */}
          <rect x="228" y="46" width="42" height="114" rx="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="1.5" />
          <text x="249" y="106" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">+24V</text>
          <rect x="278" y="46" width="42" height="114" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
          <text x="299" y="106" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">0V</text>
          <text x="274" y="178" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontFamily="Inter, sans-serif">Repartidores</text>
        </>
      );

    case 'seta-emergencia':
      return (
        <>
          {/* Yellow safety enclosure */}
          <rect x="108" y="24" width="144" height="156" rx="14" fill="#facc15" stroke="#a16207" strokeWidth="3" />
          {/* Mounting screws */}
          <circle cx="122" cy="38" r="4" fill="#713f12" />
          <circle cx="238" cy="38" r="4" fill="#713f12" />
          <circle cx="122" cy="166" r="4" fill="#713f12" />
          <circle cx="238" cy="166" r="4" fill="#713f12" />
          {/* Label ring */}
          <circle cx="180" cy="102" r="54" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
          <text x="180" y="61" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="800">EMERGENCY STOP</text>
          {/* Red mushroom button */}
          <circle cx="180" cy="104" r="38" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
          <circle cx="180" cy="104" r="28" fill="#ef4444" />
          {/* Twist release arrows */}
          <path d="M162 96a20 20 0 0 1 28-8" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="194,88 186,84 189,93" fill="#ffffff" />
          <path d="M198 112a20 20 0 0 1-28 8" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="166,120 174,124 171,115" fill="#ffffff" />
          <text x="180" y="196" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Contacto NC · Enclavamiento Mecánico</text>
        </>
      );

    case 'switch-industrial':
      return (
        <>
          <rect x="20" y="98" width="320" height="14" fill="#475569" opacity="0.55" />
          <rect x="112" y="24" width="136" height="162" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text x="180" y="45" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">SWITCH OT · 8P</text>
          {/* 8 RJ45 ports */}
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <rect x="130" y={56 + row * 28} width="34" height="20" rx="2" fill="#0f172a" stroke="#64748b" />
              <circle cx="136" cy={61 + row * 28} r="2.2" fill="#10b981" />
              <circle cx="158" cy={61 + row * 28} r="2.2" fill={row < 2 ? '#f59e0b' : '#334155'} />
              <rect x="196" y={56 + row * 28} width="34" height="20" rx="2" fill="#0f172a" stroke="#64748b" />
              <circle cx="202" cy={61 + row * 28} r="2.2" fill={row < 3 ? '#10b981' : '#334155'} />
              <circle cx="224" cy={61 + row * 28} r="2.2" fill="#334155" />
            </g>
          ))}
          <text x="180" y="176" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">PROFINET · VLAN · PoE</text>
        </>
      );

    case 'termostato-cuadro':
      return (
        <>
          <rect x="128" y="26" width="104" height="156" rx="7" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
          <circle cx="180" cy="96" r="34" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
          <circle cx="180" cy="96" r="24" fill="#0284c7" />
          <line x1="180" y1="96" x2="196" y2="82" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
          <text x="180" y="50" textAnchor="middle" fill="#0f172a" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">0°C – 60°C</text>
          <text x="180" y="158" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">FAN / HEATER</text>
        </>
      );

    default:
      return null;
  }
}
