import type { PythonEngineStatus, PythonRunResult } from '../types/python';

const WATCHDOG_TIMEOUT_MS = 5500;

type StatusListener = (status: PythonEngineStatus, message: string) => void;

class PyodideWorkerManager {
  private worker: Worker | null = null;
  private status: PythonEngineStatus = 'idle';
  private statusMessage = 'Python 3 se cargará al pulsar Ejecutar';
  private listeners = new Set<StatusListener>();
  private reqCounter = 0;
  private pending = new Map<
    number,
    {
      resolve: (res: PythonRunResult) => void;
      reject: (err: Error) => void;
      timer: number | null;
    }
  >();

  subscribe(listener: StatusListener): () => void {
    this.listeners.add(listener);
    listener(this.status, this.statusMessage);
    return () => {
      this.listeners.delete(listener);
    };
  }

  getStatus(): { status: PythonEngineStatus; message: string } {
    return { status: this.status, message: this.statusMessage };
  }

  private setStatus(status: PythonEngineStatus, message: string) {
    this.status = status;
    this.statusMessage = message;
    for (const l of this.listeners) {
      l(status, message);
    }
  }

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;
    // Relative path works cleanly on both localhost and GitHub Pages (/PLC-Quiz/)
    const workerUrl = new URL('./pyodide-worker.js', window.location.href);
    const worker = new Worker(workerUrl);

    worker.onmessage = (event: MessageEvent) => {
      const data = event.data ?? {};
      if (data.type === 'status') {
        this.setStatus(data.status as PythonEngineStatus, String(data.message ?? ''));
        return;
      }

      if (data.type === 'init-done') {
        this.setStatus('ready', 'Python 3 listo');
        const entry = this.pending.get(data.id);
        if (entry) {
          if (entry.timer !== null) window.clearTimeout(entry.timer);
          this.pending.delete(data.id);
          entry.resolve({
            stdout: '',
            stderr: '',
            error: null,
            tests: [],
            allPassed: true,
          });
        }
        return;
      }

      if (data.type === 'run-result') {
        this.setStatus('ready', 'Python 3 listo');
        const entry = this.pending.get(data.id);
        if (entry) {
          if (entry.timer !== null) window.clearTimeout(entry.timer);
          this.pending.delete(data.id);
          const raw = data.result as Omit<PythonRunResult, 'allPassed'>;
          const allPassed =
            raw.error === null &&
            (raw.tests.length === 0 || raw.tests.every((t) => t.passed));
          entry.resolve({ ...raw, allPassed });
        }
        return;
      }

      if (data.type === 'worker-error') {
        const msg = String(data.error ?? 'Error al cargar Python en el navegador');
        this.setStatus('error', 'No se pudo cargar Python 3 (requiere conexión a Internet)');
        const entry = this.pending.get(data.id);
        if (entry) {
          if (entry.timer !== null) window.clearTimeout(entry.timer);
          this.pending.delete(data.id);
          entry.resolve({
            stdout: '',
            stderr: '',
            error: {
              type: 'RuntimeLoadError',
              line: null,
              raw: msg,
              friendly:
                'No pudimos inicializar Python 3 en el navegador. Comprueba tu conexión a Internet y vuelve a pulsar Ejecutar (los quizzes guiados siguen funcionando sin conexión).',
            },
            tests: [],
            allPassed: false,
          });
        }
      }
    };

    worker.onerror = (ev) => {
      this.setStatus('error', 'Error en el entorno Python');
      for (const [, entry] of this.pending) {
        if (entry.timer !== null) window.clearTimeout(entry.timer);
        entry.resolve({
          stdout: '',
          stderr: '',
          error: {
            type: 'WorkerError',
            line: null,
            raw: ev.message || 'Worker crashed',
            friendly: 'El entorno de Python se reinició de forma segura. Intenta ejecutar de nuevo.',
          },
          tests: [],
          allPassed: false,
        });
      }
      this.pending.clear();
      this.terminateWorker();
    };

    this.worker = worker;
    return worker;
  }

  private terminateWorker() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }

  /** Preload Pyodide quietly in the background when entering Python OT */
  preload(): void {
    if (typeof window === 'undefined' || this.status === 'ready' || this.status === 'loading') {
      return;
    }
    const worker = this.ensureWorker();
    const id = ++this.reqCounter;
    this.setStatus('loading', 'Cargando Python 3 en el navegador...');
    this.pending.set(id, {
      resolve: () => {},
      reject: () => {},
      timer: null,
    });
    worker.postMessage({ id, type: 'init' });
  }

  /** Emergency stop (Watchdog / user Stop button) */
  stop(): void {
    for (const [, entry] of this.pending) {
      if (entry.timer !== null) window.clearTimeout(entry.timer);
      entry.resolve({
        stdout: '',
        stderr: '',
        error: {
          type: 'WatchdogStop',
          line: null,
          raw: 'Ejecución detenida manualmente.',
          friendly: 'Ejecución detenida. El entorno Python se ha reiniciado limpiamente.',
        },
        tests: [],
        allPassed: false,
        timedOut: true,
      });
    }
    this.pending.clear();
    this.terminateWorker();
    this.setStatus('idle', 'Entorno reiniciado · Pulsa Ejecutar');
  }

  run(code: string, testCode = ''): Promise<PythonRunResult> {
    return new Promise((resolve, reject) => {
      const worker = this.ensureWorker();
      const id = ++this.reqCounter;
      const isAlreadyReady = this.status === 'ready';

      this.setStatus(
        isAlreadyReady ? 'running' : 'loading',
        isAlreadyReady
          ? 'Ejecutando tu código Python...'
          : 'Cargando Python 3 (solo la primera vez)...'
      );

      // Only apply the strict 5.5s infinite-loop Watchdog once Pyodide is loaded
      // (initial WASM download can take several seconds on slow connections).
      const timeoutMs = isAlreadyReady ? WATCHDOG_TIMEOUT_MS : 45000;

      const timer = window.setTimeout(() => {
        const entry = this.pending.get(id);
        if (!entry) return;
        this.pending.delete(id);
        this.terminateWorker();
        this.setStatus('idle', 'Watchdog activado · Entorno reiniciado');
        resolve({
          stdout: '',
          stderr: '',
          error: {
            type: 'WatchdogTimeout',
            line: null,
            raw: isAlreadyReady
              ? 'Timeout after 5.5s (Watchdog triggered)'
              : 'Timeout loading Pyodide runtime',
            friendly: isAlreadyReady
              ? '⏱️ Watchdog activado (5 s): tu código tardó demasiado — normalmente ocurre por un bucle while cuya condición nunca deja de cumplirse. Igual que en un PLC, detuvimos la ejecución para proteger el navegador.'
              : 'La descarga inicial de Python 3 tardó demasiado. Comprueba tu conexión e inténtalo de nuevo.',
          },
          tests: [],
          allPassed: false,
          timedOut: true,
        });
      }, timeoutMs);

      this.pending.set(id, { resolve, reject, timer });
      worker.postMessage({ id, type: 'run', code, testCode });
    });
  }
}

export const pythonRunner = new PyodideWorkerManager();
