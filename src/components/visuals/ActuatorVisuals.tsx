import type { ReactNode } from 'react';
import type { VisualId } from '../../types/game';

const INK = '#1a2332';

export function renderActuatorSvg(visualId: VisualId): ReactNode | null {
  switch (visualId) {
    case 'cilindro-doble':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="176" rx="120" ry="14" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Chromed extended piston rod */}
          <polygon points="218,86 308,52 316,64 226,98" fill="#e2e8f0" />
          <ellipse cx="312" cy="58" rx="6" ry="9" fill="#94a3b8" />
          {/* Rear dark anodized end cap */}
          <polygon points="62,102 98,88 130,104 94,118" fill="#475569" />
          <polygon points="62,102 94,118 94,162 62,146" fill="#334155" />
          {/* Brushed aluminum ISO barrel */}
          <polygon points="98,88 192,52 224,68 130,104" fill="#f1f5f9" />
          <polygon points="130,104 224,68 224,112 130,148" fill="#cbd5e1" />
          {/* Tie rods */}
          <line x1="106" y1="92" x2="198" y2="56" stroke="#64748b" strokeWidth="3" />
          <line x1="132" y1="142" x2="222" y2="107" stroke="#64748b" strokeWidth="3" />
          {/* Front dark anodized end cap */}
          <polygon points="192,52 214,44 246,60 224,68" fill="#475569" />
          <polygon points="224,68 246,60 246,104 224,112" fill="#334155" />
          {/* TWO pneumatic push-in fittings (Port A rear + Port B front) */}
          <g>
            <rect x="86" y="76" width="14" height="14" rx="2" fill="#d97706" />
            <ellipse cx="93" cy="76" rx="8" ry="4.5" fill="#0284c7" />
          </g>
          <g>
            <rect x="206" y="34" width="14" height="14" rx="2" fill="#d97706" />
            <ellipse cx="213" cy="34" rx="8" ry="4.5" fill="#0284c7" />
          </g>
          {/* Clean bidirectional motion arrows */}
          <path d="M266 112l38-15M266 112l12-10M266 112l14 4M304 97l-12 10M304 97l-14-4" fill="none" stroke="#1a2332" strokeWidth="3" />
        </g>
      );

    case 'cilindro-hidraulico':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="186" rx="76" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Heavy crimson outer hydraulic barrel (vertical telescopic) */}
          <path d="M132,120 v52 c0,14 96,14 96,0 v-52 z" fill="#b91c1c" />
          <ellipse cx="180" cy="120" rx="48" ry="14" fill="#dc2626" />
          {/* Stage 2 thick chromed tube */}
          <path d="M148,74 v46 c0,10 64,10 64,0 v-46 z" fill="#cbd5e1" />
          <ellipse cx="180" cy="74" rx="32" ry="10" fill="#e2e8f0" />
          {/* Stage 3 upper chromed rod + heavy lifting clevis */}
          <path d="M162,32 v42 c0,6 36,6 36,0 v-42 z" fill="#f1f5f9" />
          <ellipse cx="180" cy="32" rx="18" ry="6" fill="#ffffff" />
          <rect x="170" y="14" width="20" height="18" rx="4" fill="#475569" />
          <circle cx="180" cy="23" r="4" fill="#EBB93E" />
          {/* High-pressure hydraulic brass side ports */}
          <rect x="108" y="142" width="24" height="14" rx="2" fill="#d97706" />
          <rect x="108" y="122" width="24" height="14" rx="2" fill="#d97706" />
          {/* Specular chrome highlight lines */}
          <line x1="160" y1="80" x2="160" y2="118" stroke="#ffffff" strokeWidth="3" opacity="0.7" />
          <line x1="172" y1="38" x2="172" y2="72" stroke="#ffffff" strokeWidth="2.5" opacity="0.7" />
        </g>
      );

    case 'actuador-lineal':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="184" cy="176" rx="136" ry="14" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Extruded aluminum linear guide rail */}
          <polygon points="86,126 296,52 326,66 116,140" fill="#e2e8f0" />
          <polygon points="116,140 326,66 326,90 116,164" fill="#94a3b8" />
          <polygon points="86,126 116,140 116,164 86,150" fill="#64748b" />
          {/* Precision threaded ball screw running along center */}
          <line x1="112" y1="128" x2="306" y2="60" stroke="#475569" strokeWidth="10" />
          <line x1="112" y1="128" x2="306" y2="60" stroke="#cbd5e1" strokeWidth="6" strokeDasharray="5 4" />
          {/* Blue anodized sliding nut carriage */}
          <polygon points="172,80 218,64 252,80 206,96" fill="#38bdf8" />
          <polygon points="172,80 206,96 206,122 172,106" fill="#0284c7" />
          <polygon points="206,96 252,80 252,106 206,122" fill="#0369a1" />
          {/* 4 carriage mounting holes */}
          <circle cx="192" cy="82" r="3" fill="#0f172a" />
          <circle cx="212" cy="75" r="3" fill="#0f172a" />
          <circle cx="232" cy="82" r="3" fill="#0f172a" />
          <circle cx="212" cy="89" r="3" fill="#0f172a" />
          {/* Rear electric drive motor block */}
          <polygon points="36,128 84,110 112,126 64,144" fill="#475569" />
          <polygon points="36,128 64,144 64,174 36,158" fill="#1e293b" />
          <polygon points="64,144 112,126 112,156 64,174" fill="#334155" />
        </g>
      );

    case 'memoria-forma':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="176" rx="110" ry="14" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Left steel clevis bracket */}
          <polygon points="48,108 86,92 108,104 70,120" fill="#cbd5e1" />
          <polygon points="48,108 70,120 70,156 48,144" fill="#64748b" />
          <polygon points="70,120 108,104 108,140 70,156" fill="#94a3b8" />
          {/* Thermal glow halo around Nitinol SMA spring */}
          <ellipse cx="184" cy="96" rx="76" ry="30" fill="#f97316" stroke="none" opacity="0.28" />
          {/* Helical metallic Nitinol (Ni-Ti) coils */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <ellipse
              key={i}
              cx={118 + i * 21}
              cy={118 - i * 7}
              rx="10"
              ry="24"
              fill="none"
              stroke={i % 2 === 0 ? '#f97316' : '#cbd5e1'}
              strokeWidth="5.5"
            />
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <ellipse
              key={`ink-${i}`}
              cx={118 + i * 21}
              cy={118 - i * 7}
              rx="10"
              ry="24"
              fill="none"
              stroke={INK}
              strokeWidth="1.6"
            />
          ))}
          {/* Right steel clevis bracket */}
          <polygon points="256,56 294,40 316,52 278,68" fill="#cbd5e1" />
          <polygon points="256,56 278,68 278,104 256,92" fill="#64748b" />
          <polygon points="278,68 316,52 316,88 278,104" fill="#94a3b8" />
          {/* Heat wave indicator */}
          <path d="M168,46 c4,-8 10,-8 14,0 s10,8 14,0" fill="none" stroke="#dc2626" strokeWidth="3" />
          <path d="M174,32 c4,-8 10,-8 14,0 s10,8 14,0" fill="none" stroke="#dc2626" strokeWidth="3" />
        </g>
      );

    case 'cilindro-simple':
      return (
        <g stroke={INK} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="174" rx="116" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Single-acting pneumatic cylinder with one air fitting */}
          <polygon points="60,86 218,48 248,64 90,102" fill="#e2e8f0" />
          <polygon points="60,86 90,102 90,146 60,130" fill="#64748b" />
          <polygon points="90,102 248,64 248,108 90,146" fill="#cbd5e1" />
          {/* Chrome piston rod */}
          <polygon points="248,78 308,64 312,76 248,92" fill="#f8fafc" />
          {/* Single blue pneumatic fitting */}
          <circle cx="110" cy="76" r="8" fill="#0284c7" />
        </g>
      );

    case 'motor-servo':
    case 'motor-paso':
      return (
        <g stroke={INK} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="182" rx="94" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Square industrial motor flange & body */}
          <polygon points="84,72 192,40 244,62 136,94" fill="#475569" />
          <polygon points="84,72 136,94 136,164 84,142" fill="#1e293b" />
          <polygon points="136,94 244,62 244,132 136,164" fill="#334155" />
          {/* Front flange & shaft */}
          <polygon points="222,56 266,68 266,138 222,126" fill="#94a3b8" />
          <polygon points="264,92 302,102 302,116 264,106" fill="#e2e8f0" />
          {/* Top connector (servo orange / stepper dark) */}
          <polygon points="146,38 176,30 190,38 160,46" fill={visualId === 'motor-servo' ? '#f97316' : '#0284c7'} />
        </g>
      );

    case 'actuador-piezo':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="182" rx="74" ry="11" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Stacked ceramic piezoelectric actuator column */}
          <polygon points="140,152 180,136 220,152 180,168" fill="#64748b" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(0, ${-i * 18})`}>
              <polygon points="148,136 180,124 212,136 180,148" fill={i % 2 === 0 ? '#f8fafc' : '#f59e0b'} />
              <polygon points="148,136 180,148 180,158 148,146" fill={i % 2 === 0 ? '#cbd5e1' : '#d97706'} />
              <polygon points="180,148 212,136 212,146 180,158" fill={i % 2 === 0 ? '#94a3b8' : '#b45309'} />
            </g>
          ))}
          <polygon points="164,34 180,26 196,34 180,42" fill="#e2e8f0" />
        </g>
      );

    case 'solenoide':
      return (
        <g stroke={INK} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="182" rx="84" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Electromagnetic solenoid coil + DIN plug + brass plunger */}
          <polygon points="108,58 176,34 240,58 172,82" fill="#334155" />
          <polygon points="108,58 172,82 172,162 108,138" fill="#1e293b" />
          <polygon points="172,82 240,58 240,138 172,162" fill="#475569" />
          {/* Brass stem / plunger */}
          <rect x="160" y="18" width="24" height="32" rx="4" fill="#d97706" />
          {/* DIN connector side */}
          <polygon points="240,86 276,76 276,120 240,130" fill="#0f172a" />
        </g>
      );

    default:
      return null;
  }
}
