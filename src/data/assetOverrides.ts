import type { VisualId } from '../types/game';

/**
 * Registro central de sustitución de imágenes.
 *
 * Por defecto está vacío y la app utiliza ilustraciones técnicas vectoriales SVG
 * 100% libres y originales (Opción A).
 *
 * Si en el futuro obtienes autorización de Surcontrol Academy para emplear
 * fotografías de sus PDFs, coloca los archivos en `public/images/custom/` y
 * mapea aquí cada VisualId a su ruta relativa:
 *
 * Ejemplo:
 *   'sensor-inductivo': './images/custom/sensor-inductivo.webp',
 */
export const CUSTOM_IMAGE_OVERRIDES: Partial<Record<VisualId, string>> = {};
