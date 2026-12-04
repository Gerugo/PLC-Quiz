import type { SkillDefinition, SkillId } from '../types/game';

export const SKILLS: SkillDefinition[] = [
  // Cuadro Eléctrico
  {
    id: 'protecciones-electricas',
    moduleId: 'cuadro-electrico',
    label: 'Protecciones Eléctricas (Diferencial, PIA, Guardamotor, EF)',
    shortLabel: 'Protecciones',
  },
  {
    id: 'cableado-montaje',
    moduleId: 'cuadro-electrico',
    label: 'Montaje DIN, Fuerza/Control, Bornas y Repartidores',
    shortLabel: 'Cableado y DIN',
  },
  {
    id: 'maniobra-redes-cuadro',
    moduleId: 'cuadro-electrico',
    label: 'Maniobra, Alimentación 24V, Red OT y Seguridad',
    shortLabel: 'Maniobra y OT',
  },

  // Semana 1
  {
    id: 'arquitectura-cim',
    moduleId: 'semana-01',
    label: 'Pilares, Pirámide CIM y Supervisión HMI/SCADA',
    shortLabel: 'Pirámide CIM',
  },
  {
    id: 'tipos-y-procesos',
    moduleId: 'semana-01',
    label: 'Tipos de Automatización y Procesos Continuos/Discretos',
    shortLabel: 'Tipos y Procesos',
  },
  {
    id: 'control-y-scan',
    moduleId: 'semana-01',
    label: 'Lazo Abierto/Cerrado y Ciclo de Scan del PLC',
    shortLabel: 'Lazo y Scan PLC',
  },

  // Semana 2
  {
    id: 'sensores-proximidad',
    moduleId: 'semana-02',
    label: 'Sensores de Proximidad (Inductivo, Capacitivo, Óptico, US, Mag)',
    shortLabel: 'Proximidad',
  },
  {
    id: 'sensores-proceso',
    moduleId: 'semana-02',
    label: 'Variables de Proceso (Nivel, Temperatura, Presión y Humedad)',
    shortLabel: 'Temp / Presión / Nivel',
  },
  {
    id: 'sensores-posicion-vision',
    moduleId: 'semana-02',
    label: 'Encoders, Visión, Gas/Luz y Señales PNP / 4–20 mA',
    shortLabel: 'Encoders, Visión y 4-20mA',
  },

  // Semana 3
  {
    id: 'actuadores-fluidos',
    moduleId: 'semana-03',
    label: 'Actuadores Neumáticos e Hidráulicos',
    shortLabel: 'Neumática e Hidráulica',
  },
  {
    id: 'actuadores-electricos',
    moduleId: 'semana-03',
    label: 'Ejes Electromecánicos, Motores, Paso a Paso y Servos',
    shortLabel: 'Eléctricos y Servos',
  },
  {
    id: 'actuadores-especiales',
    moduleId: 'semana-03',
    label: 'Piezoeléctricos, Magnéticos y Memoria de Forma (SMA)',
    shortLabel: 'Piezo, Solenoide y SMA',
  },
];

export const SKILL_BY_ID: Record<SkillId, SkillDefinition> = Object.fromEntries(
  SKILLS.map((s) => [s.id, s])
) as Record<SkillId, SkillDefinition>;
