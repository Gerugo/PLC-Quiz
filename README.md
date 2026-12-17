# AutoQuiz Industrial · Automatización, Robótica y Python OT

Juego educativo web de código abierto con interfaz moderna e interactiva pensado para estudiar **Automatización Industrial, Cuadros Eléctricos, Sensores, Actuadores, PLCs, CNC, DCS, Redes Industriales, Seguridad e Industria 4.0, Robótica y Python aplicado a Planta (`Python OT`)** de forma visual, práctica e inteligente.

🌐 **Demo en vivo (GitHub Pages):** https://gerugo.github.io/PLC-Quiz/  
📦 **Repositorio:** https://github.com/Gerugo/PLC-Quiz

## Novedades v6.0 · Curso Completo `Python OT` (Fase 1 + Fase 2) + Gemelo Digital

- **Curso interactivo `Python OT` completo (7 módulos · 28 lecciones ejecutables en Python 3 real):**
  - **Fase 1 (`P0`–`P3`, 16 lecciones desde cero absoluto):** `print()`, comentarios `#`, variables/tags, tipos básicos vs. PLC, escalado `0–10 V` y `4–20 mA`, `if/elif/else`, puertas `and/or/not`, listas, bucles `for`/`while` (con Watchdog de 5 s) y diccionarios JSON.
  - **Fase 2 (`P4`–`P6`, 12 lecciones avanzadas con módulo virtual `planta_sim`):**
    - **P4:** Funciones `def` (equivalente a `FC`), blindaje con `try/except`, Historiador `JSON` + cálculo de **OEE** y puente directo **`Python ↔ ST/SCL (IEC 61131-3)`**.
    - **P5:** Comunicaciones OT reales simuladas en navegador: **PLC Modbus TCP** (*Holding Registers* y *Coils*), **Broker MQTT** y **Servidor OPC UA**.
    - **P6:** Célula **Robot Pick & Place** (`X, Y, Z` + pinza), **Handshake PLC ↔ Robot**, inspección por **Visión Artificial** y **Proyecto Integrador descargable en `.py`**.
- **Gemelo Digital Mini conectado en vivo a tu código Python:** depósito con nivel/alarmas, cinta con enclavamiento/OEE, panel PLC Modbus + MQTT + OPC UA, célula robótica XY con trayectoria y cámara de visión artificial.
- **Chuleta de bolsillo `Python ↔ PLC` (`<dialog>`), botón Descargar `.py` y Laboratorio libre** con 4 plantillas industriales.
- **20 Retos Rápidos de Python para móvil ("Caza el Bug" y "Predice la Salida")** integrados en **Retos**, **Repaso de Fallos** y **Mi Progreso** (**30 competencias totales**).
- **274 retos adaptativos de Automatización (Zona 1 + Zona 2 completas: Semanas 1 a 10)** + **47 ilustraciones 3D HD** + **Enciclopedia 3D con 64 fichas**.

## Hoja de Ruta del Temario

### Automatización y Robótica
- [x] **Zona 1 (Completa · 114 retos):** Cuadro Eléctrico + Semana 1 (Fundamentos/CIM) + Semana 2 (13 Familias de Sensores) + Semana 3 (7 Familias de Actuadores).
- [x] **Zona 2 (Completa · 160 retos):** PLCs (`IEC 61131-3`), CNC/DCS, Comunicaciones I y II, `PROFINET`, `PROFIsafe`, `OPC UA`, Integración MES/ERP/IIoT, Estándares y Seguridad Industrial (`LOTO`, `SIL`, Industria 4.0).
- [ ] **Zona 3:** Fabricantes de PLC (Schneider Electric, Omron y Siemens TIA Portal).
- [ ] **Zona 4:** Supervisión SCADA y HMI (AVEVA Edge y Siemens WinCC).
- [ ] **Zona 5:** Robótica Industrial y Colaborativa (KUKA, UR, FANUC, Omron, ABB, simulación offline y Visión Artificial).

### Curso `Python OT` (Automatización y Robótica)
- [x] **Fase 1 (Completa · 16 lecciones):** P0 Primer contacto, P1 Cálculos y escalado (`0–10 V` / `4–20 mA`), P2 Lógica de control y P3 Listas, bucles y diccionarios de tags.
- [x] **Fase 2 (Completa · 12 lecciones):** P4 Funciones (`FC`), `try/except`, OEE y `ST/SCL`; P5 `Modbus TCP`, `MQTT` y `OPC UA` (`planta_sim`); P6 Robótica, Handshake, Visión Artificial y Proyecto Final `.py`.
- [x] **Extras:** Gemelo Digital animado, Chuleta `Python ↔ PLC`, Laboratorio libre, descarga `.py` y 20 Retos Rápidos para móvil.

## Ejecución en local

```bash
npm install
npm run dev
```
