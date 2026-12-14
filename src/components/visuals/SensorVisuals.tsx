import type { ReactNode } from 'react';
import type { VisualId } from '../../types/game';

const INK = '#1a2332';

export function renderSensorSvg(visualId: VisualId): ReactNode | null {
  switch (visualId) {
    case 'sensor-inductivo':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="176" rx="126" ry="14" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Rear black cable */}
          <path d="M22,138 C44,132 58,124 72,118" fill="none" stroke="#1e293b" strokeWidth="9" />
          {/* Rear amber LED ring */}
          <ellipse cx="78" cy="116" rx="9" ry="16" fill="#f59e0b" />
          {/* Cylindrical M18 threaded stainless/nickel body in isometric */}
          <polygon points="78,100 184,64 196,94 90,130" fill="#cbd5e1" />
          <polygon points="84,116 190,80 196,94 90,130" fill="#94a3b8" />
          {/* Thread ribs */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={96 + i * 16} y1={95 - i * 5.4} x2={106 + i * 16} y2={124 - i * 5.4} stroke="#475569" strokeWidth="2" />
          ))}
          {/* Hex mounting locknut */}
          <polygon points="122,74 140,68 154,104 136,110" fill="#e2e8f0" />
          {/* Active vivid blue sensing face */}
          <ellipse cx="192" cy="78" rx="11" ry="19" fill="#0284c7" />
          <ellipse cx="194" cy="78" rx="6" ry="11" fill="#38bdf8" stroke="none" opacity="0.7" />
          {/* Electromagnetic field arcs */}
          <path d="M210,58 c14,8 18,24 8,36" fill="none" stroke="#0284c7" strokeWidth="2.8" />
          <path d="M224,48 c18,12 22,32 10,48" fill="none" stroke="#0284c7" strokeWidth="2.4" opacity="0.7" />
          {/* Isometric steel target cube */}
          <polygon points="256,54 294,40 326,54 288,68" fill="#e2e8f0" />
          <polygon points="256,54 288,68 288,118 256,104" fill="#94a3b8" />
          <polygon points="288,68 326,54 326,104 288,118" fill="#64748b" />
        </g>
      );

    case 'sensor-capacitivo':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="180" rx="122" ry="14" fill="#c99824" stroke="none" opacity="0.5" />
          {/* White/grey capacitive cylinder sensor left */}
          <path d="M20,136 C38,132 48,126 64,120" fill="none" stroke="#1e293b" strokeWidth="8" />
          <polygon points="66,104 156,74 166,104 76,134" fill="#f1f5f9" />
          <polygon points="72,120 162,90 166,104 76,134" fill="#cbd5e1" />
          <ellipse cx="162" cy="88" rx="10" ry="17" fill="#f97316" />
          {/* Dielectric curved waves penetrating wall */}
          <path d="M178,70 c14,6 18,22 8,34" fill="none" stroke="#ea580c" strokeWidth="2.6" strokeDasharray="5 3" />
          <path d="M192,62 c18,10 22,28 10,44" fill="none" stroke="#ea580c" strokeWidth="2.2" strokeDasharray="5 3" />
          {/* Translucent cylindrical plastic tank with blue liquid */}
          <path d="M214,42 v118 c0,14 96,14 96,0 v-118 z" fill="#e2e8f0" opacity="0.88" />
          <path d="M218,88 v70 c0,12 88,12 88,0 v-70 z" fill="#0284c7" opacity="0.85" />
          <ellipse cx="262" cy="88" rx="44" ry="12" fill="#38bdf8" />
          <ellipse cx="262" cy="42" rx="48" ry="14" fill="#f8fafc" />
        </g>
      );

    case 'sensor-fotoelectrico':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="178" rx="128" ry="14" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Rectangular rugged industrial photoelectric sensor */}
          <polygon points="48,74 96,54 134,70 86,90" fill="#0284c7" />
          <polygon points="48,74 86,90 86,162 48,146" fill="#334155" />
          <polygon points="86,90 134,70 134,142 86,162" fill="#1e293b" />
          {/* Optical circular glass lens */}
          <ellipse cx="114" cy="104" rx="11" ry="15" fill="#0f172a" />
          <ellipse cx="115" cy="104" rx="7" ry="10" fill="#38bdf8" />
          <circle cx="102" cy="134" r="4" fill="#10b981" />
          {/* Crisp Red Laser Beam out & back */}
          <line x1="122" y1="101" x2="262" y2="66" stroke="#ef4444" strokeWidth="4" />
          <line x1="262" y1="74" x2="122" y2="109" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="7 4" />
          {/* Isometric diamond prismatic reflector (catadióptrico) */}
          <polygon points="254,36 270,30 306,46 290,52" fill="#cbd5e1" />
          <polygon points="254,36 290,52 290,118 254,102" fill="#f8fafc" />
          <polygon points="290,52 306,46 306,112 290,118" fill="#64748b" />
          {/* Prismatic diamond grid texture */}
          <line x1="264" y1="42" x2="288" y2="96" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="256" y1="64" x2="284" y2="112" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="286" y1="54" x2="258" y2="94" stroke="#94a3b8" strokeWidth="1.5" />
        </g>
      );

    case 'sensor-ultrasonico':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="186" rx="84" ry="11" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Vertical stainless ultrasonic transducer mounted on top */}
          <path d="M162,14 v34 c0,6 36,6 36,0 v-34 z" fill="#94a3b8" />
          <ellipse cx="180" cy="14" rx="18" ry="6" fill="#e2e8f0" />
          <ellipse cx="180" cy="50" rx="16" ry="5" fill="#0284c7" />
          {/* Concentric cyan acoustic waves */}
          <path d="M160,64 q20,12 40,0" fill="none" stroke="#0284c7" strokeWidth="3.2" />
          <path d="M146,80 q34,18 68,0" fill="none" stroke="#0284c7" strokeWidth="2.8" opacity="0.85" />
          <path d="M134,96 q46,22 92,0" fill="none" stroke="#0f766e" strokeWidth="2.6" strokeDasharray="6 4" />
          {/* Translucent glass tank / container with blue liquid */}
          <path d="M108,112 v60 c0,16 144,16 144,0 v-60 z" fill="#f1f5f9" opacity="0.82" />
          <path d="M114,132 v38 c0,13 132,13 132,0 v-38 z" fill="#0284c7" opacity="0.82" />
          <ellipse cx="180" cy="132" rx="66" ry="14" fill="#38bdf8" />
          <ellipse cx="180" cy="112" rx="72" ry="15" fill="none" stroke={INK} strokeWidth="2.4" />
        </g>
      );

    case 'sensor-temperatura':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="184" cy="182" rx="108" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Polished stainless thermowell probe stem extending down-left */}
          <polygon points="74,148 214,88 220,100 80,160" fill="#e2e8f0" />
          <ellipse cx="77" cy="154" rx="4.5" ry="6.5" fill="#94a3b8" />
          {/* Hex brass process mounting thread */}
          <polygon points="184,92 204,84 218,112 198,120" fill="#d97706" />
          <polygon points="198,120 218,112 224,104 204,112" fill="#b45309" />
          {/* Industrial cast-aluminum terminal connection head */}
          <path d="M214,62 v36 c0,12 68,12 68,0 v-36 z" fill="#64748b" />
          <ellipse cx="248" cy="62" rx="34" ry="14" fill="#94a3b8" />
          <ellipse cx="248" cy="54" rx="30" ry="12" fill="#cbd5e1" />
          {/* Cable gland & black armored cable */}
          <rect x="280" y="68" width="18" height="14" rx="3" fill="#334155" />
          <path d="M298,75 C318,75 326,90 332,110" fill="none" stroke="#1e293b" strokeWidth="7" />
          {/* Subtle red heat shimmer at probe tip */}
          <circle cx="72" cy="156" r="14" fill="#ef4444" stroke="none" opacity="0.28" />
        </g>
      );

    case 'sensor-ir':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="178" rx="128" ry="14" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Cylindrical anodized IR pyrometer left */}
          <polygon points="34,114 128,82 140,114 46,146" fill="#475569" />
          <polygon points="40,130 134,98 140,114 46,146" fill="#1e293b" />
          {/* Optical germanium lens */}
          <ellipse cx="134" cy="96" rx="11" ry="18" fill="#0f172a" />
          <ellipse cx="136" cy="96" rx="6.5" ry="11" fill="#ef4444" />
          {/* Red translucent thermal measurement cone */}
          <polygon points="142,84 244,44 244,142 142,108" fill="#ef4444" stroke="none" opacity="0.24" />
          <line x1="142" y1="84" x2="244" y2="44" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
          <line x1="142" y1="108" x2="244" y2="142" stroke="#dc2626" strokeWidth="2" strokeDasharray="6 4" />
          {/* Glowing heated steel billet block */}
          <polygon points="236,52 288,32 326,48 274,68" fill="#fb923c" />
          <polygon points="236,52 274,68 274,148 236,132" fill="#dc2626" />
          <polygon points="274,68 326,48 326,128 274,148" fill="#991b1b" />
        </g>
      );

    case 'sensor-bourdon':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="188" rx="68" ry="10" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Threaded brass bottom inlet stem */}
          <polygon points="166,154 194,154 194,186 166,186" fill="#d97706" />
          <line x1="166" y1="166" x2="194" y2="166" stroke="#92400e" strokeWidth="2" />
          <line x1="166" y1="176" x2="194" y2="176" stroke="#92400e" strokeWidth="2" />
          {/* 3D circular stainless gauge body (offset back depth) */}
          <circle cx="172" cy="92" r="70" fill="#64748b" />
          <circle cx="184" cy="94" r="70" fill="#cbd5e1" />
          <circle cx="184" cy="94" r="59" fill="#1e293b" />
          {/* Iconic metallic brass C-shaped hollow Bourdon tube cutaway */}
          <path
            d="M178,142 C126,138 124,52 182,44 C228,38 242,96 214,122"
            fill="none"
            stroke="#d97706"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M178,142 C126,138 124,52 182,44 C228,38 242,96 214,122"
            fill="none"
            stroke="#fde68a"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Gear linkage + red pointer needle */}
          <line x1="212" y1="118" x2="184" y2="94" stroke="#94a3b8" strokeWidth="3.5" />
          <line x1="184" y1="94" x2="220" y2="64" stroke="#ef4444" strokeWidth="4" />
          <circle cx="184" cy="94" r="8" fill="#e2e8f0" />
        </g>
      );

    case 'sensor-encoder':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="178" rx="98" ry="13" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Cylindrical brushed-aluminum encoder housing */}
          <polygon points="104,70 198,38 228,128 134,160" fill="#94a3b8" />
          <ellipse cx="212" cy="84" rx="28" ry="48" fill="#cbd5e1" />
          {/* Cutaway window showing optical slotted code disk */}
          <ellipse cx="210" cy="84" rx="20" ry="34" fill="#0f172a" />
          <ellipse cx="210" cy="84" rx="14" ry="25" fill="none" stroke="#38bdf8" strokeWidth="6" strokeDasharray="6 4" />
          {/* Protruding precision stainless shaft */}
          <polygon points="212,72 284,48 292,70 220,94" fill="#e2e8f0" />
          <ellipse cx="288" cy="59" rx="6" ry="11" fill="#94a3b8" />
          {/* Rear cap & multi-pin connector */}
          <ellipse cx="118" cy="115" rx="28" ry="48" fill="#475569" />
          <rect x="86" y="138" width="22" height="24" rx="4" fill="#1e293b" />
          <path d="M86,150 C62,154 48,162 34,172" fill="none" stroke="#1e293b" strokeWidth="7" />
        </g>
      );

    case 'sensor-nivel':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="186" rx="92" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Stainless vertical industrial process tank cutaway */}
          <path d="M114,44 v124 c0,16 132,16 132,0 v-124 z" fill="#94a3b8" />
          <path d="M126,56 v104 c0,12 108,12 108,0 v-104 z" fill="#1e293b" />
          {/* Blue liquid fill inside */}
          <path d="M128,104 v56 c0,11 104,11 104,0 v-56 z" fill="#0284c7" />
          <ellipse cx="180" cy="104" rx="52" ry="12" fill="#38bdf8" />
          <ellipse cx="180" cy="44" rx="66" ry="15" fill="#cbd5e1" />
          {/* Top Radar transmitter */}
          <rect x="166" y="12" width="28" height="24" rx="4" fill="#0284c7" />
          <line x1="180" y1="36" x2="180" y2="102" stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="5 3" />
          {/* Side Vibrating Tuning Fork switch */}
          <rect x="70" y="102" width="44" height="16" rx="3" fill="#f59e0b" />
          <line x1="114" y1="106" x2="146" y2="106" stroke="#fde68a" strokeWidth="3.5" />
          <line x1="114" y1="114" x2="146" y2="114" stroke="#fde68a" strokeWidth="3.5" />
          {/* Bottom Hydrostatic Pressure transmitter */}
          <rect x="246" y="138" width="44" height="18" rx="3" fill="#10b981" />
        </g>
      );

    case 'sensor-pnp-npn':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          {/* Clean technical dual-panel card on yellow studio backdrop */}
          <rect x="16" y="16" width="156" height="178" rx="10" fill="#1e293b" />
          <text x="94" y="38" textAnchor="middle" fill="#34d399" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">
            PNP (+24V DC)
          </text>
          <rect x="28" y="54" width="52" height="72" rx="6" fill="#475569" />
          <text x="54" y="94" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" stroke="none">
            SENSOR
          </text>
          <line x1="80" y1="68" x2="156" y2="68" stroke="#b45309" strokeWidth="4" />
          <text x="118" y="61" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontFamily="JetBrains Mono, monospace" stroke="none">
            BN +24V
          </text>
          <line x1="80" y1="92" x2="124" y2="92" stroke="#f8fafc" strokeWidth="4" />
          <rect x="124" y="79" width="36" height="26" rx="4" fill="#059669" />
          <text x="142" y="96" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">
            DI
          </text>
          <line x1="80" y1="116" x2="156" y2="116" stroke="#3b82f6" strokeWidth="4" />
          <text x="118" y="131" textAnchor="middle" fill="#93c5fd" fontSize="8.5" fontFamily="JetBrains Mono, monospace" stroke="none">
            BU 0V
          </text>
          <text x="94" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" fontFamily="Inter, sans-serif" stroke="none">
            Marrón / Azul / Negro
          </text>

          <rect x="188" y="16" width="156" height="178" rx="10" fill="#1e293b" />
          <text x="266" y="38" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">
            LAZO 4–20 mA
          </text>
          <rect x="204" y="68" width="124" height="28" rx="5" fill="#0f172a" />
          <rect x="204" y="68" width="24" height="28" rx="4" fill="#ef4444" />
          <rect x="228" y="68" width="100" height="28" rx="3" fill="#0284c7" />
          <text x="216" y="114" textAnchor="middle" fill="#fca5a5" fontSize="8.5" fontFamily="JetBrains Mono, monospace" stroke="none">
            0 mA
          </text>
          <text x="242" y="114" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontFamily="JetBrains Mono, monospace" stroke="none">
            4 mA
          </text>
          <text x="316" y="114" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="JetBrains Mono, monospace" stroke="none">
            20 mA
          </text>
          <text x="266" y="146" textAnchor="middle" fill="#fca5a5" fontSize="9" fontFamily="Inter, sans-serif" stroke="none">
            &lt; 4 mA = Hilo roto
          </text>
          <text x="266" y="170" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily="Inter, sans-serif" stroke="none">
            Inmune al ruido EMI
          </text>
        </g>
      );

    case 'sensor-magnetico':
      return (
        <g stroke={INK} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="176" rx="112" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Pneumatic cylinder profile with T-slot magnetic Reed/Hall sensor */}
          <polygon points="62,92 264,44 294,60 92,108" fill="#cbd5e1" />
          <polygon points="62,92 92,108 92,148 62,132" fill="#64748b" />
          <polygon points="92,108 294,60 294,100 92,148" fill="#94a3b8" />
          {/* Mounted dark sensor block + LED */}
          <polygon points="154,68 202,56 218,64 170,76" fill="#334155" />
          <polygon points="170,76 218,64 218,80 170,92" fill="#1e293b" />
          <circle cx="192" cy="76" r="4" fill="#f59e0b" stroke="none" />
          <path d="M218 72c28 12 46 28 32 54" fill="none" stroke="#1e293b" strokeWidth="4.5" />
        </g>
      );

    case 'sensor-vision':
      return (
        <g stroke={INK} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="182" rx="84" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Smart industrial vision camera with LED ring light */}
          <polygon points="104,48 186,26 246,50 164,72" fill="#475569" />
          <polygon points="104,48 164,72 164,158 104,134" fill="#1e293b" />
          <polygon points="164,72 246,50 246,136 164,158" fill="#334155" />
          {/* Lens barrel & LED ring */}
          <ellipse cx="206" cy="106" rx="28" ry="34" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
          <ellipse cx="208" cy="106" rx="16" ry="20" fill="#0284c7" />
          <circle cx="203" cy="99" r="4.5" fill="#bae6fd" stroke="none" />
        </g>
      );

    default:
      return null;
  }
}
