import type { PythonLesson } from '../../types/python';

export const MODULE_P1_LESSONS: PythonLesson[] = [
  {
    id: 'p1-01',
    moduleId: 'python-p1',
    code: 'P1.1',
    title: 'Operaciones matemáticas con variables',
    durationMinutes: 4,
    summary: 'Usa Python como calculadora de taller con +, -, *, / y paréntesis para calcular magnitudes eléctricas.',
    conceptParagraphs: [
      'Una vez que tienes números guardados en variables, puedes operar con ellos igual que en una calculadora: sumar (+), restar (-), multiplicar (*) y dividir (/).',
      'Los paréntesis () mandan siempre: si quieres que una suma o resta se haga antes de multiplicar o dividir, rodéala con paréntesis para que no haya dudas.',
      'Detalle útil: la división normal (/) en Python siempre devuelve un decimal (float), por ejemplo 10 / 2 da 5.0.',
    ],
    keyRules: [
      'Multiplicar es asterisco (*) y dividir es barra inclinada (/).',
      'Usa paréntesis () para controlar el orden de las operaciones: (a - b) / c.',
      'Guarda el resultado en una variable nueva con nombre claro: potencia = voltaje * corriente.',
    ],
    exampleTitle: 'Ejemplo comentado · Conteo de piezas por hora',
    exampleCode: `piezas_por_minuto = 15\nminutos = 60\ntotal_hora = piezas_por_minuto * minutos\nprint(total_hora)  # Muestra 900`,
    plcConnection:
      'En scripts de diagnóstico energético o supervisión calculamos potencia (P = V · I), rendimientos, ciclos por minuto y costes en tiempo real a partir de datos crudos del cuadro eléctrico.',
    quickQuiz: {
      prompt: '¿Qué valor guarda resultado en la expresión resultado = (10 + 2) * 3?',
      options: ['16', '36', '32', '15'],
      correctIndex: 1,
      explanation:
        'Primero se resuelve el paréntesis (10 + 2 = 12) y luego se multiplica por 3, obteniendo 36. Sin paréntesis habría hecho 10 + (2 * 3) = 16.',
    },
    challengeTitle: 'Calcula la potencia de una fuente 24 V DC',
    challengeGoal: 'A partir de voltaje = 24 y corriente = 2.5, calcula potencia multiplicando ambos valores y muéstrala con print().',
    challengeSteps: [
      'Mantén voltaje = 24 y corriente = 2.5.',
      'Crea la variable potencia usando voltaje * corriente (no escribas el 60 a mano).',
      'Imprime potencia en consola.',
    ],
    starterCode: `voltaje = 24\ncorriente = 2.5\n\n# Calcula potencia = voltaje * corriente\npotencia = 0\n\nprint(potencia)\n`,
    hints: [
      'Reemplaza potencia = 0 por potencia = voltaje * corriente.',
      'Comprueba que el resultado impreso es 60.0.',
    ],
    solutionCode: `voltaje = 24\ncorriente = 2.5\n\n# Calcula potencia = voltaje * corriente\npotencia = voltaje * corriente\n\nprint(potencia)\n`,
    testCode: `
check('La variable potencia existe y vale 60.0 para 24 V y 2.5 A', abs(float(USER_NS.get('potencia', -1)) - 60.0) < 1e-6, f'Valor actual: {USER_NS.get("potencia")!r}')
sim_ns, _ = run_with_vars({'voltaje': 12, 'corriente': 3.0})
check('La fórmula funciona si cambian voltaje y corriente (12 V · 3 A = 36 W)', abs(float(sim_ns.get('potencia', -1)) - 36.0) < 1e-6, 'Usa las variables voltaje * corriente en lugar de escribir 60 a mano.')
check('Se imprime el resultado en consola', '60' in USER_STDOUT, 'Añade print(potencia).')
`,
    xpReward: 40,
  },
  {
    id: 'p1-02',
    moduleId: 'python-p1',
    code: 'P1.2',
    title: 'Mensajes HMI claros con f-strings',
    durationMinutes: 4,
    summary: 'Combina texto y variables de forma limpia poniendo una f delante de las comillas y llaves {}.',
    conceptParagraphs: [
      'Cuando quieres mostrar un mensaje útil para un operario —como "PT100: 68.5 C"— necesitas mezclar texto fijo con el valor cambiante de una variable.',
      'La forma más limpia y moderna en Python son las f-strings (cadenas formateadas): basta con escribir la letra f justo antes de la primera comilla y poner el nombre de cada variable entre llaves { }.',
      'Python sustituirá automáticamente lo que haya dentro de { } por el valor real de esa variable, sin importar si es texto, entero o decimal.',
    ],
    keyRules: [
      'Sintaxis: f"Texto {variable}" — sin espacio entre la f y las comillas.',
      'Todo lo que va entre {llaves} se sustituye por el valor real de la variable.',
      'Mucho más limpio que concatenar con + y evita el típico TypeError entre texto y número.',
    ],
    exampleTitle: 'Ejemplo comentado · Etiqueta para registro de planta',
    exampleCode: `linea = "L2"\npiezas = 480\naviso = f"Linea {linea} -> {piezas} piezas fabricadas"\nprint(aviso)`,
    plcConnection:
      'Así se construyen los mensajes de alertas en SCADA, correos automáticos de avería, topics MQTT (f"planta/{linea}/temperatura") y líneas de log en planta.',
    quickQuiz: {
      prompt: 'Con motor = "M1" y rpm = 1500, ¿qué guarda texto = f"{motor} a {rpm} rpm"?',
      options: [
        '"motor a rpm rpm"',
        '"M1 a 1500 rpm"',
        '"{M1} a {1500} rpm"',
        'Da TypeError porque rpm es un número',
      ],
      correctIndex: 1,
      explanation:
        'La f delante de las comillas sustituye {motor} por M1 y {rpm} por 1500 automáticamente, sin llaves en el texto final.',
    },
    challengeTitle: 'Formatea la lectura de una sonda PT100',
    challengeGoal: 'Usando sensor = "PT100" y temp = 68.5, construye mensaje con una f-string para que valga exactamente "PT100: 68.5 C" e imprímelo.',
    challengeSteps: [
      'Usa una f-string con {sensor} y {temp}: f"{sensor}: {temp} C".',
      'Guarda el resultado en la variable mensaje.',
      'Muestra mensaje con print(mensaje).',
    ],
    starterCode: `sensor = "PT100"\ntemp = 68.5\n\n# Construye el texto usando f"..."\nmensaje = ""\n\nprint(mensaje)\n`,
    hints: [
      'Pon una f pegada delante de las comillas: mensaje = f"{sensor}: {temp} C"',
      'Fíjate en los dos puntos y espacios exactos: PT100: 68.5 C.',
    ],
    solutionCode: `sensor = "PT100"\ntemp = 68.5\n\n# Construye el texto usando f"..."\nmensaje = f"{sensor}: {temp} C"\n\nprint(mensaje)\n`,
    testCode: `
check('mensaje vale exactamente "PT100: 68.5 C"', USER_NS.get('mensaje') == 'PT100: 68.5 C', f'Actual: {USER_NS.get("mensaje")!r}')
sim_ns, _ = run_with_vars({'sensor': 'S2', 'temp': 40.0})
check('Usa variables dinámicamente (con S2 y 40.0 -> "S2: 40.0 C")', sim_ns.get('mensaje') == 'S2: 40.0 C', 'Usa {sensor} y {temp} dentro de f"...", no escribas el texto fijo.')
check('Se muestra mensaje en consola', 'PT100: 68.5 C' in USER_STDOUT, 'Asegúrate de incluir print(mensaje).')
`,
    xpReward: 40,
  },
  {
    id: 'p1-03',
    moduleId: 'python-p1',
    code: 'P1.3',
    title: 'Escalado analógico 0–10 V → 0–100 °C',
    durationMinutes: 4,
    summary: 'Programa en Python el escalado lineal real de una tarjeta analógica de PLC visto en Semana 4.',
    conceptParagraphs: [
      'Un PLC o una tarjeta de adquisición no recibe "grados centígrados": recibe una tensión eléctrica continua entre 0 V y 10 V.',
      'Si el sensor mide de 0 °C a 100 °C, la conversión es una regla de tres directa: temperatura = (voltios / 10) * 100 (o simplemente voltios * 10). Así, 0 V son 0 °C, 5 V son 50 °C y 10 V son 100 °C.',
      'Al escribir esa fórmula con variables en Python, tu script funcionará para cualquier voltaje que entre por el cable.',
    ],
    keyRules: [
      'Rango 0–10 V mapeado a 0–100 °C: temperatura = (voltios / 10) * 100.',
      'Si cambias el valor de voltios arriba, el resultado se recalcula automáticamente.',
      'Puedes probar a cambiar voltios = 5.0 o 10.0 para comprobar cómo responde tu fórmula.',
    ],
    exampleTitle: 'Ejemplo comentado · Sensor de presión 0–10 V → 0–16 bar',
    exampleCode: `voltios = 5.0\npresion_bar = (voltios / 10) * 16\nprint(f"Presion actual: {presion_bar} bar")  # 8.0 bar`,
    plcConnection:
      'Es exactamente el escalado lineal que realizan los bloques NORM_X / SCALE_X en Siemens TIA Portal o el bloque SCL en Omron/Schneider, y el que usarás en Python al leer tarjetas analógicas.',
    twinMode: 'tank',
    quickQuiz: {
      prompt: 'En un sensor de 0–10 V calibrado para 0–100 °C, si el borne marca 2.5 V, ¿cuántos °C calculará la fórmula?',
      options: ['2.5 °C', '25.0 °C', '50.0 °C', '75.0 °C'],
      correctIndex: 1,
      explanation:
        '(2.5 / 10) * 100 = 25.0 °C (un cuarto del voltaje máximo equivale exactamente a un cuarto de la temperatura máxima).',
    },
    challengeTitle: 'Escala la sonda de temperatura 0–10 V',
    challengeGoal: 'Calcula temperatura (en °C, rango 0–100 °C) a partir de voltios = 6.5 y muéstrala en consola.',
    challengeSteps: [
      'Deja voltios = 6.5 en la primera línea (el corrector lo probará también con otros voltajes).',
      'Calcula temperatura = (voltios / 10) * 100 (o voltios * 10).',
      'Imprime temperatura con print().',
    ],
    starterCode: `voltios = 6.5\n\n# Calcula la temperatura en °C (rango 0-10 V -> 0-100 °C)\ntemperatura = 0\n\nprint(f"Temperatura: {temperatura} C")\n`,
    hints: [
      'Escribe: temperatura = (voltios / 10) * 100',
      'Para 6.5 V el resultado debe ser 65.0.',
    ],
    solutionCode: `voltios = 6.5\n\n# Calcula la temperatura en °C (rango 0-10 V -> 0-100 °C)\ntemperatura = (voltios / 10) * 100\n\nprint(f"Temperatura: {temperatura} C")\n`,
    testCode: `
check('Para 6.5 V calcula 65.0 °C', abs(float(USER_NS.get('temperatura', -1)) - 65.0) < 1e-6, f'Actual: {USER_NS.get("temperatura")!r}')
s0, _ = run_with_vars({'voltios': 0.0})
s10, _ = run_with_vars({'voltios': 10.0})
check('Funciona en los extremos (0 V -> 0 °C y 10 V -> 100 °C)', abs(float(s0.get('temperatura', -1))) < 1e-6 and abs(float(s10.get('temperatura', -1)) - 100.0) < 1e-6, 'Asegúrate de calcular temperatura usando la variable voltios.')
`,
    xpReward: 40,
  },
  {
    id: 'p1-04',
    moduleId: 'python-p1',
    code: 'P1.4',
    title: 'Escalado de lazo industrial 4–20 mA',
    durationMinutes: 5,
    summary: 'Aplica paréntesis y round() para convertir corriente 4–20 mA en porcentaje de llenado (0–100 %).',
    conceptParagraphs: [
      'En fábrica el estándar estrella es el lazo 4–20 mA (inmune al ruido eléctrico y capaz de detectar hilo roto por debajo de 4 mA). Pero aquí el cero no empieza en 0, sino en 4 mA.',
      'Por eso primero restamos el desplazamiento de 4 mA y luego dividimos entre el span (20 − 4 = 16 mA): nivel_pct = ((corriente_ma - 4) / 16) * 100.',
      'Además, la función integrada round(numero, 1) redondea un decimal largo (como 33.3333333) a 1 decimal (33.3) para que se lea limpio en pantalla.',
    ],
    keyRules: [
      'Span de un lazo 4–20 mA: 20 - 4 = 16 mA.',
      'Fórmula universal a porcentaje: ((corriente_ma - 4) / 16) * 100.',
      'round(valor, 1) redondea a 1 cifra decimal para mostrarlo en HMI.',
    ],
    exampleTitle: 'Ejemplo comentado · Redondeo limpio',
    exampleCode: `corriente_ma = 8.0\nporcentaje = ((corriente_ma - 4) / 16) * 100\nprint(f"Nivel: {round(porcentaje, 1)} %")  # 25.0 %`,
    plcConnection:
      '4 mA = 0 %, 12 mA = 50 % y 20 mA = 100 %. Memorizar esta fórmula te servirá tanto en Python como en calibración de transmisores de presión y nivel en campo.',
    twinMode: 'tank',
    quickQuiz: {
      prompt: 'Si un transmisor de nivel 4–20 mA mide exactamente 12 mA, ¿qué porcentaje de llenado indica?',
      options: ['12 %', '40 %', '50 %', '60 %'],
      correctIndex: 2,
      explanation:
        '((12 - 4) / 16) * 100 = (8 / 16) * 100 = 50 %. 12 mA es siempre el punto medio exacto de un lazo 4–20 mA.',
    },
    challengeTitle: 'Convierte 4–20 mA a porcentaje de depósito',
    challengeGoal: 'Con corriente_ma = 12.0, calcula nivel_pct (0–100 %) usando la fórmula 4–20 mA y redondéalo a 1 decimal con round().',
    challengeSteps: [
      'Calcula nivel_pct = round(((corriente_ma - 4) / 16) * 100, 1).',
      'Prueba a ejecutar: con 12.0 mA debe mostrar 50.0.',
      'El corrector comprobará automáticamente 4 mA (0 %), 12 mA (50 %) y 20 mA (100 %).',
    ],
    starterCode: `corriente_ma = 12.0\n\n# Calcula nivel_pct (0 a 100 %) para lazo 4-20 mA\nnivel_pct = 0.0\n\nprint(f"Nivel del deposito: {nivel_pct} %")\n`,
    hints: [
      'Recuerda los paréntesis al restar 4 antes de dividir entre 16: (corriente_ma - 4) / 16.',
      'Fórmula completa: nivel_pct = round(((corriente_ma - 4) / 16) * 100, 1)',
    ],
    solutionCode: `corriente_ma = 12.0\n\n# Calcula nivel_pct (0 a 100 %) para lazo 4-20 mA\nnivel_pct = round(((corriente_ma - 4) / 16) * 100, 1)\n\nprint(f"Nivel del deposito: {nivel_pct} %")\n`,
    testCode: `
check('Con 12.0 mA obtiene 50.0 %', abs(float(USER_NS.get('nivel_pct', -1)) - 50.0) < 1e-6, f'Actual: {USER_NS.get("nivel_pct")!r}')
s4, _ = run_with_vars({'corriente_ma': 4.0})
s20, _ = run_with_vars({'corriente_ma': 20.0})
check('Con 4.0 mA obtiene 0.0 %', abs(float(s4.get('nivel_pct', -1))) < 1e-6, f'Con 4 mA dio: {s4.get("nivel_pct")!r}')
check('Con 20.0 mA obtiene 100.0 %', abs(float(s20.get('nivel_pct', -1)) - 100.0) < 1e-6, f'Con 20 mA dio: {s20.get("nivel_pct")!r}')
`,
    xpReward: 45,
  },
];
