import type { ReactNode } from 'react';
import type { VisualId } from '../../types/game';

const INK = '#1a2332';

export function renderSystemSvg(visualId: VisualId): ReactNode | null {
  switch (visualId) {
    case 'piramide-cim':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="180" cy="192" rx="134" ry="10" fill="#c99824" stroke="none" opacity="0.5" />
          {/* 3D Isometric 5-level stepped pyramid */}
          {/* N0 Campo (Bottom) */}
          <polygon points="48,162 180,126 312,162 180,192" fill="#f97316" />
          <polygon points="48,162 180,192 180,174 48,144" fill="#ea580c" />
          <polygon points="180,192 312,162 312,144 180,174" fill="#c2410c" />
          <polygon points="48,144 180,114 312,144 180,174" fill="#fb923c" />

          {/* N1 Control PLC */}
          <polygon points="74,116 180,142 180,162 74,136" fill="#059669" />
          <polygon points="180,142 286,116 286,136 180,162" fill="#047857" />
          <polygon points="74,116 180,92 286,116 180,142" fill="#34d399" />

          {/* N2 SCADA / HMI */}
          <polygon points="100,88 180,110 180,128 100,106" fill="#0284c7" />
          <polygon points="180,110 260,88 260,106 180,128" fill="#0369a1" />
          <polygon points="100,88 180,68 260,88 180,110" fill="#38bdf8" />

          {/* N3 MES */}
          <polygon points="126,60 180,78 180,94 126,76" fill="#2563eb" />
          <polygon points="180,78 234,60 234,76 180,94" fill="#1d4ed8" />
          <polygon points="126,60 180,44 234,60 180,78" fill="#60a5fa" />

          {/* N4 ERP Apex */}
          <polygon points="180,14 148,46 180,58" fill="#7c3aed" />
          <polygon points="180,14 212,46 180,58" fill="#5b21b6" />

          {/* Clean side callout pills */}
          <g stroke="none" fontFamily="JetBrains Mono, monospace" fontWeight="800" fontSize="9.5">
            <rect x="242" y="22" width="88" height="20" rx="4" fill="#1e293b" />
            <text x="286" y="35" textAnchor="middle" fill="#c4b5fd">N4 · ERP</text>
            <rect x="256" y="54" width="88" height="20" rx="4" fill="#1e293b" />
            <text x="300" y="67" textAnchor="middle" fill="#93c5fd">N3 · MES</text>
            <rect x="14" y="78" width="96" height="20" rx="4" fill="#1e293b" />
            <text x="62" y="91" textAnchor="middle" fill="#7dd3fc">N2 · SCADA</text>
            <rect x="14" y="112" width="96" height="20" rx="4" fill="#1e293b" />
            <text x="62" y="125" textAnchor="middle" fill="#6ee7b7">N1 · PLC</text>
            <rect x="246" y="168" width="102" height="20" rx="4" fill="#1e293b" />
            <text x="297" y="181" textAnchor="middle" fill="#fdba74">N0 · CAMPO</text>
          </g>
        </g>
      );

    case 'lazo-cerrado':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <rect x="14" y="14" width="332" height="182" rx="10" fill="#131e30" />
          <text x="24" y="66" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" stroke="none">Consigna</text>
          <path d="M24 78h44" stroke="#38bdf8" strokeWidth="3" />
          <circle cx="80" cy="78" r="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
          <text x="76" y="77" fill="#34d399" fontSize="11" fontWeight="800" stroke="none">+</text>
          <text x="77" y="88" fill="#fbbf24" fontSize="12" fontWeight="800" stroke="none">−</text>
          <path d="M92 78h20" stroke="#38bdf8" strokeWidth="3" />
          <rect x="112" y="56" width="66" height="44" rx="6" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
          <text x="145" y="76" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">PLC</text>
          <text x="145" y="90" textAnchor="middle" fill="#e0f2fe" fontSize="8" stroke="none">Controlador</text>
          <path d="M178 78h18" stroke="#38bdf8" strokeWidth="3" />
          <rect x="196" y="56" width="64" height="44" rx="6" fill="#d97706" stroke="#fde68a" strokeWidth="2" />
          <text x="228" y="76" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">ACTUADOR</text>
          <text x="228" y="90" textAnchor="middle" fill="#fef3c7" fontSize="8" stroke="none">Válvula/Motor</text>
          <path d="M260 78h18" stroke="#fbbf24" strokeWidth="3" />
          <rect x="278" y="56" width="58" height="44" rx="6" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
          <text x="307" y="76" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">PROCESO</text>
          <text x="307" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="8" stroke="none">Salida PV</text>
          <path d="M307 100v54H80V90" fill="none" stroke="#34d399" strokeWidth="2.8" strokeDasharray="6 3" />
          <rect x="144" y="136" width="106" height="34" rx="6" fill="#059669" stroke="#a7f3d0" strokeWidth="2" />
          <text x="197" y="157" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">SENSOR (FEEDBACK)</text>
          <polygon points="80,91 74,102 86,102" fill="#34d399" stroke="none" />
        </g>
      );

    case 'automatizacion-tipos':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <rect x="14" y="14" width="332" height="182" rx="10" fill="#131e30" />
          <line x1="48" y1="168" x2="328" y2="168" stroke="#94a3b8" strokeWidth="2.2" />
          <line x1="48" y1="168" x2="48" y2="28" stroke="#94a3b8" strokeWidth="2.2" />
          <text x="188" y="186" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace" stroke="none">VOLUMEN DE PRODUCCIÓN →</text>
          <text x="28" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace" transform="rotate(-90 28 100)" stroke="none">FLEXIBILIDAD →</text>

          <rect x="68" y="34" width="118" height="40" rx="6" fill="#059669" stroke="#a7f3d0" />
          <text x="127" y="52" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">FLEXIBLE</text>
          <text x="127" y="66" textAnchor="middle" fill="#d1fae5" fontSize="8.5" stroke="none">Robots · Multiproducto</text>

          <rect x="134" y="82" width="122" height="38" rx="6" fill="#0284c7" stroke="#bae6fd" />
          <text x="195" y="99" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">PROGRAMABLE</text>
          <text x="195" y="113" textAnchor="middle" fill="#e0f2fe" fontSize="8.5" stroke="none">Por lotes · PLC / CNC</text>

          <rect x="206" y="126" width="120" height="36" rx="6" fill="#d97706" stroke="#fde68a" />
          <text x="266" y="143" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">FIJA / RÍGIDA</text>
          <text x="266" y="156" textAnchor="middle" fill="#fef3c7" fontSize="8.5" stroke="none">Masiva · Monoproducto</text>
        </g>
      );

    case 'continuo-discreto':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <rect x="14" y="16" width="158" height="178" rx="10" fill="#131e30" />
          <text x="93" y="38" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">CONTINUO</text>
          <rect x="44" y="54" width="52" height="72" rx="8" fill="#334155" stroke="#94a3b8" />
          <rect x="47" y="84" width="46" height="39" rx="4" fill="#0284c7" stroke="none" />
          <path d="M96 106h44v26" fill="none" stroke="#38bdf8" strokeWidth="6" />
          <path d="M30 160q18-16 36 0t36 0 36 0" fill="none" stroke="#34d399" strokeWidth="3" />
          <text x="93" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" stroke="none">Flujo · 4–20 mA (Analógico)</text>

          <rect x="188" y="16" width="158" height="178" rx="10" fill="#131e30" />
          <text x="267" y="38" textAnchor="middle" fill="#fbbf24" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">DISCRETO</text>
          <rect x="204" y="112" width="126" height="14" rx="7" fill="#64748b" />
          <rect x="216" y="82" width="26" height="28" rx="3" fill="#f59e0b" />
          <rect x="252" y="82" width="26" height="28" rx="3" fill="#f59e0b" />
          <rect x="288" y="82" width="26" height="28" rx="3" fill="#f59e0b" />
          <path d="M206 164h18v-18h20v18h18v-18h20v18h22" fill="none" stroke="#fde68a" strokeWidth="3" />
          <text x="267" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="8.5" stroke="none">Unidades · 0/1 (Digital)</text>
        </g>
      );

    case 'ciclo-scan':
      return (
        <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
          <rect x="14" y="14" width="332" height="182" rx="10" fill="#131e30" />
          <circle cx="180" cy="105" r="58" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 5" />
          <text x="180" y="102" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">CICLO</text>
          <text x="180" y="118" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700" stroke="none">1–20 ms</text>

          <rect x="120" y="24" width="120" height="28" rx="6" fill="#059669" stroke="#a7f3d0" />
          <text x="180" y="42" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">1. ENTRADAS (PAE)</text>

          <rect x="236" y="91" width="98" height="28" rx="6" fill="#0284c7" stroke="#bae6fd" />
          <text x="285" y="109" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">2. PROGRAMA</text>

          <rect x="120" y="158" width="120" height="28" rx="6" fill="#d97706" stroke="#fde68a" />
          <text x="180" y="176" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">3. SALIDAS (PAA)</text>

          <rect x="26" y="91" width="98" height="28" rx="6" fill="#7c3aed" stroke="#ddd6fe" />
          <text x="75" y="109" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800" stroke="none">4. DIAGNÓSTICO</text>
        </g>
      );

    case 'hmi-scada':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="182" cy="186" rx="116" ry="11" fill="#c99824" stroke="none" opacity="0.5" />
          {/* 3D Isometric chamfered industrial HMI bezel */}
          <polygon points="56,36 286,18 308,32 78,50" fill="#64748b" />
          <polygon points="56,36 78,50 78,176 56,162" fill="#334155" />
          <polygon points="78,50 308,32 308,162 78,180" fill="#475569" />
          {/* Dark crisp touchscreen */}
          <polygon points="90,58 296,42 296,150 90,166" fill="#0b1320" />
          {/* Clean tank gauge + green trend line + soft-buttons */}
          <polygon points="104,76 146,73 146,136 104,139" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
          <polygon points="106,98 144,95 144,134 106,137" fill="#0284c7" stroke="none" />
          <polyline points="162,114 186,96 208,100 232,78 258,82 282,66" fill="none" stroke="#34d399" strokeWidth="3.5" />
          <polygon points="164,128 218,124 218,144 164,148" fill="#10b981" />
          <polygon points="228,123 282,119 282,139 228,143" fill="#ef4444" />
        </g>
      );

    default:
      return null;
  }
}
