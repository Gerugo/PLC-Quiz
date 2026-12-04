import type { VisualId } from '../types/game';

/**
 * Banco por defecto de ilustraciones 3D isométricas realistas (estilo vector técnico sobre #EBB93E).
 * Todas las imágenes han sido generadas de forma 100 % original para publicación libre en GitHub.
 */
export const DEFAULT_3D_ILLUSTRATIONS: Partial<Record<VisualId, string>> = {
  'cuadro-fuerza-control': './images/components/cuadro-fuerza-control.jpg',
  diferencial: './images/components/diferencial.jpg',
  magnetotermico: './images/components/magnetotermico.jpg',
  'plc-s7': './images/components/plc-s7.jpg',
  'seta-emergencia': './images/components/seta-emergencia.jpg',
  'switch-industrial': './images/components/switch-industrial.jpg',
  'sensor-magnetico': './images/components/sensor-magnetico.jpg',
  'sensor-vision': './images/components/sensor-vision.jpg',
  'cilindro-simple': './images/components/cilindro-simple.jpg',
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
