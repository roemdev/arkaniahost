import { paymenterProductUrl, SITE } from "../config/site";

export type GameCategory = "todos" | "sandbox" | "survival" | "fps";

export interface GameItem {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<GameCategory, "todos">;
  paymenterSlug: string;
  startingPrice: number;
  badge?: string;
  tagline: string;
  features: string[];
  recommendedFor: string;
  accentColor: "amber" | "coral" | "mint" | "indigo";
}

export interface BotRuntime {
  id: string;
  name: string;
  badge: string;
  description: string;
  libraries: string[];
  commandHint: string;
}

export interface BotUseCase {
  stage: string;
  title: string;
  startingPrice: number;
  description: string;
  includes: string[];
  paymenterSlug: string;
  featured?: boolean;
}

export const GAME_CATEGORIES: { id: GameCategory; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "sandbox", label: "Sandbox" },
  { id: "survival", label: "Supervivencia" },
  { id: "fps", label: "FPS y Comunidad" },
];

export const GAMES_CATALOG: GameItem[] = [
  {
    id: "minecraft",
    name: "Minecraft Java & Bedrock",
    shortName: "Minecraft",
    category: "sandbox",
    paymenterSlug: "minecraft-hosting",
    startingPrice: SITE.pricing.gamesFrom,
    badge: "Más pedido",
    tagline: "Desde un survival tranquilo con amigos hasta un server con modpacks o plugins.",
    features: [
      "Paper, Purpur, Forge, Fabric y Bedrock en 1 clic",
      "Subdominio gratis y acceso SFTP completo",
      "Backups diarios automáticos y slots sin límite",
    ],
    recommendedFor: "SMPs, modpacks y networks",
    accentColor: "amber",
  },
  {
    id: "pz",
    name: "Project Zomboid",
    shortName: "Project Zomboid",
    category: "survival",
    paymenterSlug: "pz-hosting",
    startingPrice: SITE.pricing.gamesFrom,
    badge: "Co-op",
    tagline: "Arma tu partida cooperativa con toda tu colección de mods de Steam Workshop.",
    features: [
      "Descarga y actualiza mods de Steam Workshop solo",
      "Fácil de configurar sandbox, loot y whitelist",
      "SSD rápido para que no trabe al cargar zonas",
    ],
    recommendedFor: "Partidas largas y roleplay",
    accentColor: "coral",
  },
  {
    id: "rust",
    name: "Rust",
    shortName: "Rust",
    category: "survival",
    paymenterSlug: "rust-hosting",
    startingPrice: SITE.pricing.gamesFrom,
    badge: "Potencia",
    tagline: "Mapas grandes, wipes rápidos y soporte listo para plugins Oxide / uMod.",
    features: [
      "Procesadores Intel rápidos para mantener buen FPS de server",
      "Compatible con Oxide / uMod y Rust+",
      "Reinicios programados y backups antes de cada wipe",
    ],
    recommendedFor: "Wipes semanales y clanes",
    accentColor: "coral",
  },
  {
    id: "palworld",
    name: "Palworld",
    shortName: "Palworld",
    category: "survival",
    paymenterSlug: "palworld-hosting",
    startingPrice: SITE.pricing.gamesFrom,
    badge: "Popular",
    tagline: "Deja el mundo abierto 24/7 para que cualquiera del grupo entre cuando pueda.",
    features: [
      "Ajusta tasas, XP y captura directo desde el panel",
      "Reinicios automáticos para mantener estable la RAM",
      "Si ya tenías partida local, te ayudamos a subirla",
    ],
    recommendedFor: "Partidas 24/7 en grupo",
    accentColor: "mint",
  },
  {
    id: "valheim",
    name: "Valheim",
    shortName: "Valheim",
    category: "survival",
    paymenterSlug: "valheim-hosting",
    startingPrice: SITE.pricing.gamesFrom,
    tagline: "Juega sin esperar a que el dueño del mundo prenda su PC para abrir la partida.",
    features: [
      "Soporta Vanilla, Valheim Plus y BepInEx",
      "Pasa tu mundo local de Steam al server en minutos",
      "Backups diarios por si algún mod falla",
    ],
    recommendedFor: "Grupos de 4 a 15 jugadores",
    accentColor: "amber",
  },
  {
    id: "ark",
    name: "ARK: Survival",
    shortName: "ARK",
    category: "survival",
    paymenterSlug: "ark-hosting",
    startingPrice: SITE.pricing.gamesFrom,
    tagline: "Sube tus mapas, configura rates y mete mods desde el panel sin complicarte.",
    features: [
      "Gestión de mods directo desde Pterodactyl",
      "Soporte para varios mapas y clusters",
      "SSD rápido para cargas pesadas de mapa",
    ],
    recommendedFor: "Tribus PvE y PvP",
    accentColor: "mint",
  },
  {
    id: "terraria",
    name: "Terraria",
    shortName: "Terraria",
    category: "sandbox",
    paymenterSlug: "terraria-hosting",
    startingPrice: SITE.pricing.gamesFrom,
    tagline: "Mundos clásicos o llenos de contenido con tModLoader y TShock listos para entrar.",
    features: [
      "Vanilla, TShock y tModLoader disponibles",
      "Corre bien Calamity, Thorium y packs pesados",
      "Activación al instante desde Mi Espacio",
    ],
    recommendedFor: "Partidas co-op con o sin mods",
    accentColor: "indigo",
  },
  {
    id: "cs2",
    name: "Counter-Strike 2",
    shortName: "CS2",
    category: "fps",
    paymenterSlug: "cs2-hosting",
    startingPrice: SITE.pricing.gamesFrom,
    tagline: "Para scrims, retakes o tu propio servidor comunitario con buena ruta a América.",
    features: [
      "Ubicado en Pennsylvania, USA",
      "Soporte para CounterStrikeSharp, Metamod y Workshop",
      "Consola en tiempo real y acceso SFTP",
    ],
    recommendedFor: "Scrims, retakes y mix",
    accentColor: "amber",
  },
  {
    id: "gmod",
    name: "Garry's Mod",
    shortName: "Garry's Mod",
    category: "fps",
    paymenterSlug: "gmod-hosting",
    startingPrice: SITE.pricing.gamesFrom,
    tagline: "TTT, DarkRP, Prop Hunt o sandbox puro cargando tu colección de Workshop.",
    features: [
      "Enlaza colecciones de Steam Workshop en un paso",
      "FastDL y gestión rápida de addons",
      "Subdominio incluido y soporte si algo tira error",
    ],
    recommendedFor: "Minijuegos y roleplay",
    accentColor: "indigo",
  },
];

export const BOT_RUNTIMES: BotRuntime[] = [
  {
    id: "nodejs",
    name: "Node.js",
    badge: "JS / TypeScript",
    description:
      "Sube tu proyecto, instala paquetes automático y corre Discord.js o Sapphire las 24 horas.",
    libraries: ["discord.js", "Sapphire", "TypeScript / tsx", "SQLite / Prisma"],
    commandHint: "pnpm start · Node 20 / 22 LTS",
  },
  {
    id: "python",
    name: "Python",
    badge: "Pycord / discord.py",
    description:
      "Para bots de moderación, utilidades, tickets o integraciones con APIs usando requirements.txt.",
    libraries: ["discord.py", "Pycord", "Nextcord", "requirements.txt"],
    commandHint: "python bot.py · Python 3.11 / 3.12",
  },
  {
    id: "java",
    name: "Java",
    badge: "JDA / Lavaplayer",
    description:
      "Buena estabilidad para bots en JAR compilado, bots de música o puentes con Minecraft.",
    libraries: ["JDA", "Javacord", "FatJar / Gradle", "Lavalink client"],
    commandHint: "java -jar bot.jar · Java 17 / 21",
  },
];

export const BOT_USE_CASES: BotUseCase[] = [
  {
    stage: "Chispa Bot",
    title: "Bot personal o de amigos",
    startingPrice: SITE.pricing.botsFrom,
    description:
      "Para dejar tu bot prendido 24/7 sin tener que dejar tu PC encendida ni sufrir apagones.",
    includes: [
      "Online 24/7 sin pausas por inactividad",
      "Node.js, Python o Java listos en el panel",
      "Consola en vivo, gestor web y SFTP",
    ],
    paymenterSlug: "discord-bots",
  },
  {
    stage: "Gremio Bot",
    title: "Moderación y utilidades",
    startingPrice: SITE.pricing.botsFrom,
    featured: true,
    description:
      "Ideal si maneja tickets, niveles, economía o conecta tu Discord con tu servidor de juego.",
    includes: [
      "Backups diarios automáticos de tus archivos y DB",
      "Se reinicia solo si el proceso llega a caerse",
      "Ayuda directa en menos de 15 min si algo falla",
    ],
    paymenterSlug: "discord-bots",
  },
  {
    stage: "Aldea Bot",
    title: "Bots grandes o multi-server",
    startingPrice: SITE.pricing.botsFrom,
    description:
      "Más memoria y CPU para bots que están en muchos servidores o procesan bastante tráfico.",
    includes: [
      "Recursos dedicados sin límites raros",
      "Migración gratis si vienes de otro host o VPS",
      "Sube de plan cuando quieras desde Mi Espacio",
    ],
    paymenterSlug: "discord-bots",
  },
];

export function getGameCheckoutUrl(slug: string): string {
  return paymenterProductUrl(slug);
}
