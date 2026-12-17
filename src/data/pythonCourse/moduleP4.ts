import type { PythonLesson } from '../../types/python';

export const MODULE_P4_LESSONS: PythonLesson[] = [
  {
    id: 'p4-01',
    moduleId: 'python-p4',
    code: 'P4.1',
    title: 'Funciones (def): tus bloques FC reutilizables',
    durationMinutes: 5,
    summary: 'Empaqueta una fórmula en una función con def y return para reutilizarla con 100 sensores sin copiar y pegar.',
    conceptParagraphs: [
      'Imagina que en una fábrica tienes 15 depósitos con sensores 4–20 mA. Copiar la fórmula ((ma - 4) / 16) * 100 quince veces es lento y propenso a errores.',
      'Con def creas tu propia herramienta reutilizable (una función): defines qué datos entran entre paréntesis (parámetros) y qué resultado sale usando return.',
      'Una vez definida, puedes llamarla tantas veces como quieras: escalar_4_20ma(12) devolverá 50.0, y escalar_4_20ma(20) devolverá 100.0.',
    ],
    keyRules: [
      'Cabecera: def nombre_funcion(parametro): terminada en dos puntos (:).',
      'El código interno va sangrado 4 espacios y devuelve el valor con return.',
      'return entrega el resultado al programa (a diferencia de print, que solo lo enseña en pantalla).',
    ],
    exampleTitle: 'Ejemplo comentado · Función FC para escalar 0–10 V',
    exampleCode: `def voltios_a_bar(voltios):\n    return round((voltios / 10) * 16, 1)\n\nprint(voltios_a_bar(5.0))   # 8.0\nprint(voltios_a_bar(10.0))  # 16.0`,
    plcCodeExample: {
      title: 'Equivalente en PLC · Bloque FC (Texto Estructurado ST/SCL)',
      code: `FUNCTION VoltiosABar : REAL\nVAR_INPUT voltios : REAL; END_VAR\n  VoltiosABar := (voltios / 10.0) * 16.0;\nEND_FUNCTION`,
    },
    plcConnection:
      'En Siemens TIA Portal, Omron o Schneider una función def de Python es exactamente el equivalente a un bloque FC (Function): recibe entradas, calcula y devuelve un valor limpio sin memoria estática.',
    twinMode: 'tank',
    quickQuiz: {
      prompt: '¿Qué palabra clave se usa dentro de una función def para devolver el resultado calculado a quien la llamó?',
      options: ['print', 'return', 'output', 'exit'],
      correctIndex: 1,
      explanation:
        'return devuelve el resultado para poder guardarlo en una variable o usarlo en otro cálculo; print solo escribe texto en la consola.',
    },
    challengeTitle: 'Crea tu bloque FC escalar_4_20ma(ma)',
    challengeGoal: 'Define la función escalar_4_20ma(ma) que devuelva -1.0 si ma < 4 (hilo roto) y, si no, el porcentaje redondeado a 1 decimal.',
    challengeSteps: [
      'Dentro de def escalar_4_20ma(ma): comprueba si ma < 4 y devuelve -1.0.',
      'En el caso normal devuelve round(((ma - 4) / 16) * 100, 1).',
      'Llama a la función para probar con corriente_ma = 12.0 y guarda el resultado en nivel_pct.',
    ],
    starterCode: `def escalar_4_20ma(ma):\n    # Si ma < 4 devuelve -1.0 (hilo roto)\n    # En caso contrario devuelve round(((ma - 4) / 16) * 100, 1)\n    return 0.0\n\ncorriente_ma = 12.0\nnivel_pct = escalar_4_20ma(corriente_ma)\nprint(f"Nivel escalado: {nivel_pct} %")\n`,
    hints: [
      'Usa un if ma < 4: con return -1.0 dentro de la función.',
      'Debajo escribe: return round(((ma - 4) / 16) * 100, 1)',
    ],
    solutionCode: `def escalar_4_20ma(ma):\n    if ma < 4:\n        return -1.0\n    return round(((ma - 4) / 16) * 100, 1)\n\ncorriente_ma = 12.0\nnivel_pct = escalar_4_20ma(corriente_ma)\nprint(f"Nivel escalado: {nivel_pct} %")\n`,
    testCode: `
fn = USER_NS.get('escalar_4_20ma')
check('La función escalar_4_20ma existe', callable(fn), 'Define def escalar_4_20ma(ma):')
if callable(fn):
    check('Detecta hilo roto (2.5 mA -> -1.0)', fn(2.5) == -1.0, f'Con 2.5 mA devolvió: {fn(2.5)!r}')
    check('Escala 12.0 mA -> 50.0 %', abs(float(fn(12.0)) - 50.0) < 1e-6, f'Con 12.0 mA devolvió: {fn(12.0)!r}')
    check('Escala 20.0 mA -> 100.0 %', abs(float(fn(20.0)) - 100.0) < 1e-6, f'Con 20.0 mA devolvió: {fn(20.0)!r}')
`,
    xpReward: 55,
  },
  {
    id: 'p4-02',
    moduleId: 'python-p4',
    code: 'P4.2',
    title: 'Código blindado con try / except',
    durationMinutes: 5,
    summary: 'Evita que tu script de planta se detenga por un dato corrupto o una división entre cero usando try/except.',
    conceptParagraphs: [
      'En el mundo real los sensores fallan, un cable se suelta o llega un texto extraño como "ERR" en lugar de un número. Si intentas convertir "ERR" con float("ERR") o dividir entre 0, Python detiene todo el programa.',
      'Para blindar tus scripts existe try / except ("intenta hacer esto; si ocurre un error, ejecuta este plan B seguro en lugar de colgar la supervisión").',
      'Es una de las diferencias más valoradas entre un script aficionado y software industrial listo para funcionar 24/7.',
    ],
    keyRules: [
      'Mete el código delicado dentro de try: (4 espacios).',
      'Captura el fallo en except (ValueError, TypeError): o except ZeroDivisionError:.',
      'Devuelve un valor seguro o registra la alarma sin tumbar el programa.',
    ],
    exampleTitle: 'Ejemplo comentado · Lectura segura de cadena de sensor',
    exampleCode: `def leer_float_seguro(texto):\n    try:\n        return float(texto)\n    except ValueError:\n        return None\n\nprint(leer_float_seguro("42.5"))  # 42.5\nprint(leer_float_seguro("ERR"))   # None (sin caída)`,
    plcConnection:
      'En servidores SCADA, gateways Python y scripts de visión artificial, try/except evita que una trama mal formada o un turno con 0 piezas produzca un ZeroDivisionError que deje la línea sin registro.',
    quickQuiz: {
      prompt: '¿Qué sucede si ocurre un ZeroDivisionError dentro de un bloque try que tiene su correspondiente except ZeroDivisionError:?',
      options: [
        'El programa se cierra inmediatamente con fallo crítico',
        'Python salta al bloque except y continúa ejecutando el plan B sin caerse',
        'Python cambia el 0 por 1 automáticamente',
        'Se borra todo el código del editor',
      ],
      correctIndex: 1,
      explanation:
        'El bloque except captura el error de forma controlada y permite devolver un valor seguro o registrar el fallo.',
    },
    challengeTitle: 'Calculador seguro de calidad (%) sin caídas',
    challengeGoal: 'Completa calidad_segura(buenas, total) usando try / except ZeroDivisionError para devolver 0.0 si total es 0, y round((buenas / total) * 100, 1) en caso normal.',
    challengeSteps: [
      'Dentro de try: calcula y devuelve round((buenas / total) * 100, 1).',
      'En except ZeroDivisionError: devuelve 0.0.',
      'Prueba con calidad_segura(95, 100) y calidad_segura(0, 0).',
    ],
    starterCode: `def calidad_segura(buenas, total):\n    # Usa try / except ZeroDivisionError para evitar caídas si total == 0\n    return round((buenas / total) * 100, 1)\n\nprint("Turno A:", calidad_segura(95, 100))\nprint("Turno parado:", calidad_segura(0, 0))\n`,
    hints: [
      'Envuelve el return en try: con 4 espacios más (8 en total).',
      'Añade except ZeroDivisionError: con return 0.0.',
    ],
    solutionCode: `def calidad_segura(buenas, total):\n    try:\n        return round((buenas / total) * 100, 1)\n    except ZeroDivisionError:\n        return 0.0\n\nprint("Turno A:", calidad_segura(95, 100))\nprint("Turno parado:", calidad_segura(0, 0))\n`,
    testCode: `
fn = USER_NS.get('calidad_segura')
check('Utiliza try y except en el código', 'try:' in USER_CODE and 'except' in USER_CODE, 'Añade un bloque try / except.')
if callable(fn):
    check('Con (95, 100) devuelve 95.0', fn(95, 100) == 95.0, f'Actual: {fn(95, 100)!r}')
    check('Con (0, 0) devuelve 0.0 sin fallar', fn(0, 0) == 0.0, f'Actual: {fn(0, 0)!r}')
    check('Con (45, 50) devuelve 90.0', fn(45, 50) == 90.0, f'Actual: {fn(45, 50)!r}')
`,
    xpReward: 55,
  },
  {
    id: 'p4-03',
    moduleId: 'python-p4',
    code: 'P4.3',
    title: 'Historiador JSON y cálculo de OEE',
    durationMinutes: 6,
    summary: 'Usa el módulo estándar json y calcula el indicador rey de planta: OEE = Disponibilidad × Rendimiento × Calidad.',
    conceptParagraphs: [
      'Python trae "pilas incluidas": módulos listos para usar con la palabra import. Uno de los más usados en Industria 4.0 es import json, que convierte diccionarios de Python en texto estándar JSON para guardar en un Historiador o enviar a un MES/Cloud.',
      'El indicador estrella de eficiencia en cualquier fábrica es el OEE (Overall Equipment Effectiveness): se obtiene multiplicando Disponibilidad × Rendimiento × Calidad (expresados entre 0 y 1) y multiplicando por 100 para verlo en porcentaje.',
      'Por ejemplo: 0.90 × 0.85 × 0.98 = 0.7497 → 75.0 % de OEE.',
    ],
    keyRules: [
      'import json activa json.dumps(diccionario) para convertir datos a texto JSON.',
      'OEE (%) = round(disponibilidad * rendimiento * calidad * 100, 1).',
      'Un OEE del 85 % o superior se considera clase mundial en manufactura.',
    ],
    exampleTitle: 'Ejemplo comentado · Registro de turno en JSON',
    exampleCode: `import json\n\nregistro = {"linea": "L1", "piezas": 500, "ok": True}\ntexto_json = json.dumps(registro)\nprint(texto_json)`,
    plcConnection:
      'Los sistemas MES y los Historiadores (Semana 5 y 8) reciben continuamente resúmenes de turno en formato JSON o CSV generados desde scripts en el Edge o pasarelas IIoT.',
    twinMode: 'conveyor',
    quickQuiz: {
      prompt: 'Si una línea tiene Disponibilidad = 0.9, Rendimiento = 0.9 y Calidad = 1.0, ¿cuál es su OEE?',
      options: ['90.0 %', '81.0 %', '95.0 %', '100.0 %'],
      correctIndex: 1,
      explanation:
        'OEE = 0.9 × 0.9 × 1.0 × 100 = 81.0 %. Al multiplicarse los tres factores, cualquier pérdida en uno arrastra el resultado global.',
    },
    challengeTitle: 'Genera el paquete JSON de OEE del turno',
    challengeGoal: 'Calcula oee_pct a partir de disponibilidad, rendimiento y calidad, crea el diccionario reporte y serialízalo en reporte_json con json.dumps().',
    challengeSteps: [
      'Calcula oee_pct = round(disponibilidad * rendimiento * calidad * 100, 1).',
      'Crea reporte = {"linea": "L1", "oee_pct": oee_pct}.',
      'Convierte reporte a texto JSON con reporte_json = json.dumps(reporte) e imprímelo.',
    ],
    starterCode: `import json\n\ndisponibilidad = 0.92\nrendimiento = 0.88\ncalidad = 0.97\n\n# 1. Calcula oee_pct redondeado a 1 decimal\noee_pct = 0.0\n\n# 2. Crea el diccionario reporte y conviértelo con json.dumps()\nreporte = {}\nreporte_json = ""\n\nprint(reporte_json)\n`,
    hints: [
      'oee_pct = round(disponibilidad * rendimiento * calidad * 100, 1) (dará 78.5).',
      'reporte = {"linea": "L1", "oee_pct": oee_pct} y luego reporte_json = json.dumps(reporte).',
    ],
    solutionCode: `import json\n\ndisponibilidad = 0.92\nrendimiento = 0.88\ncalidad = 0.97\n\noee_pct = round(disponibilidad * rendimiento * calidad * 100, 1)\nreporte = {"linea": "L1", "oee_pct": oee_pct}\nreporte_json = json.dumps(reporte)\n\nprint(reporte_json)\n`,
    testCode: `
import json as _j
check('Calcula oee_pct = 78.5 %', abs(float(USER_NS.get('oee_pct', -1)) - 78.5) < 1e-6, f'Actual: {USER_NS.get("oee_pct")!r}')
rj = USER_NS.get('reporte_json', '')
parsed = None
try:
    parsed = _j.loads(rj) if isinstance(rj, str) and rj else None
except Exception:
    parsed = None
check('reporte_json es un JSON válido con "linea": "L1" y "oee_pct": 78.5', isinstance(parsed, dict) and parsed.get('linea') == 'L1' and abs(float(parsed.get('oee_pct', -1)) - 78.5) < 1e-6, f'JSON actual: {rj!r}')
`,
    xpReward: 55,
  },
  {
    id: 'p4-04',
    moduleId: 'python-p4',
    code: 'P4.4',
    title: 'Puente directo: Python ↔ Texto Estructurado (ST/SCL)',
    durationMinutes: 5,
    summary: 'Descubre lo fácil que es saltar de Python al lenguaje ST/SCL de Siemens TIA Portal, Schneider y Omron.',
    conceptParagraphs: [
      'Si ya entiendes variables, if/elif/else, for y funciones en Python, ¡ya sabes más del 80 % de la lógica de Texto Estructurado (ST / Siemens SCL de IEC 61131-3)!',
      'Las diferencias son solo de "vestimenta": en ST se asigna con := (en Python con =), las condiciones llevan THEN ... ELSIF ... END_IF (en Python dos puntos : y 4 espacios), y cada sentencia termina en punto y coma ;.',
      'Practicar traduciendo una lógica industrial de ST a Python te prepara directamente para la Zona 3 (fabricantes de PLC).',
    ],
    keyRules: [
      'ST: x := 10;   ↔   Python: x = 10',
      'ST: IF a > 5 THEN ... ELSIF a < 2 THEN ... ELSE ... END_IF;   ↔   Python: if / elif / else con :',
      'ST: AND / OR / NOT   ↔   Python: and / or / not (en minúsculas).',
    ],
    exampleTitle: 'Python (limpio y conciso)',
    exampleCode: `def control_bomba(nivel, marcha):\n    if marcha and nivel < 30:\n        return "ENCENDER"\n    elif nivel >= 90:\n        return "PARAR"\n    else:\n        return "MANTENER"`,
    plcCodeExample: {
      title: 'Exactamente la misma lógica en PLC (ST / Siemens SCL)',
      code: `IF marcha AND (nivel < 30) THEN\n    estado := 'ENCENDER';\nELSIF nivel >= 90 THEN\n    estado := 'PARAR';\nELSE\n    estado := 'MANTENER';\nEND_IF;`,
    },
    plcConnection:
      'Muchos ingenieros de automatización prototipan algoritmos complejos en Python (cálculos, máquinas de estados, recetas) y luego los portan línea por línea a Siemens SCL o Sysmac ST.',
    twinMode: 'tank',
    quickQuiz: {
      prompt: 'En Texto Estructurado (ST/SCL) de PLC, ¿cuál es el equivalente exacto del operador "=" de asignación de Python?',
      options: ['==', ':=', '->', '==='],
      correctIndex: 1,
      explanation:
        'En IEC 61131-3 ST/SCL se usa := para asignar valores y = para comparar igualdad (al revés que Python, que usa = para asignar y == para comparar).',
    },
    challengeTitle: 'Traduce un bloque ST de control térmico a Python',
    challengeGoal: 'Traduce la lógica del bloque ST: def control_horno(temp, habilitado) devuelve "APAGADO" si not habilitado, "ALARMA" si temp > 120, "CALENTAR" si temp < 80, y "ESTABLE" en el resto.',
    challengeSteps: [
      'Primero comprueba if not habilitado: return "APAGADO".',
      'Luego elif temp > 120: return "ALARMA".',
      'Luego elif temp < 80: return "CALENTAR", y else: return "ESTABLE".',
    ],
    starterCode: `# Traduce esta lógica ST/SCL a una función Python:\n# IF NOT habilitado THEN 'APAGADO'\n# ELSIF temp > 120 THEN 'ALARMA'\n# ELSIF temp < 80 THEN 'CALENTAR'\n# ELSE 'ESTABLE'\n\ndef control_horno(temp, habilitado):\n    return ""\n\ntemperatura = 95\nestado = control_horno(temperatura, True)\nprint("Estado horno:", estado)\n`,
    hints: [
      'Empieza por if not habilitado: seguido de return "APAGADO".',
      'Continúa con elif temp > 120: -> "ALARMA", elif temp < 80: -> "CALENTAR", else: -> "ESTABLE".',
    ],
    solutionCode: `def control_horno(temp, habilitado):\n    if not habilitado:\n        return "APAGADO"\n    elif temp > 120:\n        return "ALARMA"\n    elif temp < 80:\n        return "CALENTAR"\n    else:\n        return "ESTABLE"\n\ntemperatura = 95\nestado = control_horno(temperatura, True)\nprint("Estado horno:", estado)\n`,
    testCode: `
fn = USER_NS.get('control_horno')
check('Función control_horno definida', callable(fn), 'Define def control_horno(temp, habilitado):')
if callable(fn):
    check('Deshabilitado -> "APAGADO"', fn(150, False) == 'APAGADO', f'Actual: {fn(150, False)!r}')
    check('130 °C habilitado -> "ALARMA"', fn(130, True) == 'ALARMA', f'Actual: {fn(130, True)!r}')
    check('60 °C habilitado -> "CALENTAR"', fn(60, True) == 'CALENTAR', f'Actual: {fn(60, True)!r}')
    check('95 °C habilitado -> "ESTABLE"', fn(95, True) == 'ESTABLE', f'Actual: {fn(95, True)!r}')
`,
    xpReward: 60,
  },
];
