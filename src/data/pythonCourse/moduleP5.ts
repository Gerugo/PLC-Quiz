import type { PythonLesson } from '../../types/python';

export const MODULE_P5_LESSONS: PythonLesson[] = [
  {
    id: 'p5-01',
    moduleId: 'python-p5',
    code: 'P5.1',
    title: 'Modbus TCP: leer Holding Registers de un PLC',
    durationMinutes: 6,
    summary: 'Conéctate a nuestro PLC Modbus virtual (planta_sim), lee un registro WORD de 16 bits y escálalo a °C.',
    conceptParagraphs: [
      'En Semana 4 y Semana 7 vimos que los PLCs Modbus TCP guardan datos numéricos en Holding Registers (16 bits, enteros sin decimales: 40001, 40002...). Para enviar 68.5 °C sin usar coma flotante, el PLC suele multiplicar por 10 y guardar el entero 685.',
      'En nuestro laboratorio hemos integrado el módulo planta_sim, que simula un PLC Modbus real exactamente igual que la librería profesional pymodbus: creas el cliente con plc = planta_sim.ModbusPLC("192.168.0.10") y llamas a plc.leer_registro(40001).',
      'Después divides entre 10 (685 / 10 = 68.5 °C) y ya tienes la temperatura real lista para supervisar.',
    ],
    keyRules: [
      'import planta_sim carga el simulador industrial conectado al Gemelo Digital.',
      'plc = planta_sim.ModbusPLC() crea la conexión al PLC Modbus TCP virtual.',
      'El registro 40001 guarda la temperatura ×10 (entero 685 → 68.5 °C).',
    ],
    exampleTitle: 'Ejemplo comentado · Lectura de velocidad (reg. 40003)',
    exampleCode: `import planta_sim\n\nplc = planta_sim.ModbusPLC("192.168.0.10")\nrpm = plc.leer_registro(40003)\nprint(f"Velocidad motor: {rpm} RPM")`,
    plcConnection:
      'En un proyecto real con pymodbus el esquema es idéntico: abrir cliente ModbusTcpClient(ip, port=502), leer holding register y escalar el entero recibido.',
    twinMode: 'modbus',
    quickQuiz: {
      prompt: 'Un PLC Modbus guarda una temperatura con 1 decimal multiplicándola por 10 en el Holding Register 40001. Si lees 745, ¿qué temperatura real es?',
      options: ['7.45 °C', '74.5 °C', '745.0 °C', '7450 °C'],
      correctIndex: 1,
      explanation:
        'Dividiendo el entero escalado entre 10 (745 / 10) recuperamos exactamente 74.5 °C sin necesitar dos registros de 16 bits.',
    },
    challengeTitle: 'Lee y escala la temperatura del PLC Modbus',
    challengeGoal: 'Importa planta_sim, conéctate a ModbusPLC(), lee el registro 40001 en bruto y calcula temp_c = bruto / 10.',
    challengeSteps: [
      'Crea el cliente plc = planta_sim.ModbusPLC().',
      'Lee bruto = plc.leer_registro(40001).',
      'Calcula temp_c = bruto / 10 e imprime el resultado (el Gemelo Digital mostrará los registros en vivo).',
    ],
    starterCode: `import planta_sim\n\nplc = planta_sim.ModbusPLC("192.168.0.10")\n\n# Lee el Holding Register 40001 y divide entre 10\nbruto = 0\ntemp_c = 0.0\n\nprint(f"Registro 40001: {bruto} -> {temp_c} C")\n`,
    hints: [
      'Escribe: bruto = plc.leer_registro(40001)',
      'Luego calcula: temp_c = bruto / 10 (para 685 debe dar 68.5).',
    ],
    solutionCode: `import planta_sim\n\nplc = planta_sim.ModbusPLC("192.168.0.10")\n\nbruto = plc.leer_registro(40001)\ntemp_c = bruto / 10\n\nprint(f"Registro 40001: {bruto} -> {temp_c} C")\n`,
    testCode: `
check('Lee el registro 40001 del PLC (685)', USER_NS.get('bruto') == 685, f'Actual: {USER_NS.get("bruto")!r}')
check('Calcula temp_c = 68.5 °C', abs(float(USER_NS.get('temp_c', -1)) - 68.5) < 1e-6, f'Actual: {USER_NS.get("temp_c")!r}')
s_alt, _ = run_with_vars({}, sim_overrides={'modbus_regs': {40001: 520}})
check('Si el PLC cambia 40001 a 520, calcula 52.0 °C', abs(float(s_alt.get('temp_c', -1)) - 52.0) < 1e-6, 'Lee dinámicamente con plc.leer_registro(40001).')
`,
    xpReward: 55,
  },
  {
    id: 'p5-02',
    moduleId: 'python-p5',
    code: 'P5.2',
    title: 'Modbus TCP: activar salidas (Coils) del PLC',
    durationMinutes: 6,
    summary: 'Lee un sensor del PLC virtual y escribe una salida digital (Coil) para encender una válvula o alarma en vivo.',
    conceptParagraphs: [
      'En Modbus, además de leer registros numéricos (Holding Registers), podemos comandar salidas digitales llamadas Coils (bobinas booleanas True / False, equivalentes a salidas Q0.0, Q0.1 del PLC).',
      'En nuestro PLC virtual, el registro 40002 contiene el nivel de un depósito (actualmente 84 %). Si el nivel supera 80 %, debemos encender la válvula de vaciado escribiendo True en el Coil 1: plc.escribir_coil(1, True).',
      '¡Mira el panel del Gemelo Digital a la derecha al ejecutar tu código: verás encenderse en verde el indicador Q1 del PLC Modbus!',
    ],
    keyRules: [
      'plc.leer_registro(40002) obtiene el nivel actual del tanque.',
      'plc.escribir_coil(1, True) activa la salida digital Coil 1 del PLC.',
      'En el caso contrario, escribe False para asegurar que la salida queda desactivada.',
    ],
    exampleTitle: 'Ejemplo comentado · Activar alarma de sobrevelocidad',
    exampleCode: `import planta_sim\n\nplc = planta_sim.ModbusPLC()\nrpm = plc.leer_registro(40003)\nif rpm > 1400:\n    plc.escribir_coil(2, True)\nprint("Coil 2:", plc.leer_coil(2))`,
    plcConnection:
      'Leer registros de entrada y escribir Coils de consigna es el pan de cada día de cualquier pasarela SCADA o script de supervisión en Python conectado por Modbus TCP.',
    twinMode: 'modbus',
    quickQuiz: {
      prompt: 'En Modbus TCP, ¿qué tipo de dato almacena un Coil (bobina)?',
      options: [
        'Un texto de 64 caracteres',
        'Un valor booleano de 1 bit (True/False · ON/OFF)',
        'Una imagen de cámara de visión',
        'Siempre un decimal de 64 bits',
      ],
      correctIndex: 1,
      explanation:
        'Los Coils son salidas digitales discretas de 1 bit (encendido/apagado), igual que las salidas binarias de un PLC.',
    },
    challengeTitle: 'Controla la válvula de vaciado por Modbus',
    challengeGoal: 'Lee nivel = plc.leer_registro(40002). Si nivel > 80 activa el Coil 1 (True) y el Coil 2 de alarma (True); si no, pon ambos en False.',
    challengeSteps: [
      'Lee nivel = plc.leer_registro(40002).',
      'Si nivel > 80: llama a plc.escribir_coil(1, True) y plc.escribir_coil(2, True).',
      'En else: pon ambos Coils en False.',
    ],
    starterCode: `import planta_sim\n\nplc = planta_sim.ModbusPLC()\nnivel = plc.leer_registro(40002)\n\n# Si nivel > 80 activa Coil 1 y Coil 2; si no, ponlos a False\n\nprint(f"Nivel: {nivel}% | Coil 1: {plc.leer_coil(1)} | Coil 2: {plc.leer_coil(2)}")\n`,
    hints: [
      'Usa if nivel > 80: seguido de plc.escribir_coil(1, True) y plc.escribir_coil(2, True).',
      'En else: llama a plc.escribir_coil(1, False) y plc.escribir_coil(2, False).',
    ],
    solutionCode: `import planta_sim\n\nplc = planta_sim.ModbusPLC()\nnivel = plc.leer_registro(40002)\n\nif nivel > 80:\n    plc.escribir_coil(1, True)\n    plc.escribir_coil(2, True)\nelse:\n    plc.escribir_coil(1, False)\n    plc.escribir_coil(2, False)\n\nprint(f"Nivel: {nivel}% | Coil 1: {plc.leer_coil(1)} | Coil 2: {plc.leer_coil(2)}")\n`,
    testCode: `
check('Con nivel 84 % activa Coil 1 y Coil 2', SIM_STATE['modbus_coils'][1] is True and SIM_STATE['modbus_coils'][2] is True, f"Coils: 1={SIM_STATE['modbus_coils'][1]}, 2={SIM_STATE['modbus_coils'][2]}")
run_with_vars({}, sim_overrides={'modbus_regs': {40002: 50}})
check('Con nivel 50 % desactiva Coil 1 y Coil 2', SIM_STATE['modbus_coils'][1] is False and SIM_STATE['modbus_coils'][2] is False, 'Añade el bloque else poniendo ambos coils en False.')
`,
    xpReward: 60,
  },
  {
    id: 'p5-03',
    moduleId: 'python-p5',
    code: 'P5.3',
    title: 'Telemetría IIoT con MQTT (Broker y Topics)',
    durationMinutes: 6,
    summary: 'Publica datos de planta en un Broker MQTT virtual usando Topics jerárquicos y payloads JSON.',
    conceptParagraphs: [
      'En Semana 9 vimos que MQTT funciona con arquitectura Publicar / Suscribir: tus sensores o scripts publican mensajes en un Broker central usando rutas jerárquicas llamadas Topics (por ejemplo "planta/linea1/horno").',
      'Con broker = planta_sim.BrokerMQTT() puedes llamar a broker.publicar(topic, payload, qos=1) pasándole un diccionario Python — ¡el simulador lo empaqueta automáticamente en JSON y lo verás aparecer en vivo en el Bus MQTT del Gemelo Digital!',
      'En el mundo real la librería paho-mqtt funciona exactamente con el mismo método: client.publish(topic, json.dumps(payload), qos=1).',
    ],
    keyRules: [
      'Los Topics se organizan con barras: "planta/linea1/horno" (sin espacios).',
      'El payload ideal en Industria 4.0 es un diccionario convertido a JSON.',
      'QoS 1 garantiza que el mensaje llega "al menos una vez".',
    ],
    exampleTitle: 'Ejemplo comentado · Publicar estado de motor en MQTT',
    exampleCode: `import planta_sim\n\nbroker = planta_sim.BrokerMQTT()\npayload = {"rpm": 1450, "estado": "OK"}\nbroker.publicar("planta/linea1/motor", payload, qos=1)\nprint(broker.mensajes())`,
    plcConnection:
      'Así es exactamente como un Edge Gateway en Python lee un PLC por Modbus/PROFINET y sube los datos a la nube (AWS IoT, Azure IoT o Grafana/InfluxDB) mediante MQTT.',
    twinMode: 'modbus',
    quickQuiz: {
      prompt: 'En MQTT, ¿qué componente central recibe las publicaciones de los sensores y las distribuye a los suscriptores?',
      options: ['El contactor', 'El Broker MQTT', 'El código G01', 'La resistencia terminadora'],
      correctIndex: 1,
      explanation:
        'El Broker desacopla por completo a los productores (sensores/PLCs) de los consumidores (SCADA, nube, paneles).',
    },
    challengeTitle: 'Puente Modbus → MQTT (Tu primer Edge Gateway)',
    challengeGoal: 'Lee temp_c del PLC Modbus (registro 40001 / 10) y publícalo en el Broker MQTT en el topic "planta/linea1/horno" con payload {"temp_c": temp_c, "ok": True} y qos=1.',
    challengeSteps: [
      'Lee temp_c = plc.leer_registro(40001) / 10.',
      'Crea el diccionario payload = {"temp_c": temp_c, "ok": True}.',
      'Publica con broker.publicar("planta/linea1/horno", payload, qos=1).',
    ],
    starterCode: `import planta_sim\n\nplc = planta_sim.ModbusPLC()\nbroker = planta_sim.BrokerMQTT()\n\n# 1. Lee la temperatura desde el PLC (40001 / 10)\ntemp_c = 0.0\n\n# 2. Publica {"temp_c": temp_c, "ok": True} en "planta/linea1/horno" con qos=1\n\nprint("Mensajes en Broker:", broker.mensajes())\n`,
    hints: [
      'temp_c = plc.leer_registro(40001) / 10',
      'broker.publicar("planta/linea1/horno", {"temp_c": temp_c, "ok": True}, qos=1)',
    ],
    solutionCode: `import planta_sim\n\nplc = planta_sim.ModbusPLC()\nbroker = planta_sim.BrokerMQTT()\n\ntemp_c = plc.leer_registro(40001) / 10\nbroker.publicar("planta/linea1/horno", {"temp_c": temp_c, "ok": True}, qos=1)\n\nprint("Mensajes en Broker:", broker.mensajes())\n`,
    testCode: `
import json as _j
msgs = SIM_STATE['mqtt_messages']
check('Se publicó al menos un mensaje en el Broker MQTT', len(msgs) >= 1, 'Llama a broker.publicar(...).')
if msgs:
    m = msgs[-1]
    check('Topic exacto "planta/linea1/horno" con QoS 1', m['topic'] == 'planta/linea1/horno' and m['qos'] == 1, f"Topic={m['topic']!r}, QoS={m['qos']}")
    p = _j.loads(m['payload'])
    check('Payload contiene temp_c=68.5 y ok=True', isinstance(p, dict) and abs(float(p.get('temp_c', -1)) - 68.5) < 1e-6 and p.get('ok') is True, f'Payload actual: {p!r}')
`,
    xpReward: 60,
  },
  {
    id: 'p5-04',
    moduleId: 'python-p5',
    code: 'P5.4',
    title: 'OPC UA: navegar y supervisar nodos semánticos',
    durationMinutes: 6,
    summary: 'Lee variables con nombre semántico (ns=2;s=Motor1.RPM) desde un servidor OPC UA virtual y actualiza su estado.',
    conceptParagraphs: [
      'A diferencia de Modbus (donde solo ves números fríos como 40001), OPC UA organiza la máquina en nodos con significado y seguridad integrada, identificados por su NodeId (ej. "ns=2;s=Motor1.Temp").',
      'Con servidor = planta_sim.ServidorOPCUA() puedes leer cualquier nodo con servidor.leer_nodo("ns=2;s=Motor1.Temp") y actualizar nodos escribibles con servidor.escribir_nodo("ns=2;s=Linea1.Estado", "ALERTA").',
      'En proyectos reales con la librería asyncua de Python el concepto es el mismo: obtener el nodo por su NodeId y leer/escribir su valor.',
    ],
    keyRules: [
      'NodeId típico: "ns=2;s=Equipo.Variable" (namespace + nombre simbólico).',
      'servidor.leer_nodo(node_id) devuelve el valor ya tipado (float, int, str).',
      'servidor.escribir_nodo(node_id, nuevo_valor) actualiza el nodo en el servidor.',
    ],
    exampleTitle: 'Ejemplo comentado · Leer RPM y piezas OK en OPC UA',
    exampleCode: `import planta_sim\n\nopc = planta_sim.ServidorOPCUA()\nrpm = opc.leer_nodo("ns=2;s=Motor1.RPM")\npiezas = opc.leer_nodo("ns=2;s=Linea1.PiezasOK")\nprint(f"Motor a {rpm} RPM | Piezas OK: {piezas}")`,
    plcConnection:
      'Los Siemens S7-1500, Omron NX y robots modernos incluyen servidor OPC UA integrado de fábrica: con 10 líneas de Python puedes leer sus nodos sin mapear direcciones de memoria.',
    twinMode: 'modbus',
    quickQuiz: {
      prompt: '¿Qué gran ventaja ofrece OPC UA frente a Modbus TCP al leer variables de un PLC desde Python?',
      options: [
        'Los datos se organizan en nodos con nombre semántico, tipos de datos reales y seguridad nativa (certificados/cifrado)',
        'No necesita cables ni red Ethernet',
        'Solo admite valores enteros entre 0 y 10',
        'Elimina la necesidad de usar variables en Python',
      ],
      correctIndex: 0,
      explanation:
        'OPC UA aporta modelado orientado a objetos (nodos legibles), interoperabilidad multiplataforma y seguridad robusta integrada de serie.',
    },
    challengeTitle: 'Supervisor térmico por OPC UA',
    challengeGoal: 'Lee temp = opc.leer_nodo("ns=2;s=Motor1.Temp"). Si temp > 60, escribe "REVISAR" en el nodo "ns=2;s=Linea1.Estado"; si no, escribe "OK".',
    challengeSteps: [
      'Lee temp = opc.leer_nodo("ns=2;s=Motor1.Temp") (en el servidor virtual vale 62.5).',
      'Si temp > 60, llama a opc.escribir_nodo("ns=2;s=Linea1.Estado", "REVISAR").',
      'En else, escribe "OK" en ese mismo nodo.',
    ],
    starterCode: `import planta_sim\n\nopc = planta_sim.ServidorOPCUA()\n\n# Lee ns=2;s=Motor1.Temp y actualiza ns=2;s=Linea1.Estado\ntemp = opc.leer_nodo("ns=2;s=Motor1.Temp")\n\nprint("Temp motor:", temp, "| Estado:", opc.leer_nodo("ns=2;s=Linea1.Estado"))\n`,
    hints: [
      'Usa if temp > 60: opc.escribir_nodo("ns=2;s=Linea1.Estado", "REVISAR")',
      'Añade else: opc.escribir_nodo("ns=2;s=Linea1.Estado", "OK")',
    ],
    solutionCode: `import planta_sim\n\nopc = planta_sim.ServidorOPCUA()\ntemp = opc.leer_nodo("ns=2;s=Motor1.Temp")\n\nif temp > 60:\n    opc.escribir_nodo("ns=2;s=Linea1.Estado", "REVISAR")\nelse:\n    opc.escribir_nodo("ns=2;s=Linea1.Estado", "OK")\n\nprint("Temp motor:", temp, "| Estado:", opc.leer_nodo("ns=2;s=Linea1.Estado"))\n`,
    testCode: `
check('Con 62.5 °C actualiza Linea1.Estado a "REVISAR"', SIM_STATE['opcua_nodes']['ns=2;s=Linea1.Estado'] == 'REVISAR', f"Actual: {SIM_STATE['opcua_nodes']['ns=2;s=Linea1.Estado']!r}")
run_with_vars({}, sim_overrides={'opcua_nodes': {'ns=2;s=Motor1.Temp': 45.0}})
check('Con 45.0 °C actualiza Linea1.Estado a "OK"', SIM_STATE['opcua_nodes']['ns=2;s=Linea1.Estado'] == 'OK', f"Con 45 °C dio: {SIM_STATE['opcua_nodes']['ns=2;s=Linea1.Estado']!r}")
`,
    xpReward: 60,
  },
];
