# AutoQuiz Industrial · Aprendizaje Visual de Automatización y Robótica

Juego educativo web de código abierto con interfaz moderna e interactiva pensado para estudiar **Automatización Industrial, Cuadros Eléctricos, Sensores, Actuadores, PLCs, CNC, DCS, Redes Industriales, IIoT, Seguridad e Industria 4.0 y Robótica** de forma visual, amena e inteligente.

🌐 **Demo en vivo (GitHub Pages):** https://gerugo.github.io/PLC-Quiz/  
📦 **Repositorio:** https://github.com/Gerugo/PLC-Quiz

## Novedades v4.1 (Zona 1 + Zona 2 completas: Semanas 1 a 10)

- **274 retos adaptativos únicos en 11 módulos** (114 en Zona 1 + 160 en Zona 2), jugables en **tandas dinámicas de 10 preguntas** sin repeticiones al volver a practicar un tema.
- **Zona 2 completa (Semanas 4 a 10):**
  - **Semana 4:** Arquitectura interna del PLC, ciclo de scan y Watchdog, escalado analógico, tipos de datos (`BOOL`/`BYTE`/`WORD`/`DINT`/`REAL`/`STRING`), puertas lógicas e `IEC 61131-3`.
  - **Semana 5:** Control Numérico (CNC, regla mano derecha `X/Y/Z`, código G/M, CNC vs. Robot) y Sistemas de Control Distribuido (jerarquía `PLC → HMI → SCADA → DCS` y redistribución dinámica).
  - **Semana 6:** Comunicaciones Industriales I (Determinismo, ciberseguridad `IEC 62443`, `PROFIBUS DP/PA`, `Modbus RTU`, `CAN/CANopen`, `AS-i`, `Fieldbus` y `HART`).
  - **Semana 7:** Comunicaciones Industriales II (`Modbus TCP`, `PROFINET`, `PROFIsafe IEC 61508`, `EtherNet/IP`, `OPC UA`, `EtherCAT`, `POWERLINK`, `CC-Link IE` y `SERCOS III`).
  - **Semana 8:** Integración de Sistemas en Planta (interoperabilidad, silos, `SCADA`, `MES` vs. `ERP` vs. `SCM` e `IoT`/Cloud).
  - **Semana 9:** Tecnologías, Estándares y Proyectos (`MQTT`, `WirelessHART`/`ISA100`, `OPC UA + TSN`, `IEEE 802`, `IEC 62439 PRP/HSR`, `EMC`, Gateways/Legacy, 7 pruebas de integración y mantenimiento).
  - **Semana 10:** Seguridad Industrial (cibernética, física con LOTO y cortinas, funcional, normas `ISO`/`UE`/`NFPA`/`ANSI`/`OSHA`, `IEC 61508` vs. `IEC 61511` y niveles `SIL`) y Tendencias Industria 4.0 (Cobots, IIoT, IA/ML, Impresión 3D y convergencia OT/TI).
- **47 ilustraciones 3D isométricas HD** sobre fondo amarillo cálido (`#EBB93E`) + diagramas técnicos vectoriales originales.
- **Motor de Educación Inteligente (`src/utils/adaptiveEngine.ts`):**
  - Evalúa en tiempo real **28 competencias técnicas** (12 en Zona 1 + 16 en Zona 2).
  - Aplica enfriamiento anti-repetición (`recentQuestionIds`), prioriza preguntas nuevas y refuerza automáticamente tus puntos débiles con el modo **Repaso de puntos débiles**.
- **4 mecánicas interactivas:** Quiz visual y casos de taller, Inspección de Cuadro Eléctrico por Hotspots, Emparejar conceptos y Ordenar secuencias.
- **Contrarreloj (60s), Repaso de Fallos y Enciclopedia 3D** con **64 fichas técnicas** organizadas en 7 categorías.

## Hoja de Ruta del Temario

- [x] **Zona 1 (Completa · 114 retos):** Cuadro Eléctrico + Semana 1 (Fundamentos/CIM) + Semana 2 (13 Familias de Sensores) + Semana 3 (7 Familias de Actuadores).
- [x] **Zona 2 (Completa · 160 retos):** PLCs (`IEC 61131-3`), CNC/DCS, Comunicaciones I y II, `PROFINET`, `PROFIsafe`, `OPC UA`, Integración MES/ERP/IIoT, Estándares y Seguridad Industrial (`LOTO`, `SIL`, Industria 4.0).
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
