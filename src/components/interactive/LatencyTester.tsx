import { useState } from "react";
import { Play, RefreshCw } from "lucide-react";
import { SITE } from "../../config/site";

interface PingResult {
  averageMs: number;
  minMs: number;
  maxMs: number;
}

interface Props {
  wsEndpoint?: string;
  nodeLabel?: string;
}

function measureWebSocketRtt(wsUrl: string): Promise<number[]> {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const totalPings = 5;
    const totalWarmups = 2;
    const samples: number[] = [];
    let warmupsDone = 0;
    let sentAt = 0;
    let settled = false;

    const timeout = setTimeout(() => {
      if (!settled) {
        settled = true;
        ws.close();
        reject(new Error("Tiempo de espera agotado."));
      }
    }, 5000);

    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
      fn();
    };

    const sendNext = () => {
      sentAt = performance.now();
      ws.send(warmupsDone < totalWarmups ? `w:${warmupsDone}` : `p:${samples.length}`);
    };

    ws.onopen = () => sendNext();

    ws.onmessage = () => {
      const elapsed = Math.max(1, Math.round(performance.now() - sentAt));
      if (warmupsDone < totalWarmups) {
        warmupsDone += 1;
        sendNext();
        return;
      }
      samples.push(elapsed);
      if (samples.length < totalPings) {
        sendNext();
      } else {
        finish(() => resolve(samples));
      }
    };

    ws.onerror = () => finish(() => reject(new Error("No se pudo conectar.")));
    ws.onclose = () => {
      if (!settled) finish(() => reject(new Error("Conexión cerrada.")));
    };
  });
}

function latencyLabel(ms: number): string {
  if (ms <= 75) return "Conexión muy rápida";
  if (ms <= 135) return "Conexión buena";
  return "Conexión aceptable";
}

export default function LatencyTester({
  wsEndpoint = SITE.pingWsEndpoint,
  nodeLabel = SITE.pingNodeLabel,
}: Props) {
  const [status, setStatus] = useState<"idle" | "measuring" | "done" | "error">("idle");
  const [result, setResult] = useState<PingResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function measureLatency() {
    if (!wsEndpoint.trim()) return;
    setStatus("measuring");
    setErrorMsg("");

    try {
      const samples = await measureWebSocketRtt(wsEndpoint);
      const sorted = [...samples].sort((a, b) => a - b);
      const averageMs = sorted[Math.floor(sorted.length / 2)];
      const minMs = sorted[0];
      const maxMs = sorted[sorted.length - 1];
      setResult({ averageMs, minMs, maxMs });
      setStatus("done");
    } catch {
      setErrorMsg("No pudimos comprobar la velocidad desde este navegador en este momento.");
      setStatus("error");
    }
  }

  return (
    <div className="minimal-card rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <p className="text-xs text-ink-muted">{nodeLabel}</p>
        <h3 className="font-display text-base font-semibold text-ink-primary">
          Comprueba qué tan rápida será tu conexión
        </h3>

        {status === "error" ? (
          <p className="text-xs text-coral">{errorMsg}</p>
        ) : result && status === "done" ? (
          <p className="text-xs text-ink-secondary">
            Tu ping: <strong className="font-mono text-mint">{result.averageMs} ms</strong> ·{" "}
            {latencyLabel(result.averageMs)}{" "}
            <span className="text-ink-muted">
              (entre {result.minMs} ms y {result.maxMs} ms)
            </span>
          </p>
        ) : (
          <p className="text-xs text-ink-muted">
            {status === "measuring"
              ? "Midiendo velocidad..."
              : "Mide el tiempo de respuesta real desde tu casa hasta nuestros servidores."}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={measureLatency}
        disabled={status === "measuring"}
        className="btn-secondary px-4 py-2 rounded-lg text-xs inline-flex items-center gap-2 cursor-pointer shrink-0 self-start sm:self-center disabled:opacity-60"
      >
        {status === "measuring" ? (
          <>
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Midiendo...
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5" />
            {status === "done" ? "Probar otra vez" : "Probar mi conexión"}
          </>
        )}
      </button>
    </div>
  );
}
