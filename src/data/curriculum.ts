import type { ModuleDefinition, Question, ZoneDefinition } from '../types/game';
import { CUADRO_ELECTRICO_QUESTIONS } from './modules/cuadroElectrico';
import { SEMANA_01_QUESTIONS } from './modules/semana01';
import { SEMANA_02_QUESTIONS } from './modules/semana02';
import { SEMANA_03_QUESTIONS } from './modules/semana03';
import { SEMANA_04_QUESTIONS } from './modules/semana04';
import { SEMANA_05_QUESTIONS } from './modules/semana05';
import { SEMANA_06_QUESTIONS } from './modules/semana06';
import { SEMANA_07_QUESTIONS } from './modules/semana07';
import { SEMANA_08_QUESTIONS } from './modules/semana08';
import { SEMANA_09_QUESTIONS } from './modules/semana09';
import { SEMANA_10_QUESTIONS } from './modules/semana10';

export const ZONES: ZoneDefinition[] = [
  {
    id: 'zona-1',
    number: 1,
    shortTitle: 'Zona 1 · Fundamentos',
    title: 'Zona 1 · Fundamentos, Cuadro Eléctrico, Sensores y Actuadores',
    period: 'Disponible · 114 retos adaptativos',
    description:
      'Domina la anatomía de un armario industrial, la pirámide CIM, las 13 familias de sensores y las 7 familias de actuadores.',
    accent: 'cyan',
  },
  {
    id: 'zona-2',
    number: 2,
    shortTitle: 'Zona 2 · Control, Redes y Seguridad',
    title: 'Zona 2 · Control PLC, CNC/DCS, Comunicaciones, IIoT y Seguridad',
    period: 'Completa en v4.1 · 160 retos adaptativos (Sem. 4–10)',
    description:
      'Arquitectura PLC, tipos de datos e IEC 61131-3, CNC (código G/M), DCS, buses de campo, Ethernet Industrial, PROFINET, OPC UA, integración MES/ERP/IIoT y seguridad industrial (LOTO, ISO, UE, NFPA/ANSI/OSHA, SIL e Industria 4.0).',
    accent: 'emerald',
  },
  {
    id: 'zona-3',
    number: 3,
    shortTitle: 'Zona 3 · Fabricantes PLC',
    title: 'Zona 3 · Los 3 Grandes de PLC (Schneider, Omron y Siemens)',
    period: 'Hoja de ruta · Semanas 11–19',
    description:
      'EcoStruxure Machine Expert, Sysmac Studio / CX-Programmer y TIA Portal (S7-1200 / S7-1500, bloques FC/FB/DB y lenguajes KOP/SCL).',
    accent: 'amber',
  },
  {
    id: 'zona-4',
    number: 4,
    shortTitle: 'Zona 4 · SCADA y HMI',
    title: 'Zona 4 · Supervisión SCADA y Pantallas HMI',
    period: 'Hoja de ruta · Semanas 20–24',
    description:
      'Diseño de interfaces operario, gestión de tags, históricos, alarmas, recetas y scripting en AVEVA Edge y Siemens WinCC.',
    accent: 'violet',
  },
  {
    id: 'zona-5',
    number: 5,
    shortTitle: 'Zona 5 · Robótica y Visión',
    title: 'Zona 5 · Robótica Industrial, Cobots, Simuladores y Visión',
    period: 'Hoja de ruta · Parte 2',
    description:
      'Cinemática, coordenadas World/Base/Tool, ISO 10218/15066, KUKA (KRL), Universal Robots, FANUC, Omron, ABB (RAPID), RoboDK, ROBOGUIDE, RobotStudio y Visión Artificial.',
    accent: 'rose',
  },
];

export const MODULES: ModuleDefinition[] = [
  // ZONA 1 — JUGABLES (114 PREGUNTAS ÚNICAS)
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

  // ZONA 2 — JUGABLES EN V4.1 (160 PREGUNTAS ÚNICAS, SEMANAS 4 A 10 COMPLETAS)
  {
    id: 'semana-04',
    zoneId: 'zona-2',
    code: 'SEM-04',
    weekLabel: 'Semana 4',
    title: 'Sistemas de Control: PLC y Lógica',
    subtitle: 'Arquitectura interna (CPU, RAM, E/S), ciclo de scan y Watchdog, escalado, tipos de datos, puertas lógicas e IEC 61131-3.',
    status: 'available',
    estimatedMinutes: 6,
    sessionSize: 10,
    visualId: 'plc-arquitectura',
    syllabusTopics: ['Arquitectura PLC', 'Watchdog & Tipos de Datos', 'Puertas Lógicas', 'IEC 61131-3'],
    questions: SEMANA_04_QUESTIONS,
  },
  {
    id: 'semana-05',
    zoneId: 'zona-2',
    code: 'SEM-05',
    weekLabel: 'Semana 5',
    title: 'Control Numérico (CNC) y DCS',
    subtitle: 'Mecanizado CNC, mano derecha X/Y/Z, código G/M, CNC vs. Robot, jerarquía PLC→HMI→SCADA→DCS y redistribución DCS.',
    status: 'available',
    estimatedMinutes: 6,
    sessionSize: 10,
    visualId: 'cnc-fresadora',
    syllabusTopics: ['Máquinas CNC', 'Código G y M', 'Arquitectura DCS', 'DCS vs. PLC'],
    questions: SEMANA_05_QUESTIONS,
  },
  {
    id: 'semana-06',
    zoneId: 'zona-2',
    code: 'SEM-06',
    weekLabel: 'Semana 6',
    title: 'Comunicaciones Industriales I',
    subtitle: 'Determinismo, ciberseguridad IEC 62443 (SL 0–4), Profibus DP/PA, Modbus RTU, CAN/CANopen, AS-i, Fieldbus y HART.',
    status: 'available',
    estimatedMinutes: 6,
    sessionSize: 10,
    visualId: 'bus-profibus',
    syllabusTopics: ['Determinismo & IEC 62443', 'Profibus DP/PA', 'Modbus RTU & CAN', 'AS-i, Fieldbus & HART'],
    questions: SEMANA_06_QUESTIONS,
  },
  {
    id: 'semana-07',
    zoneId: 'zona-2',
    code: 'SEM-07',
    weekLabel: 'Semana 7',
    title: 'Comunicaciones Industriales II',
    subtitle: 'Modbus TCP, PROFINET, PROFIsafe (IEC 61508), EtherNet/IP, OPC UA, EtherCAT, POWERLINK, CC-Link IE y SERCOS III.',
    status: 'available',
    estimatedMinutes: 6,
    sessionSize: 10,
    visualId: 'red-ethercat-anillo',
    syllabusTopics: ['Modbus TCP & PROFINET', 'PROFIsafe & EtherNet/IP', 'OPC UA', 'EtherCAT, POWERLINK & SERCOS'],
    questions: SEMANA_07_QUESTIONS,
  },
  {
    id: 'semana-08',
    zoneId: 'zona-2',
    code: 'SEM-08',
    weekLabel: 'Semana 8',
    title: 'Integración de Sistemas en Planta',
    subtitle: 'Interoperabilidad, modularidad, silos aislados, analogías de planta, SCADA, MES vs. ERP vs. SCM e IoT/Cloud.',
    status: 'available',
    estimatedMinutes: 5,
    sessionSize: 10,
    visualId: 'arquitectura-iot-opcua',
    syllabusTopics: ['Interoperabilidad & Silos', 'SCADA & Control', 'MES, ERP y SCM', 'IoT y Predictivo'],
    questions: SEMANA_08_QUESTIONS,
  },
  {
    id: 'semana-09',
    zoneId: 'zona-2',
    code: 'SEM-09',
    weekLabel: 'Semana 9',
    title: 'Tecnologías, Estándares y Proyectos',
    subtitle: 'MQTT, WirelessHART/ISA100, OPC UA + TSN, IEEE 802, IEC 62439 (PRP/HSR), EMC, SOA/Gateways, 7 pruebas y mantenimiento.',
    status: 'available',
    estimatedMinutes: 6,
    sessionSize: 10,
    visualId: 'iot-wireless-cloud',
    syllabusTopics: ['MQTT & Wireless IIoT', 'IEEE 802, PRP/HSR & EMC', 'Gateways & Legacy', '7 Pruebas & Mantenimiento'],
    questions: SEMANA_09_QUESTIONS,
  },
  {
    id: 'semana-10',
    zoneId: 'zona-2',
    code: 'SEM-10',
    weekLabel: 'Semana 10',
    title: 'Seguridad Industrial y Tendencias 4.0',
    subtitle: 'Seguridad cibernética, física (LOTO/cortinas) y funcional, normas ISO/UE/NFPA/ANSI/OSHA, IEC 61508 vs 61511 (SIL), Cobots, IA e Impresión 3D.',
    status: 'available',
    estimatedMinutes: 6,
    sessionSize: 10,
    visualId: 'cortina-seguridad',
    syllabusTopics: ['3 Pilares & LOTO', 'ISO / UE / NFPA / OSHA', 'IEC 61508 vs 61511 (SIL)', 'Cobots, IA & Impresión 3D'],
    questions: SEMANA_10_QUESTIONS,
  },

  // ZONAS 3–5 — ROADMAP VISIBLE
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

export const AVAILABLE_ZONES = ZONES.filter((z) =>
  AVAILABLE_MODULES.some((m) => m.zoneId === z.id)
);

export const ALL_QUESTIONS: Question[] = AVAILABLE_MODULES.flatMap((m) => m.questions);

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export const MODULE_BY_ID: Record<string, ModuleDefinition> = Object.fromEntries(
  MODULES.map((m) => [m.id, m])
);
