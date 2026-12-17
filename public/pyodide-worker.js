/* eslint-disable no-restricted-globals */
// Isolated Web Worker running real Python 3 (Pyodide WebAssembly) on demand.
// Keeping execution in a worker prevents infinite loops from freezing the UI
// and allows an instant PLC-style Watchdog kill switch.

const PYODIDE_BASE = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/';
let pyodideInstance = null;
let loadPromise = null;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (!loadPromise) {
    loadPromise = (async () => {
      self.postMessage({ type: 'status', status: 'loading', message: 'Descargando intérprete Python 3 (solo la primera vez)...' });
      importScripts(PYODIDE_BASE + 'pyodide.js');
      self.postMessage({ type: 'status', status: 'loading', message: 'Inicializando entorno Python OT...' });
      pyodideInstance = await self.loadPyodide({ indexURL: PYODIDE_BASE });
      self.postMessage({ type: 'status', status: 'ready', message: 'Python 3 listo' });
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
import traceback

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
        'SyntaxError': "Error de escritura (SyntaxError): revisa paréntesis, comillas abiertas/cerradas o los dos puntos ':' al final de if/for/while.",
        'IndentationError': "Error de sangría (IndentationError): en Python las líneas dentro de un if, for o while deben llevar 4 espacios a la izquierda.",
        'TabError': "Mezcla de tabuladores y espacios: usa siempre 4 espacios para sangrar tus bloques.",
        'NameError': "Nombre desconocido (NameError): esa variable o función no existe todavía. Revisa mayúsculas/minúsculas o si te faltan comillas en un texto.",
        'TypeError': "Tipos incompatibles (TypeError): estás mezclando tipos distintos (por ejemplo sumar un texto con un número). Usa f-strings o convierte con int()/float()/str().",
        'ZeroDivisionError': "División entre cero (ZeroDivisionError): revisa el denominador de tu operación.",
        'IndexError': "Índice fuera de rango (IndexError): recuerda que en Python las listas empiezan en la posición 0.",
        'KeyError': "Clave no encontrada en el diccionario (KeyError): revisa el nombre exacto de la clave entre comillas.",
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

    if error_info is None and test_code and test_code.strip():
        test_ns = {
            '__builtins__': __builtins__,
            'USER_CODE': user_code,
            'USER_NS': ns,
            'USER_STDOUT': user_stdout,
            'RESULTS': [],
        }
        def add_check(label, passed, detail=''):
            test_ns['RESULTS'].append({
                'label': str(label),
                'passed': bool(passed),
                'detail': str(detail) if detail else '',
            })
        def run_with_vars(overrides):
            """Re-executes user_code while overriding initial top-level assignments for specific variables."""
            import ast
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
