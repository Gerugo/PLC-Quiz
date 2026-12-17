import { HmiDialog } from './HmiDialog';

interface PythonCheatsheetDialogProps {
  open: boolean;
  onClose: () => void;
}

export function PythonCheatsheetDialog({ open, onClose }: PythonCheatsheetDialogProps) {
  return (
    <HmiDialog
      open={open}
      title="Chuleta de Bolsillo · Python ↔ PLC"
      subtitle="Referencia rápida para tener a mano sin perder tu código"
      onClose={onClose}
    >
      <div className="py-cheat-stack">
        <div className="py-cheat-table-wrap">
          <table className="py-cheat-table">
            <caption>Equivalencias rápidas entre Python 3 y PLC (IEC 61131-3 ST/SCL)</caption>
            <thead>
              <tr>
                <th scope="col">Concepto</th>
                <th scope="col">Python 3</th>
                <th scope="col">PLC (ST / SCL)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Booleano</td>
                <td><code>True</code> / <code>False</code></td>
                <td><code>BOOL</code></td>
              </tr>
              <tr>
                <td>Entero / Registro</td>
                <td><code>int</code> (<code>685</code>)</td>
                <td><code>INT</code> / <code>WORD</code></td>
              </tr>
              <tr>
                <td>Decimal (punto)</td>
                <td><code>float</code> (<code>24.5</code>)</td>
                <td><code>REAL</code></td>
              </tr>
              <tr>
                <td>Texto HMI</td>
                <td><code>str</code> (<code>"AUTO"</code>)</td>
                <td><code>STRING</code></td>
              </tr>
              <tr>
                <td>Asignar vs Comparar</td>
                <td><code>=</code> / <code>==</code></td>
                <td><code>:=</code> / <code>=</code></td>
              </tr>
              <tr>
                <td>Puertas lógicas</td>
                <td><code>and</code>, <code>or</code>, <code>not</code></td>
                <td><code>AND</code>, <code>OR</code>, <code>NOT</code></td>
              </tr>
              <tr>
                <td>Bloque reutilizable</td>
                <td><code>def fn(x): return ...</code></td>
                <td><code>FUNCTION (FC)</code></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="py-cheat-cards">
          <div className="py-cheat-card">
            <strong>Mostrar mensajes y f-strings</strong>
            <pre><code>{`temp = 68.5\nprint(f"Horno: {temp} C")`}</code></pre>
          </div>

          <div className="py-cheat-card">
            <strong>Escalado 4–20 mA (0–100 %)</strong>
            <pre><code>{`pct = round(((ma - 4) / 16) * 100, 1)`}</code></pre>
          </div>

          <div className="py-cheat-card">
            <strong>Decisiones (4 espacios tras :)</strong>
            <pre><code>{`if ma < 4:\n    estado = "HILO ROTO"\nelif ma > 20:\n    estado = "SOBRECARGA"\nelse:\n    estado = "OK"`}</code></pre>
          </div>

          <div className="py-cheat-card">
            <strong>Listas, bucles y diccionarios</strong>
            <pre><code>{`lista.append(valor)\nfor x in lista:\n    total += 1\ntag = {"rpm": 1500}\ntag["rpm"] = 1800`}</code></pre>
          </div>

          <div className="py-cheat-card">
            <strong>Simulador planta_sim (Fase 2)</strong>
            <pre><code>{`import planta_sim\nplc = planta_sim.ModbusPLC()\nplc.leer_registro(40001)\nplc.escribir_coil(1, True)\nbroker = planta_sim.BrokerMQTT()\nbroker.publicar("topic", {"ok": True}, qos=1)\nopc = planta_sim.ServidorOPCUA()\nopc.leer_nodo("ns=2;s=Motor1.RPM")\nrobot = planta_sim.RobotCelda()\nrobot.mover(60, 130, 10)`}</code></pre>
          </div>
        </div>
      </div>
    </HmiDialog>
  );
}
