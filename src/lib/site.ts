export const SITE_DOMAIN = "MiTermo.top";
export const SITE_NAME = "MiTermo.top";
export const SITE_URL = "https://mitermo.top";
export const SITE_TAGLINE =
  "Guía de Termos, Botellas Térmicas, Conservación y Comparativas Amazon";

export const LAUNCH_DATE_ISO = "2026-12-29";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
} as const;

export interface ClusterConfig {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  icon: string;
}

export const CLUSTERS: ClusterConfig[] = [
  {
    id: "botellas-termicas-deportivas",
    name: "Botellas Térmicas Deportivas y Uso Diario",
    shortName: "Botellas Deportivas",
    tagline: "Hidratación helada 24 h para gimnasio, estudio, bici y rutina diaria",
    description:
      "Análisis técnicos de botellas térmicas de acero inoxidable 18/8 con boquillas deportivas, doble boca FreeSip, apertura a una mano y encaje en portabidones de bicicleta y mochilas.",
    icon: "💧",
  },
  {
    id: "vasos-termicos-tumblers",
    name: "Vasos Térmicos con Asa y Sorbete (Tumblers)",
    shortName: "Vasos y Tumblers",
    tagline: "Gran capacidad de 30 a 40 oz con base estrecha para posavasos de coche",
    description:
      "Comparativas honestas de vasos térmicos estilo tumbler de Stanley Quencher, Owala, YETI, Simple Modern y BrüMate: retención de hielo real, tapas antifugas y peso lleno.",
    icon: "🧊",
  },
  {
    id: "termos-cafe-viaje",
    name: "Tazas Térmicas para Café y Viaje Antifugas",
    shortName: "Termos de Café",
    tagline: "100% herméticos en mochila, interior cerámico y altura bajo cafetera espresso",
    description:
      "Guías y pruebas de mugs térmicos para commuters y amantes del café de especialidad: Contigo West Loop Autoseal, Zojirushi, Fellow Carter, Emsa, Kambukka y Stanley AeroLight.",
    icon: "☕",
  },
  {
    id: "termos-clasicos-montana-mate",
    name: "Termos Clásicos, Gran Capacidad y Mate",
    shortName: "Clásicos y Mate",
    tagline: "Aislamiento extremo 24–48 h para trekking, obra, viajes y cebado de mate",
    description:
      "Termos de 1 a 2 litros con tapón macizo, taza integrada y picos cebadores de precisión para mantener agua hirviendo o a 75–80 °C en montaña, carretera y jornadas largas.",
    icon: "⛰️",
  },
  {
    id: "termos-comida-porta-alimentos",
    name: "Termos para Comida Sólida y Porta-Alimentos",
    shortName: "Termos de Comida",
    tagline: "Sopas, guisos y almuerzos calientes sin microondas en oficina o universidad",
    description:
      "Comparativas de food jars de boca ancha con cuchara integrada, fiambreras térmicas y bolsas isotérmicas de Thermos, Stanley, Zojirushi, Valira, Laken y Mepal.",
    icon: "🍲",
  },
  {
    id: "termos-infantiles-bebes",
    name: "Termos Infantiles, Escolares y Bebés",
    shortName: "Infantiles y Bebés",
    tagline: "Seguridad alimentaria, agua para biberones, papillas y botellas escolares sin fugas",
    description:
      "Selección rigurosa de termos de acero inoxidable libres de BPA para colegio, guardería y bebés de Miniland, Suavinex, Thermos FUNtainer, Owala Kids, YETI Jr y Laken.",
    icon: "🎒",
  },
  {
    id: "botellas-diseno-materiales-especiales",
    name: "Diseño Urbano, Ultraligeros, UV y Materiales Especiales",
    shortName: "Diseño y Materiales",
    tagline: "Autolimpieza UV-C, titanio puro, cerámica, borosilicato y estética minimalista",
    description:
      "Evaluación técnica de botellas de diseño y materiales alternativos: Chilly's Series 2, 24Bottles Clima, LARQ PureVis UV-C, Keith Titanium, Corkcicle y comparativas metalúrgicas 18/8 vs 18/10 vs 316.",
    icon: "🧪",
  },
  {
    id: "accesorios-repuestos-termos",
    name: "Tapas, Sorbetes, Fundas, Botas y Repuestos",
    shortName: "Tapas y Repuestos",
    tagline: "Alarga la vida de tu termo: tapas antifugas, pajitas, botas de silicona y limpieza",
    description:
      "Guías de compatibilidad y compra en Amazon para tapas de repuesto, sorbetes/pajitas, botas protectoras de silicona, fundas bandolera, expansores de posavasos y kits contra olores y moho.",
    icon: "🔧",
  },
];

export const CLUSTER_MAP = new Map<string, ClusterConfig>(
  CLUSTERS.map((c) => [c.id, c])
);

export function getClusterById(id: string): ClusterConfig | undefined {
  return CLUSTER_MAP.get(id);
}
