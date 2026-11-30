import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { FolderOpen, HardDriveDownload, Terminal, Wand2 } from "lucide-react";

interface Props {
  panelImageSrc: string;
}

const FEATURES = [
  {
    id: "mods",
    title: "Instalador en 1 clic",
    desc: "Cambia entre Paper, Fabric, Forge o mete mods de Workshop sin pelearte con carpetas ocultas.",
    icon: Wand2,
    tag: "Mods y Plugins",
  },
  {
    id: "console",
    title: "Consola en vivo",
    desc: "Revisa errores al instante, manda comandos y mira cuánta RAM o CPU consume tu server.",
    icon: Terminal,
    tag: "Tiempo Real",
  },
  {
    id: "backups",
    title: "Backups diarios",
    desc: "Si un mod rompe el mundo o alguien borró algo, restauras la copia de ayer con un clic.",
    icon: HardDriveDownload,
    tag: "Respaldos",
  },
  {
    id: "files",
    title: "Archivos web y SFTP",
    desc: "Edita configuraciones en el navegador o sube mundos pesados por FileZilla cuando quieras.",
    icon: FolderOpen,
    tag: "Archivos",
  },
] as const;

export default function PanelShowcase({ panelImageSrc }: Props) {
  const [activeId, setActiveId] = useState<(typeof FEATURES)[number]["id"]>("mods");
  const activeFeature = FEATURES.find((f) => f.id === activeId) ?? FEATURES[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Lista interactiva */}
        <div className="lg:col-span-5 space-y-3">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            const active = feat.id === activeId;
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => setActiveId(feat.id)}
                className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer relative ${
                  active
                    ? "bg-bg-elevated border-amber-warm/40 shadow-lg"
                    : "bg-bg-surface/60 border-white/[0.06] hover:border-white/[0.15]"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      active
                        ? "bg-amber-warm/20 text-amber-warm"
                        : "bg-white/[0.05] text-ink-muted"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-bold text-ink-primary">
                        {feat.title}
                      </h3>
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.05] text-ink-muted">
                        {feat.tag}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed mt-1">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Captura del panel */}
        <div className="lg:col-span-7">
          <div className="surface-card rounded-2xl p-3 sm:p-4 border border-white/10 overflow-hidden">
            <div className="flex items-center justify-between px-2 pb-3 text-xs text-ink-muted">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-coral/70"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-warm/70"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-mint/70"></span>
                <span className="ml-2 font-mono text-[11px] text-ink-secondary">
                  panel.arkaniahost.xyz
                </span>
              </div>
              <motion.span
                key={activeFeature.id}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[11px] font-medium text-amber-warm"
              >
                {activeFeature.tag}
              </motion.span>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-white/[0.08] bg-bg-subtle">
              <img
                src={panelImageSrc}
                alt="Vista del Panel Pterodactyl personalizado de ArkaniaHost"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
