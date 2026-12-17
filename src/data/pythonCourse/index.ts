import type { PythonLesson, PythonModule } from '../../types/python';
import { MODULE_P0_LESSONS } from './moduleP0';
import { MODULE_P1_LESSONS } from './moduleP1';
import { MODULE_P2_LESSONS } from './moduleP2';
import { MODULE_P3_LESSONS } from './moduleP3';

export const PYTHON_MODULES: PythonModule[] = [
  {
    id: 'python-p0',
    code: 'P0',
    levelLabel: 'Nivel 0 · Desde cero absoluto',
    title: 'Primer Contacto con Python',
    subtitle: 'Tu primera instrucción print(), comentarios (#), variables como tags de PLC y los 4 tipos básicos (str, int, float, bool).',
    status: 'available',
    accent: 'green',
    topics: ['print()', 'Comentarios #', 'Variables / Tags', 'Tipos vs. PLC'],
    lessons: MODULE_P0_LESSONS,
  },
  {
    id: 'python-p1',
    code: 'P1',
    levelLabel: 'Fase 1 · Datos de Campo',
    title: 'Cálculos y Escalado de Sensores',
    subtitle: 'Operaciones aritméticas, mensajes HMI con f-strings, escalado analógico 0–10 V y lazo industrial 4–20 mA.',
    status: 'available',
    accent: 'brand',
    topics: ['+ - * /', 'f-strings HMI', '0–10 V → °C', '4–20 mA → %'],
    lessons: MODULE_P1_LESSONS,
  },
  {
    id: 'python-p2',
    code: 'P2',
    levelLabel: 'Fase 1 · Lógica de Control',
    title: 'Decisiones y Enclavamientos (if / elif / else)',
    subtitle: 'Sangría de 4 espacios, alarmas de temperatura, diagnóstico de hilo roto (< 4 mA), puertas and/or/not y bandas seguras.',
    status: 'available',
    accent: 'violet',
    topics: ['if / else', 'Hilo roto < 4 mA', 'and / or / not', 'Rango seguro'],
    lessons: MODULE_P2_LESSONS,
  },
  {
    id: 'python-p3',
    code: 'P3',
    levelLabel: 'Fase 1 · Colecciones y Ciclos',
    title: 'Listas, Bucles y Tablas de Tags',
    subtitle: 'Agrupa sensores en listas, recorre lotes con for, evita bloqueos Watchdog con while y modela equipos en diccionarios JSON.',
    status: 'available',
    accent: 'amber',
    topics: ['Listas [...]', 'Bucle for', 'while & Watchdog', 'Diccionarios {}'],
    lessons: MODULE_P3_LESSONS,
  },
  // Próxima Fase 2 — Nivel Industrial Avanzado (Roadmap visible)
  {
    id: 'python-p4',
    code: 'P4',
    levelLabel: 'Próxima Fase 2',
    title: 'Funciones (FC), try/except e Historiador CSV/JSON',
    subtitle: 'Crea bloques reutilizables como FC en PLC, captura errores de red sin caer y guarda históricos de planta.',
    status: 'coming-soon',
    accent: 'brand',
    topics: ['def funciones', 'try / except', 'CSV / JSON', 'Puente a ST/SCL'],
    lessons: [],
  },
  {
    id: 'python-p5',
    code: 'P5',
    levelLabel: 'Próxima Fase 2',
    title: 'Comunicaciones OT: Modbus TCP, MQTT y OPC UA',
    subtitle: 'Patrones reales con pymodbus, paho-mqtt, asyncua y APIs REST para conectar PLCs con SCADA, MES y Cloud.',
    status: 'coming-soon',
    accent: 'violet',
    topics: ['pymodbus', 'paho-mqtt', 'OPC UA', 'APIs REST'],
    lessons: [],
  },
  {
    id: 'python-p6',
    code: 'P6',
    levelLabel: 'Próxima Fase 2',
    title: 'Robótica y Visión Artificial con Python',
    subtitle: 'Coordenadas X/Y/Z, scripting para RoboDK y Universal Robots, handshake PLC ↔ Robot y fundamentos de OpenCV.',
    status: 'coming-soon',
    accent: 'amber',
    topics: ['RoboDK API', 'UR / Coordenadas', 'Handshake', 'OpenCV'],
    lessons: [],
  },
];

export const AVAILABLE_PYTHON_MODULES = PYTHON_MODULES.filter((m) => m.status === 'available');

export const ALL_PYTHON_LESSONS: PythonLesson[] = AVAILABLE_PYTHON_MODULES.flatMap(
  (m) => m.lessons
);

export const PYTHON_LESSON_BY_ID: Record<string, PythonLesson> = Object.fromEntries(
  ALL_PYTHON_LESSONS.map((l) => [l.id, l])
);

export interface SandboxPreset {
  id: string;
  label: string;
  code: string;
}

export const PYTHON_SANDBOX_PRESETS: SandboxPreset[] = [
  {
    id: 'hola-plc',
    label: 'Hola PLC',
    code: `# Laboratorio libre de Python 3 (ejecución real en tu navegador)\nmaquina = "Celda_Robot_01"\ntemperatura = 42.5\nactivo = True\n\nprint(f"Equipo: {maquina} | Temp: {temperatura} C | Activo: {activo}")\n`,
  },
  {
    id: 'escala-4-20',
    label: 'Escalar 4–20 mA',
    code: `# Simulador de lectura de varios sensores 4-20 mA\nlecturas_ma = [3.2, 4.0, 12.0, 18.4, 21.0]\n\nfor ma in lecturas_ma:\n    if ma < 4:\n        print(f"{ma} mA -> ALARMA: Hilo roto")\n    elif ma > 20:\n        print(f"{ma} mA -> ALARMA: Sobrecarga")\n    else:\n        pct = round(((ma - 4) / 16) * 100, 1)\n        print(f"{ma} mA -> Nivel OK: {pct}%")\n`,
  },
  {
    id: 'tabla-tags',
    label: 'Tags PLC (JSON)',
    code: `# Tabla de tags de una línea de producción\nlinea = {\n    "nombre": "Envasado_A",\n    "piezas_ok": 485,\n    "piezas_nok": 15,\n    "motor_rpm": 1450,\n}\n\ntotal = linea["piezas_ok"] + linea["piezas_nok"]\ncalidad_pct = round((linea["piezas_ok"] / total) * 100, 1)\nprint(f"{linea['nombre']}: {calidad_pct}% de piezas buenas ({linea['piezas_ok']}/{total})")\n`,
  },
];
