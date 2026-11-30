import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { Activity, AlertCircle, MapPin, Play, RefreshCw, Wifi } from "lucide-react";
import { SITE } from "../../config/site";

interface PingResult {
  averageMs: number;
  minMs: number;
  maxMs: number;
  jitterMs: number;
  samples: number[];
}

interface Props {
  wsEndpoint?: string;
  nodeLabel?: string;
}

function getPingQuality(ms: number): { label: string; color: string; hint: string } {
  if (ms <= 75) {
    return {
      label: "Latencia excelente",
      color: "text-mint",
      hint: "Ideal para PvP competitivo, wipes en Rust, CS2 y Minecraft con modpacks.",
    };
  }
  if (ms <= 135) {
    return {
      label: "Muy buena conexión",
      color: "text-amber-warm",
      hint: "Súper fluido para survival, Project Zomboid, Palworld, Valheim y comunidades de toda América.",
    };
  }
  return {
    label: "Conexión estable",
    color: "text-coral",
    hint: "Totalmente jugable en survival y co-op; considera cable Ethernet si buscas PvP exigente.",
  };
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
        reject(new Error("Tiempo de espera agotado al conectar con el nodo."));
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

    ws.onopen = () => {
      // Descartamos 2 paquetes de warm-up para calentar el túnel Nginx -> Node
      sendNext();
    };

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

    ws.onerror = () => {
      finish(() => reject(new Error("No se pudo abrir la conexión WebSocket con el nodo.")));
    };

    ws.onclose = () => {
      if (!settled) {
        finish(() => reject(new Error("La conexión WebSocket se cerró antes de completar la prueba.")));
      }
    };
  });
}

export default function LatencyTester({
  wsEndpoint = SITE.pingWsEndpoint,
  nodeLabel = SITE.pingNodeLabel,
}: Props) {
  const [status, setStatus] = useState<"idle" | "measuring" | "done" | "error">("idle");
  const [result, setResult] = useState<PingResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const isConfigured = wsEndpoint.trim().length > 0;

  async function measureLatency() {
    if (!isConfigured) return;
    setStatus("measuring");
    setErrorMsg("");

    try {
      const samples = await measureWebSocketRtt(wsEndpoint);
      const sorted = [...samples].sort((a, b) => a - b);
      // Mediana para evitar que un micro-pico puntual del navegador distorsione el ping real
      const medianMs = sorted[Math.floor(sorted.length / 2)];
      const minMs = sorted[0];
      const maxMs = sorted[sorted.length - 1];
      const jitterMs = Math.round(maxMs - minMs);

      setResult({ averageMs: medianMs, minMs, maxMs, jitterMs, samples });
      setStatus("done");
    } catch {
      setErrorMsg(
        "No pudimos completar la medición WebSocket desde tu navegador. Verifica tu conexión o inténtalo de nuevo.",
      );
      setStatus("error");
    }
  }

  const quality = result ? getPingQuality(result.averageMs) : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="surface-card rounded-2xl p-6 sm:p-8 border border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Información izquierda */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-mint/10 border border-mint/25 px-3 py-1 text-xs font-medium text-mint">
              <MapPin className="w-3.5 h-3.5" />
              Servidor en {SITE.location}
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-primary">
              Mide cuánto ping tienes antes de contratar
            </h2>

            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Haz la prueba directo desde tu navegador hacia nuestro servidor en Pennsylvania para saber cómo te va a ir la conexión.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {isConfigured ? (
                <button
                  type="button"
                  onClick={measureLatency}
                  disabled={status === "measuring"}
                  className="btn-primary px-5 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {status === "measuring" ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Midiendo 5 paquetes...
                    </>
                  ) : status === "done" ? (
                    <>
                      <RefreshCw className="w-4 h-4" />
                      Volver a medir ping
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Probar mi ping ahora
                    </>
                  )}
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 py-2.5 text-xs sm:text-sm text-ink-secondary">
                  <Wifi className="w-4 h-4 text-amber-warm shrink-0" />
                  <span>Monitor de latencia en vivo activándose muy pronto.</span>
                </div>
              )}
            </div>
          </div>

          {/* Tarjeta visual de resultado */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-bg-subtle border border-white/[0.08] p-6 space-y-5">
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5 font-medium text-ink-secondary">
                  <Activity className="w-4 h-4 text-amber-warm" />
                  Monitor de Latencia (US-East)
                </span>
                <span className="font-mono">{nodeLabel}</span>
              </div>

              {status === "error" && (
                <div className="rounded-xl bg-coral/10 border border-coral/30 p-4 flex items-start gap-2.5 text-xs text-coral">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {result && quality ? (
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className={`font-display text-5xl font-extrabold ${quality.color}`}>
                        {result.averageMs}
                      </span>
                      <span className="text-sm text-ink-muted ml-1.5">ms</span>
                    </div>
                    <span className={`text-xs font-semibold ${quality.color}`}>{quality.label}</span>
                  </div>

                  {/* Barras animadas por muestra */}
                  <div className="grid grid-cols-5 gap-2 items-end h-14 pt-2">
                    {result.samples.map((sample, idx) => {
                      const heightPct = Math.min(100, Math.max(22, Math.round((sample / 160) * 100)));
                      return (
                        <div key={idx} className="flex flex-col items-center gap-1 h-full justify-end">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${heightPct}%` }}
                            transition={{ duration: 0.35, delay: idx * 0.05 }}
                            className="w-full rounded-t-md bg-gradient-to-t from-amber-warm/50 to-mint/80"
                          />
                          <span className="font-mono text-[10px] text-ink-muted">{sample}ms</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/[0.06] text-center">
                    <div>
                      <span className="block text-[10px] text-ink-muted uppercase">Mínimo</span>
                      <span className="font-mono text-sm font-semibold text-ink-primary">
                        {result.minMs} ms
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-ink-muted uppercase">Máximo</span>
                      <span className="font-mono text-sm font-semibold text-ink-primary">
                        {result.maxMs} ms
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-ink-muted uppercase">Jitter</span>
                      <span className="font-mono text-sm font-semibold text-ink-primary">
                        ±{result.jitterMs} ms
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-ink-secondary leading-relaxed">{quality.hint}</p>
                </div>
              ) : (
                <div className="py-4 space-y-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-ink-primary">
                      {status === "measuring" ? "..." : "-- ms"}
                    </span>
                    <span className="text-xs text-ink-muted">
                      {isConfigured
                        ? status === "measuring"
                          ? "Midiendo 1-RTT real por WebSocket"
                          : "Pulsa “Probar mi ping ahora”"
                        : "Enlace WebSocket pendiente"}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-ink-muted">
                    <div className="flex justify-between py-1.5 border-b border-white/[0.05]">
                      <span>Ubicación física</span>
                      <span className="text-ink-secondary font-medium">Pennsylvania, USA</span>
                    </div>
                    <div className="flex justify-between py-1.5 border-b border-white/[0.05]">
                      <span>Hardware de red</span>
                      <span className="text-ink-secondary font-medium">Intel + SSD Dedicado</span>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <span>Uptime objetivo</span>
                      <span className="text-mint font-medium">99% SLA Garantizado</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
