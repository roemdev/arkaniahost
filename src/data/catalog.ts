import { paymenterProductUrl, SITE } from "../config/site";

export type GameCategory = "todos" | "voxel" | "survival";

export type GameAccent = "emerald" | "cyan" | "rose" | "indigo" | "violet";

export interface GameItem {
  id: string;
  popularityRank: number;
  name: string;
  shortName: string;
  editionBadge: string;
  category: Exclude<GameCategory, "todos">;
  categoryLabel: string;
  accent: GameAccent;
  paymenterSlug: string;
  specs: string;
  tagline: string;
  highlights: string[];
  recommendedFor: string;
  isPrimaryFocus?: boolean;
}

export interface BotRuntime {
  id: string;
  name: string;
  description: string;
  commandHint: string;
}

export interface BotUseCase {
  title: string;
  ramBadge: string;
  description: string;
  includes: string[];
  paymenterSlug: string;
}

export const GAME_CATEGORIES: { id: GameCategory; label: string }[] = [
  { id: "todos", label: "Todos (5)" },
  { id: "voxel", label: "Construcción y Aventura" },
  { id: "survival", label: "Supervivencia en grupo" },
];

/**
 * Catálogo ordenado por popularidad:
 * 1. Minecraft (enfoque principal)
 * 2. Palworld
 * 3. Project Zomboid
 * 4. Enshrouded
 * 5. Hytale
 */
export const GAMES_CATALOG: GameItem[] = [
  {
    id: "minecraft",
    popularityRank: 1,
    name: "Minecraft Java & Bedrock",
    shortName: "Minecraft",
    editionBadge: "PC, celular y consolas",
    category: "voxel",
    categoryLabel: "Construcción y Aventura",
    accent: "emerald",
    paymenterSlug: "minecraft-hosting",
    specs: `${SITE.freeSpecs.gameVCores} vCores CPU · ${SITE.freeSpecs.gameRamGb} GB RAM`,
    tagline:
      "Nuestra especialidad. Juega en Java o Bedrock con tus amigos, instala mods o plugins sin complicarte, mira tu mundo en un mapa 3D y detecta fácil si algún mod da problemas.",
    highlights: ["Mods y plugins fáciles", "Mapa 3D del mundo", "Detector de errores"],
    recommendedFor: "Supervivencia entre amigos, mods o minijuegos",
    isPrimaryFocus: true,
  },
  {
    id: "palworld",
    popularityRank: 2,
    name: "Palworld",
    shortName: "Palworld",
    editionBadge: "Mundo abierto en grupo",
    category: "survival",
    categoryLabel: "Supervivencia en grupo",
    accent: "cyan",
    paymenterSlug: "palworld-hosting",
    specs: `${SITE.freeSpecs.gameVCores} vCores CPU · ${SITE.freeSpecs.gameRamGb} GB RAM`,
    tagline:
      "Tu mundo abierto encendido las 24 horas para capturar Pals y construir bases, sin depender de que el dueño de la partida tenga su PC prendido.",
    highlights: ["Siempre abierto 24/7", "Ajustes fáciles desde la web", "Copias de seguridad"],
    recommendedFor: "Grupos de 2 a 8 jugadores",
  },
  {
    id: "pz",
    popularityRank: 3,
    name: "Project Zomboid",
    shortName: "Project Zomboid",
    editionBadge: "Supervivencia zombie",
    category: "survival",
    categoryLabel: "Supervivencia en grupo",
    accent: "rose",
    paymenterSlug: "pz-hosting",
    specs: `${SITE.freeSpecs.gameVCores} vCores CPU · ${SITE.freeSpecs.gameRamGb} GB RAM`,
    tagline:
      "Añade mods de Steam en pocos clics, cambia las reglas de la partida a tu gusto y controla quién puede entrar con lista privada de jugadores.",
    highlights: ["Mods de Steam en 1 clic", "Lista privada de amigos", "Reglas a tu medida"],
    recommendedFor: "Partidas largas con amigos",
  },
  {
    id: "enshrouded",
    popularityRank: 4,
    name: "Enshrouded",
    shortName: "Enshrouded",
    editionBadge: "RPG de aventura",
    category: "survival",
    categoryLabel: "Supervivencia en grupo",
    accent: "indigo",
    paymenterSlug: "enshrouded-hosting",
    specs: `${SITE.freeSpecs.gameVCores} vCores CPU · ${SITE.freeSpecs.gameRamGb} GB RAM`,
    tagline:
      "Un mundo compartido que sigue disponible para todo tu escuadrón. Si ya empezaste una partida en tu PC, puedes subirla para seguirla aquí.",
    highlights: ["Sube tu partida guardada", "Avance compartido", "Copias de seguridad"],
    recommendedFor: "Escuadrones de 4 a 8 jugadores",
  },
  {
    id: "hytale",
    popularityRank: 5,
    name: "Hytale",
    shortName: "Hytale",
    editionBadge: "Aventura y mods",
    category: "voxel",
    categoryLabel: "Construcción y Aventura",
    accent: "violet",
    paymenterSlug: "hytale-hosting",
    specs: `${SITE.freeSpecs.gameVCores} vCores CPU · ${SITE.freeSpecs.gameRamGb} GB RAM`,
    tagline:
      "Espacio preparado para mundos de aventura cooperativa, mapas personalizados y mods, manejado por completo desde una página web muy fácil.",
    highlights: ["Listo para mods y mundos", "Dirección fácil de compartir", "Control desde el navegador"],
    recommendedFor: "Grupos de aventura y comunidad",
  },
];

export const BOT_RUNTIMES: BotRuntime[] = [
  {
    id: "nodejs",
    name: "Node.js",
    description: "Ideal para la mayoría de bots modernos de Discord. Subes tus archivos desde la web y listo.",
    commandHint: "JavaScript / TypeScript",
  },
  {
    id: "python",
    name: "Python",
    description: "Perfecto para bots hechos en Python. Instala tus librerías automáticamente al encender.",
    commandHint: "Python 3",
  },
  {
    id: "java",
    name: "Java",
    description: "Excelente para bots compilados o conectados directamente al chat de tu servidor de Minecraft.",
    commandHint: "Archivos .jar",
  },
];

export const BOT_USE_CASES: BotUseCase[] = [
  {
    title: "Bot sencillo 24/7",
    ramBadge: "256 MB RAM",
    description: "Para mensajes de bienvenida, comandos básicos, roles o avisos en tu servidor.",
    includes: ["256 MB de RAM", "Node.js, Python o Java", "Control desde el navegador"],
    paymenterSlug: "discord-bots",
  },
  {
    title: "Moderación y tickets",
    ramBadge: "256 MB RAM",
    description: "Suficiente para automatizar moderación, tickets de ayuda y comandos de tu comunidad.",
    includes: ["256 MB de RAM", "Copias de seguridad", "Se reinicia solo si se cierra"],
    paymenterSlug: "discord-bots",
  },
  {
    title: "Conectado a tu juego",
    ramBadge: "256 MB RAM",
    description: "En el mismo lugar que tu servidor de Minecraft para conectar el chat con Discord.",
    includes: ["Te ayudamos a pasarlo", "Ayuda en menos de 15 min", "Activación rápida"],
    paymenterSlug: "discord-bots",
  },
];

export function getGameCheckoutUrl(slug: string): string {
  return paymenterProductUrl(slug);
}
