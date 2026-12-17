import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookMarked,
  CheckCircle2,
  CornerDownRight,
  Download,
  Play,
  RotateCcw,
  Square,
  Terminal,
  XCircle,
} from 'lucide-react';
import type { PythonEngineStatus, PythonRunResult, TwinVisualMode } from '../types/python';
import { pythonRunner } from '../utils/pythonRunner';
import { PythonDigitalTwin } from './PythonDigitalTwin';

interface PythonCodeWorkspaceProps {
  code: string;
  onChangeCode: (next: string) => void;
  starterCode: string;
  testCode?: string;
  twinMode?: TwinVisualMode;
  fileName?: string;
  runLabel?: string;
  onOpenCheatsheet?: () => void;
  onRunSuccess?: (result: PythonRunResult) => void;
  onRunError?: () => void;
}

export function PythonCodeWorkspace({
  code,
  onChangeCode,
  starterCode,
  testCode = '',
  twinMode,
  fileName = 'script_python_ot',
  runLabel = 'Ejecutar y comprobar',
  onOpenCheatsheet,
  onRunSuccess,
  onRunError,
}: PythonCodeWorkspaceProps) {
  const editorId = useId();
  const hintId = useId();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [engineStatus, setEngineStatus] = useState<PythonEngineStatus>('idle');
  const [engineMsg, setEngineMsg] = useState('Python 3 se cargará al pulsar Ejecutar');
  const [isExecuting, setIsExecuting] = useState(false);
  const [result, setResult] = useState<PythonRunResult | null>(null);

  useEffect(() => {
    return pythonRunner.subscribe((status, msg) => {
      setEngineStatus(status);
      setEngineMsg(msg);
    });
  }, []);

  // Clear console output cleanly when switching lessons/starter code
  useEffect(() => {
    setResult(null);
  }, [starterCode, testCode]);

  const lineCount = useMemo(() => Math.max(6, code.split('\n').length), [code]);

  const handleRun = async () => {
    if (isExecuting) return;
    setIsExecuting(true);
    try {
      const res = await pythonRunner.run(code, testCode);
      setResult(res);
      if (res.allPassed && (!testCode || res.tests.length > 0)) {
        onRunSuccess?.(res);
      } else if (res.error || (res.tests.length > 0 && !res.allPassed)) {
        onRunError?.();
      }
    } finally {
      setIsExecuting(false);
    }
  };

  const handleDownloadPy = () => {
    const cleanName = fileName.endsWith('.py') ? fileName : `${fileName}.py`;
    const blob = new Blob([code], { type: 'text/x-python;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = cleanName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleInsertIndent = () => {
    const el = textareaRef.current;
    if (!el) {
      onChangeCode(`${code}    `);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = `${code.slice(0, start)}    ${code.slice(end)}`;
    onChangeCode(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + 4, start + 4);
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Ctrl+Enter / Cmd+Enter runs Python (safe across all keyboard layouts & IMEs)
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      void handleRun();
      return;
    }

    // Beginner-friendly auto-indent on plain Enter (IME-safe check including Safari keyCode 229 fallback)
    if (e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
      if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return;
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const before = code.slice(0, start);
      const lineStart = before.lastIndexOf('\n') + 1;
      const currentLine = before.slice(lineStart);
      const indentMatch = currentLine.match(/^(\s*)/);
      const baseIndent = indentMatch ? indentMatch[1] : '';
      const trimmed = currentLine.trimEnd();
      const extraIndent = trimmed.endsWith(':') ? '    ' : '';

      if (baseIndent.length > 0 || extraIndent.length > 0) {
        e.preventDefault();
        const insert = `\n${baseIndent}${extraIndent}`;
        const next = `${before}${insert}${code.slice(end)}`;
        onChangeCode(next);
        const nextPos = start + insert.length;
        window.requestAnimationFrame(() => {
          el.setSelectionRange(nextPos, nextPos);
        });
      }
    }
  };

  const statusTone =
    engineStatus === 'ready'
      ? 'ready'
      : engineStatus === 'error'
        ? 'error'
        : engineStatus === 'loading' || engineStatus === 'running'
          ? 'busy'
          : 'idle';

  return (
    <div className="py-workspace">
      {/* Editor Top Bar */}
      <div className="py-editor-bar">
        <div className="py-engine-pill" data-tone={statusTone}>
          <span className="py-engine-dot" aria-hidden="true" />
          <span>{engineMsg}</span>
        </div>

        <div className="py-editor-tools">
          <button
            type="button"
            className="py-tool-btn"
            onClick={handleInsertIndent}
            title="Insertar 4 espacios de sangría"
          >
            <CornerDownRight size={14} aria-hidden="true" />
            <span>+4 esp</span>
          </button>

          {onOpenCheatsheet && (
            <button
              type="button"
              className="py-tool-btn"
              onClick={onOpenCheatsheet}
              title="Abrir chuleta rápida Python ↔ PLC"
            >
              <BookMarked size={14} aria-hidden="true" />
              <span>Chuleta</span>
            </button>
          )}

          <button
            type="button"
            className="py-tool-btn"
            onClick={handleDownloadPy}
            title="Descargar tu script como archivo .py"
          >
            <Download size={14} aria-hidden="true" />
            <span>.py</span>
          </button>

          <button
            type="button"
            className="py-tool-btn"
            onClick={() => {
              onChangeCode(starterCode);
              setResult(null);
            }}
            title="Restaurar código inicial"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reiniciar</span>
          </button>
        </div>
      </div>

      {(engineStatus === 'loading' || isExecuting) && (
        <div className="py-loading-bar">
          <progress
            className="py-progress"
            aria-label="Cargando o ejecutando código Python 3"
          />
        </div>
      )}

      {/* Code Editor */}
      <div className="py-editor-shell">
        <label htmlFor={editorId} className="visually-hidden">
          Editor de código Python 3
        </label>
        <p id={hintId} className="py-editor-hint">
          Pulsa <kbd>Ctrl</kbd>+<kbd>Enter</kbd> para ejecutar · Tras <code>:</code> el editor añade 4 espacios automáticamente.
        </p>

        <div className="py-editor-grid">
          <div className="py-gutter" aria-hidden="true">
            {Array.from({ length: lineCount }, (_, idx) => (
              <span key={idx + 1}>{idx + 1}</span>
            ))}
          </div>

          <textarea
            ref={textareaRef}
            id={editorId}
            aria-describedby={hintId}
            className="py-textarea"
            value={code}
            onChange={(e) => onChangeCode(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={Math.max(8, Math.min(18, lineCount + 1))}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="py-run-bar">
        <button
          type="button"
          className="btn-3d btn-3d--green"
          onClick={() => void handleRun()}
          disabled={isExecuting}
        >
          <Play size={17} aria-hidden="true" fill="currentColor" />
          <span>{isExecuting ? 'Ejecutando…' : runLabel}</span>
        </button>

        {isExecuting && (
          <button
            type="button"
            className="btn-3d btn-3d--rose"
            onClick={() => {
              pythonRunner.stop();
              setIsExecuting(false);
            }}
          >
            <Square size={15} aria-hidden="true" fill="currentColor" />
            <span>Detener</span>
          </button>
        )}
      </div>

      {/* Live Mini Digital Twin */}
      {twinMode && <PythonDigitalTwin mode={twinMode} twin={result?.twin} />}

      {/* Console Output & Automated Checks */}
      <div className="py-console" aria-live="polite" aria-atomic="false">
        <div className="py-console__head">
          <Terminal size={15} aria-hidden="true" />
          <span>Consola Python 3</span>
        </div>

        {!result ? (
          <p className="py-console__empty">
            Aquí verás lo que imprima tu código con <code>print(...)</code> y la corrección automática paso a paso.
          </p>
        ) : (
          <div className="py-console__body">
            {result.stdout.trim().length > 0 && (
              <pre className="py-console__stdout">{result.stdout}</pre>
            )}

            {result.stdout.trim().length === 0 && !result.error && (
              <p className="py-console__empty">(El código se ejecutó sin imprimir texto en consola)</p>
            )}

            {result.error && (
              <div className="py-error-box">
                <div className="py-error-box__title">
                  <AlertCircle size={18} aria-hidden="true" />
                  <strong>{result.error.friendly}</strong>
                </div>
                <code className="py-error-box__raw">{result.error.raw}</code>
              </div>
            )}

            {result.tests.length > 0 && (
              <ul className="py-tests-list" aria-label="Comprobaciones automáticas del reto">
                {result.tests.map((t, idx) => (
                  <li
                    key={idx}
                    className={`py-test-item ${t.passed ? 'py-test-item--pass' : 'py-test-item--fail'}`}
                  >
                    {t.passed ? (
                      <CheckCircle2 size={17} aria-hidden="true" />
                    ) : (
                      <XCircle size={17} aria-hidden="true" />
                    )}
                    <div>
                      <strong>
                        {t.passed ? 'Superado: ' : 'Pendiente: '}
                        {t.label}
                      </strong>
                      {!t.passed && t.detail && <p>{t.detail}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
