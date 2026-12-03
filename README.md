# AutoQuiz Industrial · Entrenador HMI de Automatización y Robótica

Juego educativo web de código abierto con estética **panel HMI / SCADA** pensado para estudiar **Automatización Industrial, Cuadros Eléctricos, Sensores, Actuadores, PLCs y Robótica** de forma visual e interactiva.

🌐 **Demo en vivo (GitHub Pages):** https://gerugo.github.io/PLC-Quiz/  
📦 **Repositorio:** https://github.com/Gerugo/PLC-Quiz

## Características (v1.0 — Zona 1 Completa)

- **4 mecánicas interactivas:**
  - **Quiz Visual y Casos de Planta** con ilustraciones técnicas vectoriales SVG.
  - **Inspección de Cuadro Eléctrico por Hotspots:** haz clic directamente sobre el diferencial, guardamotor, contactor, fuente 24V, PLC, switch o bornas PE dentro del armario.
  - **Emparejar Conceptos:** Sensor ↔ Principio físico, aparamenta ↔ función, actuadores ↔ características.
  - **Ordenar Secuencias:** Pirámide CIM y Ciclo de Scan del PLC.
- **Modo Parada de Emergencia (Contrarreloj 60s):** rachas con multiplicador `×2`/`×3`, bonificación de tiempo y récord local.
- **Repaso Inteligente de Fallos:** guarda automáticamente en `localStorage` los retos fallados hasta que los domines.
- **Enciclopedia de Taller:** 36 fichas técnicas consultables y desbloqueables con principio físico, uso habitual y consejo práctico.
- **100 % estático y listo para GitHub Pages:** sin servidor ni base de datos, con tema oscuro HMI y claro Blueprint.

## Hoja de Ruta del Temario

- [x] **Zona 1 (Activa):** Cuadro Eléctrico + Semana 1 (Fundamentos/CIM) + Semana 2 (Sensores) + Semana 3 (Actuadores).
- [ ] **Zona 2:** PLCs (IEC 61131-3), CNC/DCS, Comunicaciones Industriales I y II, PROFINET, Modbus, OPC UA y Seguridad.
- [ ] **Zona 3:** Fabricantes de PLC (Schneider Electric, Omron y Siemens TIA Portal).
- [ ] **Zona 4:** Supervisión SCADA y HMI (AVEVA Edge y Siemens WinCC).
- [ ] **Zona 5:** Robótica Industrial y Colaborativa (KUKA, UR, FANUC, Omron, ABB, simulación offline y Visión Artificial).

## Ejecución en local

```bash
npm install
npm run dev
```

## Publicar en GitHub Pages

1. Enlaza el remoto y sube la rama `main`:
   ```bash
   git remote add origin https://github.com/Gerugo/PLC-Quiz.git
   git push -u origin main
   ```
2. En GitHub ve a **Settings → Pages → Build and deployment → Source** y elige **GitHub Actions**. En menos de 1 minuto la web quedará pública en `https://gerugo.github.io/PLC-Quiz/`.

## Cómo añadir futuras semanas o imágenes autorizadas

- **Nuevos módulos:** crea un archivo en `src/data/modules/semanaXX.ts` siguiendo el tipo `Question` de `src/types/game.ts` y regístralo en `src/data/curriculum.ts`.
- **Fotografías reales (si dispones de permiso):** coloca las imágenes en `public/images/custom/` y añade su ruta en `src/data/assetOverrides.ts`. La app las cargará automáticamente con respaldo SVG.
