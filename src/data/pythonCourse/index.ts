import type { PythonLesson, PythonModule, TwinVisualMode } from '../../types/python';
import { MODULE_P0_LESSONS } from './moduleP0';
import { MODULE_P1_LESSONS } from './moduleP1';
import { MODULE_P2_LESSONS } from './moduleP2';
import { MODULE_P3_LESSONS } from './moduleP3';
import { MODULE_P4_LESSONS } from './moduleP4';
import { MODULE_P5_LESSONS } from './moduleP5';
import { MODULE_P6_LESSONS } from './moduleP6';

export const PYTHON_MODULES: PythonModule[] = [
  // FASE 1 — DESDE CERO ABSOLUTO A LÓGICA DE PLANTA (P0–P3 · 16 lecciones)
  {
    id: 'python-p0',
    code: 'P0',
    phase: 1,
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
    phase: 1,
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
    phase: 1,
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
    phase: 1,
    levelLabel: 'Fase 1 · Colecciones y Ciclos',
    title: 'Listas, Bucles y Tablas de Tags',
    subtitle: 'Agrupa sensores en listas, recorre lotes con for, evita bloqueos Watchdog con while y modela equipos en diccionarios JSON.',
    status: 'available',
    accent: 'amber',
    topics: ['Listas [...]', 'Bucle for', 'while & Watchdog', 'Diccionarios {}'],
    lessons: MODULE_P3_LESSONS,
  },

  // FASE 2 — NIVEL INDUSTRIAL AVANZADO CON GEMELO DIGITAL Y planta_sim (P4–P6 · 12 lecciones)
  {
    id: 'python-p4',
    code: 'P4',
    phase: 2,
    levelLabel: 'Fase 2 · Código Profesional OT',
    title: 'Funciones (FC), try/except, OEE y Puente ST/SCL',
    subtitle: 'Bloques def reutilizables como FC en PLC, scripts blindados sin caídas, Historiador JSON + OEE y traducción directa Python ↔ ST/SCL.',
    status: 'available',
    accent: 'brand',
    topics: ['def (FC)', 'try / except', 'JSON & OEE', 'Python ↔ ST/SCL'],
    lessons: MODULE_P4_LESSONS,
  },
  {
    id: 'python-p5',
    code: 'P5',
    phase: 2,
    levelLabel: 'Fase 2 · Redes con planta_sim',
    title: 'Comunicaciones OT: Modbus TCP, MQTT y OPC UA',
    subtitle: 'Practica en vivo contra un PLC Modbus virtual, un Broker MQTT IIoT y un Servidor OPC UA con nodos semánticos.',
    status: 'available',
    accent: 'violet',
    topics: ['Modbus Registers', 'Modbus Coils', 'Broker MQTT', 'Nodos OPC UA'],
    lessons: MODULE_P5_LESSONS,
  },
  {
    id: 'python-p6',
    code: 'P6',
    phase: 2,
    levelLabel: 'Fase 2 · Célula 4.0 Animada',
    title: 'Robótica, Handshake, Visión Artificial y Proyecto Final',
    subtitle: 'Controla un brazo Pick & Place en el Gemelo Digital, programa Handshake PLC↔Robot, clasifica piezas por cámara y descarga tu proyecto .py.',
    status: 'available',
    accent: 'amber',
    topics: ['Robot XY/Z', 'Handshake PLC', 'Visión Artificial', 'Proyecto .py'],
    lessons: MODULE_P6_LESSONS,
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
  twinMode: TwinVisualMode;
  code: string;
}

export const PYTHON_SANDBOX_PRESETS: SandboxPreset[] = [
  {
    id: 'escala-4-20',
    label: 'Depósito 4–20 mA',
    twinMode: 'tank',
    code: `# Simulador de depósito con lazo 4-20 mA conectado al Gemelo Digital\ncorriente_ma = 14.4\n\nif corriente_ma < 4:\n    estado = "HILO ROTO"\n    nivel_pct = 0.0\nelif corriente_ma > 20:\n    estado = "SOBRECARGA"\n    nivel_pct = 100.0\nelse:\n    estado = "OK"\n    nivel_pct = round(((corriente_ma - 4) / 16) * 100, 1)\n\naccion = "LLENAR" if nivel_pct < 20 else ("VACIAR" if nivel_pct > 80 else "NORMAL")\nprint(f"{corriente_ma} mA -> {estado} | Nivel: {nivel_pct}% | Accion: {accion}")\n`,
  },
  {
    id: 'modbus-mqtt',
    label: 'PLC Modbus + MQTT',
    twinMode: 'modbus',
    code: `# Edge Gateway virtual: lee PLC Modbus TCP y publica telemetría en MQTT\nimport planta_sim\n\nplc = planta_sim.ModbusPLC("192.168.0.10")\nbroker = planta_sim.BrokerMQTT()\nopc = planta_sim.ServidorOPCUA()\n\ntemp_c = plc.leer_registro(40001) / 10\nnivel = plc.leer_registro(40002)\nif nivel > 80:\n    plc.escribir_coil(1, True)\n    plc.escribir_coil(2, True)\n\nbroker.publicar("planta/linea1/telemetria", {"temp_c": temp_c, "nivel": nivel}, qos=1)\nprint(f"Temp: {temp_c} C | Nivel: {nivel}% | OPC RPM: {opc.leer_nodo('ns=2;s=Motor1.RPM')}")\n`,
  },
  {
    id: 'robot-pickplace',
    label: 'Robot Pick & Place',
    twinMode: 'robot',
    code: `# Célula Robotizada Pick & Place animada en el Gemelo Digital\nimport planta_sim\n\nrobot = planta_sim.RobotCelda()\nhs = planta_sim.HandshakePLC()\n\nif hs.leer_pieza_lista():\n    hs.set_robot_ocupado(True)\n    robot.mover(60, 130, 80)   # Aproximación\n    robot.mover(60, 130, 10)   # Bajar a recoger\n    robot.cerrar_pinza()\n    robot.mover(160, 50, 80)   # Traslado seguro\n    robot.mover(160, 50, 10)   # Depositar en palet\n    robot.abrir_pinza()\n    hs.set_robot_ocupado(False)\n    hs.set_ciclo_fin(True)\n\nprint("Ciclo robot terminado:", robot.estado())\n`,
  },
  {
    id: 'vision-calidad',
    label: 'Cámara Visión IA',
    twinMode: 'vision',
    code: `# Inspección por cámara: separa piezas buenas (400-600 px) de defectuosas\npiezas = [\n    {"id": "P1", "x": 45, "y": 55, "area": 510},\n    {"id": "P2", "x": 115, "y": 60, "area": 195},\n    {"id": "P3", "x": 160, "y": 115, "area": 490},\n    {"id": "P4", "x": 75, "y": 150, "area": 780},\n]\n\npiezas_ok = [p for p in piezas if 400 <= p["area"] <= 600]\nprint(f"Piezas buenas: {[p['id'] for p in piezas_ok]} ({len(piezas_ok)}/{len(piezas)})")\n`,
  },
];
