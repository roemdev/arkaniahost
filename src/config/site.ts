export const SITE = {
  name: "ArkaniaHost",
  domain: "https://arkaniahost.xyz",
  tagline: "Servidores gratis para Minecraft y 4 juegos más.",
  subTagline:
    "3 vCores de CPU y 6 GB de RAM para juegos, y 256 MB de RAM para bots de Discord. Servidores en Pennsylvania, USA.",
  description:
    "Servidores gratuitos en Pennsylvania, USA con enfoque en Minecraft (Java y Bedrock), Palworld, Project Zomboid, Enshrouded y Hytale (3 vCores de CPU, 6 GB de RAM), además de bots de Discord 24/7 con 256 MB de RAM.",
  locale: "es_ES",
  location: "Pennsylvania, USA",
  supportResponseSla: "< 15 min",
  uptimeGuarantee: "99% en línea",
  inactivityLimitDays: 7,

  freeSpecs: {
    gameVCores: 3,
    gameRamGb: 6,
    botRamRange: "256 MB",
  },

  urls: {
    panel: "https://panel.arkaniahost.xyz",
    miEspacio: "https://clientes.arkaniahost.xyz/",
    paymenterBase: "https://clientes.arkaniahost.xyz/products",
    tickets: "https://clientes.arkaniahost.xyz/tickets/create",
    status: "https://status.arkaniahost.xyz",
    discord: "https://discord.com/invite/jA8tx5Vwe5",
    email: "mailto:contacto@arkaniahost.xyz",
    emailAddress: "contacto@arkaniahost.xyz",
  },

  /**
   * Endpoint WebSocket (wss://) en el nodo para medir 1-RTT puro.
   */
  pingWsEndpoint:
    import.meta.env.PUBLIC_PING_WS_ENDPOINT ??
    "wss://ping.arkaniahost.xyz/ws-ping",
  pingNodeLabel: "Pennsylvania, USA",
} as const;

export function paymenterProductUrl(slug: string): string {
  return `${SITE.urls.paymenterBase}/${slug}`;
}

export const NAV_LINKS = [
  { label: "Juegos", href: "/juegos" },
  { label: "Bots de Discord", href: "/bots" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const TEAM_MEMBERS = [
  {
    name: "RROWNER",
    role: "CEO",
    focus: "Comunidad, organización y atención directa",
    accent: "amber" as const,
  },
  {
    name: "roemdev",
    role: "CTO",
    focus: "Mantenimiento de servidores y panel web",
    accent: "violet" as const,
  },
] as const;

export const SERVICE_REAL_FACTS = {
  included: [
    "3 vCores de CPU y 6 GB de RAM por servidor de juego.",
    "256 MB de RAM para bots de Discord.",
    "Servidores ubicados en Pennsylvania, USA.",
    "Copias de seguridad configurables desde el panel web.",
    "Dirección gratis para entrar a jugar y subida fácil de archivos.",
    "Te ayudamos gratis a pasar tu mundo o bot desde otro host.",
    "Soporte directo en menos de 15 minutos y 99% de disponibilidad.",
  ],
  conditions: [
    "Es gratis mientras el servidor tenga actividad real.",
    "Si nadie lo usa durante 7 días seguidos, el servidor y sus archivos se eliminan.",
    "No incluye protección dedicada contra ataques masivos (anti-DDoS).",
  ],
} as const;
