# AutoQuiz Industrial · Automatización, Robótica y Python OT

Juego educativo web de código abierto con interfaz moderna e interactiva pensado para estudiar **Automatización Industrial, Cuadros Eléctricos, Sensores, Actuadores, PLCs, CNC, DCS, Redes Industriales, Seguridad e Industria 4.0, Robótica y Python aplicado a Planta (Python OT)** de forma visual, práctica e inteligente.

🌐 **Demo en vivo (GitHub Pages):** https://gerugo.github.io/PLC-Quiz/  
📦 **Repositorio:** https://github.com/Gerugo/PLC-Quiz

## Novedades v5.0 · Nuevo Curso Interactivo `Python OT` (Desde cero absoluto)

- **Nueva sección `Python OT` con ejecución real de Python 3 en el navegador (Pyodide WebAssembly en Web Worker):**
  - Se carga **bajo demanda** únicamente al entrar en `Python OT`, sin ralentizar el resto de la web y 100 % compatible con GitHub Pages (sin servidor).
  - Incluye **Watchdog industrial de 5 segundos** para proteger frente a bucles infinitos (`while`), mensajes de error traducidos y explicados en español, auto-sangría inteligente tras `:` y **Laboratorio libre** con plantillas de taller.
- **Fase 1 completa (4 módulos · 16 lecciones paso a paso para principiantes sin experiencia previa):**
  - **P0 · Primer Contacto:** `print()`, comentarios `#`, variables como tags de PLC y los 4 tipos básicos (`str`, `int`, `float`, `bool`) conectados con `BOOL`/`INT`/`REAL`/`STRING`.
  - **P1 · Cálculos y Escalado de Sensores:** aritmética eléctrica, mensajes HMI con `f-strings`, escalado `0–10 V → 0–100 °C` y lazo `4–20 mA → 0–100 %`.
  - **P2 · Lógica de Control (`if / elif / else`):** sangría de 4 espacios, alarmas, diagnóstico de hilo roto (`< 4 mA`), puertas lógicas `and`/`or`/`not` y bandas seguras de depósito.
  - **P3 · Listas, Bucles y Tablas de Tags:** listas `[...]`, bucles `for` y `while` (con lección de Watchdog) y diccionarios `{clave: valor}` como base de JSON, MQTT y OPC UA.
- **274 retos adaptativos de Automatización (Zona 1 + Zona 2 completas: Semanas 1 a 10):**
  - **28 competencias técnicas** evaluadas en vivo con **Repaso de puntos débiles**.
  - **47 ilustraciones 3D isométricas HD** sobre `#EBB93E` + diagramas técnicos vectoriales y **64 fichas en la Enciclopedia 3D**.

## Hoja de Ruta del Temario

### Automatización y Robótica
- [x] **Zona 1 (Completa · 114 retos):** Cuadro Eléctrico + Semana 1 (Fundamentos/CIM) + Semana 2 (13 Familias de Sensores) + Semana 3 (7 Familias de Actuadores).
- [x] **Zona 2 (Completa · 160 retos):** PLCs (`IEC 61131-3`), CNC/DCS, Comunicaciones I y II, `PROFINET`, `PROFIsafe`, `OPC UA`, Integración MES/ERP/IIoT, Estándares y Seguridad Industrial (`LOTO`, `SIL`, Industria 4.0).
- [ ] **Zona 3:** Fabricantes de PLC (Schneider Electric, Omron y Siemens TIA Portal).
- [ ] **Zona 4:** Supervisión SCADA y HMI (AVEVA Edge y Siemens WinCC).
- [ ] **Zona 5:** Robótica Industrial y Colaborativa (KUKA, UR, FANUC, Omron, ABB, simulación offline y Visión Artificial).

### Curso `Python OT` (Automatización y Robótica)
- [x] **Fase 1 (Activa · 16 lecciones ejecutables):** P0 Primer contacto, P1 Cálculos y escalado (`0–10 V` / `4–20 mA`), P2 Decisiones (`if/elif/else` y puertas `and/or/not`) y P3 Listas, bucles y diccionarios de tags + Laboratorio libre.
- [ ] **Fase 2 (Próximamente):** P4 Funciones (`FC`), `try/except` e Historiador `CSV`/`JSON`; P5 Comunicaciones (`Modbus TCP`, `MQTT`, `OPC UA`); P6 Robótica (`RoboDK`/`UR`) y Visión (`OpenCV`).

## Ejecución en local

```bash
npm install
npm run dev
```

## Cómo añadir futuras semanas o imágenes autorizadas

- **Nuevos módulos de quiz:** crea un archivo en `src/data/modules/semanaXX.ts` asignando `skillId` a cada pregunta y regístralo en `src/data/curriculum.ts` y `src/data/skills.ts`.
- **Nuevas lecciones de Python OT:** añádelas en `src/data/pythonCourse/` y regístralas en `src/data/pythonCourse/index.ts`.
- **Fotografías reales (si dispones de permiso):** coloca las imágenes en `public/images/custom/` y añade su ruta en `CUSTOM_IMAGE_OVERRIDES` dentro de `src/data/assetOverrides.ts`.
