import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import {
  GAME_CATEGORIES,
  GAMES_CATALOG,
  getGameCheckoutUrl,
  type GameCategory,
  type GameItem,
} from "../../data/catalog";

interface Props {
  showFilters?: boolean;
  variant?: "bento" | "explorer";
}

function HairlineGameCell({ game }: { game: GameItem }) {
  return (
    <article className="bg-bg-surface hover:bg-bg-elevated transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6 min-w-0">
      <div className="space-y-3">
        <div className="space-y-1">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-ink-primary">
            {game.name}
          </h3>
          <p className="font-mono text-xs text-ink-muted">{game.specs}</p>
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed">
          {game.tagline}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t hairline-border text-xs">
        <span className="text-ink-muted">{game.recommendedFor}</span>

        <a
          href={getGameCheckoutUrl(game.paymenterSlug)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink-primary hover:text-violet-soft font-medium inline-flex items-center gap-1 shrink-0 transition-colors"
        >
          Crear
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}

export default function GameCatalogGrid({
  showFilters = true,
  variant = "explorer",
}: Props) {
  const [category, setCategory] = useState<GameCategory>("todos");
  const [query, setQuery] = useState("");

  const orderedCatalog = useMemo(
    () => [...GAMES_CATALOG].sort((a, b) => a.popularityRank - b.popularityRank),
    []
  );

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orderedCatalog.filter((game) => {
      const matchesCat = category === "todos" || game.category === category;
      const matchesQuery =
        !q ||
        game.name.toLowerCase().includes(q) ||
        game.tagline.toLowerCase().includes(q) ||
        game.editionBadge.toLowerCase().includes(q) ||
        game.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [orderedCatalog, category, query]);

  if (variant === "bento") {
    const [minecraft, ...rest] = orderedCatalog;

    return (
      <div className="space-y-4">
        {/* MINECRAFT */}
        <article className="minimal-card rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl min-w-0">
            <div className="space-y-1">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink-primary">
                {minecraft.name}
              </h3>
              <p className="font-mono text-xs text-violet-soft">
                {minecraft.specs}
              </p>
            </div>

            <p className="text-sm text-ink-secondary leading-relaxed">
              {minecraft.tagline}
            </p>

            <p className="text-xs text-ink-muted pt-0.5">
              {minecraft.highlights.join(" · ")}
            </p>
          </div>

          <a
            href={getGameCheckoutUrl(minecraft.paymenterSlug)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-5 py-2.5 rounded-lg text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shrink-0 self-start lg:self-center"
          >
            Crear servidor
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </article>

        {/* PALWORLD, PROJECT ZOMBOID, ENSHROUDED, HYTALE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] rounded-xl overflow-hidden border hairline-border">
          {rest.map((game) => (
            <HairlineGameCell key={game.id} game={game} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {showFilters && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b hairline-border">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar juegos">
            {GAME_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    active
                      ? "bg-bg-elevated text-ink-primary font-medium"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar juego..."
              aria-label="Buscar juego"
              className="w-full rounded-lg bg-bg-surface border hairline-border pl-8 pr-3 py-2 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-white/25"
            />
          </div>
        </div>
      )}

      {filteredGames.length === 0 ? (
        <div className="minimal-card rounded-xl p-6 text-sm text-ink-secondary">
          No encontramos juegos con ese nombre.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] rounded-xl overflow-hidden border hairline-border">
          {filteredGames.map((game) => (
            <HairlineGameCell key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
