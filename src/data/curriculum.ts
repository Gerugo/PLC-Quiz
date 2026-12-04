import type { ModuleDefinition, Question, ZoneDefinition } from '../types/game';
import { CUADRO_ELECTRICO_QUESTIONS } from './modules/cuadroElectrico';
import { SEMANA_01_QUESTIONS } from './modules/semana01';
import { SEMANA_02_QUESTIONS } from './modules/semana02';
import { SEMANA_03_QUESTIONS } from './modules/semana03';

export const ZONES: ZoneDefinition[] = [
  {
    id: 'zona-1',
    number: 1,
    title: 'Zona 1 · Fundamentos, Cuadro Eléctrico, Sensores y Actuadores',
    period: 'Disponible en v2.0 · 114 retos adaptativos',
    description:
      'Domina la anatomía de un armario industrial, la pirámide CIM, las 13 familias de sensores y las 7 familias de actuadores con sesiones dinámicas sin repeticiones.',
    accent: 'cyan',
  },
  {
    id: 'zona-2',
    number: 2,
    title: 'Zona 2 · Control PLC, CNC, Comunicaciones y Seguridad',
    period: 'Próxima expansión · Semanas 4–10',
    description:
      'Arquitectura PLC, norma IEC 61131-3, puertas lógicas, control numérico CNC, buses RS-485/Modbus, Ethernet Industrial, PROFINET, OPC UA y seguridad de máquinas.',
    accent: 'emerald',
  },
  {
    id: 'zona-3',
    number: 3,
    title: 'Zona 3 · Los 3 Grandes de PLC (Schneider, Omron y Siemens)',
    period: 'Hoja de ruta · Semanas 11–19',
    description:
      'EcoStruxure Machine Expert, Sysmac Studio / CX-Programmer y TIA Portal (S7-1200 / S7-1500, bloques FC/FB/DB y lenguajes KOP/SCL).',
    accent: 'amber',
  },
  {
    id: 'zona-4',
    number: 4,
    title: 'Zona 4 · Supervisión SCADA y Pantallas HMI',
    period: 'Hoja de ruta · Semanas 20–24',
    description:
      'Diseño de interfaces operario, gestión de tags, históricos, alarmas, recetas y scripting en AVEVA Edge y Siemens WinCC.',
    accent: 'violet',
  },
  {
    id: 'zona-5',
    number: 5,
    title: 'Zona 5 · Robótica Industrial, Cobots, Simuladores y Visión',
    period: 'Hoja de ruta · Parte 2',
    description:
      'Cinemática, coordenadas World/Base/Tool, ISO 10218/15066, KUKA (KRL), Universal Robots, FANUC, Omron, ABB (RAPID), RoboDK, ROBOGUIDE, RobotStudio y Visión Artificial.',
    accent: 'rose',
  },
];

export const MODULES: ModuleDefinition[] = [
  // ZONA 1 — JUGABLES EN V2.0 (114 PREGUNTAS ÚNICAS, SESIONES ADAPTATIVAS DE 10)
  {
    id: 'cuadro-electrico',
    zoneId: 'zona-1',
    code: 'MOD-00',
    weekLabel: 'Glosario Cuadro',
    title: 'Cuadro Eléctrico Industrial',
    subtitle: 'Fuerza vs. Control, protecciones, aparamenta DIN e inspección interactiva por hotspots.',
    status: 'available',
    estimatedMinutes: 5,
    sessionSize: 10,
    visualId: 'cuadro-fuerza-control',
    syllabusTopics: ['Protecciones', 'Fuerza vs Control', 'Carril DIN y Bornas', 'Fuente 24V y Switch OT'],
    questions: CUADRO_ELECTRICO_QUESTIONS,
  },
  {
    id: 'semana-01',
    zoneId: 'zona-1',
    code: 'SEM-01',
    weekLabel: 'Semana 1',
    title: 'Introducción a la Automatización',
    subtitle: 'Pirámide CIM, lazo cerrado, automatización fija/programable/flexible, continuo vs. discreto y ciclo de scan.',
    status: 'available',
    estimatedMinutes: 5,
    sessionSize: 10,
    visualId: 'piramide-cim',
    syllabusTopics: ['Pirámide CIM', 'Lazo Cerrado', 'Tipos y Procesos', 'Ciclo de Scan PLC'],
    questions: SEMANA_01_QUESTIONS,
  },
  {
    id: 'semana-02',
    zoneId: 'zona-1',
    code: 'SEM-02',
    weekLabel: 'Semana 2',
    title: 'Sensores y Captadores Industriales',
    subtitle: 'Las 13 familias de sensores: proximidad, nivel, temperatura, presión, encoders, visión, gas, PNP/NPN y 4–20 mA.',
    status: 'available',
    estimatedMinutes: 6,
    sessionSize: 10,
    visualId: 'sensor-inductivo',
    syllabusTopics: ['Proximidad', 'Temp / Presión / Nivel', 'Encoders & Visión', 'PNP/NPN & 4–20 mA'],
    questions: SEMANA_02_QUESTIONS,
  },
  {
    id: 'semana-03',
    zoneId: 'zona-1',
    code: 'SEM-03',
    weekLabel: 'Semana 3',
    title: 'Actuadores Industriales',
    subtitle: 'Las 7 familias: neumática, hidráulica telescópica, ejes electromecánicos, servos, paso a paso, piezo, solenoide y SMA.',
    status: 'available',
    estimatedMinutes: 5,
    sessionSize: 10,
    visualId: 'motor-servo',
    syllabusTopics: ['Neumática e Hidráulica', 'Ejes & Servomotores', 'Paso a Paso', 'Piezo, Solenoide & SMA'],
    questions: SEMANA_03_QUESTIONS,
  },

  // ZONAS 2–5 — ROADMAP VISIBLE
  {
    id: 'semana-04-05',
    zoneId: 'zona-2',
    code: 'SEM-04/05',
    weekLabel: 'Semanas 4–5',
    title: 'PLCs (IEC 61131-3), CNC y DCS',
    subtitle: 'Puertas lógicas, KOP/FUP/SCL/SFC, interpolación CNC en código G y control distribuido.',
    status: 'coming-soon',
    estimatedMinutes: 6,
    sessionSize: 10,
    visualId: 'plc-s7',
    syllabusTopics: ['IEC 61131-3', 'Puertas Lógicas', 'CNC & Código G', 'DCS'],
    questions: [],
  },
  {
    id: 'semana-06-10',
    zoneId: 'zona-2',
    code: 'SEM-06/10',
    weekLabel: 'Semanas 6–10',
    title: 'Redes, Protocolos y Seguridad',
    subtitle: 'RS-485, Modbus RTU/TCP, Ethernet Industrial, PROFINET, OPC UA y relés de seguridad.',
    status: 'coming-soon',
    estimatedMinutes: 7,
    sessionSize: 10,
    visualId: 'switch-industrial',
    syllabusTopics: ['RS-485 & Modbus', 'Ethernet Industrial', 'PROFINET & OPC UA', 'Seguridad de Máquinas'],
    questions: [],
  },
  {
    id: 'plc-fabricantes',
    zoneId: 'zona-3',
    code: 'SEM-11/19',
    weekLabel: 'Semanas 11–19',
    title: 'Schneider, Omron y Siemens TIA Portal',
    subtitle: 'Hardware real, bloques FC/FB/DB, diagnóstico de fallos y comunicaciones por fabricante.',
    status: 'coming-soon',
    estimatedMinutes: 8,
    sessionSize: 10,
    visualId: 'plc-s7',
    syllabusTopics: ['Schneider EcoStruxure', 'Omron Sysmac', 'Siemens S7-1200/1500'],
    questions: [],
  },
  {
    id: 'scada-hmi',
    zoneId: 'zona-4',
    code: 'SEM-20/24',
    weekLabel: 'Semanas 20–24',
    title: 'SCADA, AVEVA Edge y Siemens WinCC',
    subtitle: 'Pantallas de operación, drivers, gestión de alarmas, curvas de tendencia y scripts.',
    status: 'coming-soon',
    estimatedMinutes: 6,
    sessionSize: 10,
    visualId: 'hmi-scada',
    syllabusTopics: ['Arquitectura SCADA', 'AVEVA Edge', 'Siemens WinCC'],
    questions: [],
  },
  {
    id: 'robotica-industrial',
    zoneId: 'zona-5',
    code: 'ROB-01/15',
    weekLabel: 'Parte 2 · Robótica',
    title: 'Robots Industriales, Cobots y Visión',
    subtitle: 'KUKA, Universal Robots, FANUC, Omron, ABB, simulación offline (RoboDK/RobotStudio) y visión.',
    status: 'coming-soon',
    estimatedMinutes: 10,
    sessionSize: 10,
    visualId: 'sensor-vision',
    syllabusTopics: ['Cinemática & TCP', 'KRL / URScript / RAPID', 'Cobots ISO 15066', 'Pick & Place'],
    questions: [],
  },
];

export const AVAILABLE_MODULES = MODULES.filter((m) => m.status === 'available');

export const ALL_QUESTIONS: Question[] = AVAILABLE_MODULES.flatMap((m) => m.questions);

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export const MODULE_BY_ID: Record<string, ModuleDefinition> = Object.fromEntries(
  MODULES.map((m) => [m.id, m])
);
