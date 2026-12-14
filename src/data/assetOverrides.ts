import type { VisualId } from '../types/game';

/**
 * Banco completo de ilustraciones 3D isométricas realistas (47 componentes físicos en HD sobre #EBB93E: 33 Zona 1 + 14 Zona 2).
 * Todas las imágenes son 100 % originales para publicación libre en GitHub Pages.
 */
export const DEFAULT_3D_ILLUSTRATIONS: Partial<Record<VisualId, string>> = {
  // Cuadro Eléctrico y Supervisión (13/13 en HD)
  'cuadro-fuerza-control': './images/components/cuadro-fuerza-control.jpg',
  diferencial: './images/components/diferencial.jpg',
  magnetotermico: './images/components/magnetotermico.jpg',
  guardamotor: './images/components/guardamotor.jpg',
  contactor: './images/components/contactor.jpg',
  'fuente-24v': './images/components/fuente-24v.jpg',
  'fusible-electronico': './images/components/fusible-electronico.jpg',
  'plc-s7': './images/components/plc-s7.jpg',
  'bornas-tierra': './images/components/bornas-tierra.jpg',
  'seta-emergencia': './images/components/seta-emergencia.jpg',
  'switch-industrial': './images/components/switch-industrial.jpg',
  'termostato-cuadro': './images/components/termostato-cuadro.jpg',
  'hmi-scada': './images/components/hmi-scada.jpg',

  // Sensores Industriales (11/11 físicos en HD + esquema etiquetado PNP/4-20 mA)
  'sensor-inductivo': './images/components/sensor-inductivo.jpg',
  'sensor-capacitivo': './images/components/sensor-capacitivo.jpg',
  'sensor-fotoelectrico': './images/components/sensor-fotoelectrico.jpg',
  'sensor-ultrasonico': './images/components/sensor-ultrasonico.jpg',
  'sensor-magnetico': './images/components/sensor-magnetico.jpg',
  'sensor-temperatura': './images/components/sensor-temperatura.jpg',
  'sensor-ir': './images/components/sensor-ir.jpg',
  'sensor-bourdon': './images/components/sensor-bourdon.jpg',
  'sensor-encoder': './images/components/sensor-encoder.jpg',
  'sensor-nivel': './images/components/sensor-nivel.jpg',
  'sensor-vision': './images/components/sensor-vision.jpg',

  // Actuadores Industriales (9/9 en HD)
  'cilindro-simple': './images/components/cilindro-simple.jpg',
  'cilindro-doble': './images/components/cilindro-doble.jpg',
  'cilindro-hidraulico': './images/components/cilindro-hidraulico.jpg',
  'actuador-lineal': './images/components/actuador-lineal.jpg',
  'motor-servo': './images/components/motor-servo.jpg',
  'motor-paso': './images/components/motor-paso.jpg',
  'actuador-piezo': './images/components/actuador-piezo.jpg',
  solenoide: './images/components/solenoide.jpg',
  'memoria-forma': './images/components/memoria-forma.jpg',

  // Zona 2 — Control PLC, CNC, DCS, Buses de Campo, IIoT y Seguridad (14/14 físicos en HD sobre #EBB93E)
  'plc-arquitectura': './images/components/plc-arquitectura.jpg',
  'cnc-fresadora': './images/components/cnc-fresadora.jpg',
  'dcs-sala-control': './images/components/dcs-sala-control.jpg',
  'bus-profibus': './images/components/bus-profibus.jpg',
  'bus-asi-amarillo': './images/components/bus-asi-amarillo.jpg',
  'bus-can-modbus': './images/components/bus-can-modbus.jpg',
  'red-ethercat-anillo': './images/components/red-ethercat-anillo.jpg',
  'firewall-ot': './images/components/firewall-ot.jpg',
  'gateway-protocolos': './images/components/gateway-protocolos.jpg',
  'iot-wireless-cloud': './images/components/iot-wireless-cloud.jpg',
  'cortina-seguridad': './images/components/cortina-seguridad.jpg',
  'candado-loto': './images/components/candado-loto.jpg',
  'cobot-colaborativo': './images/components/cobot-colaborativo.jpg',
  'impresora-3d-industrial': './images/components/impresora-3d-industrial.jpg',
};

/**
 * Registro opcional de sustitución por fotografías autorizadas (ej. Surcontrol Academy).
 * Cualquier entrada aquí tiene prioridad sobre DEFAULT_3D_ILLUSTRATIONS y el respaldo SVG.
 */
export const CUSTOM_IMAGE_OVERRIDES: Partial<Record<VisualId, string>> = {};

export function resolveVisualImage(visualId: VisualId): string | undefined {
  return CUSTOM_IMAGE_OVERRIDES[visualId] ?? DEFAULT_3D_ILLUSTRATIONS[visualId];
}
