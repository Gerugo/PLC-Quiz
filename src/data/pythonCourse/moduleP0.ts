import type { PythonLesson } from '../../types/python';

export const MODULE_P0_LESSONS: PythonLesson[] = [
  {
    id: 'p0-01',
    moduleId: 'python-p0',
    code: 'P0.1',
    title: 'Tu primera orden en Python: print()',
    durationMinutes: 3,
    summary: 'Aprende cómo lee Python las instrucciones y cómo mostrar mensajes en la consola sin saber nada previo.',
    conceptParagraphs: [
      'Un programa de Python es simplemente una lista de instrucciones escritas en texto plano que el ordenador lee de arriba hacia abajo, exactamente una línea detrás de otra.',
      'La instrucción más básica se llama print(). Sirve para escribir un mensaje en la pantalla (consola), igual que cuando un panel HMI o un registro de diagnóstico nos confirma que un equipo ha arrancado.',
      'Regla de oro para textos: siempre que quieras escribir palabras o letras, debes rodearlas con comillas dobles ("...") o simples (\'...\'). Si olvidas las comillas, Python pensará que estás nombrando una variable y dará error.',
    ],
    keyRules: [
      'print("texto") muestra el texto exacto que pongas entre comillas.',
      'Python distingue MAYÚSCULAS y minúsculas: print se escribe siempre en minúsculas.',
      'Los paréntesis () y las comillas "" siempre se abren y se cierran por parejas.',
    ],
    exampleTitle: 'Ejemplo comentado · Aviso de arranque',
    exampleCode: `print("Sistema iniciado")\nprint("Presion aire: OK")`,
    plcConnection:
      'En taller y laboratorio usamos print() constantemente para depurar scripts que leen PLCs o robots: antes de mover un actuador real, imprimimos en consola qué valor está llegando.',
    quickQuiz: {
      prompt: 'Si quieres mostrar el mensaje MOTOR LISTO en consola sin errores, ¿cuál es la línea correcta?',
      options: [
        'print("MOTOR LISTO")',
        'PRINT("MOTOR LISTO")',
        'print(MOTOR LISTO)',
        'print "MOTOR LISTO"',
      ],
      correctIndex: 0,
      explanation:
        'En Python 3, print va en minúsculas, lleva paréntesis obligatorios y cualquier texto debe ir entre comillas.',
    },
    challengeTitle: 'Enciende tu primera consola industrial',
    challengeGoal: 'Haz que Python muestre exactamente el mensaje PLC LISTO en la consola.',
    challengeSteps: [
      'Escribe la instrucción print(...) en el editor de la derecha.',
      'Pon exactamente "PLC LISTO" (en mayúsculas y entre comillas) dentro de los paréntesis.',
      'Pulsa "Ejecutar y comprobar" (o Ctrl + Enter).',
    ],
    starterCode: `# Escribe tu primera orden debajo de esta línea\nprint("")\n`,
    hints: [
      'Solo tienes que escribir PLC LISTO dentro de las comillas que ya aparecen en print("").',
      'Comprueba que pone exactamente: print("PLC LISTO") sin espacios sobrantes ni tildes.',
    ],
    solutionCode: `# Escribe tu primera orden debajo de esta línea\nprint("PLC LISTO")\n`,
    testCode: `
lines = [l.strip() for l in USER_STDOUT.strip().splitlines() if l.strip()]
check('Se mostró texto en consola con print()', len(lines) > 0, 'Tu programa no imprimió nada todavía.')
check('El mensaje exacto es "PLC LISTO"', 'PLC LISTO' in lines, f'Se obtuvo: {lines[0] if lines else "(vacío)"}')
`,
    xpReward: 35,
  },
  {
    id: 'p0-02',
    moduleId: 'python-p0',
    code: 'P0.2',
    title: 'Comentarios (#) y pasos en secuencia',
    durationMinutes: 3,
    summary: 'Aprende a documentar tu código con # y a ejecutar varias órdenes en orden estricto.',
    conceptParagraphs: [
      'En automatización es vital dejar notas claras para que otro técnico (o tú mismo dentro de 6 meses) entienda qué hace cada bloque. En Python, cualquier texto que empiece por el símbolo almohadilla # es un comentario: Python lo ignora por completo.',
      'Además, Python ejecuta las líneas en orden secuencial: primero la línea 1, luego la 2, luego la 3... exactamente como los pasos de una secuencia de arranque de máquina.',
    ],
    keyRules: [
      'Todo lo que va detrás de # en una línea es una nota para humanos.',
      'Puedes poner tantos print() como quieras, uno en cada línea.',
      'El orden de las líneas importa: cambia el orden en que ocurren las acciones.',
    ],
    exampleTitle: 'Ejemplo comentado · Secuencia de arranque',
    exampleCode: `# Secuencia básica de puesta en marcha\nprint("1. Comprobar seta de emergencia")\nprint("2. Activar fuente 24V")\nprint("3. Arrancar cinta")`,
    plcConnection:
      'Igual que comentar los segmentos en Ladder (KOP) o las etapas de un GRAFCET/SFC, comentar con # en Python ahorra horas de diagnóstico cuando hay una parada de línea.',
    quickQuiz: {
      prompt: '¿Qué mostrará Python en consola al ejecutar este bloque?',
      codeSnippet: `# print("PARADA")\nprint("MARCHA")`,
      options: [
        'Primero PARADA y luego MARCHA',
        'Solo MARCHA, porque la primera línea es un comentario (#)',
        'Dará error de sintaxis por llevar #',
        'No imprimirá absolutamente nada',
      ],
      correctIndex: 1,
      explanation:
        'Al empezar por #, la primera línea queda comentada y Python la salta por completo, ejecutando únicamente print("MARCHA").',
    },
    challengeTitle: 'Secuencia de arranque de dos equipos',
    challengeGoal: 'Documenta el script con un comentario # y muestra primero MOTOR ON y en la siguiente línea BOMBA ON.',
    challengeSteps: [
      'Mantén o escribe al menos un comentario con # explicando la secuencia.',
      'Imprime primero "MOTOR ON".',
      'En la línea siguiente imprime "BOMBA ON".',
    ],
    starterCode: `# Secuencia de arranque de linea\nprint("MOTOR ON")\n# Añade aquí la orden para BOMBA ON\n`,
    hints: [
      'Debajo del segundo comentario escribe una nueva línea con print("BOMBA ON").',
      'Asegúrate de que MOTOR ON aparece antes que BOMBA ON.',
    ],
    solutionCode: `# Secuencia de arranque de linea\nprint("MOTOR ON")\nprint("BOMBA ON")\n`,
    testCode: `
has_comment = any(l.strip().startswith('#') for l in USER_CODE.splitlines())
lines = [l.strip() for l in USER_STDOUT.strip().splitlines() if l.strip()]
check('Incluye al menos un comentario con #', has_comment, 'Añade una línea que empiece por #.')
check('Primera línea impresa: MOTOR ON', len(lines) >= 1 and lines[0] == 'MOTOR ON', f'Primera línea actual: {lines[0] if lines else "(vacía)"}')
check('Segunda línea impresa: BOMBA ON', len(lines) >= 2 and lines[1] == 'BOMBA ON', f'Segunda línea actual: {lines[1] if len(lines) >= 2 else "(falta)"}')
`,
    xpReward: 35,
  },
  {
    id: 'p0-03',
    moduleId: 'python-p0',
    code: 'P0.3',
    title: 'Variables: tus "Tags" en memoria',
    durationMinutes: 4,
    summary: 'Guarda datos con nombre en memoria usando = para reutilizarlos igual que las variables (tags) de un PLC.',
    conceptParagraphs: [
      'Imagina una variable como una caja con una etiqueta pegada fuera. Dentro guardas un dato (por ejemplo el número 120 o el texto "Envasado") y la etiqueta te sirve para usarlo cuando quieras.',
      'Para crear una variable escribes su nombre, el signo igual (=) y el valor: velocidad = 120. En Python, el signo = significa "guarda esto dentro de esta caja".',
      'Normas para poner nombres sin errores: usa minúsculas y guion bajo en lugar de espacios (temperatura_horno, nunca temperatura horno), y nunca empieces un nombre por un número.',
    ],
    keyRules: [
      'nombre_variable = valor crea o actualiza el dato guardado.',
      'Para mostrar el valor de una variable NO le pongas comillas: print(velocidad) imprime 120, mientras que print("velocidad") imprimiría la palabra literal.',
      'Usa nombres claros con guion_bajo: sensor_nivel, presion_bar, linea_1.',
    ],
    exampleTitle: 'Ejemplo comentado · Guardando tags de una cinta',
    exampleCode: `maquina = "Cinta_01"\nrpm = 1450\nprint(maquina)\nprint(rpm)`,
    plcConnection:
      'Una variable en Python es exactamente el equivalente a un Tag en SCADA/HMI o una marca en la tabla de variables de un PLC. Si cambias rpm = 1500 en un solo sitio, todo tu script usa el nuevo dato.',
    quickQuiz: {
      prompt: 'Si tienes presion = 6 y ejecutas print("presion"), ¿qué sale en pantalla?',
      options: [
        '6',
        'La palabra literal presion (porque pusiste comillas)',
        'presion = 6',
        'Error de sintaxis',
      ],
      correctIndex: 1,
      explanation:
        'Las comillas convierten cualquier cosa en texto literal. Para imprimir el contenido de la variable debes escribir print(presion) sin comillas.',
    },
    challengeTitle: 'Crea tus dos primeros tags de línea',
    challengeGoal: 'Crea la variable linea con el texto "Envasado" y la variable velocidad con el número 120, y muéstralas con print().',
    challengeSteps: [
      'Crea linea = "Envasado" (texto entre comillas).',
      'Crea velocidad = 120 (número sin comillas).',
      'Imprime ambas variables usando print(linea) y print(velocidad).',
    ],
    starterCode: `# Declara tus dos variables aquí\nlinea = ""\nvelocidad = 0\n\n# Muéstralas en consola\nprint(linea)\nprint(velocidad)\n`,
    hints: [
      'Sustituye "" por "Envasado" y el 0 por 120.',
      'Los números como 120 van SIN comillas: velocidad = 120.',
    ],
    solutionCode: `# Declara tus dos variables aquí\nlinea = "Envasado"\nvelocidad = 120\n\n# Muéstralas en consola\nprint(linea)\nprint(velocidad)\n`,
    testCode: `
check('Variable linea vale "Envasado"', USER_NS.get('linea') == 'Envasado', f'Valor actual: {USER_NS.get("linea")!r}')
check('Variable velocidad vale el número 120', USER_NS.get('velocidad') == 120 and type(USER_NS.get('velocidad')) is int, f'Valor actual: {USER_NS.get("velocidad")!r}')
out_lines = [l.strip() for l in USER_STDOUT.strip().splitlines() if l.strip()]
check('Se imprimen ambos valores en consola', 'Envasado' in out_lines and '120' in out_lines, 'Asegúrate de llamar a print(linea) y print(velocidad).')
`,
    xpReward: 35,
  },
  {
    id: 'p0-04',
    moduleId: 'python-p0',
    code: 'P0.4',
    title: 'Los 4 tipos de datos y su equivalente en PLC',
    durationMinutes: 4,
    summary: 'Domina str, int, float y bool y conéctalos directamente con BOOL, INT, REAL y STRING del PLC.',
    conceptParagraphs: [
      'No todos los datos son iguales: un texto no se suma como un número, y una señal digital encendido/apagado solo tiene dos estados. Python adivina automáticamente el tipo de dato que guardas.',
      'Los 4 tipos fundamentales que usarás el 95 % del tiempo son: str (texto entre comillas, como "PT100"), int (número entero sin decimales, como 4), float (número con punto decimal, como 24.5 — ¡ojo, punto, no coma!) y bool (verdadero o falso: True o False, siempre con la primera letra en mayúscula).',
      'Si alguna vez dudas qué tipo tiene una variable, la función type(variable) te lo chiva al instante.',
    ],
    keyRules: [
      'bool: True o False (primera letra en mayúscula, sin comillas) ↔ BOOL en PLC.',
      'int: números enteros sin decimales (0, 24, -5) ↔ INT / WORD / DINT en PLC.',
      'float: números decimales con PUNTO (4.5, 24.0) ↔ REAL en PLC.',
      'str: cadenas de texto entre comillas ("AUTO") ↔ STRING en HMI/PLC.',
    ],
    exampleTitle: 'Ejemplo comentado · Ficha de un sensor en memoria',
    exampleCode: `modelo = "Inductivo_M12"   # str (texto)\npuerto = 3                 # int (entero)\ntension = 24.2             # float (decimal con punto)\ndetectando = True          # bool (True / False)\nprint(type(tension))`,
    plcConnection:
      'Acabas de reconocer exactamente la misma escala de tipos vista en Semana 4: BOOL = bool, INT/WORD = int, REAL = float y STRING = str. Cuando leas registros por Modbus u OPC UA, saber qué tipo esperas evita fallos silenciosos.',
    quickQuiz: {
      prompt: '¿Cuál de estas variables es un booleano (bool) válido en Python?',
      options: [
        'marcha = "True"',
        'marcha = true',
        'marcha = True',
        'marcha = 24.0',
      ],
      correctIndex: 2,
      explanation:
        'True y False en Python siempre llevan mayúscula inicial y van SIN comillas. Con comillas ("True") sería un texto (str), y en minúscula (true) da NameError.',
    },
    challengeTitle: 'Declara la ficha completa de un sensor',
    challengeGoal: 'Crea 4 variables con los 4 tipos básicos: nombre ("PT100"), canal (2), voltaje (5.5) y activo (True).',
    challengeSteps: [
      'nombre = "PT100" (tipo str).',
      'canal = 2 (tipo int).',
      'voltaje = 5.5 (tipo float, recuerda usar punto decimal).',
      'activo = True (tipo bool, con T mayúscula y sin comillas).',
    ],
    starterCode: `# Completa los 4 tipos de datos del sensor\nnombre = ""\ncanal = 0\nvoltaje = 0.0\nactivo = False\n\nprint(nombre, canal, voltaje, activo)\n`,
    hints: [
      'En Python los decimales se escriben con punto: voltaje = 5.5 (nunca 5,5).',
      'Para activo escribe exactamente: activo = True (sin comillas).',
    ],
    solutionCode: `# Completa los 4 tipos de datos del sensor\nnombre = "PT100"\ncanal = 2\nvoltaje = 5.5\nactivo = True\n\nprint(nombre, canal, voltaje, activo)\n`,
    testCode: `
check('nombre es str con valor "PT100"', type(USER_NS.get('nombre')) is str and USER_NS.get('nombre') == 'PT100', f'Actual: {USER_NS.get("nombre")!r}')
check('canal es int con valor 2', type(USER_NS.get('canal')) is int and USER_NS.get('canal') == 2, f'Actual: {USER_NS.get("canal")!r}')
check('voltaje es float con valor 5.5', type(USER_NS.get('voltaje')) is float and USER_NS.get('voltaje') == 5.5, f'Actual: {USER_NS.get("voltaje")!r}')
check('activo es bool con valor True', type(USER_NS.get('activo')) is bool and USER_NS.get('activo') is True, f'Actual: {USER_NS.get("activo")!r}')
`,
    xpReward: 40,
  },
];
