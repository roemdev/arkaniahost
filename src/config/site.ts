export const SITE = {
  name: "ArkaniaHost",
  domain: "https://arkaniahost.xyz",
  tagline: "Donde tu comunidad cobra vida.",
  subTagline: "Tus juegos, tus bots, tu comunidad. Sin complicaciones.",
  description:
    "Servidores para Minecraft, Project Zomboid, Rust, Palworld y más desde $10/mes, y bots de Discord desde $2/mes. Nodos en Pennsylvania, panel Pterodactyl y soporte real en menos de 15 minutos.",
  locale: "es_ES",
  location: "Pennsylvania, USA",
  supportResponseSla: "< 15 min",
  uptimeGuarantee: "99% SLA",

  pricing: {
    currency: "USD",
    gamesFrom: 10,
    botsFrom: 2,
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
  pingNodeLabel: "Pennsylvania, USA (WSS)",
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
    accent: "amber" as const,
  },
  {
    name: "roemdev",
    role: "CTO",
    accent: "indigo" as const,
  },
] as const;

export const INFRASTRUCTURE_PILLARS = [
  {
    id: "hardware",
    title: "Servidores en Pennsylvania, USA",
    description:
      "Procesadores Intel y almacenamiento SSD rápido. No metemos de más en cada máquina: la RAM y CPU que pagas están ahí cuando el server se llena.",
    metric: "Intel + SSD",
    accent: "amber" as const,
  },
  {
    id: "panel",
    title: "Panel Pterodactyl fácil de usar",
    description:
      "Instala modpacks, plugins o cambia de versión en un clic. Si prefieres meter mano, tienes consola en vivo, archivos web y acceso SFTP.",
    metric: "1-Clic",
    accent: "coral" as const,
  },
  {
    id: "soporte",
    title: "Soporte en menos de 15 minutos",
    description:
      "Cuando abres un ticket o escribes por Discord te responde alguien del equipo, no un bot con respuestas automáticas.",
    metric: "< 15 min",
    accent: "mint" as const,
  },
  {
    id: "extras",
    title: "Backups, subdominio y migración incluidos",
    description:
      "Respaldo diario automático, subdominio gratis para que no pases una IP numérica, slots sin tope artificial y te ayudamos a traer tu mundo desde otro host.",
    metric: "Incluido",
    accent: "indigo" as const,
  },
] as const;

export const COMMUNITY_STAGES = [
  {
    stage: "Chispa",
    subtitle: "Para empezar con amigos",
    description:
      "Si son 4 o 5 amigos jugando un survival tranquilo o quieres tener tu primer bot de Discord encendido todo el día.",
    highlight: "Para arrancar",
  },
  {
    stage: "Gremio",
    subtitle: "Un grupo fijo con mods o plugins",
    description:
      "Cuando ya meten plugins, varios mods de Workshop o necesitan un bot manejando tickets, roles y música sin caerse.",
    highlight: "Equilibrado",
  },
  {
    stage: "Aldea",
    subtitle: "Comunidad activa",
    description:
      "Para servidores públicos o grupos grandes en Rust, Palworld, Project Zomboid o Minecraft con bastante gente conectada.",
    highlight: "Más capacidad",
  },
  {
    stage: "Reino",
    subtitle: "Networks y proyectos grandes",
    description:
      "Para eventos, varios servidores enlazados o comunidades grandes que necesitan bastante margen de RAM y CPU.",
    highlight: "Máxima escala",
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Servicios",
    links: [
      { label: "Servidores de Juegos", href: "/juegos", external: false },
      { label: "Bots de Discord", href: "/bots", external: false },
      { label: "Admin Gratis", href: "/admin-gratis", external: false },
      { label: "Medir Ping", href: "/#ping", external: false },
    ],
  },
  {
    title: "Plataforma",
    links: [
      { label: "Mi Espacio", href: SITE.urls.miEspacio, external: true },
      { label: "Panel Pterodactyl", href: SITE.urls.panel, external: true },
      { label: "Estado de la Red", href: SITE.urls.status, external: true },
      { label: "Abrir Ticket", href: SITE.urls.tickets, external: true },
    ],
  },
  {
    title: "ArkaniaHost",
    links: [
      { label: "Nosotros", href: "/nosotros", external: false },
      { label: "Contacto", href: "/contacto", external: false },
      { label: "Discord", href: SITE.urls.discord, external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Términos de Servicio", href: "/legal/terms", external: false },
      { label: "Política de Privacidad", href: "/legal/privacy", external: false },
      { label: "SLA y Reembolsos", href: "/legal/sla", external: false },
    ],
  },
] as const;
