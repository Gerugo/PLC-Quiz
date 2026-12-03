import type { ReactNode } from 'react';
import type { VisualId } from '../../types/game';

export function renderSystemSvg(visualId: VisualId): ReactNode | null {
  switch (visualId) {
    case 'piramide-cim':
      return (
        <>
          {/* 5 trapezoid-like stacked bars */}
          <polygon points="180,18 228,50 132,50" fill="#7c3aed" stroke="#c4b5fd" strokeWidth="1.5" />
          <text x="180" y="43" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">N4</text>

          <polygon points="128,54 232,54 252,84 108,84" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.5" />
          <text x="180" y="73" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">NIVEL 3 · MES</text>

          <polygon points="104,88 256,88 278,118 82,118" fill="#0284c7" stroke="#7dd3fc" strokeWidth="1.5" />
          <text x="180" y="107" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">NIVEL 2 · SCADA / HMI</text>

          <polygon points="78,122 282,122 304,152 56,152" fill="#059669" stroke="#6ee7b7" strokeWidth="1.5" />
          <text x="180" y="141" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">NIVEL 1 · CONTROL (PLC)</text>

          <polygon points="52,156 308,156 332,188 28,188" fill="#d97706" stroke="#fde68a" strokeWidth="1.5" />
          <text x="180" y="176" textAnchor="middle" fill="#0f172a" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="800">NIVEL 0 · CAMPO (SENSORES / ACTUADORES)</text>
        </>
      );

    case 'lazo-cerrado':
      return (
        <>
          {/* Setpoint input */}
          <text x="20" y="70" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Consigna</text>
          <path d="M22 80h46" stroke="#38bdf8" strokeWidth="2.5" />
          {/* Summing junction */}
          <circle cx="80" cy="80" r="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="76" y="79" fill="#10b981" fontSize="11" fontWeight="700">+</text>
          <text x="77" y="90" fill="#f59e0b" fontSize="12" fontWeight="700">−</text>
          {/* Controller */}
          <path d="M92 80h22" stroke="#38bdf8" strokeWidth="2.5" />
          <rect x="114" y="60" width="66" height="40" rx="5" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          <text x="147" y="78" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">PLC</text>
          <text x="147" y="91" textAnchor="middle" fill="#bae6fd" fontSize="8">Controlador</text>
          {/* Actuator */}
          <path d="M180 80h18" stroke="#38bdf8" strokeWidth="2.5" />
          <rect x="198" y="60" width="64" height="40" rx="5" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
          <text x="230" y="78" textAnchor="middle" fill="#fef3c7" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">ACTUADOR</text>
          <text x="230" y="91" textAnchor="middle" fill="#fde68a" fontSize="8">Válvula/Motor</text>
          {/* Process */}
          <path d="M262 80h18" stroke="#f59e0b" strokeWidth="2.5" />
          <rect x="280" y="60" width="62" height="40" rx="5" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
          <text x="311" y="78" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">PROCESO</text>
          <text x="311" y="91" textAnchor="middle" fill="#cbd5e1" fontSize="8">Salida PV</text>
          {/* Feedback loop */}
          <path d="M311 100v54H80V92" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="5 3" />
          <rect x="150" y="136" width="96" height="34" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
          <text x="198" y="157" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">SENSOR (FEEDBACK)</text>
          <polygon points="80,93 75,103 85,103" fill="#10b981" />
        </>
      );

    case 'automatizacion-tipos':
      return (
        <>
          {/* Axes */}
          <line x1="44" y1="176" x2="334" y2="176" stroke="#64748b" strokeWidth="2" />
          <line x1="44" y1="176" x2="44" y2="26" stroke="#64748b" strokeWidth="2" />
          <text x="190" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">VOLUMEN DE PRODUCCIÓN →</text>
          <text x="18" y="102" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" transform="rotate(-90 18 102)">FLEXIBILIDAD →</text>

          {/* Flexible */}
          <rect x="64" y="34" width="112" height="44" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
          <text x="120" y="54" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">FLEXIBLE</text>
          <text x="120" y="68" textAnchor="middle" fill="#d1fae5" fontSize="8.5">Robots · Multiproducto</text>

          {/* Programable */}
          <rect x="132" y="88" width="116" height="40" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          <text x="190" y="106" textAnchor="middle" fill="#bae6fd" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">PROGRAMABLE</text>
          <text x="190" y="120" textAnchor="middle" fill="#e0f2fe" fontSize="8.5">Por lotes · PLC / CNC</text>

          {/* Fija */}
          <rect x="210" y="132" width="116" height="36" rx="6" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
          <text x="268" y="149" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">FIJA / RÍGIDA</text>
          <text x="268" y="162" textAnchor="middle" fill="#fef3c7" fontSize="8.5">Masiva · Monoproducto</text>
        </>
      );

    case 'continuo-discreto':
      return (
        <>
          {/* Left: Continuous */}
          <rect x="18" y="20" width="154" height="170" rx="8" fill="#0f1f2c" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="95" y="40" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">CONTINUO</text>
          {/* Tank + Pipe */}
          <rect x="46" y="62" width="52" height="72" rx="8" fill="#1e293b" stroke="#7dd3fc" strokeWidth="2" />
          <rect x="48" y="88" width="48" height="44" rx="4" fill="#0284c7" opacity="0.8" />
          <path d="M98 110h42v26" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
          {/* Analog sine wave */}
          <path d="M34 162q18-18 36 0t36 0 36 0" fill="none" stroke="#10b981" strokeWidth="2.5" />
          <text x="95" y="182" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Flujo · 4–20 mA (Analógico)</text>

          {/* Right: Discrete */}
          <rect x="188" y="20" width="154" height="170" rx="8" fill="#1c1917" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="265" y="40" textAnchor="middle" fill="#f59e0b" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">DISCRETO</text>
          {/* Conveyor + Boxes */}
          <rect x="204" y="114" width="122" height="14" rx="7" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="216" y="84" width="26" height="28" rx="3" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
          <rect x="252" y="84" width="26" height="28" rx="3" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
          <rect x="288" y="84" width="26" height="28" rx="3" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
          {/* Digital square pulse */}
          <path d="M206 168h18v-18h20v18h18v-18h20v18h22" fill="none" stroke="#fde68a" strokeWidth="2.5" />
          <text x="265" y="182" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Unidades · 0/1 (Digital)</text>
        </>
      );

    case 'ciclo-scan':
      return (
        <>
          <circle cx="180" cy="106" r="62" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 5" />
          <text x="180" y="102" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">CICLO</text>
          <text x="180" y="118" textAnchor="middle" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace">1–20 ms</text>
          {/* 4 Nodes */}
          <rect x="122" y="18" width="116" height="28" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1.8" />
          <text x="180" y="36" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">1. ENTRADAS (PAE)</text>

          <rect x="242" y="92" width="106" height="28" rx="5" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="295" y="110" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">2. PROGRAMA</text>

          <rect x="122" y="164" width="116" height="28" rx="5" fill="#78350f" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="180" y="182" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">3. SALIDAS (PAA)</text>

          <rect x="12" y="92" width="106" height="28" rx="5" fill="#3b0764" stroke="#c084fc" strokeWidth="1.8" />
          <text x="65" y="110" textAnchor="middle" fill="#e9d5ff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">4. DIAGNÓSTICO</text>
        </>
      );

    case 'hmi-scada':
      return (
        <>
          {/* HMI Bezel */}
          <rect x="44" y="16" width="272" height="178" rx="10" fill="#334155" stroke="#64748b" strokeWidth="2.5" />
          <rect x="58" y="30" width="244" height="142" rx="4" fill="#0b1320" stroke="#38bdf8" strokeWidth="1.5" />
          {/* Top Alarm Bar */}
          <rect x="64" y="36" width="232" height="18" rx="2" fill="#1e293b" />
          <circle cx="74" cy="45" r="4" fill="#10b981" />
          <text x="84" y="48" fill="#e2e8f0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">LINEA 01 · RUN · OEE 94.2%</text>
          {/* Tank mimic */}
          <rect x="74" y="66" width="52" height="72" rx="4" fill="#1e293b" stroke="#64748b" />
          <rect x="76" y="90" width="48" height="46" rx="2" fill="#0284c7" />
          <text x="100" y="152" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontFamily="JetBrains Mono, monospace">NIVEL 68%</text>
          {/* Trend graph */}
          <rect x="140" y="66" width="146" height="54" rx="4" fill="#0f172a" stroke="#334155" />
          <polyline points="148,108 168,94 188,98 208,78 232,84 256,74 278,80" fill="none" stroke="#10b981" strokeWidth="2.5" />
          <text x="148" y="76" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">TEMP · TREND °C</text>
          {/* HMI Softbuttons */}
          <rect x="140" y="128" width="68" height="24" rx="3" fill="#065f46" stroke="#10b981" />
          <text x="174" y="143" textAnchor="middle" fill="#d1fae5" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">MARCHA</text>
          <rect x="218" y="128" width="68" height="24" rx="3" fill="#7f1d1d" stroke="#ef4444" />
          <text x="252" y="143" textAnchor="middle" fill="#fecaca" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">ALARMAS</text>
        </>
      );

    default:
      return null;
  }
}
