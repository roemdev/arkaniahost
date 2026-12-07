export const SITE = {
  name: "ArkaniaHost",
  domain: "https://arkaniahost.xyz",
  tagline: "Servidores gratis y premium para Minecraft y tus mundos en grupo.",
  subTagline:
    "Plan gratis (2 vCores, 6 GB RAM, 60 GB) y plan premium en nodo exclusivo (3 vCores, 9 GB RAM, 120 GB), más bots de Discord 24/7.",
  description:
    "Servidores en Pennsylvania, USA para Minecraft (Java y Bedrock), Palworld, Project Zomboid, Enshrouded e Hytale: gratis (2 vCores, 6 GB RAM, 60 GB) o premium (3 vCores, 9 GB RAM, 120 GB), más bots de Discord 24/7 (256 MB RAM).",
  locale: "es_ES",
  location: "Pennsylvania, USA",
  supportResponseSla: "< 15 min",
  uptimeGuarantee: "99% en línea",
  inactivityLimitDays: 7,

  freeSpecs: {
    gameVCores: 2,
    gameRamGb: 6,
    gameStorageGb: 60,
    botRamRange: "256 MB",
  },

  premiumSpecs: {
    gameVCores: 3,
    gameRamGb: 9,
    gameStorageGb: 120,
    monthlyPriceUsd: "10.99",
    annualPriceUsd: "104.99",
    annualMonthlyEquivalentUsd: "8.75",
    annualSavingsUsd: "26.89",
  },

  slugs: {
    freeGames: "juegos-hosting-gratis",
    freeBots: "bots-hosting-gratis",
    premiumGames: "juegos-hosting-premium",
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
    "Plan gratis: 2 vCores de CPU, 6 GB de RAM y 60 GB de almacenamiento.",
    "Plan premium: 3 vCores de CPU, 9 GB de RAM y 120 GB en nodo exclusivo.",
    "Bots de Discord 24/7 con 256 MB de RAM.",
    "Servidores ubicados en Pennsylvania, USA.",
    "Copias de seguridad configurables desde el panel web.",
    "Te ayudamos gratis a pasar tu mundo o bot desde otro host.",
    "Soporte directo en menos de 15 minutos y 99% de disponibilidad.",
  ],
  conditions: [
    "El plan gratis se mantiene sin costo mientras tenga actividad real.",
    "En el plan gratis, tras 7 días seguidos sin uso, el servidor y sus archivos se eliminan (en Premium no aplica).",
    "Los nodos gratuitos no incluyen protección dedicada contra ataques masivos (anti-DDoS).",
  ],
} as const;
