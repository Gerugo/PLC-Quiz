import type { ReactNode } from 'react';
import type { VisualId } from '../../types/game';

export function renderActuatorSvg(visualId: VisualId): ReactNode | null {
  switch (visualId) {
    case 'cilindro-simple':
      return (
        <>
          {/* Cylinder barrel */}
          <rect x="44" y="64" width="184" height="72" rx="5" fill="#1e293b" stroke="#94a3b8" strokeWidth="2.5" />
          {/* Single air port left */}
          <rect x="64" y="136" width="18" height="22" fill="#38bdf8" />
          <text x="73" y="174" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">AIRE (1 puerto)</text>
          {/* Pressurized chamber left */}
          <rect x="48" y="68" width="58" height="64" fill="#0284c7" opacity="0.45" />
          {/* Piston */}
          <rect x="106" y="68" width="20" height="64" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          {/* Return spring */}
          <polyline
            points="126,100 138,76 150,124 162,76 174,124 186,76 198,124 210,76 222,100"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="3"
          />
          {/* Rod */}
          <rect x="126" y="92" width="184" height="16" rx="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          {/* Vent hole */}
          <circle cx="212" cy="136" r="4" fill="#64748b" />
          <text x="236" y="54" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Resorte de Retorno</text>
        </>
      );

    case 'cilindro-doble':
      return (
        <>
          <rect x="44" y="64" width="184" height="72" rx="5" fill="#1e293b" stroke="#94a3b8" strokeWidth="2.5" />
          {/* Chamber A (push) and B (retract) */}
          <rect x="48" y="68" width="76" height="64" fill="#0284c7" opacity="0.45" />
          <rect x="144" y="68" width="80" height="64" fill="#10b981" opacity="0.28" />
          {/* Piston */}
          <rect x="124" y="68" width="20" height="64" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          {/* Rod */}
          <rect x="144" y="92" width="166" height="16" rx="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
          {/* Port A & Port B */}
          <rect x="64" y="136" width="18" height="22" fill="#38bdf8" />
          <text x="73" y="174" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">PUERTO A</text>
          <rect x="192" y="136" width="18" height="22" fill="#10b981" />
          <text x="201" y="174" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">PUERTO B</text>
          {/* Bidirectional arrow */}
          <path d="M254 58h56M254 58l10-6M254 58l10 6M310 58l-10-6M310 58l-10 6" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
          <text x="282" y="42" textAnchor="middle" fill="#fde68a" fontSize="9" fontFamily="JetBrains Mono, monospace">Fuerza en 2 sentidos</text>
        </>
      );

    case 'cilindro-hidraulico':
      return (
        <>
          {/* Telescopic multi-stage hydraulic cylinder */}
          <rect x="30" y="62" width="106" height="84" rx="5" fill="#78350f" stroke="#f59e0b" strokeWidth="2.5" />
          <rect x="36" y="70" width="96" height="68" fill="#d97706" opacity="0.55" />
          {/* Stage 2 */}
          <rect x="136" y="74" width="76" height="60" rx="3" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="2" />
          {/* Stage 3 */}
          <rect x="212" y="86" width="66" height="36" rx="3" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="2" />
          {/* Heavy load block */}
          <rect x="278" y="46" width="54" height="116" rx="5" fill="#334155" stroke="#ef4444" strokeWidth="2.5" />
          <text x="305" y="102" textAnchor="middle" fill="#fca5a5" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="800">20 T</text>
          <text x="305" y="118" textAnchor="middle" fill="#cbd5e1" fontSize="8">CARGA</text>
          {/* High pressure oil inlet */}
          <rect x="52" y="146" width="20" height="20" fill="#f59e0b" />
          <text x="148" y="186" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Aceite Incompresible · Telescópico Alta Fuerza</text>
        </>
      );

    case 'actuador-lineal':
      return (
        <>
          {/* Ball screw / Husillo-tuerca */}
          <rect x="30" y="48" width="46" height="44" rx="4" fill="#334155" stroke="#38bdf8" strokeWidth="2" />
          <text x="53" y="74" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">M</text>
          {/* Threaded lead screw */}
          <rect x="76" y="64" width="234" height="12" rx="2" fill="#94a3b8" />
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={i} x1={84 + i * 12} y1="62" x2={90 + i * 12} y2="78" stroke="#0f172a" strokeWidth="2" />
          ))}
          {/* Moving nut / carriage */}
          <rect x="166" y="42" width="56" height="56" rx="5" fill="#0284c7" stroke="#7dd3fc" strokeWidth="2" />
          <text x="194" y="74" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">TUERCA</text>
          {/* End bearing */}
          <rect x="310" y="54" width="16" height="32" rx="2" fill="#475569" stroke="#94a3b8" />
          {/* Comparison tags below */}
          <rect x="28" y="124" width="96" height="44" rx="5" fill="#0c4a6e" stroke="#38bdf8" />
          <text x="76" y="144" textAnchor="middle" fill="#e0f2fe" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">HUSILLO</text>
          <text x="76" y="158" textAnchor="middle" fill="#7dd3fc" fontSize="8">Precisión / Fuerza</text>

          <rect x="132" y="124" width="96" height="44" rx="5" fill="#064e3b" stroke="#10b981" />
          <text x="180" y="144" textAnchor="middle" fill="#d1fae5" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">CORREA</text>
          <text x="180" y="158" textAnchor="middle" fill="#6ee7b7" fontSize="8">Alta Velocidad</text>

          <rect x="236" y="124" width="96" height="44" rx="5" fill="#78350f" stroke="#f59e0b" />
          <text x="284" y="144" textAnchor="middle" fill="#fef3c7" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">PIÑÓN</text>
          <text x="284" y="158" textAnchor="middle" fill="#fde68a" fontSize="8">Larga Carrera</text>
        </>
      );

    case 'motor-servo':
      return (
        <>
          {/* Servo Drive */}
          <rect x="24" y="42" width="76" height="114" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text x="62" y="66" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">SERVO</text>
          <text x="62" y="80" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">DRIVE</text>
          <rect x="38" y="94" width="48" height="22" rx="3" fill="#0f172a" stroke="#10b981" />
          <text x="62" y="109" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="JetBrains Mono, monospace">PID OK</text>

          {/* Power wire top */}
          <path d="M100 74h82" stroke="#f59e0b" strokeWidth="3" />
          <text x="142" y="66" textAnchor="middle" fill="#fde68a" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Potencia U/V/W</text>

          {/* Feedback wire bottom */}
          <path d="M196 130H100" stroke="#10b981" strokeWidth="2.5" strokeDasharray="5 3" />
          <polygon points="100,130 110,125 110,135" fill="#10b981" />
          <text x="148" y="148" textAnchor="middle" fill="#6ee7b7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Feedback Encoder</text>

          {/* Motor housing + rear encoder */}
          <rect x="182" y="62" width="32" height="76" rx="4" fill="#065f46" stroke="#10b981" strokeWidth="2" />
          <text x="198" y="103" textAnchor="middle" fill="#d1fae5" fontSize="8" fontFamily="JetBrains Mono, monospace" transform="rotate(-90 198 103)">ENCODER</text>
          <rect x="214" y="54" width="84" height="92" rx="6" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
          <text x="256" y="104" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">SERVO</text>
          <rect x="298" y="90" width="38" height="20" rx="2" fill="#cbd5e1" />
        </>
      );

    case 'motor-paso':
      return (
        <>
          {/* Stator ring */}
          <circle cx="150" cy="100" r="68" fill="#1e293b" stroke="#94a3b8" strokeWidth="2.5" />
          {/* 4 energized stator poles */}
          <rect x="138" y="34" width="24" height="24" rx="2" fill="#0284c7" stroke="#7dd3fc" />
          <rect x="138" y="142" width="24" height="24" rx="2" fill="#0284c7" stroke="#7dd3fc" />
          <rect x="84" y="88" width="24" height="24" rx="2" fill="#475569" stroke="#94a3b8" />
          <rect x="192" y="88" width="24" height="24" rx="2" fill="#475569" stroke="#94a3b8" />
          {/* Toothed rotor */}
          <circle cx="150" cy="100" r="30" fill="#f59e0b" stroke="#fde68a" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="150" cy="100" r="10" fill="#0f172a" />
          {/* Step pulses panel */}
          <rect x="238" y="56" width="102" height="88" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="289" y="76" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">1.8° / PASO</text>
          <polyline points="248,116 258,116 258,92 272,92 272,116 286,116 286,92 300,92 300,116 314,116 314,92 328,92 328,116" fill="none" stroke="#10b981" strokeWidth="2.2" />
          <text x="289" y="134" textAnchor="middle" fill="#94a3b8" fontSize="8">Pulsos discretos</text>
        </>
      );

    case 'actuador-piezo':
      return (
        <>
          {/* Voltage source */}
          <circle cx="62" cy="100" r="22" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
          <text x="62" y="105" textAnchor="middle" fill="#fde68a" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">+V</text>
          <path d="M84 86h52M84 114h52" stroke="#f59e0b" strokeWidth="2.5" />
          {/* Stacked Piezo layers */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={136 + i * 20}
              y="60"
              width="16"
              height="80"
              rx="2"
              fill={i % 2 === 0 ? '#0284c7' : '#38bdf8'}
              stroke="#e0f2fe"
              strokeWidth="1.2"
            />
          ))}
          {/* Micro expansion arrows */}
          <path d="M268 100h42M310 100l-10-7M310 100l-10 7" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
          <text x="294" y="84" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Δx (µm)</text>
          <text x="180" y="176" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Stack Actuator · Capas piezoeléctricas apiladas</text>
        </>
      );

    case 'solenoide':
      return (
        <>
          {/* Coil windings */}
          <rect x="82" y="54" width="136" height="92" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <ellipse key={i} cx={98 + i * 17} cy="100" rx="7" ry="40" fill="none" stroke="#f59e0b" strokeWidth="2.8" />
          ))}
          {/* Movable iron plunger */}
          <rect x="132" y="84" width="144" height="32" rx="4" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
          <text x="204" y="104" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="800">NÚCLEO MÓVIL</text>
          {/* Force arrow */}
          <path d="M286 100h40M326 100l-10-6M326 100l-10 6" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <text x="180" y="178" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Bobina + Núcleo · Base de Electroválvulas</text>
        </>
      );

    case 'memoria-forma':
      return (
        <>
          {/* Cold stretched state */}
          <rect x="24" y="28" width="134" height="128" rx="6" fill="#0f1f2c" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="91" y="48" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">FRÍO (Deformado)</text>
          <polyline
            points="38,96 54,74 70,118 86,74 102,118 118,74 134,118 144,96"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3.5"
          />

          {/* Heat trigger arrow */}
          <path d="M164 96h30M194 96l-9-6M194 96l-9 6" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
          <text x="179" y="82" textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="800">+ΔT</text>

          {/* Hot recovered state */}
          <rect x="202" y="28" width="134" height="128" rx="6" fill="#291515" stroke="#ef4444" strokeWidth="1.5" />
          <text x="269" y="48" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">CALOR (Recupera)</text>
          <polyline
            points="234,96 244,72 254,120 264,72 274,120 284,72 294,120 304,96"
            fill="none"
            stroke="#ef4444"
            strokeWidth="3.5"
          />
          <text x="180" y="182" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SMA (Nitinol Ni-Ti) · SMP · Hidrogeles</text>
        </>
      );

    default:
      return null;
  }
}
