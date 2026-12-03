# Banco de Imágenes Personalizadas

Por defecto, **AutoQuiz Industrial** utiliza ilustraciones técnicas vectoriales SVG 100% originales y libres de derechos.

## Cómo sustituir por fotografías reales (ej. con permiso de Surcontrol Academy)

1. Coloca tus imágenes `.webp`, `.png` o `.jpg` dentro de `public/images/custom/`.
2. Registra la ruta en `src/data/assetOverrides.ts` usando el mismo `visualId` del componente (por ejemplo `'sensor-inductivo': './images/custom/sensor-inductivo.webp'`).
3. La aplicación detectará automáticamente el override y mostrará la fotografía real manteniendo el fallback SVG en caso de error de carga.
