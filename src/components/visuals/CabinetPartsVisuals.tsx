import type { ReactNode } from 'react';
import type { VisualId } from '../../types/game';

const INK = '#1a2332';

export function renderCabinetPartSvg(visualId: VisualId): ReactNode | null {
  switch (visualId) {
    case 'guardamotor':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Ground shadow */}
          <ellipse cx="184" cy="186" rx="74" ry="11" fill="#c99824" stroke="none" opacity="0.5" />
          {/* 3D Isometric dark charcoal DIN body */}
          {/* Left side face */}
          <polygon points="116,42 152,22 152,164 116,184" fill="#475569" />
          {/* DIN rail rear notch */}
          <polygon points="116,86 126,80 126,126 116,132" fill="#334155" />
          {/* Top face with 3 power terminals */}
          <polygon points="116,42 184,14 252,42 184,70" fill="#64748b" />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={154 + i * 24} cy={38 + i * 7} rx="7" ry="4" fill="#1e293b" />
          ))}
          {/* Main front-right face */}
          <polygon points="184,70 252,42 252,160 184,188" fill="#334155" />
          {/* Stepped front hood */}
          <polygon points="146,56 184,70 184,188 146,172" fill="#475569" />
          <polygon points="186,78 244,54 244,148 186,172" fill="#1e293b" />
          {/* Red STOP button (3D extruded) */}
          <polygon points="194,84 212,77 212,96 194,103" fill="#ef4444" />
          <polygon points="190,81 208,74 212,77 194,84" fill="#f87171" />
          <polygon points="190,81 194,84 194,103 190,100" fill="#b91c1c" />
          {/* Green START button (3D extruded) */}
          <polygon points="220,73 238,66 238,85 220,92" fill="#10b981" />
          <polygon points="216,70 234,63 238,66 220,73" fill="#34d399" />
          <polygon points="216,70 220,73 220,92 216,89" fill="#047857" />
          {/* Precision Rotary Amperage Dial */}
          <ellipse cx="215" cy="128" rx="19" ry="22" fill="#cbd5e1" />
          <ellipse cx="218" cy="127" rx="14" ry="16" fill="#0f172a" />
          <line x1="218" y1="127" x2="228" y2="115" stroke="#f59e0b" strokeWidth="3.2" />
          <circle cx="218" cy="127" r="3.5" fill="#e2e8f0" />
          {/* Bottom 3 screw terminals */}
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={197 + i * 18} cy={173 - i * 7} r="4.5" fill="#94a3b8" />
          ))}
        </g>
      );

    case 'contactor':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="186" rx="76" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Rear magnetic coil housing */}
          <polygon points="104,54 166,26 166,144 104,172" fill="#334155" />
          {/* Top face with brass L1 L2 L3 terminals */}
          <polygon points="104,54 176,20 256,52 184,86" fill="#94a3b8" />
          {/* Separator barriers + brass screws top */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <polygon
                points={`${154 + i * 24},${46 + i * 9} ${172 + i * 24},${38 + i * 9} ${186 + i * 24},${44 + i * 9} ${168 + i * 24},${52 + i * 9}`}
                fill="#d97706"
              />
              <ellipse cx={170 + i * 24} cy={45 + i * 9} rx="5" ry="3" fill="#fde68a" />
            </g>
          ))}
          {/* Main front block */}
          <polygon points="184,86 256,52 256,154 184,188" fill="#475569" />
          <polygon points="140,68 184,86 184,188 140,170" fill="#64748b" />
          {/* Front raised bridge with blue actuator indicator */}
          <polygon points="194,94 246,69 246,132 194,157" fill="#334155" />
          <polygon points="208,104 234,92 234,114 208,126" fill="#0ea5e9" />
          {/* Side A1/A2 coil terminal tab */}
          <polygon points="122,40 144,30 156,35 134,45" fill="#cbd5e1" />
          <circle cx="139" cy="37" r="3" fill="#1e293b" />
          {/* Bottom brass T1 T2 T3 terminals */}
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={198 + i * 20} cy={170 - i * 9} r="5.5" fill="#d97706" />
          ))}
        </g>
      );

    case 'fuente-24v':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="186" rx="76" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Brushed aluminum metallic DIN power supply */}
          <polygon points="108,46 172,18 250,46 186,74" fill="#e2e8f0" />
          {/* Cooling vent slots on top */}
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={146 + i * 16} y1={34 + i * 5} x2={174 + i * 16} y2={24 + i * 5} stroke="#334155" strokeWidth="3.5" />
          ))}
          {/* Left aluminum wall */}
          <polygon points="108,46 186,74 186,184 108,154" fill="#94a3b8" />
          {/* Front metallic brushed face */}
          <polygon points="186,74 250,46 250,156 186,184" fill="#cbd5e1" />
          {/* Dark front control bezel */}
          <polygon points="196,86 240,67 240,124 196,143" fill="#1e293b" />
          {/* Glowing green DC OK LED */}
          <circle cx="208" cy="100" r="5" fill="#10b981" />
          <line x1="218" y1="95" x2="233" y2="89" stroke="#38bdf8" strokeWidth="3" />
          {/* Adjustment potentiometer */}
          <circle cx="222" cy="116" r="6" fill="#94a3b8" />
          <line x1="219" y1="114" x2="225" y2="118" stroke={INK} strokeWidth="1.8" />
          {/* Bottom screw terminal strip (+24V / 0V) */}
          <polygon points="194,150 242,129 242,150 194,171" fill="#334155" />
          <circle cx="204" cy="158" r="4" fill="#ef4444" />
          <circle cx="218" cy="152" r="4" fill="#ef4444" />
          <circle cx="232" cy="146" r="4" fill="#0ea5e9" />
          {/* Side vents */}
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1="124" y1={84 + i * 14} x2="170" y2={100 + i * 14} stroke="#475569" strokeWidth="3" />
          ))}
        </g>
      );

    case 'fusible-electronico':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="186" rx="70" ry="11" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Slim dark-slate 4-channel electronic breaker */}
          <polygon points="118,46 176,20 246,48 188,74" fill="#64748b" />
          <polygon points="118,46 188,74 188,184 118,156" fill="#334155" />
          <polygon points="188,74 246,48 246,158 188,184" fill="#1e293b" />
          {/* 4 vertical channel slices */}
          {[0, 1, 2, 3].map((ch) => {
            const x = 196 + ch * 12;
            const yTop = 76 - ch * 5;
            const fault = ch === 2;
            return (
              <g key={ch}>
                <line x1={x} y1={yTop} x2={x} y2={yTop + 98} stroke="#475569" strokeWidth="1.5" />
                <circle cx={x + 6} cy={yTop + 22} r="3.6" fill={fault ? '#ef4444' : '#10b981'} />
                <rect x={x + 3} y={yTop + 38} width="6" height="12" rx="1.5" fill={fault ? '#f59e0b' : '#94a3b8'} />
                <circle cx={x + 6} cy={yTop + 76} r="3.2" fill="#38bdf8" />
              </g>
            );
          })}
          {/* Side DIN clip silhouette */}
          <polygon points="118,88 108,92 108,126 118,130" fill="#475569" />
        </g>
      );

    case 'bornas-tierra':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="176" rx="116" ry="13" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Steel Omega DIN rail running diagonally in isometric */}
          <polygon points="44,148 310,66 322,74 56,156" fill="#94a3b8" />
          <polygon points="56,156 322,74 322,86 56,168" fill="#64748b" />
          {/* Modular terminal blocks stacked along rail */}
          {[
            { fill: '#cbd5e1', top: '#e2e8f0', side: '#94a3b8' },
            { fill: '#cbd5e1', top: '#e2e8f0', side: '#94a3b8' },
            { fill: '#cbd5e1', top: '#e2e8f0', side: '#94a3b8' },
            { fill: '#16a34a', top: '#facc15', side: '#15803d', pe: true },
            { fill: '#16a34a', top: '#facc15', side: '#15803d', pe: true },
            { fill: '#dc2626', top: '#f87171', side: '#991b1b' },
            { fill: '#1e293b', top: '#475569', side: '#0f172a' },
          ].map((blk, i) => {
            const dx = i * 32;
            const dy = -i * 10;
            return (
              <g key={i} transform={`translate(${dx}, ${dy})`}>
                <polygon points="74,104 98,96 122,110 98,118" fill={blk.top} />
                <polygon points="74,104 98,118 98,164 74,150" fill={blk.fill} />
                <polygon points="98,118 122,110 122,156 98,164" fill={blk.side} />
                {blk.pe && (
                  <polygon points="74,122 98,136 98,150 74,136" fill="#facc15" />
                )}
                <circle cx="86" cy="120" r="3" fill="#0f172a" />
                <circle cx="110" cy="128" r="3" fill="#0f172a" />
              </g>
            );
          })}
        </g>
      );

    case 'termostato-cuadro':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="184" rx="64" ry="10" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Compact light-grey DIN thermostat */}
          <polygon points="122,52 178,26 240,52 184,78" fill="#f1f5f9" />
          <polygon points="122,52 184,78 184,178 122,152" fill="#cbd5e1" />
          <polygon points="184,78 240,52 240,152 184,178" fill="#e2e8f0" />
          {/* Vent slots */}
          {[0, 1, 2].map((i) => (
            <line key={i} x1="136" y1={74 + i * 10} x2="170" y2={88 + i * 10} stroke="#64748b" strokeWidth="2.5" />
          ))}
          {/* Circular graduated blue/red thermostat dial */}
          <ellipse cx="212" cy="116" rx="20" ry="25" fill="#f8fafc" />
          <path d="M202 100a14 18 0 0 1 20 0" fill="none" stroke="#ef4444" strokeWidth="4" />
          <path d="M202 132a14 18 0 0 0 20 0" fill="none" stroke="#0284c7" strokeWidth="4" />
          <ellipse cx="214" cy="116" rx="11" ry="14" fill="#0284c7" />
          <line x1="214" y1="116" x2="222" y2="105" stroke="#ffffff" strokeWidth="3" />
        </g>
      );

    case 'cuadro-fuerza-control':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="184" cy="190" rx="118" ry="10" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Open industrial cabinet enclosure */}
          <polygon points="122,22 288,18 308,30 142,34" fill="#cbd5e1" />
          <polygon points="142,34 308,30 308,184 142,188" fill="#64748b" />
          <polygon points="150,42 298,38 298,176 150,180" fill="#94a3b8" />
          {/* Open cabinet door left */}
          <polygon points="64,30 142,34 142,188 64,176" fill="#cbd5e1" />
          <polygon points="74,40 134,43 134,176 74,167" fill="#94a3b8" />
          {/* Top DIN rail: Fuerza (breakers + contactor) */}
          <rect x="160" y="54" width="128" height="32" rx="3" fill="#e2e8f0" />
          <rect x="166" y="58" width="22" height="24" fill="#f8fafc" />
          <rect x="192" y="58" width="24" height="24" fill="#0284c7" />
          <rect x="220" y="58" width="24" height="24" fill="#334155" />
          <rect x="248" y="58" width="34" height="24" fill="#475569" />
          {/* Middle DIN rail: Control (PLC + 24V PSU + Switch) */}
          <rect x="160" y="102" width="128" height="32" rx="3" fill="#475569" />
          <rect x="166" y="106" width="44" height="24" fill="#334155" />
          <circle cx="174" cy="116" r="3" fill="#22c55e" stroke="none" />
          <rect x="216" y="106" width="30" height="24" fill="#cbd5e1" />
          <rect x="252" y="106" width="30" height="24" fill="#1e293b" />
          {/* Bottom DIN rail: Terminal blocks */}
          <rect x="160" y="148" width="128" height="18" rx="2" fill="#cbd5e1" />
          <rect x="220" y="148" width="18" height="18" fill="#16a34a" />
          <rect x="238" y="148" width="18" height="18" fill="#facc15" />
        </g>
      );

    case 'diferencial':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="186" rx="74" ry="11" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Light-grey DIN RCCB body */}
          <polygon points="108,42 178,16 254,44 184,70" fill="#f1f5f9" />
          <polygon points="108,42 184,70 184,182 108,154" fill="#cbd5e1" />
          <polygon points="184,70 254,44 254,156 184,182" fill="#e2e8f0" />
          {/* Toggle lever */}
          <polygon points="196,104 220,95 220,124 196,133" fill="#0284c7" />
          {/* Blue Test button */}
          <polygon points="228,84 244,78 244,98 228,104" fill="#2563eb" />
          {/* Green/red status window */}
          <polygon points="198,84 216,77 216,89 198,96" fill="#22c55e" />
        </g>
      );

    case 'magnetotermico':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="186" rx="78" ry="11" fill="#c99824" stroke="none" opacity="0.5" />
          {/* 3-pole MCB block */}
          <polygon points="102,44 176,16 258,46 184,74" fill="#f1f5f9" />
          <polygon points="102,44 184,74 184,184 102,154" fill="#cbd5e1" />
          <polygon points="184,74 258,46 258,156 184,184" fill="#e2e8f0" />
          {/* Pole seams */}
          <line x1="208" y1="65" x2="208" y2="174" stroke="#94a3b8" strokeWidth="1.8" />
          <line x1="234" y1="55" x2="234" y2="164" stroke="#94a3b8" strokeWidth="1.8" />
          {/* Blue header band */}
          <polygon points="186,82 256,56 256,74 186,100" fill="#0284c7" />
          {/* Linked dark toggle bar */}
          <polygon points="192,110 250,88 250,112 192,134" fill="#1e293b" />
        </g>
      );

    case 'plc-s7':
      return (
        <g stroke={INK} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="186" rx="92" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Modular dark-slate PLC CPU + I/O slice */}
          <polygon points="88,44 186,18 272,48 174,74" fill="#64748b" />
          <polygon points="88,44 174,74 174,176 88,146" fill="#334155" />
          <polygon points="174,74 272,48 272,150 174,176" fill="#475569" />
          {/* Front teal/dark faceplate */}
          <polygon points="184,84 260,64 260,136 184,156" fill="#1e293b" />
          <circle cx="196" cy="98" r="4" fill="#22c55e" stroke="none" />
          <circle cx="210" cy="94" r="4" fill="#f59e0b" stroke="none" />
          <circle cx="224" cy="90" r="4" fill="#38bdf8" stroke="none" />
          <polygon points="194,126 218,120 218,142 194,148" fill="#0f172a" stroke="#94a3b8" />
        </g>
      );

    case 'seta-emergencia':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="184" rx="76" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Safety yellow enclosure box */}
          <polygon points="104,90 180,60 256,90 180,120" fill="#fde047" />
          <polygon points="104,90 180,120 180,178 104,148" fill="#eab308" />
          <polygon points="180,120 256,90 256,148 180,178" fill="#ca8a04" />
          {/* Red mushroom head */}
          <ellipse cx="180" cy="84" rx="22" ry="11" fill="#1e293b" />
          <rect x="166" y="64" width="28" height="22" fill="#b91c1c" />
          <ellipse cx="180" cy="60" rx="44" ry="22" fill="#dc2626" />
          <ellipse cx="180" cy="54" rx="44" ry="20" fill="#ef4444" />
        </g>
      );

    case 'switch-industrial':
      return (
        <g stroke={INK} strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="186" rx="72" ry="11" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Rugged metallic DIN Ethernet switch */}
          <polygon points="116,40 184,18 248,42 180,64" fill="#94a3b8" />
          <polygon points="116,40 180,64 180,178 116,154" fill="#334155" />
          <polygon points="180,64 248,42 248,156 180,178" fill="#1e293b" />
          {/* 4 RJ45 ports */}
          {[0, 1, 2, 3].map((p) => (
            <g key={p}>
              <polygon
                points={`194,${76 + p * 22} 218,${69 + p * 22} 218,${85 + p * 22} 194,${92 + p * 22}`}
                fill="#0f172a"
                stroke="#94a3b8"
              />
              <circle cx="228" cy={75 + p * 22} r="3" fill="#22c55e" stroke="none" />
            </g>
          ))}
        </g>
      );

    default:
      return null;
  }
}
