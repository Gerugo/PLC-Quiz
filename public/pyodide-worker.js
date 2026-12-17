/* eslint-disable no-restricted-globals */
// Isolated Web Worker running real Python 3 (Pyodide WebAssembly) on demand.
// Includes:
//  - Built-in industrial simulator module `planta_sim` (ModbusPLC, BrokerMQTT, ServidorOPCUA, RobotCelda, HandshakePLC)
//  - Automatic Digital Twin snapshot extractor for live animated HMI visualization
//  - Beginner-friendly Spanish error translator & AST-based dynamic test runner

const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/';
let pyodideInstance = null;
let loadPromise = null;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (!loadPromise) {
    loadPromise = (async () => {
      self.postMessage({ type: 'status', status: 'loading', message: 'Descargando intérprete Python 3 (solo la primera vez)...' });
      importScripts(PYODIDE_BASE + 'pyodide.js');
      self.postMessage({ type: 'status', status: 'loading', message: 'Inicializando entorno Python OT + planta_sim...' });
      pyodideInstance = await self.loadPyodide({ indexURL: PYODIDE_BASE });
      self.postMessage({ type: 'status', status: 'ready', message: 'Python 3 + planta_sim listo' });
      return pyodideInstance;
    })().catch((err) => {
      loadPromise = null;
      throw err;
    });
  }
  return loadPromise;
}

const HARNESS_PYTHON = `
import io
import json
import sys
import types
import traceback

# ============================================================================
# Virtual Industrial Plant Module: planta_sim
# Registered in sys.modules['planta_sim'] so students write real imports!
# ============================================================================
_SIM_STATE = {}

def _reset_sim_state():
    _SIM_STATE.clear()
    _SIM_STATE.update({
        'modbus_regs': {40001: 685, 40002: 84, 40003: 1450, 40004: 120},
        'modbus_coils': {1: False, 2: False, 3: False, 4: False},
        'mqtt_messages': [],
        'opcua_nodes': {
            'ns=2;s=Motor1.RPM': 1480,
            'ns=2;s=Motor1.Temp': 62.5,
            'ns=2;s=Linea1.Estado': 'RUN',
            'ns=2;s=Linea1.PiezasOK': 320,
        },
        'robot': {
            'x': 20,
            'y': 20,
            'z': 80,
            'pinza_cerrada': False,
            'lleva_pieza': False,
            'pieza_pos': [60, 130],
            'destino_pos': [160, 50],
            'trayectoria': [{'x': 20, 'y': 20, 'z': 80, 'pinza': False}],
        },
        'handshake': {
            'pieza_lista': True,
            'robot_ocupado': False,
            'ciclo_fin': False,
            'eventos': [],
        },
    })

class ModbusPLC:
    """PLC Modbus TCP virtual para prácticas sin hardware físico."""
    def __init__(self, ip='192.168.0.10', puerto=502):
        self.ip = ip
        self.puerto = puerto
        self.conectado = True

    def leer_registro(self, direccion):
        if direccion not in _SIM_STATE['modbus_regs']:
            raise KeyError(f"Registro Modbus {direccion} no existe en el PLC virtual.")
        return _SIM_STATE['modbus_regs'][direccion]

    def escribir_registro(self, direccion, valor):
        _SIM_STATE['modbus_regs'][int(direccion)] = int(valor)

    def leer_coil(self, direccion):
        return bool(_SIM_STATE['modbus_coils'].get(int(direccion), False))

    def escribir_coil(self, direccion, estado):
        _SIM_STATE['modbus_coils'][int(direccion)] = bool(estado)

class BrokerMQTT:
    """Broker MQTT virtual para telemetría IIoT (Publicar / Suscribir)."""
    def __init__(self, host='broker.planta.local', puerto=1883):
        self.host = host
        self.puerto = puerto

    def publicar(self, topic, payload, qos=0):
        if isinstance(payload, (dict, list)):
            payload_str = json.dumps(payload, ensure_ascii=False)
        else:
            payload_str = str(payload)
        msg = {'topic': str(topic), 'payload': payload_str, 'qos': int(qos)}
        _SIM_STATE['mqtt_messages'].append(msg)
        return msg

    def mensajes(self):
        return list(_SIM_STATE['mqtt_messages'])

class ServidorOPCUA:
    """Servidor OPC UA virtual con nodos estructurados (ns=2;s=...)."""
    def __init__(self, url='opc.tcp://192.168.0.10:4840'):
        self.url = url

    def leer_nodo(self, node_id):
        if node_id not in _SIM_STATE['opcua_nodes']:
            raise KeyError(f"Nodo OPC UA '{node_id}' no encontrado.")
        return _SIM_STATE['opcua_nodes'][node_id]

    def escribir_nodo(self, node_id, valor):
        _SIM_STATE['opcua_nodes'][str(node_id)] = valor

class RobotCelda:
    """Brazo cartesiano / célula Pick & Place virtual conectada al Gemelo Digital."""
    def __init__(self, nombre='UR5_Celda1'):
        self.nombre = nombre

    def mover(self, x, y, z=50):
        r = _SIM_STATE['robot']
        r['x'] = max(0, min(200, float(x)))
        r['y'] = max(0, min(200, float(y)))
        r['z'] = max(0, min(120, float(z)))
        if r['lleva_pieza']:
            r['pieza_pos'] = [r['x'], r['y']]
        r['trayectoria'].append({
            'x': r['x'], 'y': r['y'], 'z': r['z'], 'pinza': r['pinza_cerrada']
        })

    def cerrar_pinza(self):
        r = _SIM_STATE['robot']
        r['pinza_cerrada'] = True
        px, py = r['pieza_pos']
        dist = ((r['x'] - px) ** 2 + (r['y'] - py) ** 2) ** 0.5
        if dist <= 25:
            r['lleva_pieza'] = True
        r['trayectoria'].append({
            'x': r['x'], 'y': r['y'], 'z': r['z'], 'pinza': True
        })

    def abrir_pinza(self):
        r = _SIM_STATE['robot']
        r['pinza_cerrada'] = False
        if r['lleva_pieza']:
            r['pieza_pos'] = [r['x'], r['y']]
            r['lleva_pieza'] = False
        r['trayectoria'].append({
            'x': r['x'], 'y': r['y'], 'z': r['z'], 'pinza': False
        })

    def estado(self):
        r = _SIM_STATE['robot']
        return {
            'x': r['x'], 'y': r['y'], 'z': r['z'],
            'pinza_cerrada': r['pinza_cerrada'],
            'lleva_pieza': r['lleva_pieza'],
        }

class HandshakePLC:
    """Intercambio de señales digitales PLC <-> Robot."""
    def leer_pieza_lista(self):
        return bool(_SIM_STATE['handshake']['pieza_lista'])

    def set_robot_ocupado(self, estado):
        _SIM_STATE['handshake']['robot_ocupado'] = bool(estado)
        _SIM_STATE['handshake']['eventos'].append(f"robot_ocupado={bool(estado)}")

    def set_ciclo_fin(self, estado):
        _SIM_STATE['handshake']['ciclo_fin'] = bool(estado)
        _SIM_STATE['handshake']['eventos'].append(f"ciclo_fin={bool(estado)}")

def _install_planta_sim():
    mod = types.ModuleType('planta_sim')
    mod.ModbusPLC = ModbusPLC
    mod.BrokerMQTT = BrokerMQTT
    mod.ServidorOPCUA = ServidorOPCUA
    mod.RobotCelda = RobotCelda
    mod.HandshakePLC = HandshakePLC
    mod._state = _SIM_STATE
    sys.modules['planta_sim'] = mod

_install_planta_sim()

def _extract_twin_snapshot(ns):
    def _num(key):
        val = ns.get(key)
        if isinstance(val, (int, float)) and not isinstance(val, bool):
            return float(val)
        return None

    def _bool(key):
        val = ns.get(key)
        return val if isinstance(val, bool) else None

    def _str(key):
        val = ns.get(key)
        return val if isinstance(val, str) else None

    # Tank / analog process snapshot
    nivel = _num('nivel')
    if nivel is None:
        nivel = _num('nivel_pct')
    temp = _num('temperatura')
    if temp is None:
        temp = _num('temp')
    if temp is None:
        temp = _num('temp_c')

    # Vision pieces list extraction (supports list of dicts with x,y,area or ok)
    vision_items = []
    raw_piezas = ns.get('piezas')
    if isinstance(raw_piezas, list):
        ok_ids = set()
        raw_ok = ns.get('piezas_ok')
        if isinstance(raw_ok, list):
            for p in raw_ok:
                if isinstance(p, dict) and 'id' in p:
                    ok_ids.add(p['id'])
        for idx, p in enumerate(raw_piezas[:12]):
            if isinstance(p, dict) and 'x' in p and 'y' in p:
                pid = p.get('id', f'P{idx+1}')
                area = float(p.get('area', 500))
                if ok_ids:
                    is_ok = pid in ok_ids
                else:
                    is_ok = 400 <= area <= 600
                vision_items.append({
                    'id': str(pid),
                    'x': float(p['x']),
                    'y': float(p['y']),
                    'area': area,
                    'ok': bool(is_ok),
                })

    return {
        'tank': {
            'nivel': nivel,
            'temperatura': temp,
            'voltios': _num('voltios'),
            'corriente_ma': _num('corriente_ma'),
            'accion': _str('accion'),
            'estado': _str('estado'),
            'alarma': _bool('alarma'),
        },
        'conveyor': {
            'arrancar': _bool('arrancar'),
            'boton_marcha': _bool('boton_marcha'),
            'puerta_cerrada': _bool('puerta_cerrada'),
            'seta_pulsada': _bool('seta_pulsada'),
            'oee_pct': _num('oee_pct'),
            'alertas': _num('alertas'),
        },
        'modbus': {
            'regs': {str(k): v for k, v in _SIM_STATE['modbus_regs'].items()},
            'coils': {str(k): bool(v) for k, v in _SIM_STATE['modbus_coils'].items()},
        },
        'mqtt': _SIM_STATE['mqtt_messages'][-6:],
        'opcua': {str(k): str(v) for k, v in _SIM_STATE['opcua_nodes'].items()},
        'robot': {
            'x': _SIM_STATE['robot']['x'],
            'y': _SIM_STATE['robot']['y'],
            'z': _SIM_STATE['robot']['z'],
            'pinza_cerrada': _SIM_STATE['robot']['pinza_cerrada'],
            'lleva_pieza': _SIM_STATE['robot']['lleva_pieza'],
            'pieza_pos': _SIM_STATE['robot']['pieza_pos'],
            'destino_pos': _SIM_STATE['robot']['destino_pos'],
            'trayectoria': _SIM_STATE['robot']['trayectoria'][-20:],
            'handshake': {
                'pieza_lista': _SIM_STATE['handshake']['pieza_lista'],
                'robot_ocupado': _SIM_STATE['handshake']['robot_ocupado'],
                'ciclo_fin': _SIM_STATE['handshake']['ciclo_fin'],
            },
        },
        'vision': vision_items,
    }

def _autoquiz_friendly_error(exc):
    etype = type(exc).__name__
    msg = str(exc)
    lineno = getattr(exc, 'lineno', None)
    if lineno is None:
        tb = traceback.extract_tb(exc.__traceback__)
        for frame in reversed(tb):
            if frame.filename == '<tu_codigo>':
                lineno = frame.lineno
                break
    loc = f" (línea {lineno})" if lineno else ""
    hints = {
        'SyntaxError': "Error de escritura (SyntaxError): revisa paréntesis, comillas abiertas/cerradas o los dos puntos ':' al final de if/for/while/def.",
        'IndentationError': "Error de sangría (IndentationError): en Python las líneas dentro de un if, for, while o def deben llevar 4 espacios a la izquierda.",
        'TabError': "Mezcla de tabuladores y espacios: usa siempre 4 espacios para sangrar tus bloques.",
        'NameError': "Nombre desconocido (NameError): esa variable o función no existe todavía. Revisa mayúsculas/minúsculas o si te faltan comillas en un texto.",
        'TypeError': "Tipos incompatibles (TypeError): estás mezclando tipos distintos (por ejemplo sumar un texto con un número). Usa f-strings o convierte con int()/float()/str().",
        'ZeroDivisionError': "División entre cero (ZeroDivisionError): revisa el denominador o protégelo con try/except.",
        'IndexError': "Índice fuera de rango (IndexError): recuerda que en Python las listas empiezan en la posición 0.",
        'KeyError': "Clave o dirección no encontrada (KeyError): revisa el nombre exacto de la clave, registro Modbus o nodo OPC UA.",
        'ValueError': "Valor inválido (ValueError): el dato no tiene el formato esperado para esa operación.",
    }
    tip = hints.get(etype, f"Error de ejecución ({etype}). Revisa la línea indicada.")
    return {
        'type': etype,
        'line': lineno,
        'raw': f"{etype}{loc}: {msg}",
        'friendly': f"{tip}{loc}",
    }

def _autoquiz_run(user_code, test_code):
    _reset_sim_state()
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout, sys.stderr = stdout_buf, stderr_buf

    ns = {'__builtins__': __builtins__}
    error_info = None
    tests = []

    try:
        compiled = compile(user_code, '<tu_codigo>', 'exec')
        exec(compiled, ns)
    except Exception as exc:
        error_info = _autoquiz_friendly_error(exc)
    finally:
        sys.stdout, sys.stderr = old_out, old_err

    user_stdout = stdout_buf.getvalue()
    user_stderr = stderr_buf.getvalue()
    twin_snapshot = _extract_twin_snapshot(ns)

    if error_info is None and test_code and test_code.strip():
        test_ns = {
            '__builtins__': __builtins__,
            'USER_CODE': user_code,
            'USER_NS': ns,
            'USER_STDOUT': user_stdout,
            'SIM_STATE': _SIM_STATE,
            'RESULTS': [],
        }
        def add_check(label, passed, detail=''):
            test_ns['RESULTS'].append({
                'label': str(label),
                'passed': bool(passed),
                'detail': str(detail) if detail else '',
            })
        def run_with_vars(overrides, sim_overrides=None):
            """Re-executes user_code overriding top-level variables and/or simulator state."""
            import ast
            _reset_sim_state()
            if sim_overrides:
                for sk, sv in sim_overrides.items():
                    if isinstance(sv, dict) and isinstance(_SIM_STATE.get(sk), dict):
                        _SIM_STATE[sk].update(sv)
                    else:
                        _SIM_STATE[sk] = sv
            tree = ast.parse(user_code, filename='<tu_codigo>')
            new_body = []
            injected = set()
            for node in tree.body:
                if (
                    isinstance(node, ast.Assign)
                    and len(node.targets) == 1
                    and isinstance(node.targets[0], ast.Name)
                    and node.targets[0].id in overrides
                ):
                    name = node.targets[0].id
                    injected.add(name)
                    assign_node = ast.Assign(
                        targets=[ast.Name(id=name, ctx=ast.Store())],
                        value=ast.parse(repr(overrides[name]), mode='eval').body,
                    )
                    new_body.append(ast.copy_location(assign_node, node))
                else:
                    new_body.append(node)
            for name, val in overrides.items():
                if name not in injected:
                    new_body.insert(0, ast.Assign(
                        targets=[ast.Name(id=name, ctx=ast.Store())],
                        value=ast.parse(repr(val), mode='eval').body,
                    ))
            tree.body = new_body
            ast.fix_missing_locations(tree)
            sim_ns = {'__builtins__': __builtins__}
            sim_buf = io.StringIO()
            o_out, o_err = sys.stdout, sys.stderr
            sys.stdout, sys.stderr = sim_buf, io.StringIO()
            try:
                exec(compile(tree, '<tu_codigo>', 'exec'), sim_ns)
            finally:
                sys.stdout, sys.stderr = o_out, o_err
            return sim_ns, sim_buf.getvalue()

        test_ns['check'] = add_check
        test_ns['run_with_vars'] = run_with_vars
        try:
            exec(compile(test_code, '<tests>', 'exec'), test_ns)
            tests = test_ns['RESULTS']
        except Exception as exc:
            tests = [{
                'label': 'Verificación automática',
                'passed': False,
                'detail': f'Error al comprobar tu código: {type(exc).__name__}: {exc}',
            }]

    return json.dumps({
        'stdout': user_stdout,
        'stderr': user_stderr,
        'error': error_info,
        'tests': tests,
        'twin': twin_snapshot,
    })
`;

let harnessInstalled = false;

self.onmessage = async (event) => {
  const { id, type, code, testCode } = event.data || {};
  try {
    if (type === 'init') {
      await ensurePyodide();
      if (!harnessInstalled) {
        await pyodideInstance.runPythonAsync(HARNESS_PYTHON);
        harnessInstalled = true;
      }
      self.postMessage({ id, type: 'init-done' });
      return;
    }

    if (type === 'run') {
      const py = await ensurePyodide();
      if (!harnessInstalled) {
        await py.runPythonAsync(HARNESS_PYTHON);
        harnessInstalled = true;
      }
      py.globals.set('_aq_user_code', code || '');
      py.globals.set('_aq_test_code', testCode || '');
      const jsonOut = await py.runPythonAsync('_autoquiz_run(_aq_user_code, _aq_test_code)');
      py.globals.delete('_aq_user_code');
      py.globals.delete('_aq_test_code');
      const result = JSON.parse(jsonOut);
      self.postMessage({ id, type: 'run-result', result });
    }
  } catch (err) {
    self.postMessage({
      id,
      type: 'worker-error',
      error: err instanceof Error ? err.message : String(err),
    });
  }
};
