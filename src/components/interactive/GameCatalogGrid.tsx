import { useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, Check, Search, Sparkles } from "lucide-react";
import {
  GAME_CATEGORIES,
  GAMES_CATALOG,
  getGameCheckoutUrl,
  type GameCategory,
} from "../../data/catalog";

interface Props {
  limit?: number;
  showFilters?: boolean;
}

const ACCENT_STYLES = {
  amber: {
    badge: "bg-amber-warm/15 text-amber-warm border-amber-warm/30",
    glow: "group-hover:border-amber-warm/40",
  },
  coral: {
    badge: "bg-coral/15 text-coral border-coral/30",
    glow: "group-hover:border-coral/40",
  },
  mint: {
    badge: "bg-mint/15 text-mint border-mint/30",
    glow: "group-hover:border-mint/40",
  },
  indigo: {
    badge: "bg-indigo-discord/15 text-indigo-300 border-indigo-discord/30",
    glow: "group-hover:border-indigo-discord/40",
  },
} as const;

export default function GameCatalogGrid({ limit, showFilters = true }: Props) {
  const [category, setCategory] = useState<GameCategory>("todos");
  const [query, setQuery] = useState("");

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = GAMES_CATALOG.filter((game) => {
      const matchesCat = category === "todos" || game.category === category;
      const matchesQuery =
        !q ||
        game.name.toLowerCase().includes(q) ||
        game.tagline.toLowerCase().includes(q) ||
        game.features.some((f) => f.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
    return limit ? list.slice(0, limit) : list;
  }, [category, query, limit]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-8">
        {showFilters && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrar juegos">
              {GAME_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.id)}
                    className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "text-ink-primary"
                        : "text-ink-muted hover:text-ink-secondary bg-white/[0.03] border border-white/[0.06]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="games-filter-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-amber-warm/15 border border-amber-warm/35 -z-10"
                      />
                    )}
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar juego o mod (ej. Rust, Forge)..."
                aria-label="Buscar juego en el catálogo"
                className="w-full rounded-xl bg-bg-surface border border-white/[0.09] pl-10 pr-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-amber-warm/50 transition-colors"
              />
            </div>
          </div>
        )}

        {filteredGames.length === 0 ? (
          <div className="surface-card rounded-2xl p-10 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-ink-primary">
              No vimos ese juego en la lista
            </p>
            <p className="text-sm text-ink-secondary max-w-md mx-auto">
              Pregúntanos por Discord o en Mi Espacio: si corre en Pterodactyl, lo podemos preparar.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredGames.map((game) => {
                const styles = ACCENT_STYLES[game.accentColor];
                return (
                  <motion.article
                    key={game.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className={`group surface-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 ${styles.glow} hover:-translate-y-1`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div>
                          <h3 className="font-display text-xl font-bold text-ink-primary">
                            {game.name}
                          </h3>
                          <p className="text-xs text-ink-muted mt-0.5">{game.recommendedFor}</p>
                        </div>

                        {game.badge && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold shrink-0 ${styles.badge}`}
                          >
                            <Sparkles className="w-3 h-3" />
                            {game.badge}
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-ink-secondary leading-relaxed mb-5">
                        {game.tagline}
                      </p>

                      <ul className="space-y-2.5 mb-6">
                        {game.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-xs text-ink-secondary">
                            <Check className="w-4 h-4 text-mint shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-ink-muted">
                          A partir de
                        </span>
                        <span className="font-display text-2xl font-extrabold text-ink-primary">
                          ${game.startingPrice}
                          <span className="text-xs font-normal text-ink-muted"> USD/mes</span>
                        </span>
                      </div>

                      <a
                        href={getGameCheckoutUrl(game.paymenterSlug)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary px-4 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0"
                      >
                        Ver planes
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
