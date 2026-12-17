import type { PythonLesson } from '../../types/python';

export const MODULE_P3_LESSONS: PythonLesson[] = [
  {
    id: 'p3-01',
    moduleId: 'python-p3',
    code: 'P3.1',
    title: 'Listas [...]: agrupa tus sensores en orden',
    durationMinutes: 5,
    summary: 'Guarda múltiples valores en una sola variable con corchetes [], accede por índice desde 0 y usa len() / .append().',
    conceptParagraphs: [
      'Si tienes 10 sensores en una línea, crear 10 variables sueltas (s1, s2, s3...) se vuelve inmanejable. Una lista guarda varios elementos ordenados dentro de corchetes [ ], separados por comas.',
      'Regla fundamental de casi toda la programación: las posiciones (índices) empiezan a contar en 0, NO en 1. Así, el primer sensor es sensores[0] y el segundo es sensores[1].',
      'Dos herramientas que usarás a diario: len(lista) te dice cuántos elementos tiene, y lista.append(nuevo) añade un elemento al final.',
    ],
    keyRules: [
      'Crear lista: sensores = ["S1", "S2", "S3"].',
      'Primer elemento: sensores[0] (siempre se empieza en 0).',
      'len(sensores) devuelve el número de elementos; sensores.append("S4") añade al final.',
    ],
    exampleTitle: 'Ejemplo comentado · Registro de lecturas de presión',
    exampleCode: `presiones = [5.8, 6.0, 6.1]\npresiones.append(5.9)\nprint("Primera lectura:", presiones[0])\nprint("Total medidas:", len(presiones))`,
    plcConnection:
      'Las listas equivalen a los Arrays en PLC/SCL. Cuando lees un bloque de 10 registros Modbus consecutivos con pymodbus, Python te los entrega precisamente dentro de una lista.',
    quickQuiz: {
      prompt: 'En la lista motores = ["M1", "M2", "M3"], ¿qué devuelve motores[1]?',
      options: ['"M1"', '"M2" (porque el índice 0 es "M1")', '"M3"', 'Error IndexError'],
      correctIndex: 1,
      explanation:
        'En Python los índices empiezan en 0: motores[0] es "M1", motores[1] es "M2" y motores[2] es "M3".',
    },
    challengeTitle: 'Amplía tu inventario de sensores',
    challengeGoal: 'A partir de sensores = ["S1", "S2", "S3"], añade "S4" con .append(), guarda el primer sensor en primero y el total en cantidad.',
    challengeSteps: [
      'Usa sensores.append("S4") para añadir el cuarto sensor.',
      'Guarda el primer elemento en primero = sensores[0].',
      'Guarda cuántos elementos hay en cantidad = len(sensores).',
    ],
    starterCode: `sensores = ["S1", "S2", "S3"]\n\n# 1. Añade "S4" al final con .append()\n\n# 2. Guarda el primer sensor y la cantidad total\nprimero = ""\ncantidad = 0\n\nprint(sensores, primero, cantidad)\n`,
    hints: [
      'Para añadir escribe: sensores.append("S4")',
      'Luego asigna primero = sensores[0] y cantidad = len(sensores).',
    ],
    solutionCode: `sensores = ["S1", "S2", "S3"]\n\nsensores.append("S4")\nprimero = sensores[0]\ncantidad = len(sensores)\n\nprint(sensores, primero, cantidad)\n`,
    testCode: `
check('La lista sensores ahora contiene ["S1", "S2", "S3", "S4"]', USER_NS.get('sensores') == ['S1', 'S2', 'S3', 'S4'], f'Actual: {USER_NS.get("sensores")!r}')
check('primero vale "S1"', USER_NS.get('primero') == 'S1', f'Actual: {USER_NS.get("primero")!r}')
check('cantidad vale 4', USER_NS.get('cantidad') == 4, f'Actual: {USER_NS.get("cantidad")!r}')
`,
    xpReward: 45,
  },
  {
    id: 'p3-02',
    moduleId: 'python-p3',
    code: 'P3.2',
    title: 'Bucle for: analiza cientos de medidas sin repetir código',
    durationMinutes: 5,
    summary: 'Recorre automáticamente cada valor de una lista con for y cuenta cuántas lecturas superan un umbral.',
    conceptParagraphs: [
      'Imagina que tienes una lista con 500 temperaturas de un horno y quieres saber cuántas pasaron de 80 °C. Hacer 500 if a mano sería una locura: para eso existe el bucle for.',
      'Cuando escribes for temp in temperaturas:, Python va sacando cada número de la lista uno por uno, lo mete en la variable temporal temp y ejecuta las líneas sangradas con 4 espacios.',
      'Un patrón que verás en todos los cursos de Python es el contador: empiezas con alertas = 0 antes del bucle y, cada vez que se cumple tu condición dentro del for, haces alertas = alertas + 1 (o alertas += 1).',
    ],
    keyRules: [
      'for elemento in lista: recorre la lista completa de principio a fin automáticamente.',
      'El cuerpo del for va sangrado 4 espacios (y un if dentro del for lleva 8 espacios).',
      'contador += 1 es la forma corta de escribir contador = contador + 1.',
    ],
    exampleTitle: 'Ejemplo comentado · Contar piezas buenas en un lote',
    exampleCode: `pesos = [500, 498, 502, 470, 501]\nbuenas = 0\nfor peso in pesos:\n    if peso >= 495:\n        buenas += 1\nprint("Piezas OK:", buenas)  # 4`,
    plcConnection:
      'Este patrón (for + if + contador) es la base del cálculo de calidad y OEE en SCADA/MES, análisis de históricos y filtrado de alarmas de planta.',
    quickQuiz: {
      prompt: 'Si quieres sumar 1 a la variable contador en cada vuelta del bucle, ¿qué línea es correcta?',
      options: [
        'contador == contador + 1',
        'contador += 1',
        'contador + 1',
        '1 = contador + 1',
      ],
      correctIndex: 1,
      explanation:
        'contador += 1 (equivalente a contador = contador + 1) actualiza la variable guardando el nuevo total.',
    },
    challengeTitle: 'Detector de picos de temperatura',
    challengeGoal: 'Recorre la lista temperaturas con un bucle for y cuenta en la variable alertas cuántas lecturas son mayores que 80.',
    challengeSteps: [
      'Mantén alertas = 0 antes del bucle.',
      'Recorre cada dato con for t in temperaturas:.',
      'Si t > 80 (con 4 espacios), incrementa alertas += 1 (con 8 espacios).',
    ],
    starterCode: `temperaturas = [45, 82, 60, 91, 55, 88]\nalertas = 0\n\n# Recorre temperaturas con for y cuenta cuántas son > 80\nfor t in temperaturas:\n    pass  # Sustituye esta línea por tu if\n\nprint("Alertas detectadas:", alertas)\n`,
    hints: [
      'Borra pass y escribe con 4 espacios: if t > 80:',
      'Debajo del if, con 8 espacios, escribe: alertas += 1',
    ],
    solutionCode: `temperaturas = [45, 82, 60, 91, 55, 88]\nalertas = 0\n\nfor t in temperaturas:\n    if t > 80:\n        alertas += 1\n\nprint("Alertas detectadas:", alertas)\n`,
    testCode: `
check('Con [45, 82, 60, 91, 55, 88] cuenta 3 alertas', USER_NS.get('alertas') == 3, f'Actual: {USER_NS.get("alertas")!r}')
s2, _ = run_with_vars({'temperaturas': [90, 95, 40, 80, 100]})
check('Funciona dinámicamente con otra lista ([90,95,40,80,100] -> 3)', s2.get('alertas') == 3, f'Con lista de prueba dio: {s2.get("alertas")!r}')
check('Utiliza un bucle for', 'for ' in USER_CODE, 'Usa un bucle for para recorrer la lista.')
`,
    xpReward: 50,
  },
  {
    id: 'p3-03',
    moduleId: 'python-p3',
    code: 'P3.3',
    title: 'Bucle while y la lección del Watchdog',
    durationMinutes: 5,
    summary: 'Repite una acción mientras una condición siga siendo cierta — y aprende a evitar bucles infinitos.',
    conceptParagraphs: [
      'Mientras que for recorre una lista conocida, while ("mientras...") repite un bloque una y otra vez mientras su condición sea True.',
      'Por ejemplo: "mientras el tanque tenga menos de 100 litros, sigue bombeando 25 litros cada ciclo".',
      '⚠️ Peligro clásico de principiante (y de PLC): si dentro del while olvidas modificar la variable de la condición, el bucle nunca termina (bucle infinito). En nuestro editor hemos instalado un Watchdog de 5 segundos igual que en un PLC real para proteger tu navegador.',
    ],
    keyRules: [
      'while condicion: repite el bloque sangrado mientras condicion sea True.',
      'Asegúrate SIEMPRE de acercar la variable hacia la salida en cada vuelta (ej. nivel += 25).',
      'Si un while se cuelga por error, nuestro Watchdog (o el botón Detener) reinicia Python al instante.',
    ],
    exampleTitle: 'Ejemplo comentado · Cuenta atrás de seguridad',
    exampleCode: `segundos = 3\nwhile segundos > 0:\n    print("Arranque en:", segundos)\n    segundos -= 1\nprint("EN MARCHA")`,
    plcConnection:
      'En Semana 4 vimos por qué no se programan bucles while infinitos en un PLC (hacen saltar fallo de Watchdog). En scripts externos de Python, en cambio, un while controlado es perfecto para esperar a que un tanque llegue a nivel o reintentar una conexión Modbus 3 veces.',
    twinMode: 'tank',
    quickQuiz: {
      prompt: '¿Por qué es peligroso olvidar actualizar la variable que controla un bucle while?',
      options: [
        'Porque el bucle nunca se ejecuta ni una sola vez',
        'Porque crea un bucle infinito que bloquea la ejecución hasta que salta un timeout/Watchdog',
        'Porque borra todas las listas de la memoria',
        'Porque convierte int en str automáticamente',
      ],
      correctIndex: 1,
      explanation:
        'Si la condición nunca pasa a False, el bucle repite infinitamente la misma instrucción.',
    },
    challengeTitle: 'Simula el llenado de un depósito por pulsos',
    challengeGoal: 'Empieza en nivel = 0 y ciclos = 0. Mientras nivel < 100, suma 25 a nivel y suma 1 a ciclos.',
    challengeSteps: [
      'Escribe while nivel < 100:.',
      'Dentro (con 4 espacios), suma nivel += 25 y ciclos += 1.',
      'Al terminar el bucle, nivel debe valer 100 y ciclos debe valer 4.',
    ],
    starterCode: `nivel = 0\nciclos = 0\n\n# Mientras nivel < 100, suma 25 a nivel y 1 a ciclos\nwhile nivel < 100:\n    nivel += 25\n    # Actualiza ciclos aquí\n\nprint(f"Tanque al {nivel}% en {ciclos} ciclos")\n`,
    hints: [
      'Debajo de nivel += 25 (con los mismos 4 espacios) añade: ciclos += 1',
      '4 ciclos de 25 litros completan exactamente 100 %.',
    ],
    solutionCode: `nivel = 0\nciclos = 0\n\nwhile nivel < 100:\n    nivel += 25\n    ciclos += 1\n\nprint(f"Tanque al {nivel}% en {ciclos} ciclos")\n`,
    testCode: `
check('Al finalizar, nivel vale 100', USER_NS.get('nivel') == 100, f'Actual: {USER_NS.get("nivel")!r}')
check('Se necesitaron exactamente 4 ciclos', USER_NS.get('ciclos') == 4, f'Actual: {USER_NS.get("ciclos")!r}')
check('Utiliza un bucle while', 'while ' in USER_CODE, 'Usa while nivel < 100:.')
`,
    xpReward: 50,
  },
  {
    id: 'p3-04',
    moduleId: 'python-p3',
    code: 'P3.4',
    title: 'Diccionarios {clave: valor}: tu tabla de tags',
    durationMinutes: 5,
    summary: 'Organiza todos los datos de un equipo por nombre usando diccionarios — la base de JSON, MQTT y OPC UA.',
    conceptParagraphs: [
      'En una lista buscas por número de posición (datos[0]), pero recordar qué significa la posición 3 de un motor es fácil de olvidar. Un diccionario guarda pares de clave y valor entre llaves { }.',
      'Ejemplo: motor = {"nombre": "M1", "rpm": 1450, "fallo": False}. Para leer o modificar un dato usas su nombre entre corchetes: motor["rpm"] = 1800.',
      'Si asignas una clave que todavía no existía —como motor["temperatura"] = 42.5—, Python la añade automáticamente al diccionario.',
    ],
    keyRules: [
      'Diccionario: {"clave": valor, "otra_clave": valor2}.',
      'Leer un campo: motor["rpm"]. Modificar o añadir: motor["rpm"] = 1800.',
      'Es casi idéntico al formato JSON que viaja por MQTT, APIs REST y la nube IIoT.',
    ],
    exampleTitle: 'Ejemplo comentado · Estado de un PLC en diccionario',
    exampleCode: `plc = {"modelo": "S7-1200", "run": True, "scan_ms": 4.2}\nplc["scan_ms"] = 3.8\nplc["ip"] = "192.168.0.10"\nprint(plc["modelo"], "->", plc["ip"])`,
    plcConnection:
      'En Semana 9 vimos MQTT y APIs en Industria 4.0: cada mensaje JSON que envía una máquina a la nube se convierte directamente en un diccionario de Python al leerlo.',
    quickQuiz: {
      prompt: 'Dado equipo = {"id": "CINTA_1", "activo": True}, ¿cómo cambias "activo" a False?',
      options: [
        'equipo.activo = False',
        'equipo["activo"] = False',
        'equipo[1] = False',
        'activo = False',
      ],
      correctIndex: 1,
      explanation:
        'En un diccionario de Python se accede y modifica siempre usando la clave exacta entre corchetes: equipo["activo"] = False.',
    },
    challengeTitle: 'Construye y actualiza la tabla de tags de un motor',
    challengeGoal: 'Crea el diccionario tag_motor con "nombre": "M1", "rpm": 1500 y "fallo": False; después actualiza "rpm" a 1800 y añade "temperatura": 42.5.',
    challengeSteps: [
      'Comprueba los valores iniciales de tag_motor.',
      'Cambia tag_motor["rpm"] a 1800.',
      'Añade una nueva clave tag_motor["temperatura"] = 42.5.',
    ],
    starterCode: `tag_motor = {\n    "nombre": "M1",\n    "rpm": 1500,\n    "fallo": False,\n}\n\n# 1. Actualiza "rpm" a 1800\n\n# 2. Añade la clave "temperatura" con valor 42.5\n\nprint(tag_motor)\n`,
    hints: [
      'Para modificar rpm escribe: tag_motor["rpm"] = 1800',
      'Para añadir temperatura escribe: tag_motor["temperatura"] = 42.5',
    ],
    solutionCode: `tag_motor = {\n    "nombre": "M1",\n    "rpm": 1500,\n    "fallo": False,\n}\n\ntag_motor["rpm"] = 1800\ntag_motor["temperatura"] = 42.5\n\nprint(tag_motor)\n`,
    testCode: `
tm = USER_NS.get('tag_motor')
check('tag_motor es un diccionario', isinstance(tm, dict), 'Asegúrate de mantener tag_motor = {...}.')
check('"nombre" es "M1" y "fallo" es False', isinstance(tm, dict) and tm.get('nombre') == 'M1' and tm.get('fallo') is False, f'Actual: {tm!r}')
check('"rpm" se actualizó a 1800', isinstance(tm, dict) and tm.get('rpm') == 1800, f'rpm actual: {tm.get("rpm") if isinstance(tm, dict) else None!r}')
check('Se añadió "temperatura": 42.5', isinstance(tm, dict) and tm.get('temperatura') == 42.5, f'temperatura actual: {tm.get("temperatura") if isinstance(tm, dict) else None!r}')
`,
    xpReward: 55,
  },
];
