import type { PythonLesson } from '../../types/python';

export const MODULE_P6_LESSONS: PythonLesson[] = [
  {
    id: 'p6-01',
    moduleId: 'python-p6',
    code: 'P6.1',
    title: 'Trayectorias cartesianas (X, Y, Z) en célula robot',
    durationMinutes: 6,
    summary: 'Programa tu primer ciclo Pick & Place en Python y observa al robot mover la pieza en el Gemelo Digital.',
    conceptParagraphs: [
      'En entornos como la API de Python de RoboDK o Universal Robots, programar un robot consiste en encadenar puntos cartesianos (X, Y, Z) y controlar la herramienta del extremo (TCP / pinza).',
      'En nuestro Gemelo Digital de célula robotizada (planta_sim.RobotCelda) hay una pieza esperando en (60, 130) y la zona de paletizado está en (160, 50).',
      'Una maniobra segura de Pick & Place siempre sigue el orden: mover al origen → cerrar pinza → mover al destino → abrir pinza → volver a posición segura (Home). ¡Mira el mapa XY de la derecha al pulsar Ejecutar!',
    ],
    keyRules: [
      'robot = planta_sim.RobotCelda() conecta con el brazo virtual.',
      'robot.mover(x, y, z) desplaza el cabezal TCP y dibuja la trayectoria en pantalla.',
      'robot.cerrar_pinza() recoge la pieza si el TCP está en su posición; robot.abrir_pinza() la deposita.',
    ],
    exampleTitle: 'Ejemplo comentado · Movimiento de aproximación',
    exampleCode: `import planta_sim\n\nrobot = planta_sim.RobotCelda()\nrobot.mover(60, 130, 80)   # Aproximación arriba\nrobot.mover(60, 130, 10)   # Bajar a la pieza\nrobot.cerrar_pinza()\nprint(robot.estado())`,
    plcConnection:
      'En RoboDK la sintaxis real en Python es prácticamente idéntica: robot.MoveJ(target_aprox), robot.MoveL(target_pick), gripper.Close().',
    twinMode: 'robot',
    quickQuiz: {
      prompt: 'En robótica industrial, ¿cómo se llama el punto focal en el extremo de la pinza que el controlador mueve a (X, Y, Z)?',
      options: ['CRC', 'TCP (Tool Center Point)', 'LOTO', 'OEE'],
      correctIndex: 1,
      explanation:
        'El TCP (Tool Center Point) es el punto de referencia calibrado en la herramienta/pinza que sigue las coordenadas programadas.',
    },
    challengeTitle: 'Tu primer Pick & Place en el Gemelo Digital',
    challengeGoal: 'Mueve el robot a la pieza en (60, 130), cierra la pinza, trasládala al destino (160, 50) y abre la pinza para soltarla.',
    challengeSteps: [
      'Llama a robot.mover(60, 130, 10) y luego a robot.cerrar_pinza().',
      'Traslada la pieza llamando a robot.mover(160, 50, 10).',
      'Suelta la pieza llamando a robot.abrir_pinza().',
    ],
    starterCode: `import planta_sim\n\nrobot = planta_sim.RobotCelda()\n\n# 1. Ir a la pieza en (60, 130) y cerrar pinza\nrobot.mover(60, 130, 10)\n\n# 2. Llevarla al destino (160, 50) y abrir pinza\n\nprint("Estado final:", robot.estado())\n`,
    hints: [
      'Después de robot.mover(60, 130, 10) escribe: robot.cerrar_pinza()',
      'Luego añade: robot.mover(160, 50, 10) y robot.abrir_pinza()',
    ],
    solutionCode: `import planta_sim\n\nrobot = planta_sim.RobotCelda()\n\nrobot.mover(60, 130, 10)\nrobot.cerrar_pinza()\nrobot.mover(160, 50, 10)\nrobot.abrir_pinza()\n\nprint("Estado final:", robot.estado())\n`,
    testCode: `
r = SIM_STATE['robot']
px, py = r['pieza_pos']
dist = ((px - 160) ** 2 + (py - 50) ** 2) ** 0.5
check('La pieza llegó a la zona destino (160, 50)', dist <= 10, f'Posición actual de la pieza: ({px}, {py})')
check('La pinza quedó abierta tras soltar la pieza', r['pinza_cerrada'] is False and r['lleva_pieza'] is False, 'Llama a robot.abrir_pinza() en el destino.')
check('La trayectoria registra el ciclo completo', len(r['trayectoria']) >= 4, 'Asegúrate de mover, cerrar, mover y abrir.')
`,
    xpReward: 65,
  },
  {
    id: 'p6-02',
    moduleId: 'python-p6',
    code: 'P6.2',
    title: 'Handshake seguro PLC ↔ Robot',
    durationMinutes: 6,
    summary: 'Coordina la célula robotizada con el PLC mediante señales de apretón de manos (pieza_lista, robot_ocupado, ciclo_fin).',
    conceptParagraphs: [
      'En una fábrica real un robot nunca arranca "a ciegas": primero pregunta al PLC si hay una pieza posicionada (pieza_lista), le avisa de que entra a la zona (robot_ocupado = True), ejecuta el Pick & Place y al salir confirma fin de ciclo (robot_ocupado = False y ciclo_fin = True).',
      'Este protocolo de coordinación se llama Handshake (apretón de manos) y evita colisiones entre cintas, prensas y brazos robóticos.',
      'Nuestro simulador incluye planta_sim.HandshakePLC() con los indicadores en tiempo real en el Gemelo Digital.',
    ],
    keyRules: [
      'Paso 1: comprobar if hs.leer_pieza_lista(): antes de mover el robot.',
      'Paso 2: activar hs.set_robot_ocupado(True) durante la maniobra.',
      'Paso 3: al terminar y salir de la zona, poner robot_ocupado en False y ciclo_fin en True.',
    ],
    exampleTitle: 'Ejemplo comentado · Esquema de Handshake',
    exampleCode: `import planta_sim\n\nhs = planta_sim.HandshakePLC()\nif hs.leer_pieza_lista():\n    hs.set_robot_ocupado(True)\n    print("Ejecutando ciclo...")\n    hs.set_robot_ocupado(False)\n    hs.set_ciclo_fin(True)`,
    plcConnection:
      'El Handshake por bits digitales (o vía PROFINET/EthernetIP) es la competencia nº 1 para integrar celdas robotizadas KUKA, ABB, FANUC o Universal Robots con PLCs Siemens/Omron.',
    twinMode: 'robot',
    quickQuiz: {
      prompt: '¿Qué evita principalmente el protocolo Handshake entre un PLC y un Robot?',
      options: [
        'Que el robot y la cinta/prensa colisionen por actuar sin sincronización',
        'Que el PLC necesite alimentación de 24 V DC',
        'Que el robot utilice coordenadas cartesianas',
        'Que se puedan leer variables por OPC UA',
      ],
      correctIndex: 0,
      explanation:
        'El Handshake garantiza que la máquina cede el paso al robot (pieza_lista) y espera a que salga de la zona (robot_ocupado=False, ciclo_fin=True).',
    },
    challengeTitle: 'Sincroniza el Pick & Place con Handshake',
    challengeGoal: 'Comprueba hs.leer_pieza_lista(); si es True, activa robot_ocupado, realiza el Pick & Place de (60,130) a (160,50), libera robot_ocupado y activa ciclo_fin.',
    challengeSteps: [
      'Usa if hs.leer_pieza_lista(): para proteger todo el ciclo.',
      'Dentro del if: activa hs.set_robot_ocupado(True), mueve y suelta la pieza en (160, 50).',
      'Al terminar: llama a hs.set_robot_ocupado(False) y hs.set_ciclo_fin(True).',
    ],
    starterCode: `import planta_sim\n\nrobot = planta_sim.RobotCelda()\nhs = planta_sim.HandshakePLC()\n\nif hs.leer_pieza_lista():\n    # 1. Indica robot_ocupado = True\n    \n    # 2. Recoge en (60, 130) y suelta en (160, 50)\n    robot.mover(60, 130, 10)\n    robot.cerrar_pinza()\n    robot.mover(160, 50, 10)\n    robot.abrir_pinza()\n    \n    # 3. Indica robot_ocupado = False y ciclo_fin = True\n\nprint("Handshake completado")\n`,
    hints: [
      'Al inicio del if añade: hs.set_robot_ocupado(True)',
      'Al final del if añade: hs.set_robot_ocupado(False) y hs.set_ciclo_fin(True)',
    ],
    solutionCode: `import planta_sim\n\nrobot = planta_sim.RobotCelda()\nhs = planta_sim.HandshakePLC()\n\nif hs.leer_pieza_lista():\n    hs.set_robot_ocupado(True)\n    robot.mover(60, 130, 10)\n    robot.cerrar_pinza()\n    robot.mover(160, 50, 10)\n    robot.abrir_pinza()\n    hs.set_robot_ocupado(False)\n    hs.set_ciclo_fin(True)\n\nprint("Handshake completado")\n`,
    testCode: `
hs = SIM_STATE['handshake']
check('Activó y luego liberó robot_ocupado correctamente', 'robot_ocupado=True' in hs['eventos'] and hs['robot_ocupado'] is False, f"Eventos: {hs['eventos']}")
check('Confirmó ciclo_fin = True al PLC', hs['ciclo_fin'] is True, 'Llama a hs.set_ciclo_fin(True) al terminar.')
px, py = SIM_STATE['robot']['pieza_pos']
check('La pieza quedó depositada en (160, 50)', ((px - 160) ** 2 + (py - 50) ** 2) ** 0.5 <= 10, f'Posición pieza: ({px}, {py})')
run_with_vars({}, sim_overrides={'handshake': {'pieza_lista': False, 'robot_ocupado': False, 'ciclo_fin': False, 'eventos': []}})
check('Si pieza_lista es False, NO arranca el ciclo', SIM_STATE['handshake']['ciclo_fin'] is False, 'Protege el ciclo dentro de if hs.leer_pieza_lista():')
`,
    xpReward: 65,
  },
  {
    id: 'p6-03',
    moduleId: 'python-p6',
    code: 'P6.3',
    title: 'Visión Artificial: filtrado de piezas por área',
    durationMinutes: 6,
    summary: 'Clasifica piezas detectadas por una cámara industrial separando piezas buenas (en tolerancia) de defectuosas.',
    conceptParagraphs: [
      'Cuando una cámara de visión artificial (o un script OpenCV en Python) analiza una cinta transportadora, extrae contornos y devuelve para cada pieza sus coordenadas (x, y) y su área en píxeles.',
      'El control de calidad automático consiste en recorrer esas detecciones con un bucle for y comprobar si el área cae dentro de la tolerancia admitida (por ejemplo 400 <= p["area"] <= 600).',
      'Al ejecutar tu código, el Gemelo Digital de cámara mostrará en verde las piezas aceptadas y en rojo las piezas defectuosas que el sistema rechaza.',
    ],
    keyRules: [
      'Cada detección de cámara es un diccionario: {"id": "P1", "x": 45, "y": 90, "area": 510}.',
      'Usa listas vacías piezas_ok = [] y defectuosas = [] y clasifica con .append(p).',
      '400 <= p["area"] <= 600 valida tanto piezas rotas (área pequeña) como dobles/pegadas (área excesiva).',
    ],
    exampleTitle: 'Ejemplo comentado · Inspección por tolerancia',
    exampleCode: `piezas = [{"id": "P1", "area": 500}, {"id": "P2", "area": 180}]\nok = []\nfor p in piezas:\n    if 400 <= p["area"] <= 600:\n        ok.append(p)\nprint("Aceptadas:", len(ok))`,
    plcConnection:
      'En OpenCV con Python usarás cv2.contourArea(c) para obtener el área de cada pieza y el centroide (cx, cy) que luego envías al robot para recoger únicamente las piezas buenas.',
    twinMode: 'vision',
    quickQuiz: {
      prompt: 'En inspección por visión artificial, ¿por qué se comprueba tanto un límite mínimo como uno máximo de área (400 <= area <= 600)?',
      options: [
        'Para rechazar tanto piezas rotas/incompletas (área baja) como piezas pegadas o sobredimensionadas (área alta)',
        'Porque Python no permite usar solo el operador >',
        'Para apagar la iluminación LED de la cámara',
        'Porque las cámaras no detectan coordenadas X e Y',
      ],
      correctIndex: 0,
      explanation:
        'Un control de tolerancia bilateral descarta defectos por falta de material y defectos por exceso o solapamiento.',
    },
    challengeTitle: 'Clasificador de calidad por cámara',
    challengeGoal: 'Recorre la lista piezas y guarda en piezas_ok las que cumplan 400 <= p["area"] <= 600 y en defectuosas el resto.',
    challengeSteps: [
      'Recorre cada diccionario con for p in piezas:.',
      'Si 400 <= p["area"] <= 600 → piezas_ok.append(p).',
      'En else → defectuosas.append(p).',
    ],
    starterCode: `piezas = [\n    {"id": "P1", "x": 45, "y": 55, "area": 510},\n    {"id": "P2", "x": 115, "y": 60, "area": 210},\n    {"id": "P3", "x": 160, "y": 110, "area": 485},\n    {"id": "P4", "x": 75, "y": 145, "area": 790},\n]\n\npiezas_ok = []\ndefectuosas = []\n\n# Clasifica cada pieza en piezas_ok o defectuosas (rango válido: 400 a 600)\n\nprint(f"OK: {len(piezas_ok)} | Defectuosas: {len(defectuosas)}")\n`,
    hints: [
      'Usa for p in piezas: y dentro if 400 <= p["area"] <= 600: piezas_ok.append(p)',
      'Añade else: defectuosas.append(p)',
    ],
    solutionCode: `piezas = [\n    {"id": "P1", "x": 45, "y": 55, "area": 510},\n    {"id": "P2", "x": 115, "y": 60, "area": 210},\n    {"id": "P3", "x": 160, "y": 110, "area": 485},\n    {"id": "P4", "x": 75, "y": 145, "area": 790},\n]\n\npiezas_ok = []\ndefectuosas = []\n\nfor p in piezas:\n    if 400 <= p["area"] <= 600:\n        piezas_ok.append(p)\n    else:\n        defectuosas.append(p)\n\nprint(f"OK: {len(piezas_ok)} | Defectuosas: {len(defectuosas)}")\n`,
    testCode: `
ok_list = USER_NS.get('piezas_ok', [])
bad_list = USER_NS.get('defectuosas', [])
ok_ids = [p.get('id') for p in ok_list if isinstance(p, dict)]
bad_ids = [p.get('id') for p in bad_list if isinstance(p, dict)]
check('piezas_ok contiene exactamente P1 y P3', ok_ids == ['P1', 'P3'], f'Actual piezas_ok: {ok_ids}')
check('defectuosas contiene exactamente P2 y P4', bad_ids == ['P2', 'P4'], f'Actual defectuosas: {bad_ids}')
`,
    xpReward: 65,
  },
  {
    id: 'p6-04',
    moduleId: 'python-p6',
    code: 'P6.4',
    title: 'Proyecto Final · Célula Pick & Place 4.0',
    durationMinutes: 8,
    summary: 'Integra todo el curso: Visión + Robot + Handshake + MQTT en un script real descargable para tu portafolio.',
    conceptParagraphs: [
      '¡Has llegado al reto integrador de Python OT! Vas a programar el controlador supervisor de una célula Industria 4.0 real uniendo todo lo aprendido desde P0 hasta P6.',
      'Tu script leerá las detecciones de la cámara, seleccionará la pieza buena que esté en tolerancia (400–600), guiará al brazo robótico a sus coordenadas (x, y) para llevarla al palet (160, 50) respetando el Handshake con el PLC, y finalmente publicará el resumen por MQTT.',
      'Cuando superes el proyecto, ¡pulsa "Descargar .py" en la barra del editor para guardar tu primer proyecto industrial en Python!',
    ],
    keyRules: [
      '1. Filtra piezas buenas (400 <= area <= 600).',
      '2. Comprueba hs.leer_pieza_lista() y activa/libera robot_ocupado y ciclo_fin.',
      '3. Recoge la pieza en (objetivo["x"], objetivo["y"]) y deposítala en (160, 50).',
      '4. Publica {"pieza": objetivo["id"], "estado": "PALETIZADA"} en "celda1/pickplace".',
    ],
    exampleTitle: 'Arquitectura del proyecto integrador',
    exampleCode: `# Flujo Industria 4.0:\n# Cámara -> Filtro tolerancia -> Handshake PLC -> Robot XY -> Broker MQTT`,
    plcConnection:
      'Este flujo completo (Visión + Filtro + Handshake + Robot + Telemetría MQTT) reproduce fielmente una célula real de integración automatizada.',
    twinMode: 'robot',
    quickQuiz: {
      prompt: 'En nuestra célula Pick & Place 4.0 guiada por cámara, ¿qué le envía el módulo de visión al robot para recoger la pieza buena?',
      options: [
        'Las coordenadas (x, y) de la pieza válida detectada',
        'El voltaje trifásico del cuadro de fuerza',
        'El número de versión de Windows',
        'Solo la contraseña del firewall',
      ],
      correctIndex: 0,
      explanation:
        'La cámara localiza las piezas buenas y pasa sus coordenadas (x, y) al robot para que posicione el TCP con precisión.',
    },
    challengeTitle: 'Integra Visión + Robot + Handshake + MQTT',
    challengeGoal: 'Encuentra la pieza buena (área 400–600) en piezas, ejecútale un Pick & Place con Handshake hasta (160, 50) y publica el resultado en MQTT ("celda1/pickplace").',
    challengeSteps: [
      'Busca en piezas la que cumple 400 <= p["area"] <= 600 y guárdala en objetivo.',
      'Si objetivo existe y hs.leer_pieza_lista(): ejecuta Handshake + mover a (objetivo["x"], objetivo["y"], 10) -> cerrar_pinza -> mover a (160, 50, 10) -> abrir_pinza.',
      'Publica {"pieza": objetivo["id"], "estado": "PALETIZADA"} en broker.publicar("celda1/pickplace", ..., qos=1).',
    ],
    starterCode: `import planta_sim\n\nrobot = planta_sim.RobotCelda()\nhs = planta_sim.HandshakePLC()\nbroker = planta_sim.BrokerMQTT()\n\n# Piezas detectadas por la cámara (P2 coincide con la pieza física en 60, 130)\npiezas = [\n    {"id": "P1", "x": 110, "y": 90, "area": 190},\n    {"id": "P2", "x": 60, "y": 130, "area": 520},\n]\n\n# 1. Encuentra la pieza buena (400 <= area <= 600)\nobjetivo = None\nfor p in piezas:\n    if 400 <= p["area"] <= 600:\n        objetivo = p\n\n# 2. Si hay objetivo y pieza_lista, haz Handshake + Pick & Place a (160, 50)\nif objetivo and hs.leer_pieza_lista():\n    hs.set_robot_ocupado(True)\n    # Mueve el robot a (objetivo["x"], objetivo["y"], 10), cierra pinza,\n    # mueve a (160, 50, 10) y abre pinza:\n    \n    hs.set_robot_ocupado(False)\n    hs.set_ciclo_fin(True)\n    # 3. Publica en MQTT topic "celda1/pickplace"\n\nprint("Proyecto ejecutado | MQTT:", broker.mensajes())\n`,
    hints: [
      'Dentro del if añade:\nrobot.mover(objetivo["x"], objetivo["y"], 10)\nrobot.cerrar_pinza()\nrobot.mover(160, 50, 10)\nrobot.abrir_pinza()',
      'Para publicar en MQTT añade:\nbroker.publicar("celda1/pickplace", {"pieza": objetivo["id"], "estado": "PALETIZADA"}, qos=1)',
    ],
    solutionCode: `import planta_sim\n\nrobot = planta_sim.RobotCelda()\nhs = planta_sim.HandshakePLC()\nbroker = planta_sim.BrokerMQTT()\n\npiezas = [\n    {"id": "P1", "x": 110, "y": 90, "area": 190},\n    {"id": "P2", "x": 60, "y": 130, "area": 520},\n]\n\nobjetivo = None\nfor p in piezas:\n    if 400 <= p["area"] <= 600:\n        objetivo = p\n\nif objetivo and hs.leer_pieza_lista():\n    hs.set_robot_ocupado(True)\n    robot.mover(objetivo["x"], objetivo["y"], 10)\n    robot.cerrar_pinza()\n    robot.mover(160, 50, 10)\n    robot.abrir_pinza()\n    hs.set_robot_ocupado(False)\n    hs.set_ciclo_fin(True)\n    broker.publicar("celda1/pickplace", {"pieza": objetivo["id"], "estado": "PALETIZADA"}, qos=1)\n\nprint("Proyecto ejecutado | MQTT:", broker.mensajes())\n`,
    testCode: `
import json as _j
obj = USER_NS.get('objetivo')
check('Cámara seleccionó la pieza válida P2', isinstance(obj, dict) and obj.get('id') == 'P2', f'Actual objetivo: {obj!r}')
px, py = SIM_STATE['robot']['pieza_pos']
check('Robot llevó y soltó P2 en el palet (160, 50)', ((px - 160) ** 2 + (py - 50) ** 2) ** 0.5 <= 10 and not SIM_STATE['robot']['pinza_cerrada'], f'Pieza en ({px}, {py}), pinza={SIM_STATE["robot"]["pinza_cerrada"]}')
check('Handshake completado (ciclo_fin=True, robot_ocupado=False)', SIM_STATE['handshake']['ciclo_fin'] is True and SIM_STATE['handshake']['robot_ocupado'] is False, 'Revisa las señales de Handshake.')
msgs = SIM_STATE['mqtt_messages']
ok_mqtt = False
if msgs:
    m = msgs[-1]
    p = _j.loads(m['payload'])
    ok_mqtt = m['topic'] == 'celda1/pickplace' and p.get('pieza') == 'P2' and p.get('estado') == 'PALETIZADA'
check('Publicó telemetría en MQTT "celda1/pickplace"', ok_mqtt, f'Mensajes MQTT: {msgs}')
`,
    xpReward: 100,
  },
];
