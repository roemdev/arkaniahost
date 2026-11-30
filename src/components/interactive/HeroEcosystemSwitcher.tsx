import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, Bot, CheckCircle2, Gamepad2, ShieldCheck, Terminal, Zap } from "lucide-react";
import { SITE, paymenterProductUrl } from "../../config/site";

type Mode = "games" | "bots";

const GAME_PILLS = [
  "Minecraft Java/Bedrock",
  "Project Zomboid",
  "Rust",
  "Palworld",
  "Valheim",
  "ARK",
  "Terraria",
  "CS2",
];

const BOT_RUNTIMES = [
  { name: "Node.js", detail: "discord.js · TS/JS" },
  { name: "Python", detail: "discord.py · Pycord" },
  { name: "Java", detail: "JDA · Lavalink" },
];

export default function HeroEcosystemSwitcher() {
  const [mode, setMode] = useState<Mode>("games");

  return (
    <MotionConfig reducedMotion="user">
      <div className="surface-card rounded-2xl p-5 sm:p-6 border border-white/10 relative overflow-hidden">
        {/* Glow sutil acorde al modo */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl transition-colors duration-500 ${
            mode === "games" ? "bg-coral/20" : "bg-indigo-discord/25"
          }`}
        />

        {/* Selector de modo */}
        <div
          role="tablist"
          aria-label="Tipo de alojamiento"
          className="relative grid grid-cols-2 gap-1.5 rounded-xl bg-bg-subtle/90 p-1.5 border border-white/[0.07] mb-5"
        >
          {(
            [
              { id: "games", label: "Servidores de Juegos", icon: Gamepad2 },
              { id: "bots", label: "Bots de Discord", icon: Bot },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`relative z-10 flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active ? "text-ink-primary" : "text-ink-muted hover:text-ink-secondary"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-mode-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className={`absolute inset-0 rounded-lg -z-10 border ${
                      tab.id === "games"
                        ? "bg-amber-warm/15 border-amber-warm/35"
                        : "bg-indigo-discord/20 border-indigo-discord/40"
                    }`}
                  />
                )}
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Contenido dinámico */}
        <AnimatePresence mode="wait">
          {mode === "games" ? (
            <motion.div
              key="games"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-warm mb-1">
                    <Zap className="w-3.5 h-3.5" />
                    Activación al instante · Pennsylvania
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-ink-primary">
                    Tu servidor listo en minutos
                  </h2>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-[11px] uppercase tracking-wider text-ink-muted">
                    A partir de
                  </span>
                  <span className="font-display text-2xl font-extrabold text-gradient-warm">
                    ${SITE.pricing.gamesFrom}
                    <span className="text-xs font-normal text-ink-muted">/mes</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {GAME_PILLS.map((game) => (
                  <span
                    key={game}
                    className="rounded-lg bg-white/[0.04] border border-white/[0.07] px-2.5 py-1 text-xs text-ink-secondary"
                  >
                    {game}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-ink-secondary pt-1">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-mint shrink-0" />
                  Instalador de mods en 1 clic
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-mint shrink-0" />
                  Backups diarios y subdominio gratis
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-mint shrink-0" />
                  Slots ilimitados según tu plan
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-mint shrink-0" />
                  Migración asistida sin costo
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <a
                  href="/juegos"
                  className="btn-primary flex-1 py-2.5 px-4 rounded-xl text-sm text-center inline-flex items-center justify-center gap-1.5"
                >
                  Explorar juegos
                </a>
                <a
                  href={paymenterProductUrl("minecraft-hosting")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 py-2.5 px-4 rounded-xl text-sm text-center inline-flex items-center justify-center gap-1.5"
                >
                  Ver planes en Mi Espacio
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="bots"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Online 24/7 sin apagados
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-ink-primary">
                    Tu bot siempre prendido
                  </h2>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-[11px] uppercase tracking-wider text-ink-muted">
                    A partir de
                  </span>
                  <span className="font-display text-2xl font-extrabold text-gradient-discord">
                    ${SITE.pricing.botsFrom}
                    <span className="text-xs font-normal text-ink-muted">/mes</span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {BOT_RUNTIMES.map((rt) => (
                  <div
                    key={rt.name}
                    className="rounded-xl bg-bg-subtle/80 border border-white/[0.07] p-3"
                  >
                    <div className="font-display text-sm font-semibold text-ink-primary">
                      {rt.name}
                    </div>
                    <div className="text-[11px] text-ink-muted mt-0.5">{rt.detail}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-bg-subtle border border-white/[0.07] p-3 font-mono text-xs text-ink-secondary space-y-1">
                <div className="flex items-center gap-2 text-indigo-300">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>consola en vivo</span>
                </div>
                <p className="text-mint">[ready] Bot conectado a Discord</p>
                <p className="text-ink-muted">[backup] Copia diaria completada</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <a
                  href="/bots"
                  className="btn-discord flex-1 py-2.5 px-4 rounded-xl text-sm text-center inline-flex items-center justify-center gap-1.5"
                >
                  Ver hosting de Bots
                </a>
                <a
                  href={paymenterProductUrl("discord-bots")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 py-2.5 px-4 rounded-xl text-sm text-center inline-flex items-center justify-center gap-1.5"
                >
                  Contratar en Mi Espacio
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
