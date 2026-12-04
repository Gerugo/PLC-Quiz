import type { VisualId } from '../types/game';

/**
 * Banco por defecto de ilustraciones 3D isométricas realistas (estilo vector técnico sobre #EBB93E).
 * Todas las imágenes han sido generadas de forma 100 % original para publicación libre en GitHub.
 */
export const DEFAULT_3D_ILLUSTRATIONS: Partial<Record<VisualId, string>> = {
  // Cuadro Eléctrico (10/12 renders HD + 2 vectores 3D isométricos)
  'cuadro-fuerza-control': './images/components/cuadro-fuerza-control.jpg',
  diferencial: './images/components/diferencial.jpg',
  magnetotermico: './images/components/magnetotermico.jpg',
  guardamotor: './images/components/guardamotor.jpg',
  contactor: './images/components/contactor.jpg',
  'fuente-24v': './images/components/fuente-24v.jpg',
  'fusible-electronico': './images/components/fusible-electronico.jpg',
  'plc-s7': './images/components/plc-s7.jpg',
  'seta-emergencia': './images/components/seta-emergencia.jpg',
  'switch-industrial': './images/components/switch-industrial.jpg',

  // Sensores Industriales (9/12 renders HD + 3 vectores 3D/esquema)
  'sensor-inductivo': './images/components/sensor-inductivo.jpg',
  'sensor-capacitivo': './images/components/sensor-capacitivo.jpg',
  'sensor-fotoelectrico': './images/components/sensor-fotoelectrico.jpg',
  'sensor-ultrasonico': './images/components/sensor-ultrasonico.jpg',
  'sensor-magnetico': './images/components/sensor-magnetico.jpg',
  'sensor-temperatura': './images/components/sensor-temperatura.jpg',
  'sensor-ir': './images/components/sensor-ir.jpg',
  'sensor-nivel': './images/components/sensor-nivel.jpg',
  'sensor-vision': './images/components/sensor-vision.jpg',

  // Actuadores Industriales (7/9 renders HD + 2 vectores 3D isométricos)
  'cilindro-simple': './images/components/cilindro-simple.jpg',
  'cilindro-doble': './images/components/cilindro-doble.jpg',
  'cilindro-hidraulico': './images/components/cilindro-hidraulico.jpg',
  'motor-servo': './images/components/motor-servo.jpg',
  'motor-paso': './images/components/motor-paso.jpg',
  'actuador-piezo': './images/components/actuador-piezo.jpg',
  solenoide: './images/components/solenoide.jpg',
};

/**
 * Registro opcional de sustitución por fotografías autorizadas (ej. Surcontrol Academy).
 * Cualquier entrada aquí tiene prioridad sobre DEFAULT_3D_ILLUSTRATIONS y el respaldo SVG.
 */
export const CUSTOM_IMAGE_OVERRIDES: Partial<Record<VisualId, string>> = {};

export function resolveVisualImage(visualId: VisualId): string | undefined {
  return CUSTOM_IMAGE_OVERRIDES[visualId] ?? DEFAULT_3D_ILLUSTRATIONS[visualId];
}
