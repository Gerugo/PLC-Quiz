# AutoQuiz Industrial · Entrenador HMI de Automatización y Robótica

Juego educativo web de código abierto con estética **panel HMI / SCADA** pensado para estudiar **Automatización Industrial, Cuadros Eléctricos, Sensores, Actuadores, PLCs y Robótica** de forma visual, realista e inteligente.

🌐 **Demo en vivo (GitHub Pages):** https://gerugo.github.io/PLC-Quiz/  
📦 **Repositorio:** https://github.com/Gerugo/PLC-Quiz

## Novedades v2.0

- **Ilustraciones 3D isométricas realistas:** estética técnica unificada sobre fondo amarillo cálido (`#EBB93E`) con aparamenta DIN, sensores, actuadores y diagramas con profundidad 3D y contornos nítidos.
- **Banco masivo de 114 retos únicos en Zona 1** (26–32 preguntas por tema) jugables en **tandas adaptativas de 10 preguntas** para que al repetir un tema siempre aparezcan preguntas distintas.
- **Motor de Educación Inteligente (`src/utils/adaptiveEngine.ts`):**
  - Mide tu dominio en tiempo real sobre **12 competencias técnicas** (Protecciones, Cableado DIN, Maniobra OT, Pirámide CIM, Procesos, Ciclo de Scan, Proximidad, Variables de Proceso, Visión/4–20 mA, Neumática/Hidráulica, Eléctricos/Servos, Piezo/SMA).
  - Aplica enfriamiento anti-repetición (`recentQuestionIds`), prioriza preguntas nuevas y refuerza automáticamente tus puntos débiles con preguntas diferentes.
  - Incluye el modo dedicado **Plan IA (Entrenamiento Inteligente)** y un panel visual de diagnóstico de competencias en el Mapa de Planta.
- **4 mecánicas interactivas:** Quiz visual y casos de taller, Inspección de Cuadro Eléctrico por Hotspots, Emparejar conceptos y Ordenar secuencias.
- **Contrarreloj (60s), Repaso de Fallos y Enciclopedia 3D** con 36 fichas técnicas desbloqueables.

## Hoja de Ruta del Temario

- [x] **Zona 1 (Activa · 114 retos):** Cuadro Eléctrico + Semana 1 (Fundamentos/CIM) + Semana 2 (13 Familias de Sensores) + Semana 3 (7 Familias de Actuadores).
- [ ] **Zona 2:** PLCs (IEC 61131-3), CNC/DCS, Comunicaciones Industriales I y II, PROFINET, Modbus, OPC UA y Seguridad.
- [ ] **Zona 3:** Fabricantes de PLC (Schneider Electric, Omron y Siemens TIA Portal).
- [ ] **Zona 4:** Supervisión SCADA y HMI (AVEVA Edge y Siemens WinCC).
- [ ] **Zona 5:** Robótica Industrial y Colaborativa (KUKA, UR, FANUC, Omron, ABB, simulación offline y Visión Artificial).

## Ejecución en local

```bash
npm install
npm run dev
```

## Cómo añadir futuras semanas o imágenes autorizadas

- **Nuevos módulos:** crea un archivo en `src/data/modules/semanaXX.ts` asignando `skillId` a cada pregunta y regístralo en `src/data/curriculum.ts` y `src/data/skills.ts`.
- **Fotografías reales (si dispones de permiso):** coloca las imágenes en `public/images/custom/` y añade su ruta en `CUSTOM_IMAGE_OVERRIDES` dentro de `src/data/assetOverrides.ts`.
