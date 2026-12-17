import type { PythonLesson } from '../../types/python';

export const MODULE_P2_LESSONS: PythonLesson[] = [
  {
    id: 'p2-01',
    moduleId: 'python-p2',
    code: 'P2.1',
    title: 'Decisiones con if / else y los 4 espacios',
    durationMinutes: 5,
    summary: 'Haz que tu programa tome decisiones automáticas ante umbrales y domina la sangría de Python.',
    conceptParagraphs: [
      'Hasta ahora el programa ejecutaba siempre todas las líneas. Con if ("si se cumple esto...") y else ("si no...") tu script puede reaccionar a lo que miden los sensores.',
      'La regla más famosa de Python: después de escribir if condicion: (terminado en dos puntos :), las líneas que pertenecen a ese bloque DEBEN ir desplazadas 4 espacios hacia la derecha (sangría). ¡Usa el botón "+4 espacios" o pulsa Enter tras ":" y el editor lo hace por ti!',
      'Atención a la diferencia clave: un igual (=) guarda un valor, mientras que dos iguales (==) comparan si dos valores son iguales. También tienes >, <, >=, <= y != (distinto).',
    ],
    keyRules: [
      'Termina siempre la línea de if y la de else con dos puntos (:).',
      'Sangra el código interno con 4 espacios a la izquierda.',
      '= asigna un valor; == compara igualdad.',
    ],
    exampleTitle: 'Ejemplo comentado · Ventilador automático de cuadro',
    exampleCode: `temp_cuadro = 38\nif temp_cuadro > 35:\n    ventilador = True\nelse:\n    ventilador = False\nprint("Ventilador:", ventilador)`,
    plcConnection:
      'Un bloque if / else en Python funciona igual que un comparador (>) activando una bobina en Ladder o un bloque IF ... THEN ... ELSE en Texto Estructurado (ST/SCL).',
    twinMode: 'tank',
    quickQuiz: {
      prompt: '¿Qué falla en este código Python?',
      codeSnippet: `if presion > 8\n    print("ALTA PRESION")`,
      options: [
        'Faltan los dos puntos (:) al final de la línea del if',
        'No se puede usar print dentro de un if',
        'Falta escribir == en lugar de >',
        'No tiene ningún error',
      ],
      correctIndex: 0,
      explanation:
        'Toda cabecera de if, elif, else, for o while en Python debe terminar obligatoriamente con dos puntos (:).',
    },
    challengeTitle: 'Alarma de sobretemperatura en horno',
    challengeGoal: 'Si temperatura > 80, guarda alarma = True; en caso contrario (else), guarda alarma = False.',
    challengeSteps: [
      'Escribe un bloque if temperatura > 80: seguido de alarma = True con 4 espacios.',
      'Añade else: seguido de alarma = False con 4 espacios.',
      'El corrector probará tu código con 95 °C (debe dar True) y con 45 °C (debe dar False).',
    ],
    starterCode: `temperatura = 95\n\n# Escribe tu if / else aquí\nif temperatura > 80:\n    alarma = False\nelse:\n    alarma = False\n\nprint("Alarma activa:", alarma)\n`,
    hints: [
      'Dentro del if temperatura > 80:, cambia alarma = False por alarma = True.',
      'Asegúrate de mantener exactamente 4 espacios delante de cada alarma = ...',
    ],
    solutionCode: `temperatura = 95\n\n# Escribe tu if / else aquí\nif temperatura > 80:\n    alarma = True\nelse:\n    alarma = False\n\nprint("Alarma activa:", alarma)\n`,
    testCode: `
s_high, _ = run_with_vars({'temperatura': 95})
s_low, _ = run_with_vars({'temperatura': 45})
s_edge, _ = run_with_vars({'temperatura': 80})
check('Con 95 °C activa alarma = True', s_high.get('alarma') is True, f'Con 95 °C dio: {s_high.get("alarma")!r}')
check('Con 45 °C mantiene alarma = False', s_low.get('alarma') is False, f'Con 45 °C dio: {s_low.get("alarma")!r}')
check('En el límite exacto 80 °C (> 80) mantiene False', s_edge.get('alarma') is False, 'Usa estrictamente > 80 (no >= 80).')
`,
    xpReward: 40,
  },
  {
    id: 'p2-02',
    moduleId: 'python-p2',
    code: 'P2.2',
    title: 'Múltiples estados con elif (Hilo roto < 4 mA)',
    durationMinutes: 5,
    summary: 'Evalúa 3 o más diagnósticos posibles de un sensor usando if / elif / else.',
    conceptParagraphs: [
      'En planta pocas veces hay solo dos opciones. Por ejemplo, un lazo 4–20 mA tiene tres estados reales: menos de 4 mA significa cable roto, más de 20 mA significa sobrecarga/cortocircuito, y entre ambos significa señal correcta.',
      'Para encadenar varias condiciones sin liar el código, Python ofrece elif (abreviatura de "else if" = "si no, comprueba si...").',
      'Python comprueba las condiciones en orden de arriba a abajo y ejecuta SOLO la primera que se cumpla.',
    ],
    keyRules: [
      'Estructura: if condicion1: ... elif condicion2: ... else: ...',
      'Solo entra en UNA rama: en cuanto una condición es True, salta el resto.',
      'El else final atrapa todos los casos restantes (por ejemplo el rango normal).',
    ],
    exampleTitle: 'Ejemplo comentado · Semáforo de carga de motor',
    exampleCode: `carga_pct = 88\nif carga_pct >= 95:\n    luz = "ROJA"\nelif carga_pct >= 80:\n    luz = "AMBAR"\nelse:\n    luz = "VERDE"\nprint("Baliza:", luz)`,
    plcConnection:
      'Diagnosticar automáticamente < 4 mA como "HILO ROTO" antes de escalar el valor evita que el PLC interprete un cable cortado como "depósito vacío" y desborde el tanque.',
    twinMode: 'tank',
    quickQuiz: {
      prompt: 'En un bloque if / elif / else, si se cumplen tanto la condición del if como la del elif, ¿qué ocurre?',
      options: [
        'Se ejecutan las dos ramas seguidas',
        'Se ejecuta solo la primera rama (if) y el resto se omite',
        'Se ejecuta solo el else final',
        'Python lanza un SyntaxError',
      ],
      correctIndex: 1,
      explanation:
        'if / elif / else es mutuamente excluyente: en cuanto la primera condición verdadera coincide, Python ejecuta su bloque y sale del conjunto.',
    },
    challengeTitle: 'Diagnóstico inteligente de lazo 4–20 mA',
    challengeGoal: 'Clasifica corriente_ma en la variable estado: "HILO ROTO" si < 4, "SOBRECARGA" si > 20, y "OK" en el resto de casos.',
    challengeSteps: [
      'Si corriente_ma < 4 → estado = "HILO ROTO".',
      'elif corriente_ma > 20 → estado = "SOBRECARGA".',
      'else → estado = "OK".',
    ],
    starterCode: `corriente_ma = 2.1\n\n# Clasifica la señal en estado\nif corriente_ma < 4:\n    estado = "HILO ROTO"\n# Añade aquí elif para > 20 y else para "OK"\n\nprint("Diagnostico:", estado)\n`,
    hints: [
      'Debajo del primer bloque escribe: elif corriente_ma > 20: y en la línea siguiente con 4 espacios estado = "SOBRECARGA".',
      'Termina con else: y con 4 espacios estado = "OK".',
    ],
    solutionCode: `corriente_ma = 2.1\n\nif corriente_ma < 4:\n    estado = "HILO ROTO"\nelif corriente_ma > 20:\n    estado = "SOBRECARGA"\nelse:\n    estado = "OK"\n\nprint("Diagnostico:", estado)\n`,
    testCode: `
s_rot, _ = run_with_vars({'corriente_ma': 1.5})
s_ok, _ = run_with_vars({'corriente_ma': 12.0})
s_ov, _ = run_with_vars({'corriente_ma': 21.8})
check('Con 1.5 mA detecta "HILO ROTO"', s_rot.get('estado') == 'HILO ROTO', f'Actual: {s_rot.get("estado")!r}')
check('Con 12.0 mA devuelve "OK"', s_ok.get('estado') == 'OK', f'Actual: {s_ok.get("estado")!r}')
check('Con 21.8 mA detecta "SOBRECARGA"', s_ov.get('estado') == 'SOBRECARGA', f'Actual: {s_ov.get("estado")!r}')
`,
    xpReward: 45,
  },
  {
    id: 'p2-03',
    moduleId: 'python-p2',
    code: 'P2.3',
    title: 'Puertas lógicas en Python: and, or, not',
    durationMinutes: 5,
    summary: 'Traduce directamente las puertas AND, OR y NOT de Semana 4 a condiciones seguras en Python.',
    conceptParagraphs: [
      '¿Recuerdas las puertas lógicas de Semana 4? En Python se escriben literalmente en inglés y en minúsculas: and, or y not.',
      '• and (puerta AND / contactos en serie): solo es True si TODAS las condiciones son True.\n• or (puerta OR / contactos en paralelo): es True si AL MENOS UNA condición es True.\n• not (puerta NOT / contacto cerrado): invierte True en False y False en True.',
      'Cuando mezcles varias puertas lógicas, usar paréntesis como (not seta_pulsada) hace la línea muchísimo más clara de leer.',
    ],
    keyRules: [
      'and exige que se cumplan ambas condiciones a la vez.',
      'or basta con que se cumpla cualquiera de las condiciones.',
      'not invierte un booleano: not False es True.',
    ],
    exampleTitle: 'Ejemplo comentado · Permiso de soldadura',
    exampleCode: `pieza_detectada = True\nrobot_en_home = True\nfallo_activo = False\n\npermiso = pieza_detectada and robot_en_home and (not fallo_activo)\nprint("Permiso:", permiso)  # True`,
    plcConnection:
      'Es exactamente la misma lógica booleana que cableas en serie/paralelo en un cuadro eléctrico o programas en KOP/FUP/ST. Aquí la condición (not seta_pulsada) actúa como el contacto NC de la seta.',
    twinMode: 'conveyor',
    quickQuiz: {
      prompt: 'Si puerta_cerrada = True y seta_pulsada = True, ¿qué valor devuelve puerta_cerrada and (not seta_pulsada)?',
      options: ['True', 'False', '"False"', 'Error de tipos'],
      correctIndex: 1,
      explanation:
        'not seta_pulsada convierte True en False. Luego True and False da False: la máquina NO puede arrancar si la seta está pulsada.',
    },
    challengeTitle: 'Enclavamiento seguro de prensa',
    challengeGoal: 'Calcula arrancar como True SOLO si boton_marcha es True, puerta_cerrada es True y seta_pulsada es False.',
    challengeSteps: [
      'Combina las tres variables usando and y not.',
      'Guarda el resultado booleano en arrancar.',
      'El corrector probará los casos de seguridad (puerta abierta, seta pulsada y marcha válida).',
    ],
    starterCode: `boton_marcha = True\npuerta_cerrada = True\nseta_pulsada = False\n\n# Combina con and / not para definir arrancar\narrancar = False\n\nprint("Arrancar prensa:", arrancar)\n`,
    hints: [
      'Piensa en la frase: botón pulsado Y puerta cerrada Y NO seta pulsada.',
      'Escribe: arrancar = boton_marcha and puerta_cerrada and (not seta_pulsada)',
    ],
    solutionCode: `boton_marcha = True\npuerta_cerrada = True\nseta_pulsada = False\n\narrancar = boton_marcha and puerta_cerrada and (not seta_pulsada)\n\nprint("Arrancar prensa:", arrancar)\n`,
    testCode: `
s_ok, _ = run_with_vars({'boton_marcha': True, 'puerta_cerrada': True, 'seta_pulsada': False})
s_seta, _ = run_with_vars({'boton_marcha': True, 'puerta_cerrada': True, 'seta_pulsada': True})
s_door, _ = run_with_vars({'boton_marcha': True, 'puerta_cerrada': False, 'seta_pulsada': False})
check('Arranca (True) cuando todo es seguro', s_ok.get('arrancar') is True, f'Actual: {s_ok.get("arrancar")!r}')
check('Bloquea (False) si la seta está pulsada', s_seta.get('arrancar') is False, '¡Peligro! Permitió arrancar con la seta pulsada.')
check('Bloquea (False) si la puerta está abierta', s_door.get('arrancar') is False, '¡Peligro! Permitió arrancar con la puerta abierta.')
`,
    xpReward: 45,
  },
  {
    id: 'p2-04',
    moduleId: 'python-p2',
    code: 'P2.4',
    title: 'Control de banda segura en un depósito',
    durationMinutes: 5,
    summary: 'Aprende las comparaciones encadenadas de Python (20 <= nivel <= 80) para controlar un tanque industrial.',
    conceptParagraphs: [
      'Python tiene un truco súper cómodo que casi ningún otro lenguaje ofrece: puedes escribir rangos tal como se leen en matemáticas, por ejemplo 20 <= nivel <= 80 (en lugar de nivel >= 20 and nivel <= 80).',
      'En control de nivel de depósitos, esto permite distinguir con claridad la banda de trabajo normal frente a nivel bajo (activar bomba de llenado) y nivel alto (abrir válvula de vaciado).',
    ],
    keyRules: [
      '20 <= nivel <= 80 comprueba en una sola expresión si nivel está entre 20 y 80 (ambos incluidos).',
      'Combínalo con if / elif / else para cubrir el 100 % de los valores posibles.',
      'Revisa siempre los bordes (exactamente 20 y exactamente 80).',
    ],
    exampleTitle: 'Ejemplo comentado · Rango óptimo de temperatura',
    exampleCode: `temp = 65\nif 50 <= temp <= 70:\n    print("Zona optima")\nelse:\n    print("Ajustar calefaccion")`,
    plcConnection:
      'Definir bandas seguras ("banda muerta" o zona normal) evita que una bomba o electroválvula esté arrancando y parando cada segundo (castañeteo), alargando la vida útil del contactor.',
    twinMode: 'tank',
    quickQuiz: {
      prompt: 'Si nivel = 80, ¿qué devuelve la expresión 20 <= nivel <= 80?',
      options: ['True (porque <= incluye el 80)', 'False', '80', 'Error de sintaxis'],
      correctIndex: 0,
      explanation:
        'El operador <= significa "menor o igual que", así que 20 <= 80 <= 80 es True.',
    },
    challengeTitle: 'Controlador de nivel de depósito',
    challengeGoal: 'Según nivel (0–100 %), guarda en accion: "LLENAR" si < 20, "VACIAR" si > 80, y "NORMAL" entre 20 y 80.',
    challengeSteps: [
      'Si nivel < 20 → accion = "LLENAR".',
      'Si nivel > 80 → accion = "VACIAR".',
      'En cualquier otro caso (de 20 a 80 incluidos) → accion = "NORMAL".',
    ],
    starterCode: `nivel = 55\n\n# Define accion según el nivel del tanque\naccion = ""\n\nprint("Accion bomba/valvula:", accion)\n`,
    hints: [
      'Usa if nivel < 20:, luego elif nivel > 80:, y por último else:.',
      'Comprueba las mayúsculas exactas: "LLENAR", "VACIAR", "NORMAL".',
    ],
    solutionCode: `nivel = 55\n\nif nivel < 20:\n    accion = "LLENAR"\nelif nivel > 80:\n    accion = "VACIAR"\nelse:\n    accion = "NORMAL"\n\nprint("Accion bomba/valvula:", accion)\n`,
    testCode: `
s_lo, _ = run_with_vars({'nivel': 12})
s_mid, _ = run_with_vars({'nivel': 55})
s_b1, _ = run_with_vars({'nivel': 20})
s_hi, _ = run_with_vars({'nivel': 92})
check('Con nivel 12 % devuelve "LLENAR"', s_lo.get('accion') == 'LLENAR', f'Actual: {s_lo.get("accion")!r}')
check('Con nivel 55 % y borde 20 % devuelve "NORMAL"', s_mid.get('accion') == 'NORMAL' and s_b1.get('accion') == 'NORMAL', f'55%->{s_mid.get("accion")!r}, 20%->{s_b1.get("accion")!r}')
check('Con nivel 92 % devuelve "VACIAR"', s_hi.get('accion') == 'VACIAR', f'Actual: {s_hi.get("accion")!r}')
`,
    xpReward: 45,
  },
];
