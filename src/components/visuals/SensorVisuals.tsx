import type { ReactNode } from 'react';
import type { VisualId } from '../../types/game';

export function renderSensorSvg(visualId: VisualId): ReactNode | null {
  switch (visualId) {
    case 'sensor-inductivo':
      return (
        <>
          {/* Cable & M12 connector */}
          <path d="M18 105h48" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
          {/* Threaded brass/steel M18 body */}
          <rect x="66" y="82" width="128" height="46" rx="4" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={i} x1={78 + i * 14} y1="82" x2={78 + i * 14} y2="128" stroke="#475569" strokeWidth="2" />
          ))}
          {/* Lock nut & LED */}
          <rect x="110" y="74" width="16" height="62" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
          <circle cx="84" cy="105" r="5" fill="#f59e0b" />
          {/* Sensing active blue/orange face */}
          <rect x="194" y="86" width="14" height="38" rx="3" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
          {/* Electromagnetic field arcs */}
          <path d="M214 86c14 10 14 28 0 38" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M226 76c18 16 18 42 0 58" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.75" />
          <path d="M238 68c20 22 20 52 0 74" fill="none" stroke="#38bdf8" strokeWidth="1.8" opacity="0.45" />
          {/* Target steel metal piece */}
          <rect x="274" y="66" width="44" height="78" rx="5" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.5" />
          <text x="296" y="109" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="800">Fe/Al</text>
          <text x="180" y="176" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Campo Electromagnético · Solo Metales</text>
        </>
      );

    case 'sensor-capacitivo':
      return (
        <>
          <path d="M18 105h44" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          <rect x="62" y="84" width="112" height="42" rx="4" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <circle cx="80" cy="105" r="4.5" fill="#10b981" />
          <rect x="174" y="88" width="12" height="34" rx="2" fill="#f59e0b" />
          {/* Dielectric field lines penetrating plastic wall */}
          <path d="M190 92c14-14 28-14 42 0M190 105h44M190 118c14 14 28 14 42 0" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
          {/* Non-metallic tank with liquid / powder */}
          <rect x="220" y="42" width="106" height="122" rx="6" fill="#0f172a" stroke="#94a3b8" strokeWidth="4" />
          <rect x="224" y="78" width="98" height="82" rx="3" fill="#0284c7" opacity="0.75" />
          <text x="273" y="124" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">Líquido /</text>
          <text x="273" y="138" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">Plástico</text>
          <text x="180" y="188" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Variación Dieléctrica · Metales y No Metales</text>
        </>
      );

    case 'sensor-fotoelectrico':
      return (
        <>
          {/* 3 rows: Barrera, Retroreflexion, Difusa */}
          {/* 1. Barrera */}
          <rect x="26" y="24" width="44" height="32" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="48" y="43" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">TX</text>
          <line x1="70" y1="40" x2="290" y2="40" stroke="#ef4444" strokeWidth="2.5" />
          <rect x="164" y="24" width="24" height="34" rx="2" fill="#f59e0b" />
          <rect x="290" y="24" width="44" height="32" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="312" y="43" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">RX</text>
          <text x="180" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="JetBrains Mono, monospace">1. BARRERA (Emisor ↔ Receptor)</text>

          {/* 2. Retroreflexion */}
          <rect x="26" y="84" width="52" height="32" rx="4" fill="#334155" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="52" y="103" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontFamily="JetBrains Mono, monospace">TX/RX</text>
          <line x1="78" y1="95" x2="298" y2="95" stroke="#ef4444" strokeWidth="2" />
          <line x1="298" y1="105" x2="78" y2="105" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
          {/* Reflector prism */}
          <rect x="298" y="82" width="22" height="36" rx="2" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="2" />
          <text x="180" y="132" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="JetBrains Mono, monospace">2. RETRORREFLEXIÓN (Espejo Catadióptrico)</text>

          {/* 3. Reflexion directa */}
          <rect x="26" y="144" width="52" height="32" rx="4" fill="#334155" stroke="#10b981" strokeWidth="1.5" />
          <text x="52" y="163" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">TX/RX</text>
          <line x1="78" y1="155" x2="206" y2="155" stroke="#ef4444" strokeWidth="2" />
          <line x1="206" y1="165" x2="78" y2="165" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
          <rect x="206" y="144" width="38" height="32" rx="3" fill="#64748b" stroke="#cbd5e1" />
          <text x="180" y="194" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="JetBrains Mono, monospace">3. REFLEXIÓN DIRECTA / DIFUSA</text>
        </>
      );

    case 'sensor-ultrasonico':
      return (
        <>
          {/* Top transducer mounted above transparent bottle/tank */}
          <rect x="150" y="16" width="60" height="34" rx="4" fill="#475569" stroke="#38bdf8" strokeWidth="2" />
          <rect x="160" y="50" width="40" height="8" rx="2" fill="#38bdf8" />
          {/* Sound wave cone going down */}
          <path d="M164 68c10 8 22 8 32 0" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <path d="M150 86c18 12 42 12 60 0" fill="none" stroke="#38bdf8" strokeWidth="2.2" opacity="0.85" />
          <path d="M136 104c26 15 62 15 88 0" fill="none" stroke="#10b981" strokeWidth="2.2" strokeDasharray="5 3" />
          {/* Transparent glass/liquid container */}
          <rect x="92" y="122" width="176" height="58" rx="6" fill="#0f172a" stroke="#bae6fd" strokeWidth="2" strokeDasharray="4 2" />
          <rect x="96" y="140" width="168" height="36" rx="3" fill="#0284c7" opacity="0.55" />
          <text x="180" y="162" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">Líquido / Vidrio Transparente</text>
          <text x="180" y="198" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Ondas Sonoras · Tiempo de Vuelo (ToF)</text>
        </>
      );

    case 'sensor-magnetico':
      return (
        <>
          {/* Aluminum pneumatic cylinder body */}
          <rect x="38" y="64" width="220" height="72" rx="6" fill="#1e293b" stroke="#94a3b8" strokeWidth="2.5" />
          {/* Piston rod */}
          <rect x="180" y="92" width="146" height="16" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          {/* Magnetic piston ring inside */}
          <rect x="148" y="68" width="32" height="64" rx="2" fill="#475569" stroke="#cbd5e1" />
          <rect x="156" y="68" width="16" height="64" fill="#ef4444" />
          <text x="164" y="104" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="800">N/S</text>
          {/* Slot-mounted magnetic Reed/Hall sensor on top */}
          <rect x="142" y="44" width="44" height="18" rx="3" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
          <circle cx="152" cy="53" r="3.5" fill="#10b981" />
          <path d="M186 53h54" stroke="#10b981" strokeWidth="2.5" />
          <text x="278" y="56" fill="#6ee7b7" fontSize="9" fontFamily="JetBrains Mono, monospace">Señal 24V</text>
          {/* Magnetic field loop */}
          <ellipse cx="164" cy="64" rx="26" ry="18" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="3 3" />
          <text x="180" y="168" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Detección del émbolo imantado sin contacto</text>
        </>
      );

    case 'sensor-temperatura':
      return (
        <>
          {/* Left: Thermocouple (Seebeck) */}
          <rect x="20" y="20" width="154" height="166" rx="7" fill="#131d2e" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="97" y="40" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">TERMOPAR</text>
          <line x1="48" y1="68" x2="122" y2="96" stroke="#f59e0b" strokeWidth="3.5" />
          <line x1="48" y1="124" x2="122" y2="96" stroke="#38bdf8" strokeWidth="3.5" />
          <circle cx="126" cy="96" r="9" fill="#ef4444" stroke="#fde68a" strokeWidth="2" />
          <rect x="34" y="84" width="28" height="24" rx="4" fill="#0f172a" stroke="#10b981" />
          <text x="48" y="100" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontFamily="JetBrains Mono, monospace">mV</text>
          <text x="97" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">2 metales distintos</text>
          <text x="97" y="168" textAnchor="middle" fill="#f59e0b" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">Efecto Seebeck</text>

          {/* Right: RTD Pt100 */}
          <rect x="186" y="20" width="154" height="166" rx="7" fill="#131d2e" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="263" y="40" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">RTD (Pt100)</text>
          <rect x="210" y="82" width="106" height="28" rx="14" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
          <polyline points="228,96 238,88 248,104 258,88 268,104 278,88 288,104 298,96" fill="none" stroke="#0284c7" strokeWidth="2.5" />
          <text x="263" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Platino · 100 Ω a 0°C</text>
          <text x="263" y="168" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">Resistencia Lineal</text>
        </>
      );

    case 'sensor-ir':
      return (
        <>
          <rect x="36" y="72" width="90" height="54" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
          <rect x="126" y="82" width="16" height="34" rx="2" fill="#0f172a" stroke="#ef4444" strokeWidth="2" />
          {/* IR cone */}
          <polygon points="142,86 254,54 254,144 142,112" fill="#ef4444" opacity="0.2" />
          <line x1="142" y1="86" x2="254" y2="54" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="142" y1="112" x2="254" y2="144" stroke="#ef4444" strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Hot steel object */}
          <rect x="254" y="48" width="70" height="104" rx="6" fill="#991b1b" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="289" y="105" textAnchor="middle" fill="#fef08a" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="800">850°C</text>
          <text x="180" y="184" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Radiación IR · Ley Stefan-Boltzmann</text>
        </>
      );

    case 'sensor-bourdon':
      return (
        <>
          {/* Pressure gauge housing */}
          <circle cx="180" cy="96" r="74" fill="#1e293b" stroke="#94a3b8" strokeWidth="3" />
          <circle cx="180" cy="96" r="64" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          {/* Iconic C-shaped Bourdon Tube */}
          <path
            d="M174 146 C 122 142, 118 52, 178 44 C 228 38, 240 100, 212 126"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M174 146 C 122 142, 118 52, 178 44 C 228 38, 240 100, 212 126"
            fill="none"
            stroke="#fef3c7"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Linkage & needle */}
          <line x1="210" y1="122" x2="180" y2="96" stroke="#38bdf8" strokeWidth="2.5" />
          <line x1="180" y1="96" x2="216" y2="66" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
          <circle cx="180" cy="96" r="6" fill="#e2e8f0" />
          {/* Bottom pressure inlet */}
          <rect x="168" y="168" width="24" height="24" fill="#64748b" stroke="#94a3b8" />
          <text x="292" y="96" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Forma</text>
          <text x="292" y="110" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">de "C"</text>
          <text x="72" y="102" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">P (bar)</text>
        </>
      );

    case 'sensor-encoder':
      return (
        <>
          {/* Slotted Optical Disk */}
          <circle cx="120" cy="100" r="64" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="120" cy="100" r="46" fill="none" stroke="#e2e8f0" strokeWidth="10" strokeDasharray="8 6" />
          <circle cx="120" cy="100" r="24" fill="none" stroke="#f59e0b" strokeWidth="7" strokeDasharray="16 8" />
          <circle cx="120" cy="100" r="10" fill="#64748b" />
          {/* Optical reader head */}
          <rect x="166" y="88" width="30" height="24" rx="3" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          {/* Quadrature A/B pulse output */}
          <text x="214" y="64" fill="#10b981" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Canal A</text>
          <polyline points="214,88 232,88 232,72 254,72 254,88 276,88 276,72 298,72 298,88 326,88" fill="none" stroke="#10b981" strokeWidth="2.5" />
          <text x="214" y="112" fill="#38bdf8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Canal B (90°)</text>
          <polyline points="214,136 242,136 242,120 264,120 264,136 286,136 286,120 308,120 308,136 326,136" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
          <text x="180" y="190" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Posición Angular y Velocidad · Incremental vs Absoluto</text>
        </>
      );

    case 'sensor-nivel':
      return (
        <>
          <rect x="108" y="34" width="144" height="140" rx="8" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
          <rect x="112" y="88" width="136" height="82" rx="4" fill="#0284c7" opacity="0.65" />
          {/* Top radar/ultrasonic */}
          <rect x="162" y="18" width="36" height="18" rx="3" fill="#38bdf8" />
          <line x1="180" y1="36" x2="180" y2="86" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
          {/* Side vibrating fork */}
          <rect x="74" y="102" width="34" height="12" rx="2" fill="#f59e0b" />
          <path d="M108 104h22M108 112h22" stroke="#fde68a" strokeWidth="2.5" />
          {/* Bottom hydrostatic */}
          <rect x="252" y="142" width="36" height="16" rx="3" fill="#10b981" />
          <text x="180" y="194" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Radar · Horquilla Vibrante · Presión Hidrostática</text>
        </>
      );

    case 'sensor-pnp-npn':
      return (
        <>
          {/* Left: PNP digital wiring */}
          <rect x="16" y="18" width="158" height="174" rx="7" fill="#111c2e" stroke="#10b981" strokeWidth="1.5" />
          <text x="95" y="38" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">DIGITAL · PNP (+24V)</text>
          <rect x="30" y="54" width="54" height="72" rx="4" fill="#1e293b" stroke="#94a3b8" />
          <text x="57" y="94" textAnchor="middle" fill="#f8fafc" fontSize="9" fontFamily="JetBrains Mono, monospace">SENSOR</text>
          <line x1="84" y1="68" x2="154" y2="68" stroke="#92400e" strokeWidth="3" />
          <text x="122" y="63" fill="#fdba74" fontSize="8" fontFamily="JetBrains Mono, monospace">BN +24V</text>
          <line x1="84" y1="92" x2="128" y2="92" stroke="#f8fafc" strokeWidth="3" />
          <rect x="128" y="80" width="34" height="24" rx="3" fill="#065f46" stroke="#10b981" />
          <text x="145" y="95" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontFamily="JetBrains Mono, monospace">DI</text>
          <text x="104" y="87" fill="#e2e8f0" fontSize="7.5" fontFamily="JetBrains Mono, monospace">BK OUT</text>
          <line x1="84" y1="116" x2="154" y2="116" stroke="#2563eb" strokeWidth="3" />
          <text x="122" y="130" fill="#93c5fd" fontSize="8" fontFamily="JetBrains Mono, monospace">BU 0V</text>
          <text x="95" y="176" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Estándar Europeo (Source)</text>

          {/* Right: 4-20 mA analog loop */}
          <rect x="186" y="18" width="158" height="174" rx="7" fill="#111c2e" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="265" y="38" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">ANALÓGICO · 4–20 mA</text>
          {/* Scale bar */}
          <rect x="204" y="70" width="122" height="26" rx="4" fill="#0f172a" stroke="#334155" />
          <rect x="204" y="70" width="24" height="26" rx="3" fill="#ef4444" opacity="0.8" />
          <rect x="228" y="70" width="98" height="26" rx="2" fill="#0284c7" opacity="0.85" />
          <text x="216" y="112" textAnchor="middle" fill="#fca5a5" fontSize="8" fontFamily="JetBrains Mono, monospace">0 mA</text>
          <text x="242" y="112" textAnchor="middle" fill="#fde68a" fontSize="8" fontFamily="JetBrains Mono, monospace">4 mA</text>
          <text x="314" y="112" textAnchor="middle" fill="#6ee7b7" fontSize="8" fontFamily="JetBrains Mono, monospace">20 mA</text>
          <text x="265" y="142" textAnchor="middle" fill="#fca5a5" fontSize="8.5">&lt; 4 mA = Cable roto / Fallo</text>
          <text x="265" y="160" textAnchor="middle" fill="#7dd3fc" fontSize="8.5">Inmune a ruido EMI</text>
          <text x="265" y="176" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Cero vivo industrial</text>
        </>
      );

    case 'sensor-vision':
      return (
        <>
          {/* Smart industrial camera */}
          <rect x="144" y="16" width="72" height="36" rx="5" fill="#334155" stroke="#38bdf8" strokeWidth="2" />
          <rect x="164" y="52" width="32" height="14" rx="2" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Field of view */}
          <polygon points="164,66 96,154 264,154 196,66" fill="#38bdf8" opacity="0.14" />
          {/* Conveyor */}
          <rect x="56" y="154" width="248" height="18" rx="9" fill="#475569" stroke="#94a3b8" />
          {/* Inspected part with green AI/Vision bounding box */}
          <rect x="148" y="116" width="64" height="36" rx="4" fill="#64748b" stroke="#cbd5e1" />
          <rect x="140" y="108" width="80" height="48" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 3" />
          <rect x="140" y="92" width="54" height="16" rx="2" fill="#065f46" />
          <text x="167" y="103" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">OK 99.4%</text>
          <text x="180" y="192" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Cámara CMOS / 3D ToF · Inspección y Guiado</text>
        </>
      );

    default:
      return null;
  }
}
