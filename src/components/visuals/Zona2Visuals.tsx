import type { ReactNode } from 'react';
import type { VisualId } from '../../types/game';

const INK = '#1a2332';

export function renderZona2Svg(visualId: VisualId): ReactNode | null {
  switch (visualId) {
    case 'puertas-logicas':
      return (
        <g stroke={INK} strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
          <rect x="12" y="10" width="336" height="190" rx="10" fill="#131e30" />

          {/* Row 1: AND, OR, NOT */}
          {/* AND */}
          <rect x="22" y="20" width="98" height="66" rx="7" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
          <line x1="32" y1="43" x2="46" y2="43" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="32" y1="59" x2="46" y2="59" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M46 35h18a16 16 0 0 1 0 32H46Z" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
          <line x1="80" y1="51" x2="96" y2="51" stroke="#34d399" strokeWidth="2.2" />
          <text x="71" y="79" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">AND · A·B</text>

          {/* OR */}
          <rect x="131" y="20" width="98" height="66" rx="7" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
          <line x1="141" y1="43" x2="157" y2="43" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="141" y1="59" x2="157" y2="59" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M153 35c7 9 7 23 0 32h16c12 0 21-6 26-16-5-10-14-16-26-16Z" fill="#059669" stroke="#a7f3d0" strokeWidth="2" />
          <line x1="195" y1="51" x2="210" y2="51" stroke="#34d399" strokeWidth="2.2" />
          <text x="180" y="79" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">OR · A+B</text>

          {/* NOT */}
          <rect x="240" y="20" width="98" height="66" rx="7" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
          <line x1="252" y1="51" x2="268" y2="51" stroke="#38bdf8" strokeWidth="2.2" />
          <polygon points="268,36 296,51 268,66" fill="#d97706" stroke="#fde68a" strokeWidth="2" />
          <circle cx="301" cy="51" r="4.5" fill="#131e30" stroke="#fde68a" strokeWidth="2" />
          <line x1="306" y1="51" x2="324" y2="51" stroke="#fbbf24" strokeWidth="2.2" />
          <text x="289" y="79" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">NOT · !A</text>

          {/* Row 2: NAND, NOR, XOR */}
          {/* NAND */}
          <rect x="22" y="95" width="98" height="66" rx="7" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
          <line x1="32" y1="118" x2="46" y2="118" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="32" y1="134" x2="46" y2="134" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M46 110h16a16 16 0 0 1 0 32H46Z" fill="#7c3aed" stroke="#ddd6fe" strokeWidth="2" />
          <circle cx="83" cy="126" r="4.2" fill="#131e30" stroke="#ddd6fe" strokeWidth="2" />
          <line x1="87" y1="126" x2="104" y2="126" stroke="#c4b5fd" strokeWidth="2.2" />
          <text x="71" y="154" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">NAND · !(A·B)</text>

          {/* NOR */}
          <rect x="131" y="95" width="98" height="66" rx="7" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
          <line x1="140" y1="118" x2="155" y2="118" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="140" y1="134" x2="155" y2="134" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M151 110c7 9 7 23 0 32h14c12 0 21-6 26-16-5-10-14-16-26-16Z" fill="#e11d48" stroke="#fecdd3" strokeWidth="2" />
          <circle cx="196" cy="126" r="4.2" fill="#131e30" stroke="#fecdd3" strokeWidth="2" />
          <line x1="201" y1="126" x2="216" y2="126" stroke="#fda4af" strokeWidth="2.2" />
          <text x="180" y="154" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">NOR · !(A+B)</text>

          {/* XOR */}
          <rect x="240" y="95" width="98" height="66" rx="7" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
          <line x1="248" y1="118" x2="265" y2="118" stroke="#38bdf8" strokeWidth="2.2" />
          <line x1="248" y1="134" x2="265" y2="134" stroke="#38bdf8" strokeWidth="2.2" />
          <path d="M258 110c7 9 7 23 0 32" fill="none" stroke="#67e8f9" strokeWidth="2.2" />
          <path d="M264 110c7 9 7 23 0 32h15c12 0 21-6 26-16-5-10-14-16-26-16Z" fill="#0891b2" stroke="#a5f3fc" strokeWidth="2" />
          <line x1="305" y1="126" x2="322" y2="126" stroke="#67e8f9" strokeWidth="2.2" />
          <text x="289" y="154" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">XOR · A⊕B</text>

          {/* Footer pill */}
          <rect x="34" y="170" width="292" height="22" rx="11" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="180" y="184.5" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">
            IEC 61131-3 · LD · FBD · ST · IL · SFC
          </text>
        </g>
      );

    case 'arquitectura-iot-opcua':
      return (
        <g stroke={INK} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
          <rect x="12" y="10" width="336" height="190" rx="10" fill="#131e30" />

          {/* Top Layer: Cloud / ERP / SCM */}
          <rect x="26" y="20" width="144" height="36" rx="7" fill="#7c3aed" stroke="#ddd6fe" />
          <text x="98" y="36" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">ERP · SCM</text>
          <text x="98" y="49" textAnchor="middle" fill="#ede9fe" fontSize="8" stroke="none">Finanzas · Suministro</text>

          <rect x="190" y="20" width="144" height="36" rx="7" fill="#0891b2" stroke="#a5f3fc" />
          <text x="262" y="36" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">IIoT · CLOUD</text>
          <text x="262" y="49" textAnchor="middle" fill="#cffafe" fontSize="8" stroke="none">MQTT · APIs · Predictivo</text>

          {/* Connectors */}
          <path d="M98 56v22M262 56v22" stroke="#94a3b8" strokeWidth="2.4" strokeDasharray="4 3" />

          {/* Middle Layer: MES & SCADA */}
          <rect x="26" y="78" width="144" height="36" rx="7" fill="#2563eb" stroke="#bfdbfe" />
          <text x="98" y="94" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">MES · PLANTA</text>
          <text x="98" y="107" textAnchor="middle" fill="#dbeafe" fontSize="8" stroke="none">Órdenes · OEE · Calidad</text>

          <rect x="190" y="78" width="144" height="36" rx="7" fill="#0284c7" stroke="#bae6fd" />
          <text x="262" y="94" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">SCADA · HMI</text>
          <text x="262" y="107" textAnchor="middle" fill="#e0f2fe" fontSize="8" stroke="none">Supervisión · Alarmas</text>

          {/* Horizontal interoperability bus */}
          <rect x="66" y="124" width="228" height="22" rx="11" fill="#059669" stroke="#a7f3d0" strokeWidth="1.6" />
          <text x="180" y="138.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">
            OPC UA + TSN · GATEWAY · SOA
          </text>
          <path d="M98 114v10M262 114v10M98 146v10M262 146v10" stroke="#34d399" strokeWidth="2.4" />

          {/* Bottom Layer: PLC/CNC + Campo */}
          <rect x="26" y="156" width="144" height="34" rx="7" fill="#d97706" stroke="#fde68a" />
          <text x="98" y="171" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">PLC · CNC · DCS</text>
          <text x="98" y="183" textAnchor="middle" fill="#fef3c7" fontSize="8" stroke="none">Control determinista</text>

          <rect x="190" y="156" width="144" height="34" rx="7" fill="#475569" stroke="#cbd5e1" />
          <text x="262" y="171" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">CAMPO · BUSES</text>
          <text x="262" y="183" textAnchor="middle" fill="#e2e8f0" fontSize="8" stroke="none">Sensores · Actuadores</text>
        </g>
      );

    case 'cnc-fresadora':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="188" rx="120" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Isometric CNC machining center enclosure */}
          <polygon points="72,48 188,20 264,46 148,74" fill="#e2e8f0" />
          <polygon points="72,48 148,74 148,176 72,150" fill="#cbd5e1" />
          <polygon points="148,74 264,46 264,148 148,176" fill="#475569" />
          {/* Viewing window */}
          <polygon points="160,82 252,60 252,124 160,146" fill="#0f172a" />
          {/* Spindle + tool + table */}
          <polygon points="196,74 214,70 214,102 196,106" fill="#94a3b8" />
          <polygon points="201,105 209,103 205,120" fill="#f59e0b" />
          <polygon points="168,128 242,110 242,122 168,140" fill="#64748b" />
          <polygon points="188,118 222,110 222,122 188,130" fill="#38bdf8" />
          {/* Control pendant */}
          <polygon points="264,74 304,64 304,132 264,142" fill="#334155" />
          <polygon points="270,82 298,75 298,104 270,111" fill="#0ea5e9" />
          <circle cx="278" cy="122" r="4" fill="#22c55e" />
          <circle cx="292" cy="119" r="4" fill="#ef4444" />
        </g>
      );

    case 'bus-can-modbus':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="184" rx="116" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* DIN rail bus module */}
          <polygon points="94,42 156,26 196,42 134,58" fill="#cbd5e1" />
          <polygon points="94,42 134,58 134,154 94,138" fill="#64748b" />
          <polygon points="134,58 196,42 196,138 134,154" fill="#94a3b8" />
          {/* Green terminal block */}
          <polygon points="142,112 188,100 188,130 142,142" fill="#16a34a" />
          {/* DB9 connector */}
          <polygon points="148,70 182,61 182,88 148,97" fill="#334155" />
          <circle cx="158" cy="79" r="2.2" fill="#fbbf24" stroke="none" />
          <circle cx="166" cy="77" r="2.2" fill="#fbbf24" stroke="none" />
          <circle cx="174" cy="75" r="2.2" fill="#fbbf24" stroke="none" />
          {/* Twisted pair shielded cable */}
          <path d="M188 118c34 10 68-8 78-30 10-22-14-36-28-20-12 14 2 44 26 60 16 10 22 24 6 34" fill="none" stroke="#475569" strokeWidth="9" />
          <path d="M268 158c8 4 16 4 24 0" fill="none" stroke="#ef4444" strokeWidth="3" />
          <path d="M266 164c8 4 16 4 24 0" fill="none" stroke="#0284c7" strokeWidth="3" />
        </g>
      );

    case 'red-ethercat-anillo':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="184" rx="126" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Ring cable */}
          <ellipse cx="180" cy="110" rx="108" ry="52" fill="none" stroke="#16a34a" strokeWidth="7" />
          {/* Master controller top */}
          <polygon points="142,36 180,22 218,36 180,50" fill="#475569" />
          <polygon points="142,36 180,50 180,82 142,68" fill="#1e293b" />
          <polygon points="180,50 218,36 218,68 180,82" fill="#334155" />
          <circle cx="192" cy="58" r="3" fill="#22c55e" stroke="none" />
          <circle cx="204" cy="54" r="3" fill="#38bdf8" stroke="none" />
          {/* Slave left */}
          <polygon points="56,112 90,98 124,112 90,126" fill="#cbd5e1" />
          <polygon points="56,112 90,126 90,156 56,142" fill="#64748b" />
          <polygon points="90,126 124,112 124,142 90,156" fill="#94a3b8" />
          <circle cx="102" cy="134" r="3" fill="#22c55e" stroke="none" />
          {/* Slave right */}
          <polygon points="236,112 270,98 304,112 270,126" fill="#cbd5e1" />
          <polygon points="236,112 270,126 270,156 236,142" fill="#64748b" />
          <polygon points="270,126 304,112 304,142 270,156" fill="#94a3b8" />
          <circle cx="282" cy="134" r="3" fill="#f59e0b" stroke="none" />
        </g>
      );

    case 'firewall-ot':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="184" rx="108" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Aluminum heatsink industrial firewall */}
          <polygon points="104,40 198,18 256,42 162,64" fill="#94a3b8" />
          <polygon points="104,40 162,64 162,166 104,142" fill="#334155" />
          <polygon points="162,64 256,42 256,144 162,166" fill="#1e293b" />
          {/* RJ45 ports */}
          <polygon points="174,118 192,114 192,134 174,138" fill="#0f172a" stroke="#64748b" />
          <polygon points="198,112 216,108 216,128 198,132" fill="#0f172a" stroke="#64748b" />
          <polygon points="222,106 240,102 240,122 222,126" fill="#0f172a" stroke="#64748b" />
          {/* Shield/Lock emblem */}
          <path d="M206 64l18 6v14c0 12-8 20-18 25-10-5-18-13-18-25V70Z" fill="#0284c7" stroke="#bae6fd" />
          <circle cx="174" cy="82" r="3" fill="#22c55e" stroke="none" />
          <circle cx="174" cy="94" r="3" fill="#38bdf8" stroke="none" />
        </g>
      );

    case 'gateway-protocolos':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="184" rx="112" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          {/* Two-tone gateway housing */}
          <polygon points="98,42 184,22 262,48 176,68" fill="#0d9488" />
          <polygon points="98,42 176,68 176,162 98,136" fill="#1e293b" />
          <polygon points="176,68 262,48 262,142 176,162" fill="#334155" />
          {/* Serial port left face */}
          <polygon points="116,78 154,90 154,116 116,104" fill="#475569" />
          {/* Ethernet ports right face */}
          <polygon points="190,98 214,92 214,118 190,124" fill="#0f172a" stroke="#94a3b8" />
          <polygon points="224,90 248,84 248,110 224,116" fill="#0f172a" stroke="#94a3b8" />
          {/* Status LEDs */}
          <circle cx="196" cy="76" r="3.2" fill="#22c55e" stroke="none" />
          <circle cx="210" cy="72" r="3.2" fill="#38bdf8" stroke="none" />
          <circle cx="224" cy="68" r="3.2" fill="#f59e0b" stroke="none" />
        </g>
      );

    case 'normativa-seguridad-sil':
      return (
        <g stroke={INK} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
          <rect x="12" y="10" width="336" height="190" rx="10" fill="#131e30" />

          {/* Header title bar */}
          <rect x="24" y="18" width="312" height="22" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="180" y="32.5" textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">
            SEGURIDAD INDUSTRIAL · CICLO DE VIDA COMPLETO
          </text>

          {/* 3 Pillars Row */}
          <rect x="24" y="48" width="98" height="44" rx="7" fill="#0284c7" stroke="#bae6fd" />
          <text x="73" y="65" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">CIBERNÉTICA</text>
          <text x="73" y="80" textAnchor="middle" fill="#e0f2fe" fontSize="7.6" stroke="none">Firewall · Parches · IDS</text>

          <rect x="131" y="48" width="98" height="44" rx="7" fill="#d97706" stroke="#fde68a" />
          <text x="180" y="65" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">FÍSICA</text>
          <text x="180" y="80" textAnchor="middle" fill="#fef3c7" fontSize="7.6" stroke="none">Barreras · LOTO · Paro</text>

          <rect x="238" y="48" width="98" height="44" rx="7" fill="#059669" stroke="#a7f3d0" />
          <text x="287" y="65" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">FUNCIONAL</text>
          <text x="287" y="80" textAnchor="middle" fill="#d1fae5" fontSize="7.6" stroke="none">Fallo Seguro · SIL 1–4</text>

          {/* Normative Grid */}
          <rect x="24" y="102" width="150" height="40" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
          <text x="99" y="118" textAnchor="middle" fill="#fbbf24" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">ISO &amp; UNIÓN EUROPEA</text>
          <text x="99" y="132" textAnchor="middle" fill="#e2e8f0" fontSize="7.6" stroke="none">ISO 12100/13849 · 2006/42/CE</text>

          <rect x="186" y="102" width="150" height="40" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
          <text x="261" y="118" textAnchor="middle" fill="#fda4af" fontSize="8.8" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">NFPA · ANSI · OSHA</text>
          <text x="261" y="132" textAnchor="middle" fill="#e2e8f0" fontSize="7.6" stroke="none">NFPA 79/70E · R15.06 · 1910.147</text>

          {/* IEC 61508 vs 61511 bottom bar */}
          <rect x="24" y="150" width="150" height="40" rx="6" fill="#7c3aed" stroke="#ddd6fe" strokeWidth="1.6" />
          <text x="99" y="166" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">IEC 61508 (E/E/PE)</text>
          <text x="99" y="180" textAnchor="middle" fill="#ede9fe" fontSize="7.6" stroke="none">Marco multisectorial · SIL</text>

          <rect x="186" y="150" width="150" height="40" rx="6" fill="#e11d48" stroke="#fecdd3" strokeWidth="1.6" />
          <text x="261" y="166" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">IEC 61511 (SIS)</text>
          <text x="261" y="180" textAnchor="middle" fill="#ffe4e6" fontSize="7.6" stroke="none">Procesos · Gestión cambio</text>
        </g>
      );

    case 'python-ot-codigo':
      return (
        <g stroke={INK} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
          <rect x="14" y="12" width="332" height="186" rx="10" fill="#0f172a" />
          {/* Top terminal window dots */}
          <rect x="14" y="12" width="332" height="24" rx="10" fill="#1e293b" stroke="none" />
          <circle cx="30" cy="24" r="4" fill="#ef4444" stroke="none" />
          <circle cx="44" cy="24" r="4" fill="#f59e0b" stroke="none" />
          <circle cx="58" cy="24" r="4" fill="#22c55e" stroke="none" />
          <text x="180" y="27.5" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" stroke="none">
            python_ot_planta.py · Python 3 ↔ PLC
          </text>
          {/* Styled code lines */}
          <text x="28" y="58" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" stroke="none">import planta_sim</text>
          <text x="28" y="78" fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono, monospace" stroke="none">plc = planta_sim.ModbusPLC()</text>
          <text x="28" y="98" fill="#fde68a" fontSize="10" fontFamily="JetBrains Mono, monospace" stroke="none">temp = plc.leer_registro(40001) / 10</text>
          <text x="28" y="118" fill="#c4b5fd" fontSize="10" fontFamily="JetBrains Mono, monospace" stroke="none">if temp &gt; 80:</text>
          <text x="44" y="136" fill="#4ade80" fontSize="10" fontFamily="JetBrains Mono, monospace" stroke="none">plc.escribir_coil(1, True)</text>
          {/* Output badge */}
          <rect x="26" y="152" width="308" height="32" rx="7" fill="#052e16" stroke="#22c55e" strokeWidth="1.5" />
          <text x="180" y="172" textAnchor="middle" fill="#4ade80" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">
            ▶ RETO RÁPIDO · CAZA EL BUG / PREDICE SALIDA
          </text>
        </g>
      );

    case 'cortina-seguridad':
    case 'candado-loto':
    case 'cobot-colaborativo':
    case 'impresora-3d-industrial':
    case 'plc-arquitectura':
    case 'dcs-sala-control':
    case 'bus-profibus':
    case 'bus-asi-amarillo':
    case 'iot-wireless-cloud':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="184" rx="108" ry="12" fill="#c99824" stroke="none" opacity="0.5" />
          <polygon points="104,46 186,26 256,50 174,70" fill="#cbd5e1" />
          <polygon points="104,46 174,70 174,158 104,134" fill="#475569" />
          <polygon points="174,70 256,50 256,138 174,158" fill="#64748b" />
          <circle cx="196" cy="92" r="4" fill="#22c55e" stroke="none" />
          <circle cx="212" cy="88" r="4" fill="#38bdf8" stroke="none" />
        </g>
      );

    default:
      return null;
  }
}
