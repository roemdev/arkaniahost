export const SITE = {
  name: "ArkaniaHost",
  domain: "https://arkaniahost.xyz",
  tagline: "Servidores gratis y premium para Minecraft y tus mundos en grupo.",
  subTagline:
    "Juegos gratis (2 vCores, 6 GB RAM, 60 GB) o premium (3 vCores, 9 GB RAM, 120 GB), y bots de Discord 24/7 (256 MB / 1 GB RAM).",
  description:
    "Servidores en Pennsylvania, USA para Minecraft (Java y Bedrock), Palworld, Project Zomboid, Enshrouded e Hytale: gratis (2 vCores, 6 GB RAM, 60 GB) o premium (3 vCores, 9 GB RAM, 120 GB), más bots de Discord 24/7 (256 MB / 1 GB RAM).",
  locale: "es_ES",
  location: "Pennsylvania, USA",
  supportResponseSla: "< 15 min",
  uptimeGuarantee: "99% en línea",
  freeRenewalIntervalDays: 7,

  freeSpecs: {
    gameVCores: 2,
    gameRamGb: 6,
    gameStorageGb: 60,
    botRamRange: "256 MB",
    botStorageGb: 1,
  },

  premiumSpecs: {
    gameVCores: 3,
    gameRamGb: 9,
    gameStorageGb: 120,
    monthlyPriceUsd: "11.99",
    annualPriceUsd: "119.90",
    annualMonthlyEquivalentUsd: "9.99",
    annualSavingsUsd: "23.98",
    botRamGb: 1,
    botStorageGb: 5,
    botMonthlyPriceUsd: "2.49",
    botAnnualPriceUsd: "24.90",
    botAnnualMonthlyEquivalentUsd: "2.08",
    botAnnualSavingsUsd: "4.98",
  },

  slugs: {
    games: "hosting-de-juegos",
    bots: "hosting-de-bots",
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
    "Juegos gratis: 2 vCores de CPU, 6 GB de RAM y 60 GB de almacenamiento.",
    "Juegos premium: 3 vCores de CPU, 9 GB de RAM y 120 GB en nodo exclusivo.",
    "Bots de Discord 24/7: gratis (256 MB RAM, 1 GB) o premium (1 GB RAM, 5 GB).",
    "Servidores ubicados en Pennsylvania, USA.",
    "Copias de seguridad configurables desde el panel web.",
    "Te ayudamos gratis a pasar tu mundo o bot desde otro host.",
    "Soporte directo en menos de 15 minutos y 99% de disponibilidad.",
  ],
  conditions: [
    "Los planes gratis se mantienen sin costo renovándolos manualmente cada 7 días desde Mi Espacio.",
    "Si no se renueva a tiempo, avisamos por correo antes de eliminar la instancia y sus archivos (en Premium no aplica).",
    "Los nodos gratuitos no incluyen protección dedicada contra ataques masivos (anti-DDoS).",
  ],
} as const;
